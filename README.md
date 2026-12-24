# shashankpratapsingh.github.io

**Everything the site says is in the [`content`](content) folder, in one file per tab.**
Click one, edit it, and press *Commit changes*. The site updates by itself in a minute or two.

| To change | Edit |
|---|---|
| Homepage | [home.md](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/edit/main/content/home.md) |
| CV | [cv.md](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/edit/main/content/cv.md) |
| Research: papers and dissertation | [research.md](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/edit/main/content/research.md) |
| Teaching: courses | [teaching.md](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/edit/main/content/teaching.md) |
| Talks | [talks.md](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/edit/main/content/talks.md) |
| Email, title, tab order | [hugo.toml](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/edit/main/hugo.toml) |

| To add | Do this |
|---|---|
| A blog post | [Start a new post](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/new/main/content/blog?filename=my-post.md&value=---%0Atitle%3A%20%22My%20post%22%0Adate%3A%20YYYY-MM-DD%0Adescription%3A%20%22One%20line%2C%20shown%20in%20the%20list.%22%0A---%0AText%2C%20with%20math%20like%20%24V%20%5Cotimes%20W%24.%0A). The file name becomes its address |
| Slides, notes or a new CV (PDF) | [Upload to `files`](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/upload/main/content/files). To replace one, upload it under the same name |
| A photo album | [Start a new album](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/new/main/content/photography?filename=my-album/index.md&value=---%0Atitle%3A%20%22My%20album%22%0Adate%3A%20YYYY-MM-DD%0A---%0A), then open its folder and upload the photos |
| A page for a course | [Start a course page](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/new/main/content/teaching?filename=linear-algebra.md&value=---%0Atitle%3A%20%22MATH%3A2700%20%E2%80%94%20Linear%20Algebra%22%0Awhen%3A%20Spring%202027%0A---%0AA%20few%20words%20about%20the%20course.%0A%0A%23%23%20Notes%0A%0A%23%23%23%20First%20topic%0AWeek%201%0A%3C%21--%20once%20the%20PDF%20is%20in%20content/files%2C%20add%20the%20link%20here%3A%20%5BNotes%5D%28files/first-topic.pdf%29%20--%3E%0A), then link to it from teaching.md |
| Your picture | Replace `me.jpg` in [`content/picture`](content/picture) |

## Talks, papers, courses and CV entries

They are all written the same way, newest first:

```
### Title of the talk {conference}
November 2027
Name of the meeting, place
[Slides](files/my-slides.pdf) [Meeting](https://example.org)
```

The date goes on the line right under the title. Below it go any details, then the links on a line of their own.
Leave out any line you don't need.

Talks have a word in braces, `{conference}`, `{seminar}` or `{outreach}`, which sorts them on the CV.
The CV takes its papers, talks and courses from the other pages, so **add each one once, on its own page.**

**Selected work on the homepage:** write `{conference, selected}` for a talk, `{selected}` for a paper, or add a line
`selected: true` at the top of a post or album. Three fit in a row. If nothing is selected, the newest of each is shown.

## Writing

- Math goes in `$...$` or `$$...$$`. `==words==` makes a black highlight; use one per page at most.
- `##` makes a heading. On the pages of the first table and on course pages, `###` always starts an entry.
- Link to a file or page by its name: `[slides](files/my-slides.pdf)`, `[talks](talks.md)`.
- Posts that share a line such as `series: "Categorified Linear Algebra"` are numbered by date and linked to each other.
- Photos are shown in the order of their file names, and the name becomes the caption: `02-Sunset-after-storm.jpg`
  is "Sunset after storm". Photos keep their location in this public repository, so remove it before uploading.

## If the site doesn't update

Look at the [Actions tab](https://github.com/shashankpratapsingh/shashankpratapsingh.github.io/actions). A red cross means there is a mistake; open it to see which file and what is wrong,
such as a link to a PDF that isn't there. Until it is fixed, the site stays as it was.

To see changes on your own computer first, install [Hugo](https://gohugo.io/installation/) (extended, 0.158 or newer),
run `hugo server` in this folder and open http://localhost:1313.

How the site looks is described in [`design`](design).
