# Build Pipeline, Validation & Versions

Every `kozuki build`, `kozuki check`, and `kozuki serve` request flows through `build()` in [`site.blood`](../site.blood). This page traces each stage from `kozuki.toml` to written files.

![Validation and versioning pipeline: SUMMARY parsing, URL routing, anchor slugification, file embeds, link checking, search index, found files, Git version extraction, and live preview](diagrams/validation-and-versions.excalidraw)

## Configuration and repository discovery

1. **`Config.parse()` ([`config.blood`](../config.blood))** parses `kozuki.toml` with `toml.parse()`. It rejects any key outside the 16 known names (`title`, `tagline`, `repo`, `source`, `out`, `logo`, `symbol`, `theme`, `base`, `address`, `image`, `anchors`, `version`, `action`, `redirect`, `versions`).
2. **Theme and symbol checks.** `symbol` must be one of `SYMBOLS` (`stone`, `tree`, `tortoise`, `apple`, `neuron`, `chisel`, `giants`). If `theme` ends in `.blood`, it becomes `theme_file` and setting `symbol` alongside it is an error. Otherwise `theme` must be one of `THEMES` (`blood`, `forest`, `ember`, `lagoon`, `cobalt`, `obsidian`, `orchid`).
3. **Address and base rules.** `address` must start with `http` (containing `http://` or `https://`), end with `/`, and contain no whitespace, `?`, `#`, or extra `//`. `image` requires `address` and cannot end with `.svg`. When `base` is omitted, it is sliced from the path portion of `address`.
4. **Output directory guard.** `build()` resolves symlinks with `real()` and refuses to write if `out` equals the project directory, sits inside `source`, or contains `source`.
5. **Repository root.** `repository()` walks parent directories looking for `.git`. If found, it records the repo root (`top`) and the relative directory of `kozuki.toml` (`folder`) so repository links and `<<<` embeds work in monorepos.
6. **Cache-busting stamp.** `c.stamp` is computed as `std.hash.xxh64(css + JS + stone, 1)` and appended as `?v=${c.stamp}` to `kozuki/kozuki.css`, `kozuki/kozuki.js`, and `kozuki/stone.js`.

## `SUMMARY.md` parsing and routing

`entries()` in [`summary.blood`](../summary.blood) mirrors mdBook conventions:

- The first `# ` heading before any page is treated as the summary title and ignored. Subsequent `# ` headings start navigation sections.
- Links use `[Title](file.md)`. Backticks are stripped from `Title`, and percent-encoded paths are decoded with `kozuki.text.decode()`.
- Empty targets like `- [Draft]()` are skipped.
- Non-`.md` targets, paths starting with `..`, and duplicate normalized file paths fail the build immediately.
- To support filenames containing parentheses (e.g. `a(v1).md`), the parser searches for `.md)` first before falling back to `)`.

`url_of()` in [`page.blood`](../page.blood) maps `README.md` (case-insensitive) in any folder to `index.html` inside that folder; all other `.md` files simply swap `.md` for `.html`. `read_docs()` rejects two entries that map to the same output URL (such as `index.md` and `README.md` side by side) and requires an `index.html` home page.

For page signs, `sign_name()` in [`site.blood`](../site.blood) derives a seed name from the file path (swapping `.md` out and `/` for `-`). If its SVG stroke sequence collides with an earlier page in `taken`, it appends ` 1`, ` 2`, ... up to 100 attempts before sharing a sign.

## File embeds (`<<<`)

Before Markdown preprocessing runs, `with_files()` in [`files.blood`](../files.blood) scans each page outside fenced code blocks and HTML comments for lines starting with `<<< `:

- Paths starting with `@/` resolve relative to the docs source folder; all other paths resolve relative to the current page's folder.
- **Security boundary:** `code_from()` resolves symlinks via `real()` and requires `under(place, folders.top)`. It also computes `folders.git` (following `gitdir:` indirection for worktrees and submodules) and blocks any path inside Git's directory or containing a `.git` segment.
- **Region slicing:** `cut()` supports `#region name` / `#endregion`, `ANCHOR: name` / `ANCHOR_END:`, and bare `region name` / `endregion name` (matched only when requesting that exact region name). Nested regions are tracked in an `open` stack, marker lines are stripped, and the minimum shared leading indentation is removed from every non-blank line.
- **Fence escaping:** The generated fence starts as `~~~` and appends extra `~` characters until it no longer appears in the embedded lines, keeping nested code samples intact.

## Preprocessing (`prepare.blood`)

`prepare()` transforms Kozuki's Markdown extensions into GFM + HTML placeholders before calling `md.parse_events()`:

1. **Frontmatter guard.** A document starting with `---` fails immediately with a reminder to move settings into `kozuki.toml`.
2. **Footnote extraction.** `take_notes()` pulls `[^name]: ...` definitions out of the document (tracking fenced code blocks with `Place`), leaving `<sup k{i}></sup>` marks inline and emitting `<!--kozuki-note-->` blocks at the end. Unreferenced footnotes fail the build.
3. **Formula masking.** `take_formulas()` turns `$$...$$` display blocks into `~~~math` fences and replaces inline `$...$` / `` $`...`$ `` expressions with `<sub k{i}>` marks. Inside GFM tables, cells are scanned independently so `\|` becomes a literal `|` inside TeX instead of splitting the cell. Raw `<script>`, `<style>`, `<pre>`, `<textarea>`, HTML comments, URLs, link destinations, and prices like `$5` or `$HOME` are left untouched.
4. **Containers (`:::`).** Lines with `::: code-group`, `::: steps`, `::: cards`, `::: details Title`, and admonition kinds (`info`, `note`, `tip`, `important`, `warning`, `danger`, `caution`) are rewritten into `<div class="...">`, `<details>`, or `<blockquote class="...">`. An `open` stack verifies every container closes at the exact same list indentation column where it opened.

## Anchor slugification

Heading IDs support an explicit trailing `{#custom-id}` override (`own_anchor()` in [`page.blood`](../page.blood)). Otherwise Kozuki chooses between two slugifiers in [`text.blood`](../text.blood) based on `anchors` in `kozuki.toml`:

| Behavior | `mdbook` (default — `anchor()`) | `vitepress` (`vitepress_anchor()`) |
| --- | --- | --- |
| Case & whitespace | Lowercase, each whitespace char becomes `-` | Lowercase, runs of separators collapse to a single `-` |
| Punctuation | Dropped (consecutive `-` are preserved) | Treated as separator gaps (e.g. `foo_bar` -> `foo-bar`, `can't` -> `can-t`) |
| Accents / diacritics | Kept as-is (`Überblick` -> `überblick`) | Decomposed via `std.text.decompose()`, combining marks `U+0300..U+036F` stripped |
| Leading digit | Kept (`1. Start` -> `1-start`) | Prefixed with `_` (`2. Start` -> `_2-start`) |
| Non-ASCII scripts | Preserved (`日本語 の 本` -> `日本語-の-本`) | Preserved after stripping combining marks |
| Empty result | Falls back to `"section"` | Empty string |

Duplicate anchors on the same page are disambiguated by appending `-1`, `-2`, ... via `w.used`. Raw HTML `id="..."` and `name="..."` attributes are also recorded by `note_ids()` so links to manual anchors validate cleanly.

## Link and collision validation

In [`page.blood`](../page.blood), `resolve()` handles every link and image target (skipping URLs with a scheme or `//`):

- **Internal pages:** Matches exact `.md` files, or VitePress-style extensionless paths (`file`, `file.html`, `file/index.html`). Records `(to, anchor, written)` in `page.links`.
- **Site assets:** Any non-Markdown file collected by `find_assets()` (dot-files and dot-dirs are skipped).
- **Repository files:** Paths escaping `source` (`..`) or listed in `others` (folders and non-`SUMMARY.md` Markdown) become GitHub links when `repo` is set, using `/blob/<ref>/` for links and `/raw/<ref>/` for images. Paths escaping `source` are added to `page.outside` and checked with `std.sys.Fs.exists(top/path)`.
- **Excalidraw shape links:** Validated by calling `resolve()` relative to the embedding page. Only `https:`, `http:`, `mailto:`, or relative site/repo targets are allowed.

After all pages render, `broken_links()` checks every recorded `#anchor` against the target page's `anchors` vector. For the newest edition, any entry in `wrong` aborts the build with all errors joined by newlines.

`build()` also checks for:
- `[redirect]` targets missing from `SUMMARY.md`, paths not ending in `.html` or containing `..` / leading `/`, or redirects colliding with generated pages.
- Generated files colliding with copied assets (`${c.source}/${f.path}`).
- Version folder names (`[versions]`) colliding with any generated file or asset path (or named `kozuki`).

## Search index and discovery files

`search_index()` in [`site.blood`](../site.blood) serializes `search.json` containing each non-home page's `url`, `title`, `section`, glyph `sign` strokes, `headings`, and whitespace-normalized `words` — including the extracted text and frame names from every embedded Excalidraw drawing (`p.drawn`).

`found_files()` in [`found.blood`](../found.blood) produces:

- **Markdown mirrors:** Each page's original source written next to its HTML (`p.entry.file`), with repository-relative links rewritten to their full GitHub URLs (`copy_of()` skips fenced code blocks).
- **`llms.txt` and `llms-full.txt`:** Generated for the newest edition unless the docs already provide their own files in `source`. Descriptions are truncated to ~155 bytes via `shorten()` on sentence or word boundaries (including UTF-8 safe handling and `。` boundaries for CJK text).
- **`sitemap.xml`:** Emitted when `address` is set. For older versions, `<link rel="canonical">` and `og:url` point back to the newest edition whenever the same URL exists there.

## Older versions (`versions.blood`)

Each entry under `[versions]` maps a folder-safe version name (`is_version_name()` allows ASCII alphanumerics, `.`, `-`, `_`, not starting with `.`, and not `kozuki`) to a Git tag, branch, or commit:

1. `commit_of()` runs `git rev-parse --verify --quiet --end-of-options <name>^{commit}`, trying both `<at>` and `origin/<at>`.
2. `files_at()` caches snapshots under `~/.cache/kozuki/version-<commit>` (or `$XDG_CACHE_HOME/kozuki`).
3. New snapshots unpack into a temporary `part-<prefix>-<seed>` directory using an isolated `GIT_INDEX_FILE` with `git read-tree` and `git checkout-index --all --prefix=...`, then atomically rename into place. Partial directories older than 1 hour (`HOUR`) are swept.
4. `older()` reads the archived `kozuki.toml` (if present) solely for `source`, `theme_file`, and `vitepress` anchor mode; styling and templates always come from today's config.
5. Mistakes in older versions are collected into `Built.notes` and printed to stderr without failing the build.
6. `version_menu()` and `version_note()` link each page to the matching URL in another version, falling back to that version's `index.html`.
7. `ref_of()` replaces refs containing `HEAD`, `~`, `^`, `@`, or `:` with the resolved commit SHA when building GitHub `/blob/` links.

## Live preview server (`serve.blood`)

`kozuki serve` binds `127.0.0.1:<port>` (default `3000`) via Blood's `http.serve()` and implements a custom `Preview` layer:

- Every request calls `build(dir)` fresh and writes no output files.
- `state()` hashes every generated file's path and text plus every asset's path, size, and modification timestamp with `std.hash.Xxh64`.
- HTML responses inject a 1-second polling script (`watcher()`) that fetches `/kozuki/state` when the tab is visible and reloads if the hash changes.
- When `build(dir)` fails with a `Problem` or `IoError`, `broken()` returns HTTP `500` with the formatted error message and hashes the error message as the state — so fixing the mistake automatically reloads the browser back to the rendered page.
- Like GitHub Pages, extensionless URLs resolve to both `name` and `name.html`.
