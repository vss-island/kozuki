# Build your first site

## Build Kozuki

You need [Blood](https://github.com/anomalyco/blood#get-started) 0.0.28 and Clang 16 or newer.

```sh
git clone https://github.com/vss-island/kozuki && cd kozuki
blood build -o kozuki
./kozuki build example      # writes example/site
```

Open `example/site/index.html` in a browser to see the result. Search needs a web server, because browsers don't let a
page opened from disk read other files:

```sh
python3 -m http.server --directory example/site
```

To only publish a site from GitHub, you don't need Kozuki on your computer. [The action](publish.md) builds it for you.

## Add it to your project

Three files are enough.

`kozuki.toml`, at the top of the repository:

```toml
title = "My project"
repo = "https://github.com/me/my-project"
```

`docs/SUMMARY.md`, the list of pages:

```md
# Summary

[My project](index.md)

# Guides

- [Install](install.md)
```

And the pages it names, here `docs/index.md` and `docs/install.md`. Each one starts with a heading:

```md
# Install

Download the program and run it.
```

## Build it

```sh
kozuki build path/to/my-project
```

The site is in the folder `site` of your project. Add that folder to `.gitignore`, or choose another one with `out` in
[the settings](settings.md).
