import { education, skills } from './data.js';
import { libraries, reportSection, reportSections, searchableText } from './library.js';
import { byId, pages } from './navigation.js';
import { highlight, icon, iconButton, link, matchQuery, node, normalizeEntries, scrollToEntry } from './ui.js';

function searchGroups() {
  const groups = Object.entries(libraries).map(([id, library]) => ({
    label: byId[id].label,
    entries: library.entries.map((item) => ({
      title: item.title,
      context: [id === 'reports' ? reportSection(item).title : '', item.subject, item.organization, item.category, item.description].filter((value) => typeof value === 'string' && value).join(' · '),
      terms: searchableText(item),
      href: byId[id].path + '?item=' + encodeURIComponent(item.id),
      icon: byId[id].icon
    }))
  }));
  groups.push(
    {
      label: 'CCNA Report Sections',
      entries: reportSections.map((section) => ({
        title: section.title,
        context: 'CCNA Reports',
        terms: section.description,
        href: byId.reports.path + '#' + section.id,
        icon: section.icon
      }))
    },
    {
      label: 'Education',
      entries: normalizeEntries(education, 'school').map((item) => ({
        title: [item.school, item.campus].filter(Boolean).join(' · '),
        context: [item.level, item.academicYear || item.status].filter(Boolean).join(' · '),
        terms: [item.program, item.yearLevel].filter(Boolean).join(' '),
        href: byId.education.path + '#' + item.id,
        icon: byId.education.icon
      }))
    },
    {
      label: 'Technical Skills',
      entries: normalizeEntries(skills, 'name').map((item) => ({
        title: item.name,
        context: [item.category, item.description].filter((value) => typeof value === 'string').join(' · '),
        href: byId.skills.path + '#' + item.id,
        icon: byId.skills.icon
      }))
    },
    {
      label: 'Pages',
      entries: pages.map((page) => ({
        title: page.label,
        context: page.category,
        terms: page.id === 'overview' ? 'Overview' : '',
        href: page.path,
        icon: page.icon
      }))
    }
  );
  return groups;
}

export function setupSearch(triggers, drawer) {
  const index = searchGroups();
  const dialog = node('dialog', 'dialog search-dialog');
  dialog.setAttribute('aria-labelledby', 'global-search-heading');
  const shell = node('div', 'search-shell');
  const header = node('div', 'search-dialog-header');
  const heading = node('h2', 'sr-only', 'Search portfolio');
  heading.id = 'global-search-heading';
  const field = node('label', 'search-field');
  const input = node('input');
  input.type = 'search';
  input.autofocus = true;
  input.placeholder = 'Search the portfolio…';
  input.setAttribute('aria-label', 'Search the portfolio');
  field.append(icon('search'), input);
  const close = iconButton('Close search', 'x');
  header.append(heading, field, close);
  const status = node('p', 'sr-only');
  status.setAttribute('role', 'status');
  const results = node('div', 'search-results');
  shell.append(header, status, results);
  dialog.append(shell);
  document.body.append(dialog);
  let resultLinks = [];
  let returnFocus;
  let navigating = false;
  const visibleTrigger = () => triggers.find((trigger) => trigger.getClientRects().length);
  const viewport = window.visualViewport;

  function fitViewport() {
    if (!dialog.open || !viewport) return;
    dialog.style.setProperty('--search-viewport-height', viewport.height + 'px');
    dialog.style.setProperty('--search-viewport-width', viewport.width + 'px');
    dialog.style.setProperty('--search-viewport-top', viewport.offsetTop + 'px');
    dialog.style.setProperty('--search-viewport-left', viewport.offsetLeft + 'px');
  }

  viewport?.addEventListener('resize', fitViewport);
  viewport?.addEventListener('scroll', fitViewport);

  function display() {
    const query = input.value.trim();
    const groups = query ? index : [{ label: 'Browse pages', entries: index.at(-1).entries.slice(0, 6) }];
    resultLinks = [];
    results.replaceChildren();
    for (const group of groups) {
      const entries = group.entries.filter((entry) => matchQuery(query, [entry.title, entry.context, entry.terms].filter(Boolean).join(' ')));
      if (!entries.length) continue;
      const section = node('section', 'search-group');
      const label = node('h3', 'eyebrow', group.label);
      const list = node('ul');
      for (const entry of entries) {
        const row = node('li');
        const anchor = link('', entry.href, 'search-result');
        const text = node('span', 'search-result-copy');
        const title = node('strong');
        title.append(highlight(entry.title, query));
        text.append(title);
        if (entry.context) {
          const context = node('span', 'search-result-context');
          context.append(highlight(entry.context, query));
          text.append(context);
        }
        anchor.append(icon(entry.icon), text, icon('arrow-up-right', 'search-result-arrow'));
        anchor.addEventListener('click', (event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          navigating = true;
          dialog.close();
          const url = new URL(anchor.href);
          if (url.pathname === location.pathname && url.hash) scrollToEntry(url.hash.slice(1));
        });
        resultLinks.push(anchor);
        row.append(anchor);
        list.append(row);
      }
      section.append(label, list);
      results.append(section);
    }
    if (!resultLinks.length) {
      results.append(node('p', 'search-empty', 'No results found. Try a different term.'));
    }
    const count = resultLinks.length;
    status.textContent = query ? count + (count === 1 ? ' result' : ' results') : '';
    results.scrollTop = 0;
  }

  function open(invoker) {
    if (dialog.open) {
      input.focus();
      return;
    }
    navigating = false;
    returnFocus = drawer.open ? visibleTrigger() : invoker;
    if (drawer.open) drawer.close();
    input.value = '';
    display();
    dialog.showModal();
    fitViewport();
    input.focus();
  }

  for (const trigger of triggers) trigger.addEventListener('click', () => open(trigger));
  input.addEventListener('input', display);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!navigating && !document.querySelector('dialog[open]')) {
      const target = returnFocus !== document.body && returnFocus?.getClientRects().length ? returnFocus : visibleTrigger();
      target?.focus({ preventScroll: true });
    }
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
      return;
    }
    const index = resultLinks.indexOf(document.activeElement);
    if (event.key === 'Enter' && document.activeElement === input && resultLinks.length) {
      event.preventDefault();
      resultLinks[0].click();
    }
    if (!['ArrowDown', 'ArrowUp'].includes(event.key) || !resultLinks.length) return;
    if (index === -1 && document.activeElement !== input) return;
    event.preventDefault();
    const next = index + (event.key === 'ArrowDown' ? 1 : -1);
    if (index === -1 && event.key === 'ArrowUp') resultLinks.at(-1).focus();
    else if (next < 0 || next >= resultLinks.length) input.focus();
    else resultLinks[next].focus();
  });

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!document.querySelector('.preview-dialog[open]')) open(document.activeElement);
    }
  });
}
