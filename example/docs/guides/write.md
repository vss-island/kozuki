# Write a page

Add a Markdown file, and a line for it in `SUMMARY.md`.

## Link to other pages

Write the path of the Markdown file, such as [the results](results.md#a-statement-and-its-result). Kozuki turns it into a
link to the finished page and checks that the heading exists.

## Search in a long table

<div class="filterable" data-label="Search the table">

| Setting | Meaning |
| --- | --- |
| `title` | The name of the project |
| `source` | The folder with the Markdown |

</div>

## Draw a diagram

```mermaid
flowchart LR
    A[Markdown] --> B[Kozuki]
    B --> C[Website]
```

## Show a drawing

![Pages and drawings go into Kozuki, which builds your website](../images/drawing.excalidraw)

## Show several ways

::: code-group

```sh [Build]
kozuki build
```

```sh [Check]
kozuki check
```

:::

::: tip Before you publish
`kozuki check` finds links that lead nowhere[^1].
:::

[^1]: Only those inside the docs and the repository. It opens no other websites.
