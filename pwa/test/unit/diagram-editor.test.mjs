// diagram-editor.test.mjs — DIAGRAM-EDITOR-001 (owner 2026-12-26): edit the letter workflow diagram and the CV
// cycle diagram from the sidebar. Owner decisions the same day: one detail line that wraps (no row-grammar change),
// 3-5 boxes for both diagrams, the cycle off by default outside the margin layout.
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
const SRC = read('antcv-diagram-editor.js');
const INDEX = read('index.html');
const LD = require('../../antcv-letter-diagram.js');
const DD = require('../../antcv-diagrams-default.js');

function load(store0 = {}) {
  const store = new Map(Object.entries(store0));
  const window = {
    localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) },
    addEventListener() {}, dispatchEvent() {}, AntcvLetterDiagram: LD, AntcvDiagramsDefault: DD,
  };
  window.window = window;
  const document = { getElementById: () => null, createElement: () => ({ setAttribute() {}, appendChild() {} }), head: { appendChild() {} } };
  const ctx = { window, document, localStorage: window.localStorage, console, setTimeout: () => 0, clearTimeout() {},
    CustomEvent: function (type, init) { this.type = type; this.detail = init && init.detail; } };
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx);
  return window.AntcvDiagramEditor;
}

test('index.html loads the editor at its VERSION, after antcv-diagram-controls.js', () => {
  const v = (SRC.match(/var VERSION = '([^']+)'/) || [])[1];
  const at = INDEX.indexOf('antcv-diagram-editor.js?v=' + v);
  assert.ok(v && at > 0);
  assert.ok(INDEX.indexOf('antcv-diagram-controls.js') < at);
});

test('one write site, only in save(); no kill flag; typing writes nothing', () => {
  assert.equal(SRC.split("localStorage.setItem('sections'").length - 1, 1);
  assert.doesNotMatch(SRC, /setItem\(\s*['"]antcv:disable-/);
  const saveAt = SRC.indexOf('function save()'), writeAt = SRC.indexOf("localStorage.setItem('sections'"), nextFn = SRC.indexOf('// ── AI', saveAt);
  assert.ok(saveAt > 0 && writeAt > saveAt && writeAt < nextFn, 'the write sits inside save()');
});

test('owner decisions: 3-5 boxes for both diagrams; one wrapping detail line (no second field)', () => {
  const E = load();
  assert.equal(E.MIN, 3); assert.equal(E.MAX, 5);
  assert.equal(E.LIM.cycle.label, 18); assert.equal(E.LIM.letter.detail, 60);
  assert.doesNotMatch(SRC, /detail2|line2/);
  assert.match(read('antcv-diagrams-default.js'), /nd\.length >= 3 && clean\(cy\.hub, 14\)/, 'AI cycle accepts 3 nodes');
});

test('NO-ORPHAN-001 on the cycle uses the drawing\'s own two-line split', () => {
  const E = load();
  assert.equal(E._splitOrphan(['Plan og krav', '']), false);
  assert.equal(E._splitOrphan(['Prototype bygget på', 'uger']), true, 'one word on the last line');
  assert.equal(E._splitOrphan(['Måling i felten med alle', 'to hold']), true, 'under 60 %');
  assert.equal(E._splitOrphan(['Måling i felten', 'med to hold']), false);
  const w = E._cycleWarnings({ name: 'Levering', note: 'Hver sprint', steps: [{ label: 'Plan', detail: 'mål og krav' }, { label: 'Byg', detail: 'prototype' }, { label: 'Test', detail: 'måling' }] });
  assert.deepEqual({ ...w }, {});
});

test('labels exist in en and da for every editor string', () => {
  const E = load();
  for (const k of Object.keys(E._labels)) { assert.ok(E._labels[k].en, k + '.en'); assert.ok(E._labels[k].da, k + '.da'); }
  assert.equal(E._labels.regenAll.da, '↻ Generér alle med AI');
  assert.equal(E._labels.reset.da, '⟲ Nulstil til skabelon');
});

test('the section list renders the ✎ button and the editor panel from an entry, and its signature tracks the open state', () => {
  const sl = read('antcv-section-list-groups.js');
  assert.match(sl, /typeof e\.edit === 'function'/);
  assert.match(sl, /if \(edOpen && typeof e\.panel === 'function'\)/);
  assert.match(sl, /\(ed \? 'E' : ''\)/);
  const dc = read('antcv-diagram-controls.js');
  assert.equal(dc.split("E.toggle('letter')").length - 1, 1);
  assert.equal(dc.split("E.toggle('cycle')").length - 1, 1);
});

test('kill switch is documented', () => {
  assert.match(SRC, /antcv:disable-diagram-editor/);
});
