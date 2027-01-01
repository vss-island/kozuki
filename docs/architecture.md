# Architecture

Kozuki is a static documentation generator written in Blood (`0.0.28`). It compiles a folder of Markdown, `SUMMARY.md`, Excalidraw drawings, TeX formulas, Mermaid diagrams, and an optional custom Blood theme into a self-contained static website that stays readable without JavaScript.

![Kozuki end-to-end build pipeline: configuration and theme loading, page reading and rendering, fail-closed link checks, older versions, and static output](diagrams/build-pipeline.excalidraw)

## Design philosophy

- **Zero-JS reading experience.** Markdown, Mermaid flowcharts, Excalidraw drawings, syntax-highlighted code, and TeX formulas all compile to static HTML, inline `<svg>`, and native MathML at build time. JavaScript (`kozuki/kozuki.js` and `kozuki/stone.js`) only enhances search, tabs, theme toggling, copy buttons, and the home page WebGL hero animation.
- **Fail-closed validation.** Unknown keys in `kozuki.toml`, duplicate pages in `SUMMARY.md`, invalid formulas, broken internal or `#anchor` links, missing `#region` embeds, and unsafe Excalidraw scenes abort `kozuki build` before any file is written. Only older archived versions (`[versions]`) downgrade page mistakes to warnings.
- **Self-contained output with embedded assets.** `theme.blood` stores the HTML templates, CSS, JS, license notices, Excalifont WOFF2 (Base64), and `look/*.blood` sources inside the compiled binary. Only Google Fonts (`STIX Two Math` when a page actually contains `<math`) are referenced externally.
- **Capability-bounded custom themes.** Custom `theme.blood` files are compiled in a generated Blood workspace with `caps: []`, so the Blood compiler itself rejects filesystem, process, or network access.

## Deep dives

::: cards
- [Build pipeline, validation & versions](architecture-pipeline.md) How `config.blood`, `summary.blood`, `files.blood`, `prepare.blood`, `page.blood`, `found.blood`, `versions.blood`, and `serve.blood` turn source files into verified HTML.
- [Excalidraw renderer](architecture-excalidraw.md) Scene extraction from `.excalidraw`, `.excalidraw.svg`, and `.excalidraw.png`, resource guards (`MOST_EFFORT`, `MOST_BYTES`), Rough.js/perfect-freehand geometry, and dark-mode SVG adaptation.
- [Math, code, Mermaid & themes](architecture-rendering.md) TeX-to-MathML (`formula.blood`), syntax highlighting and line markers (`code.blood`), Mermaid token rewriting (`diagram.blood`), custom Blood themes (`own.blood`), OKLab palettes (`shades.blood`), and page glyphs (`glyph.blood`).
:::

## Dependencies

From [`package.blood`](../package.blood), Kozuki depends on seven Blood packages:

| Package | Role |
| --- | --- |
| `md` | CommonMark + GFM event parser and inline parser (`md.parse_events`, `md.Inlines`) |
| `syntax` | Line-by-line lexer producing colored `syntax.Tone` spans for code blocks |
| `toml` | `kozuki.toml` parser with line-numbered errors |
| `mermaid` | Pure-Blood Mermaid-to-SVG renderer (`mermaid.render_svg_bare`) |
| `color` | RGBA color construction for Mermaid theme styling |
| `http` | Loopback preview server for `kozuki serve` (uses `.Clock`, `.Fs`, `.Net`, `.Process`, `.Random`, `.Scheduler`) |
| `math.tex` | TeX parser producing a `math.tex.MathDoc` AST for MathML emission |

## Module map

<div class="filterable" data-label="Filter modules">

| Module | File | Responsibility |
| --- | --- | --- |
| CLI | [`main.blood`](../main.blood) | Parses `build`, `check`, and `serve`, handles `--out` / `--port` / `--help`, and maps errors to exit codes `0`, `1`, or `2` |
| Config | [`config.blood`](../config.blood) | Strict `kozuki.toml` parser, default `SYMBOLS` / `THEMES`, `address` / `base` / `image` / `versions` checks |
| Summary | [`summary.blood`](../summary.blood) | Parses mdBook-style `SUMMARY.md`, handles drafts and duplicate-file rejection |
| Text helpers | [`text.blood`](../text.blood) | HTML escaping, `anchor()` (mdBook) vs `vitepress_anchor()`, percent encoding/decoding, relative path math |
| Preprocessor | [`prepare.blood`](../prepare.blood) | Extracts footnotes, `$...$` / `$$...$$` formulas, and `:::` containers before GFM parsing |
| File embeds | [`files.blood`](../files.blood) | Expands `<<<` lines with `#region` / `ANCHOR:` slicing and `.git` exclusion |
| Page renderer | [`page.blood`](../page.blood) | Converts `md.Batch` events to HTML, resolves internal/asset/repo links, embeds drawings, checks anchors |
| Code blocks | [`code.blood`](../code.blood) | Line highlighting `{2,4-6}`, `:line-numbers`, `[!code ...]` markers, syntax coloring, SQL+`text` pairing |
| Mermaid | [`diagram.blood`](../diagram.blood) | Renders Mermaid to SVG and maps 7 fixed hex colors to theme `var(--*)` custom properties |
| Excalidraw | [`excalidraw.blood`](../excalidraw.blood) | Extracts, validates, bounds-checks, and renders `.excalidraw` / `.svg` / `.png` scenes to inline SVG |
| Rough geometry | [`rough.blood`](../rough.blood) | Rough.js-compatible PRNG (`48271`), Bézier wobble, hachure/cross-hatch/zigzag/solid fills, curve flattening |
| Freehand ink | [`ink.blood`](../ink.blood) | `perfect-freehand`-compatible variable-width outlines with simulated or recorded pressure |
| TeX math | [`formula.blood`](../formula.blood) | Walks `math.tex.MathDoc` to emit MathML with operator spacing, matrices, accents, and color |
| Page glyphs | [`glyph.blood`](../glyph.blood) | Deterministic 104×104 SVG signs hashed from page names via FNV-1a and xorshift32 |
| Color science | [`shades.blood`](../shades.blood) | Derives 22 light/dark CSS tokens via OKLab hue rotation from `#cf0a26` and checks 4.5:1 glow contrast |
| Custom themes | [`own.blood`](../own.blood) | Compiles a project's `.blood` theme in a zero-capability package with a 30-second timeout |
| Theme bundle | [`embed.blood`](../embed.blood) | Generates [`theme.blood`](../theme.blood) from `theme/` and `look/` (including Base64 `excalifont.woff2`) |
| Discovery | [`found.blood`](../found.blood) | Emits Open Graph tags, `.md` page copies, `llms.txt`, `llms-full.txt`, and `sitemap.xml` |
| Versions | [`versions.blood`](../versions.blood) | Materializes older Git refs into `~/.cache/kozuki/version-<commit>` via `git read-tree` / `checkout-index` |
| Site assembly | [`site.blood`](../site.blood) | Orchestrates `build()`, `read_docs()`, `search_index()`, `404.html`, `[redirect]`, collision checks, and `write()` |
| Live server | [`serve.blood`](../serve.blood) | Rebuilds on every request and injects a 1-second `/kozuki/state` reload watcher |

</div>
