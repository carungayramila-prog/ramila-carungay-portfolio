export const pages = [
  { id: 'overview', path: 'index.html', label: 'Home', icon: 'house', category: 'Welcome to my portfolio' },
  { id: 'certificates', path: 'certificates.html', label: 'Certificates', icon: 'award', category: 'Recognition', description: 'Browse certificates and credentials earned through coursework and training.', summary: 'Certificates and credentials' },
  { id: 'reports', path: 'reports.html', label: 'AI Reports', icon: 'book-open', category: 'Artificial intelligence coursework', description: 'Explore networking fundamentals through chapter videos and slide presentations.', summary: 'Chapter videos and slide presentations' }
];

export const byId = Object.fromEntries(pages.map((page) => [page.id, page]));
