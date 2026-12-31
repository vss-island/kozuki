# Command line

| Command | What it does |
| --- | --- |
| `kozuki build` | Writes the site of the project in this folder |
| `kozuki build DIR` | The same for the project in `DIR`, the folder with `kozuki.toml` |
| `kozuki build DIR --out OUT` | Writes the site to `OUT` and not to the folder that `kozuki.toml` names |
| `kozuki check` | Looks for broken links and other mistakes, and writes nothing. It takes a `DIR` too |
| `kozuki --help` | Shows the commands |

A build leaves files from an earlier build alone, also those of pages that are gone. Delete the folder first to start afresh.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | All is well |
| 1 | There is a mistake in the docs or the settings, or a file can't be read or written |
| 2 | Kozuki doesn't understand the command |
