export const pages = [
  { id: 'overview', path: 'index.html', label: 'Home', icon: 'house', category: 'Welcome to my portfolio' },
  { id: 'about', path: 'about.html', label: 'About Me', icon: 'user-round', category: 'My story', description: 'A little about who I am and what I’m working toward.' },
  { id: 'education', path: 'education.html', label: 'Education', icon: 'graduation-cap', category: 'My academic journey', description: 'My educational background, from elementary school to my current BSIT studies.', summary: 'Schools and academic milestones' },
  { id: 'skills', path: 'skills.html', label: 'Technical Skills', icon: 'code-xml', category: 'Capabilities', description: 'My skills and the areas of information technology I’m learning.' },
  { id: 'projects', path: 'projects.html', label: 'Projects & Design', icon: 'folder-kanban', category: 'Portfolio', description: 'Explore my graphic design studies, creative coursework, and projects in information technology.', summary: 'Graphic design and creative projects' },
  { id: 'reports', path: 'reports.html', label: 'CCNA Reports', icon: 'book-open', category: 'Networking coursework', description: 'Explore Chapter Reports and Assigned Slide Reports from Cisco Certified Network Associate (CCNA) coursework.', summary: 'Chapter reports and assigned slide reports' },
  { id: 'activities', path: 'activities.html', label: 'Activities', icon: 'list-checks', category: 'Coursework', description: 'Browse coursework, laboratory activities, and academic documentation.', summary: 'Coursework and lab activities' },
  { id: 'certificates', path: 'certificates.html', label: 'Certificates', icon: 'award', category: 'Recognition', description: 'Browse certificates and credentials by issuing organization or category.', summary: 'Certificates and credentials' },
  { id: 'experience', path: 'experience.html', label: 'Experience', icon: 'briefcase-business', category: 'Professional development', description: 'Training, workshops, and other practical and academic experience.' },
  { id: 'resume', path: 'resume.html', label: 'Resume', icon: 'file-text', category: 'Professional profile', description: 'My resume and academic background at a glance.' },
  { id: 'contact', path: 'contact.html', label: 'Contact', icon: 'mail', category: 'Get in touch', title: 'Let’s Connect.', description: 'Get in touch about academic collaboration and opportunities.' }
].map((page, index) => ({ ...page, number: String(index + 1).padStart(2, '0') }));

export const byId = Object.fromEntries(pages.map((page) => [page.id, page]));
