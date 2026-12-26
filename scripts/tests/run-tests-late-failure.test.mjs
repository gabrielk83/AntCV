// RUN-TESTS-FORCE-EXIT-COUNT-001 (2026-12-26) — run-tests.mjs must see tests registered after an await.
//   With `--test-force-exit` the runner ended each file once the tests registered so far were done: a
//   later test never ran, and a failing one still gave exit 0. The flag is gone; a watchdog turns a file
//   that never exits into a failure.
// Run: node --test scripts/tests/run-tests-late-failure.test.mjs
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

const SCRIPTS = join(dirname(fileURLToPath(import.meta.url)), '..');
const TMP = mkdtempSync(join(os.tmpdir(), 'antcv-run-tests-'));
after(() => { try { rmSync(TMP, { recursive: true, force: true }); } catch {} });
mkdirSync(join(TMP, 'scripts', 'lib'), { recursive: true });
copyFileSync(join(SCRIPTS, 'run-tests.mjs'), join(TMP, 'scripts', 'run-tests.mjs'));
copyFileSync(join(SCRIPTS, 'lib', 'python-test-leg.mjs'), join(TMP, 'scripts', 'lib', 'python-test-leg.mjs'));

const HEAD = "import { test } from 'node:test';\nimport assert from 'node:assert/strict';\n";
function run(name, body, env = {}) {
  mkdirSync(join(TMP, name), { recursive: true });
  writeFileSync(join(TMP, name, 'x.test.mjs'), HEAD + body);
  const e = { ...process.env, ...env };
  delete e.NODE_TEST_CONTEXT; // set inside a test file; it turns a nested `node --test` into a no-op
  return spawnSync(process.execPath, [join(TMP, 'scripts', 'run-tests.mjs'), name], { env: e, encoding: 'utf8' });
}

test('a failing test registered after an await fails the run', () => {
  const r = run('late', "test('early', () => {});\nawait new Promise((r) => setTimeout(r, 50));\ntest('late', () => assert.equal(1, 2));\n");
  assert.notEqual(r.status, 0, 'exit 0 hides a red test');
  assert.match(r.stdout, /tests 2/);
});

test('a green file still passes', () => {
  const r = run('green', "test('one', () => {});\n");
  assert.equal(r.status, 0, r.stdout + r.stderr);
});

test('a file that never exits fails with a hint instead of hanging', () => {
  // the handle lets go by itself after 6 s, so the killed run leaves no process behind
  const r = run('hang', "test('one', () => {});\nsetTimeout(() => {}, 6000);\n", { RUN_TESTS_TIMEOUT_MS: '2500' });
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /did not finish in 2\.5 s/);
});
