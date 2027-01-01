# Kozuki

Turns a folder of Markdown into a documentation website, like this one. The Kozuki are the family that carved the poneglyphs, and passed the craft down by blood. This one is written in Blood.

```sh
kozuki check      # looks for broken links and other mistakes
kozuki build      # writes the site
kozuki serve      # shows it while you write
```

![How Kozuki works: kozuki.toml, Markdown pages, Excalidraw drawings, TeX formulas, and optional custom themes flow through Kozuki to build a zero-JS static website](diagrams/how-it-works.excalidraw)

## What you get

- **Plain HTML.** Every page can be read without JavaScript and hosted anywhere, also in a subfolder.
- **Links that work.** A link to a page or a heading that doesn't exist [stops the build](mistakes.md).
- **A sign for every page.** It is carved from the name of the page, in the style of the symbol of the project.
- **Search without a server.** It covers every page. Press <kbd>/</kbd> to try it here.
- **Light and dark.** The button at the top switches between them.
- **An easy move from mdBook.** Kozuki reads the same `SUMMARY.md` and keeps addresses and anchors, so existing links go on working.

## Find your way

::: cards
- [Build your first site](start.md) Install Kozuki, add three files, and build your docs locally.
- [Publish it](publish.md) Deploy to GitHub Pages with the built-in action and PR checks.
- [Pages and the home page](write/pages.md) Organize `SUMMARY.md`, home-page bands, links, and assets.
- [What Markdown can do](write/markdown.md) Excalidraw, TeX formulas, Mermaid, boxes, tabs, steps, cards, and code embeds.
- [Settings](settings.md) Every key of `kozuki.toml`, the 7 built-in symbols, themes, and versioning.
- [When a build stops](mistakes.md) Diagnose build errors and broken links quickly.
:::

## Under the hood

::: cards
- [Architecture overview](architecture.md) Design philosophy, Blood dependencies, and the complete module map.
- [Build pipeline, validation & versions](architecture-pipeline.md) Config checks, anchor modes, `<<<` embeds, search index, and Git archives.
- [Excalidraw renderer](architecture-excalidraw.md) Native Blood rendering of `.excalidraw`, `.svg`, and `.png` scenes to inline SVG.
- [Math, code, Mermaid & themes](architecture-rendering.md) TeX-to-MathML, syntax highlighting, custom Blood themes, and OKLab palettes.
:::

## Not here yet

- Fonts that are part of the site: they come from Google Fonts
