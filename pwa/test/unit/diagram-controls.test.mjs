// diagram-controls.test.mjs — DIAGRAM-SWITCH-001 (owner 2026-12-26, Danish UI: "Arbejdsgangsdiagram does not turn
// off when I select it to hide it"; the CV cycle diagram had the same problem). The section-list switches set the
// letter-diagram kill flag (the row then printed as text) and the cycle entry was a placeholder. antcv-diagram-controls.js
// now hides the diagram ROW (letter s.hidden[i], CV cv_cycle on), and a hidden diagram no longer counts as missing.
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
const SRC = read('antcv-diagram-controls.js');
const INDEX = read('index.html');
const LD = require('../../antcv-letter-diagram.js');
const DD = require('../../antcv-diagrams-default.js');

const ROW = { b: 'Arbejdsgang: Første 90 dage', t: 'Kortlæg (nuværende flow) → Pilot (ét team) → Udrul (alle sites) | To uger pr. trin', dg: 'flow' };
const CYC = { b: 'Cyklus: Levering', t: 'Plan (mål) → Byg (prototype) → Test (måling) → Lær (data) | Hver sprint', dg: 'cycle' };
const rb = (id, items, extra = {}) => ({ id, title: id.toUpperCase(), type: 'rich_block', loc: 'main', on: true, items, ...extra });
const CL = () => [rb('greeting', [{ b: '', t: 'Kære udvalg,' }]), rb('who', [{ b: '', t: 'Jeg er ingeniør med 12 års erfaring i drift.' }]),
  rb('bring', [{ b: '', t: 'Planlægning af tre lagre.' }, { b: '', t: 'Kortere cyklustid fra 20 til 9 dage.' }, ROW]),
  rb('why', [{ b: '', t: 'Rollen matcher min erfaring.' }]), rb('closure', [{ b: '', t: 'Med venlig hilsen,' }])];
const CV = () => [rb('profile', [{ b: '', t: 'Ingeniør.' }]), rb('cv_cycle', [CYC], { auto: true, leadColon: false })];

function load(store0 = {}) {
  const store = new Map(Object.entries(store0));
  const events = [], regs = [];
  const window = {
    localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) },
    addEventListener() {}, dispatchEvent: (e) => events.push(e),
    AntcvLetterDiagram: LD, AntcvDiagramsDefault: DD,
    AntcvSectionListExtras: { register: (e) => { regs.push(e); return true; } },
  };
  window.window = window;
  const ctx = { window, document: { readyState: 'complete', addEventListener() {} }, localStorage: window.localStorage, console,
    setTimeout: () => 0, CustomEvent: function (type, init) { this.type = type; this.detail = init && init.detail; } };
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx);
  return { api: window.AntcvDiagramControls, store, events, regs, secs: () => JSON.parse(store.get('sections')) };
}

test('index.html loads the sidecar at its VERSION, after the section list and the two diagram sidecars', () => {
  const v = (SRC.match(/var VERSION = '([^']+)'/) || [])[1];
  const at = INDEX.indexOf('antcv-diagram-controls.js?v=' + v);
  assert.ok(v && at > 0);
  for (const f of ['antcv-section-list-groups.js', 'antcv-letter-diagram.js', 'antcv-diagrams-default.js']) assert.ok(INDEX.indexOf(f) > 0 && INDEX.indexOf(f) < at, f);
});

test('the sidecar never sets a kill flag', () => {
  assert.doesNotMatch(SRC, /setItem\(\s*['"]antcv:disable-/);
});

test('letter switch off hides the row (s.hidden), on shows it again; preview + export already honour s.hidden', () => {
  const { api, secs, events } = load({ language: '"da"', sections: JSON.stringify({ cv: CV(), cl: CL() }) });
  assert.equal(api.findLetter(secs().cl).hidden, false);
  assert.ok(api.setLetter(false));
  const bring = secs().cl.find((s) => s.id === 'bring');
  assert.deepEqual({ ...bring.hidden }, { 2: true });
  assert.equal(bring.items.length, 3, 'the row stays, hidden');
  assert.equal(api.findLetter(secs().cl).hidden, true);
  assert.equal(events.at(-1).detail.source, 'diagram-controls');
  assert.equal(api.setLetter(false), false, 'no write when already off');
  assert.ok(api.setLetter(true));
  assert.equal(secs().cl.find((s) => s.id === 'bring').hidden, undefined);
});

test('a hidden letter diagram is an explicit off: missing() is false, so the auto insert adds no second one', () => {
  const { api, secs } = load({ sections: JSON.stringify({ cv: CV(), cl: CL() }) });
  api.setLetter(false);
  assert.equal(LD.missing(secs().cl), false);
  assert.equal(DD.needs(secs()).cl, false);
  const bare = CL(); bare[2] = rb('bring', bare[2].items.slice(0, 2));
  assert.equal(LD.missing(bare), true, 'a letter with no diagram at all still gets one');
});

test('letter switch on with no diagram inserts the starting template', () => {
  const cl = CL(); cl[2] = rb('bring', cl[2].items.slice(0, 2));
  const { api, secs } = load({ sections: JSON.stringify({ cv: CV(), cl }) });
  assert.equal(api.findLetter(secs().cl), null);
  assert.ok(api.setLetter(true));
  const f = api.findLetter(secs().cl);
  assert.ok(f && !f.hidden && f.model.steps.length >= 3);
});

test('cycle switch: off sets cv_cycle on:false and drops auto/fullOff; on brings it back; none -> template, never auto', () => {
  const { api, secs } = load({ language: '"da"', sections: JSON.stringify({ cv: CV(), cl: CL() }) });
  assert.ok(api.setCycle(false));
  let c = secs().cv.find((s) => s.id === 'cv_cycle');
  assert.equal(c.on, false); assert.equal(c.auto, undefined);
  assert.equal(DD.needs(secs()).cv, false, 'an off cycle is not re-inserted');
  assert.ok(api.setCycle(true));
  c = secs().cv.find((s) => s.id === 'cv_cycle');
  assert.equal(c.on, true);
  const { api: a2, secs: s2 } = load({ language: '"da"', sections: JSON.stringify({ cv: [rb('profile', [{ b: '', t: 'x' }])], cl: [] }) });
  assert.ok(a2.setCycle(true));
  const n = s2().cv.find((s) => s.id === 'cv_cycle');
  assert.ok(n && n.on === true && n.auto === undefined);
});

test('migration: a set kill flag (only the old switch set it) becomes a hidden row and is removed', () => {
  const { store, secs } = load({ 'antcv:disable-letter-diagram': '1', sections: JSON.stringify({ cv: CV(), cl: CL() }) });
  assert.equal(store.has('antcv:disable-letter-diagram'), false);
  assert.deepEqual({ ...secs().cl.find((s) => s.id === 'bring').hidden }, { 2: true });
});

test('entries: Danish labels follow the diagram kind; the cycle reads Cyklusdiagram', () => {
  const { regs } = load({ language: '"da"', sections: JSON.stringify({ cv: CV(), cl: CL() }) });
  const L = regs.find((e) => e.id === 'letter-diagram'), C = regs.find((e) => e.id === 'cycle-diagram');
  assert.equal(L.label('da'), 'Arbejdsgangsdiagram');
  assert.equal(C.label.da, 'Cyklusdiagram (side 2)');
  assert.equal(L.isOn(), true); assert.equal(C.isOn(), true);
  assert.equal(typeof L.setOn, 'function'); assert.equal(typeof C.setOn, 'function');
});
