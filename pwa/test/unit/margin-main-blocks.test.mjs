// margin-main-blocks.test.mjs
// ============================================================
// MARGIN-MAIN-BLOCKS-001 (DTU Skylab house CV, 2026-12-26): a margin CV carries TOOLS & METHODS in the
// MAIN column as one dense paragraph and ends the main column with ONE "PERSONAL, AVAILABILITY &
// REFERENCES" block. Export: AntcvAcademyFormat.marginMain (apply opts.marginMain, set by the docx
// client). Preview: antcv-margin-main-blocks.js -> window.__antcvPaperCols, called by the CV paper in
// app.js (one surgical site, mirrored in app.src.js). Kill: antcv:disable-margin-main-blocks=1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const PWA = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (f) => fs.readFileSync(path.join(PWA, f), 'utf8');
const require = createRequire(import.meta.url);
const AF = require('../../antcv-academy-format.js');

const NAME = 'Anita Myre-Kornfeldt';
function cv() {
  return [
    { id: 'profile', type: 'rich_block', loc: 'main', on: true, items: [{ t: 'Operations specialist with twelve years of colony logistics.' }] },
    { id: 'experience', type: 'experience', loc: 'main', on: true, roles: [{ title: 'Head of Winter Preparedness', company: 'Northfield Cooperative', years: '2022 - now', bullets: ['Own the winter readiness plan.'], on: true }] },
    { id: 'recommendations', type: 'education', loc: 'main', on: true, items: [{ deg: 'Marta Hyllevang', sch: 'Head of Storage Operations, Northfield Cooperative' }, { deg: 'Sören Hill', sch: 'Logistics Director' }] },
    { id: 'tools', title: 'TOOLS & METHODS', type: 'rich_block', loc: 'sidebar', on: true, leadColon: true, items: [{ b: 'Methods', t: 'Risk mitigation, Inventory tracking' }, { b: 'Tooling', t: 'Spreadsheets, Kanban boards' }] },
    { id: 'languages', type: 'rich_block', loc: 'sidebar', on: true, items: [{ b: 'English', t: 'fluent' }] },
    { id: 'interests', type: 'rich_block', loc: 'sidebar', on: true, items: [{ b: 'Volunteer', t: 'Copenhagen Anthill Mentorship Programme.' }, { b: '', t: 'walking · weather logging' }] },
    { id: 'accessibility', type: 'text', loc: 'sidebar', on: true, content: 'Danish and English at work; written summaries after every review.' },
    { id: 'additional', type: 'rich_block', loc: 'sidebar', on: true, items: [{ b: 'Availability', t: 'Copenhagen; full time from March 2027.' }, { b: 'Driving', t: 'Licence B' }] },
  ];
}
const PI = { name: NAME, communication: { written: true } };

test('marginMain: tools to main (inline, after experience), one personal block, sources off', () => {
  const r = AF.apply(cv(), { lang: 'en', name: NAME, personalInfo: PI, marginMain: true });
  const ids = r.sections.filter((s) => s.on !== false).map((s) => s.id + ':' + s.loc);
  assert.deepEqual(ids.slice(0, 4), ['profile:main', 'experience:main', 'tools:main', 'personal:main']);
  const tools = r.sections.find((s) => s.id === 'tools');
  assert.equal(tools.flow, 'inline');
  const p = r.sections.find((s) => s.id === 'personal');
  assert.equal(p.title, 'PERSONAL, AVAILABILITY & REFERENCES');
  assert.equal(p.type, 'rich_block');
  assert.equal(p.leadColon, true);
  assert.deepEqual(p.items.map((i) => i.b), ['Volunteer', 'Interests', 'Communication', 'Availability', 'References']);
  assert.equal(p.items[4].t, 'Marta Hyllevang, Head of Storage Operations, Northfield Cooperative · Sören Hill, Logistics Director');
  assert.equal(p.items[3].t, 'Copenhagen; full time from March 2027.');
  for (const id of ['interests', 'accessibility', 'recommendations', 'additional']) {
    assert.equal(r.sections.find((s) => s.id === id).on, false, id + ' merged into the personal block');
  }
  assert.ok(r.changes.some((c) => /^personal: 5 row/.test(c)));
});

test('marginMain: Danish labels; without the flag apply() is unchanged', () => {
  const da = AF.apply(cv(), { lang: 'da', name: NAME, personalInfo: PI, marginMain: true });
  const p = da.sections.find((s) => s.id === 'personal');
  assert.equal(p.title, 'PERSONLIGT, TILGÆNGELIGHED & REFERENCER');
  assert.deepEqual(p.items.map((i) => i.b).slice(1), ['Interesser', 'Kommunikation', 'Tilgængelighed', 'Referencer']);
  const off = AF.apply(cv(), { lang: 'en', name: NAME, personalInfo: PI });
  assert.ok(!off.sections.some((s) => s.id === 'personal'));
  assert.equal(off.sections.find((s) => s.id === 'tools').loc, 'sidebar');
  assert.equal(off.sections.find((s) => s.id === 'additional').on, false, 'non-research JD hides additional (unchanged)');
  assert.equal(off.sections.find((s) => s.id === 'interests').on, true);
});

test('marginMain: placeholders and empty sources add no row; nothing to merge = no block', () => {
  const s = cv().filter((x) => !['interests', 'accessibility', 'recommendations', 'additional'].includes(x.id));
  const r = AF.marginMain(s, { lang: 'en' });
  assert.ok(!r.some((x) => x.id === 'personal'));
  assert.equal(r.find((x) => x.id === 'tools').loc, 'main');
  const ph = AF.marginMain([{ id: 'interests', loc: 'sidebar', on: true, items: [{ b: 'Interests', t: '[INTERESTS - 3 hobbies]' }] }], { lang: 'en' });
  assert.ok(!ph.some((x) => x.id === 'personal'));
});

// ── preview sidecar ──────────────────────────────────────────────────────────
function sidecar(store0 = {}) {
  const store = new Map(Object.entries(store0));
  const styles = {};
  const window = { __antcvCvLayout: () => (store.get('antcv:cvLayout') || 'margin'), AntcvAcademyFormat: AF };
  const ctx = {
    window,
    document: { readyState: 'complete', head: { appendChild(el) { styles[el.id] = el; } }, getElementById: (id) => styles[id] || null, createElement: () => ({ id: '', textContent: '' }), addEventListener() {} },
    localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null) },
    JSON, Object, Array, String, Date,
  };
  vm.createContext(ctx);
  vm.runInContext(read('antcv-margin-main-blocks.js'), ctx);
  return { window, styles, store };
}
const cols = () => { const all = cv(); return { sb: all.filter((s) => s.loc === 'sidebar'), mn: all.filter((s) => s.loc === 'main') }; };

test('paper columns: tools + personal in main after the experience, merged sources off the paper', () => {
  const { window, styles } = sidecar({ personalInfo: JSON.stringify({ personalInfo: PI }) });
  const { sb, mn } = cols();
  const out = window.__antcvPaperCols(sb, mn, 'cv');
  assert.deepEqual(out.main.map((s) => s.id), ['profile', 'experience', 'tools', 'personal']);
  assert.deepEqual(out.sidebar.map((s) => s.id), ['languages']);
  const tools = out.main[2];
  assert.equal(tools.loc, 'main');
  assert.equal(tools.flow, 'inline');
  assert.equal(tools.items, sb.find((s) => s.id === 'tools').items, 'the stored rows (edit paths) are kept');
  assert.equal(window.__antcvPaperCols(sb, mn, 'cv'), out, 'memo by list identity');
  const css = styles['antcv-margin-main-blocks-css'].textContent;
  assert.match(css, /\[data-sid="tools"\] > p\[data-antcv-row-path\]\{display:inline !important/);
  assert.match(css, /::before\{content:" \\00B7  "/);
  assert.match(css, /\[data-sid="personal"\]\{pointer-events:none;\}/);
});

test('paper columns: null for CL, two_column / linear, the kill switch and academy-format off', () => {
  const { sb, mn } = cols();
  assert.equal(sidecar().window.__antcvPaperCols(sb, mn, 'cl'), null);
  assert.equal(sidecar({ 'antcv:cvLayout': 'two_column' }).window.__antcvPaperCols(sb, mn, 'cv'), null);
  assert.equal(sidecar({ 'antcv:cvLayout': 'linear' }).window.__antcvPaperCols(sb, mn, 'cv'), null);
  assert.equal(sidecar({ 'antcv:disable-margin-main-blocks': '1' }).window.__antcvPaperCols(sb, mn, 'cv'), null);
  assert.equal(sidecar({ 'antcv:disable-academy-format': '1' }).window.__antcvPaperCols(sb, mn, 'cv'), null);
});

test('wiring: one paper hook in app.js + app.src.js, docx client forwards flow + kill, load order', () => {
  const app = read('app.js');
  const hook = '"cv"===Xt?((__z=Zi,__q=Qi)=>{const __pc=window.__antcvPaperCols?window.__antcvPaperCols(__z,__q,Xt):null,Zi=__pc?__pc.sidebar:__z,Qi=__pc?__pc.main:__q;const e=Qi.find(';
  assert.equal(app.split(hook).length - 1, 1);
  assert.equal(app.split('__antcvPaperCols').length - 1, 2);
  new vm.Script(app, { filename: 'app.js' });   // parses (no duplicate declaration in the IIFE)
  const src = read('app.src.js');
  assert.equal(src.split('window.__antcvPaperCols ? window.__antcvPaperCols(__z, __q, Lt) : null').length - 1, 1);
  const dc = read('antcv-docx-client.js');
  assert.match(dc, /\.\.\.\(s\.flow === 'inline' \? \{ flow: 'inline' \} : \{\}\)/);
  assert.match(dc, /marginMain: _marginMainOn\(\)/);
  assert.match(dc, /localStorage\.getItem\('antcv:disable-margin-main-blocks'\) !== '1'/);
  const index = read('index.html');
  const a = index.indexOf('antcv-academy-format.js?v='), b = index.indexOf('antcv-margin-main-blocks.js?v=');
  assert.ok(a > 0 && b > a, 'sidecar after academy-format');
  assert.match(index, /<script src="antcv-margin-main-blocks\.js\?v=[^"]+" defer><\/script>/);
});
