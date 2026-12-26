// gen-screen.test.mjs — GEN-SCREEN-001 (owner 2026-12-26): the generation screen follows the selected settings.
// D1 "no type keep spread by the settings - but change the controls pending on the selected settings";
// D2 the CV cycle is off by default outside the margin layout.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const PWA = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (f) => fs.readFileSync(path.join(PWA, f), 'utf8');
const SRC = read('antcv-gen-screen.js');
const APP = read('app.js');
const APPSRC = read('app.src.js');
const INDEX = read('index.html');

function load(store0 = {}) {
  const store = new Map(Object.entries(store0));
  const window = { localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) } };
  window.window = window;
  const ctx = { window, localStorage: window.localStorage, console };
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx);
  return { G: window.AntcvGenScreen, store };
}
const RESEARCH_JD = 'We seek a postdoc for peer-reviewed research in photonics.';

test('index.html loads the sidecar at its VERSION', () => {
  const v = (SRC.match(/var VERSION = '([^']+)'/) || [])[1];
  assert.ok(v && INDEX.indexOf('antcv-gen-screen.js?v=' + v) > 0);
});

test('app.js: one excerpt hook and one data-attribute site, both mirrored in app.src.js', () => {
  assert.equal(APP.split('window.AntcvGenScreen.excerpt(e)').length - 1, 1);
  assert.equal(APP.split('"data-antcv-gen-card":e&&e.id||"","data-status":t||"queued"').length - 1, 1);
  assert.equal(APPSRC.split('GEN-SCREEN-001').length - 1, 2);
  assert.match(APPSRC, /"data-antcv-gen-card": \(e && e\.id\) \|\| ""/);
});

test('never writes sections, meta or a diagram kill flag', () => {
  assert.doesNotMatch(SRC, /setItem\(\s*['"](sections|meta)/);
  assert.doesNotMatch(SRC, /setLs\('antcv:disable-(letter-diagram|cv-cycle|diagram-auto)'/);
});

test('settings follow the app readers: layout, package, style, research', () => {
  assert.equal(load().G.settings().layout, 'margin');
  assert.equal(load({ 'antcv:cvLayout': 'linear' }).G.settings().layout, 'linear');
  const s = load({ personalInfo: JSON.stringify({ stylePackage: 'navy-executive' }), toneRegister: JSON.stringify('research-formal') }).G.settings();
  assert.equal(s.pkg, 'navy-executive'); assert.equal(s.style, 'research-formal'); assert.equal(s.research, true);
  assert.equal(load({ 'antcv:lastJdText': RESEARCH_JD }).G.settings().research, true);
  assert.equal(load({ 'antcv:lastJdText': 'Warehouse planner, forklift licence.' }).G.settings().research, false);
});

test('D2: the cycle is on by default on margin, off elsewhere; a choice that equals the default stores nothing', () => {
  assert.equal(load().G.prefs().cycle, true);
  const lin = load({ 'antcv:cvLayout': 'linear' });
  assert.equal(lin.G.prefs().cycle, false);
  lin.G.setPref('cycle', true); assert.equal(lin.store.get('antcv:gen:cv-cycle'), 'on'); assert.equal(lin.G.prefs().cycle, true);
  lin.G.setPref('cycle', false); assert.equal(lin.store.has('antcv:gen:cv-cycle'), false);
  const m = load(); m.G.setPref('cycle', false); assert.equal(m.store.get('antcv:gen:cv-cycle'), 'off');
});

test('house format is a margin-only control; letter diagram off is a soft per-run pref', () => {
  assert.equal(load({ 'antcv:cvLayout': 'two_column' }).G.prefs().house, false);
  const m = load(); m.G.setPref('house', false); assert.equal(m.store.get('antcv:disable-academy-format'), '1');
  m.G.setPref('letter', false); assert.equal(m.store.get('antcv:gen:letter-diagram'), 'off'); assert.equal(m.store.has('antcv:disable-letter-diagram'), false);
  assert.match(SRC, /if \(st\.layout === 'margin'\) grid\.appendChild\(sw\('house'/);
});

test('plan(): what the run builds after the text', () => {
  assert.deepEqual([...load().G.plan().map((x) => x.id)], ['proof_points', 'cv_cycle', 'letter_diagram']);
  assert.deepEqual([...load({ 'antcv:cvLayout': 'linear' }).G.plan().map((x) => x.id)], ['proof_points', 'letter_diagram']);
  assert.deepEqual([...load({ 'antcv:disable-proof-points': '1', 'antcv:gen:letter-diagram': 'off' }).G.plan().map((x) => x.id)], ['cv_cycle']);
});

test('excerpt(): rich_block rows, diagram rows and placeholders', () => {
  const { G } = load({ language: JSON.stringify('da') });
  const x = G.excerpt({ type: 'rich_block', items: [
    { b: 'Hvorfor', t: 'Rollen matcher min erfaring.' },
    { b: '[Priority 1 - short label]', t: '[ONE sentence]', mk: true },
    { b: 'Arbejdsgang: Første 90 dage', t: 'A → B → C', dg: 'flow' }] });
  assert.equal(x, 'Hvorfor: Rollen matcher min erfaring. · ◇ Diagram: Første 90 dage');
  assert.equal(G.excerpt({ type: 'rich_block', items: [{ b: 'Contribute', t: '[LEAD-IN (example: "[Company] grows").]' }, { b: 'Goal', t: '[unclosed (about 100' }] }), 'Contribute · Goal');
  assert.equal(G.excerpt({ type: 'list_italic', items: ['Paper A. Opt. Lett. 2024.', '[Publication]'] }), 'Paper A. Opt. Lett. 2024.');
  assert.equal(G.excerpt(null), '');
});

test('diagrams-default honours the per-run prefs without hiding an existing diagram', () => {
  const DD = read('antcv-diagrams-default.js');
  assert.match(DD, /genPref\('letter-diagram'\) !== false/);
  assert.match(DD, /function cycleWanted\(\) \{ var p = genPref\('cv-cycle'\); return p === null \? marginOn\(\) : p; \}/);
  const store = new Map([['antcv:cvLayout', 'linear'], ['antcv:gen:cv-cycle', 'on']]);
  global.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem() {}, removeItem() {} };
  delete require.cache[require.resolve('../../antcv-diagrams-default.js')];
  const D = require('../../antcv-diagrams-default.js');
  if (typeof D.needs === 'function') {
    assert.equal(D.needs({ cv: [{ id: 'profile', type: 'text', content: 'x' }], cl: [] }).cv, true);
    store.set('antcv:gen:cv-cycle', 'off'); store.set('antcv:cvLayout', 'margin');
    assert.equal(D.needs({ cv: [{ id: 'profile', type: 'text', content: 'x' }], cl: [] }).cv, false);
  }
  delete global.localStorage;
});
