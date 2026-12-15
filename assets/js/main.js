import { buildLayout, pageHeader, setupBackToTop } from './layout.js';
import { byId } from './navigation.js';
import { setupTheme } from './theme.js';
import { setupSearch } from './search.js';
import { renderCollection } from './collections.js';
import { libraries } from './library.js';
import { renderPage } from './pages.js';
import { scrollToEntry } from './ui.js';

const page = byId[document.documentElement.dataset.page] || byId.overview;
const main = document.getElementById('main-content');
const { searchButtons, drawer } = buildLayout(page);

if (page.id !== 'overview') main.append(pageHeader(page));
if (libraries[page.id]) renderCollection(main, page);
else renderPage(main, page.id);
setupTheme();
setupSearch(searchButtons, drawer);
setupBackToTop(main);

function followAnchor() {
  const hash = location.hash.slice(1);
  if (hash && hash !== 'main-content') scrollToEntry(hash);
}

requestAnimationFrame(followAnchor);
window.addEventListener('hashchange', followAnchor);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('reveal');
      observer.unobserve(target);
    }
  }, { threshold: 0.08 });
  for (const section of main.querySelectorAll('.editorial-section, .timeline-item, .skill-section')) observer.observe(section);
}
