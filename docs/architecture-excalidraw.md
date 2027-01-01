# Excalidraw Renderer

Kozuki renders Excalidraw drawings natively in Blood into inline `<svg>` elements during the build — no browser runtime, no headless Chromium, and no client JavaScript required. The implementation spans [`excalidraw.blood`](../excalidraw.blood), [`rough.blood`](../rough.blood), and [`ink.blood`](../ink.blood).

![Excalidraw rendering pipeline: extraction from json/svg/png, zlib unpacking, whitelist and resource guards, Rough.js and ink geometry, inline SVG output, link checking, and dark-mode CSS](diagrams/excalidraw-renderer.excalidraw)

## Stage 1: Scene extraction

`is_drawing()` recognizes three extensions (case-insensitive): `.excalidraw`, `.excalidraw.svg`, and `.excalidraw.png`. During `read_docs()`, [`site.blood`](../site.blood) calls `excalidraw.source(path, bytes)` for each matching asset:

| Format | How the scene JSON is extracted |
| --- | --- |
| `.excalidraw` | Raw file bytes decoded as UTF-8 JSON directly |
| `.excalidraw.svg` | Locates `<!-- payload-start -->` and `<!-- payload-end -->`, Base64-decodes the text between them, maps bytes via `wide()`, and passes to `unpacked()` |
| `.excalidraw.png` | Walks PNG chunks starting at byte offset `8`, reading 4-byte big-endian chunk lengths until it finds a `tEXt` chunk starting with `application/vnd.excalidraw+json\0`, then passes the payload to `unpacked()` |

When the extracted JSON wrapper contains an `encoded` field and `compressed: true`, `unpacked()` decompresses it with `std.compress.deflate.inflate_zlib()` capped at `max_out: 67108864` (64 MiB) to prevent decompression bombs.

> [!NOTE]
> `wide()` maps each raw byte `0..255` to a single Unicode code point (`latin1`-style UTF-8 expansion) because Excalidraw stores binary zlib payloads as 1-byte-per-character strings inside JSON.

## Stage 2: Parsing and safety guards

`read()` parses the scene JSON with `std.json.Value.parse()`, requires an `elements` array, skips items with `isDeleted: true` or `type == "selection"`, and enforces strict limits:

- **Element whitelist (`KINDS`):** Only `rectangle`, `diamond`, `ellipse`, `line`, `arrow`, `freedraw`, `text`, `image`, `frame`, `magicframe`, `embeddable`, and `iframe` are accepted. Any unknown type stops the build.
- **Coordinate clamping:** Numeric properties pass through `number()` which rejects non-finite values and clamps coordinates to `[-1_000_000, 1_000_000]`. Point arrays failing that bound fail with `"it is too large"`.
- **Fill effort guard (`MOST_EFFORT = 300_000.0`):** A tiny JSON file with a huge hachured shape could expand into gigabytes of SVG path commands. `effort()` estimates the hatch-line workload from each non-solid shape's perimeter and stroke spacing (`max(1, floor(thick * 4 + 0.5))`, doubled for `cross-hatch` and `zigzag`). Exceeding `300,000` aborts rendering.
- **Embedded image budget (`MOST_BYTES = 33_554_432`):** Total `dataURL` byte length across all `image` elements (counted each time referenced) is capped at 32 MiB. Missing `data:image/` URLs fail with a message asking to re-save in Excalidraw.
- **Color sanitization (`colour()`):** Treats `"transparent"`, `#rgba` ending in `0`, and `#rrggbbaa` ending in `00` as empty. Rejects strings over 64 characters, anything containing `url(`, or characters outside ASCII alphanumerics and `# ( ) , . % ` space.
- **Legacy compatibility:** Maps pre-2023 `strokeSharpness: "round"` to `roundness.type = 1`, normalizes `dot` arrowheads to `circle`, and maps `cardinality_*` / `crowfoot_*` variants to `crowfoot_one`, `crowfoot_many`, or `crowfoot_one_or_many`.

## Stage 3: Hand-drawn geometry (`rough.blood` & `ink.blood`)

Kozuki reproduces Excalidraw's hand-drawn look deterministically:

- **`rough.blood` (Rough.js port):** Uses the same 32-bit Park–Miller LCG PRNG (`state = (state * 48271) % 4294967296`, replacing seed `0` with `1`) so shapes wobble identically to Excalidraw.
  - Straight segments use double-stroked cubic Béziers (`double()`) when `strokeStyle == "solid"`, and single strokes slightly widened (`thick + 0.5`) for `dashed` / `dotted`.
  - `care()` lowers effective roughness on very small shapes and lines so tiny details stay legible.
  - Fills support `solid`, `hachure` (scanline fill rotated `49°`), `cross-hatch` (`49°` and `139°`), and `zigzag`.
  - Curved paths (`curve()`) and rounded outlines (`trace()`) flatten Béziers recursively (`flatten()`) and prune near-collinear points with Ramer–Douglas–Peucker (`simplify()`).
- **`ink.blood` (perfect-freehand port):** Renders `freedraw` elements as closed variable-width outlines with quadratic midpoint smoothing (`M ... Q ... Z`). When `simulatePressure` is enabled (the default), `felt()` infers pen pressure from point-to-point speed (`size = width * 4.25`). Single dots draw a 13-point circle, and sharp direction reversals add rounded stroke caps.

## Stage 4: SVG emission, fonts, RTL, and masking

`Scene.svg()` in [`excalidraw.blood`](../excalidraw.blood) assembles the final inline `<svg>`:

- **Bound labels and frames:** Indexes all element IDs into `places` and bound text items (`containerId`) into `labels`. `frame` and `magicframe` elements emit `<clipPath>` regions wrapping their children.
- **Arrow labels:** Rather than drawing an opaque box behind an arrow's text, Kozuki emits a `<mask maskUnits="userSpaceOnUse">` that punches a clean transparent hole in the arrow stroke right behind the label — so it looks crisp on any background color.
- **Arrowheads (`head_of()`):** Samples `on_curve(..., 0.3)` near the endpoint to compute the tangent, supporting `arrow`, `bar`, `circle`, `triangle`, `diamond`, and crow's-foot ER endings (with `_outline` variants filled using the scene background color).
- **Embeddables and iframes:** External websites are **never** loaded into `<iframe>` tags. They render on top as labeled rectangles displaying the URL text.
- **Fonts (`font()`):** Maps Excalidraw `fontFamily` IDs to matching metrics and SVG families:
  - `2`, `9` → `Helvetica,Arial,sans-serif`
  - `3`, `8` → `'Geist Mono',ui-monospace,monospace` (with negative letter-spacing adjustments)
  - `6`, `10` → `Geist,system-ui,sans-serif`
  - `7` → `Anybody,sans-serif` (`font-weight="800" font-stretch="condensed"`)
  - default (including `1`, `5`) → `Excalifont,system-ui,sans-serif`
- **Excalifont bundling:** [`site.blood`](../site.blood) only writes `kozuki/excalifont.woff2` (decoded from Base64 in `theme.blood`) when at least one page in the site actually embeds a drawing (`!p.drawn.is_empty()`).
- **Right-to-left text:** `leftward()` checks the first alphabetic character for Hebrew/Arabic/presentation-form code point ranges (`0x590..0x8FF`, `0xFB1D..0xFDFF`, `0xFE70..0xFEFC`) and sets `direction="rtl"` with mirrored `text-anchor`.
- **Cropped and flipped images:** Respects negative `scale` axes with `scale(-1 1)` / `scale(1 -1)` transforms, rounded image `clipPath`s, and nested `<svg viewBox="...">` crop windows.

## Shape links and accessibility

- When a drawing is not already wrapped in a Markdown link (`!o.linked`), each shape's `link` attribute is validated through `resolve()` in [`page.blood`](../page.blood), resolving relative paths against the **Markdown page that embeds the drawing**.
- Shapes with links are wrapped in `<a href="...">` and switch the outer SVG's ARIA role from `role="img"` to `role="group"` so screen readers can focus individual links.
- The `aria-label` uses the Markdown alt text when provided, falling back to `Scene.words()` (all visible text labels and frame names). Those same words are pushed to `page.drawn` so client-side search indexes text inside drawings.

> [!WARNING]
> Because shape links resolve relative to the embedding page, do **not** embed the same `.excalidraw` file with relative shape links on two pages located at different directory depths (e.g. `docs/index.md` and `docs/guide/page.md`).

## Dark-mode adaptation

In [`excalidraw.blood`](../excalidraw.blood), white scene backgrounds (`#ffffff`, `#fff`, `white`, or transparent) are omitted so the SVG inherits the page's `--bg`. In [`theme/kozuki.css`](../theme/kozuki.css), dark mode matches Excalidraw's own color inversion while keeping embedded raster photos un-inverted:

```css
@media screen {
  :root[data-theme=dark] .drawing>svg { filter: invert(93%) hue-rotate(180deg) }
  :root[data-theme=dark] .drawing image:not([href^="data:image/svg"]) { filter: invert(1) hue-rotate(180deg) }
}
```
