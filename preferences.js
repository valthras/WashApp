import {
  $,
  state,
  t,
  esc,
  link,
  btn,
  header,
  save,
  number,
  num,
  select,
  kinds,
  waterSelect,
  toast,
  download,
  localDate,
} from './common.js';
import { dateKey, afterMonths, products, doseRows } from './logic.js';
import { validate, jobs } from './storage.js';
import { clearPlans } from './wash.js';

const labels = () => ({
  drum: [
    t('Maintenance wash', 'Údržbové praní'),
    t(
      'Empty drum, Bavlna 90 °C. Follow the appliance manual.',
      'Prázdný buben, Bavlna 90 °C. Postupujte podle návodu.',
    ),
  ],
  drawer: [
    t('Detergent drawer', 'Zásuvka'),
    t('Wash the drawer and clean the recess.', 'Umyjte zásuvku a vytřete prostor za ní.'),
  ],
  seal: [
    t('Door seal', 'Těsnění'),
    t('Check the folds for debris and wipe dry.', 'Zkontrolujte záhyby a otřete dosucha.'),
  ],
  pump: [
    t('Drain filter', 'Filtr čerpadla'),
    t(
      'Let the water cool fully before opening. Use a tray and towel.',
      'Počkejte, až voda vychladne. Připravte nádobu a ručník.',
    ),
  ],
  inlet: [
    t('Inlet filter', 'Přívodní filtr'),
    t('Close the water tap before checking the filter.', 'Před kontrolou filtru zavřete kohoutek.'),
  ],
  scale: [
    t('Check for limescale', 'Vodní kámen'),
    t(
      'Check water hardness and follow the descaler label if needed.',
      'Ověřte tvrdost vody. Podle potřeby použijte odvápňovač dle návodu.',
    ),
  ],
});
export function care() {
  const today = dateKey(new Date());
  return `${header(t('Machine care', 'Péče o pračku'), t('Suggested intervals from your guide. Unplug the washer before cleaning components.', 'Doporučené intervaly z příručky. Před čištěním dílů odpojte pračku.'))}
   ${link('maintenance', t('Care instructions & common problems', 'Pokyny k údržbě a časté problémy'), 'guide')}
   <div class="grid2">${Object.entries(labels())
     .sort(([a], [b]) => due(a).localeCompare(due(b)))
     .map(([job, [label, hint]]) => {
       const d = state.care[job],
         next = due(job),
         late = d && next <= today;
       return `<form class="tile stack job" data-job="${job}"><h2>${label}</h2><p>${hint}</p>
      <div class="${late ? 'watch' : 'callout'}">${d ? (late ? t('Due', 'Termín') : t('Next', 'Příště')) + ' · ' + localDate(next + 'T12:00') : t('No date recorded', 'Zatím bez záznamu')} · ${jobs[job]} ${t('mo', 'měs.')}</div>
      <label>${t('Last done', 'Naposledy')}<input type="date" name="date" max="${today}" value="${d || ''}"></label>
      <div class="actions">${btn('doneToday', t('Done today', 'Dnes hotovo'), 'check', 'primary')}<button class="btn text">${t('Save date', 'Uložit datum')}</button></div></form>`;
     })
     .join('')}</div>`;
}
export function dueCount() {
  const today = dateKey(new Date());
  return Object.keys(jobs).filter((key) => due(key) <= today).length;
}
const due = (k) => (state.care[k] ? afterMonths(state.care[k], jobs[k]) : '9999-12-31');
export function logCare(f, today) {
  const key = f.dataset.job,
    value = today ? dateKey(new Date()) : f.date.value;
  if (value) state.care[key] = value;
  else delete state.care[key];
  save(t('Maintenance updated', 'Údržba uložena'));
}

function bottle(kind) {
  const p = state.shelf[kind];
  const row = (key) =>
    `<div class="triple">${[0, 1, 2].map((i) => number(key + i, ['1–2 kg', '3 kg', '4–6 kg'][i], p[key][i], 'ml', 1000, 0.1)).join('')}</div>`;
  const conditions = (water) => {
    const normal = water === 'medium' ? 'normal' : water,
      heavy = water === 'medium' ? 'extra' : water + 'Extra';
    const label = {
      soft: t('Soft water', 'Měkká voda'),
      medium: t('Medium water', 'Středně tvrdá voda'),
      hard: t('Hard water', 'Tvrdá voda'),
    }[water];
    return `<fieldset class="stack"><legend>${label}</legend>
     <b>${t('Normal soil (ml)', 'Běžné znečištění (ml)')}</b>${row(normal)}
     <b>${t('Heavy soil (ml)', 'Silné znečištění (ml)')}</b>${row(heavy)}
   </fieldset>`;
  };
  return `<details><summary>${kinds()[kind]} · ${esc(p.name || t('Add', 'Přidat'))}</summary>
 <form class="stack product" data-kind="${kind}">
   <div class="pair"><label>${t('Name', 'Název')}<input maxlength="60" name="brand" value="${esc(p.name)}"></label>${number('price', t('Kč per litre', 'Kč za litr'), p.price)}</div>
   ${conditions(state.water)}
   <details><summary>${t('Other water hardness levels', 'Ostatní stupně tvrdosti vody')}</summary>
   ${['soft', 'medium', 'hard']
     .filter((w) => w !== state.water)
     .map(conditions)
     .join('')}</details>
   <button class="btn soft">${t('Save product', 'Uložit prostředek')}</button>
 </form></details>`;
}
export function settings() {
  return `${header(t('Settings', 'Nastavení'))}
  <section class="tile stack">
    <div class="pair">${select(
      'lang',
      t('Language', 'Jazyk'),
      [
        ['en', 'English'],
        ['cs', 'Čeština'],
      ],
      state.lang,
    )}
    ${select(
      'theme',
      t('Appearance', 'Vzhled'),
      [
        ['auto', t('System', 'Systém')],
        ['light', t('Light', 'Světlý')],
        ['dark', t('Dark', 'Tmavý')],
      ],
      state.theme,
    )}</div>
    ${waterSelect()}
    <p>${t('Your water supplier can tell you the hardness. Medium is 1.5–2.5 mmol/l.', 'Tvrdost zjistíte u dodavatele vody. Střední tvrdost je 1,5–2,5 mmol/l.')}</p>
  </section>
  <section class="tile" id="shelf"><h2>${t('My detergents', 'Moje prací gely')}</h2>
    <p>${t('Copy the doses from each bottle. Leave unknown amounts blank. Changing a product name clears the previous doses and price. A colour gel takes priority for colours, darks and sportswear.', 'Opište dávky z obalu. Neznámé hodnoty nechte prázdné. Změna názvu smaže staré dávky a cenu. Na barevné, tmavé a sportovní prádlo se přednostně použije gel na barvy.')}</p>
    ${products.map(bottle).join('')}
  </section>
  <form class="tile stack" id="tariffs"><h2>${t('Utility rates', 'Tarify')}</h2>
    <div class="pair">${number('power', t('Power · Kč/kWh', 'Elektřina · Kč/kWh'), state.rates.power)}
    ${number('water', t('Water · Kč/m³', 'Voda · Kč/m³'), state.rates.water)}</div>
    <button class="btn soft">${t('Save rates', 'Uložit ceny')}</button>
  </form>
  <section class="tile stack"><h2>${t('Local backup', 'Lokální záloha')}</h2>
    <p>${t('Your settings, favourites, presets, maintenance, timers and last 100 completed washes stay in this browser. Save a copy before switching devices.', 'Nastavení, oblíbené, předvolby, údržba, časovače a posledních 100 praní zůstávají v prohlížeči. Před změnou zařízení si uložte kopii.')}</p>
    <div class="actions">${btn('export', t('Export backup', 'Uložit zálohu'), 'download')}${btn('import', t('Restore', 'Obnovit'), '', 'text')}</div>
    <input id="restore" type="file" accept=".json,application/json" hidden>
  </section>
  <section class="tile stack" id="offline"><h2>WashApp 2.2</h2><p>Electrolux EWS1266CI · 6 kg · 1200 rpm</p>
    <div id="offlineInfo"></div>${btn('checkUpdate', t('Check for updates', 'Ověřit aktualizace'), 'cloud')}
    <div id="install"></div>
  </section>`;
}
export function saveProduct(f) {
  const row = (key) => [0, 1, 2].map((i) => num(f, key + i));
  const name = f.brand.value.trim();
  const p = { name, price: num(f, 'price'), ...Object.fromEntries(doseRows.map((key) => [key, row(key)])) };
  if (!name && [p.price, ...doseRows.flatMap((key) => p[key])].some((x) => x != null)) {
    toast(t('Enter a product name.', 'Zadejte název prostředku.'));
    return false;
  }
  state.shelf[f.dataset.kind] = p;
  clearPlans();
  save(t('Product saved', 'Prostředek uložen'));
  return true;
}
export function saveRates(f) {
  state.rates = { power: num(f, 'power'), water: num(f, 'water') };
  save(t('Rates saved', 'Ceny uloženy'));
}
export function backup() {
  download('WashApp-' + dateKey(new Date()) + '.json', JSON.stringify(state, null, 2), 'application/json');
}
export async function restore(file) {
  if (!file) return;
  try {
    if (file.size > 500000) throw Error();
    const data = validate(JSON.parse(await file.text()));
    if (
      !confirm(
        t(
          'Replace the saved data on this device with this backup?',
          'Nahradit uložená data na zařízení touto zálohou?',
        ),
      )
    )
      return;
    Object.assign(state, data, { storageError: false });
    if (save()) location.reload();
  } catch {
    toast(t('Invalid WashApp backup. Nothing changed.', 'Neplatná záloha. Data se nezměnila.'));
  }
}
