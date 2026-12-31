import { $, state, t, title, esc, link, btn, header, duration, save } from './common.js';
import { icon, garment } from './art.js';
import { LOADS, DIAL, STAINS } from './library.js';
import {
  search,
  load,
  items,
  cottonTees,
  otherItems,
  build,
  hasTeeSocks,
  gymItems,
  needsSoak,
  capacity,
  sizes,
  dose,
  productFor,
  unique,
} from './logic.js';
import { stainsCs } from './cs.js';
import { sockQuestion, gymQuestion, soakLabel, prepTip } from './prep.js';
import { gymTitle } from './gym.js';
import { whySettings } from './reasons.js';

const filters = () => ({
  all: t('All loads', 'Vše'),
  favorites: t('Favourites', 'Oblíbené'),
  recent: t('Recent', 'Poslední'),
  presets: t('Presets', 'Vlastní'),
});
const itemName = (i) => t(i[2], i[3]);
const selection = new Set();
let sockCondition = 'light';
let gymCondition = 'light';
let gymTarget = 'all';
const groupsForBasket = () => build([...selection], sockCondition, gymCondition, gymTarget);
const planKey = (group) => (group.gymCondition === 'separate' ? 'gymWash' : group.id);
const options = new Map();
// Keep weight and soil choices when a different tee changes the program settings.
const basketKey = (id) => ({ blackTee: 'mixdark', whiteTee: 'pima' })[id] || id;
let query = '',
  filter = 'all';
export function favorite(id) {
  const fav = state.favorites.includes(id);
  return `<button class="favorite" data-fav="${id}" aria-pressed="${fav}" aria-label="${t('Favourite', 'Oblíbené')} · ${esc(title(load(id)))}">${icon('heart')}</button>`;
}
export function summary(L) {
  const limit = L.id === 'sockWash' ? t('Up to ', 'Max. ') : '';
  return `<div class="specs"><span>${icon('temp')}${limit}${L.t}°C</span><span>${icon('spin')}${L.spin} ${t('rpm', 'ot.')}</span>${L.duration ? `<span>${icon('time')}${duration(L.duration)}</span>` : ''}</div>`;
}
function card(L) {
  return `<article class="load-card"><a href="#load/${L.id}">${garment(L.id)}<div><h3>${title(L)}</h3><span class="program">${DIAL[L.p]}</span>${summary(L)}</div></a>${favorite(L.id)}</article>`;
}
function results() {
  const r = search(query);
  const hits = r.stains.map((id) =>
    link('stains/st-' + id, t(STAINS.find((s) => s[0] === id)[1], stainsCs[id][0]), 'drop'),
  );
  const helpNames = {
    gym: gymTitle(),
    learn: t('How washing works', 'Jak funguje praní'),
    simulator: t('Settings simulator', 'Simulátor nastavení'),
    programs: t('Programs', 'Programy'),
    cut: t('Stop early', 'Ukončení praní'),
    wrong: t('Troubleshooting', 'Řešení problémů'),
    products: t('Products', 'Prostředky'),
    running: t('Finish time', 'Čas dokončení'),
    care: t('Maintenance', 'Údržba'),
  };
  hits.push(
    ...r.help.map(({ page, spot }) =>
      link(page + (spot ? '/' + spot : ''), helpNames[spot || page], 'guide'),
    ),
  );
  const ids = (filter === 'all' ? unique([...state.favorites, ...r.ids]) : state[filter]).filter((id) =>
    r.ids.includes(id),
  );
  const presets = state.presets
    .map((p, i) =>
      filter === 'presets' &&
      (!query || p.name.toLowerCase().includes(query.toLowerCase()) || r.ids.includes(p.id))
        ? `<article class="tile"><h3>${esc(p.name)}</h3><p>${title(load(p.id))} · ${p.kg} kg · ${p.dirty ? t('Heavy soil', 'Silné znečištění') : t('Normal soil', 'Běžné znečištění')}</p>
    <p>${p.parts.map((id) => itemName(items.find((i) => i[0] === id))).join(', ')}</p>
    <div class="actions">${
      needsSoak(p)
        ? btn('soakPreset', soakLabel(p), 'drop', 'primary', `data-index="${i}"`)
        : link('load/' + p.id + '/preset/' + i, t('Use preset', 'Použít'), 'arrow', 'primary')
    }${btn('deletePreset', t('Delete', 'Smazat'), '', 'text', `data-index="${i}"`)}</div></article>`
        : '',
    )
    .join('');
  const list = filter === 'presets' ? presets : ids.map((id) => card(load(id))).join('');
  const empty = query
    ? t(
        'No matching washes. Try one word or check the care label.',
        'Nic nenalezeno. Zkuste jedno slovo nebo zkontrolujte štítek.',
      )
    : filter === 'favorites'
      ? t('Tap the heart on a wash to keep it here.', 'Klepněte na srdíčko u praní a uložte si ho sem.')
      : filter === 'presets'
        ? t('Save a combination of items in the wash builder.', 'Uložte si kombinaci prádla v návrhu praní.')
        : t('Washes you open will appear here.', 'Zde uvidíte nedávno otevřená praní.');
  return `${hits.length ? `<div class="actions matches">${hits.join('')}</div>` : ''}
    ${r.stains.some((k) => ['blood', 'sweat'].includes(k)) && r.ids.length ? `<p class="watch">${t('Rinse the stain in cold water before washing. Make sure it’s gone before using heat.', 'Nejdříve skvrnu propláchněte studenou vodou. Dokud nezmizí, nepoužívejte teplo.')}</p>` : ''}
    ${r.stains.length && r.ids.some((id) => ['wool', 'silk'].includes(id)) ? `<p class="watch">${t('For wool or silk, only use treatments labelled for that fabric.', 'Na vlnu a hedvábí používejte jen přípravky určené pro daný materiál.')}</p>` : ''}
    <div class="load-grid">${list}</div>
    ${!list && !hits.length ? `<div class="empty">${empty} ${filter === 'presets' ? link('build', t('Build a wash', 'Navrhnout praní'), 'plus', 'text') : ''}</div>` : ''}`;
}
function tabs() {
  return Object.entries(filters())
    .map(([id, name]) => `<button data-filter="${id}" aria-pressed="${filter === id}">${name}</button>`)
    .join('');
}
export function home() {
  return `<section class="hero">
    <img src="./icons/laundry.svg" alt="">
    <div class="hero-text"><div class="model">Electrolux EWS1266CI <span>·</span> 6 kg</div>
    <h1>${t('What are you <em>washing?</em>', 'Co dnes <em>pereme?</em>')}</h1></div>
    <div class="search">${icon('search')}<input id="find" aria-label="${t('Search laundry', 'Hledat prádlo')}" type="search" placeholder="${t('Search clothes, stains or codes…', 'Hledat prádlo, skvrny nebo chyby…')}" autocomplete="off" enterkeyhint="search" value="${esc(query)}"></div>
  </section>
  <div class="spread home-heading"><h2>${t('My washes', 'Moje praní')}</h2>${link('build', t('Build a wash', 'Nové praní'), 'plus', 'primary')}</div>
  <div class="filters" id="filters">${tabs()}</div>
  <div id="results" aria-live="polite">${results()}</div>`;
}
export function filterHome(next, text = query) {
  filter = next;
  query = text;
  $('filters').innerHTML = tabs();
  $('results').innerHTML = results();
}
export function find(text) {
  filterHome(filter === 'presets' ? 'presets' : 'all', text);
}
export function presetHome() {
  filter = 'presets';
  query = '';
}
export function toggleHeart(id) {
  state.favorites = state.favorites.includes(id)
    ? state.favorites.filter((x) => x !== id)
    : [id, ...state.favorites];
  save();
  if ($('results') && filter === 'favorites') filterHome(filter);
  else
    document
      .querySelector('[data-fav="' + id + '"]')
      .setAttribute('aria-pressed', String(state.favorites.includes(id)));
}

export const weightSelect = (L, kg) =>
  sizes(L)
    .map((v) => `<option value="${v}" ${v === kg ? 'selected' : ''}>${v} kg</option>`)
    .join('');
function teeButton(item) {
  const [key, group] = item;
  const selected = selection.has(key);
  const colour = group === 'mixdark' ? t('Black', 'Černá') : t('White', 'Bílá');
  const fabric = key === 'pima' || key === 'blackPima' ? 'Pima' : t('Regular', 'Běžná');
  return `<button data-item="${key}" aria-label="${itemName(item)}" aria-pressed="${selected}">
    ${garment(group === 'mixdark' ? 'blackTee' : 'whiteTee')}
    <span>${colour}<small>${fabric}</small></span>${icon(selected ? 'check' : 'plus')}
  </button>`;
}
function basketJump(groups) {
  const jump =
    groups.length > 1
      ? t('Separate washes', 'Samostatná praní') + ' · ' + groups.length
      : hasTeeSocks([...selection])
        ? t('Socks & wash', 'Ponožky a praní')
        : gymItems([...selection]).length
          ? t('Gym care & wash', 'Sport a praní')
          : t('View wash', 'Zobrazit praní');
  return groups.length
    ? btn('suggestions', jump, groups.length > 1 ? 'alert' : 'arrow', 'primary')
    : `<h2>${t('In your basket', 'V koši')}</h2>`;
}
export function builder() {
  const groups = groupsForBasket();
  const gear = gymItems([...selection]);
  return `${header(t('Build a wash', 'Návrh praní'), t('Pick what’s going in. Check colours and care labels before combining items.', 'Vyberte prádlo. Před praním zkontrolujte barvy a symboly na štítcích.'))}
  <section class="tile"><div class="spread basket-head" aria-live="polite"><div id="basketJump">${basketJump(groups)}</div>${btn('clear', t('Clear', 'Vymazat'), '', 'text')}</div>
    <h3 id="tee-heading">${t('Cotton T-shirts', 'Bavlněná trička')}</h3>
    <div class="choices tee-choices" role="group" aria-labelledby="tee-heading">${cottonTees.map(teeButton).join('')}</div>
    <p>${t('Same colour? Wash them together. Adding Pima sets the whole load to 30°C and 800 rpm.', 'Stejnou barvu perte společně. S bavlnou Pima se pro celou náplň nastaví 30 °C a 800 ot/min.')}</p>
    <h3 class="other-items">${t('Other items', 'Další prádlo')}</h3>
    <div class="choices">${otherItems.map((i) => `<button data-item="${i[0]}" aria-pressed="${selection.has(i[0])}">${icon(selection.has(i[0]) ? 'check' : 'plus')}${itemName(i)}</button>`).join('')}</div>
  </section>
  <div id="suggestions" class="stack">
    ${gear.length ? gymQuestion(gear, gymCondition, gymTarget) : ''}
    ${hasTeeSocks([...selection]) ? sockQuestion(sockCondition) : ''}
    <div id="plans" class="stack" aria-live="polite">${suggestions(groups)}</div>
  </div>`;
}
export function changeCare(name, value) {
  if (name === 'sockCondition') sockCondition = value;
  if (name === 'gymTarget') gymTarget = value;
  if (name === 'gymCondition') {
    gymCondition = value;
    gymTarget = value === 'separate' && selection.has('gymTee') ? 'gymTee' : 'all';
    if ($('gymScope')) {
      $('gymScope').hidden = value === 'light';
      $('gymScope').querySelector('select').value = gymTarget;
    }
  }
  const groups = groupsForBasket();
  $('basketJump').innerHTML = basketJump(groups);
  $('plans').innerHTML = suggestions(groups);
  refreshSuggestions();
}
function suggestions(list) {
  if (!list.length)
    return `<p class="empty">${t('Select an item for a suggested program.', 'Vyberte položku pro návrh programu.')}</p>`;
  const teesOnly = !otherItems.some(([key]) => selection.has(key));
  const rewash = list.find((group) => group.gymCondition === 'separate');
  const split = rewash
    ? `<div class="callout"><b>${t('Rewash only the affected gear', 'Vyperte znovu jen vybrané sportovní kusy')}</b><p>${t('The remaining groups are for unwashed items. Leave out anything already clean.', 'Ostatní skupiny jsou pro nevyprané prádlo. Čisté kusy vynechte.')}</p></div>`
    : teesOnly
      ? `<div class="callout"><b>${t('Two washes by colour', 'Dvě praní podle barvy')}</b><p>${t('Wash all black tees together and all white tees together.', 'Černá trička perte společně v jedné náplni, bílá ve druhé.')}</p></div>`
      : `<div class="watch"><b>${t('Split into separate loads', 'Rozdělte prádlo')}</b>${t('Different fabrics, colours or wash settings. Wash these groups separately.', 'Různé materiály, barvy nebo nastavení. Tyto skupiny perte odděleně.')}</div>`;
  return `${list.length > 1 ? split : ''}
   ${(rewash ? [rewash, ...list.filter((group) => group !== rewash)] : list)
     .map((group) => {
       const { id, parts } = group;
       const L = load(id),
         choice = options.get(basketKey(planKey(group))) ?? {
           kg: id === 'sockWash' || group.gymCondition === 'separate' ? 1 : capacity(L),
           dirty: id === 'sockWash',
         },
         tip = prepTip(group);
       const soak = needsSoak(group);
       return `<form class="tile stack suggestion" data-id="${id}" data-key="${planKey(group)}" ${soak ? 'data-soak' : ''}>
     <div class="row">${garment(id)}<div><h2>${group === rewash ? t('Gym gear rewash', 'Opakované praní po sportu') : title(L)}</h2><p>${parts.map((k) => itemName(items.find((i) => i[0] === k))).join(' · ')}</p></div></div>
     <b>${DIAL[L.p]} · ${t('Up to', 'Max.')} ${capacity(L)} kg</b>${summary(L)}
     ${whySettings(L, group, true)}
     ${tip ? `<p class="prep-tip">${icon(id === 'sockWash' ? 'alert' : 'care')}<span>${tip}</span></p>` : ''}
     <div class="pair"><label>${t('Dry weight', 'Hmotnost')}<select name="kg">${weightSelect(L, choice.kg)}</select></label>
     <label>${t('Soiling', 'Znečištění')}<select name="dirt"><option value="0">${t('Normal', 'Běžné')}</option><option value="1" ${choice.dirty ? 'selected' : ''}>${t('Heavy', 'Silné')}</option></select></label></div>
     <p class="callout dose-text"></p>
     <div class="actions"><button class="btn primary" type="submit">${soak ? soakLabel(group) : t('Open wash', 'Otevřít praní')} ${icon(soak ? 'drop' : 'arrow')}</button>${btn('preset', t('Save preset', 'Uložit volbu'), 'bookmark')}</div></form>`;
     })
     .join('')}`;
}
export function refreshSuggestions() {
  document.querySelectorAll('.suggestion').forEach((f) => {
    const L = load(f.dataset.id),
      kind = productFor(L.id, state);
    const kg = +f.kg.value,
      dirty = f.dirt.value === '1';
    options.set(basketKey(f.dataset.key), { kg, dirty });
    const ml = dose(L, kg, dirty, state);
    f.querySelector('.dose-text').textContent =
      (f.hasAttribute('data-soak') ? t('Main wash · ', 'Hlavní praní · ') : '') +
      (state.shelf[kind].name || title(L) + ' · ' + t('specialist liquid', 'speciální gel')) +
      ' · ' +
      (ml ? ml + ' ml' : t('Check the label dose', 'Ověřte dávku na obalu'));
  });
}
export function pickItem(id) {
  if (!id) {
    selection.clear();
    options.clear();
  } else if (selection.has(id)) selection.delete(id);
  else selection.add(id);
  if (!hasTeeSocks([...selection])) sockCondition = 'light';
  if (!gymItems([...selection]).length || (gymTarget !== 'all' && !selection.has(gymTarget))) {
    gymCondition = 'light';
    gymTarget = 'all';
  }
  const y = scrollY;
  $('view').innerHTML = builder();
  refreshSuggestions();
  scrollTo(0, y);
  if (id) document.querySelector('[data-item="' + id + '"]').focus({ preventScroll: true });
}
export function pickPlan(f) {
  return {
    ...groupsForBasket().find((p) => planKey(p) === f.dataset.key),
    kg: +f.kg.value,
    dirty: f.dirt.value === '1',
  };
}
