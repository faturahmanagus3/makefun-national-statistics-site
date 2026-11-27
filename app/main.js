// Router and page wiring for NusaData. Hash routes keep every page reachable
// by a link while the whole site stays a folder of static files.

import { viewOverview, viewEconomy, viewPeople, viewProvinces, viewIndicators, viewSources } from './views.js';

const state = { provQ: '', indQ: '', sort: 'people', cat: 'All' };
const main = document.getElementById('app');
const navLinks = document.querySelectorAll('nav a[data-route]');

const ROUTES = {
  '/': viewOverview,
  '/economy': viewEconomy,
  '/people': viewPeople,
  '/provinces': () => viewProvinces(state),
  '/indicators': () => viewIndicators(state),
  '/sources': viewSources,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  main.innerHTML = ROUTES[route]();
  navLinks.forEach((a) => a.classList.toggle('active', a.dataset.route === route));
  window.scrollTo(0, 0);
  wireControls(route);
}

// Re-render on control input without losing what the visitor typed: keep the
// query in state, restore focus and caret after the render.
function wireControls(route) {
  if (route === '/provinces') {
    const search = document.getElementById('prov-search');
    const sort = document.getElementById('prov-sort');
    search.addEventListener('input', () => { state.provQ = search.value; rerenderKeepingFocus('prov-search'); });
    sort.addEventListener('change', () => { state.sort = sort.value; render(); });
  }
  if (route === '/indicators') {
    const search = document.getElementById('ind-search');
    const cat = document.getElementById('ind-cat');
    search.addEventListener('input', () => { state.indQ = search.value; rerenderKeepingFocus('ind-search'); });
    cat.addEventListener('change', () => { state.cat = cat.value; render(); });
  }
}

function rerenderKeepingFocus(id) {
  const el = document.getElementById(id);
  const pos = el ? el.selectionStart : null;
  render();
  const next = document.getElementById(id);
  if (next) {
    next.focus();
    if (pos !== null) next.setSelectionRange(pos, pos);
  }
}

window.addEventListener('hashchange', render);
render();
