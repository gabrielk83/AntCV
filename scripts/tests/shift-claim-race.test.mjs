// SHIFT-CLAIM-RACE-001 (2026-12-26) — two claims pushed seconds apart must not share a range.
//   Incident: 7b0f98bb and e3815fb9 both claimed 1.51.7188-1.51.7207. The second session read origin
//   before the first pushed; its push was rejected, and the retry re-added its row with the range
//   computed before the first claim landed.
//   Fix: the retry checks the fresh origin rows; on an overlap the later claim moves to the next free
//   range, and its commit subject names the range it really holds.
// The race is forced with a pre-commit hook: the rival claims after our read, before our push.
// Run: node --test scripts/tests/shift-claim-race.test.mjs   (throwaway bare origin, no network)
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, existsSync, rmSync, chmodSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

const SHIFT = join(dirname(fileURLToPath(import.meta.url)), '..', 'shift.mjs');
const TMP = mkdtempSync(join(os.tmpdir(), 'antcv-shift-race-'));
const ORIGIN = join(TMP, 'origin.git'), US = join(TMP, 'us'), RIVAL = join(TMP, 'rival');
const ENV = {
  ...process.env,
  GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: join(TMP, 'gitconfig-empty'),
  GIT_AUTHOR_NAME: 'shift-test', GIT_AUTHOR_EMAIL: 'shift@test', GIT_COMMITTER_NAME: 'shift-test', GIT_COMMITTER_EMAIL: 'shift@test',
};
writeFileSync(ENV.GIT_CONFIG_GLOBAL, '');
after(() => { try { rmSync(TMP, { recursive: true, force: true }); } catch {} });

function git(cwd, args) {
  const r = spawnSync('git', args, { cwd, env: ENV, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`git ${args.join(' ')} failed in ${cwd}:\n${r.stderr}`);
  return r.stdout.trim();
}
const shift = (cwd, ...args) => spawnSync(process.execPath, [join(cwd, 'scripts', 'shift.mjs'), ...args], { cwd, env: ENV, encoding: 'utf8' });
function claims() {
  git(US, ['fetch', '-q', 'origin']);
  return git(US, ['show', 'origin/main:docs/qa/NIGHT_SHIFT.md']).split('\n').filter((l) => l.startsWith('{')).map((l) => JSON.parse(l));
}
// The rival runs one command inside our next commit, i.e. after we read origin and before we push.
function rivalDuringOurCommit(...args) {
  const flag = join(TMP, 'fired-' + Math.random().toString(36).slice(2)).replace(/\\/g, '/');
  const sh = (s) => `"${s.replace(/\\/g, '/')}"`;
  const hook = join(US, '.git', 'hooks', 'pre-commit');
  mkdirSync(dirname(hook), { recursive: true });
  writeFileSync(hook, ['#!/bin/sh', `[ -f ${sh(flag)} ] && exit 0`, `: > ${sh(flag)}`,
    'unset GIT_DIR GIT_INDEX_FILE GIT_WORK_TREE GIT_PREFIX', `cd ${sh(RIVAL)} || exit 1`,
    `${sh(process.execPath)} scripts/shift.mjs ${args.join(' ')} >/dev/null 2>&1`, 'exit 0', ''].join('\n'));
  chmodSync(hook, 0o755);
  return () => existsSync(flag);
}

git(TMP, ['init', '-q', '--bare', '-b', 'main', ORIGIN]);
git(TMP, ['init', '-q', '-b', 'main', US]);
for (const d of ['docs/qa', 'pwa', 'scripts']) mkdirSync(join(US, d), { recursive: true });
writeFileSync(join(US, 'docs', 'qa', 'NIGHT_SHIFT.md'), '# ledger\n\n<!-- SHIFT:BEGIN — one JSON object per line -->\n<!-- SHIFT:END -->\n\ntail\n');
writeFileSync(join(US, 'pwa', 'antcv-version-override.js'), "const TARGET_VERSION = '1.51.100';\n");
copyFileSync(SHIFT, join(US, 'scripts', 'shift.mjs'));
git(US, ['add', '-A']);
git(US, ['commit', '-q', '-m', 'fixture']);
git(US, ['remote', 'add', 'origin', ORIGIN]);
git(US, ['push', '-q', '-u', 'origin', 'main']);
git(TMP, ['clone', '-q', ORIGIN, RIVAL]);

test('a claim that loses the race moves to a free range; the winner keeps its own', () => {
  const fired = rivalDuringOurCommit('claim', '--task', 'rival');
  const r = shift(US, 'claim', '--task', 'ours');
  assert.equal(r.status, 0, r.stderr);
  assert.ok(fired(), 'the rival really claimed during our commit');
  const rows = Object.fromEntries(claims().map((c) => [c.task, c.range]));
  assert.equal(rows.rival, '1.51.101-1.51.120', 'first on origin keeps the range');
  assert.ok(rows.ours, 'our row reached origin');
  assert.ok(parseInt(rows.ours.split('.')[2], 10) > 120, `ours must not overlap the rival, got ${rows.ours}`);
  assert.match(r.stdout, /MOVED: another session claimed 1\.51\.101-1\.51\.120 first/);
  assert.ok(r.stdout.includes('CLAIMED ' + rows.ours), 'the printed range is the ledger range');
  assert.ok(git(US, ['log', '-1', '--format=%s', 'origin/main']).includes(rows.ours), 'the commit subject names the real range');
  assert.equal(git(US, ['status', '--porcelain']), '');
  assert.equal(git(US, ['rev-parse', 'HEAD']), git(US, ['rev-parse', 'origin/main']));
});

test('a release that loses the race drops only its own row', () => {
  const fired = rivalDuringOurCommit('beat');
  const r = shift(US, 'release');
  assert.equal(r.status, 0, r.stderr);
  assert.ok(fired());
  assert.deepEqual(claims().map((c) => c.task), ['rival']);
});

test('an explicit --range that loses the race moves too, keeping its size', () => {
  assert.equal(shift(RIVAL, 'release').status, 0);
  rivalDuringOurCommit('claim', '--task', 'rival', '--range', '1.51.505-1.51.514');
  const r = shift(US, 'claim', '--task', 'ours', '--range', '1.51.500-1.51.509');
  assert.equal(r.status, 0, r.stderr);
  const rows = Object.fromEntries(claims().map((c) => [c.task, c.range]));
  assert.equal(rows.rival, '1.51.505-1.51.514');
  const [a, b] = rows.ours.match(/\.(\d+)-1\.51\.(\d+)/).slice(1).map(Number);
  assert.ok(a > 514, rows.ours);
  assert.equal(b - a, 9);
});
