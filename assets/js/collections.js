import { field, itemThumbnail, itemType, libraries, reportSection, reportSections, searchableText, technologyList } from './library.js';
import { createPreview } from './preview.js';
import { badge, button, cleanText, dateLabel, dateValue, emptyState, icon, image, link, matchQuery, node, safeUrl } from './ui.js';

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

function selectField(label, options) {
  const wrapper = node('div', 'control-label');
  const caption = node('label', '', label);
  const select = node('select', 'field');
  select.id = 'collection-' + label.toLowerCase().replace(/\s+/g, '-');
  caption.htmlFor = select.id;
  for (const [value, text] of options) {
    const option = node('option', '', text);
    option.value = value;
    select.append(option);
  }
  wrapper.append(caption, select);
  return { wrapper, select };
}

function collectionCard(item, page, preview) {
  const card = node('article', 'collection-card surface');
  const thumbnail = button('', 'collection-thumb');
  thumbnail.setAttribute('aria-label', 'Preview ' + item.title);
  thumbnail.setAttribute('aria-haspopup', 'dialog');
  thumbnail.dataset.design = field(item, 'designType');
  const fallback = icon(page.icon);
  const picture = image(itemThumbnail(item), cleanText(item.thumbnailAlt), '', false, () => thumbnail.append(fallback));
  thumbnail.append(picture || fallback);
  const previewHint = node('span', 'thumbnail-hint');
  previewHint.append(icon('arrow-up-right'));
  thumbnail.append(previewHint);

  const content = node('div', 'collection-card-content');
  const open = button(item.title, 'collection-title');
  open.setAttribute('aria-haspopup', 'dialog');
  const heading = node(page.id === 'reports' ? 'h3' : 'h2');
  heading.append(open);
  content.append(heading);
  const context = [field(item, 'organization'), field(item, 'subject'), field(item, 'chapter') ? 'Chapter ' + field(item, 'chapter') : ''].filter(Boolean);
  if (context.length) content.append(node('p', 'collection-context', context.join(' · ')));
  if (cleanText(item.description)) content.append(node('p', 'collection-description', item.description));
  const meta = node('div', 'collection-card-meta');
  const category = field(item, 'designType') || itemType(item);
  const date = dateLabel(item.date);
  if (category) meta.append(badge(category, 'collection-category'));
  if (date) meta.append(node('span', '', date));
  const format = field(item, 'format');
  if (format && format !== category) meta.append(badge(format));
  if (meta.childElementCount) content.append(meta);

  const technologies = technologyList(item);
  if (technologies.length) {
    const tags = node('div', 'tags');
    for (const technology of technologies) tags.append(badge(technology));
    content.append(tags);
  }
  const actions = node('div', 'collection-actions');
  const labels = { projects: 'View Project', certificates: 'View Certificate' };
  const label = field(item, 'designType') ? 'Explore design' : labels[page.id] || 'View';
  const view = button(label, 'button button-secondary collection-view-action', 'arrow-up-right');
  view.setAttribute('aria-label', label + ': ' + item.title);
  view.setAttribute('aria-haspopup', 'dialog');
  for (const trigger of [thumbnail, open, view]) trigger.addEventListener('click', () => preview.open(item, trigger));
  actions.append(view);
  if (page.id === 'projects') {
    for (const [name, href, glyph] of [['GitHub', item.github, 'git-branch'], ['Live demo', item.demo, 'external-link']]) {
      const url = safeUrl(href);
      if (!url) continue;
      const action = link(name, url, 'text-link', glyph, { external: true });
      action.setAttribute('aria-label', name + ' for ' + item.title + ' (opens in a new tab)');
      actions.append(action);
    }
  }
  if (page.id === 'reports' || page.id === 'activities') {
    const url = safeUrl(item.document, 'asset');
    if (url) {
      const download = link('Download', url, 'text-link', 'download', { download: true });
      download.setAttribute('aria-label', 'Download ' + item.title);
      actions.append(download);
    }
  }
  card.append(thumbnail, content, actions);
  return card;
}

function compareDates(first, second, order) {
  const firstDate = dateValue(first.date);
  const secondDate = dateValue(second.date);
  if (!firstDate || !secondDate) return Number(Boolean(secondDate)) - Number(Boolean(firstDate));
  return (firstDate - secondDate) * (order === 'newest' ? -1 : 1);
}

function renderReportSections(container, matches, page, preview, view = 'grid') {
  for (const definition of reportSections) {
    const section = node('section', 'report-section');
    section.id = definition.id;
    section.tabIndex = -1;
    section.setAttribute('aria-labelledby', definition.id + '-heading');
    const entries = matches.filter((item) => reportSection(item).type === definition.type);
    const total = libraries.reports.entries.filter((item) => reportSection(item).type === definition.type).length;
    const header = node('div', 'report-section-heading');
    const emblem = node('span', 'icon-tile');
    emblem.append(icon(definition.icon));
    const copy = node('div', 'report-section-copy');
    const title = node('h2', '', definition.title);
    title.id = definition.id + '-heading';
    copy.append(title, node('p', '', definition.description));
    const count = entries.length === total ? String(total) : entries.length + ' of ' + total;
    header.append(emblem, copy, badge(count + (total === 1 ? ' report' : ' reports')));
    section.append(header);
    if (entries.length) {
      const list = node('div', 'collection-results view-' + view);
      for (const item of entries) list.append(collectionCard(item, page, preview));
      section.append(list);
    } else {
      section.append(node('p', 'report-section-empty', total
        ? 'No matching reports in this section. Try another search or clear the filters.'
        : definition.empty));
    }
    container.append(section);
  }
}

export function renderCollection(main, page) {
  const library = libraries[page.id];
  if (!library.entries.length) {
    if (page.id === 'reports') {
      const sections = node('div', 'report-sections');
      renderReportSections(sections, [], page);
      main.append(sections);
      return;
    }
    main.append(emptyState(page.icon, 'More to come', library.empty,
      link('Explore my design work', 'projects.html', 'button button-secondary', 'arrow-up-right')));
    return;
  }
  const preview = createPreview(page);
  const controls = node('section', 'collection-controls surface');
  controls.setAttribute('aria-label', page.label + ' controls');
  const toolbar = node('div', 'collection-toolbar');
  const search = node('label', 'collection-search search-field');
  const input = node('input');
  input.type = 'search';
  input.setAttribute('aria-label', 'Search ' + library.plural);
  input.placeholder = 'Search ' + library.plural + '…';
  search.append(icon('search'), input);

  const sort = selectField('Sort by', [
    ['curated', 'Portfolio order'],
    ['newest', 'Newest first'],
    ['oldest', 'Oldest first'],
    ['title-asc', 'Title A–Z'],
    ['title-desc', 'Title Z–A']
  ]);
  const views = node('div', 'view-switch');
  views.setAttribute('role', 'group');
  views.setAttribute('aria-label', 'Collection view');
  const gridView = button('', 'view-button', 'layout-grid');
  const listView = button('', 'view-button', 'list');
  for (const [control, label] of [[gridView, 'Grid view'], [listView, 'List view']]) {
    control.setAttribute('aria-label', label);
    control.title = label;
    views.append(control);
  }
  toolbar.append(search, sort.wrapper, views);

  const filterRow = node('div', 'collection-filters');
  const filters = library.filters.map((definition) => {
    const values = [...new Set(library.entries.map((item) => field(item, definition.key)).filter(Boolean))].sort(collator.compare);
    const control = selectField(definition.label, [['', definition.all], ...values.map((value) => [value, value])]);
    filterRow.append(control.wrapper);
    return { ...definition, ...control };
  });
  controls.append(toolbar, filterRow);

  const summary = node('div', 'collection-summary');
  const count = node('p', 'collection-count');
  count.setAttribute('role', 'status');
  summary.append(count);
  const result = node('div', 'collection-results');
  main.append(controls, summary, result);

  let view = window.portfolioStorage.get('collection-view') === 'list' ? 'list' : 'grid';
  function update() {
    const matches = library.entries.filter((item) =>
      matchQuery(input.value, searchableText(item)) &&
      filters.every(({ key, select }) => !select.value || select.value === field(item, key))
    ).sort((first, second) => {
      const titleOrder = collator.compare(first.title, second.title);
      const order = sort.select.value;
      if (order === 'curated') return 0;
      if (order === 'title-asc') return titleOrder;
      if (order === 'title-desc') return -titleOrder;
      return compareDates(first, second, order) || titleOrder;
    });

    const quantity = matches.length;
    const total = library.entries.length;
    count.textContent = (quantity === total ? String(total) : quantity + ' of ' + total) +
      ' ' + (total === 1 ? library.singular : library.plural);
    result.className = page.id === 'reports' ? 'report-sections' : 'collection-results view-' + view;
    result.replaceChildren();
    gridView.setAttribute('aria-pressed', String(view === 'grid'));
    listView.setAttribute('aria-pressed', String(view === 'list'));

    if (page.id === 'reports' && quantity) {
      renderReportSections(result, matches, page, preview, view);
    } else if (!total) {
      result.append(emptyState(page.icon, 'No ' + library.plural + ' yet', library.empty));
    } else if (!quantity) {
      const reset = button('Clear search and filters', 'button button-secondary', 'x');
      reset.addEventListener('click', () => {
        input.value = '';
        for (const { select } of filters) select.value = '';
        update();
        input.focus();
      });
      result.append(emptyState('search', 'No matching ' + library.plural, 'Try a different search term or clear your filters.', reset));
      if (page.id === 'reports') renderReportSections(result, matches, page, preview, view);
    } else {
      for (const item of matches) result.append(collectionCard(item, page, preview));
    }
  }

  input.addEventListener('input', update);
  sort.select.addEventListener('change', update);
  for (const { select } of filters) select.addEventListener('change', update);
  for (const [mode, control] of [['grid', gridView], ['list', listView]]) {
    control.addEventListener('click', () => {
      view = mode;
      window.portfolioStorage.set('collection-view', mode);
      update();
    });
  }
  update();

  const id = new URLSearchParams(location.search).get('item');
  const entry = library.entries.find((item) => item.id === id);
  if (entry) preview.open(entry);
}
