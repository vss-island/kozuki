# Command line

| Command | What it does |
| --- | --- |
| `kozuki build` | Writes the site of the project in this folder |
| `kozuki build DIR` | The same for the project in `DIR`, the folder with `kozuki.toml` |
| `kozuki build DIR --out OUT` | Writes the site to `OUT` and not to the folder that `kozuki.toml` names |
| `kozuki serve` | Shows the site at `http://localhost:3000`, and loads an open page again when you save a change. It takes a `DIR` too |
| `kozuki serve --port PORT` | The same on another port |
| `kozuki check` | Looks for broken links and other mistakes, and writes nothing. It takes a `DIR` too |
| `kozuki --help` | Shows the commands |

`kozuki serve` writes no files, and only your own computer can reach it. If a change has a mistake, the page says what it
is.

A build leaves files from an earlier build alone, also those of pages that are gone. Delete the folder first to start afresh.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | All is well |
| 1 | There is a mistake in the docs or the settings, or a file can't be read or written |
| 2 | Kozuki doesn't understand the command |
