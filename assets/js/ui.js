const svgNamespace = 'http://www.w3.org/2000/svg';

export function node(tag, className = '', content = '') {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== '') element.textContent = content;
  return element;
}

export function icon(name, className = '') {
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('class', ['icon', className].filter(Boolean).join(' '));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const use = document.createElementNS(svgNamespace, 'use');
  use.setAttribute('href', 'assets/icons/lucide.svg#' + name);
  svg.append(use);
  return svg;
}

export function button(label, className = '', iconName = '') {
  const element = node('button', className);
  element.type = 'button';
  if (iconName) element.append(icon(iconName));
  if (label) element.append(node('span', '', label));
  return element;
}

export function iconButton(label, iconName, className = '') {
  const element = button('', ['icon-button', className].filter(Boolean).join(' '), iconName);
  element.setAttribute('aria-label', label);
  element.title = label;
  return element;
}

export function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function safeId(value) {
  const id = cleanText(value);
  return /^[a-z][a-z0-9]*(?:[-_][a-z0-9]+)*$/i.test(id) ? id : '';
}

export function safeUrl(value, scope = 'web') {
  const raw = cleanText(value);
  if (!raw || /[\u0000-\u001f\u007f\\]/.test(raw) || raw.startsWith('//')) return '';
  try {
    if (scope === 'asset') {
      if (!/^(?:\.\/)?assets\//.test(raw)) return '';
      const url = new URL(raw, document.baseURI);
      const base = new URL('assets/', document.baseURI);
      return url.origin === base.origin && url.pathname.startsWith(base.pathname) ? url.href : '';
    }
    const url = new URL(raw);
    return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}

export function contactUrl(type, contact) {
  if (contact?.approved !== true) return '';
  const value = cleanText(contact.value);
  if (type === 'email') return /^[\w.%+\-]+@[\w.-]+\.[a-z]{2,}$/i.test(value) ? 'mailto:' + value : '';
  const url = safeUrl(value);
  if (!url || type !== 'facebook') return url;
  const domain = new URL(url).hostname;
  return domain === 'facebook.com' || domain.endsWith('.facebook.com') ? url : '';
}

export function link(label, href, className = '', iconName = '', { external = false, download = false } = {}) {
  const element = node('a', className);
  element.href = href;
  if (iconName) element.append(icon(iconName));
  if (label) element.append(node('span', '', label));
  if (external) {
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
    if (label) element.setAttribute('aria-label', label + ' (opens in a new tab)');
  }
  if (download) element.setAttribute('download', '');
  return element;
}

export function badge(label, className = '') {
  return node('span', ['badge', className].filter(Boolean).join(' '), label);
}

export function emptyState(iconName, title, description, action) {
  const wrapper = node('section', 'empty-state surface');
  const emblem = node('span', 'icon-tile');
  emblem.append(icon(iconName));
  wrapper.append(emblem, node('h2', '', title), node('p', '', description));
  if (action) wrapper.append(action);
  return wrapper;
}

export function dateValue(value) {
  const raw = cleanText(value);
  if (!/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(raw)) return null;
  const [year, month = '01', day = '01'] = raw.split('-');
  const date = new Date(year + '-' + month + '-' + day + 'T00:00:00Z');
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === year + '-' + month + '-' + day
    ? date : null;
}

export function dateLabel(value) {
  const date = dateValue(value);
  if (!date) return '';
  const options = { timeZone: 'UTC', year: 'numeric' };
  if (value.length >= 7) options.month = 'short';
  if (value.length === 10) options.day = 'numeric';
  return new Intl.DateTimeFormat('en', options).format(date);
}

export function normalizeEntries(entries, nameKey = 'title') {
  const seen = new Set();
  if (!Array.isArray(entries)) return [];
  return entries.filter((item) => {
    const id = safeId(item?.id);
    if (!id || id !== item.id || !cleanText(item[nameKey]) || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

export function scrollToEntry(id) {
  const element = document.getElementById(id);
  if (!element) return;
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: 'nearest' });
}

export function fileFormat(path) {
  if (!path) return '';
  const extension = new URL(path).pathname.split('.').pop().toLowerCase();
  return /^(avif|gif|jpe?g|png|svg|webp|bmp|ico)$/.test(extension)
    ? 'Image'
    : ['pdf', 'docx', 'pptx'].includes(extension) ? extension.toUpperCase() : '';
}

export function image(path, alt, className = '', eager = false, onError) {
  const url = safeUrl(path, 'asset');
  if (!url) return null;
  const element = node('img', className);
  element.alt = alt;
  element.loading = eager ? 'eager' : 'lazy';
  element.decoding = 'async';
  element.addEventListener('error', () => {
    element.remove();
    onError?.();
  }, { once: true });
  element.src = url;
  return element;
}

export function matchQuery(query, value) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const content = value.toLowerCase();
  return terms.every((term) => content.includes(term));
}

export function highlight(value, query) {
  const result = document.createDocumentFragment();
  const terms = [...new Set(query.trim().split(/\s+/).filter(Boolean))]
    .sort((first, second) => second.length - first.length)
    .map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!terms.length) {
    result.append(value);
    return result;
  }
  const pattern = new RegExp(terms.join('|'), 'gi');
  let cursor = 0;
  for (const match of value.matchAll(pattern)) {
    result.append(value.slice(cursor, match.index), node('mark', '', match[0]));
    cursor = match.index + match[0].length;
  }
  result.append(value.slice(cursor));
  return result;
}
