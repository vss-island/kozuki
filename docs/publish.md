# Publish it

The site is a folder of files, so any web server can show it. For GitHub Pages, this repository has an action that builds
the site.

## GitHub Pages

1. In the settings of your repository, open **Pages** and choose **GitHub Actions** as the source.
2. Set `address` in `kozuki.toml` to the address that the site will have, such as
   `address = "https://my-name.github.io/my-project/"`. It ends with a slash.
3. Add this workflow as `.github/workflows/docs.yml`:

```yaml
name: Docs
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  publish:
    runs-on: ubuntu-24.04
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
      - uses: vss-island/kozuki@main
        id: docs
      - uses: actions/upload-pages-artifact@v5
        with:
          path: ${{ steps.docs.outputs.path }}
      - uses: actions/deploy-pages@v5
        id: deployment
```

::: tip Pin the version
Put the full SHA of a commit in place of `main`, as in `vss-island/kozuki@0357d64b6a6ed580037dc84b268f868c5904e32d`.
Then your site only changes when you want it to.
:::

## The action

| | Name | Meaning |
| --- | --- | --- |
| Input | `directory` | The folder with `kozuki.toml`. Default: the top of the repository |
| Output | `path` | The folder with the finished site |

It runs on Linux and needs `ubuntu-24.04` or newer. The first run builds Kozuki itself. Later runs take it from the cache
until its source changes.

## Help others find your pages

Every site has these, without any setting:

- a title and a description on each page, which chats show with a link
- a copy of each page as Markdown, at the address of the page with `.md` in place of `.html`. The button **Copy page** puts it
  on the clipboard. The home page has the copy, but not the button
- [`llms.txt`](https://llmstxt.org), a list of the pages for AI agents, and `llms-full.txt` with the text of all pages

With an `address`, the site also gets:

- a `sitemap.xml` for search engines
- the official address on each page, so a copy of the site elsewhere doesn't compete with it
- whole addresses in `llms.txt`
- the picture that you name in `image`, for link previews. 1200 by 630 pixels fits most chats

If your docs have an `llms.txt`, an `llms-full.txt` or a `sitemap.xml`, Kozuki uses yours.

## Check pull requests

The action fails when a link is broken. To see that before you merge, also run it on pull requests, and publish only
from `main`. [The workflow of this site](../.github/workflows/docs.yml) does both.
