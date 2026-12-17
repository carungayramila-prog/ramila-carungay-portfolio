export const education = [
  {
    id: 'college',
    level: 'College',
    school: 'Southern Leyte State University',
    campus: 'Bontoc Campus',
    program: 'Bachelor of Science in Information Technology',
    yearLevel: 'Third Year',
    status: 'Currently studying'
  },
  {
    id: 'senior-high',
    level: 'Senior High School',
    school: 'Sogod National High School',
    academicYear: '2023–2024'
  },
  {
    id: 'junior-high',
    level: 'Junior High School',
    school: 'Sogod National High School',
    academicYear: '2021–2022'
  },
  {
    id: 'elementary',
    level: 'Elementary School',
    school: 'Magatas Elementary School',
    academicYear: '2017–2018'
  }
];

// See README.md for the fields supported by each collection.
export const skills = [];
const designImages = 'assets/images/projects/graphic-design/';

export const projects = [
  {
    id: 'intramurals-poster',
    title: 'Intramurals 2026',
    category: 'Graphic Design',
    designType: 'Poster',
    subject: 'Graphic Design Activity',
    description: 'A sports poster study combining bold typography, athlete silhouettes, and a blue gradient. The oversized year and contrasting accent colors bring the different sports into one composition.',
    thumbnail: designImages + 'intramurals-poster-thumbnail.webp',
    thumbnailAlt: 'Blue Intramurals 2026 poster with athlete silhouettes and oversized white numerals.',
    document: designImages + 'intramurals-poster.png',
    featured: true
  },
  {
    id: 'rc-product-mockups',
    title: 'RC in Everyday Life',
    category: 'Graphic Design',
    designType: 'Product mockups',
    subject: 'Graphic Design Activity',
    description: 'A three-part mockup study applying the RC monogram to a canvas tote, a ceramic mug, and a cushion. The set explores how a visual identity translates from a flat logo to everyday objects.',
    thumbnail: designImages + 'rc-mockup-tote-thumbnail.webp',
    thumbnailAlt: 'Canvas tote bag displaying the RC monogram in a warm interior setting.',
    document: 'assets/documents/projects/rc-product-mockups.pdf',
    screenshots: [
      { path: designImages + 'rc-mockup-tote.png', alt: 'RC monogram printed on a canvas tote bag.', caption: 'Canvas tote' },
      { path: designImages + 'rc-mockup-mug.png', alt: 'RC monogram on a white ceramic mug against a green background.', caption: 'Ceramic mug' },
      { path: designImages + 'rc-mockup-cushion.png', alt: 'RC monogram printed on a white cushion.', caption: 'Cushion' }
    ],
    featured: true
  },
  {
    id: 'marketing-brochure',
    title: 'Digital Marketing, in Print',
    category: 'Graphic Design',
    designType: 'Brochure',
    subject: 'Graphic Design Activity',
    description: 'A three-panel brochure layout for a sample digital marketing agency. Burgundy, architectural photography, and serif headings organize the cover, introduction, and contact panel. The business and contact details belong to the design exercise.',
    thumbnail: designImages + 'marketing-brochure-thumbnail.webp',
    thumbnailAlt: 'Three-panel digital marketing brochure with burgundy typography and architectural photography.',
    document: designImages + 'marketing-brochure.png',
    featured: true
  },
  {
    id: 'icon-magazine',
    title: 'ICON — The New Look',
    category: 'Graphic Design',
    designType: 'Magazine cover',
    subject: 'Graphic Design Activity',
    description: 'A fashion magazine cover study using layered portrait imagery, green and brown color blocking, and outlined frames. Large display lettering creates the masthead, while smaller cover lines complete the editorial layout.',
    thumbnail: designImages + 'icon-magazine-thumbnail.webp',
    thumbnailAlt: 'Green and brown ICON fashion magazine cover with layered portrait photography.',
    document: designImages + 'icon-magazine.png'
  },
  {
    id: 'rc-monogram',
    title: 'RC — Grow Through the Process',
    category: 'Graphic Design',
    designType: 'Visual identity',
    subject: 'Graphic Design Activity',
    description: 'A personal monogram study pairing a black R with a soft gold C inside a fine oval outline. The phrase “Grow through the process” anchors the identity, which is also explored in the product mockup collection.',
    thumbnail: designImages + 'rc-monogram-thumbnail.webp',
    thumbnailAlt: 'Black and gold RC monogram inside an oval, with the phrase Grow through the process.',
    document: designImages + 'rc-monogram.png'
  },
  {
    id: 'rj-logo-concept',
    title: 'RJ — An Identity in Symbols',
    category: 'Graphic Design',
    designType: 'Visual identity',
    subject: 'Graphic Design Activity',
    description: 'An annotated identity concept built around R and J. The presentation explains the circle, diagonal line, sparkles, and soft colors as symbols of wholeness, progress, hope, and confidence.',
    thumbnail: designImages + 'rj-logo-concept-thumbnail.webp',
    thumbnailAlt: 'Annotated pink and cream RJ identity concept explaining its circle, diagonal line, sparkles, and colors.',
    document: designImages + 'rj-logo-concept.png'
  }
];
// Set reportType to 'chapter' or 'assigned-slides' to choose the CCNA section.
// Use a unique id across both sections; reports without a type appear in Chapter Reports.
export const reports = [];
export const activities = [];
export const certificates = [];
export const experience = [];
