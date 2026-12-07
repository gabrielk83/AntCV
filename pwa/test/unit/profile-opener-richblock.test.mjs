// profile-opener-richblock.test.mjs
// PROFILE-OPENER-RICHBLOCK-001 (2026-12-07): PROFILE-UNSOLICITED-GENERIC-001 rewrote only a
// text profile (s.content). RICH-BLOCK-001 made PROFILE a rich_block, so the guard never fired.
// Runs the real function from antcv-sections-normalize-415.js on both shapes.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = readFileSync(path.join(ROOT, 'antcv-sections-normalize-415.js'), 'utf8');
const start = src.indexOf('var BANNED_OPENER');
const end = src.indexOf('return changed ? out : null;', src.indexOf('function neutralizeUnsolicitedOpener'));
assert.ok(start > 0 && end > start, 'neutralizeUnsolicitedOpener not found');
const fnSrc = src.slice(start, src.indexOf('}', end) + 1);

function load(jd) {
  const store = { 'antcv:lastJdText': jd || '' };
  const ctx = { localStorage: { getItem: (k) => (k in store ? store[k] : null) } };
  vm.createContext(ctx);
  vm.runInContext(fnSrc + '\nthis.fn = neutralizeUnsolicitedOpener;', ctx);
  return ctx.fn;
}

const OPENER = 'Electro-optics and hardware-software product architect with 15+ years spanning consumer devices. Specialises in structured evaluation.';

test('text profile: no JD rewrites the leading subject (unchanged behaviour)', () => {
  const out = load('')([{ id: 'profile', type: 'text', content: OPENER }]);
  assert.ok(out, 'expected a change');
  assert.match(out[0].content, /^Product and project professional with 15\+ years spanning consumer devices\./);
});

test('rich_block profile: no JD rewrites the first body row only', () => {
  const cv = [{ id: 'profile', type: 'rich_block', items: [{ b: '', t: '', bullets: [] }, { b: '', t: OPENER, bullets: [] }, { b: '', t: 'Automotive LiDAR with 3 years of field work.', bullets: [] }] }];
  const out = load('')(cv);
  assert.ok(out, 'expected a change');
  assert.match(out[0].items[1].t, /^Product and project professional with 15\+ years/);
  assert.equal(out[0].items[2].t, cv[0].items[2].t, 'later rows untouched');
  assert.equal(cv[0].items[1].t, OPENER, 'input not mutated');
});

test('rich_block profile: idempotent, and a JD leaves it as stored', () => {
  const fn = load('');
  const once = fn([{ id: 'profile', type: 'rich_block', items: [{ b: '', t: OPENER }] }]);
  assert.equal(fn(once), null, 'second pass is a no-op');
  assert.equal(load('Seeking an electro-optics engineer.')([{ id: 'profile', type: 'rich_block', items: [{ b: '', t: OPENER }] }]), null);
});

test('rich_block profile: group rows and empty rows are skipped', () => {
  const out = load('')([{ id: 'profile', type: 'rich_block', items: [{ grp: true, b: 'Electro-optics with 5 years' }, { b: '', t: '   ' }, { b: '', t: 'Clear profile with 10 years in product work.' }] }]);
  assert.equal(out, null);
});
