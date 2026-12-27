import { certificates, reports } from './data.js';
import { cleanText, fileFormat, normalizeEntries, safeUrl } from './ui.js';

export const reportSections = [
  {
    id: 'chapter-reports',
    type: 'chapter',
    title: 'Chapter Reports',
    description: 'Video lessons on routing fundamentals, addressing, and protocols.',
    empty: 'Chapter reports will appear here once they are added.',
    icon: 'book-open'
  },
  {
    id: 'assigned-slide-reports',
    type: 'assigned-slides',
    title: 'Slide Reports',
    description: 'Recorded presentations on individual networking concepts.',
    empty: 'Slide reports will appear here once they are added.',
    icon: 'layers'
  }
];

export function reportSection(item) {
  return reportSections.find((section) => section.type === item.reportType) || reportSections[0];
}

export const libraries = {
  reports: {
    entries: normalizeEntries(reports),
    plural: 'AI reports'
  },
  certificates: {
    entries: normalizeEntries(certificates),
    plural: 'certificates',
    empty: 'Certificates and credentials will appear here when original files are available.'
  }
};

export function field(item, key) {
  if (key === 'chapter' && Number.isInteger(item.chapter) && item.chapter >= 0) return String(item.chapter);
  if (key === 'format') return fileFormat(safeUrl(item.video, 'asset') || safeUrl(item.document, 'asset'));
  return cleanText(item[key]);
}

export function technologyList(item) {
  return Array.isArray(item.technologies) ? item.technologies.map(cleanText).filter(Boolean) : [];
}

export function itemType(item) {
  return field(item, 'category') || field(item, 'subject') || field(item, 'format');
}

export function itemThumbnail(item) {
  if (safeUrl(item.thumbnail, 'asset')) return item.thumbnail;
  return field(item, 'format') === 'Image' ? item.document : '';
}
