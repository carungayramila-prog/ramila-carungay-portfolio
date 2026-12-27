import { profile } from './config.js';
import { pages } from './navigation.js';
import { contactUrl, icon, iconButton, image, link, node } from './ui.js';

const contactMethods = [
  ['email', 'Email', 'mail'],
  ['github', 'GitHub', 'git-branch'],
  ['facebook', 'Facebook', 'users'],
  ['linkedin', 'LinkedIn', 'network']
];

export function contactLinks(className, { iconsOnly = false, includeEmail = true } = {}) {
  const list = node('ul', className);
  for (const [type, label, glyph] of contactMethods) {
    if (type === 'email' && !includeEmail) continue;
    const url = contactUrl(type, profile.contact[type]);
    if (!url) continue;
    const item = node('li');
    const action = link(iconsOnly ? '' : label, url, iconsOnly ? 'icon-button' : 'button button-secondary', glyph, { external: type !== 'email' });
    if (iconsOnly) {
      action.setAttribute('aria-label', type === 'email' ? label : label + ' (opens in a new tab)');
      action.title = label;
    }
    item.append(action);
    list.append(item);
  }
  return list;
}

export function portrait() {
  const container = node('div', 'portrait');
  const fallback = node('span', 'portrait-fallback', profile.initials);
  fallback.setAttribute('role', 'img');
  fallback.setAttribute('aria-label', 'Profile placeholder for ' + profile.name);
  container.append(fallback);
  const photo = image(profile.photo, 'Portrait of ' + profile.name, 'portrait-image', true, () => {
    fallback.hidden = false;
  });
  if (photo) {
    if (CSS.supports('object-position', profile.photoPosition)) photo.style.objectPosition = profile.photoPosition;
    photo.fetchPriority = 'high';
    fallback.hidden = true;
    container.append(photo);
  }
  return container;
}

function wordmark() {
  const mark = link('', './', 'wordmark');
  const monogram = node('span', 'brand-mark', profile.initials);
  monogram.setAttribute('aria-hidden', 'true');
  mark.append(monogram, node('span', 'brand-name', profile.shortName || profile.name));
  mark.setAttribute('aria-label', profile.name + ' home');
  return mark;
}

function primaryNavigation(page, context) {
  const nav = node('nav', 'primary-nav ' + context + '-nav');
  nav.setAttribute('aria-label', context === 'footer' ? 'Footer navigation' : 'Main navigation');
  const list = node('ul');
  for (const { id, label, path } of pages) {
    const item = node('li');
    const action = link(label, path, 'nav-link');
    if (page.id === id) action.setAttribute('aria-current', 'page');
    item.append(action);
    list.append(item);
  }
  nav.append(list);
  return nav;
}

export function buildLayout(page) {
  const header = document.getElementById('site-header');
  const bar = node('div', 'site-bar wrap');
  bar.append(wordmark(), primaryNavigation(page, 'header'));
  header.append(bar);

  const footer = node('footer', 'site-footer');
  const footerInner = node('div', 'footer-inner wrap');
  const identity = node('div', 'footer-identity');
  identity.append(wordmark(), node('p', '', '© ' + profile.year + ' ' + profile.name));
  const socials = contactLinks('social-links', { iconsOnly: true, includeEmail: false });
  footerInner.append(identity, primaryNavigation(page, 'footer'));
  const preferences = node('div', 'footer-actions');
  if (socials.childElementCount) preferences.append(socials);
  const theme = iconButton('Switch to dark mode', 'moon');
  theme.dataset.themeToggle = '';
  preferences.append(theme);
  footerInner.append(preferences);
  footer.append(footerInner);
  document.body.append(footer);
}

export function pageHeader(page, { count, unit } = {}) {
  const header = node('header', 'page-header');
  const copy = node('div', 'page-heading-copy');
  copy.append(node('p', 'eyebrow', page.category), node('h1', '', page.title || page.label), node('p', 'page-description', page.description));
  header.append(copy);
  if (Number.isFinite(count)) {
    const index = node('div', 'collection-index');
    index.append(node('span', 'collection-number', String(count)), node('span', 'collection-unit', unit));
    header.append(index);
  }
  return header;
}

export function setupBackToTop(main) {
  const control = iconButton('Back to top', 'arrow-up', 'back-to-top');
  control.hidden = true;
  document.body.append(control);
  const update = () => { control.hidden = window.scrollY < 420; };
  window.addEventListener('scroll', update, { passive: true });
  control.addEventListener('click', () => {
    main.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
  update();
}
