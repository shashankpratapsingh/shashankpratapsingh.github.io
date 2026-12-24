# Design

Everything about how the site looks and works is in this folder. What the site says is in `content`.

## How it is put together

The same principles as on the page, applied to the files:

| Principle | In the files |
|---|---|
| Establish order | One file per tab, with the tab's name. Words in `content`, design here |
| Preserve relationships | Each fact is written once. The CV and the homepage read papers, talks and courses from their own pages |
| Give variation a purpose | One way to write an entry, whether it is a paper, a talk, a course or an award |
| Give absence a function | Leave a line out and its place closes up. Nothing has to be filled in |
| Construct with precision | A link to something that isn't there stops the update and names the file, so the site is never half right |
| Know when to stop | No setting, script or style that nothing uses |

- `layouts`: the templates. `_partials/read.html` reads a page's plain text and `_partials/parts.html` draws it;
  `_partials/address.html` checks every link; `_partials/search.html` is what search engines see.
- `assets/css/main.css`: colours, sizes and styles, listed at the top. `assets/js`: the tab highlight, the light and dark button, the photo viewer.
- `archetypes`: what a new post, album or course page starts with when made with `hugo new content`.
- `static`: the fonts, the browser-tab icon, and the file that proves to Google Search Console that the site is yours.
- [EFFICIENCY.md](EFFICIENCY.md): what was measured and why things are as they are.

If the name on the homepage changes, adjust its size and the `75.2%` in `main.css`, so the links stay under the last name.

## How it looks

**Settled on 22 December 2026.** The choices below are decided. New pages and features use them as they are;
change one only on purpose, and then change it here too.

All styles are in `assets/css/main.css` in this folder. Colours, fonts and sizes are at the top.

| Colour | Light | Dark | Setting |
|---|---|---|---|
| Page | `#F0EDE4` | `#171717` | `--ground` |
| Text and lines | `#171717` | `#F0EDE4` | `--ink` |
| Highlight on the tab you point at | `#ff7961` | `#3f51b5` | `--accent` |
| Line under the current page's tab | `#f44336` | `#757de8` | `--here` |

The highlight sweeps right, then back, in one even shade, and is redrawn each time. Its speed is under
"marker highlight on tabs" in `main.css`, and its shape is drawn by `assets/js/ink.js`.
The line across the page runs unbroken, on top of the current page's colour.

### The elements

Each element has one job and looks the same on every page. Before adding a new style, check whether one of these does the job.

| Element | Its job | Style |
|---|---|---|
| Home button | takes you home | SPS in hand-drawn lines that fill the space from a straight edge to a wave, a P, and from a wave to a straight edge. Drawn in `layouts/_partials/home-mark.html`; the browser-tab icon, `static/favicon.svg`, is the first S |
| Page title | says where you are; one per main page | Aileron Heavy, lowercase, centred |
| Post or album title | a sentence to read, so it starts where the text starts | Charter Bold, left |
| Section heading | names what follows, on any page or in any post | Charter Regular, larger than the text; one size down inside a section |
| Entry title | one paper, talk, course or post in a list | Under a heading: Charter Bold, text size. On a page that is only a list (talks, blog, photography): same as a section heading |
| Text and LaTeX | what you wrote | Charter Regular |
| Label | dates, numbers, counts, small links | IBM Plex Mono, small |
| Tabs, homepage links | take you somewhere | Aileron |
| Thin line | one under the tabs, to hold the page. Links in text and under an entry are underlined. Otherwise a line appears only under what you point at | 1px |
| Colour | the current page, and the tab you point at; nowhere else | `--here`, `--accent` |
| Reversed highlight | the words to read first; one per page at most | paper on ink |

Space separates things, not lines. Aileron is the site speaking and Charter is you. Only page titles and your name are lowercase.
The sizes are listed once at the top of `main.css`.
