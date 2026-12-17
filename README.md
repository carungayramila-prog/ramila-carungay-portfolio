# Ramila Jean Carungay · Creative & Academic Portfolio

A static portfolio for Ramila Jean Carungay, a third-year BS Information Technology student at Southern Leyte State University – Bontoc Campus. An independently scrollable profile panel sits beside the editorial pages on desktop and tablet. On mobile, the same profile and navigation open from the menu in the branding bar. The site uses HTML, CSS, vanilla JavaScript, and locally hosted Lucide icons and fonts.

## Run locally

Open the portfolio folder in VS Code. In the Explorer, right-click `index.html` and choose **Open with Live Server**. The same homepage is served directly at [127.0.0.1:5500](http://127.0.0.1:5500/).

Live Server's **Go Live** button can open the active editor's HTML file. If a browser tab is still on `/404.html`, open the root URL. With Live Server running, VS Code's **Open Portfolio Home (Live Server)** launch configuration always opens the root URL regardless of the active editor.

You can also serve the portfolio from this folder with Python.

```powershell
python -m http.server 5500
```

The JavaScript modules need an HTTP server. You can also use Laragon’s local web server or run `php -S 127.0.0.1:5500` with Laragon’s PHP on your path.

Dark mode is the default. The theme control sits below the navigation in the profile panel. Theme and grid/list view are saved in the current browser. Open portfolio search beside the wordmark or press **Ctrl+K** or **Cmd+K**. Inside the dialog, move through results with **Up/Down**, open one with **Enter**, and close with **Escape**. A back-to-top button appears after scrolling the content.

## Edit personal information

The theme palette is defined in `assets/css/variables.css`: deep purple `#211638`, pink `#EC4899`, soft white `#F5F3FF`, and violet `#A78BFA`. Pink is used for primary buttons, violet for accents, and darker accent shades keep text readable in light mode.

Open `assets/js/config.js`. Edit `introduction`, `about`, `interests`, `goals`, `aspirations`, and `contactMessage` there. Education timeline entries live in `assets/js/data.js`. The supplied dates and current college status are already populated.

Put the original profile photo in `assets/images/profile/` and set `photo` to its relative path, such as `assets/images/profile/ramila.webp`. Use `photoPosition` to adjust the 3:4 crop. An empty path or missing image shows the RJC placeholder in the profile panel.

For a public resume, add a PDF to `assets/documents/resume/` and set `resume` to its path. An empty path hides the viewer and actions.

## Add portfolio content

The CCNA Reports page has two separate sections: **Chapter Reports** and **Assigned Slide Reports**. Both use `reports.html` and the `reports` array in `assets/js/data.js`. Set `reportType: 'chapter'` or `reportType: 'assigned-slides'` on each entry, with documents under `assets/documents/reports/`. Entries without a type appear in Chapter Reports. IDs must be unique across both sections. The sections are directly linkable at `reports.html#chapter-reports` and `reports.html#assigned-slide-reports`; search, sorting, and filters apply to both report lists.

The Projects & Design collection includes six graphic design studies from the supplied activity outputs. The two supplied Intramurals poster PNGs are identical, so the gallery includes one poster entry. The original uploads remain in place; the site uses descriptive copies under `assets/images/projects/graphic-design/` and `assets/documents/projects/`. The three mockup preview images were rendered from the supplied PDF, which is also available to open and download. The profile uses `assets/images/profile/ramila.jpg`.

Project entries can include `designType` (used by the design filter), `featured: true` (up to three homepage highlights), and `document` (the original artwork or PDF). For a design with multiple views, add `screenshots` with `path`, `alt`, and an optional `caption`. The project preview presents these as an image gallery. Leave unknown dates and software tools unset.

In `assets/js/data.js`, add an object to the corresponding exported array. Use a unique, stable `id` made from letters, numbers, and single hyphens or underscores, starting with a letter. A `title` is required for collection and experience entries, while a `name` is required for skills. Use `YYYY`, `YYYY-MM`, or `YYYY-MM-DD` for known dates and leave unknown dates blank. Undated entries sort after dated entries.

| Array | Supported fields beyond `id` and `title` | Where to put files |
| --- | --- | --- |
| `projects` | `thumbnail`, `thumbnailAlt`, `description`, `technologies` (array of names), `category`, `date`, `screenshots` (array of objects with `path` and `alt`), `documentation` (public URL or local file), `github`, `demo` | `assets/images/projects/` or a folder under `assets/documents/` for documentation |
| `reports` | `subject`, `category`, `chapter` (number or text), `academicYear`, `semester`, `description`, `date`, `thumbnail`, `thumbnailAlt`, `document` | `assets/documents/reports/` |
| `activities` | `subject`, `category`, `description`, `date`, `thumbnail`, `thumbnailAlt`, `document` | `assets/documents/activities/` |
| `certificates` | `organization`, `category`, `date` (issue date), `description`, `credential`, `thumbnail`, `thumbnailAlt`, `document` | `assets/documents/certificates/` or `assets/images/certificates/` |
| `experience` | `category`, `organization`, `date`, `description` | — |
| `skills` | `name` (replaces `title`), `category`, `description` | — |

Local media and documents use paths relative to the portfolio folder. File type is read from the document extension. PDFs and images can be previewed, while DOCX and PPTX files have download actions. A certificate image supplied as `document` can also serve as the thumbnail. Provide meaningful alt text for screenshots and any thumbnails that convey information beyond the adjacent title. Filters are generated from the data, and an entry can be linked directly with an address such as `reports.html?item=your-report-id`.

## Enable approved contact methods

In `assets/js/config.js`, supply a public email address or a full profile URL under `profile.contact`. Set that entry’s `approved` value to `true` only after confirming it is intended for public publication. The profile panel’s Facebook link uses the same setting as the Contact page and opens the approved Facebook URL in a new tab. Keep unapproved information out of the source files. Review each public photo and document, including its metadata, for personal or academic information before copying it into the project.

## Deploy to GitHub Pages

Publish from `main` and `/ (root)` in **Settings → Pages → Deploy from a branch**. The repository root contains both `index.html` and `.nojekyll`, so Pages can serve the static files directly. Once Pages has published successfully, open the [portfolio site](https://carungayramila-prog.github.io/ramila-carungay-portfolio/). Page links and asset paths resolve inside the repository subdirectory. [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Asset licenses

Lucide icons are bundled with their license in `assets/icons/`. Playfair Display and Plus Jakarta Sans are bundled with their respective licenses in `assets/fonts/`.
