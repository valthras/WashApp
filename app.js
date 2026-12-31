import { $, state, t, link, header, btn, back, save, toast, esc, title } from './common.js';
import { icon } from './art.js';
import { load, unique, build, needsSoak } from './logic.js';
import { gymGuide, gymTitle, exportWorkout } from './gym.js';
import { machine } from './machine.js';
import { fillGuide } from './guide.js';
import { learnCard, learning, learnTitle, simulatorTitle } from './learning.js';
import { simulator, updateSimulator } from './simulator.js';
import { csGuide } from './cs.js';
import {
  home,
  builder,
  find,
  filterHome,
  toggleHeart,
  refreshSuggestions,
  pickItem,
  pickPlan,
  changeCare,
  presetHome,
} from './home.js';
import { soakDirections } from './prep.js';
import { wash, washProfile, resetChecks, tick, previewDose, setPlan, saveUsage } from './wash.js';
import {
  timer,
  refreshTimer,
  previewTimer,
  startWash,
  submitTimer,
  stopTimer,
  reminder,
  startSoak,
  stopSoak,
} from './timer.js';
import { care, dueCount, logCare, settings, saveRates, saveProduct, backup, restore } from './preferences.js';
import * as pwa from './pwa.js';

const nav = () => ({
  wash: t('Home', 'Domů'),
  build: t('Builder', 'Sestavit'),
  running: t('Timer', 'Časovač'),
  guide: t('Guide', 'Rádce'),
  care: t('Care', 'Péče'),
});
const sections = () => ({
  learn: ['guide', learnTitle()],
  simulator: ['sliders', simulatorTitle()],
  gym: ['clothes', gymTitle()],
  sort: ['clothes', t('Sorting & care symbols', 'Třídění a symboly')],
  products: ['drop', t('Products & drawer', 'Prostředky a dávkovač')],
  stains: ['care', t('Stain removal', 'Skvrny')],
  programs: ['list', t('All 14 programs', 'Všech 14 programů')],
  trouble: ['alert', t('Display & troubleshooting', 'Displej a problémy')],
  maintenance: ['settings', t('Machine maintenance', 'Údržba pračky')],
});
function guide() {
  return `${header(t('Laundry guide', 'Rádce praním'), 'Electrolux EWS1266CI')}
    ${learnCard()}
    <div class="grid2">${Object.entries(sections())
      .filter(([key]) => !['learn', 'simulator'].includes(key))
      .map(
        ([key, [symbol, label]]) =>
          `<a href="#${key}" class="tile row guide-link">${icon(symbol)}${label}${icon('right')}</a>`,
      )
      .join('')}</div>
    ${link('settings/shelf', t('Manage my detergents', 'Moje prací prostředky'), 'drop')}
    ${link('settings/tariffs', t('Cost settings', 'Nastavení nákladů'), 'coin')}`;
}
function reference(page) {
  const showOriginal = state.lang === 'en' || path[2] === 'en';
  $('reference').hidden = !showOriginal;
  document.querySelectorAll('.panel').forEach((el) => {
    el.hidden = el.id !== 'p-' + (page === 'maintenance' ? 'care' : page);
  });
  return `${back(page === 'maintenance' ? 'care' : 'guide', page === 'maintenance' ? nav().care : nav().guide)}
    ${header(sections()[page][1])}
    ${page === 'products' ? link('settings/shelf', t('My products & doses', 'Mé prostředky a dávky'), 'drop') : ''}
    ${!showOriginal ? csGuide(page) + link(page + '//en', 'Podrobný průvodce v angličtině', 'guide') : ''}`;
}

const positions = new Map(),
  expanded = new Map();
let current = '',
  path = [],
  id;
history.scrollRestoration = 'manual';
function shell() {
  const [page] = path;
  const due = dueCount();
  const section =
    page === 'load'
      ? 'wash'
      : page === 'maintenance'
        ? 'care'
        : Object.hasOwn(sections(), page)
          ? 'guide'
          : page;
  const html = document.documentElement;
  html.lang = state.lang;
  html.dataset.theme = state.theme;
  document.title =
    (page === 'load'
      ? title(load(id))
      : sections()[page]?.[1] || nav()[section] || t('Settings', 'Nastavení')) + ' · WashApp';
  $('top').innerHTML = `<div class="navbar">
    <a class="brand" href="#wash"><img src="./icons/washer.svg" alt="" width="34" height="34">WashApp</a>
    <nav>${Object.entries(nav())
      .map(
        ([key, name]) =>
          `<a href="#${key}" ${section === key ? 'aria-current="page"' : ''}>${icon(key)}<span>${name}</span>${key === 'care' && due ? `<span class="due" aria-label="${t('Due', 'Termín')}">${due}</span>` : ''}</a>`,
      )
      .join('')}</nav>
    <div class="actions"><a href="#settings/offline" id="status"></a>
      <a class="gear" href="#settings" aria-label="${t('Settings', 'Nastavení')}">${icon('settings')}</a></div>
    </div>`;
  pwa.status();
}
function render(y = 0) {
  shell();
  const [page, spot] = path;
  const v = $('view');
  $('reference').hidden = true;
  const pages = { wash: home, build: builder, running: timer, guide, care, settings };
  v.className = page === 'wash' ? 'home' : 'stack narrow';
  if (page === 'load') v.innerHTML = wash(id);
  else if (page === 'learn') v.innerHTML = learning();
  else if (page === 'gym') v.innerHTML = gymGuide();
  else if (page === 'simulator') v.innerHTML = simulator(spot, path[2] === 'build', history.state?.trial);
  else if (Object.hasOwn(sections(), page)) v.innerHTML = reference(page);
  else v.innerHTML = pages[page]();
  if (page === 'build') refreshSuggestions();
  if (page === 'load') previewDose(id);
  if (page === 'settings') pwa.status();
  for (const [i, el] of [...v.querySelectorAll('details')].entries())
    el.open = expanded.get(current)?.includes(i) || false;
  $('activity').replaceChildren();
  refreshTimer();
  scrollTo(0, y);
  const el = spot && !['load', 'simulator'].includes(page) && ($('cs-' + spot) || $(spot));
  if (el instanceof HTMLElement && el.getClientRects().length) {
    if (el.matches('.lesson, .gym-calendar')) el.open = true;
    el.scrollIntoView({ block: 'start' });
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      el.animate([{ outline: '2px solid var(--blue)' }, { outline: '2px solid transparent' }], {
        duration: 1600,
      });
  }
}
function route() {
  if (current) {
    positions.set(current, scrollY);
    expanded.set(
      current,
      [...$('view').querySelectorAll('details')].flatMap((el, i) => (el.open ? [i] : [])),
    );
  }
  if ($('modal').open) $('modal').close();
  current = location.hash.slice(1) || 'wash';
  path = current.split('/');
  if (
    !Object.hasOwn(nav(), path[0]) &&
    !Object.hasOwn(sections(), path[0]) &&
    path[0] !== 'settings' &&
    !(path[0] === 'load' && load(path[1]))
  )
    path = ['wash'];
  id = path[0] === 'load' ? path[1] : null;
  if (id) {
    if (path[2] === 'preset') {
      const preset = state.presets[Number(path[3])];
      if (preset?.id === id) setPlan(preset);
    }
    state.recent = unique([id, ...state.recent]).slice(0, 8);
    save();
  }
  render(positions.get(current) || 0);
}
function go(where) {
  positions.delete(where);
  if (current === where) render();
  else location.hash = where;
}
function dialog(content) {
  $('modal').innerHTML =
    `<div class="stack"><div class="spread">${header(t('WashApp', 'WashApp'))}${btn('close', t('Close', 'Zavřít'), 'close', 'text')}</div>${content}</div>`;
  $('modal').showModal();
}
let pending;
function openWash(plan) {
  setPlan(plan);
  go('load/' + plan.id);
}
function prepareSoak(plan) {
  pending = plan;
  dialog(soakDirections(plan));
}
const actions = {
  rewashGym: () => prepareSoak({ ...build(['gymTee'], 'light', 'separate')[0], kg: 1, dirty: false }),
  useExample: () => updateSimulator(true),
  close: () => $('modal').close(),
  zoom: () => {
    const L = washProfile(id);
    dialog(
      `<p class="swipe">${t('Swipe across the panel to see all controls.', 'Posunutím do stran zobrazíte celý panel.')}</p><div tabindex="0" class="zoom">${machine(L)}</div>`,
    );
    const panel = $('modal').querySelector('.zoom');
    if (L.p < 7) panel.scrollLeft = panel.scrollWidth;
  },
  clear: () => pickItem(null),
  suggestions: () => $('suggestions').scrollIntoView(),
  soakPreset: (b) => prepareSoak(state.presets[+b.dataset.index]),
  startSoak: () => {
    $('modal').close();
    startSoak(pending);
    $('activity').replaceChildren();
    go('running');
  },
  skipSoak: () => {
    $('modal').close();
    openWash(pending);
  },
  finishSoak: () => {
    const plan = stopSoak(true);
    if (plan) openWash(plan);
  },
  cancelSoak: () => {
    if (stopSoak(false)) render();
  },
  preset: (b) => {
    pending = pickPlan(b.closest('form'));
    dialog(
      `<form id="preset" class="stack"><label>${t('Preset name', 'Název předvolby')}<input name="name" required maxlength="60" placeholder="${esc(title(load(pending.id)))}"></label><button class="btn primary">${t('Save preset', 'Uložit volbu')}</button></form>`,
    );
    $('preset').elements.namedItem('name').focus();
  },
  deletePreset: (b) => {
    if (confirm(t('Delete this preset?', 'Smazat předvolbu?'))) {
      state.presets.splice(+b.dataset.index, 1);
      save();
      render(scrollY);
    }
  },
  resetChecks: () => {
    resetChecks(id);
    document.querySelectorAll('.task').forEach((box) => (box.checked = false));
  },
  finish: () => {
    stopTimer(true);
    render();
  },
  cancelRun: () => {
    stopTimer(false);
    render();
  },
  calendar: () => reminder(state.run),
  soakCalendar: () => reminder(state.soak),
  doneToday: (b) => {
    logCare(b.closest('form'), true);
    render(scrollY);
  },
  export: backup,
  import: () => $('restore').click(),
  checkUpdate: pwa.update,
  install: pwa.install,
  apply: pwa.apply,
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('button,a');
  if (!b) return;
  const d = b.dataset;
  if (d.action) actions[d.action](b);
  if (d.fav) toggleHeart(d.fav);
  if (d.filter) filterHome(d.filter);
  if (d.item) pickItem(d.item);
  if (b.getAttribute('href') === '#' + current) {
    e.preventDefault();
    scrollTo(0, 0);
  }
});
document.addEventListener('input', (e) => {
  const el = e.target,
    f = el.form;
  if (el.id === 'find') find(el.value);
  if (f?.id === 'timerForm') previewTimer();
  if (f?.id === 'usage' || f?.id === 'doseForm') previewDose(id);
  if (f?.classList.contains('suggestion')) refreshSuggestions();
  if (el.name === 'brand' && !f.dataset.edit) {
    f.querySelectorAll('input[type=number]').forEach((n) => (n.value = ''));
    f.dataset.edit = 'yes';
  }
});
document.addEventListener('keydown', (e) => {
  if (e.target.id === 'find' && e.key === 'Enter') e.target.blur();
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (['sockCondition', 'gymCondition', 'gymTarget'].includes(el.name)) changeCare(el.name, el.value);
  if (el.form?.id === 'sim') updateSimulator();
  if (el.classList.contains('task')) tick(el);
  if (el.id === 'restore') {
    restore(el.files[0]);
    el.value = '';
  }
  if (path[0] === 'settings' && !el.form && ['lang', 'theme', 'water'].includes(el.name)) {
    state[el.name] = el.value;
    save();
    if (el.name === 'lang' || el.name === 'water') render(scrollY);
    else shell();
  }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.classList.contains('suggestion')) {
    const plan = pickPlan(f);
    if (needsSoak(plan)) prepareSoak(plan);
    else openWash(plan);
  }
  if (f.id === 'airReminder') exportWorkout(f);
  if (f.id === 'preset') {
    const name = f.elements.namedItem('name').value.trim();
    if (!name || state.presets.length >= 100) {
      alert(t('Enter a name. Save up to 100 presets.', 'Zadejte název. Lze uložit až 100 předvoleb.'));
      return;
    }
    state.presets.unshift({ ...pending, name });
    save();
    $('modal').close();
    presetHome();
    go('wash');
  }
  if (f.id === 'usage') saveUsage(id, f);
  if (f.id === 'startWash' && startWash(id, f.left.value, previewDose(id))) {
    resetChecks(id);
    go('running');
  }
  if (f.id === 'timerForm' && submitTimer()) render();
  if (f.id === 'tariffs') saveRates(f);
  if (f.classList.contains('product') && saveProduct(f)) {
    const label = f.closest('details').querySelector('summary');
    label.textContent =
      label.textContent.split(' · ')[0] + ' · ' + (f.brand.value.trim() || t('Add', 'Přidat'));
    delete f.dataset.edit;
  }
  if (f.classList.contains('job')) {
    logCare(f, false);
    render(scrollY);
  }
});

fillGuide();
route();
if (state.storageError || state.run) save();
addEventListener('hashchange', route);
document.addEventListener('visibilitychange', refreshTimer);
setInterval(refreshTimer, 1000);
pwa.setup();
