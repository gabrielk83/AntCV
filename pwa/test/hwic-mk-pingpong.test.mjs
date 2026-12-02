/* HWIC-MK-PINGPONG-001 regression guard (desktop nightly 2026-12-02).
 *
 * antcv-hwic-to-rich-block-760.js and antcv-cl-text-cleanup.js both decide which HOW I WOULD
 * CONTRIBUTE rows carry a bullet marker. cl-text-cleanup (CL-V5-CONTRIB-3-CLOSE-001) treats a
 * first row whose bold lead names the section ("How I would contribute") as the intro and
 * un-marks it, plus the closing row when the section has 5+ rows. 760 only accepted a first row
 * ending in ":" as the intro and re-marked both. An intro sentence ending in "." made them flip
 * mk on every antcv:sections-updated, ~30 writes a second each, with no end.
 *
 * Loads both REAL sidecars in one vm with a shared localStorage and an event bus that re-runs
 * each listener synchronously, then asserts the pair reaches a fixed point (a bounded number
 * of writes) and the marker layout is the owner's locked shape.
 *
 * Run:  node --test pwa/test/hwic-mk-pingpong.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const HWIC = fs.readFileSync(new URL('../antcv-hwic-to-rich-block-760.js', import.meta.url), 'utf8');
const CLEAN = fs.readFileSync(new URL('../antcv-cl-text-cleanup.js', import.meta.url), 'utf8');

function boot(items) {
  const store = new Map([['sections', JSON.stringify({ cv: [], cl: [
    { id: 'contribute', title: 'HOW I WOULD CONTRIBUTE', loc: 'main', on: true, type: 'rich_block', items, headlineOff: true },
  ] })]]);
  let writes = 0;
  const localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { if (k === 'sections') writes++; store.set(k, String(v)); },
    removeItem: (k) => store.delete(k),
  };
  const listeners = {};
  const window = {
    addEventListener: (t, fn) => { (listeners[t] = listeners[t] || []).push(fn); },
    dispatchEvent: () => true,          // bus is driven by the loop below, not re-entrantly
  };
  const ctx = { window, localStorage, console: { log() {}, info() {}, debug() {}, warn() {} },
    CustomEvent: function (type, init) { this.type = type; this.detail = init && init.detail; },
    setTimeout: () => 0, JSON, Object, Array, String, Number, RegExp, Math };
  vm.createContext(ctx);
  vm.runInContext(HWIC, ctx);
  vm.runInContext(CLEAN, ctx);
  const read = () => JSON.parse(store.get('sections')).cl[0];
  // Alternate the two runs like the live event ping-pong; stop at the first quiet round.
  let rounds = 0;
  for (; rounds < 40; rounds++) {
    const before = writes;
    window.AntcvHwicToRichBlock.run();
    window.AntcvClTextCleanup.run();
    if (writes === before) break;
  }
  return { rounds, writes, sec: read() };
}

const mk = (sec) => sec.items.map((r) => !!r.mk);

test('period-ended intro with a "contribute" lead converges, intro + closing unmarked', () => {
  const r = boot([
    { b: 'How I would contribute', t: 'In the first quarter I would focus on three things.', mk: true },
    { b: 'Ship the Q3 dashboard', t: 'within the first 60 days', mk: true },
    { b: '', t: 'Cut the regression suite runtime', mk: true },
    { b: '', t: 'Document the on-call runbook', mk: true },
    { b: 'Goal', t: 'The team gains a faster release cycle and a calmer on-call.', mk: true },
  ]);
  assert.ok(r.rounds < 5, `no fixed point after ${r.rounds} rounds (${r.writes} writes)`);
  assert.deepEqual(mk(r.sec), [false, true, true, true, false]);
});

test('4-row section (lead + 3 bullets, no closing) keeps the third bullet marked', () => {
  const r = boot([
    { b: 'How I would contribute', t: 'In my first months I would do three things.', mk: false },
    { b: 'Map the change flows', t: 'across the three sites', mk: true },
    { b: 'Set up KPI reporting', t: 'for the release train', mk: true },
    { b: 'Run the audit prep', t: 'with the quality team', mk: true },
  ]);
  assert.ok(r.rounds < 5, `no fixed point after ${r.rounds} rounds (${r.writes} writes)`);
  assert.deepEqual(mk(r.sec), [false, true, true, true]);
});

test('colon lead-in (original 760 rule) is unchanged', () => {
  const r = boot([
    { b: '', t: 'In the first quarter I would focus on:', mk: true },
    { b: 'Ship the Q3 dashboard', t: 'within the first 60 days', mk: true },
    { b: '', t: 'Cut the regression suite runtime', mk: true },
    { b: '', t: 'The team gains a faster release cycle.', mk: true },
  ]);
  assert.ok(r.rounds < 5, `no fixed point after ${r.rounds} rounds (${r.writes} writes)`);
  assert.deepEqual(mk(r.sec), [false, true, true, false]);
});

test('plain bullet list (no intro) keeps every marker', () => {
  const r = boot([
    { b: 'Ship the Q3 dashboard', t: 'within the first 60 days', mk: true },
    { b: '', t: 'Cut the regression suite runtime', mk: true },
    { b: '', t: 'Document the on-call runbook', mk: true },
  ]);
  assert.ok(r.rounds < 5);
  assert.deepEqual(mk(r.sec), [true, true, true]);
});
