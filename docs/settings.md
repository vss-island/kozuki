# Settings

The settings are in `kozuki.toml`. Only `title` is needed. A setting that Kozuki doesn't know is an error, so a
misspelled one can't go unnoticed.

<div class="filterable" data-label="Filter settings">

| Setting | Default | Meaning |
| --- | --- | --- |
| `title` | | The name of the project |
| `tagline` | the first paragraph of `index.md` | The text below the title of the home page |
| `repo` | none | The address of the repository, for links to files outside the docs |
| `source` | `"docs"` | The folder with `SUMMARY.md` |
| `out` | `"site"` | Where the site goes. It can't be inside `source` |
| `logo` | none | An SVG inside the source folder |
| `symbol` | `"stone"` | What the picture of the home page shows. See [symbols and themes](#symbols-and-themes) |
| `theme` | `"blood"` | The colours of the whole site, or a file with [a theme of your own](write/theme.md) |
| `address` | none | The whole address of the site, such as `"https://vsslog.dev/poneglyph/"`. [What it is for](publish.md#help-others-find-your-pages) |
| `image` | none | A PNG or JPEG inside the source folder that chats show with a link. It needs an `address` |
| `base` | the folder in `address` | The folder of the site on its server, such as `"/poneglyph/"`. With it, the site gets a page for missing addresses, `404.html` |
| `version` | none | The name of the version that the docs are about, shown at the top. See [older versions](#older-versions) |
| `anchors` | `"mdbook"` | How headings get their addresses. `"vitepress"` makes them the way VitePress does |

</div>

## Symbols and themes

The home page shows a moving symbol in a landscape of its own. For readers who prefer reduced motion, it stands still.

| `symbol` | What it shows | Where |
| --- | --- | --- |
| `"stone"` | A carved cube that splits into shards | A field of lilies |
| `"tree"` | A tree with a crown of carved blocks | A meadow in the wind |
| `"tortoise"` | A tortoise with branches that grow out of its shell | Calm water with reeds |
| `"apple"` | An apple of metal ribs around a glowing core | A lagoon with towers of rock |
| `"neuron"` | A neuron that sends signals to the nodes around it | A meadow with fireflies |
| `"chisel"` | A hammer and a chisel that carve signs into a stone | High grass by a wooden gate |
| `"giants"` | A king of the giants, who leads a group of slightly shorter giants | Behind a forest |

The symbol also decides what the signs of the pages look like: with `"tree"`, every page has a small tree of its own.

A theme colours every page, in light and dark. Any theme goes with any symbol. For other colours, or a symbol that nobody
else has, [write a theme of your own](write/theme.md).

| `theme` | Colours |
| --- | --- |
| `"blood"` | Red and ice |
| `"forest"` | Green and pale gold |
| `"ember"` | Burnt orange and ice |
| `"lagoon"` | Teal and pale gold |
| `"cobalt"` | Blue and ice |
| `"obsidian"` | Dark stone and gold |
| `"orchid"` | Violet and ice |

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

## Older versions

Readers who still use an older version of your project can read its docs too. Name today's version, and give each older one
a tag or a branch of Git:

```toml
version = "2.0"

[versions]
"1.0" = "v1.0"
"0.9" = "old-docs"
```

The newest docs stay where they are, and version 1.0 goes to the folder `1.0/` of the site. A menu at the top leads to the
same page in another version, or to the home page of that version if it has no such page.

- An older version has its own pages and pictures, its own search, and code [from the files](write/markdown.md#code-from-a-file)
  as they were. It gets the look and the settings of today.
- Its pages say that they are about an older version. Search engines are sent to the newest one.
- Nobody can correct the past, so a mistake such as a broken link doesn't stop the build. Kozuki lists those it finds.
- The version needs a `SUMMARY.md` in the docs folder. If its `kozuki.toml` names another `source`, Kozuki looks there.
- Kozuki needs Git for this. It keeps the files of each version in `~/.cache/kozuki`, which you can delete at any time.

The [action](publish.md#the-action) fetches tags and branches itself. For a commit, set `fetch-depth: 0` at
`actions/checkout`.

## A whole file

```toml
title = "Poneglyph"
tagline = "A SQL database written in Rust."
repo = "https://github.com/vss-island/poneglyph"
source = "docs"
out = "target/docs"
logo = "images/symbol.svg"
address = "https://vsslog.dev/poneglyph/"
image = "images/preview.png"

[[action]]
label = "Build your first ledger"
page = "start/first-ledger.md"

[redirect]
"introduction.html" = "index.md"
```
