// Router and controls. Hash routes swap views into #view; the year switch,
// the indicator search and the sortable province table all work on the
// rendered page with no network request.

import { NAV } from './data.js';
import {
  overviewView, populationView, economyView, healthView, educationView,
  regionsView, sourcesView,
} from './views.js';

const ROUTES = {
  '/': overviewView,
  '/population': populationView,
  '/economy': economyView,
  '/health': healthView,
  '/education': educationView,
  '/regions': regionsView,
  '/sources': sourcesView,
};

const view = document.getElementById('view');
const navList = document.getElementById('nav-list');
const menuButton = document.getElementById('menu-button');
let year = 2024;

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function renderNav(route) {
  navList.innerHTML = NAV.map((n) => {
    const path = n.hash.replace(/^#/, '');
    const active = path === route;
    return `<li><a href="${n.hash}"${active ? ' aria-current="page"' : ''}>${n.label}</a></li>`;
  }).join('');
}

function bindYearSwitch() {
  view.querySelectorAll('.year-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      year = Number(btn.dataset.year);
      render();
    });
  });
}

function bindSearch() {
  const input = document.getElementById('indicator-search');
  const list = document.getElementById('indicator-list');
  const empty = document.getElementById('indicator-empty');
  if (!input || !list) return;
  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    list.querySelectorAll('.indicator').forEach((item) => {
      const match = !query || item.dataset.name.includes(query)
        || item.textContent.toLowerCase().includes(query);
      item.hidden = !match;
      if (match) visible += 1;
    });
    empty.hidden = visible !== 0;
  });
}

function bindSortableTable() {
  const table = document.getElementById('province-table');
  if (!table) return;
  const tbody = table.querySelector('tbody');
  const state = { key: 'population', direction: -1 };
  table.querySelectorAll('button[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      state.direction = state.key === key ? -state.direction : (key === 'province' ? 1 : -1);
      state.key = key;
      const rows = [...tbody.querySelectorAll('tr')];
      rows.sort((a, b) => {
        const aText = a.children[key === 'province' ? 0 : key === 'population' ? 1 : 2].textContent;
        const bText = b.children[key === 'province' ? 0 : key === 'population' ? 1 : 2].textContent;
        const aNum = parseFloat(aText);
        const bNum = parseFloat(bText);
        const cmp = Number.isNaN(aNum) || Number.isNaN(bNum)
          ? aText.localeCompare(bText)
          : aNum - bNum;
        return cmp * state.direction;
      });
      rows.forEach((row) => tbody.appendChild(row));
      table.querySelectorAll('button[data-sort]').forEach((other) => {
        other.removeAttribute('aria-sort');
      });
      btn.setAttribute('aria-sort', state.direction === 1 ? 'ascending' : 'descending');
    });
  });
}

function render() {
  const route = currentRoute();
  const renderView = ROUTES[route];
  view.innerHTML = renderView(route === '/' ? year : undefined);
  renderNav(route);
  document.title = `NusaData — ${NAV.find((n) => n.hash.replace(/^#/, '') === route)?.label ?? 'Overview'} | Portal Statistik Indonesia`;
  bindYearSwitch();
  bindSearch();
  bindSortableTable();
  window.scrollTo(0, 0);
}

menuButton.addEventListener('click', () => {
  const open = navList.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navList.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navList.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('hashchange', render);
render();
