// chatbot-apply-scope.test.mjs — CHATBOT-APPLY-SCOPE-001 (cloud routine 2026-12-24)
//
// The preview AI edit (405) replaced the FIRST match in the whole bundle, CV before CL and
// layout fields included: selecting "main" rewrote a section's `loc`, a phrase that also
// sat in an earlier section changed that one, and an edit in the letter changed the CV.
// The Ask AI panel (440) had the same field walk, and its Undo of a deletion searched for
// an empty string, which matched the section id.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const P405 = readFileSync(new URL('../../antcv-preview-chatbot-405.js', import.meta.url), 'utf8');
const P440 = readFileSync(new URL('../../antcv-doc-chatbot-440.js', import.meta.url), 'utf8');

function load(src, sections, doc = 'cv') {
  const store = new Map([['sections', JSON.stringify(sections)], ['doc', JSON.stringify(doc)]]);
  const win = {
    console: { debug() {}, log() {}, info() {}, warn() {}, error() {} },
    localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => { store.set(k, String(v)); }, removeItem: (k) => { store.delete(k); } },
    document: { readyState: 'complete', addEventListener() {}, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, body: { appendChild() {} }, documentElement: {} },
    requestAnimationFrame() { return 0; }, setTimeout() { return 0; }, clearTimeout() {},
    MutationObserver: function () { this.observe = () => {}; },
    CustomEvent: class extends Event { constructor(t, o) { super(t); this.detail = o && o.detail; } },
    addEventListener() {}, dispatchEvent() { return true; },
  };
  win.window = win;
  vm.createContext(win);
  vm.runInContext(src, win);
  return { win, read: () => JSON.parse(store.get('sections')) };
}

const DOCS = () => ({
  cv: [
    { id: 'profile', title: 'PROFILE', loc: 'main', on: true, type: 'rich_block', items: [{ b: '', t: 'Quality lead who managed supplier audits.' }] },
    { id: 'extra', title: 'EXTRA', loc: 'main', on: true, type: 'rich_block', items: [{ b: '', t: 'The main task was that I managed supplier audits in Aarhus.' }, { b: '', t: 'I also managed supplier audits in Malmo.' }], rowAlign: { 'items.0': 'justify' } },
  ],
  cl: [{ id: 'opening', title: 'Opening', loc: 'main', type: 'rich_block', items: [{ b: '', t: 'At Acme I managed supplier audits every month.' }] }],
});

const locate = (doc, sid, target, ctx) => {
  const b = DOCS();
  const h = load(P405, b).win.AntcvPreviewChatbot._locateSelection(b, doc, sid, target, ctx);
  return h && h.parent[h.key];
};

test('405: the selected section and line win over an earlier match', () => {
  assert.equal(locate('cv', 'extra', 'managed supplier audits', 'I also managed supplier audits in Malmo.'), 'I also managed supplier audits in Malmo.');
});

test('405: an edit in the letter never reaches the CV', () => {
  assert.match(locate('cl', 'opening', 'managed supplier audits', ''), /At Acme/);
  assert.equal(locate('cl', 'opening', 'Quality lead', ''), null);
});

test('405: layout fields are never a match', () => {
  assert.match(locate('cv', 'extra', 'main', ''), /^The main task/);
  assert.equal(locate('cv', 'extra', 'justify', ''), null);
  assert.equal(locate('cv', 'profile', 'rich_block', ''), null);
});

test('405: an ambiguous selection is refused, not guessed', () => {
  assert.equal(locate('cv', 'extra', 'managed supplier audits', ''), null);
  assert.equal(locate('cv', null, 'managed supplier audits', ''), null);
});

test('405: a line rendered with no-break spaces and bold marks still matches', () => {
  const b = { cv: [{ id: 'a', items: [{ t: 'One **lead** time cut.' }, { t: 'Two lead time cuts.' }] }] };
  const h = load(P405, b).win.AntcvPreviewChatbot._locateSelection(b, 'cv', 'a', 'lead', 'One lead time\u00a0cut.');
  assert.equal(h.parent[h.key], 'One **lead** time cut.');
});

test('405: the selected occurrence is replaced and "$" stays literal', () => {
  const r = load(P405, DOCS()).win.AntcvPreviewChatbot._replaceNth;
  assert.equal(r('cost and cost', 'cost', 1, 'US$& spend'), 'cost and US$& spend');
  assert.equal(r('no match', 'cost', 0, 'x'), null);
});

test('440: apply skips layout fields', () => {
  const { win, read } = load(P440, DOCS());
  assert.equal(typeof win.AntcvDocChatbot._applyEdit({ sid: 'extra', find: 'main', replace: 'key' }), 'function');
  assert.equal(read().cv[1].loc, 'main');
  assert.match(read().cv[1].items[0].t, /^The key task/);
  assert.equal(win.AntcvDocChatbot._applyEdit({ sid: 'profile', find: 'main', replace: 'key' }), null);
});

test('440: undo of a deletion restores the document exactly', () => {
  const { win, read } = load(P440, DOCS());
  const undo = win.AntcvDocChatbot._applyEdit({ sid: 'extra', find: ' in Malmo', replace: '' });
  assert.equal(read().cv[1].items[1].t, 'I also managed supplier audits.');
  assert.equal(undo(), true);
  assert.deepEqual(read(), DOCS());
});

test('440: undo hits the edited line when the new text also occurs earlier; "$" stays literal', () => {
  const { win, read } = load(P440, DOCS());
  const undo = win.AntcvDocChatbot._applyEdit({ sid: 'extra', find: 'Malmo', replace: 'Aarhus' });
  assert.equal(undo(), true);
  assert.deepEqual(read(), DOCS());
  win.AntcvDocChatbot._applyEdit({ sid: 'profile', find: 'audits', replace: "$' $$" });
  assert.equal(read().cv[0].items[0].t, "Quality lead who managed supplier $' $$.");
});

test('both files carry the same layout-field list', () => {
  const re = /var STRUCT_KEY = .*;/;
  assert.equal(P405.match(re)[0], P440.match(re)[0]);
});
