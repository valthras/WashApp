import test from 'node:test';
import assert from 'node:assert/strict';
import { LOADS, DIAL } from '../library.js';
import { state } from '../common.js';
import { build, load, search } from '../logic.js';
import { chapters } from '../lessons.js';
import { learning } from '../learning.js';
import { whySettings } from '../reasons.js';
import { fabrics, compareSettings, speeds, temperatures, simulator } from '../simulator.js';

test('Each chapter is illustrated, linked and available in English and Czech', () => {
  const en = chapters();
  assert.equal(new Set(en.map((c) => c.id)).size, 12);
  for (const lang of ['en', 'cs']) {
    state.lang = lang;
    const guide = learning();
    const lessons = chapters();
    assert.equal((guide.match(/<details class="tile lesson"/g) || []).length, 12);
    assert.equal((guide.match(/class="lesson-icon"/g) || []).length, 12);
    assert.doesNotMatch(guide, /undefined|NaN/);
    for (const [i, c] of lessons.entries()) {
      assert.ok(guide.includes('id="learn-' + c.id + '"') && guide.includes('href="#' + c.href + '"'));
      assert.ok(c.title && c.question && c.more && c.rows.length >= 3);
      if (lang === 'cs') assert.notEqual(c.question, en[i].question);
      for (const [j, row] of c.rows.entries()) {
        assert.ok(row[0] && row[1].length > 40);
        if (lang === 'cs') assert.notEqual(row[1], en[i].rows[j][1]);
      }
    }
    const page = simulator();
    for (const [, target] of page.matchAll(/href="#learn\/([^"]+)"/g))
      assert.ok(guide.includes('id="' + target + '"'));
  }
  state.lang = 'en';
});

test('All wash profiles explain their actual program and settings in both languages', () => {
  assert.equal(Object.keys(fabrics).length, LOADS.length);
  for (const L of LOADS) {
    const en = whySettings(L, {});
    assert.ok(en.includes(DIAL[L.p] + ' · ' + L.t + '°C'));
    assert.ok(en.includes(L.spin + ' rpm'));
    assert.ok(en.includes('href="#simulator/' + L.id + '"'));
    const page = simulator(L.id);
    assert.ok(page.includes('value="' + L.id + '" selected'));
    assert.ok(page.includes('value="' + L.t + '" checked'));
    assert.ok(page.includes('value="' + L.spin + '" checked'));
    assert.equal((page.match(/class="effect-label"/g) || []).length, 5);
    assert.doesNotMatch(page, /undefined|NaN/);
    state.lang = 'cs';
    const cs = whySettings(L, {});
    assert.ok(cs.includes('Proč toto nastavení?') && cs.includes(L.spin + ' ot/min'));
    assert.doesNotMatch(cs + simulator(L.id), /undefined|NaN|Use example|Why these settings/);
    for (const [, message] of en.matchAll(/<p>(.*?)<\/p>/g)) assert.ok(!cs.includes(message));
    state.lang = 'en';
  }
});

test('The explanation follows the selected sock treatment and returns to Builder', () => {
  const L = load('pima');
  const group = (mode) => build(['lights', 'pima'], mode)[0];
  assert.match(whySettings(L, group('light'), true), /mesh bag/);
  const soak = whySettings(L, group('soak'), true);
  assert.match(soak, /Soaking/);
  assert.match(soak, /#simulator\/pima\/build/);
  assert.doesNotMatch(whySettings(L, group('separate'), true), /Light socks/);
  assert.match(simulator('pima', true), /#build/);
});

test('Every example fits its program, and all 500 hypothetical choices are comparable', () => {
  for (const L of LOADS) {
    const start = compareSettings(L.id, L.t, L.spin);
    assert.ok(!start.outsideProgram && !start.faster && !start.hotter, L.id);
    for (const heat of temperatures)
      for (const spin of speeds) {
        const result = compareSettings(L.id, heat, spin);
        assert.equal(result.hotter, heat > L.t);
        assert.equal(result.faster, spin > L.spin);
        assert.ok(['high', 'raised', 'low'].includes(result.wear));
        assert.equal(typeof result.outsideProgram, 'boolean');
      }
  }
  assert.throws(() => compareSettings('missing', 30, 800));
  assert.throws(() => compareSettings('pima', -1, 3000));
});

test('Hard dial limits and conservative garment advice are distinct', () => {
  assert.ok(compareSettings('wool', 60, 800).outsideProgram);
  assert.ok(compareSettings('silk', 30, 1000).outsideProgram);
  assert.ok(compareSettings('silk', 20, 600).outsideProgram);
  assert.ok(compareSettings('towels', 30, 1200).outsideProgram);
  assert.ok(compareSettings('quick', 40, 800).outsideProgram);
  assert.equal(compareSettings('pima', 40, 1000).outsideProgram, false);
  assert.equal(compareSettings('pima', 40, 1000).wear, 'raised');
  assert.equal(compareSettings('wool', 90, 1200).wear, 'high');
  const changed = simulator('pima', false, { id: 'wool', heat: 90, spin: 1000 });
  assert.match(changed, /Outside the program limits/);
  assert.match(changed, /felt wool/);
  assert.match(changed, /#load\/pima/);
  assert.match(simulator('missing', false, { id: '<x>', heat: 10, spin: 300 }), /value="pima" selected/);
});

test('Home search finds the guide and simulator by subject in both languages', () => {
  for (const q of ['temperature', 'sušení', 'fabrics', 'materiály'])
    assert.ok(
      search(q).help.some((h) => h.page === 'learn'),
      q,
    );
  for (const q of ['simulator', 'simulátor', 'rpm'])
    assert.ok(
      search(q).help.some((h) => h.page === 'simulator'),
      q,
    );
});
