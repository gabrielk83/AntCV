// diagrams-default.test.mjs — DIAGRAMS-DEFAULT-001 (owner 2026-12-24: "the AntCV with diagrams is supported by
// default in generated CVs and cover letters"). The CV cycle row (CV-CYCLE-001), its SVG, the stored-CV edit, the
// no-number guard, the auto insert after generation, the page-2-full switch-off, the export PNG and the worker.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const D = require('../../antcv-letter-diagram.js');
const DD = require('../../antcv-diagrams-default.js');
const read = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const worker = readFileSync(new URL('../../../workers/docx-worker/src/index.js', import.meta.url), 'utf8');

const CYCLE = { b: 'Cycle: Accuracy', t: 'Observe (walk the floor with the shift leads) → Plan (slotting agreed early) → Pilot (scanner routine on one aisle) → Measure (picking errors down 30%) → Scale (same routine on all shifts) | every pick counted once', dg: 'cycle' };
const CASES = [CYCLE, { b: 'Cyklus: Brugerne', t: 'Lyt (a) → Byg (b) → Mål (c)', dg: 'cycle' }, { b: 'Cycle: x', t: 'A → B → C' },
  { b: 'Cykel: x', t: 'A → B → C' }, { b: 'Arbetsflöde: x', t: 'A → B → C' }, { b: 'Ciclo: x', t: 'A → B → C' }, { b: 'Ciclo: x', t: 'A → B → C', dg: 'cycle' }];

test('parse: cycle rows (dg or lead), Swedish leads; Spanish "Ciclo" stays a loop without dg', () => {
  const m = D.parse(CYCLE);
  assert.equal(m.kind, 'cycle'); assert.equal(m.name, 'Accuracy'); assert.equal(m.note, 'every pick counted once'); assert.equal(m.steps.length, 5);
  assert.equal(D.parse(CASES[2]).kind, 'cycle'); assert.equal(D.parse(CASES[3]).kind, 'cycle'); assert.equal(D.parse(CASES[4]).kind, 'flow');
  assert.equal(D.parse(CASES[5]).kind, 'loop'); assert.equal(D.parse(CASES[6]).kind, 'cycle');
  assert.deepEqual(D.parse(D.toText(m, 'da')), m, 'toText round-trips a cycle');
  assert.equal(D.toText(m, 'da').b, 'Cyklus: Accuracy');
});

test('the docx-worker parser agrees on every cycle case', () => {
  const a = worker.indexOf('const LD_LEADS = {'), b = worker.indexOf('function ldTint(');
  // eslint-disable-next-line no-new-func
  const parse = new Function('__name', worker.slice(a, b) + '; return parseLetterDiagram;')((f) => f);
  for (const c of CASES) assert.deepEqual(parse(c), D.parse(c), JSON.stringify(c));
});

test('a cycle row is never the letter diagram: findIn / missing ignore it', () => {
  const cl = [{ id: 'bring', type: 'rich_block', on: true, items: [{ b: 'What I bring', t: 'proof:' }, CYCLE] }, { id: 'why', type: 'rich_block', on: true, items: [{ t: 'Real text.' }] }, { id: 'opening', type: 'rich_block', on: true, items: [{ t: 'Real.' }] }];
  assert.equal(D.findIn(cl), null);
  assert.ok(D.missing(cl));
});

test('splitTwo keeps NO-ORPHAN-001 inside a card: never one word alone, a 2nd line >= 60 % when it can', () => {
  for (const t of ['Users and customers: interviews, demos', 'Small steps, reviewed with the team', 'Tests and reviews against the need',
    'Scanner routine on one aisle', 'Picking errors down 30%', 'Walk the floor with the shift leads', 'Lessons fed into the next round']) {
    const [a, b] = DD.splitTwo(t, 24);
    assert.equal((a + ' ' + b).trim(), t.replace(/\s+/g, ' '), 'nothing lost: ' + t);
    if (b) { assert.ok(b.split(' ').length >= 2, 'one-word 2nd line: ' + t); assert.ok(a.length <= 28 && b.length <= 28, 'fits: ' + t); }
  }
  assert.deepEqual(DD.splitTwo('Short one', 24), ['Short one', '']);
});

test('cycleSvg: one card + badge per step, a hub, arrows between cards, escaped text, brand accent', () => {
  const m = D.parse({ ...CYCLE, b: 'Cycle: R&D <x>' });
  const svg = DD.cycleSvg(m, { accent: '#C8102E' });
  assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'));
  assert.equal((svg.match(/rx="14"/g) || []).length, 10, 'card + shadow per step');
  assert.equal((svg.match(/ A\d/g) || []).length, 5, 'five ring arrows');
  assert.ok(svg.includes('R&amp;D &lt;x&gt;')); assert.ok(!svg.includes('<x>'));
  assert.ok(/fill="#c8102e"/i.test(svg), 'accent colour');
  assert.ok(!/[–—]/.test(svg));
});

test('render: an <img> of the SVG with aria text and the row path; null for a letter row or the kill switch', () => {
  const R = { createElement: (t, p, ...k) => ({ t, props: p || {}, kids: k }) };
  globalThis.AntcvDiagramsDefault = DD;
  try {
    const n = D.render(R, { accent: '#00746E' }, CYCLE, 2);
    assert.equal(n.props['data-antcv-cv-cycle'], '1'); assert.equal(n.props['data-antcv-row-path'], 'items.2');
    assert.match(n.props['aria-label'], /^Cycle: Accuracy\. 1 Observe/);
    assert.match(n.kids[0].props.src, /^data:image\/svg\+xml;charset=utf-8,/);
    assert.equal(D.isDiagramRow(CYCLE), true);
    globalThis.localStorage = { getItem: (k) => (k === 'antcv:disable-cv-cycle' ? '1' : null) };
    assert.equal(D.render(R, {}, CYCLE, 0), null); assert.equal(D.isDiagramRow(CYCLE), false);
  } finally { delete globalThis.localStorage; delete globalThis.AntcvDiagramsDefault; }
});

test('putCycle appends cv_cycle as the last main block once; findCycle finds it; a broken model writes nothing', () => {
  const cv = [{ id: 'profile', type: 'rich_block', loc: 'main', items: [{ t: 'x' }] }, { id: 'tools', type: 'rich_block', loc: 'sidebar', items: [] }];
  const d = DD.defaults('en');
  const out = DD.putCycle(cv, d.model, 'en', d.head);
  assert.equal(out.length, 3); assert.equal(out[2].id, 'cv_cycle'); assert.equal(out[2].loc, 'main'); assert.equal(out[2].auto, true);
  assert.equal(out[2].title, 'HOW I WORK: THE DELIVERY CYCLE', 'upper case like every CV section title');
  assert.equal(D.parse(out[2].items[0]).kind, 'cycle');
  assert.equal(out[0], cv[0], 'other sections are the same objects');
  assert.equal(DD.putCycle(out, d.model, 'en'), out, 'one cycle per CV');
  assert.ok(DD.findCycle(out));
  assert.equal(DD.putCycle(cv, { steps: [{ label: 'A' }] }, 'en'), cv);
  for (const lg of ['en', 'da', 'sv']) assert.ok(!/\d/.test(JSON.stringify(DD.defaults(lg))), 'no number in the ' + lg + ' default');
});

test('numbersOk: a number counts only when the CV or the ad holds it', () => {
  assert.ok(DD.numbersOk({ d: 'errors down 30%' }, 'cut picking errors 30% with scanners'));
  assert.ok(DD.numbersOk({ d: '3,400 requirements' }, 'verified ~3400 requirements'));
  assert.ok(!DD.numbersOk({ d: 'saved 1200 hours' }, 'cut picking errors 30%'));
});

test('ask: no LLM or no job ad -> the letter template and the delivery-cycle default', async () => {
  const store = new Map([['language', 'en']]);
  globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null) };
  try {
    const r = await DD.ask({ cv: [], cl: [] }, true, true);
    assert.equal(r.msg, 'template'); assert.equal(r.letter.kind, 'flow'); assert.equal(r.cycle.kind, 'cycle');
  } finally { delete globalThis.localStorage; }
});

test('ask: an LLM answer with an invented number keeps the default for that diagram only', async () => {
  const store = new Map([['language', 'en'], ['antcv:lastJdText', 'Warehouse coordinator for seasonal peaks. '.repeat(6)], ['meta', '{"role":"Coordinator","company":"X"}']]);
  globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null) };
  globalThis.__antcvLLM = async (_m, sys) => {
    assert.match(sys, /use only numbers that appear in the CV or the job ad/);
    return JSON.stringify({ letter: { kind: 'loop', name: 'Peak readiness', steps: [{ label: 'Map', detail: 'the peak flow' }, { label: 'Pilot', detail: 'one aisle' }, { label: 'Review', detail: 'with shift leads' }] },
      cycle: { hub: 'Speed', hubLine: 'gains of 75%', nodes: [{ title: 'A', detail: 'b c' }, { title: 'B', detail: 'b c' }, { title: 'C', detail: 'b c' }, { title: 'D', detail: 'b c' }] } });
  };
  // ask() races the call against a 60 s timeout and leaves that timer behind: unref it, or this file
  // stays open for a minute (RUN-TESTS-FORCE-EXIT-COUNT-001).
  const realTimeout = globalThis.setTimeout;
  globalThis.setTimeout = (...a) => { const t = realTimeout(...a); t.unref(); return t; };
  try {
    const r = await DD.ask({ cv: [{ id: 'profile', items: [{ t: 'cut errors 30%' }] }], cl: [] }, true, true);
    assert.equal(r.letter.kind, 'loop'); assert.equal(r.letter.name, 'Peak readiness');
    assert.equal(r.cycle.name, 'Users', '75% is not in the CV or the ad: the default stays');
  } finally { globalThis.setTimeout = realTimeout; delete globalThis.localStorage; delete globalThis.__antcvLLM; }
});

test('docx-client: cycle dg forwarded, PNGs attached before both POSTs; worker places the PNG with a table fallback', () => {
  const c = read('antcv-docx-client.js');
  assert.ok(c.includes("row.dg === 'layers' || row.dg === 'cycle'"));
  assert.equal(c.split('await attachDiagramImages(payload);').length - 1, 2, 'DOCX and PDF paths');
  assert.ok(worker.includes('function renderCvCycle(m, row, ctx, isSidebar, accentHex)'));
  assert.ok(worker.includes('if (__ld && __ld.kind === "cycle") { if (!s.noCycle) out.push(...renderCvCycle('));
  assert.ok(Number((worker.match(/var VERSION = "1\.14\.(\d+)-/) || [])[1]) >= 180, "worker at or past the cycle renderer (1.14.180)");
});

test('preflight never measures, binds or rewrites a diagram row', () => {
  const p = read('antcv-orphan-export-preflight.js');
  assert.ok(p.includes('if (it.dg || (window.AntcvLetterDiagram && window.AntcvLetterDiagram.parse(it))) return;'));
});

test('index.html loads the sidecar after the letter diagram, on the same version', () => {
  const html = read('index.html');
  const a = html.indexOf('antcv-letter-diagram.js?v='), b = html.indexOf('antcv-diagrams-default.js?v=');
  assert.ok(a > 0 && b > a);
  const va = html.slice(a).match(/\?v=([^"]+)"/)[1], vb = html.slice(b).match(/\?v=([^"]+)"/)[1];
  assert.equal(va, vb);
});

test('write discipline: the module never listens or writes on load; the browser part listens to generation-complete only', () => {
  const src = read('antcv-diagrams-default.js');
  assert.equal(src.split("addEventListener('antcv:generation-complete'").length - 1, 1);
  assert.equal(src.split("ls().setItem('sections'").length - 1, 1, 'one write site (store)');
  assert.ok(src.indexOf("module.exports = API; return;") < src.indexOf("addEventListener('antcv:generation-complete'"));
});
