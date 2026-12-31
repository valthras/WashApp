import { LOADS, DIAL, EN, STAINS, HELP, PROGS, ENERGY } from './library.js';

export const load = (id) => LOADS.find((L) => L.id === id);
export const capacity = (L) => Number(PROGS[L.p][1]);
export const sizes = (L) => Array.from({ length: capacity(L) }, (_, i) => i + 1);
export const unique = (a) => [...new Set(a)];
export const dateKey = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
export function afterMonths(key, months) {
  const d = new Date(key + 'T12:00');
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + months + 1, 0);
  d.setDate(Math.min(day, d.getDate()));
  return dateKey(d);
}

const tokens = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\bt[- ]shirt/g, 'tshirt')
    .replace(/\be\s+(\d\d)/g, 'e$1')
    .match(/[a-z0-9]+/g) || [];
const words = LOADS.map((L) =>
  tokens(
    [L.kw, L.name, L.eg, ...(['mixdark', 'blackTee'].includes(L.id) ? [] : [DIAL[L.p], EN[L.p]])].join(' '),
  ),
);
const stop = new Set(
  tokens('a an the with my for on from in of some and na s se z ze od u v ve do stains stain skvrna skvrny'),
);
const delicate = [
  ['wool', /^(wool|cashmere|merino|alpaca|vln|kasmir|angora|mohair)/],
  ['silk', /^(silk|hedvab)/],
];

export function search(query) {
  const all = tokens(query.replace(/\btea[- ]towels?\b/gi, 'kitchen cloths'));
  if (!all.length) return { ids: LOADS.map((L) => L.id), stains: [], help: [] };
  const terms = unique(all.filter((w) => !stop.has(w)));
  const found = new Set();
  const stains = STAINS.filter(([, name, kw]) => {
    const vocab = tokens(name + ' ' + kw).filter((w) => !stop.has(w) && w !== 'red');
    const hits = terms.filter((w) => w.length >= 3 && vocab.some((v) => v.startsWith(w)));
    hits.forEach((w) => found.add(w));
    return hits.length || (!terms.length && all.some((w) => /^stains?$|^skvrn/.test(w)));
  }).map((s) => s[0]);
  if (stains.includes('wine') && terms.includes('wine')) found.add('red');
  const remaining = terms.filter((w) => !found.has(w));
  const help = HELP.filter((h) => {
    const vocab = tokens(h[2] + ' ' + h[3]);
    return remaining.some((w) => w.length >= 3 && vocab.includes(w));
  }).map((h) => ({ spot: h[0], page: h[1] === 'running' ? (h[0] ? 'trouble' : 'running') : h[1] }));
  if (remaining.some((w) => /^(rinse|spin|drain|machani|odstredovani|vypousteni)$/.test(w)))
    help.push({ page: 'programs', spot: '' });
  const protectedIds = delicate.filter(([, regex]) => remaining.some((w) => regex.test(w))).map(([id]) => id);
  if (protectedIds.length) return { ids: protectedIds, stains, help };
  const dark = remaining.some((w) => /^(dark|black|navy|cern|tmav)/.test(w));
  const white = remaining.some((w) => /^(white|bil[aeiy])/.test(w));
  if (remaining.some((w) => /^(su)?pima$/.test(w))) {
    const ids = dark && !white ? ['mixdark'] : white && !dark ? ['pima'] : ['mixdark', 'pima'];
    return { ids, stains, help };
  }
  if (remaining.some((w) => /^(gym|sport|workout|trening|fitness)/.test(w))) {
    return {
      ids: dark ? ['mixdark', 'sport'] : ['sport'],
      stains,
      help,
    };
  }
  if (remaining.some((w) => /^(tshirts?|tees?|trick[ao])$/.test(w)) && (white || dark)) {
    return { ids: [...(dark ? ['blackTee'] : []), ...(white ? ['whiteTee'] : [])], stains, help };
  }
  const bright = remaining.some((w) =>
    /^(red|blue|green|yellow|orange|bright|barevn|cerven|modr|zelen)/.test(w),
  );
  const scores = words.map((vocab, i) => {
    if ((dark || bright) && ['whites', 'pima', 'whiteTee', 'sockWash'].includes(LOADS[i].id)) return 0;
    return remaining.reduce((n, w) => {
      if (vocab.includes(w)) return n + 5;
      if (vocab.some((x) => x.startsWith(w))) return n + 3;
      if (w.length >= 5 && vocab.some((x) => x.startsWith(w.slice(0, -1)))) return n + 2;
      return n;
    }, 0);
  });
  const top = Math.max(...scores);
  const ids = LOADS.filter((L, i) => top > 0 && scores[i] === top).map((L) => L.id);
  return { ids, stains, help };
}

// The second field is the default wash group. White tees share the gentler group when Pima is present.
export const cottonTees = [
  ['tee', 'mixdark', 'Black cotton T-shirts', 'Černá bavlněná trička'],
  ['blackPima', 'mixdark', 'Black Pima T-shirts', 'Černá trička Pima'],
  ['whiteTee', 'pima', 'White cotton T-shirts', 'Bílá bavlněná trička'],
  ['pima', 'pima', 'White Pima T-shirts', 'Bílá trička Pima'],
];
export const otherItems = [
  ['gymTee', 'mixdark', 'Dark gym T-shirts', 'Tmavá sportovní trička'],
  ['gym', 'mixdark', 'Dark gym bottoms', 'Tmavé sportovní šortky a kalhoty'],
  ['socks', 'mixdark', 'Dark socks', 'Tmavé ponožky'],
  ['underwear', 'mixdark', 'Dark underwear', 'Tmavé spodní prádlo'],
  ['white', 'whites', 'Sturdy white cotton', 'Pevná bílá bavlna'],
  ['lights', 'whites', 'Light socks', 'Světlé ponožky'],
  ['jeans', 'darks', 'Dark jeans', 'Tmavé džíny'],
  ['hoodie', 'darks', 'Dark hoodies', 'Tmavé mikiny'],
  ['tees', 'colours', 'Colour T-shirts', 'Barevná trička'],
  ['pyjamas', 'colours', 'Colour pyjamas', 'Barevná pyžama'],
  ['shirts', 'shirts', 'Shirts', 'Košile'],
  ['sport', 'sport', 'Sportswear', 'Sportovní oblečení'],
  ['fleece', 'sport', 'Fleece', 'Flís'],
  ['towel', 'towels', 'Towels', 'Ručníky'],
  ['linen', 'towels', 'Bed linen', 'Povlečení'],
  ['kitchen', 'kitchen', 'Kitchen cloths', 'Utěrky'],
  ['viscose', 'delicates', 'Viscose', 'Viskóza'],
  ['wool', 'wool', 'Wool jumpers', 'Vlněné svetry'],
  ['merino', 'wool', 'Wool socks', 'Vlněné ponožky'],
  ['silk', 'silk', 'Silk', 'Hedvábí'],
  ['bras', 'lingerie', 'Bras & swimwear', 'Prádlo a plavky'],
  ['jacket', 'jackets', 'Synthetic jacket', 'Syntetická bunda'],
  ['duvet', 'duvet', 'Synthetic duvet', 'Syntetická přikrývka'],
  ['curtains', 'curtains', 'Net curtains', 'Záclony'],
];
export const items = [...cottonTees, ...otherItems];
export const hasTeeSocks = (ids) =>
  ids.includes('lights') && (ids.includes('pima') || ids.includes('whiteTee'));
export const isGymItem = (key) => ['gymTee', 'gym', 'sport'].includes(key);
export const needsSoak = (plan) =>
  plan.sockCondition === 'soak' || plan.gymCondition === 'soak' || plan.gymCondition === 'separate';
export const gymItems = (parts, target = 'all') =>
  parts.filter((item) => isGymItem(item) && (target === 'all' || target === item));

export function build(ids, sockCondition = 'light', gymCondition = 'light', gymTarget = 'all') {
  const groups = new Map();
  const affected = gymItems(ids, gymTarget);
  const sockGroup = sockCondition === 'separate' ? 'sockWash' : hasTeeSocks(ids) ? 'pima' : 'whites';
  for (const [item, defaultGroup] of items) {
    if (!ids.includes(item)) continue;
    let id = item === 'lights' ? sockGroup : defaultGroup;
    // Keep an odour rewash separate even if other items also use Syntetické.
    if (gymCondition === 'separate' && affected.includes(item)) id = 'gymWash';
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id).push(item);
  }
  return [...groups].map(([id, parts]) => {
    if (id === 'gymWash') return { id: 'sport', parts, gymCondition: 'separate' };
    if (gymCondition === 'soak' && parts.some((item) => affected.includes(item))) {
      const plan = { id, parts, gymCondition: 'soak' };
      if (gymTarget !== 'all' && gymItems(parts).length > 1) plan.gymTarget = gymTarget;
      return plan;
    }
    if (parts.length === 1 && parts[0] === 'tee') id = 'blackTee';
    if (id === 'pima' && !parts.includes('pima')) id = 'whiteTee';
    if (id === 'sockWash') return { id, parts, sockCondition: 'separate' };
    if (sockCondition === 'soak' && hasTeeSocks(parts)) return { id, parts, sockCondition: 'soak' };
    return { id, parts };
  });
}

export const products = ['regular', 'colour', 'wool', 'silk'];
export const doseRows = ['normal', 'extra', 'hard', 'hardExtra', 'soft', 'softExtra'];
export function defaults() {
  const profile = (name) => ({
    name,
    price: null,
    ...Object.fromEntries(doseRows.map((key) => [key, [null, null, null]])),
  });
  return {
    version: 2,
    lang: 'en',
    theme: 'auto',
    water: 'medium',
    shelf: {
      regular: { ...profile('Persil Sensitive'), normal: [15, 30, 45], soft: [15, 30, 45] },
      colour: profile(''),
      wool: profile(''),
      silk: profile(''),
    },
    rates: { power: null, water: null },
    usage: {},
    favorites: [],
    recent: [],
    presets: [],
    care: {},
    run: null,
    soak: null,
    history: [],
  };
}
export function productFor(id, state) {
  if (id === 'silk' || id === 'wool') return id;
  return state.shelf.colour.name && ['mixdark', 'blackTee', 'colours', 'darks', 'sport'].includes(id)
    ? 'colour'
    : 'regular';
}
export function dose(L, kg, dirty, state, kind = productFor(L.id, state)) {
  if (
    !sizes(L).includes(kg) ||
    (['wool', 'silk'].includes(L.id) ? L.id !== kind : !['regular', 'colour'].includes(kind))
  )
    return null;
  const bottle = state.shelf[kind];
  if (!bottle?.name) return null;
  const row = state.water === 'medium' ? (dirty ? 'extra' : 'normal') : state.water + (dirty ? 'Extra' : '');
  return bottle[row][kg <= 2 ? 0 : kg <= 3 ? 1 : 2];
}
export const programKey = (L) => L.p + '-' + L.t;
export function usageFor(L, state) {
  const row = ENERGY.find(([name, temp]) => name === DIAL[L.p] && parseInt(temp) === L.t);
  return state.usage[programKey(L)] || { power: row ? +row[2] : null, water: row ? +row[3] : null };
}
export function estimate(usage, rates, ml, price) {
  const charge = (x, y, k = 1) => (x == null || y == null ? null : (x * y) / k);
  const power = charge(usage.power, rates.power),
    water = charge(usage.water, rates.water, 1000),
    detergent = charge(ml, price, 1000);
  return {
    power,
    water,
    detergent,
    total: [power, water, detergent].includes(null) ? null : power + water + detergent,
  };
}
export function minutes(value) {
  const s = String(value).trim();
  const m = s.match(/^(\d{1,2})[.,: h](\d{2})$/) || s.match(/^(\d)(\d{2})$/);
  const n = m && +m[2] < 60 ? +m[1] * 60 + +m[2] : /^\d{1,2}$/.test(s) ? Number(s) : 0;
  return n > 0 && n <= 1440 ? n : null;
}
export function deadline(day, time, now) {
  if (!time) return null;
  if (!['today', 'tomorrow'].includes(day) || !/^\d\d:\d\d$/.test(time)) return NaN;
  const d = new Date(now);
  if (day === 'tomorrow') d.setDate(d.getDate() + 1);
  const [h, m] = time.split(':').map(Number);
  d.setHours(h, m, 0, 0);
  return d.getHours() === h && d.getMinutes() === m && +d > now ? +d : NaN;
}
export const soakDuration = 30 * 60 * 1000;
export function createSoak(plan, start) {
  return { plan, start, end: start + soakDuration };
}
export function timing(run, now) {
  return {
    left: Math.max(0, Math.ceil((run.end - now) / 1000)),
    progress: Math.max(0, Math.min(1, (now - run.start) / (run.end - run.start))),
    expired: run.leave != null && run.leave <= now,
    spare: run.leave == null ? null : Math.floor((run.leave - run.end) / 60000),
  };
}
export function calendar(run, now) {
  const stamp = (time) => new Date(time).toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WashApp//Wash timer//EN',
    'BEGIN:VEVENT',
    'UID:' + (run.plan ? 'soak-' : '') + run.start + '@washapp',
    'DTSTAMP:' + stamp(now),
    'DTSTART:' + stamp(run.end),
    'DTEND:' + stamp(run.end + 300000),
    run.plan
      ? run.plan.gymCondition
        ? 'SUMMARY:WashApp - Rinse gym gear / Vymáchat sportovní prádlo'
        : 'SUMMARY:WashApp - Rinse socks / Vymáchat ponožky'
      : 'SUMMARY:WashApp - Check laundry / Zkontrolovat prádlo',
    'BEGIN:VALARM',
    'TRIGGER:PT0S',
    'ACTION:DISPLAY',
    'DESCRIPTION:WashApp',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
