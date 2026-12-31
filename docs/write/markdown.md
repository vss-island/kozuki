# What Markdown can do

Everything that GitHub shows works here: tables, task lists, footnotes[^1] and code with colours. This page shows what
goes beyond that, each with the Markdown that makes it.

[^1]: Such as this one. Write `[^1]` in the text, and `[^1]: Such as this one.` on a line of its own.

## Boxes

Both the way of GitHub and that of VitePress work:

```md
> [!NOTE]
> GitHub shows this box too.

::: warning Before you start
Make a backup.
:::
```

> [!NOTE]
> GitHub shows this box too.

::: warning Before you start
Make a backup.
:::

GitHub has `NOTE`, `TIP`, `IMPORTANT`, `WARNING` and `CAUTION`. VitePress has `info`, `tip`, `warning` and `danger`, and
`details` for a box that is closed at first:

::: details A closed box
Until somebody opens it.
:::

## Lines of code

Numbers in braces highlight lines, and `:line-numbers` counts them. Write `:line-numbers=7` to start at another number:

````md
```toml:line-numbers {2,4-5}
title = "Poneglyph"
repo = "https://github.com/vss-island/poneglyph"

[[action]]
label = "Build your first ledger"
```
````

```toml:line-numbers {2,4-5}
title = "Poneglyph"
repo = "https://github.com/vss-island/poneglyph"

[[action]]
label = "Build your first ledger"
```

A comment at the end of a line marks it, and isn't shown. Use the comments of the language, such as `//`, `#`, `--` or
`<!-- -->`:

````md
```ts
const port = 3000 // [!code --]
const port = 8080 // [!code ++]
```
````

```ts
const port = 3000 // [!code --]
const port = 8080 // [!code ++]
```

| Comment | What it does |
| --- | --- |
| `[!code highlight]` | Highlights the line |
| `[!code ++]` and `[!code --]` | Shows it as added or removed. The copy button leaves removed lines out |
| `[!code focus]` | Dims all other lines until someone points at the code |
| `[!code error]` and `[!code warning]` | Colours it as a mistake or a risk |

`[!code highlight:3]` marks three lines, starting with this one. A comment on a line of its own is for the next line.
In a block of the language `md` these comments stay as they are.

## Code from a file

A line with `<<<` shows a file of the repository, so an example can be code that your tests run:

```md
<<< ../../example/docs/theme.blood#compass{2}
```

<<< ../../example/docs/theme.blood#compass{2}

- The path counts from the folder of the page. `@/` at its start is the source folder.
- After `#` comes the name of a region, if you don't want the whole file. Put `// #region compass` and
  `// #endregion compass` around it in the file, as comments of its language. `ANCHOR: compass` and `ANCHOR_END: compass`,
  the way of mdBook, work too.
- The braces can hold lines to highlight, another language and `:line-numbers`, as in `{1,3-4 rust:line-numbers}`.
- `[A name]` at the end takes the place of the name of the file.

The build stops when the file or the region is gone. A file has to be inside the repository, and Git's own files are
never shown.

## Steps

A numbered list between `::: steps` and `:::` becomes a series of steps:

```md
::: steps
1. Write a page.
2. Add it to `SUMMARY.md`.
3. Look at it with `kozuki serve`.
:::
```

::: steps
1. Write a page.
2. Add it to `SUMMARY.md`.
3. Look at it with `kozuki serve`.
:::

A step can hold more than a line, such as a block of code. Give that the indent of the text of the step.

## Cards

A list of links between `::: cards` and `:::` becomes a row of cards. A card that leads to a page shows its sign:

```md
::: cards
- [Pages](pages.md) Add a page, and fill the home page.
- [Your own theme](theme.md) Choose the colours and draw a symbol.
:::
```

::: cards
- [Pages](pages.md) Add a page, and fill the home page.
- [Your own theme](theme.md) Choose the colours and draw a symbol.
:::

The first link of an item decides where the whole card leads.

## Tabs

Several code blocks can share one place. The name of a tab is in brackets:

````md
::: code-group

```sh [Build]
kozuki build
```

```sh [Check]
kozuki check
```

:::
````

::: code-group

```sh [Build]
kozuki build
```

```sh [Check]
kozuki check
```

:::

## Diagrams

A code block with the language `mermaid` becomes a picture when the site is built, so readers need no JavaScript for it:

````md
```mermaid
flowchart LR
    A[Markdown] --> B[Kozuki]
    B --> C[Website]
```
````

```mermaid
flowchart LR
    A[Markdown] --> B[Kozuki]
    B --> C[Website]
```

## Drawings of Excalidraw

Save a drawing of [Excalidraw](https://excalidraw.com) in the folder of the docs, and show it like a picture:

```md
![Pages and drawings go into Kozuki, which builds your website](../images/drawing.excalidraw)
```

![Pages and drawings go into Kozuki, which builds your website](../images/drawing.excalidraw.svg)

It keeps its hand-drawn look and becomes part of the page when the site is built. On a dark page its colours change as they
do in Excalidraw. The search finds the words in it, and the text in brackets describes it to those who can't see it.

These files work:

| File | What to know |
| --- | --- |
| `.excalidraw` | What Excalidraw saves. GitHub doesn't show it as a picture. |
| `.excalidraw.svg`, `.excalidraw.png` | Export the picture with "Embed scene" turned on. GitHub shows it too, and Excalidraw can still open it. |

A link on a shape works on the page. It can be an address, or the path of a page such as `pages.md`, written as in the
Markdown of the page that shows the drawing. A website inside a drawing isn't loaded, and its address stands there instead.

A drawing can have up to 32 MB of pictures. If its shapes need far too many lines to fill them, the build stops and says so.

Chinese, Japanese and Korean text has the font of the reader's computer, not a hand-drawn one.

## Formulas

Formulas in the language of TeX stand between dollar signs, `$` in a line and `$$` for one on lines of its own:

```md
A page of $n$ words takes $\frac{n}{200}$ minutes.

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2} \tag{1}
$$
```

A page of $n$ words takes $\frac{n}{200}$ minutes.

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2} \tag{1}
$$

- A block of code with the language `math` works too, as on GitHub.
- Readers need no JavaScript for it: a formula becomes MathML, which browsers draw themselves.
- Prices and names such as $5 or $HOME stay text, because a formula has no space inside its signs and no letter or digit
  right after them. If two dollar signs in a line are taken for a formula by mistake, write `\$`.
- In a table, write `\|` for a line in a formula, because `|` ends the cell.
- The names of pages in `SUMMARY.md` are plain text, so a formula there stays as you wrote it.
- A command that Kozuki doesn't know stops the build. It knows those for Greek letters, signs, fractions, roots, sums,
  brackets, accents, matrices, `cases`, `aligned`, `\text`, `\color` and more, but not `\label` and `\ref`.

## A statement and its result

A `sql` block and the `text` block right after it are shown as one:

```sql
SELECT 1 + 1 AS sum;
```

```text
 sum
-----
   2
```

## Search in a long table

Put a table in this `div` to get a box that filters its rows. The empty lines are needed:

```md
<div class="filterable" data-label="Search the languages">

| Language | Name in a code block |
| --- | --- |
| Rust | `rust` |

</div>
```

<div class="filterable" data-label="Search the languages">

| Language | Name in a code block |
| --- | --- |
| Rust | `rust` |
| Go | `go` |
| Python | `python` |
| Blood | `blood` |

</div>

## HTML

All other HTML in the Markdown is passed on as it is, so build only docs that you trust.
