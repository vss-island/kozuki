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
