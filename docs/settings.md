# Settings

The settings are in `kozuki.toml`. Only `title` is needed. A setting that Kozuki doesn't know is an error, so a
misspelled one can't go unnoticed.

| Setting | Default | Meaning |
| --- | --- | --- |
| `title` | | The name of the project |
| `tagline` | the first paragraph of `index.md` | The text below the title of the home page |
| `repo` | none | The address of the repository, for links to files outside the docs |
| `source` | `"docs"` | The folder with `SUMMARY.md` |
| `out` | `"site"` | Where the site goes. It can't be inside `source` |
| `logo` | none | An SVG inside the source folder |
| `base` | none | The folder of the site on its server, such as `"/poneglyph/"`. With it, the site gets a page for missing addresses, `404.html` |
| `anchors` | `"mdbook"` | How headings get their addresses. `"vitepress"` makes them the way VitePress does |

## Buttons

Each `[[action]]` is a button on the home page. The page has to be in `SUMMARY.md`:

```toml
[[action]]
label = "Build your first ledger"
page = "start/first-ledger.md"
```

## Old addresses

When a page moves, `[redirect]` sends visitors of its old address to the new page:

```toml
[redirect]
"introduction.html" = "index.md"
```

The old address is on the left, and a page from `SUMMARY.md` on the right.

## A whole file

```toml
title = "Poneglyph"
tagline = "A SQL database written in Rust."
repo = "https://github.com/vss-island/poneglyph"
source = "docs"
out = "target/docs"
logo = "images/symbol.svg"
base = "/poneglyph/"

[[action]]
label = "Build your first ledger"
page = "start/first-ledger.md"

[redirect]
"introduction.html" = "index.md"
```
