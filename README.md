# Ramila Jean Carungay - Portfolio

A static HTML, CSS, and vanilla JavaScript portfolio with three pages:

- `index.html`: introduction, profile photo, and six graphic design studies with previews.
- `certificates.html`: certificates, credentials, and document previews.
- `reports.html`: AI Reports, including Chapter Reports and Slide Reports.

Header and footer navigation use the same page definitions in `assets/js/navigation.js`.

## Run locally

Open `index.html` with VS Code Live Server, use Laragon, or serve this folder:

```powershell
python -m http.server 5500
```

Open `http://127.0.0.1:5500/`. JavaScript modules need an HTTP server.

## Code structure

```text
index.html / certificates.html / reports.html
assets/
  css/
    variables.css     Fonts, colors, spacing, and theme tokens
    layout.css        Shared header, menu, page container, and footer
    components.css    Homepage and shared controls
    collections.css   Collection cards and document previews
    responsive.css    Screen and container breakpoints
  js/
    main.js           Page initialization
    navigation.js     The three public pages and their labels
    config.js         Profile and approved public social links
    data.js           Homepage designs, certificates, and AI reports
    home.js           Homepage and design gallery
    layout.js         Shared navigation, portrait, footer, and back-to-top
    library.js        Certificate/report definitions and report sections
    collections.js    Collection rendering
    preview.js        File previews and design image galleries
    preferences.js    Browser preference storage
    theme.js          Theme switching
    motion.js         Accessible scroll reveals for static and filtered content
    ui.js             Shared DOM, formatting, URL, and validation helpers
  images/             Profile, design, certificate, and video thumbnails
  documents/          Files used by published content
  fonts/              Local fonts and licenses
  icons/              Lucide sprite and license
```

Original uploads remain in `Graphics Design Activity Outputs/`, `Coursera Certificates/`, `Chapter Report/`, and `profile.jpg`. The certificate gallery references the original Coursera PDFs; report players reference the original Chapter Report MP4 files. Lightweight thumbnails live under `assets/images/`.

## Edit the profile

Edit `assets/js/config.js` for the introduction, name, student details, photo, and social links. The homepage profile card shows the complete photograph at its natural aspect ratio, with the existing name, student role, campus, and approved social links. It appears beside the introduction on desktop and above it on smaller screens. Keep public social links under `contact`; an entry appears only when its `approved` value is `true` and its URL is valid.

Light mode is the default. The footer includes the theme switch. Theme preferences are saved in the browser.

## Edit portfolio content

Edit the exported arrays in `assets/js/data.js`. All entries need a unique stable `id` and a `title`. IDs start with a letter and use letters, digits, hyphens, or underscores. Dates accept `YYYY`, `YYYY-MM`, or `YYYY-MM-DD`; leave unknown dates blank.

| Array | Where it appears | Useful fields |
| --- | --- | --- |
| `projects` | Home design gallery | `description`, `category`, `designType`, `thumbnail`, `thumbnailAlt`, `document`, `featured`, `screenshots` |
| `certificates` | Certificates | `organization`, `category`, `date`, `description`, `credential`, `thumbnail`, `thumbnailAlt`, `document` |
| `reports` | AI Reports | `reportType`, `subject`, `category`, `chapter`, `academicYear`, `semester`, `description`, `date`, `thumbnail`, `thumbnailAlt`, `document`, `video`, `duration` (seconds) |

Home shows all design studies, with featured entries first. A design with multiple views uses `screenshots: [{ path, alt, caption }]`. Open a specific design with `index.html?item=design-id`.

The galleries include six Coursera certificates, eleven chapter videos, and eleven slide presentations. Each report section follows the chapter order in the supplied filenames.

Example certificate:

```js
{
  id: 'course-certificate',
  title: 'Course title',
  organization: 'Issuing organization',
  category: 'Online course',
  document: 'assets/documents/certificates/course-certificate.pdf'
}
```

Reports use `reportType: 'chapter'` or `reportType: 'assigned-slides'`. Entries without a type appear in Chapter Reports. Put files under `assets/documents/reports/`. The sections can be linked at `reports.html#chapter-reports` and `reports.html#assigned-slide-reports`; individual entries use `reports.html?item=report-id`.

Local file paths are relative to the project root. The allowed directories are `assets/`, `Coursera Certificates/`, `Chapter Report/`, and `Slide Reports/`; paths must resolve within the specified directory on the same origin. PDFs and images support previews. MP4, WebM, and MOV sources are handled as videos, subject to the browser supporting their codecs; other supported office documents offer downloads. Give informative thumbnails and screenshots meaningful alt text.

## Deploy

Deploy the project root as a static site. For GitHub Pages, publish the root directory of the chosen branch. The root contains `index.html` and `.nojekyll`; links and assets use relative paths so the site can run under a repository subdirectory.

## Asset licenses

Lucide's license is in `assets/icons/`. Font licenses are in `assets/fonts/`. The current interface uses Cormorant Garamond and DM Sans, with their licenses alongside the font files. The other supplied fonts remain available.

## Visual design

The interface uses maroon (#800020), black, and white. It uses the same locally hosted Cormorant Garamond and DM Sans fonts, with the supplied font licenses retained. Home opens with a large serif portfolio title and two collection cards; the existing profile, original introduction, academic information, and six designs remain below. Collection pages use neutral heading bands, item counters, framed galleries, and a dark footer. Both collections display a responsive grid in portfolio order. The reference project is read-only and remains unchanged.

Certificate cards preserve the source artwork aspect ratio. Report cards use opening-slide thumbnails, play overlays, and source durations. Native video controls support keyboard use, seeking, and full-screen playback where the browser permits it. Media loads only when its modal is opened, and closing a report pauses playback. Videos and PDFs keep open/download actions. For a new report video, set `video` to its local path, `thumbnail` to an image, and `duration` to known seconds; do not guess a chapter number.

Page entry, card hover, modal transitions, and one-time scroll reveals use short opacity/transform animations. Supported browsers also use native page view transitions. Reduced-motion preferences disable movement, and content stays visible if animation APIs are unavailable. Gallery images are lazy-loaded; the profile photo loads eagerly, and the main fonts are preloaded.

## Verification

The project is static and has no package install or build step. Browser checks cover all three routes, navigation in the header and footer, eight viewport widths (320px through 1920px), six design galleries, six original certificate PDFs, all eleven report players, deep links, responsive grids, saved themes, keyboard interactions, reduced motion, and failed asset requests. Source documents and videos are retained in their original directories.
