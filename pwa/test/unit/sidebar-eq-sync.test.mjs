// sidebar-eq-sync.test.mjs
// ============================================================
// PREVIEW-PAGE2-JUMP-001 (owner 2026-12-24, "the preview has page 2 jumping"): a re-mounted page-row sidebar
// took the 329 stylesheet's A4 min-height until equalize's 60 ms timer fired, so page 2 painted ~85 px low and
// then snapped up. antcv-sidebar-fill-equalize-227.js now sizes a sidebar it has never reconciled inside the
// MutationObserver callback (before paint). The browser check is pwa/test/diag-page2-jump.mjs (P2KILL=1 is the
// negative control). This file pins the wiring.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PWA = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (f) => fs.readFileSync(path.join(PWA, f), 'utf8');
const SRC = read('antcv-sidebar-fill-equalize-227.js');
const INDEX = read('index.html');

test('equalize sidecar is loaded by index.html at its own VERSION', () => {
  const v = (SRC.match(/var VERSION = '([^']+)'/) || [])[1];
  assert.ok(v, 'VERSION constant present');
  assert.ok(INDEX.includes('antcv-sidebar-fill-equalize-227.js?v=' + v), 'index.html ?v matches the sidecar VERSION');
});

test('a never-sized sidebar is equalized synchronously in the observer callback', () => {
  assert.match(SRC, /function freshSidebar\(\)/);
  assert.match(SRC, /:not\(\[data-antcv-eq-h\]\)/, 'fresh = no data-antcv-eq-h stamp');
  assert.match(SRC, /if \(!window\.__antcvEditing && freshSidebar\(\)\) \{ clearTimeout\(t\); equalize\(\); return; \}/);
});

test('the sync path keeps the edit freeze and has a kill switch', () => {
  assert.match(SRC, /antcv:disable-eq-sync/);
  // EDIT-FREEZE-001 still defers the debounced pass while a field is focused
  assert.match(SRC, /if \(window\.__antcvEditing\) \{ __freezePending = true; return; \}/);
});

test('every sized sidebar carries the stamp the fresh check reads', () => {
  const stamps = SRC.match(/side\.setAttribute\('data-antcv-eq-h'/g) || [];
  assert.ok(stamps.length >= 2, 'both the multi-page and the single-page branch stamp data-antcv-eq-h');
});
