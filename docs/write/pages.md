# Pages and the home page

## Add a page

Add a Markdown file, and a line for it in `SUMMARY.md`. A Markdown file that isn't in the list doesn't become a page.

```md
# Summary

[Poneglyph](index.md)

# Start here

- [Install and start](start/install.md)
- [Build your first ledger](start/first-ledger.md)
```

- The pages have the order of the list. It is also the order of "previous" and "next" at the end of a page.
- A heading starts a section. The first one is the title of the list itself and isn't shown.
- A line without a file, such as `- [Backups]()`, is a page you still want to write. It is left out.
- `start/install.md` becomes `start/install.html`. A `README.md` becomes the `index.html` of its folder, as in mdBook.

## The home page

`index.md`, or a `README.md` beside `SUMMARY.md`, is the home page:

1. The top has a picture, the title and the first paragraph. If `kozuki.toml` has a `tagline`, that takes the place of the paragraph.
2. The buttons in it come from [`[[action]]` in the settings](../settings.md#buttons).
3. What else comes before the first heading of the second level stands right below the picture.
4. Every heading of the second level (`##`) starts a band of its own.

## Link to other pages

Write the path of the Markdown file, with a heading if you like:

```md
[the settings](../settings.md#buttons)
```

Kozuki turns it into a link to the finished page, and checks that the page and the heading exist. The path can lead to
any file of the repository. If it isn't a page of the site, the link opens it on GitHub.

## On paper

A printed page has the text without the menus. It shows all tabs and closed boxes, and the addresses of links to other
websites. The browser can also save it as a PDF.

## Pictures and other files

Everything in the source folder that isn't Markdown is copied to the site, so a picture works as usual:

```md
![The parts of the system](images/parts.svg)
```

Files and folders that start with a dot are left out.
