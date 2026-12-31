# Change the program or the theme

You need [Blood](https://github.com/anomalyco/blood#get-started) 0.0.28 and Clang 16 or newer. Before a pull request, run
what GitHub runs:

```sh
blood check
blood lint
blood test
blood build -o kozuki && ./kozuki build example
```

## The theme

The theme is in [`theme/`](../theme/page.html), and the program carries a copy of it in
[`theme.blood`](../theme.blood). After a change, run this to renew the copy:

```sh
blood run kozuki.embed.main
blood test
```

## Where things are

| File | What it does |
| --- | --- |
| [`main.blood`](../main.blood) | The command line |
| [`config.blood`](../config.blood) | Reads `kozuki.toml` |
| [`serve.blood`](../serve.blood) | Shows the site while someone writes |
| [`summary.blood`](../summary.blood) | Reads `SUMMARY.md` |
| [`prepare.blood`](../prepare.blood) | Footnotes, boxes and tabs |
| [`page.blood`](../page.blood) | Turns a page into HTML |
| [`code.blood`](../code.blood) | Colours code |
| [`diagram.blood`](../diagram.blood) | Draws diagrams |
| [`glyph.blood`](../glyph.blood) | Carves the signs |
| [`site.blood`](../site.blood) | Puts the site together and writes it |
