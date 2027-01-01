# Kozuki

[![Documentation](https://img.shields.io/badge/docs-vsslog.dev-blue)](https://vsslog.dev/kozuki/)
[![CI status](https://github.com/vss-island/kozuki/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/vss-island/kozuki/actions/workflows/test.yml?query=branch%3Amain)
[![Language: Blood](https://img.shields.io/badge/language-Blood-dc1f3a?logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjMzMCAyODUgMzY0IDQ2MCI%2BPHBhdGggZD0iTTQ5NC43NSAzMDcuMzdBMjAgMjAgMCAwIDEgNTI5LjI1IDMwNy4zN0w2NDguMjQgNTA5Ljk5QTE1OCAxNTggMCAxIDEgMzc1Ljc2IDUwOS45OVoiIGZpbGw9IiNmZmYiLz48L3N2Zz4%3D)](https://blood-lang.org)
[![License](https://img.shields.io/github/license/vss-island/kozuki)](https://github.com/vss-island/kozuki/blob/main/LICENSE)

Kozuki turns a folder of Markdown into a documentation website. It is written in
[Blood](https://github.com/anomalyco/blood) and made for the projects of [vss-island](https://github.com/vss-island).

The Kozuki are the family that carved the poneglyphs, and passed the craft down by blood.

**[Read the documentation](https://vsslog.dev/kozuki/)**, a site that Kozuki builds from [`docs/`](docs/index.md).

- **Every page is plain HTML,** so it can be read without JavaScript and hosted anywhere, also in a subfolder.
- **Every page has a sign of its own,** carved from its name in the style of the project.
- **A broken link stops the build,** and so does a link to a heading that doesn't exist.
- **It reads the `SUMMARY.md` of mdBook** and keeps its addresses and anchors, so existing links go on working.

## Install

You need [Blood](https://github.com/anomalyco/blood#get-started) 0.0.30 and Clang 16 or newer (Clang 18 or newer on Linux arm64; Apple Clang 17 or newer on macOS arm64).

```sh
git clone https://github.com/vss-island/kozuki && cd kozuki
mkdir -p ~/.local/bin
blood build -o ~/.local/bin/kozuki
```

`~/.local/bin` has to be in your `PATH`. Then try it on the example:

```sh
kozuki build example      # writes example/site
kozuki check example      # only looks for mistakes
kozuki serve example      # shows it at http://localhost:3000 while you write
```

`kozuki serve` loads an open page again when you save a change. If the change has a mistake, the page says what it is.
Only your own computer can reach the server.

## Use it in a project

Put a `kozuki.toml` at the top of the repository:

```toml
title = "Poneglyph"
tagline = "A SQL database written in Rust."              # default: the first paragraph of index.md
repo = "https://github.com/vss-island/poneglyph"         # for links to files outside the docs
source = "docs"                                          # the folder with SUMMARY.md; this is the default
out = "site"                                             # this is the default
logo = "images/symbol.svg"                               # an SVG inside the source folder
symbol = "stone"                                         # what the picture of the home page shows; this is the default
theme = "blood"                                          # the colours, or a file of your own; this is the default
address = "https://vsslog.dev/poneglyph/"               # where the site is, for search engines and link previews
image = "images/preview.png"                             # a picture that chats show with a link
anchors = "vitepress"                                    # make the anchors of VitePress and not those of mdBook

version = "2.0"                                          # the version that the docs are about

[versions]                                               # older ones, each with its tag or branch
"1.0" = "v1.0"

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

The picture is an animation. There are [seven symbols and seven colour themes](docs/settings.md#symbols-and-themes) to choose from,
or a project brings [a theme of its own](docs/write/theme.md): a small Blood file with its colours, symbol and landscape.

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
- **Drawings** of [Excalidraw](https://excalidraw.com), shown like a picture: `![What it shows](images/drawing.excalidraw)`.
- **Formulas** in the language of TeX: `$x^2$`, or `$$` around lines of their own. Browsers draw them without JavaScript.
- **Boxes of VitePress:** `::: tip Title` up to a line of `:::`. There are `info`, `tip`, `warning`, `danger` and `details`.
  A box in a list needs the indent of its list item.
- **Tabs** of code blocks, between `::: code-group` and `:::`. The name of a tab is in brackets, as in
  <code>```json [config.json]</code>.
- **Steps and cards:** a numbered list in `::: steps`, and a list of links in `::: cards`.
- **Marked lines:** <code>```ts {2,4-6}</code> highlights lines, `// [!code ++]` marks one as added, and `:line-numbers` counts them.
- **Code from a file** of the repository: `<<< ../src/main.rs#region`. The build stops when it is gone.

[The example](example/docs/guides/write.md) shows most of it.

## Architecture

Read how Kozuki works internally:

- [Architecture overview](docs/architecture.md) — design philosophy, dependencies, and module map
- [Build pipeline, validation & versions](docs/architecture-pipeline.md) — config, `SUMMARY.md`, anchors, `<<<` embeds, search, and Git archives
- [Excalidraw renderer](docs/architecture-excalidraw.md) — `.excalidraw` / `.svg` / `.png` decoding, safety guards, Rough.js/ink geometry, and dark mode
- [Math, code, Mermaid & themes](docs/architecture-rendering.md) — TeX-to-MathML, code markers, Mermaid token rewriting, custom Blood themes, and OKLab palettes

## Change the theme

The pages are in `theme/`, the built-in colours and symbols in `look/`, and the program carries a copy of both. After a change, run:

```sh
blood run kozuki.embed.main
blood test
```

## Not here yet

- Fonts that are part of the site: they come from Google Fonts

## License

[MIT](LICENSE). Every site gets a copy of the notices as `kozuki/license.txt`, so you don't have to add anything. The font of
drawings, Excalifont, has a license of its own, which is in there too. The text
of your documentation stays yours.

The built program also contains parts of Blood, which is under the MIT License too. If you pass the program on, add
[Blood's license](https://github.com/anomalyco/blood/blob/v0.0.30/LICENSE), its
[third-party notices](https://github.com/anomalyco/blood/blob/v0.0.30/THIRD-PARTY-NOTICES.md) and the
[Unicode license](https://github.com/anomalyco/blood/blob/v0.0.30/UNICODE-LICENSE.txt).
