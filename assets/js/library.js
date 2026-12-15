import { activities, certificates, projects, reports } from './data.js';
import { cleanText, fileFormat, normalizeEntries, safeUrl } from './ui.js';

const category = { key: 'category', label: 'Category', all: 'All categories' };
const subject = { key: 'subject', label: 'Subject', all: 'All subjects' };
const format = { key: 'format', label: 'File type', all: 'All file types' };

export const reportSections = [
  {
    id: 'chapter-reports',
    type: 'chapter',
    title: 'Chapter Reports',
    description: 'Chapter-by-chapter reports and learning notes from CCNA coursework.',
    empty: 'Chapter reports will appear here once they are added.',
    icon: 'book-open'
  },
  {
    id: 'assigned-slide-reports',
    type: 'assigned-slides',
    title: 'Assigned Slide Reports',
    description: 'Reports and presentation files for assigned CCNA slides.',
    empty: 'Assigned slide reports will appear here once they are added.',
    icon: 'layers'
  }
];

export function reportSection(item) {
  return reportSections.find((section) => section.type === item.reportType) || reportSections[0];
}

export const libraries = {
  projects: {
    entries: normalizeEntries(projects),
    singular: 'project',
    plural: 'projects',
    empty: 'Project write-ups, screenshots, and links will appear here when shared.',
    filters: [category, { key: 'designType', label: 'Design type', all: 'All design types' }]
  },
  reports: {
    entries: normalizeEntries(reports),
    singular: 'CCNA report',
    plural: 'CCNA reports',
    empty: 'CCNA reports and networking coursework will appear here when documents are available.',
    filters: [
      subject,
      category,
      { key: 'chapter', label: 'Chapter', all: 'All chapters' },
      { key: 'academicYear', label: 'Academic year', all: 'All academic years' },
      { key: 'semester', label: 'Semester', all: 'All semesters' },
      format
    ]
  },
  activities: {
    entries: normalizeEntries(activities),
    singular: 'activity',
    plural: 'activities',
    empty: 'Lab activities, assignments, and other coursework will appear here when shared.',
    filters: [subject, category, format]
  },
  certificates: {
    entries: normalizeEntries(certificates),
    singular: 'certificate',
    plural: 'certificates',
    empty: 'Certificates and credentials will appear here when original files are available.',
    filters: [{ ...category, all: 'All certificates' }]
  }
};

export function field(item, key) {
  if (key === 'chapter' && Number.isInteger(item.chapter) && item.chapter >= 0) return String(item.chapter);
  if (key === 'format') return fileFormat(safeUrl(item.document, 'asset'));
  return cleanText(item[key]);
}

export function technologyList(item) {
  return Array.isArray(item.technologies) ? item.technologies.map(cleanText).filter(Boolean) : [];
}

export function searchableText(item) {
  return [
    ...['title', 'category', 'designType', 'description', 'subject', 'organization', 'chapter', 'academicYear', 'semester', 'format', 'date']
      .map((key) => field(item, key)),
    field(item, 'chapter') ? 'Chapter ' + field(item, 'chapter') : '',
    item.reportType ? reportSection(item).title : '',
    ...technologyList(item)
  ].filter(Boolean).join(' ');
}

export function itemType(item) {
  return field(item, 'category') || field(item, 'subject') || field(item, 'format');
}

export function itemThumbnail(item) {
  if (safeUrl(item.thumbnail, 'asset')) return item.thumbnail;
  return field(item, 'format') === 'Image' ? item.document : '';
}
