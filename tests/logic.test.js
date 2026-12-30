import test from 'node:test';
import assert from 'node:assert/strict';
import { LOADS, PROGS, STAINS, DIAL } from '../library.js';
import {
  search,
  load,
  build,
  createSoak,
  defaults,
  capacity,
  sizes,
  productFor,
  dose,
  usageFor,
  programKey,
  estimate,
  minutes,
  deadline,
  timing,
  calendar,
  afterMonths,
  dateKey,
} from '../logic.js';
import { validate, read, write } from '../storage.js';
import { names } from '../common.js';
import { washCs, stainsCs } from '../cs.js';
import { prepTip } from '../prep.js';

test('All wash profiles have Czech text and fit the program limits', () => {
  assert.equal(LOADS.length, 20);
  assert.equal(PROGS.length, 14);
  for (const L of LOADS) {
    assert.ok(names[L.id] && washCs[L.id]);
    assert.ok(capacity(L) > 0);
    assert.ok(L.spin <= +PROGS[L.p][2]);
    assert.ok(L.t <= parseInt(PROGS[L.p][0].split('–').at(-1)));
    assert.equal(sizes(L).at(-1), capacity(L));
  }
  for (const [id] of STAINS) assert.ok(stainsCs[id]);
});
test('Sensitive fabrics take priority over colour, activity and garment', () => {
  for (const q of ['black wool socks', 'vlněné ponožky', 'white merino gym shirt', 'cashmere sweater']) {
    assert.deepEqual(search(q).ids, ['wool'], q);
  }
  for (const q of ['white silk blouse', 'černé hedvábí', 'silk shirt'])
    assert.deepEqual(search(q).ids, ['silk']);
  assert.deepEqual(search('wool and silk').ids, ['wool', 'silk']);
});
test('Search can return both treatment and garment', () => {
  for (const [query, stain, wash] of [
    ['blood on sheets', 'blood', 'towels'],
    ['red wine on a white shirt', 'wine', 'shirts'],
    ['coffee on white shirt', 'wine', 'shirts'],
    ['grass on jeans', 'grass', 'darks'],
    ['krev na tričku', 'blood', 'colours'],
    ['coffee on silk', 'wine', 'silk'],
  ]) {
    const r = search(query);
    assert.ok(r.ids.includes(wash), query);
    assert.deepEqual(r.stains, [stain]);
  }
  assert.deepEqual(search('tea towels'), { ids: ['kitchen'], stains: [], help: [] });
  assert.equal(search('stains').stains.length, STAINS.length);
});
test('Czech accents, garment synonyms, codes and empty results', () => {
  assert.deepEqual(search('ručník'), search('rucnik'));
  assert.deepEqual(search('Ručník').ids, ['towels']);
  assert.deepEqual(search('gym clothes').ids, ['sport']);
  assert.deepEqual(search('E 20').help, [{ page: 'trouble', spot: 'wrong' }]);
  assert.equal(search('   ').ids.length, LOADS.length);
  assert.deepEqual(search('xxxxzzzz').ids, []);
});
test('Builder splits incompatible loads without duplicating compatible items', () => {
  assert.deepEqual(build(['gym', 'tee', 'gym', 'socks', 'underwear', 'merino', 'wool', 'towel', 'silk']), [
    { id: 'mixdark', parts: ['tee', 'gym', 'socks', 'underwear'] },
    { id: 'towels', parts: ['towel'] },
    { id: 'wool', parts: ['wool', 'merino'] },
    { id: 'silk', parts: ['silk'] },
  ]);
  assert.equal(build(['white', 'tee', 'jeans']).length, 3);
  assert.deepEqual(build([]), []);
});
test('Four cotton tee choices make two washes, using Pima settings for each colour', () => {
  const all = ['whiteTee', 'tee', 'pima', 'blackPima'];
  const groups = build(all);
  assert.deepEqual(groups, [
    { id: 'mixdark', parts: ['tee', 'blackPima'] },
    { id: 'pima', parts: ['whiteTee', 'pima'] },
  ]);
  assert.deepEqual(build([...all].reverse()), groups);
  for (const [parts, dial, temp, spin] of [
    [['tee'], 'Jeans', 30, 1000],
    [['blackPima'], 'Jeans', 30, 800],
    [['blackPima', 'tee'], 'Jeans', 30, 800],
    [['whiteTee'], 'Bavlna', 40, 1000],
    [['pima'], 'Bavlna', 30, 800],
    [['pima', 'whiteTee'], 'Bavlna', 30, 800],
  ]) {
    const washes = build(parts);
    assert.equal(washes.length, 1);
    const L = load(washes[0].id);
    assert.deepEqual([DIAL[L.p], L.t, L.spin], [dial, temp, spin]);
  }
  assert.equal(build([...all, 'jeans', 'towel']).length, 4);
  assert.equal(build(['tee', 'pima']).length, 2);
  assert.equal(build(['whiteTee', 'blackPima']).length, 2);
});
test('Light socks join white tees in either selection order and follow the gentlest tee settings', () => {
  for (const [parts, id, temperature, spin] of [
    [['pima', 'lights'], 'pima', 30, 800],
    [['whiteTee', 'pima', 'lights'], 'pima', 30, 800],
    [['whiteTee', 'lights'], 'whiteTee', 40, 1000],
  ]) {
    const groups = build(parts);
    assert.deepEqual(groups, [{ id, parts }]);
    assert.deepEqual(build([...parts].reverse()), groups);
    const L = load(id);
    assert.deepEqual([DIAL[L.p], L.t, L.spin], ['Bavlna', temperature, spin]);
    const preset = { name: 'Light load', id, parts, kg: 2, dirty: false };
    assert.deepEqual(validate({ ...defaults(), presets: [preset] }).presets, [preset]);
  }
});
test('Only light socks move into the white tee load, without merging darks or sturdy cotton', () => {
  assert.deepEqual(build(['lights']), [{ id: 'whites', parts: ['lights'] }]);
  assert.deepEqual(build(['lights', 'white']), [{ id: 'whites', parts: ['white', 'lights'] }]);
  assert.deepEqual(build(['blackPima', 'lights', 'pima', 'socks', 'white']), [
    { id: 'mixdark', parts: ['blackPima', 'socks'] },
    { id: 'pima', parts: ['pima', 'lights'] },
    { id: 'whites', parts: ['white'] },
  ]);
  assert.equal(build(['blackPima', 'lights']).length, 2);
  assert.equal(build(['pima', 'merino']).length, 2);
});
test('Sock condition only changes the light sock plan, never the Pima temperature', () => {
  const contents = ['pima', 'lights', 'whiteTee', 'blackPima', 'socks', 'white'];
  const ordinary = build(contents, 'light');
  assert.deepEqual(ordinary, build(contents));
  assert.deepEqual(
    build(contents, 'soak'),
    ordinary.map((group) => (group.id === 'pima' ? { ...group, sockCondition: 'soak' } : group)),
  );
  const separate = build(contents, 'separate');
  assert.deepEqual(separate, [
    { id: 'mixdark', parts: ['blackPima', 'socks'] },
    { id: 'pima', parts: ['whiteTee', 'pima'] },
    { id: 'whites', parts: ['white'] },
    { id: 'sockWash', parts: ['lights'], sockCondition: 'separate' },
  ]);
  assert.deepEqual(build([...contents].reverse(), 'separate'), separate);
  assert.equal(load(separate[1].id).t, 30);
  const heavy = load(separate[3].id);
  assert.equal(heavy.t, 60);
  assert.equal(DIAL[heavy.p], 'Bavlna');
  assert.ok(heavy.watch && !heavy.tm);
  assert.equal(build(['whiteTee', 'lights'], 'soak')[0].id, 'whiteTee');
  assert.deepEqual(build(['pima', 'merino'], 'soak'), build(['pima', 'merino']));
});
test('Soak countdown lasts 30 minutes and has a distinct calendar reminder', () => {
  const start = Date.UTC(2026, 11, 31, 23, 45);
  const plan = { ...build(['pima', 'lights'], 'soak')[0], kg: 2, dirty: false };
  const soak = createSoak(plan, start);
  assert.equal(timing(soak, start).left, 1800);
  assert.equal(timing(soak, start + 900000).progress, 0.5);
  assert.equal(timing(soak, start + 1800001).left, 0);
  assert.match(calendar(soak, start), /DTSTART:20270101T001500Z/);
  assert.match(calendar(soak, start), /SUMMARY:WashApp - Rinse socks/);
});
test('Active soak and machine timers restore independently and reject incompatible plans', () => {
  const state = defaults();
  const legacy = defaults();
  delete legacy.soak;
  assert.deepEqual(validate(legacy), state);
  const plan = { ...build(['lights', 'pima'], 'soak')[0], kg: 3, dirty: false };
  const heavy = build(['pima', 'lights'], 'separate').find((g) => g.id === 'sockWash');
  state.presets = [
    { ...plan, name: 'Sweaty socks' },
    { ...heavy, name: 'Socks only', kg: 1, dirty: true },
  ];
  state.run = { id: 'darks', start: 100000, end: 6000000, leave: null, cost: 12 };
  state.soak = createSoak(plan, 200000);
  assert.deepEqual(validate(JSON.parse(JSON.stringify(state))), state);
  for (const change of [
    (d) => d.soak.end++,
    (d) => d.soak.plan.parts.push('merino'),
    (d) => (d.soak.plan.parts = ['pima']),
    (d) => (d.soak.plan.sockCondition = 'light'),
    (d) => d.presets[1].parts.push('pima'),
    (d) => (d.presets[0].sockCondition = 'oops'),
  ]) {
    const invalid = structuredClone(state);
    change(invalid);
    assert.throws(() => validate(invalid));
  }
});
test('Preparation tips respond to garments in the same wash profile', () => {
  assert.match(prepTip(build(['whiteTee'])[0]), /beige/);
  assert.match(prepTip(build(['tee'])[0]), /dark grey/);
  assert.ok(!search('dirty dark socks').ids.includes('sockWash'));
  assert.ok(search('dirty light socks').ids.includes('sockWash'));
  assert.match(prepTip(build(['gym'])[0]), /softener/);
  assert.match(prepTip(build(['blackPima'])[0]), /Pima/);
  assert.match(prepTip(build(['towel'])[0]), /absorbent/);
  assert.match(prepTip(build(['linen'])[0]), /covers/);
  assert.match(prepTip(build(['jeans'])[0]), /dye/);
  assert.match(prepTip(build(['wool'])[0]), /wringing/);
});
test('Pima settings and colour-specific products survive preset export and restore', () => {
  const state = defaults();
  state.shelf.colour.name = 'Colour gel';
  state.presets = build(['tee', 'blackPima', 'whiteTee', 'pima']).map((group) => ({
    ...group,
    name: group.id,
    kg: 3,
    dirty: false,
  }));
  const saved = validate(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(saved.presets, state.presets);
  for (const { id } of saved.presets) assert.equal(load(id).spin, 800);
  for (const id of ['blackTee', 'mixdark']) assert.equal(productFor(id, saved), 'colour');
  for (const id of ['whiteTee', 'pima']) assert.equal(productFor(id, saved), 'regular');
  assert.deepEqual(usageFor(load('pima'), saved), { power: null, water: null });
  assert.deepEqual(usageFor(load('whiteTee'), saved), { power: 0.96, water: 69 });
  const old = { id: 'mixdark', name: 'Black tees', parts: ['tee'], kg: 2, dirty: true };
  assert.deepEqual(validate({ ...state, presets: [old] }).presets, [{ ...old, id: 'blackTee' }]);
});
test('Search distinguishes regular and Pima tees in either language', () => {
  for (const [q, id] of [
    ['white cotton t-shirts', 'whiteTee'],
    ['černá bavlněná trička', 'blackTee'],
    ['black Pima cotton tee', 'mixdark'],
    ['bílá trička Pima', 'pima'],
  ])
    assert.deepEqual(search(q).ids, [id]);
  assert.deepEqual(search('coffee on a white Pima t-shirt'), { ids: ['pima'], stains: ['wine'], help: [] });
  assert.deepEqual(search('pima').ids, ['mixdark', 'pima']);
});
test('Bottle doses apply only to supported weights and conditions', () => {
  const state = defaults(),
    dark = load('mixdark');
  assert.deepEqual(
    sizes(dark).map((kg) => dose(dark, kg, false, state)),
    [15, 15, 30, 45, 45, 45],
  );
  assert.equal(dose(load('sport'), 4, false, state), null);
  assert.equal(dose(dark, 0, false, state), null);
  assert.equal(dose(dark, 2, true, state), null);
  state.water = 'hard';
  assert.equal(dose(dark, 6, false, state), null);
  state.shelf.colour.name = 'Test colour';
  state.shelf.colour.hard = [18, 27, 51];
  state.shelf.colour.softExtra = [11, 24, 49];
  assert.equal(productFor(dark.id, state), 'colour');
  assert.equal(dose(dark, 6, false, state), 51);
  assert.equal(dose(dark, 3, true, state), null);
  state.water = 'soft';
  assert.equal(dose(dark, 3, true, state), 24);
  assert.equal(dose(dark, 3, false, state), null);
});
test('Specialist detergents never inherit everyday doses', () => {
  const state = defaults();
  state.shelf.wool.name = 'Wool care';
  state.shelf.wool.normal[0] = 10;
  assert.equal(dose(load('wool'), 1, false, state), 10);
  assert.equal(dose(load('wool'), 1, false, state, 'regular'), null);
  assert.equal(dose(load('silk'), 1, false, state), null);
  assert.equal(dose(load('silk'), 1, false, state, 'wool'), null);
});
test('Tariffs convert litres to cubic metres and millilitres to litres', () => {
  const state = defaults(),
    L = load('towels');
  assert.deepEqual(usageFor(L, state), { power: 0.7, water: 44 });
  assert.deepEqual(usageFor(load('sport'), state), { power: null, water: null });
  state.usage[programKey(L)] = { power: 1, water: 50 };
  const u = usageFor(L, state);
  assert.deepEqual(estimate(u, { power: 6, water: 100 }, 30, 120), {
    power: 6,
    water: 5,
    detergent: 3.6,
    total: 14.6,
  });
  assert.equal(estimate(u, { power: 6, water: null }, 30, 120).total, null);
  assert.equal(estimate(u, { power: 0, water: 0 }, 30, 0).total, 0);
});
test('Machine time is hours and minutes, never fractional hours', () => {
  for (const input of ['1.49', '1,49', '1:49', '149', '1h49', '1 49']) assert.equal(minutes(input), 109);
  assert.equal(minutes('26'), 26);
  assert.equal(minutes('24:00'), 1440);
  for (const input of ['0', '0.00', '1:60', '24:01', '1:9', '-1', '', null])
    assert.equal(minutes(input), null, input);
});
test('Departures require an explicit future day, including over midnight', () => {
  const now = +new Date(2026, 11, 31, 23, 50);
  assert.equal(deadline('today', '', now), null);
  for (const t of ['23:50', '00:30', '22:22', '25:30', '23:65', 'oops'])
    assert.ok(Number.isNaN(deadline('today', t, now)), t);
  assert.equal(deadline('tomorrow', '00:30', now), +new Date(2027, 0, 1, 0, 30));
  assert.equal(deadline('today', '23:51', now), now + 60000);
});
test('A suspended timer catches up when resumed and expires gracefully', () => {
  const run = { start: 60000, end: 180000, leave: 120000 };
  assert.deepEqual(timing(run, 90000), { left: 90, progress: 0.25, expired: false, spare: -1 });
  assert.deepEqual(timing(run, 200000), { left: 0, progress: 1, expired: true, spare: -1 });
  assert.equal(timing(run, 0).progress, 0);
});
test('Calendar reminder is a portable UTC event at the estimated finish', () => {
  const start = Date.UTC(2026, 11, 31, 23, 30);
  const event = calendar({ start, end: start + 3600000 }, start);
  assert.match(event, /DTSTART:20270101T003000Z\r\n/);
  assert.match(event, /TRIGGER:PT0S\r\nACTION:DISPLAY/);
  assert.ok(event.endsWith('END:VCALENDAR\r\n'));
});
test('Maintenance uses local month boundaries and leap years', () => {
  assert.equal(dateKey(new Date(2026, 11, 31, 23, 59)), '2026-12-31');
  assert.equal(afterMonths('2028-01-31', 1), '2028-02-29');
  assert.equal(afterMonths('2025-11-30', 3), '2026-02-28');
});
test('Restore validates presets, history, dates and products before replacing data', () => {
  const data = defaults();
  data.presets.push({ name: 'Dark load', id: 'mixdark', parts: ['tee', 'gym'], kg: 3, dirty: false });
  data.history.push({ id: 'silk', start: 100000, end: 200000, leave: null, cost: null });
  data.care.pump = '2026-04-30';
  assert.deepEqual(validate(JSON.parse(JSON.stringify(data))), data);
  for (const corrupt of [
    (d) => d.presets[0].parts.push('silk'),
    (d) => (d.care.pump = '2026-02-31'),
    (d) => (d.history[0].end = 1),
    (d) => (d.shelf.regular.normal[0] = -1),
    (d) => (d.rates.water = '123'),
    (d) => (d.theme = 'oops'),
    (d) => (d.version = 1),
    (d) => (d.favorites = ['missing']),
    (d) => (d.shelf.regular.name = '<'.repeat(100)),
  ]) {
    const copy = structuredClone(data);
    corrupt(copy);
    assert.throws(() => validate(copy));
  }
});
test('Version 1 live timers migrate, expired ones stay closed', (t) => {
  const store = new Map();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: { getItem: (key) => store.get(key) || null, setItem: (key, v) => store.set(key, v) },
  });
  t.after(() => delete globalThis.localStorage);
  store.set('laundry-run', JSON.stringify({ left: '30', stamp: Date.now() - 4000000 }));
  assert.equal(read().run, null);
  const stamp = Date.now();
  store.set('laundry-run', JSON.stringify({ left: '1.49', stamp }));
  const state = read();
  assert.equal(state.run.end, (Math.floor(stamp / 60000) + 109) * 60000);
  assert.ok(write(state));
  assert.deepEqual(read(), state);
});
test('Colour conflicts exclude white loads and spin leads to the programs guide', () => {
  for (const s of ['black shirt', 'red shirt', 'black pima', 'oil on a blue shirt']) {
    assert.ok(!search(s).ids.some((id) => id === 'whites' || id === 'pima'));
  }
  assert.equal(search('odstřeďování').help[0].page, 'programs');
});
test('Every app icon and relative JS import is in the offline cache', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const js = readFileSync('sw.js', 'utf8');
  const assets = JSON.parse(js.match(/const files = (\[[\s\S]*?\])\.map/)[1]);
  const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.display, 'standalone');
  for (const entry of manifest.icons) assert.ok(assets.includes(entry.src.slice(2)), entry.src);
  for (const file of assets) {
    assert.ok(existsSync(file), file);
    if (file.endsWith('.js')) {
      for (const [, dep] of readFileSync(file, 'utf8').matchAll(/from ['"]\.\/([^'"]+)['"]/g))
        assert.ok(assets.includes(dep), dep);
    }
  }
});
