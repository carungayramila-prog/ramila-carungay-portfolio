import { profile } from './config.js';
import { pages } from './navigation.js';
import { button, contactUrl, icon, iconButton, image, link, node } from './ui.js';

export function portrait() {
  const container = node('div', 'portrait');
  const fallback = node('span', 'portrait-fallback', profile.initials);
  fallback.setAttribute('role', 'img');
  fallback.setAttribute('aria-label', 'Profile placeholder for ' + profile.name);
  container.append(fallback);
  const photo = image(profile.photo, 'Portrait of ' + profile.name, 'portrait-image', true, () => {
    container.classList.remove('has-photo');
    fallback.hidden = false;
  });
  if (photo) {
    if (CSS.supports('object-position', profile.photoPosition)) photo.style.objectPosition = profile.photoPosition;
    container.classList.add('has-photo');
    fallback.hidden = true;
    container.append(photo);
  }
  return container;
}

function wordmark() {
  const mark = link('', 'index.html', 'wordmark');
  mark.append(node('span', 'brand-mark', profile.initials), node('span', 'brand-name', profile.shortName || profile.name));
  mark.setAttribute('aria-label', profile.name + ' Home');
  return mark;
}

function searchButton() {
  const search = iconButton('Search portfolio', 'search');
  search.setAttribute('aria-haspopup', 'dialog');
  search.setAttribute('aria-keyshortcuts', 'Control+k Meta+k');
  return search;
}

function profileFooter() {
  const footer = node('footer', 'profile-footer');
  const theme = button('', 'profile-action', 'sun');
  theme.dataset.themeToggle = '';
  theme.append(node('span', 'theme-caption', 'Light mode'));

  const facebookUrl = contactUrl('facebook', profile.contact.facebook);
  footer.append(theme);
  if (facebookUrl) {
    const facebook = link('Facebook', facebookUrl, 'profile-action', 'users', { external: true });
    facebook.append(icon('arrow-up-right', 'action-trailing'));
    footer.append(facebook);
  }
  footer.append(node('p', 'profile-copyright', '© ' + profile.year + ' ' + profile.name));
  return footer;
}

export function buildLayout(page) {
  const mobileBar = document.getElementById('mobile-bar');
  const panel = document.getElementById('profile-panel');
  const menu = iconButton('Open navigation', 'menu');
  menu.setAttribute('aria-haspopup', 'dialog');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-controls', 'navigation-drawer');
  const mobileSearch = searchButton();
  const mobileTheme = iconButton('Switch to light mode', 'sun');
  mobileTheme.dataset.themeToggle = '';
  const mobileActions = node('div', 'mobile-actions');
  mobileActions.append(mobileSearch, mobileTheme);
  mobileBar.append(menu, wordmark(), mobileActions);

  const panelContent = node('div', 'profile-content');
  const masthead = node('div', 'profile-masthead');
  const panelSearch = searchButton();
  const close = iconButton('Close navigation', 'x', 'drawer-close');
  close.autofocus = true;
  const collapse = button('', 'icon-button sidebar-collapse');
  const collapseGlyph = node('span', '', '‹');
  collapseGlyph.setAttribute('aria-hidden', 'true');
  collapse.append(collapseGlyph);
  collapse.setAttribute('aria-controls', 'profile-panel');
  function syncCollapse() {
    const collapsed = document.documentElement.classList.contains('sidebar-collapsed');
    const label = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
    collapse.setAttribute('aria-label', label);
    collapse.setAttribute('aria-expanded', String(!collapsed));
    collapse.title = label;
    collapseGlyph.textContent = collapsed ? '›' : '‹';
  }
  collapse.addEventListener('click', () => {
    const collapsed = document.documentElement.classList.toggle('sidebar-collapsed');
    window.portfolioStorage.set('sidebar-collapsed', String(collapsed));
    syncCollapse();
  });
  syncCollapse();
  masthead.append(wordmark(), collapse, close);

  const identity = link('', 'about.html', 'profile-identity');
  identity.setAttribute('aria-label', 'About ' + profile.name);
  identity.title = profile.name;
  const identityCopy = node('div', 'profile-identity-copy');
  identityCopy.append(node('p', 'profile-name', profile.shortName || profile.name), node('p', 'profile-role', profile.title));
  identity.append(portrait(), identityCopy);

  const navigation = node('nav', 'profile-nav');
  navigation.setAttribute('aria-label', 'Portfolio navigation');
  const list = node('ul');
  for (const id of ['overview', 'about', 'skills', 'projects', 'reports', 'activities', 'education', 'certificates', 'experience', 'resume', 'contact']) {
      const item = pages.find((entry) => entry.id === id);
      const row = node('li');
      const anchor = link(item.label, item.path, 'profile-link', item.icon);
      anchor.title = item.label;
      anchor.setAttribute('aria-label', item.label);
      if (item.id === page.id) {
        anchor.setAttribute('aria-current', 'page');
      }
      row.append(anchor);
      list.append(row);
  }
  navigation.append(list);
  const footer = profileFooter();
  panelSearch.classList.add('sidebar-search');
  panelSearch.append(node('span', '', 'Search portfolio'));
  footer.prepend(panelSearch);
  panelContent.append(masthead, identity, navigation, footer);

  const drawer = node('dialog', 'dialog drawer');
  drawer.id = 'navigation-drawer';
  drawer.setAttribute('aria-label', 'Portfolio navigation');
  document.body.append(drawer);
  const compact = window.matchMedia('(width < 768px), (width < 1024px) and (height < 480px) and (pointer: coarse)');

  function syncPanel() {
    const focused = document.activeElement;
    mobileBar.hidden = !compact.matches;
    if (compact.matches) {
      drawer.append(panelContent);
      if (panelContent.contains(focused)) menu.focus({ preventScroll: true });
    } else {
      if (drawer.open) drawer.close();
      panel.append(panelContent);
      if (panelContent.contains(focused) || mobileBar.contains(focused)) {
        const target = focused.getClientRects().length ? focused : collapse;
        target.focus({ preventScroll: true });
      }
      menu.setAttribute('aria-expanded', 'false');
    }
  }

  syncPanel();
  compact.addEventListener('change', syncPanel);

  menu.addEventListener('click', () => {
    drawer.showModal();
    menu.setAttribute('aria-expanded', 'true');
  });
  close.addEventListener('click', () => drawer.close());
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer || event.target.closest('a[href]')) drawer.close();
  });
  drawer.addEventListener('close', () => {
    menu.setAttribute('aria-expanded', 'false');
    if (compact.matches && !document.querySelector('dialog[open]')) menu.focus({ preventScroll: true });
  });

  const siteFooter = node('footer', 'site-footer');
  siteFooter.append(node('p', '', '© ' + profile.year + ' ' + profile.name), link('Explore my work', 'projects.html', 'text-link', 'arrow-up-right'));
  document.getElementById('content-panel').append(siteFooter);

  return { searchButtons: [mobileSearch, panelSearch], drawer };
}

export function pageHeader(page, title) {
  const header = node('header', 'page-header');
  const label = node('p', 'eyebrow page-category', page.category);

  if (typeof title === 'function') {
    header.append(label);
    title(header);
  } else {
    const copy = node('div', 'page-heading-copy');
    const heading = node('h1', '', page.title || page.label);
    copy.append(label, heading);
    header.append(copy, node('p', 'page-description', page.description));
  }
  return header;
}

export function setupBackToTop(main) {
  const panel = document.getElementById('content-panel');
  const control = iconButton('Back to top', 'arrow-up', 'back-to-top');
  control.hidden = true;
  panel.append(control);

  function update() {
    control.hidden = Math.max(panel.scrollTop, window.scrollY) < 320;
  }

  panel.addEventListener('scroll', update, { passive: true });
  window.addEventListener('scroll', update, { passive: true });
  control.addEventListener('click', () => {
    main.focus({ preventScroll: true });
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    panel.scrollTo({ top: 0, behavior });
    window.scrollTo({ top: 0, behavior });
  });
  update();
}
