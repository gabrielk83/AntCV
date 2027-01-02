// WORKBENCH-001: pure logic of the Workbench layout, plus the switch and its place in the stack.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyFields, editFound, neighbour, readMatch, replaceSection, sectionLines, sectionTitle, swapSections, textFields } from '../../../src/islands/Workbench/model.ts';

const read = (p) => readFileSync(new URL('../../../' + p, import.meta.url), 'utf8');
const profile = { id: 'profile', title: 'PROFILE', loc: 'main', on: true, type: 'text', content: 'Plans routes & <b>stores</b>.' };
const exp = { id: 'experience', title: 'EXPERIENCE', loc: 'main', on: true, type: 'experience', roles: [{ id: 'r1', title: 'Lead', company: 'Colony', years: '2019 - 2024', bullets: ['One', 'Two', 'Three'] }, { id: 'r2', title: 'Hidden', on: false, bullets: ['x'] }] };
const comp = { id: 'core', title: 'Core', loc: 'main', rows: [['A', 'B'], ['Route', 'Trail maps']] };
const tools = { id: 'tools', title: 'TOOLS', loc: 'sidebar', items: [{ b: 'Maps', t: 'Scent', bullets: [] }, { l: 'English', v: 'fluent' }] };
const all = { cv: [profile, tools, comp, exp], cl: [{ id: 'cl_opening', title: '', loc: 'body', content: 'Dear' }], rootKey: { keep: 1 } };

test('read view: text, table, roles and items, without markup, hidden roles left out', () => {
  assert.equal(sectionLines(profile)[0].t, 'Plans routes & stores.');
  assert.deepEqual(sectionLines(comp), [{ k: 'li', t: 'Trail maps', b: 'Route' }]);
  const e = sectionLines(exp).map((l) => l.t);
  assert.deepEqual(e, ['Lead', 'Colony · 2019 - 2024', 'One', 'Two', 'Three']);
  assert.deepEqual(sectionLines(tools).map((l) => l.b + '=' + l.t), ['Maps=Scent', 'English=fluent']);
  assert.equal(sectionTitle(profile), 'Profile');
  assert.equal(sectionTitle(all.cl[0]), 'Opening');
});

test('edit: structure keys are not offered, an unchanged save is identical, an emptied bullet goes', () => {
  const f = textFields(exp);
  assert.ok(!f.some((x) => ['r1', 'main', 'experience'].includes(x.value)));
  assert.deepEqual(applyFields(exp, f, f.map((x) => x.value)), exp);
  const v = f.map((x) => (x.value === 'One' || x.value === 'Three' ? '' : x.value === 'Two' ? 'Two!' : x.value));
  const next = applyFields(exp, f, v);
  assert.deepEqual(next.roles[0].bullets, ['Two!']);
  assert.deepEqual(exp.roles[0].bullets, ['One', 'Two', 'Three'], 'the original is not mutated');
  const t = textFields(comp);
  assert.equal(applyFields(comp, t, t.map((x) => (x.value === 'Trail maps' ? '' : x.value))).rows[1].length, 2, 'a table cell empties, it does not vanish');
});

test('move stays inside the column and every other key of the blob survives', () => {
  assert.equal(neighbour(all.cv, 'profile', 1), 'core', 'skips the side column');
  assert.equal(neighbour(all.cv, 'profile', -1), null);
  const s = swapSections(all, 'cv', 'profile', 'core');
  assert.deepEqual(s.cv.map((x) => x.id), ['core', 'tools', 'profile', 'experience']);
  assert.deepEqual(swapSections(s, 'cv', 'profile', 'core'), all);
  const r = replaceSection(all, 'cv', { ...profile, on: false });
  assert.deepEqual(r.rootKey, { keep: 1 });
  assert.equal(r.cv[0].on, false);
  assert.equal(r.cl, all.cl);
});

test('an edit is only offered when its text is in the section', () => {
  assert.equal(editFound(all, 'cv', 'experience', 'Two'), true);
  assert.equal(editFound(all, 'cv', 'profile', 'Two'), false);
  assert.equal(editFound(all, 'cv', 'profile', ''), false);
  assert.equal(editFound(null, 'cv', 'profile', 'x'), false);
});

test('match reads both analysis shapes', () => {
  const gen = readMatch({ fit_summary: 'Good', top_fit_points: ['Routes'], gaps: ['Forklift'] });
  assert.deepEqual([gen.summary, gen.covered[0].name, gen.open[0].name, gen.score], ['Good', 'Routes', 'Forklift', null]);
  const fit = readMatch({ summary: 'S', fit_score: 0.78, strengths: [{ skill: 'Routes', evidence: 'x' }], gaps: [{ missing: 'Forklift', jd_mention: 'on site' }], suggested_edits: [{ doc: 'cl', section_id: 'opening', preview: 'P' }, { doc: 'cv' }] });
  assert.deepEqual([fit.score, fit.open[0].note, fit.suggestions.length, fit.suggestions[0].doc], [78, 'on site', 1, 'cl']);
  assert.equal(readMatch({ fit_score: 78 }).score, 78);
  for (const bad of [null, undefined, 'x', [], { gaps: 'x', strengths: {} }]) assert.equal(readMatch(bad).has, false);
});

test('the layout is on unless someone chose classic, loads once, sits below classic dialogs, and its page rules never reach print', () => {
  const html = read('pwa/index.html');
  assert.equal(html.split('src="antcv-workbench.js?v=').length, 2);
  assert.match(read('src/islands/Workbench/bridge.ts'), /v === '1' \|\| \(v !== '0' && !navigator\.webdriver\)/);
  const css = read('src/islands/Workbench/styles.ts'), page = css.slice(css.indexOf('PAGE_CSS = `'));
  for (const z of css.matchAll(/z-index:(\d+)/g)) assert.ok(+z[1] < 2500, 'above a classic dialog: ' + z[0]);
  assert.ok(page.indexOf('@media screen{') > 0 && page.indexOf('@media screen{') < page.indexOf('body.awb-on'));
});

test('the job filter shares the Job List key and default (Archive off, session only)', () => {
  const j = read('src/islands/Workbench/Jobs.tsx');
  assert.match(j, /'antcv:jobtracker:legendFilter'/);
  assert.match(j, /KEYS\.slice\(0, 4\)/);
  assert.ok(!/localStorage\.(get|set)Item\(FILTER/.test(j));
});
