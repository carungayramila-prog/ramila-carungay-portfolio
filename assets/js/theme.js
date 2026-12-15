import { icon } from './ui.js';

export function setupTheme() {
  const root = document.documentElement;
  const toggles = [...document.querySelectorAll('[data-theme-toggle]')];

  function applyTheme(theme) {
    root.dataset.theme = theme;
    for (const toggle of toggles) {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      const label = 'Switch to ' + nextTheme + ' mode';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      toggle.querySelector('.icon').replaceWith(icon(theme === 'dark' ? 'sun' : 'moon'));
      const caption = toggle.querySelector('.theme-caption');
      if (caption) caption.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    }
  }

  applyTheme(root.dataset.theme);
  for (const toggle of toggles) {
    toggle.addEventListener('click', () => {
      const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      window.portfolioStorage.set('theme', nextTheme);
    });
  }
}
