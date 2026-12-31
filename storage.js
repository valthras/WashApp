import {
  defaults,
  unique,
  items,
  load,
  sizes,
  minutes,
  dateKey,
  doseRows,
  products,
  build,
  needsSoak,
  createSoak,
  programKey,
} from './logic.js';
import { LOADS } from './library.js';

const key = 'washapp-v2';
export const jobs = { drum: 1, drawer: 1, seal: 1, pump: 3, inlet: 6, scale: 6 };
function check(ok) {
  if (!ok) throw Error('Invalid WashApp data');
}
const numeric = (n, max = 1000000) => n === null || (Number.isFinite(n) && n >= 0 && n <= max);
const present = (s) => typeof s === 'string' && s.trim() && s.length <= 60;
const timestamp = (n) => Number.isSafeInteger(n) && n > 0 && n < 4102444800000;
const ratePair = (v) => {
  check(numeric(v.power) && numeric(v.water));
  return { power: v.power, water: v.water };
};
export function validate(data) {
  check(
    data.version === 2 && ['light', 'dark', 'auto'].includes(data.theme) && ['en', 'cs'].includes(data.lang),
  );
  check(['soft', 'medium', 'hard'].includes(data.water));
  const out = defaults();
  for (const k of ['lang', 'theme', 'water']) out[k] = data[k];
  for (const k of ['favorites', 'recent']) {
    check(data[k].every((id) => load(id)));
    out[k] = unique(data[k]);
  }
  out.rates = ratePair(data.rates);
  for (const L of LOADS) {
    const id = programKey(L);
    if (data.usage[id]) out.usage[id] = ratePair(data.usage[id]);
  }
  for (const kind of products) {
    const p = data.shelf[kind];
    check((p.name === '' || present(p.name)) && numeric(p.price));
    const validRow = (row) =>
      Array.isArray(row) && row.length === 3 && row.every((n) => numeric(n, 1000) && n !== 0);
    check(doseRows.every((key) => validRow(p[key])));
    out.shelf[kind] = {
      name: p.name,
      price: p.price,
      ...Object.fromEntries(doseRows.map((key) => [key, p[key]])),
    };
  }
  for (const job of Object.keys(jobs)) {
    const date = data.care[job];
    if (date == null) continue;
    check(
      typeof date === 'string' &&
        /^\d{4}-\d\d-\d\d$/.test(date) &&
        dateKey(new Date(date + 'T12:00')) === date,
    );
    out.care[job] = date;
  }
  const cleanPlan = ({ id, kg, dirty, parts, sockCondition, gymCondition, gymTarget }) => {
    check(Array.isArray(parts) && parts.every((p) => items.some((i) => i[0] === p)));
    // Older backups filed a solo black T-shirt under Mixed darks.
    if (id === 'mixdark' && parts.length === 1 && parts[0] === 'tee') id = 'blackTee';
    check(load(id) && sizes(load(id)).includes(kg) && typeof dirty === 'boolean');
    const groups = build(parts, sockCondition, gymCondition, gymTarget);
    check(
      groups.length === 1 &&
        groups[0].id === id &&
        groups[0].sockCondition === sockCondition &&
        groups[0].gymCondition === gymCondition &&
        groups[0].gymTarget === gymTarget,
    );
    return { ...groups[0], kg, dirty };
  };
  check(data.presets.length <= 100);
  out.presets = data.presets.map((preset) => {
    check(present(preset.name));
    return { name: preset.name, ...cleanPlan(preset) };
  });
  // Backups from earlier versions have no soak field.
  if (data.soak != null) {
    const { plan, start, end } = data.soak;
    check(timestamp(start) && timestamp(end) && needsSoak(plan));
    out.soak = createSoak(cleanPlan(plan), start);
    check(out.soak.end === end);
  }
  const cleanRun = ({ id, start, end, leave, cost }) => {
    check((id === null || load(id)) && timestamp(start) && timestamp(end) && end > start);
    check((leave === null || timestamp(leave)) && numeric(cost, 1e13));
    return { id, start, end, leave, cost };
  };
  out.run = data.run === null ? null : cleanRun(data.run);
  out.history = data.history.slice(0, 100).map(cleanRun);
  return out;
}

export function read() {
  const state = defaults();
  try {
    const raw = localStorage.getItem(key);
    if (raw) return validate(JSON.parse(raw));
    const old = JSON.parse(localStorage.getItem('laundry-run'));
    const n = minutes(old?.left);
    if (n && timestamp(old.stamp)) {
      const end = Math.floor(old.stamp / 60000 + n) * 60000;
      const leave = new Date(dateKey(new Date(old.stamp)) + 'T' + old.leave).getTime();
      if (end > Date.now() && end > old.stamp)
        state.run = { id: null, start: old.stamp, end, leave: leave > old.stamp ? leave : null, cost: null };
    }
  } catch {
    state.storageError = true;
  }
  return state;
}
export function write(state) {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
