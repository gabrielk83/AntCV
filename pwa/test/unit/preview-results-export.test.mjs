// PREVIEW-RESULTS-EXPORT-001 (row 160, owner 2026-12-29 "Match the export"): the roles adapter draws the Results
// lines the export computes and hides the bullet that became the Results line. Real adapter, real applyOutcomesMode.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const adapterSrc = await readFile(new URL('../../antcv-roles-richblock-adapter.js', import.meta.url), 'utf8');
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const { applyOutcomesMode } = await import('../../antcv-docx-client.js');

const ROLES = [
  { id: 'a', title: 'Lead', company: 'One', years: '2020 - 2024', on: true, bullets: ['Ran the weekly board.', 'Cut lead time from 40 to 12 days in production.', 'Wrote the test plan.'] },
  { id: 'b', title: 'Engineer', company: 'Two', years: '2015 - 2020', on: true, bullets: ['Built the bench.', 'Kept the records.'], results: 'Stored line stays.' },
];
function load(roles, extra) {
  store.clear();
  store.set('sections', JSON.stringify({ cv: [
    { id: 'outcomes', title: 'SELECTED OUTCOMES', type: 'bullets', on: true, items: [{ b: 'Zebra', t: 'lantern unrelated' }] },
    { id: 'experience', type: 'experience', on: true, roles },
  ] }));
  store.set('outcomesMode', '"results"');
  store.set('antcv:lastJdText', 'hardware engineer wanted');
  Object.entries(extra || {}).forEach(([k, v]) => store.set(k, v));
  const win = { localStorage: globalThis.localStorage, AntcvApplyOutcomesMode: applyOutcomesMode, console };
  win.window = win;
  vm.runInNewContext(adapterSrc, win);
  return { win, A: win.AntcvRolesRichBlock };
}
const plain = (x) => JSON.parse(JSON.stringify(x));
const rows = (sec) => plain(sec.items.filter((i) => !i.roleHead).map((i) => [i._key, i.b ? i.b + ' ' + i.t : i.t]));

test('a derived Results line is drawn and its source bullet is not', () => {
  const { A } = load(ROLES);
  const got = rows(A.adapt({ type: 'experience', roles: ROLES }));
  assert.deepEqual(got.filter(([k]) => k.startsWith('roles.0')), [
    ['roles.0.bullets.0', 'Ran the weekly board.'],
    ['roles.0.bullets.2', 'Wrote the test plan.'],
    ['roles.0.results', 'Results: Cut lead time from 40 to 12 days in production.'],
  ]);
  assert.ok(got.some(([k, t]) => k === 'roles.1.results' && t === 'Results: Stored line stays.'));
});

test('one role drawn alone (a page-2 part) keeps its own Results and its own indices', () => {
  const { A } = load(ROLES);
  const got = rows(A.adapt({ type: 'experience', roles: [ROLES[0]] }));
  assert.equal(got.length, 3);
  assert.equal(got[2][0], 'roles.0.results');
});

test('unsaved role text wins over the stored copy', () => {
  const { A } = load(ROLES);
  const edited = { ...ROLES[0], bullets: ['Ran the weekly board.', 'Cut lead time from 40 to 9 days in production.', 'Wrote the test plan.'] };
  const got = rows(A.adapt({ type: 'experience', roles: [edited, ROLES[1]] }));
  assert.ok(got.some(([, t]) => /40 to 9 days/.test(t)));
  assert.ok(!got.some(([, t]) => /40 to 12 days/.test(t)));
});

test('duplicate ids fall back to the role line, never to another role', () => {
  const twins = [{ ...ROLES[0], id: 'x' }, { ...ROLES[1], id: 'x' }];
  const { A } = load(twins);
  const got = rows(A.adapt({ type: 'experience', roles: [twins[1]] }));
  assert.deepEqual(got[got.length - 1], ['roles.0.results', 'Results: Stored line stays.']);
});

test('the label follows the CV language, as in the export', () => {
  const da = [{ id: 'a', title: 'Leder', company: 'En', years: '2020', on: true, bullets: ['x'], results: 'Færre fejl.' }];
  const { A } = load(da, { language: '"da"' });
  assert.ok(rows(A.adapt({ type: 'experience', roles: da })).some(([, t]) => t === 'Resultater: Færre fejl.'));
});

test('editor, raw callers, section mode, kill switch and a missing export function keep the stored roles', () => {
  const all = [['roles.0.bullets.0', ROLES[0].bullets[0]], ['roles.0.bullets.1', ROLES[0].bullets[1]], ['roles.0.bullets.2', ROLES[0].bullets[2]]];
  const role0 = (sec) => rows(sec).filter(([k]) => k.startsWith('roles.0'));
  const sec = { type: 'experience', roles: ROLES };
  let { A } = load(ROLES);
  assert.deepEqual(role0(A.adapt(sec, { forEditor: true })), all);
  assert.deepEqual(role0(A.adapt(sec, { raw: true })), all);
  assert.deepEqual(role0(load(ROLES, { outcomesMode: '"section"' }).A.adapt(sec)), all);
  assert.deepEqual(role0(load(ROLES, { 'antcv:disable-preview-results': '1' }).A.adapt(sec)), all);
  const l = load(ROLES); delete l.win.AntcvApplyOutcomesMode;
  assert.deepEqual(role0(l.A.adapt(sec)), all);
});

test('nothing is mutated, and an edit on the label never lands in the Results text', () => {
  const { A } = load(ROLES);
  const before = JSON.stringify(ROLES), raw = store.get('sections');
  const sec = A.adapt({ type: 'experience', roles: ROLES });
  assert.equal(JSON.stringify(ROLES), before);
  assert.equal(store.get('sections'), raw);
  const i = sec.items.findIndex((x) => x._results);
  assert.deepEqual(plain(A.rolesPathFor(sec, i, 't')), ['roles', 0, 'results']);
  assert.deepEqual(plain(A.rolesPathFor(sec, i, 'b')), ['roles', 0, 'resultsLabel']);
});
