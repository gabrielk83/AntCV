# Desktop nightly 2026-12-26 (Gabo-PC, Opus 5.6)

**Outcome:** no product change. Two tooling defects fixed: the test runner, and so the PR gate, could pass on a red test (row 171), and two sessions could claim the same version range (row 174). E1-E4 done. Live attest PASS at `1.51.7308-panel-churn`. This run's push then rolled production back over a newer build for about 2 minutes; restored (row 175).

## Preflight / sync

- Started by hand on a Saturday. Previous start 2026-12-24T08:51Z (2.4 d), no dispatch-gap flag.
- Exit 3 (WORKSPACE DIRTY, same owner WIP as 12-24). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-my4pa1el`, base `7f51c691`, later rebased onto `90a2cf61`.
- TOKEN OK, expires 2027-01-01T13:34Z (5.8 d).
- Claim 1.51.7188-1.51.7207. Another session held the same range (row 174). No number used.
- CI overlap: `nightly.yml` run 51759539411 (12-25) failed on credit. No desktop entry for today, so a full run.
- Lanes left alone because live sessions held them: panel churn, page-2 jump, Skylab margin CV, Danish CV, cost meter.

## Baseline and final

| Check | Start (`7f51c691`) | End (rebased on `90a2cf61`) |
|---|---|---|
| `run-tests.mjs pwa` | 2278 / 0 (with the flag, 5 tests dropped) | 2299 / 0 |
| `run-tests.mjs workers` | not run | 610 / 0 |
| `run-tests.mjs scripts/tests` | not run | 62 / 0 |
| `boot-smoke` | clean | clean |
| `check-register` | OK | OK |

`run-tests.mjs scripts`, python belts included, exited 0 before the rebase.

## Bands

| Band | Status |
|---|---|
| A (mobile + tab isolation) | not worked: open rows need a real device or an owner session. |
| B, C, D | not worked. Time went to rows 171 and 174. |
| E | done (below). |

## Register rows

| Row | Status |
|---|---|
| 171 `RUN-TESTS-FORCE-EXIT-COUNT-001` | **advanced**: cause proven, runner fixed. Open leg: `deploy.yml` (owner). |
| 174 `SHIFT-CLAIM-RACE-001` | **new, fixed, closed**. |
| 175 `DEPLOY-STALE-OVERWRITE-001` | **new, open** (owner). Production restored. |
| 169 `CHATBOT-APPLY-SCOPE-001` | **verified** live. Left: one owner AI edit on a real letter. |
| 136 `CI-NIGHTLY-CREDIT-EXHAUSTED-001` | **verified** still failing. Blocked: owner. |
| 97, 95, 76, 55, 56 | **verified** (E1), unchanged. Blocked: owner JD, real LLM gen or a real targeted export; 76 is deferred by choice. |
| 152 `DIAG-FLEET-ROT-001` | not worked this run (33 of 74 left). |

### Row 171

- `--test-force-exit` ends a file when the tests registered so far are done. A test registered after an `await` never runs. If it would fail, the run still exits 0 (minimal repro).
- It dropped 5 tests on every pwa run here: `bring-761` x3, the skeleton pair x2. All 5 pass.
- Two files needed the flag: `prv004-procbusy` and `diagrams-default` (new on 12-26). Both now unref their timers.
- The runner has no flag now, and fails a hang after 300 s. Same count (2283) on 3 of 3 runs.
- The varying count seen in the cloud (2223-2244) did not reproduce here with the flag on: 2278 on 6 of 6 runs.

### Row 174

- `7b0f98bb` and `e3815fb9` claimed the same range 8 s apart. The retry after a rejected push reused the old range.
- The later claim now moves to the next free range and prints `MOVED`.

### Row 175

- `8f95cab7` (this run) and `a0bdb857` (PR #421, `1.51.7328-edge-bar`) reached main seconds apart. The older commit deployed last, so live went back to `1.51.7308-panel-churn` from 17:55:24Z until the redeploy.
- Restored: `deploy.yml` target=pwa on main, run 51985951082. Live CACHE = main, 0 asset differences.
- Both deploys were green. Only the live-vs-main comparison showed it.

## Band E

- **E1**: the 5 stalest rows, above.
- **E2** Settings churn: 4 panels, 0 mutations / 8 s, PASS at the final HEAD; selftest PASS. One earlier run failed Personal on a page error ("Failed to fetch", 0 mutations) while six other checks ran beside it. The two runs without other checks beside them were clean. Cause not traced.
- **E3** button audit (at `7f51c691`, not repeated after the rebase): 212 buttons (213 on 12-24), 0 page errors, 0 regressions, 15 active/ui-only flips (timing), 3 labels added.
- **E4** export/preview parity: OK at the final HEAD (row 160 caveat stands).

## Live attest

- `diag-live-guard-sidecars` 9/9. `browser-qa --only version-live,sidecars-live` 2/2.
- Live `sw.js` CACHE `antcv-1.51.7308-panel-churn` = repo; `app.js?v=1.51.7268-danish-ad` = repo.
- `/health` 200: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.7-sonnet-56`, docx-worker `1.14.180-cv-cycle`.

## Evidence index

- `scripts/tests/run-tests-late-failure.test.mjs` (2 of 3 red before the fix), `scripts/tests/shift-claim-race.test.mjs` (2 of 3 red before).
- `docs/qa/PANEL_BUTTON_AUDIT_2026-12-26.{md,json}`.

## Owner verify

- Row 169: one AI edit on a real letter changes the letter, not the CV.

## Owner decisions

- Row 175: check out `main` in the `deploy-pwa` job, so the last deploy always ships the newest build?
- Row 171: remove `--test-force-exit` from the 3 worker suite lines in `deploy.yml`? All 610 worker tests pass without it. The edit re-deploys the PWA.
- Row 136: top up the key for `nightly.yml`, or retire it.
- Row 97: re-paste the real Aimpoint Optical Engineer JD.

## Non-claims

- No signed-in click-through, no real LLM generation, no worker deploy. D1 read was one SELECT.
- A checkout on an older commit keeps the old `shift.mjs` until it is rebased.
