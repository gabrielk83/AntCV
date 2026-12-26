// section-list-groups.test.mjs
// ============================================================
// SECTION-LIST-GROUPS-001 (owner 2026-12-24): the editor's section list shows stored sections only and drops the
// export-hidden ones; blocks built from other sections (proof points, Communication, Foreningsarbejde, Earlier
// career, Patent, the requirement table, diagrams) had no entry. antcv-section-list-groups.js adds language-aware
// group headers, switches, a "hidden by house format" pill and an Extras group, without writing `sections`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const PWA = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (f) => fs.readFileSync(path.join(PWA, f), 'utf8');
const SRC = read('antcv-section-list-groups.js');
const INDEX = read('index.html');

function load(store0 = {}, afCss = '') {
  const store = new Map(Object.entries(store0));
  const events = [];
  const afEl = afCss ? { textContent: afCss } : null;
  const document = {
    getElementById: (id) => (id === 'antcv-af-hide-css' ? afEl : null),
    querySelector: () => null, querySelectorAll: () => [], body: {}, head: { appendChild() {} },
    createElement: () => ({ setAttribute() {}, appendChild() {}, addEventListener() {} }),
  };
  const window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k),
    },
    addEventListener() {}, dispatchEvent: (e) => events.push(e.type),
  };
  const ctx = {
    window, document, localStorage: window.localStorage, console,
    setTimeout: () => 0, clearTimeout() {}, MutationObserver: function () { this.observe = () => {}; },
    CustomEvent: function (type, init) { this.type = type; this.detail = init && init.detail; },
  };
  window.window = window;
  vm.createContext(ctx);
  vm.runInContext(SRC, ctx);
  return { api: window.AntcvSectionListExtras, store, events };
}

test('sidecar is loaded by index.html at its own VERSION, after the 211 panel sidecar', () => {
  const v = (SRC.match(/var VERSION = '([^']+)'/) || [])[1];
  assert.ok(v);
  const at = INDEX.indexOf('antcv-section-list-groups.js?v=' + v);
  assert.ok(at > 0, 'index.html loads the sidecar at its VERSION');
  assert.ok(INDEX.indexOf('antcv-section-panel-211.js') < at, 'loads after antcv-section-panel-211.js');
});

test('never writes sections, meta or the tab document', () => {
  assert.doesNotMatch(SRC, /setItem\(\s*['"](sections|meta|antcv:tabDoc)/);
});

test('CV extras cover every projected block, grouped: house format first (margin, no research job)', () => {
  const { api } = load({ doc: '"cv"', sections: JSON.stringify({ cv: [], cl: [] }) });
  assert.deepEqual([...api.entries('cv')], ['house-format', 'earlier-career', 'requirement-match', 'proof-points', 'communication',
    'foreningsarbejde', 'interests-strip']);
  // the two diagram entries come from antcv-diagram-controls.js (DIAGRAM-SWITCH-001)
  assert.deepEqual([...api.entries('cl')], []);
});

test('register() replaces an entry by id (the diagrams sidecar plugs in here)', () => {
  const { api } = load({ doc: '"cv"' });
  api.register({ id: 'cycle-diagram', doc: 'cv', order: 8, label: { en: 'Cycle diagram' }, isOn: () => true, setOn: () => {} });
  api.register({ id: 'cycle-diagram', doc: 'cv', order: 8, label: (L) => (L === 'da' ? 'Cyklusdiagram' : 'Cycle diagram'), isOn: () => false, setOn: () => {} });
  assert.equal(api.entries('cv').filter((x) => x === 'cycle-diagram').length, 1);
  api.register({ id: 'research-page', doc: 'cv', order: 9, group: 'diagrams', label: { en: 'Research page' }, isOn: () => false });
  assert.equal(api.entries('cv').slice(-1)[0], 'research-page');
});

test('house-hidden sections are read from the academy stylesheet, section-level selectors only', () => {
  const css = '.antcv-preview-paper [data-sid="outcomes"],\n.antcv-preview-paper [data-sid="pubs"],\n'
    + '.antcv-preview-paper [data-antcv-role-index="6"],\n'
    + '.antcv-preview-paper .antcv-document-main > [data-sid="experience"] [data-antcv-rowkey="roles.6"]{display:none!important}';
  const { api } = load({}, css);
  assert.deepEqual([...Object.keys(api._houseHiddenSids())].sort(), ['outcomes', 'pubs']);
});

test('group and Extras labels exist in en, da, es and zh', () => {
  const { api } = load();
  for (const k of ['header', 'sidebar', 'main', 'extras', 'houseHidden', 'jobHidden']) {
    for (const L of ['en', 'da', 'es', 'zh']) assert.ok(api._labels[k][L], `${k}.${L}`);
  }
  assert.equal(api._labels.sidebar.da, 'Sidepanel');
});

test('kill switch and React-safe DOM use are documented in code', () => {
  assert.match(SRC, /antcv:disable-section-list-groups/);
  assert.match(SRC, /\[data-antcv-sl-head\]\[data-antcv-sl-head\]::before\{content:attr\(data-antcv-sl-head\)!important\}/);
});

// SECTION-LIST-BY-SETTINGS-001 (owner 2026-12-26 D1: "no type keep spread by the settings - but change the controls
// pending on the selected settings")
const RESEARCH_JD = 'We seek a postdoc for peer-reviewed research in photonics.';
test('linear and two-column layouts: no house-format rows', () => {
  for (const lay of ['linear', 'two_column']) {
    const { api } = load({ doc: '"cv"', 'antcv:cvLayout': lay });
    const ids = [...api.entries('cv')];
    assert.ok(!ids.includes('house-format') && !ids.includes('earlier-career') && !ids.includes('patent'), lay);
    assert.ok(ids.includes('proof-points'), lay);
  }
});
test('a research job adds the Research group: publications everywhere, the side-panel patent only on margin', () => {
  const m = load({ doc: '"cv"', 'antcv:lastJdText': RESEARCH_JD });
  assert.deepEqual([...m.api.entries('cv')].slice(-2), ['publications', 'patent']);
  const l = load({ doc: '"cv"', 'antcv:lastJdText': RESEARCH_JD, 'antcv:cvLayout': 'linear' });
  assert.equal([...l.api.entries('cv')].slice(-1)[0], 'publications');
  assert.ok(![...l.api.entries('cv')].includes('patent'));
});
test('the research-formal writing style counts as research without a job ad', () => {
  const { api } = load({ doc: '"cv"', toneRegister: JSON.stringify('research-formal') });
  assert.ok([...api.entries('cv')].includes('publications'));
});
test('diagram entries sort into the Diagrams group, after every other group', () => {
  const { api } = load({ doc: '"cv"', 'antcv:lastJdText': RESEARCH_JD });
  api.register({ id: 'cycle-diagram', doc: 'cv', order: 8, group: 'diagrams', label: { en: 'Cycle' }, isOn: () => true, setOn: () => {} });
  assert.equal([...api.entries('cv')].slice(-1)[0], 'cycle-diagram');
  assert.match(read('antcv-diagram-controls.js'), /id: 'cycle-diagram', doc: 'cv', order: 8, group: 'diagrams'/);
  assert.match(read('antcv-diagram-controls.js'), /id: 'letter-diagram', doc: 'cl', order: 1, group: 'diagrams'/);
});
test('the house pill shows only while the house format applies; the empty side-panel head hides on Linear', () => {
  assert.match(SRC, /hid = st\.house \? houseHiddenSids\(\) : \{\}/);
  assert.match(SRC, /loc2 === 'sidebar' && st\.layout === 'linear' && !counts\.sidebar/);
  assert.match(SRC, /\[data-antcv-sl-head-empty\]\{display:none!important\}/);
});
