# Build your first site

## Install Kozuki

You need [Blood](https://github.com/anomalyco/blood#get-started) 0.0.30 and Clang 16 or newer (Clang 18 or newer on Linux arm64; Apple Clang 17 or newer on macOS arm64).

```sh
git clone https://github.com/vss-island/kozuki && cd kozuki
mkdir -p ~/.local/bin
blood build -o ~/.local/bin/kozuki
```

`~/.local/bin` has to be in your `PATH`. Then look at the example:

```sh
kozuki serve example
```

Open `http://localhost:3000` in a browser. When you save a change to the example, the page shows it.

To only publish a site from GitHub, you don't need Kozuki on your computer. [The action](publish.md) builds it for you.

## Add it to your project

Three files are enough.

::: steps
1. Create `kozuki.toml` at the top of the repository:

   ```toml
   title = "My project"
   repo = "https://github.com/me/my-project"
   ```

2. Create `docs/SUMMARY.md` with the list of pages:

   ```md
   # Summary

   [My project](index.md)

   # Guides

   - [Install](install.md)
   ```

3. Create the pages it names, here `docs/index.md` and `docs/install.md`. Each one starts with a heading:

   ```md
   # Install

   Download the program and run it.
   ```
:::

## Build it

```sh
kozuki build path/to/my-project
```

The site is in the folder `site` of your project. Add that folder to `.gitignore`, or choose another one with `out` in
[the settings](settings.md).

> [!TIP]
> Run `kozuki check path/to/my-project` in scripts or CI when you only want to validate links, formulas, and settings without writing output files.
