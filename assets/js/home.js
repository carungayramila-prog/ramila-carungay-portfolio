import { profile } from './config.js';
import { certificates, projects, reports } from './data.js';
import { reportSections } from './library.js';
import { contactLinks, portrait } from './layout.js';
import { byId } from './navigation.js';
import { createPreview } from './preview.js';
import { icon, image, link, node, normalizeEntries } from './ui.js';

export function renderHome(main) {
  const overview = node('section', 'portfolio-overview');
  const title = node('h1', 'portfolio-title');
  title.append(profile.name.split(' ')[0] + '\u2019s ', node('em', '', 'Portfolio'));
  const features = node('div', 'feature-grid');
  for (const [page, entries, unit] of [[byId.reports, reports, 'reports'], [byId.certificates, certificates, 'certificates']]) {
    const card = node('article', 'feature-card');
    const top = node('div', 'feature-top');
    const emblem = node('span', 'feature-icon');
    emblem.append(icon(page.icon));
    top.append(emblem, node('span', 'item-count', entries.length + ' ' + unit));
    const heading = node('h2');
    heading.append(link(page.label, page.path));
    const categories = node('ul', 'feature-categories');
    const links = page.id === 'reports'
      ? reportSections.map((section) => [section.title, page.path + '#' + section.id])
      : [...new Set(entries.map((entry) => entry.category).filter(Boolean))].map((category) => [category + ' Certificates', page.path]);
    for (const [label, path] of links) {
      const item = node('li');
      item.append(link(label, path, 'text-link', 'arrow-right'));
      categories.append(item);
    }
    card.append(top, heading, categories);
    features.append(card);
  }
  overview.append(title, features);

  const hero = node('section', 'hero');
  hero.id = 'profile';
  hero.setAttribute('aria-label', 'About ' + profile.name);
  const copy = node('div', 'hero-copy');
  const heading = node('h2', '', profile.name);
  const motto = node('p', 'hero-motto');
  motto.append('Learning technology. ', node('span', 'hero-highlight', 'Creating with purpose.'));
  const actions = node('div', 'actions hero-actions');
  actions.append(link('View Certificates', byId.certificates.path, 'button button-primary', 'award'), link('AI Reports', byId.reports.path, 'button button-secondary', 'book-open'));
  const note = node('p', 'study-note');
  note.append(icon('graduation-cap'), node('span', '', profile.yearLevel + ' BSIT · ' + profile.shortCampus));
  copy.append(node('p', 'eyebrow', byId.overview.category), heading, node('p', 'hero-role', profile.title), motto, node('p', 'body-copy hero-description', profile.introduction), note, actions);
  const visual = node('div', 'hero-visual');
  const frame = node('figure', 'portrait-frame');
  const photo = portrait();
  photo.classList.add('hero-photo');
  const identity = node('figcaption', 'portrait-caption');
  const details = node('div', 'portrait-identity');
  details.append(node('p', 'portrait-name', profile.name), node('p', 'portrait-role', profile.title));
  const socials = contactLinks('profile-socials', { iconsOnly: true, includeEmail: false });
  identity.append(details);
  if (socials.childElementCount) identity.append(socials);
  const campus = node('p', 'portrait-campus');
  campus.append(icon('graduation-cap'), node('span', '', profile.shortCampus));
  const caption = node('p', 'portrait-status');
  const dot = node('span', 'status-dot');
  dot.setAttribute('aria-hidden', 'true');
  caption.append(dot, 'Learning through every project');
  identity.append(campus, caption);
  frame.append(photo, identity);
  visual.append(frame);
  hero.append(copy, visual);

  const facts = node('dl', 'credibility-strip');
  facts.setAttribute('aria-label', 'Portfolio highlights');
  for (const [label, value, glyph] of [
    ['Design studies', String(projects.filter((item) => item.category === 'Graphic Design').length), 'folder-kanban'],
    ['Information Technology', 'BSIT', 'graduation-cap'],
    ['Year level', profile.yearLevel, 'book-open']
  ]) {
    const card = node('div');
    card.append(icon(glyph, 'fact-icon'), node('dt', '', label), node('dd', '', value));
    facts.append(card);
  }

  const selected = node('section', 'editorial-section selected-work');
  selected.id = 'selected-work';
  selected.tabIndex = -1;
  const sectionHeading = node('div', 'section-heading');
  const sectionCopy = node('div');
  sectionCopy.append(node('p', 'eyebrow', 'Selected work'), node('h2', 'editorial-title', 'Design Studies'));
  sectionHeading.append(sectionCopy);
  const featured = node('div', 'featured-grid');
  const designs = normalizeEntries(projects).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  sectionHeading.append(node('span', 'section-index', String(designs.length).padStart(2, '0') + ' / Design studies'));
  const preview = designs.length ? createPreview(byId.overview, { designGallery: true }) : null;
  for (const [index, project] of designs.entries()) {
    const card = link('', byId.overview.path + '?item=' + encodeURIComponent(project.id), 'featured-card');
    card.setAttribute('aria-haspopup', 'dialog');
    card.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.open(project, card);
    });
    const media = node('div', 'featured-artwork');
    media.dataset.design = project.designType;
    const picture = image(project.thumbnail, project.thumbnailAlt);
    if (picture) media.append(picture);
    const title = node('div', 'featured-copy');
    const action = node('span', 'featured-action', 'View Design');
    action.append(icon('arrow-right'));
    const topLine = node('div', 'featured-topline');
    topLine.append(node('p', 'eyebrow', project.designType), node('span', 'section-index', String(index + 1).padStart(2, '0')));
    title.append(topLine, node('h3', '', project.title), node('p', 'featured-description', project.description), action);
    card.append(media, title);
    featured.append(card);
  }
  selected.append(sectionHeading, featured);

  const explore = node('section', 'editorial-section explore-section');
  explore.id = 'my-collections';
  explore.tabIndex = -1;
  explore.append(node('p', 'eyebrow', 'Explore my portfolio'), node('h2', 'editorial-title', 'The learning behind the work'));
  const list = node('ul', 'explore-list');
  for (const item of [byId.certificates, byId.reports]) {
    const row = node('li');
    const action = link('', item.path, 'explore-link');
    const text = node('span', 'explore-copy');
    text.append(node('strong', '', item.label), node('span', '', item.summary));
    action.append(icon(item.icon), text, icon('arrow-up-right', 'explore-arrow'));
    row.append(action);
    list.append(row);
  }
  explore.append(list);
  main.append(overview, hero, facts);
  if (designs.length) main.append(selected);
  main.append(explore);

  const id = new URLSearchParams(location.search).get('item');
  const entry = designs.find((item) => item.id === id);
  if (entry) preview.open(entry);
}
