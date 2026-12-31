# Kozuki

Kozuki turns a folder of Markdown into a documentation website. It is written in
[Blood](https://github.com/anomalyco/blood) and made for the projects of [vss-island](https://github.com/vss-island).

The Kozuki are the family that carved the poneglyphs, and passed the craft down by blood.

- **Every page is plain HTML,** so it can be read without JavaScript and hosted anywhere, also in a subfolder.
- **Every page has a sign of its own,** carved from its name.
- **A broken link stops the build,** and so does a link to a heading that doesn't exist.
- **It reads the `SUMMARY.md` of mdBook** and keeps its addresses and anchors, so existing links go on working.

## Build a site

You need [Blood](https://github.com/anomalyco/blood#get-started) 0.0.28 and Clang 16 or newer.

```sh
blood build -o kozuki
./kozuki build example      # writes example/site
./kozuki check example      # only looks for mistakes
```

## Use it in a project

Put a `kozuki.toml` at the top of the repository:

```toml
title = "Poneglyph"
tagline = "A SQL database written in Rust."              # default: the first paragraph of index.md
repo = "https://github.com/vss-island/poneglyph"         # for links to files outside the docs
source = "docs"                                          # the folder with SUMMARY.md; this is the default
out = "site"                                             # this is the default
logo = "images/symbol.svg"                               # an SVG inside the source folder
symbol = "stone"                                         # what floats over the sea of the home page; this is the default
theme = "blood"                                          # the colours; this is the default
base = "/poneglyph/"                                     # where the site is on its server, for a 404 page
anchors = "vitepress"                                    # make the anchors of VitePress and not those of mdBook

[[action]]                                               # the buttons of the home page
label = "Build your first ledger"
page = "start/first-ledger.md"

[redirect]                                               # old addresses that lead to a page
"introduction.html" = "index.md"
```

`SUMMARY.md` lists the pages in order. Headings start a section, and `index.md` is the home page.
As in mdBook, a `README.md` is the index of its folder:

```md
# Summary

[Poneglyph](index.md)

# Start here

- [Install and start](start/install.md)
- [Build your first ledger](start/first-ledger.md)
```

The home page starts with a picture, the title and the first paragraph of `index.md`. What else comes before its first
section stands right below the picture, and every section gets a band of its own.

The picture is an animation of one of these symbols. Each comes apart and closes again, and with reduced motion it stands still:

| `symbol` | What it shows |
| --- | --- |
| `stone` | A carved cube that splits into shards |
| `tree` | A tree with a crown of carved blocks |
| `tortoise` | A tortoise with branches that grow out of its shell |
| `apple` | An apple of metal ribs around a glowing core |
| `neuron` | A neuron that sends signals to the nodes around it |
| `owl` | An owl that spreads its wings |

The colours of the whole site come from a `theme`. Every theme has a light and a dark side, and goes with every symbol:

| `theme` | Colours |
| --- | --- |
| `blood` | Red, with signs of ice |
| `forest` | Green, with signs of pale gold |
| `ember` | Burnt orange, with signs of ice |
| `lagoon` | Teal, with signs of pale gold |
| `cobalt` | Blue, with signs of ice |
| `orchid` | Violet, with signs of ice |

Links can lead to any file of the repository. Those to pages stay on the site, and the others open on GitHub.

All other HTML in the Markdown is passed on as it is, so build only docs that you trust.

## Publish it

The action of this repository builds the site, so a workflow only has to publish it:

```yaml
steps:
  - uses: actions/checkout@v7
  - uses: vss-island/kozuki@main                         # better: the full SHA of a commit
    id: docs
  - uses: actions/upload-pages-artifact@v5
    with:
      path: ${{ steps.docs.outputs.path }}
```

It runs on Linux and needs `ubuntu-24.04` or newer.

## What Markdown can do

Everything that GitHub shows: tables, task lists, footnotes and boxes such as `> [!NOTE]`. Also:

- **Diagrams** in a code block with the language `mermaid`. They become pictures when the site is built.
- **Boxes of VitePress:** `::: tip Title` up to a line of `:::`. There are `info`, `tip`, `warning`, `danger` and `details`.
- **Tabs** of code blocks, between `::: code-group` and `:::`. The name of a tab is in brackets, as in
  <code>```json [config.json]</code>.

[The example](example/docs/guides/write.md) shows most of it.

## Change the theme

The theme is in `theme/`, and the program carries a copy of it. After a change, run:

```sh
blood run kozuki.embed.main
blood test
```

## Not here yet

- A server that shows changes while you write
- Colours of your own, beyond the themes
- Fonts that are part of the site: they come from Google Fonts
