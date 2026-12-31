# A theme of your own

A theme is a small Blood file in your repository. It decides the colours of the site, what the picture on the home page
shows, and what the signs of the pages look like. Kozuki runs it when it builds the docs.

## Start with two colours

Write `docs/theme.blood`:

```blood
namespace theme

pub fn theme() -> look.Theme {
    look.theme("#0b6e8a", "#ffe3a0").showing(look.tree())
}
```

And name it in `kozuki.toml`. The file also decides the symbol, so leave out `symbol`:

```toml
theme = "docs/theme.blood"
```

The first colour is that of the whole site, and Kozuki makes all shades from it, for light and dark pages. Whichever
colour you take, text stays easy to read. The second one is for the page signs, the
buttons and other things that glow, so it has to be a light colour.

`kozuki serve` shows each change when you save the file.

## Change more

A built-in theme is a good start, because you only write what differs:

```blood
pub fn theme() -> look.Theme {
    look.forest()
        .starry()
        .showing(look.apple().stands_in([.Water, .Trees, .Fireflies]))
        .css("#k-top { height: 72px }")
}
```

| Function | What it does |
| --- | --- |
| `look.theme(accent, glow)` | A theme from two colours |
| `look.blood()`, `forest()`, `ember()`, `lagoon()`, `cobalt()`, `obsidian()`, `orchid()` | The [built-in themes](../settings.md#symbols-and-themes) |
| `.showing(symbol)` | Sets the symbol of the home page |
| `.painted(look.Paint { … })` | Sets the eleven colours of the landscape. Without it, they are made from the first colour |
| `.lit_by(look.Light { rock, sign, halo })` | Sets the colour of the symbol, and the light of the signs on it |
| `.starry()` | Puts stars in the sky |
| `.scenery(glsl)` | Paints something of your own into the landscape |
| `.css(text)` | Adds CSS after the styles of Kozuki |

The symbols are `look.stone()`, `tree()`, `tortoise()`, `apple()`, `neuron()`, `chisel()` and `giants()`. These change one:

| Function | What it does |
| --- | --- |
| `.stands_in([…])` | Chooses the parts of the landscape: `.Lilies`, `.Gate`, `.Trees`, `.Forest`, `.Water`, `.Towers` and `.Fireflies` |
| `.signs(always, […])` | Sets the strokes of the page signs |
| `.says(text)` | Describes the picture for people who don't see it. Do this when you change the landscape |

[The built-in themes](../../look/themes.blood) are written the same way, so you can copy one and change its colours.

## Draw your own symbol

A symbol is a shape in GLSL, the language of graphics cards. `look.symbol(says, glsl)` makes one from four functions:

| Function | What it gives |
| --- | --- |
| `vec3 at()` | Where the symbol floats |
| `float reach()` | The square of the radius of a ball that holds all of it |
| `float map(vec3 p)` | How far the place `p` is from the surface |
| `vec3 skin(vec3 p, vec3 d, float t)` | The colour at `p`, seen in the direction `d` from the distance `t` |

`T` is the time in seconds. `O` goes from 0 to about 0.5 and back every eleven seconds: the built-in symbols come apart
with it. `rock` gives the surface light, and `etch` carves glowing signs into it.

[The example](../../example/docs/theme.blood) draws a compass of three rings, with a lighthouse in the landscape. When your
GLSL has a mistake, `kozuki serve` shows it on the home page. `kozuki build` can't find such a mistake, because only a
graphics card can read GLSL.

## The signs of the pages

Every page has a sign, and its name decides which one. A sign is made of strokes, written as paths of an SVG that is 104
wide and 104 high:

```blood
.signs("M6 52a46 46 0 1 0 92 0a46 46 0 1 0 -92 0", [
    "M52 20V84|M20 52H84"
    "M52 6V14||M90 52H98"
])
```

All signs have the first stroke, here a circle. Each line after it is a place in the sign, and gets one of its strokes.
They have a bar between them, and a stroke can be empty. The more places and strokes there are, the more signs differ.

## What a theme can't do

A theme is code that runs where the docs are built, also for a pull request of a stranger. That's why it gets no rights:
the compiler refuses a theme that reads a file, starts a program or uses the network. All it can do is return a
`look.Theme`. A theme that takes longer than half a minute stops the build.

This is a limit of the language and not a sandbox, and Blood is young: its compiler may have gaps. So build the pull
requests of strangers with the `pull_request` event, which gives them no secrets, and never with `pull_request_target`.

## What you need

To build the docs on your computer, a theme of your own needs [Blood](https://github.com/anomalyco/blood#get-started) 0.0.28.
[The action](../publish.md) installs it when the project has such a theme.
