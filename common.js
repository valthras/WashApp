import { read, write } from './storage.js';
import { icon } from './art.js';

export const $ = (id) => document.getElementById(id);
export const state = read();
export const t = (en, cs) => (state.lang === 'cs' ? cs : en);
export const esc = (s) => String(s ?? '').replace(/[<>"'&]/g, (c) => '&#' + c.charCodeAt(0) + ';');
export const names = {
  mixdark: 'Tmavá směs',
  pima: 'Bílá trička s Pimou',
  blackTee: 'Černá bavlněná trička',
  whiteTee: 'Bílá bavlněná trička',
  colours: 'Barevné prádlo',
  darks: 'Džíny a tmavé mikiny',
  whites: 'Bílé a světlé prádlo',
  sockWash: 'Samostatně světlé ponožky',
  sport: 'Sport a syntetika',
  shirts: 'Košile a halenky',
  towels: 'Ručníky a povlečení',
  kitchen: 'Utěrky a hadříky',
  delicates: 'Jemné prádlo',
  wool: 'Vlna a kašmír',
  lingerie: 'Prádlo a plavky',
  silk: 'Hedvábí',
  jackets: 'Zimní bundy',
  duvet: 'Přikrývky a polštáře',
  curtains: 'Záclony',
  quick: 'Rychlé praní',
};
export const title = (L) => (L ? t(L.name, names[L.id]) : t('Manual wash timer', 'Ruční časovač'));
export const duration = (n) =>
  !n
    ? ''
    : [n >= 60 ? Math.floor(n / 60) + ' h' : '', n % 60 ? (n % 60) + ' min' : ''].filter(Boolean).join(' ');
export const money = (n) =>
  n == null
    ? '—'
    : n.toLocaleString(t('en-GB', 'cs-CZ'), { maximumFractionDigits: 2, minimumFractionDigits: 2 }) + ' Kč';
export const localDate = (d) =>
  new Date(d).toLocaleDateString(t('en-GB', 'cs-CZ'), { day: 'numeric', month: 'short', year: 'numeric' });
export const btn = (action, text, symbol = '', style = 'soft', data = '') =>
  `<button type="button" class="btn ${style}" data-action="${action}" ${data}>${symbol ? icon(symbol) : ''}${text}</button>`;
export const link = (where, text, symbol = '', style = 'soft') =>
  `<a href="#${where}" class="btn ${style}">${symbol ? icon(symbol) : ''}${text}</a>`;
export const select = (name, label, opts, value) =>
  `<label>${label}<select name="${name}">${opts.map(([v, text]) => `<option value="${v}" ${String(v) === String(value) ? 'selected' : ''}>${esc(text)}</option>`).join('')}</select></label>`;
export const number = (name, label, n, unit = '', max = 1000000, min = 0) =>
  `<label>${label}<input name="${name}" inputmode="decimal" type="number" step="any" min="${min}" max="${max}" placeholder="${unit || '—'}" value="${n ?? ''}"></label>`;
export const num = (f, key) =>
  f.elements.namedItem(key).value === '' ? null : f.elements.namedItem(key).valueAsNumber;
export const header = (name, sub = '') =>
  `<div class="page-head"><h1>${name}</h1>${sub ? `<p>${sub}</p>` : ''}</div>`;
export const back = (page, text) => link(page, text, 'back', 'text');
export function toast(message) {
  $('toast').textContent = message;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => ($('toast').textContent = ''), 3500);
}
export function save(message) {
  if (state.storageError || !write(state)) {
    $('notices').textContent = t(
      'Could not save on this device. Export a backup from Settings.',
      'Data se nepodařilo uložit. Exportujte zálohu v nastavení.',
    );
    return false;
  }
  if (message) toast(message);
  return true;
}
export function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
export const waterSelect = () =>
  select(
    'water',
    t('Water hardness', 'Tvrdost vody'),
    [
      ['soft', t('Soft', 'Měkká')],
      ['medium', t('Medium', 'Střední')],
      ['hard', t('Hard', 'Tvrdá')],
    ],
    state.water,
  );
export const kinds = () => ({
  regular: t('Everyday liquid', 'Běžný gel'),
  colour: t('Colour liquid', 'Gel na barvy'),
  wool: t('Wool liquid', 'Gel na vlnu'),
  silk: t('Silk liquid', 'Gel na hedvábí'),
});
