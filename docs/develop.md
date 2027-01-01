# Change the program or the theme

You need [Blood](https://github.com/anomalyco/blood#get-started) 0.0.30 and Clang 16 or newer (Clang 18 or newer on Linux arm64; Apple Clang 17 or newer on macOS arm64). Before a pull request, run
what GitHub runs:

```sh
blood check
blood lint
blood test
blood build -o kozuki && ./kozuki build example
```

## The theme

The pages, their styles and the script of the picture are in [`theme/`](../theme/page.html). The built-in colours and
symbols are in [`look/`](../look/look.blood), written like [a theme of your own](write/theme.md). The program carries a
copy of both folders in [`theme.blood`](../theme.blood). After a change, run this to renew the copy:

```sh
blood run kozuki.embed.main
blood test
```

## Architecture deep dives

Before changing a subsystem, read its deep dive:

::: cards
- [Architecture overview](architecture.md) End-to-end build pipeline, dependencies, and module map.
- [Build pipeline, validation & versions](architecture-pipeline.md) Config parsing, `SUMMARY.md`, anchor slugification, `<<<` embeds, search, and Git versions.
- [Excalidraw renderer](architecture-excalidraw.md) Scene extraction, safety guards, Rough.js/ink rendering, fonts, links, and dark mode.
- [Math, code, Mermaid & themes](architecture-rendering.md) TeX-to-MathML, code markers, Mermaid theming, custom Blood themes, and OKLab palettes.
:::

## Where things are

| File | What it does |
| --- | --- |
| [`main.blood`](../main.blood) | The command line |
| [`config.blood`](../config.blood) | Reads `kozuki.toml` |
| [`serve.blood`](../serve.blood) | Shows the site while someone writes |
| [`summary.blood`](../summary.blood) | Reads `SUMMARY.md` |
| [`prepare.blood`](../prepare.blood) | Formulas, footnotes and boxes |
| [`files.blood`](../files.blood) | Code that a page takes from a file |
| [`page.blood`](../page.blood) | Turns a page into HTML |
| [`code.blood`](../code.blood) | Colours code |
| [`diagram.blood`](../diagram.blood) | Draws diagrams |
| [`excalidraw.blood`](../excalidraw.blood) | Draws the files of Excalidraw |
| [`rough.blood`](../rough.blood) | Draws lines and areas as if by hand |
| [`ink.blood`](../ink.blood) | Draws lines of a pen |
| [`formula.blood`](../formula.blood) | Draws formulas |
| [`glyph.blood`](../glyph.blood) | Carves the signs |
| [`shades.blood`](../shades.blood) | Makes all colours from the few of a theme |
| [`own.blood`](../own.blood) | Compiles the theme of a project |
| [`versions.blood`](../versions.blood) | Gets older versions out of Git, and links them |
| [`found.blood`](../found.blood) | Writes what search engines, chats and AI agents read |
| [`site.blood`](../site.blood) | Puts the site together and writes it |
