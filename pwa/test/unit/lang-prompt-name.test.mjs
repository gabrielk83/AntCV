// lang-prompt-name.test.mjs
// ============================================================
// BABEL-FISH-LANG-NAME-001 (owner 2026-07-11): the prominent generation prompt
// `LANGUAGE:` line was hardcoded to "UK English" for every non-Danish language,
// contradicting the trailing __langGenLock and letting the model drift back to
// English (the "unsolicited zh -> English content" report). The fix names the
// TRUE target via __langPromptName(code) so the prominent directive and the lock
// agree. String-level assertions on BOTH app.src.js and the deployed app.js.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const src = await readFile(new URL('../../app.src.js', import.meta.url), 'utf8');
const app = await readFile(new URL('../../app.js', import.meta.url), 'utf8');

// the old hardcode: any non-Danish language -> "UK English" in the prominent line
const OLD_SRC = 'i = a\n              ? "Copenhagen Danish (simple everyday words, hverdagssprog, no buzzwords, short sentences)"\n              : "UK English",';
const OLD_APP = ':"UK English",s=Fa[Ma]||Fa["nordic-minimal"]';

test('app.src.js: the hardcoded UK-English fallback for the LANGUAGE line is gone', () => {
  assert.equal(src.includes(OLD_SRC), false, 'old hardcoded ternary removed');
  assert.equal(src.includes('function __langPromptName('), true, 'helper defined');
  assert.equal(src.includes('i = __langPromptName(__adl)'), true, 'LANGUAGE line uses the helper (DANISH-AD-CV-001: on the ad-aware language)');
  assert.equal(src.includes('BABEL-FISH-LANG-NAME-001'), true, 'fix is documented');
});

test('app.src.js: the helper names the real target for zh/he/am and defaults to English', () => {
  // pull the helper body and check the key names are present
  const i = src.indexOf('function __langPromptName(');
  const body = src.slice(i, i + 900);
  assert.equal(/zh:\s*"Simplified Chinese/.test(body), true, 'zh -> Simplified Chinese');
  assert.equal(/he:\s*"Hebrew/.test(body), true, 'he -> Hebrew');
  assert.equal(/am:\s*"Amharic/.test(body), true, 'am -> Amharic');
  assert.equal(/return M\[code\]\s*\|\|\s*"UK English/.test(body), true, 'unknown/en -> UK English');
});

test('app.js (deployed): same fix present, hardcode gone', () => {
  assert.equal(app.includes(OLD_APP), false, 'old hardcoded fallback removed from the deployed bundle');
  assert.equal(app.includes('function __langPromptName('), true, 'helper in the bundle');
  assert.equal(app.includes('l=__langPromptName(__adl)'), true, 'LANGUAGE line (minified) uses the helper (DANISH-AD-CV-001)');
});

// ── BABEL-FISH-RELANG-001 (Phase 1b): the translate pass is exposed with a force
// flag so the relang sidecar can re-render an English kernel served under a
// non-Latin ribbon into the ribbon language. ─────────────────────────────────

test('app.src.js: Pr takes a force flag and exposes __antcvRelang', () => {
  assert.equal(src.includes('Pr = (e, __force, __nc) =>'), true, 'Pr signature gains __force + __nc');
  assert.equal(src.includes('if (!__force && e === je) return;'), true, 'guard honours __force');
  assert.equal(src.includes('window.__antcvRelang = (e, f) => Pr(e, f)'), true, 'relang exposed');
  assert.equal(src.includes('BABEL-FISH-RELANG-001'), true, 'documented');
});

test('app.js (deployed): Pr force flag + __antcvRelang exposure present (minified)', () => {
  assert.equal(app.includes('Xr=(e,__force,__nc)=>{var t,n;'), true, 'minified Pr gains __force + __nc');
  assert.equal(app.includes('if(!__force&&e===Be)return;'), true, 'minified guard honours __force');
  assert.equal(app.includes('window.__antcvRelang=(e,f)=>Xr(e,f)'), true, 'relang exposed in the bundle');
});

// ── BABEL-FISH-HEADLESS-001: modal-free translate path so the babel sidecar can
// re-render a mixed / wrong-language kernel without a confirm modal it can't click. ──
test('app.src.js: headless translate (__nc no-confirm) path + exposure', () => {
  assert.equal(src.includes('if (__nc) { try { i(); } catch (_) {} return; }'), true, 'no-confirm runs the translate directly');
  assert.equal(src.includes('window.__antcvRelangHeadless = (e) => Pr(e, true, true)'), true, 'headless helper exposed');
  assert.equal(src.includes('BABEL-FISH-HEADLESS-001'), true, 'documented');
});

test('app.js (deployed): headless translate present (minified)', () => {
  assert.equal(app.includes('if(__nc){try{i()}catch(_){}return}'), true, 'minified no-confirm path');
  assert.equal(app.includes('window.__antcvRelangHeadless=e=>Xr(e,!0,!0)'), true, 'headless helper exposed in the bundle');
});
