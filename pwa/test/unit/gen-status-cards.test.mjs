// gen-status-cards.test.mjs — GEN-STATUS-CARDS-001 (owner 2026-12-26: "the boxes in the generation screen need to be
// modernised"). The live-preview cards on the generating screen take their state from one status object set at the
// start of a run and one set at completion. Both used "publications" while the skeleton id is "pubs", and had no
// entry for recommendations / languages / interests / accessibility and the letter's role_view, so those cards read "queued" for the whole run.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PWA = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const APP = fs.readFileSync(path.join(PWA, 'app.js'), 'utf8');
const SRC = fs.readFileSync(path.join(PWA, 'app.src.js'), 'utf8');

// every section id of the skeleton builder (window.__antcvTemplateSections)
const start = SRC.indexOf('me = (window.__antcvTemplateSections = (e) => {');
const end = SRC.indexOf("    }),", start);
const SKELETON = [...new Set([...SRC.slice(start, end).matchAll(/"?id"?: ?"([a-z_]+)"/g)].map((m) => m[1]))];

function statusObject(state) {
  const m = APP.match(new RegExp('\\{profile:"' + state + '",work_style:"' + state + '",core_comp:"' + state + '"[^}]*\\}'));
  assert.ok(m, 'status object for ' + state);
  return Object.keys(Function('return ' + m[0])());
}

test('the skeleton ids are found (guard for the parser above)', () => {
  for (const id of ['profile', 'pubs', 'recommendations', 'languages', 'interests', 'accessibility', 'who', 'closure', 'role_view']) assert.ok(SKELETON.includes(id), id);
});

for (const state of ['working', 'done']) {
  test(`the "${state}" status object covers every skeleton section id`, () => {
    const keys = statusObject(state);
    const missing = SKELETON.filter((id) => !keys.includes(id));
    assert.deepEqual(missing, []);
    assert.ok(keys.includes('proof_points'));
  });
}

test('app.src.js mirrors the app.js edit', () => {
  assert.equal(SRC.split('GEN-STATUS-CARDS-001').length - 1, 2);
  assert.match(SRC, /publications: "working",[\s\S]{0,400}pubs: "working",/);
  assert.match(SRC, /publications: "done",[\s\S]{0,400}pubs: "done",/);
});
