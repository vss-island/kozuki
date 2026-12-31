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

[[action]]                                               # the buttons of the home page
label = "Build your first ledger"
page = "start/first-ledger.md"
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

The home page starts with a picture. It takes the place of the first heading and of any HTML that `index.md` has before
its first section.

All other HTML in the Markdown is passed on as it is, so build only docs that you trust.

## Change the theme

The theme is in `theme/`, and the program carries a copy of it. After a change, run:

```sh
blood run kozuki.embed.main
blood test
```

## Not here yet

- A server that shows changes while you write
- Footnotes (`[^1]`)
- Colours that a project chooses itself
- Fonts that are part of the site: they come from Google Fonts
