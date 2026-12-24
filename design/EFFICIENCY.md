# Efficiency audit, 22 December 2026

Measured with an empty cache on a simulated slow connection (1.6 Mbit/s, 80 ms delay), in Chrome.
Sizes are before the compression that most hosts add.

| | Before | After |
|---|---|---|
| A post with LaTeX | 376 KB | 265 KB |
| CV, research | 150 KB | 130 KB |
| Talks, blog, photography | 118 KB | 98 KB |
| Homepage | 134 KB | 126 KB |
| Text shifting while a post loads | 0.066 | 0.001 |
| Text shifting while the homepage loads | 0.042 | 0 |
| Time to first text | about 0.35 s | about 0.35 s |

(Shift is the browser's layout-shift score; under 0.1 counts as good.)

## Changed

- **Home button drawing:** 16 KB to 4 KB. It is part of every page, so this is saved on every page.
- **Math font:** 210 KB to 119 KB. Bold and sans-serif math letters moved to a second file (58 KB), downloaded only by pages that use them.
- **Label font:** three files became one, and it now includes the right arrow. Before, → came from each visitor's own fonts.
- **Fallback fonts:** Georgia and Arial are resized to match Charter and Aileron, so text doesn't move when the fonts arrive.
- **Browser-tab icon:** 5 KB to 1 KB.
- **Albums:** the first row of photos loads at once; the rest wait until they are near the screen.

## Tried and rejected

- **Requesting fonts early (preload):** the first text appeared later (about 0.57 s), because the fonts competed with the styles.
- **Shrinking the page code (`minifyOutput`):** saves about 40 bytes per page once compressed.

## Already fine

- One stylesheet (4 KB compressed) with one unused rule, now removed. Two small scripts and one for the photo viewer.
- LaTeX is converted when the site is built, so readers download no math script.
- Photos: small versions in the grid, large ones only when opened, originals never published.

## Keep in mind

- Real photos will outweigh everything above. The grid versions are made at 640 x 800; the large ones are limited to 2000 px.
- Keep the `resources/` folder that Hugo makes on your computer. It stores the resized photos, so later builds skip that work.
- On GitHub, resized photos are kept between updates, so only new ones take time.

## Moving between pages (added 22 December 2026)

Clicking a tab used to draw the new page twice, about 30 ms apart: first with stand-in fonts and without the
moon/sun button, then with the real ones. Now the button is there from the start, and once the fonts are on the
visitor's computer the old page stays up until the new one is complete (at most 200 ms). The first visit is
unchanged and still shows text right away. Space for the scrollbar is always kept, so short and long pages line up.

## Rebuilt for publishing, 23 December 2026

- **One place per fact:** the data files and the CV's own copies are gone. Seven files for talks, papers, courses and pages became five.
- **Search block:** Google Analytics uses Hugo's built-in support instead of a hand-written script. Analytics is the one outside service, on the published site only.
- **Your picture:** 4.6 MB to 1.3 MB in the repository, converted to standard screen colours so it doesn't look dull.
- **Feed:** one, for the blog, with titles and descriptions instead of whole pages.
