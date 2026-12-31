# Kozuki

Turns a folder of Markdown into a documentation website, like this one. The Kozuki are the family that carved the poneglyphs, and passed the craft down by blood. This one is written in Blood.

```sh
kozuki check      # looks for broken links and other mistakes
kozuki build      # writes the site
kozuki serve      # shows it while you write
```

## What you get

- **Plain HTML.** Every page can be read without JavaScript and hosted anywhere, also in a subfolder.
- **Links that work.** A link to a page or a heading that doesn't exist [stops the build](mistakes.md).
- **A sign for every page.** It is carved from the name of the page, in the style of the symbol of the project.
- **Search without a server.** It covers every page. Press <kbd>/</kbd> to try it here.
- **Light and dark.** The button at the top switches between them.
- **An easy move from mdBook.** Kozuki reads the same `SUMMARY.md` and keeps addresses and anchors, so existing links go on working.

## Find your way

| You want to | Read |
| --- | --- |
| Make a site from your Markdown | [Build your first site](start.md) |
| Put it on GitHub Pages | [Publish it](publish.md) |
| Add a page or change the home page | [Pages and the home page](write/pages.md) |
| Use diagrams, drawings, boxes or tabs | [What Markdown can do](write/markdown.md) |
| Look up a line of `kozuki.toml` | [Settings](settings.md) |
| Understand an error | [When a build stops](mistakes.md) |

## Not here yet

- Colours of your own, beyond the themes
- Fonts that are part of the site: they come from Google Fonts
