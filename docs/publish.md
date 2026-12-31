# Publish it

The site is a folder of files, so any web server can show it. For GitHub Pages, this repository has an action that builds
the site.

## GitHub Pages

1. In the settings of your repository, open **Pages** and choose **GitHub Actions** as the source.
2. Set `base` in `kozuki.toml` to the name of the repository between slashes, such as `base = "/my-project/"`. It lets the
   page for missing addresses find its styles.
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

## Check pull requests

The action fails when a link is broken. To see that before you merge, also run it on pull requests, and publish only
from `main`. [The workflow of this site](../.github/workflows/docs.yml) does both.
