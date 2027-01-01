# When a build stops

Kozuki writes nothing if it finds a mistake, so a broken site is never published. `kozuki check` looks for the same
mistakes without writing a site.

It lists all broken links at once. Other mistakes stop it at the first one.

<div class="filterable" data-label="Filter error messages">

| Kozuki says | What to do |
| --- | --- |
| `"…" leads to nothing` | Correct the link. The path counts from the folder of the page it is on |
| `"…" has no region called "…"` | Check the name after `#`, and the [`#region` in the file](write/markdown.md#code-from-a-file) |
| `a block of code has … lines, so {…} can't be highlighted` | Count the lines again. The first one is 1 |
| `the formula … can't be read` | Correct what the message names. If it isn't a formula, write `\$` for the dollar sign. [Formulas](write/markdown.md#formulas) |
| `kozuki.toml: there is no setting called "…"` | Look for a typing mistake. [All settings](settings.md) |
| `kozuki.toml: address has to be the whole address` | Begin with `https://` and end with a slash |
| `kozuki.toml: there is no picture …` | Put the `image` inside the docs, and write its path from there |
| `Git has no tag, branch or commit called "…" here` | Fetch it with `git fetch --tags`, or correct the name under `[versions]` |
| `kozuki.toml: version … would go to the same folder as …` | Give the version or the folder in your docs another name |
| `kozuki.toml: there is no symbol "…"`, or no theme | Pick one from the list in the message. [What they look like](settings.md#symbols-and-themes) |
| `… has a mistake`, with the name of your theme | Correct the line that the message names. [How to write a theme](write/theme.md) |
| `… is a program in Blood, and Blood isn't installed` | [Install Blood](https://github.com/anomalyco/blood#get-started). Only a theme of your own needs it |
| `SUMMARY.md needs an index.md or a README.md, which becomes the home page` | Add the home page to the list, such as `[My project](index.md)` |
| `SUMMARY.md: "…" is listed twice` | Keep one of the two lines |
| `… can't be read. Is it there?` | Create the file that `SUMMARY.md` or `kozuki.toml` names, or correct its path |
| `The site can't go to "…"` | Choose an `out` that is neither the project itself nor inside the docs |
| `… has the name of a file that Kozuki writes` | Rename your file. The site has its own `kozuki/` folder and `search.json` |

</div>

Links to other websites aren't checked, because Kozuki opens no connection.
