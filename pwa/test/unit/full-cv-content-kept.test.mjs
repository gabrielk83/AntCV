// EXPORT-FULL-CV-001 (owner 2027-01-01): a full CV lost a degree and tools rows before it reached the page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const normSrc = await readFile(new URL('../../antcv-sections-normalize-415.js', import.meta.url), 'utf8');
const from = normSrc.indexOf('function dedupeEducation(cv) {');
const body = normSrc.slice(from, normSrc.indexOf('\n  }\n', from) + 4);
const dedupe = new Function(body + '; return dedupeEducation;')();
const edu = (items) => { const r = dedupe([{ id: 'education', items }]); return (r ? r[0].items : items).map((i) => i.deg); };

test('EDU-SECOND-DEGREE-001: two degrees of the same kind in different subjects both stay (EN, DA)', () => {
  const en = [{ deg: 'B.Sc. in Physics', sch: 'DTU' }, { deg: 'B.Sc. in Electronics', sch: 'DTU' }];
  assert.deepEqual(edu(en), en.map((i) => i.deg));
  const da = [{ deg: 'B.Sc. i fysik', sch: 'DTU' }, { deg: 'B.Sc. i økonomi', sch: 'DTU' }, { deg: 'B.Sc. i kemi & B.Sc. i matematik', sch: 'DTU' }];
  assert.deepEqual(edu(da), da.map((i) => i.deg));
  const gpa = [{ deg: 'B.Sc. in Physics', sch: 'DTU', gpa: '10.2' }, { deg: 'B.Sc. in Electronics', sch: 'DTU' }];
  assert.deepEqual(edu(gpa), gpa.map((i) => i.deg));
});

test('EDU-SECOND-DEGREE-001: the twins the pass was written for still go', () => {
  const items = [
    { deg: 'MBA', sch: 'CBS', gpa: '11' }, { deg: 'MBA', sch: 'CBS' },
    { deg: 'M.Sc. in Electrical Engineering', sch: 'TAU', gpa: '90' }, { deg: 'M.Sc. Electrical Engineering', sch: 'TAU' },
    { deg: 'B.Sc. Physics', sch: 'TAU' }, { deg: 'B.Sc. Physics & B.Sc. Electrical Engineering', sch: 'TAU' }, { deg: 'B.Sc. Electrical and Electronic Engineering', sch: 'TAU' },
    { deg: 'FVU Dansk', sch: 'KVUC' }];
  assert.deepEqual(edu(items), ['MBA', 'M.Sc. Electrical Engineering', 'B.Sc. Physics & B.Sc. Electrical Engineering', 'FVU Dansk']);
});

const toolsSrc = await readFile(new URL('../../antcv-tools-corecomp-dedup.js', import.meta.url), 'utf8');
function hiddenRows(rows, items) {
  const store = new Map([['sections', JSON.stringify({ cv: [{ id: 'core_comp', rows: [['Focus Area', 'Expertise']].concat(rows) }, { id: 'tools', items }] })]]);
  const sb = { window: { addEventListener() {}, dispatchEvent() {} }, localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) }, setTimeout: () => 0, console: { log() {}, warn() {} }, CustomEvent: function () {} };
  vm.createContext(sb); vm.runInContext(toolsSrc, sb); sb.window.AntcvToolsCoreCompDedup.run();
  return Object.keys(JSON.parse(store.get('sections')).cv[1].hidden || {}).map(Number);
}
test('TOOLS-ONE-WORD-001: a one-word tools label inside a longer competency label stays when it lists its own tools', () => {
  assert.deepEqual(hiddenRows([['Test og måling', 'Opstillinger, protokoller og rapporter'], ['Product data', 'Specifications and price basis']],
    [{ b: 'Måling', t: 'LabVIEW, oscilloskop, spektrometer' }, { b: 'Product', t: 'PIM, Salsify, Akeneo' }]), []);
});
test('TOOLS-ONE-WORD-001: a row that repeats the competency is still hidden', () => {
  assert.deepEqual(hiddenRows([['Validation and compliance', 'Protocols, verification, regulatory reporting']],
    [{ b: 'Validation', t: 'verification protocols, regulatory reporting' }, { b: 'Compliance, validation', t: 'anything' }]), [0, 1]);
});
