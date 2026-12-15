import { profile } from './config.js';
import { education, skills, experience, projects } from './data.js';
import { portrait } from './layout.js';
import { byId } from './navigation.js';
import { mediaPreview } from './preview.js';
import { badge, cleanText, contactUrl, dateLabel, emptyState, icon, image, link, node, normalizeEntries, safeUrl } from './ui.js';

const educationEntries = normalizeEntries(education, 'school');
const skillEntries = normalizeEntries(skills, 'name');

function iconTile(name) {
  const tile = node('span', 'icon-tile');
  tile.append(icon(name));
  return tile;
}

function overview(main) {
  const hero = node('section', 'hero');
    const copy = node('div', 'hero-copy');
    const heading = node('h1');
    heading.append('Learning technology. ', node('span', 'hero-highlight', 'Creating with purpose.'));
    const actions = node('div', 'actions hero-actions');
    actions.append(link('View Projects', byId.projects.path, 'button button-primary', 'folder-kanban'), link('About Me', byId.about.path, 'button button-secondary', 'user-round'));
    const note = node('p', 'study-note');
    note.append(icon('graduation-cap'), node('span', '', profile.yearLevel + ' BSIT · ' + profile.shortCampus));
    copy.append(node('p', 'eyebrow', 'Hello, I’m ' + profile.name), heading, node('p', 'hero-role', profile.title), node('p', 'body-copy hero-description', profile.introduction), note, actions);
    const visual = node('div', 'hero-visual');
    const frame = node('div', 'portrait-frame');
    const photo = portrait();
    photo.classList.add('hero-photo');
    const caption = node('p', 'portrait-status');
    const dot = node('span', 'status-dot');
    dot.setAttribute('aria-hidden', 'true');
    caption.append(dot, 'Learning through every project');
    frame.append(photo, caption);
    visual.append(frame);
    hero.append(copy, visual);

  const facts = node('dl', 'credibility-strip');
  facts.setAttribute('aria-label', 'Portfolio highlights');
  for (const [label, value] of [
    ['Design studies', String(projects.filter((item) => item.category === 'Graphic Design').length)],
    ['Information Technology', 'BSIT'],
    ['Year level', profile.yearLevel]
  ]) {
    const card = node('div');
    card.append(node('dt', '', label), node('dd', '', value));
    facts.append(card);
  }

  const selected = node('section', 'editorial-section selected-work');
  selected.id = 'selected-work';
  selected.tabIndex = -1;
  const sectionHeading = node('div', 'section-heading');
  const sectionCopy = node('div');
  sectionCopy.append(node('p', 'eyebrow', 'Selected work'), node('h2', 'editorial-title', 'Featured Projects'));
  sectionHeading.append(sectionCopy, link('View all work', byId.projects.path, 'text-link', 'arrow-up-right'));
  const featured = node('div', 'featured-grid');
  for (const project of normalizeEntries(projects).filter((item) => item.featured).slice(0, 3)) {
    const card = link('', byId.projects.path + '?item=' + encodeURIComponent(project.id), 'featured-card');
    const media = node('div', 'featured-artwork');
    media.dataset.design = project.designType;
    const picture = image(project.thumbnail, project.thumbnailAlt);
    if (picture) media.append(picture);
    const title = node('div', 'featured-copy');
    const action = node('span', 'featured-action', 'View Design');
    action.append(icon('arrow-right'));
    title.append(node('p', 'eyebrow', project.designType), node('h3', '', project.title), node('p', 'featured-description', project.description), action);
    card.append(media, title);
    featured.append(card);
  }
  selected.append(sectionHeading, featured);

  const explore = node('section', 'editorial-section explore-section');
  explore.id = 'my-collections';
  explore.tabIndex = -1;
  explore.append(node('p', 'eyebrow', 'Beyond the gallery'), node('h2', 'editorial-title', 'The learning behind the work'));
  const list = node('ul', 'explore-list');
  for (const item of [byId.projects, byId.reports, byId.activities, byId.certificates, byId.education]) {
    const row = node('li');
    const action = link('', item.path, 'explore-link');
    const text = node('span', 'explore-copy');
    text.append(node('strong', '', item.label), node('span', '', item.summary));
    action.append(icon(item.icon), text, icon('arrow-up-right', 'explore-arrow'));
    row.append(action);
    list.append(row);
  }
  explore.append(list);
  main.append(hero, facts, selected, explore);
}

function about(main) {
  const bio = node('section', 'editorial-section biography surface');
  const program = node('p', 'about-program');
  program.append(icon('graduation-cap'), node('span', '', profile.program + ' · ' + profile.yearLevel));
  bio.append(
    node('p', 'eyebrow', 'My story'),
    node('h2', 'editorial-title', 'Learning through creative work'),
    node('p', 'body-copy', cleanText(profile.about) || profile.introduction),
    program
  );

  const journey = node('section', 'editorial-section');
  const journeyHeading = node('div', 'section-heading');
  const journeyLink = link('View education', byId.education.path, 'text-link');
  journeyLink.append(icon('arrow-up-right'));
  journeyHeading.append(node('h2', 'editorial-title', 'My Academic Journey'), journeyLink);
  const schools = node('ul', 'about-schools');
  for (const entry of educationEntries) {
    const school = [entry.school, entry.campus].filter(Boolean).join(' – ');
    const row = node('li');
    const action = link('', byId.education.path + '#' + entry.id, 'journey-link');
    const details = node('span', 'journey-copy');
    details.append(node('strong', '', school), node('span', '', entry.level));
    action.append(details, node('span', 'journey-date', entry.academicYear || entry.status || ''), icon('arrow-up-right'));
    row.append(action);
    schools.append(row);
  }
  journey.append(journeyHeading, schools);

  const cards = node('div', 'about-cards');
  for (const [title, field, glyph] of [
    ['Personal Interests', 'interests', 'compass'],
    ['Academic Goals', 'goals', 'target'],
    ['Career Aspirations', 'aspirations', 'flag']
  ]) {
    if (!cleanText(profile[field])) continue;
    const panel = node('section', 'content-card surface');
    panel.append(iconTile(glyph), node('h2', '', title), node('p', '', profile[field]));
    cards.append(panel);
  }
  bio.append(link('Explore my design studies', byId.projects.path, 'text-link', 'arrow-up-right'));
  const study = node('section', 'content-card study-card surface');
  study.append(iconTile('graduation-cap'), node('p', 'eyebrow', 'Currently studying'), node('h2', '', profile.program), node('p', '', profile.university + ' – ' + profile.campus), badge(profile.yearLevel, 'status-badge'), link('View education', byId.education.path, 'text-link', 'arrow-right'));
  const intro = node('div', 'about-intro-grid');
  intro.append(bio, study);
  main.append(intro, journey);
  if (cards.childElementCount) main.append(cards);
}

function timeline(entries) {
  const list = node('ol', 'timeline');
  for (const entry of entries) {
    const item = node('li', 'timeline-item');
    const card = node('article', 'timeline-card surface');
    card.id = entry.id;
    card.tabIndex = -1;
    const top = node('div', 'timeline-card-top');
    const copy = node('div');
    const category = cleanText(entry.level) || cleanText(entry.category);
    if (category) copy.append(node('p', 'eyebrow', category));
    copy.append(node('h2', '', entry.school || entry.title));
    top.append(copy);
    const date = cleanText(entry.academicYear) || dateLabel(entry.date);
    if (entry.status) top.append(badge(entry.status, 'status-badge'));
    if (date) top.append(badge(date));
    card.append(top);
    for (const value of [entry.campus || entry.organization, entry.program, entry.yearLevel, entry.description]) {
      if (cleanText(value)) card.append(node('p', 'timeline-copy', value));
    }
    item.append(card);
    list.append(item);
  }
  return list;
}

function renderSkills(main) {
  if (!skillEntries.length) {
    main.append(emptyState('code-xml', 'No skills listed yet', 'Skills and descriptions will appear here once they’ve been confirmed.'));
    return;
  }
  const categories = new Map();
  for (const skill of skillEntries) {
    const key = cleanText(skill.category) || 'Other Skills';
    if (!categories.has(key)) categories.set(key, []);
    categories.get(key).push(skill);
  }
  for (const [category, entries] of categories) {
    const section = node('section', 'skill-section');
    const grid = node('div', 'about-cards');
    section.append(node('h2', 'editorial-title', category));
    for (const entry of entries) {
      const card = node('article', 'content-card surface');
      card.id = entry.id;
      card.tabIndex = -1;
      card.append(iconTile('code-xml'), node('h3', '', entry.name));
      if (cleanText(entry.description)) card.append(node('p', '', entry.description));
      grid.append(card);
    }
    section.append(grid);
    main.append(section);
  }
}

function resume(main) {
  const file = safeUrl(profile.resume, 'asset');
  if (!file) {
    main.append(emptyState('file-text', 'Resume unavailable', 'A resume will appear here once a public PDF is available.'));
    return;
  }
  const card = node('section', 'content-card resume-card surface');
  const actions = node('div', 'actions');
  actions.append(
    link('View Resume', file, 'button button-primary', 'arrow-up-right', { external: true }),
    link('Download Resume', file, 'button button-secondary', 'download', { download: true })
  );
  card.append(node('h2', '', profile.name + ' · Resume'), actions, mediaPreview(profile.resume, 'Resume PDF'));
  main.append(card);
}

function contact(main) {
  const card = node('section', 'content-card contact-card surface');
  const methods = node('ul', 'contact-methods');
  card.append(iconTile('mail'), node('h2', '', 'Contact Methods'), node('p', 'body-copy', profile.contactMessage));
  for (const [type, label, glyph] of [
    ['email', 'Email', 'mail'],
    ['facebook', 'Facebook', 'users'],
    ['github', 'GitHub', 'git-branch'],
    ['linkedin', 'LinkedIn', 'network']
  ]) {
    const url = contactUrl(type, profile.contact[type]);
    if (!url) continue;
    const row = node('li');
    row.append(link(label, url, 'button button-secondary', glyph, { external: type !== 'email' }));
    methods.append(row);
  }
  if (methods.childElementCount) card.append(methods);
  else card.append(node('p', 'contact-status', 'Public contact details haven’t been shared yet.'));
  main.append(card);
}

export function renderPage(main, page) {
  switch (page) {
    case 'overview': overview(main); break;
    case 'about': about(main); break;
    case 'education': main.append(timeline(educationEntries)); break;
    case 'skills': renderSkills(main); break;
    case 'experience': {
      const entries = normalizeEntries(experience);
      main.append(entries.length
        ? timeline(entries)
        : emptyState('briefcase-business', 'No experience listed yet', 'Verified training, workshops, and other experience will appear here when shared.'));
      break;
    }
    case 'resume': resume(main); break;
    case 'contact': contact(main); break;
  }
}
