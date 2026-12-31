import test from 'node:test';
import assert from 'node:assert/strict';
import { build, load, calendar, needsSoak, createSoak, defaults, search } from '../logic.js';
import { state } from '../common.js';
import { validate } from '../storage.js';
import { gymGuide, workoutReminder } from '../gym.js';
import { gymNames, soakDirections } from '../prep.js';
import { setPlan, washProfile, clearPlans } from '../wash.js';

const darks = ['tee', 'blackPima', 'underwear', 'gymTee', 'gym'];
test('Dark gym tops and bottoms share a load with cotton, Pima and trunks by default', () => {
  const [group] = build(darks);
  assert.deepEqual(group, { id: 'mixdark', parts: ['tee', 'blackPima', 'gymTee', 'gym', 'underwear'] });
  assert.equal(needsSoak(group), false);
  assert.equal(load(group.id).t, 30);
  assert.equal(load(group.id).spin, 800);
  const soak = build(darks, 'light', 'soak', 'gymTee');
  assert.deepEqual(soak, [{ ...group, gymCondition: 'soak', gymTarget: 'gymTee' }]);
  assert.equal(gymNames(soak[0]), 'Dark gym T-shirts');
  assert.equal(gymNames(build(darks, 'light', 'soak')[0]), 'Dark gym T-shirts · Dark gym bottoms');
  assert.deepEqual(build(['blackPima', 'underwear'], 'light', 'soak'), build(['blackPima', 'underwear']));
});

test('Persistent odour can isolate only the tops, only the bottoms or all the gym gear', () => {
  for (const [target, expected] of [
    ['all', ['gymTee', 'gym']],
    ['gymTee', ['gymTee']],
    ['gym', ['gym']],
  ]) {
    const groups = build(darks, 'light', 'separate', target);
    assert.equal(groups.length, 2);
    const rewash = groups.find((g) => g.id === 'sport');
    assert.deepEqual(rewash, { id: 'sport', parts: expected, gymCondition: 'separate' });
    assert.deepEqual(groups.flatMap((g) => g.parts).sort(), [...darks].sort());
    assert.ok(groups.find((g) => g.id === 'mixdark').parts.includes('blackPima'));
    assert.equal(load(rewash.id).t, 30);
    assert.equal(load(rewash.id).spin, 800);
    setPlan({ ...rewash, kg: 1, dirty: false });
    assert.equal(washProfile('sport').tm, null);
    clearPlans();
    assert.equal(washProfile('sport').tm, 'minus');
  }
  assert.deepEqual(build(['tee', 'gymTee'], 'light', 'separate')[0], { id: 'blackTee', parts: ['tee'] });
  const groups = build(['fleece', 'sport', 'gymTee', 'pima', 'lights'], 'soak', 'separate', 'gymTee');
  assert.deepEqual(groups.find((g) => g.gymCondition).parts, ['gymTee']);
  assert.deepEqual(groups.find((g) => g.id === 'sport' && !g.gymCondition).parts, ['sport', 'fleece']);
  assert.equal(groups.find((g) => g.id === 'pima').sockCondition, 'soak');
});

test('Gym presets, socks, active soak and existing machine timer survive backup together', () => {
  const data = defaults();
  const presets = build([...darks, 'pima', 'lights'], 'soak', 'soak', 'gymTee');
  presets.push(...build(['gymTee'], 'light', 'separate'));
  data.presets = presets.map((p, i) => ({ ...p, name: 'Test ' + i, kg: 1, dirty: false }));
  data.run = { id: 'wool', start: 100000, end: 700000, leave: null, cost: null };
  data.soak = createSoak({ ...presets[0], kg: 1, dirty: false }, 200000);
  assert.equal(data.soak.end - data.soak.start, 1800000);
  assert.deepEqual(validate(structuredClone(data)), data);
  assert.match(calendar(data.soak, 100000), /Rinse gym gear/);
  assert.doesNotMatch(calendar(data.soak, 100000), /Rinse socks/);
  for (const change of [
    (d) => (d.soak.plan.gymTarget = 'underwear'),
    (d) => (d.soak.plan.gymCondition = 'oops'),
    (d) => (d.soak.plan.sockCondition = 'soak'),
    (d) => d.presets.at(-1).parts.push('tee'),
    (d) => (d.soak.plan.parts = ['tee', 'socks']),
  ]) {
    const invalid = structuredClone(data);
    change(invalid);
    assert.throws(() => validate(invalid));
  }
});

test('Post-workout guide and soak directions work in English and Czech', () => {
  const plan = build(['gymTee'], 'light', 'separate')[0];
  assert.match(gymGuide(), /basket once dry/);
  assert.match(soakDirections(plan), /underarms/);
  assert.doesNotMatch(soakDirections(plan), /sock|soles|heels/i);
  assert.ok(search('Gymshark').help.some((h) => h.page === 'gym'));
  assert.ok(search('sweat odor').help.some((h) => h.page === 'gym'));
  state.lang = 'cs';
  assert.match(gymGuide(), /Do koše/);
  assert.match(soakDirections(plan), /podpaží/);
  assert.doesNotMatch(soakDirections(plan), /ponožky/);
  state.lang = 'en';
});

test('Workout calendar matches chosen local days, handles a passed time and repeats weekly', () => {
  const mon = new Date(2026, 11, 28, 18, 0);
  const a = workoutReminder(['MO', 'WE'], '19:45', mon);
  assert.match(a.content, /DTSTART:20261228T194500\r\n/);
  assert.match(a.content, /RRULE:FREQ=WEEKLY;BYDAY=MO,WE\r\n/);
  assert.match(a.content, /BEGIN:VALARM/);
  assert.match(a.content, /Hang up damp gym gear/);
  assert.match(workoutReminder(['MO', 'WE'], '17:00', mon).content, /DTSTART:20261230T170000/);
  assert.match(workoutReminder(['MO'], '17:00', mon).content, /DTSTART:20270104T170000/);
  assert.equal(workoutReminder([], '19:45', mon), null);
  assert.equal(workoutReminder(['MO'], '24:65', mon), null);
});
