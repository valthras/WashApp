import {
  $,
  state,
  t,
  title,
  esc,
  link,
  btn,
  back,
  duration,
  save,
  number,
  num,
  select,
  kinds,
  waterSelect,
  money,
} from './common.js';
import { DIAL } from './library.js';
import { load, capacity, productFor, usageFor, programKey, estimate, dose } from './logic.js';
import { garment } from './art.js';
import { favorite, summary, weightSelect } from './home.js';
import { lightSockTip } from './prep.js';
import { gymTitle, airKit } from './gym.js';
import { whySettings } from './reasons.js';
import { machine } from './machine.js';
import { washCs, warningsCs, optionalCs } from './cs.js';

const choices = new Map();
export function setPlan({ id, kg, dirty, parts, sockCondition, gymCondition, gymTarget }) {
  choices.set(id, { kg, dirty, parts, sockCondition, gymCondition, gymTarget, kind: productFor(id, state) });
}
export function washProfile(id) {
  const L = load(id);
  return choices.get(id)?.gymCondition ? { ...L, tm: null } : L;
}
export function clearPlans() {
  choices.clear();
}
const checked = new Set();
export function resetChecks(id) {
  for (const key of checked) if (key.startsWith(id + '-')) checked.delete(key);
}
export function tick(el) {
  if (el.checked) checked.add(el.value);
  else checked.delete(el.value);
}
function checklist(id, steps) {
  return steps
    .map(
      (step, i) =>
        `<label class="step"><input type="checkbox" class="task" value="${id}-${i}" ${checked.has(id + '-' + i) ? 'checked' : ''}><span>${step}</span></label>`,
    )
    .join('');
}
function presses(L) {
  const steps = [
    t('Press <b>Zap/Vyp</b> under the dial.', 'Stiskněte <b>Zap/Vyp</b> pod voličem.'),
    t('Turn the dial to', 'Otočte volič na') + ' <b>' + DIAL[L.p] + '</b>.',
    '<b>Teplota</b> · ' +
      L.t +
      ' °C' +
      (L.id === 'sockWash' ? t(' or lower as required by the care labels.', ' nebo méně podle štítků.') : ''),
    '<b>Odstředění</b> · ' + L.spin + ' ' + t('rpm', 'ot/min'),
  ];
  if (L.iron) steps.push(t('Press', 'Stiskněte') + ' <b>Snadné žehlení</b>.');
  if (L.tm)
    steps.push(
      t(
        L.tmStep,
        L.tm === 'minus'
          ? 'Pouze pro lehce nošené prádlo zvolte Time Manager −.'
          : 'Pro úsporu energie můžete použít Time Manager +.',
      ),
    );
  steps.push(t('Press <b>Start/Pauza</b> on the machine.', 'Na pračce stiskněte <b>Start/Pauza</b>.'));
  return steps.map((s, i) => `<span class="bd">${i + 1}</span> ${s}`);
}
function extras(L) {
  const optional = L.put.filter(([key]) => ['vanish', 'denkmit'].includes(key));
  if (!optional.length) return '';
  return `<details><summary>${t('Optional products from the guide', 'Volitelné přípravky z příručky')}</summary><p>${t('Check both labels and the drawer’s MAX line. Never mix Vanish with chlorine bleach.', 'Ověřte štítek oděvu, etiketu přípravku a rysku MAX. Vanish nikdy nemíchejte s chlorovým bělidlem.')}</p>
    ${optional.map(([kind, name, note, ml, small]) => `<p><b>${name} · ${ml} ${t(small || '', '')}</b> · ${t(note, optionalCs(kind, small === 'per stain', L.id))}</p>`).join('')}</details>`;
}
function costs(L) {
  const usage = usageFor(L, state);
  return `<details class="tile" id="costs"><summary>${t('Cost per wash', 'Cena praní')} <span id="costTotal"></span></summary>
    <p>${t('Full-load figures from the guide appear where available. Fill missing values from your meter or manual. Excludes additives.', 'Údaje pro plnou náplň z příručky doplňte podle měřiče či návodu. Cena nezahrnuje přísady.')}</p>
    <form class="stack" id="usage">
      <div class="pair">${number('power', t('Energy · kWh', 'Elektřina · kWh'), usage.power)}${number('water', t('Water · litres', 'Voda · litry'), usage.water)}</div>
      <div id="breakdown"></div>
      <div class="actions"><button class="btn soft">${t('Save readings', 'Uložit spotřebu')}</button>${link('settings/tariffs', t('Prices & tariffs', 'Ceny a tarify'), 'coin', 'text')}</div>
    </form>
  </details>`;
}
export function wash(id) {
  const L = washProfile(id),
    cs = washCs[id];
  const choice = choices.get(id) || {
    kg: id === 'sockWash' ? 1 : capacity(L),
    dirty: id === 'sockWash',
    kind: productFor(id, state),
  };
  const sensitive = ['wool', 'silk'].includes(id);
  const steps = [
    t('Check every care label and separate colours.', 'Zkontrolujte štítky a roztřiďte barvy.'),
    ...t(L.prep, [cs[1]]),
    ...(id === 'curtains' && state.lang === 'en'
      ? ['Leave the prewash compartment empty for the automatic water-only prewash.']
      : []),
  ];
  const sockTip = lightSockTip(choice.parts, choice.sockCondition);
  if (sockTip) steps.push(sockTip);
  if (choice.gymCondition)
    steps.push(
      t(
        'Use a full cycle. Leave Time Manager unchanged and skip softener. Check the actual dry weight for dosing.',
        'Použijte celý program. Neměňte Time Manager a vynechte aviváž. Dávku určete podle skutečné suché hmotnosti.',
      ),
    );
  const alt =
    L.alt != null
      ? `<p>${t('Alternative', 'Alternativa')} · ${DIAL[L.alt]} ${t(L.altNote, `(${capacity({ ...L, p: L.alt })} kg)`)}</p>`
      : '';
  return `<div class="spread">${back('wash', t('My washes', 'Moje praní'))}${btn('resetChecks', t('Reset checklist', 'Zrušit zaškrtnutí'), '', 'text')}</div>
  <div class="row lead-load">${garment(id)}<div><h1>${title(L)}</h1><p>${DIAL[L.p]} · max. ${capacity(L)} kg</p>${summary(L)}</div>${favorite(id)}</div>
  <p>${t(L.eg, cs[0])}</p>
  ${whySettings(L, choice)}
  ${['mixdark', 'sport'].includes(id) ? `<div class="callout gym-note"><b>${gymTitle()}</b><p>${airKit()}</p>${link('gym', t('Odour help & reminders', 'Zápach a připomínky'), 'arrow', 'text')}</div>` : ''}
  ${L.watch || sensitive ? `<div class="watch">${t(L.watch || 'Only use detergent labelled for silk. Check the care label before washing.', warningsCs[id])}</div>` : ''}
  <section class="tile"><h2>${t('Prepare the load', 'Příprava')}</h2><p>${t(L.load, 'Max. ' + capacity(L) + ' kg')}</p>
    ${checklist(id + '-prep', steps)}</section>
  <section class="tile stack"><h2>${t('Detergent', 'Prací prostředek')}</h2>
    <form id="doseForm" class="pair">
      <label>${t('Dry weight', 'Hmotnost')}<select name="kg">${weightSelect(L, choice.kg)}</select></label>
      ${select(
        'dirt',
        t('Soiling', 'Znečištění'),
        [
          ['0', t('Normal', 'Běžné')],
          ['1', t('Heavy', 'Silné')],
        ],
        +choice.dirty,
      )}
      ${waterSelect()}
      ${select(
        'kind',
        t('Liquid', 'Gel'),
        (sensitive ? [id] : ['regular', 'colour']).map((k) => [k, state.shelf[k].name || kinds()[k]]),
        choice.kind,
      )}
    </form>
    <div class="callout" id="doseResult" aria-live="polite"></div>
    ${link('settings/shelf', t('Edit products & label doses', 'Upravit gely a dávky'), 'drop', 'text')}
    ${id === 'jackets' ? `<p class="watch">${t('The dose above is for synthetic filling. Follow the care label and use a specialist detergent for down or membranes.', 'U peří a membrán se řiďte dávkováním speciálního prostředku.')}</p>` : ''}
    <p>${t('Softener', 'Aviváž')} · ${t(L.soft, cs[3])}</p>${choice.gymCondition ? '' : extras(L)}
    ${checklist(id + '-dose', [t('Add the measured detergent. Stay below MAX.', 'Přidejte odměřený prostředek pod rysku MAX.')])}
  </section>
  ${costs(L)}
  <section class="stack"><div class="spread"><h2>${t('Set the machine', 'Nastavení pračky')}</h2>${btn('zoom', t('Enlarge', 'Zvětšit'), 'zoom', 'text')}</div>
    ${machine(L)}${alt}
    <div class="tile">${checklist(id + '-press', presses(L))}</div>
  </section>
  <div class="tile stack">
    ${L.timeNote && state.lang === 'en' ? `<p>${L.timeNote}</p>` : ''}
    <p>${t('Use the remaining time on the display. Check again after 15 minutes.', 'Zadejte zbývající čas na displeji. Po 15 minutách jej znovu zkontrolujte.')}</p>
    <form class="start" id="startWash"><label>${t('Time left', 'Zbývá')} <input type="text" name="left" inputmode="decimal" maxlength="5" required placeholder="1.49" value="${L.duration ? Math.floor(L.duration / 60) + '.' + String(L.duration % 60).padStart(2, '0') : ''}"></label>
    <button class="btn primary">${t('Start timer', 'Spustit časovač')}</button></form>
  </div>
  <section class="tile"><h2>${t('After the wash', 'Po praní')}</h2><p>${t(L.dry, cs[2])}</p>
    ${state.lang === 'en' && (L.note || L.swap) ? `<details><summary>More tips</summary><p>${L.note || ''}</p><p>${L.swap || ''}</p></details>` : ''}
  </section>`;
}
export function previewDose(id) {
  const L = load(id),
    f = $('doseForm');
  const kg = +f.kg.value,
    dirty = f.dirt.value === '1',
    kind = f.kind.value;
  choices.set(id, { ...choices.get(id), kg, dirty, kind });
  if (state.water !== f.water.value) {
    state.water = f.water.value;
    save();
  }
  const ml = dose(L, kg, dirty, state, kind);
  const p = state.shelf[kind];
  const special = ['wool', 'silk'].includes(id);
  $('doseResult').innerHTML =
    `<b>${esc(p.name || kinds()[kind])} · ${ml ? ml + ' ml' : t('Check the bottle', 'Zkontrolujte obal')}</b>
    <p>${!ml ? t('Enter the dose shown on the label for these conditions in Settings.', 'Dávku z obalu pro tyto podmínky zadejte v nastavení.') : t('Main wash compartment, flap at B for suitable liquids.', 'Přihrádka pro hlavní praní, klapka B pro vhodné gely.')}</p>
    ${special ? t('Only use a specialist product suitable for this fabric.', 'Pouze prostředek určený pro tuto látku.') : ''}`;
  const u = $('usage');
  const cost = estimate({ power: num(u, 'power'), water: num(u, 'water') }, state.rates, ml, p.price);
  $('costTotal').textContent = money(cost.total);
  $('breakdown').innerHTML =
    [
      ['power', t('Electricity', 'Elektřina')],
      ['water', t('Water', 'Voda')],
      ['detergent', t('Liquid', 'Gel')],
      ['total', t('Total', 'Celkem')],
    ]
      .map(([k, label]) => `<div class="spread">${label}<b>${money(cost[k])}</b></div>`)
      .join('') +
    (cost.total === null
      ? `<p>${t('Enter rates and a price per litre in Settings to calculate the total.', 'Pro výpočet ceny vyplňte tarify a cenu za litr v nastavení.')}</p>`
      : '');
  return u.checkValidity() ? cost.total : null;
}
export function saveUsage(id, f) {
  state.usage[programKey(load(id))] = { power: num(f, 'power'), water: num(f, 'water') };
  save(
    t('Readings saved for this program and temperature.', 'Spotřeba uložena pro tento program a teplotu.'),
  );
}
