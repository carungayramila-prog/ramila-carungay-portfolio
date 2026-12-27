// Homepage design studies. See README.md for collection fields.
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
// Set reportType to 'chapter' or 'assigned-slides' to choose the AI section.
// Use a unique id across both sections; reports without a type appear in Chapter Reports.
export const reports = [
  {
    "id": "report-6095",
    "title": "Intro to Routing",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 1 - Intro to Routing.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796095.webp",
    "thumbnailAlt": "Intro to Routing opening slide.",
    "duration": 503.1,
    "chapter": 1
  },
  {
    "id": "report-6065",
    "title": "Static Routing",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 2 - Static Routing.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796065.webp",
    "thumbnailAlt": "Static Routing opening slide.",
    "duration": 507.1,
    "chapter": 2
  },
  {
    "id": "report-6073",
    "title": "Dynamic Routing Protocols",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 3 - Dynamic Routing Protocol.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796073.webp",
    "thumbnailAlt": "Dynamic Routing Protocols opening slide.",
    "duration": 580.9,
    "chapter": 3
  },
  {
    "id": "report-6064",
    "title": "Distance Vector Routing",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 4 - Distance Victor Routing.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796064.webp",
    "thumbnailAlt": "Distance Vector Routing opening slide.",
    "duration": 610.9,
    "chapter": 4
  },
  {
    "id": "report-6063",
    "title": "Unlocking RIP Version 1",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 5 - Unlocking RIP V1.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796063.webp",
    "thumbnailAlt": "Unlocking RIP Version 1 opening slide.",
    "duration": 491.1,
    "chapter": 5
  },
  {
    "id": "report-6061",
    "title": "Decoding VLSM & CIDR",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 6 - Decoding VLSM and CIDR.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796061.webp",
    "thumbnailAlt": "Decoding VLSM & CIDR opening slide.",
    "duration": 525.3,
    "chapter": 6
  },
  {
    "id": "report-6062",
    "title": "Mastering RIPv2",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 7 - Mastering RIP V2.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796062.webp",
    "thumbnailAlt": "Mastering RIPv2 opening slide.",
    "duration": 551.8,
    "chapter": 7
  },
  {
    "id": "report-6059",
    "title": "The Routing Table",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 8 - The Routing Table.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796059.webp",
    "thumbnailAlt": "The Routing Table opening slide.",
    "duration": 464.9,
    "chapter": 8
  },
  {
    "id": "report-6058",
    "title": "EIGRP Routing Protocol",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 9 - EIGRP Routing Protocol.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796058.webp",
    "thumbnailAlt": "EIGRP Routing Protocol opening slide.",
    "duration": 529.8,
    "chapter": 9
  },
  {
    "id": "report-6057",
    "title": "Link-State Routing",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 10 - Link-State Routing.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796057.webp",
    "thumbnailAlt": "Link-State Routing opening slide.",
    "duration": 474.4,
    "chapter": 10
  },
  {
    "id": "report-6056",
    "title": "Demystifying OSPF",
    "reportType": "chapter",
    "subject": "Networking",
    "category": "Video report",
    "video": "Chapter Report/Chapter 11 - Demistifying OSPF.mp4",
    "thumbnail": "assets/images/reports/document_6149982006357796056.webp",
    "thumbnailAlt": "Demystifying OSPF opening slide.",
    "duration": 494.3,
    "chapter": 11
  },
  {
    "id": "slide-report-1",
    "title": "The Router as a Computer",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-01.webp",
    "video": "Slide Reports/Chapter 1 - Router as a Computer.mp4",
    "chapter": 1,
    "duration": 65.2,
    "thumbnailAlt": "The Router as a Computer opening slide."
  },
  {
    "id": "slide-report-2",
    "title": "Interfaces and Static Routes",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-02.webp",
    "video": "Slide Reports/Chapter 2 - Interface and Static Route.mp4",
    "chapter": 2,
    "duration": 239.0,
    "thumbnailAlt": "Interfaces and Static Routes opening slide."
  },
  {
    "id": "slide-report-3",
    "title": "Dynamic Routing Protocols",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-03.webp",
    "video": "Slide Reports/Chapter 3 - Dynamic Routing Protocol.mp4",
    "chapter": 3,
    "duration": 74.4,
    "thumbnailAlt": "Dynamic Routing Protocols opening slide."
  },
  {
    "id": "slide-report-4",
    "title": "EIGRP Routing Protocol",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-04.webp",
    "video": "Slide Reports/Chapter 4 - EIGRP Routing Protocol.mp4",
    "chapter": 4,
    "duration": 74.0,
    "thumbnailAlt": "EIGRP Routing Protocol opening slide."
  },
  {
    "id": "slide-report-5",
    "title": "Distance Vector Routing Protocols",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-05.webp",
    "video": "Slide Reports/Chapter 5 - Distance Victor Routing Protocol.mp4",
    "chapter": 5,
    "duration": 72.7,
    "thumbnailAlt": "Distance Vector Routing Protocols opening slide."
  },
  {
    "id": "slide-report-6",
    "title": "IPv4 Address Structure",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-06.webp",
    "video": "Slide Reports/Chapter 6 - IP V4 Address Structure.mp4",
    "chapter": 6,
    "duration": 78.9,
    "thumbnailAlt": "IPv4 Address Structure opening slide."
  },
  {
    "id": "slide-report-7",
    "title": "Link-State Routing",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-07.webp",
    "video": "Slide Reports/Chapter 7 - Link State Routing.mp4",
    "chapter": 7,
    "duration": 76.8,
    "thumbnailAlt": "Link-State Routing opening slide."
  },
  {
    "id": "slide-report-8",
    "title": "Level One Routes",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-08.webp",
    "video": "Slide Reports/Chapter 8 - Level One Route.mp4",
    "chapter": 8,
    "duration": 85.1,
    "thumbnailAlt": "Level One Routes opening slide."
  },
  {
    "id": "slide-report-9",
    "title": "Discontiguous Network Topology",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-09.webp",
    "video": "Slide Reports/Chapter 9 - Discontiguos Network Topology.mp4",
    "chapter": 9,
    "duration": 66.9,
    "thumbnailAlt": "Discontiguous Network Topology opening slide."
  },
  {
    "id": "slide-report-10",
    "title": "RIPv1 Router Startup Process",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-10.webp",
    "video": "Slide Reports/Chapter 10 - RIP V1 Router Startup Process.mp4",
    "chapter": 10,
    "duration": 62.1,
    "thumbnailAlt": "RIPv1 Router Startup Process opening slide."
  },
  {
    "id": "slide-report-11",
    "title": "OSPF Designated Router",
    "reportType": "assigned-slides",
    "subject": "Networking",
    "category": "Slide report",
    "thumbnail": "assets/images/reports/slide-11.webp",
    "video": "Slide Reports/Chapter 11 - OSPF Designated Router.mp4",
    "chapter": 11,
    "duration": 68.7,
    "thumbnailAlt": "OSPF Designated Router opening slide."
  }
];
export const certificates = [
  {
    "id": "coursera-1p62dhvob9uy",
    "title": "Analysis for Business Systems",
    "organization": "University of Minnesota",
    "category": "Coursera",
    "date": "2026-10-06",
    "credential": "https://coursera.org/verify/1P62DHVOB9UY",
    "document": "Coursera Certificates/Coursera 1P62DHVOB9UY.pdf",
    "thumbnail": "assets/images/certificates/1p62dhvob9uy.webp",
    "thumbnailAlt": "Analysis for Business Systems certificate issued to Ramila Jean Miravite Carungay."
  },
  {
    "id": "coursera-2q6ujci429fj",
    "title": "Introduction to Networking",
    "organization": "NVIDIA",
    "category": "Coursera",
    "date": "2026-12-14",
    "credential": "https://coursera.org/verify/2Q6UJCI429FJ",
    "document": "Coursera Certificates/Coursera 2Q6UJCI429FJ.pdf",
    "thumbnail": "assets/images/certificates/2q6ujci429fj.webp",
    "thumbnailAlt": "Introduction to Networking certificate issued to Ramila Jean Miravite Carungay."
  },
  {
    "id": "coursera-45aw11dyq3hj",
    "title": "Foundations of Digital Marketing and E-commerce",
    "organization": "Google",
    "category": "Coursera",
    "date": "2026-10-06",
    "credential": "https://coursera.org/verify/45AW11DYQ3HJ",
    "document": "Coursera Certificates/Coursera 45AW11DYQ3HJ.pdf",
    "thumbnail": "assets/images/certificates/45aw11dyq3hj.webp",
    "thumbnailAlt": "Foundations of Digital Marketing and E-commerce certificate issued to Ramila Jean Miravite Carungay."
  },
  {
    "id": "coursera-bfnkjko1b95h",
    "title": "Data Warehousing and Integration Part 1",
    "organization": "Northeastern University",
    "category": "Coursera",
    "date": "2026-10-06",
    "credential": "https://coursera.org/verify/BFNKJKO1B95H",
    "document": "Coursera Certificates/Coursera BFNKJKO1B95H.pdf",
    "thumbnail": "assets/images/certificates/bfnkjko1b95h.webp",
    "thumbnailAlt": "Data Warehousing and Integration Part 1 certificate issued to Ramila Jean Miravite Carungay."
  },
  {
    "id": "coursera-fkb32trovodv",
    "title": "Overview of Important Protocols",
    "organization": "Cisco Learning and Certifications",
    "category": "Coursera",
    "date": "2026-12-18",
    "credential": "https://coursera.org/verify/FKB32TROVODV",
    "document": "Coursera Certificates/Coursera FKB32TROVODV.pdf",
    "thumbnail": "assets/images/certificates/fkb32trovodv.webp",
    "thumbnailAlt": "Overview of Important Protocols certificate issued to Ramila Jean Miravite Carungay."
  },
  {
    "id": "coursera-tpwwfr2474y8",
    "title": "CCNA: Networking Basics, Switching, Addressing, and Routing",
    "organization": "Logical Operations",
    "category": "Coursera",
    "date": "2026-12-18",
    "credential": "https://coursera.org/verify/TPWWFR2474Y8",
    "document": "Coursera Certificates/Coursera TPWWFR2474Y8.pdf",
    "thumbnail": "assets/images/certificates/tpwwfr2474y8.webp",
    "thumbnailAlt": "CCNA: Networking Basics, Switching, Addressing, and Routing certificate issued to Ramila Jean Miravite Carungay."
  }
];
