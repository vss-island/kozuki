# Math, Code, Mermaid & Themes

Beyond Markdown structure and Excalidraw, Kozuki compiles TeX math, syntax-highlighted code, Mermaid diagrams, custom Blood themes, OKLab color palettes, and deterministic page glyphs at build time.

![Content rendering and theme pipeline: formula.blood, code.blood, diagram.blood on the left; own.blood, shades.blood, glyph.blood, and embed.blood on the right; emitted kozuki/ assets below](diagrams/math-and-themes.excalidraw)

## TeX to MathML (`formula.blood`)

[`formula.blood`](../formula.blood) compiles TeX directly into native MathML using `math.tex.parse()`, so browsers render equations without JavaScript:

- **Operator and letter mapping:** `plain_letter()` converts Unicode mathematical italic letters (`U+1D434..U+1D467`, plus Planck's constant `U+210E`) back to plain ASCII inside `<mi>` elements so browsers slant them consistently across fonts. Lowercase Greek letters (`U+03B1..U+03C9` and variants) remain upright-input `<mi>` (auto-slanted), while uppercase Greek and symbols emit `<mi mathvariant="normal">`.
- **Digits and primes:** Adjacent digits and decimal points are grouped into a single `<mn>`. Trailing `′` (`U+2032`) sequences wrap the preceding element in `<msup>...<mo>′′</mo></msup>`.
- **Binary vs unary signs:** `has_left()` checks whether the previous atom is `.Ord`, `.Close`, or `.Inner`. In `a = -1`, `-` becomes `<mo form="prefix" lspace="0" rspace="0">−</mo>`; in `a - b`, it becomes `form="infix"`.
- **Limits and scripts:** Big operators in display mode (`\sum`, etc.) emit `<munderover>` / `<munder>` / `<mover>` with `movablelimits="false"` so browsers don't push limits aside inside tight containers.
- **Tables and matrices:** `pmatrix`, `bmatrix`, `Bmatrix`, `vmatrix`, `Vmatrix`, `cases`, `aligned`, `gathered`, `array`, and `substack` compile to `<mtable>` with column alignment classes, vertical rule borders (`before` / `after`), `\hline` borders (`above` / `below`), and `\\[1ex]` row spacing via `calc(.5ex + ...)`.
- **Colors, accents, and tags:** Supports `\color`, `\hat`/`\widehat`, `\bar`, `\vec`, `\tilde`, `\overbrace`/`\underbrace`, `\cancel`, `\boxed`, `\phantom`, extensible arrows, and `\tag` labels. Display blocks emit `<div class="formula" tabindex="0">` (or `<span>` when embedded inside inline HTML/paragraphs).
- **On-demand font loading:** `wrap()` in [`site.blood`](../site.blood) injects the `STIX Two Math` stylesheet link **only** on pages whose rendered HTML, intro, or lead contains `<math`.
- **Readable errors:** `reason()` maps `math.tex.ParseError` variants (`UnknownCommand`, `UnclosedLeft`, `DoubleScript`, `DepthExceeded`, etc.) to plain-English messages with a 24-byte UTF-8-safe snippet near the error offset.

## Code blocks and line markers (`code.blood`)

[`code.blood`](../code.blood) processes every fenced code block:

1. **Info string parsing:** Extracts the language (`lang_of()`, stopping at `,`, space, `:`, `{`, or `[`), optional tab/title label inside `[...]` (supporting nested brackets such as `ts [[id].ts]`), and `:line-numbers` / `:line-numbers=N`.
2. **Inline markers (`take_signs()`):** For non-Markdown languages, comments containing `[!code kind]` (or `[!code kind:N]`) are stripped from the code line and converted to per-line CSS classes: `highlight`/`hl` → `hl`, `focus` → `focus`, `++` → `plus`, `--` → `minus`, `error` → `bad`, `warning` → `warn`. Standalone marker comments apply to the next line and disappear. Markers inside string literals are ignored by checking quote parity.
3. **Line range highlights (`mark_lines()`):** Braces containing only digits, commas, dashes, and spaces (such as `{2,4-6}`) validate every line index against the block's line count and add `hl`. Non-numeric brace groups like `{twoslash}` are left alone.
4. **Syntax highlighting (`paint()`):** Feeds each line into `syntax.start()` / `syntax.lex_line()`, wrapping tokens in short `<i class="k|s|c|n|f|t|add|del">` elements. Plain `text`/`txt`/`console` blocks skip lexing and highlight lines beginning with `ERROR:` using `<b class="err">`.
5. **SQL + result pairing:** In [`page.blood`](../page.blood), a `sql` block immediately followed by an unnamed `text` block is merged by `kozuki.code.answers()` into a single `<figure class="code">` containing both `<pre>` and `<pre class="res" aria-label="Result">`.

## Mermaid diagrams (`diagram.blood`)

[`diagram.blood`](../diagram.blood) calls `mermaid.render_svg_bare(source, style())` with a fixed 7-color palette derived from Kozuki's blood theme, then replaces every hex string in the resulting SVG with theme CSS custom properties:

| Fixed color in `style()` | Replaced CSS token |
| --- | --- |
| `#ffe3df` | `var(--pale)` |
| `#e3a9a9` | `var(--dim)` |
| `#240309` | `var(--code)` |
| `#8b2a37` | `var(--bar)` |
| `#43101a` | `var(--edge)` |
| `#c9f5ff` | `var(--ice)` |
| `#ff8d86` | `var(--key)` |

This lets every Mermaid diagram adapt seamlessly to all 7 built-in themes, custom themes, and light/dark switching without re-rendering.

## Custom Blood themes (`own.blood`)

When `kozuki.toml` points `theme` to a `.blood` file, `own.theme()` in [`own.blood`](../own.blood) compiles and runs it inside an isolated temporary Blood workspace under `~/.cache/kozuki/theme-<xxh64>`:

1. **Zero-capability package:** Generates `workspace.blood`, `look/package.blood` (`caps: []`), `theme/package.blood` (`caps: []`), and `printer/package.blood` (`caps: [.Stdio]`). Because `printer.main` calls `theme.theme()` from a capability-free helper `made()`, the Blood compiler itself rejects themes that attempt file, process, or network access.
2. **Embedded `look/` library:** Copies the 9 files from `kozuki.theme.LOOK` (`look.blood`, `themes.blood`, and the 7 `symbols/*.blood` shaders) into the workspace so the project doesn't need Kozuki's source tree.
3. **Timeout and compiler lookup:** Runs `blood run --dev printer.main` (checking `PATH` and `$HOME/.blood/bin/blood`) with a 30-second limit (`LIMIT = 30_000_000_000` ns). Old cache folders untouched for over an hour are removed by `tidy()`.
4. **Log sanitization:** `quoted()` escapes `::` → `: :` and `##[` → `# #[` so compiler output from an untrusted pull request can't trigger GitHub Actions workflow commands.
5. **Post-compile checks (`check()`):** Verifies every hex color parses cleanly, `glow` passes the 4.5:1 contrast test, the GLSL shader contains `vec3 at(`, `float reach(`, `float map(`, and `vec3 skin(` (plus `vec3 scenery(` when scenery is provided), and every SVG sign stroke contains only path characters (`a-z A-Z 0-9 , - . |` and space).

## OKLab palette derivation (`shades.blood`)

[`shades.blood`](../shades.blood) generates all 22 site CSS variables from a single `accent` hex color and a `glow` hex color:

- `RED` holds the baseline `#cf0a26` (`blood`) light and dark values for tokens like `--bg`, `--ink`, `--soft`, `--line`, `--panel`, `--link`, `--code`, `--bar`, `--num`, `--com`, and `--key`.
- For any other accent, `shade()` converts `#cf0a26`, the target accent, and each baseline color into **OKLab**, rotates `(a, b)` chroma coordinates to match the accent's hue (damping smoothly toward neutral for grey accents), and runs a 20-step binary search on lightness `L` with gamut-clamping (`fitted()`) so every derived token preserves the exact relative luminance of the baseline theme.
- Light/dark tokens are emitted directly using CSS `light-dark(day, night)`.
- `glows()` checks WCAG relative luminance contrast between `glow` and dark ink `#1b0409`:

$$\frac{L(\text{glow}) + 0.05}{L(\text{\#1b0409}) + 0.05} \ge 4.5$$

- When a theme omits explicit `light` or `paint` structs, `light_of()` and `paint_of()` derive the WebGL symbol lighting and 11 landscape colors automatically from `accent` and `glow`.

## Deterministic page glyphs (`glyph.blood`)

Every page receives a unique carved sign drawn on a `104×104` SVG `viewBox`. `strokes()` hashes the page's sign name with 32-bit FNV-1a (`2_166_136_261` offset basis, `16_777_619` prime, substituting `1` if the hash is `0`), always includes `symbol.always`, and then steps an xorshift32 PRNG (`<< 13`, `>> 17`, `<< 5`) once per slot in `symbol.choices`, picking a stroke using the upper bits `(h >> 16) % len`.

## Embedded bundle (`embed.blood`)

Kozuki carries its templates, styles, scripts, license notices, Excalifont font, and `look/` sources inside [`theme.blood`](../theme.blood). Running `blood run kozuki.embed.main` executes [`embed.blood`](../embed.blood) to regenerate `theme.blood` with raw string literals (`r####"..."####`) for the 7 files in `theme/`, Base64 for `theme/excalifont.woff2`, and the 9 files listed in `LOOK`.
