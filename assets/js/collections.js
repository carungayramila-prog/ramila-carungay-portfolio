import { field, itemThumbnail, itemType, libraries, reportSection, reportSections } from './library.js';
import { createPreview } from './preview.js';
import { badge, button, cleanText, dateLabel, durationLabel, emptyState, icon, image, link, node, safeUrl } from './ui.js';

function collectionCard(item, page, preview) {
  const card = node('article', 'collection-card surface');
  const thumbnail = button('', 'collection-thumb');
  const isVideo = Boolean(safeUrl(item.video, 'asset'));
  if (isVideo) thumbnail.classList.add('video-thumb');
  thumbnail.setAttribute('aria-label', 'Preview ' + item.title);
  thumbnail.setAttribute('aria-haspopup', 'dialog');
  const fallback = icon(page.icon);
  const picture = image(itemThumbnail(item), cleanText(item.thumbnailAlt), '', false, () => thumbnail.append(fallback));
  thumbnail.append(picture || fallback);
  const previewHint = node('span', 'thumbnail-hint');
  previewHint.append(icon(isVideo ? 'play' : 'arrow-up-right'));
  thumbnail.append(previewHint);
  const duration = durationLabel(item.duration);
  if (isVideo && duration) thumbnail.append(node('span', 'video-duration', duration));

  const content = node('div', 'collection-card-content');
  const open = button(item.title, 'collection-title');
  open.setAttribute('aria-haspopup', 'dialog');
  const heading = node(page.id === 'reports' ? 'h3' : 'h2');
  heading.append(open);
  const chapter = field(item, 'chapter');
  if (page.id === 'reports' && chapter) {
    content.append(node('p', 'eyebrow report-chapter', 'Chapter ' + chapter.padStart(2, '0')));
  }
  content.append(heading);
  const context = [field(item, 'organization'), field(item, 'subject'), field(item, 'chapter') ? 'Chapter ' + field(item, 'chapter') : ''].filter(Boolean);
  if (page.id !== 'reports' && context.length) content.append(node('p', 'collection-context', context.join(' · ')));
  if (cleanText(item.description)) content.append(node('p', 'collection-description', item.description));
  const meta = node('div', 'collection-card-meta');
  const category = itemType(item);
  const date = dateLabel(item.date);
  if (category) meta.append(badge(category, 'collection-category'));
  if (date) meta.append(node('span', '', date));
  const format = field(item, 'format');
  if (format && format !== category) meta.append(badge(format));
  if (page.id !== 'reports' && meta.childElementCount) content.append(meta);

  const actions = node('div', 'collection-actions');
  const label = page.id === 'certificates' ? 'View Certificate' : isVideo ? 'Watch Report' : 'View Report';
  const view = button(label, 'button button-secondary collection-view-action', isVideo ? 'play' : 'arrow-up-right');
  view.setAttribute('aria-label', label + ': ' + item.title);
  view.setAttribute('aria-haspopup', 'dialog');
  for (const trigger of [thumbnail, open, view]) trigger.addEventListener('click', () => preview.open(item, trigger));
  actions.append(view);
  if (page.id === 'reports') {
    const url = safeUrl(item.document, 'asset') || safeUrl(item.video, 'asset');
    if (url) {
      const download = link('Download', url, 'text-link', 'download', { download: true });
      download.setAttribute('aria-label', 'Download ' + item.title);
      actions.append(download);
    }
  }
  card.append(thumbnail, content, actions);
  return card;
}

function renderReportSections(container, entries, page, preview) {
  for (const definition of reportSections) {
    const section = node('section', 'report-section');
    section.id = definition.id;
    section.tabIndex = -1;
    section.setAttribute('aria-labelledby', definition.id + '-heading');
    const sectionEntries = entries.filter((item) => reportSection(item).type === definition.type);
    const total = sectionEntries.length;
    const header = node('div', 'report-section-heading');
    const emblem = node('span', 'icon-tile');
    emblem.append(icon(definition.icon));
    const copy = node('div', 'report-section-copy');
    const title = node('h2', '', definition.title);
    title.id = definition.id + '-heading';
    copy.append(title, node('p', '', definition.description));
    header.append(emblem, copy, badge(total + (total === 1 ? ' report' : ' reports')));
    section.append(header);
    if (total) {
      const list = node('div', 'collection-results view-grid');
      for (const item of sectionEntries) list.append(collectionCard(item, page, preview));
      section.append(list);
    } else {
      section.append(node('p', 'report-section-empty', definition.empty));
    }
    container.append(section);
  }
}

export function renderCollection(main, page) {
  const library = libraries[page.id];
  if (page.id === 'reports') {
    const navigation = node('nav', 'report-navigation');
    navigation.setAttribute('aria-label', 'Report sections');
    for (const section of reportSections) {
      navigation.append(link(section.title, '#' + section.id, 'button button-secondary', section.icon));
    }
    main.querySelector('.page-heading-copy').append(navigation);
    const sections = node('div', 'report-sections');
    const preview = createPreview(page);
    renderReportSections(sections, library.entries, page, preview);
    main.append(sections);
    openLinkedEntry(library.entries, preview);
    return;
  }
  if (!library.entries.length) {
    main.append(emptyState(page.icon, 'More to come', library.empty,
      link('Explore my design work', 'index.html#selected-work', 'button button-secondary', 'arrow-up-right')));
    return;
  }
  const preview = createPreview(page);
  const grid = node('div', 'collection-results view-grid');
  for (const entry of library.entries) grid.append(collectionCard(entry, page, preview));
  main.append(grid);
  openLinkedEntry(library.entries, preview);
}

function openLinkedEntry(entries, preview) {
  const id = new URLSearchParams(location.search).get('item');
  const entry = entries.find((item) => item.id === id);
  if (entry) preview.open(entry);
}
