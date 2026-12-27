import { buildLayout, pageHeader, setupBackToTop } from './layout.js';
import { byId } from './navigation.js';
import { setupTheme } from './theme.js';
import { renderCollection } from './collections.js';
import { libraries } from './library.js';
import { renderHome } from './home.js';
import { scrollToEntry } from './ui.js';
import { setupMotion } from './motion.js';

const page = byId[document.documentElement.dataset.page] || byId.overview;
const main = document.getElementById('main-content');
buildLayout(page);

if (page.id !== 'overview') main.append(pageHeader(page, { count: libraries[page.id]?.entries.length, unit: libraries[page.id]?.plural }));
if (libraries[page.id]) renderCollection(main, page);
else renderHome(main);
setupTheme();
setupBackToTop(main);
setupMotion(main);

function followAnchor() {
  const hash = location.hash.slice(1);
  if (hash && hash !== 'main-content') scrollToEntry(hash);
}

requestAnimationFrame(followAnchor);
window.addEventListener('hashchange', followAnchor);
