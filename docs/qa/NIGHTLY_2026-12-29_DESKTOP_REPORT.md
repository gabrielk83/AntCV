# Desktop nightly 2026-12-29 (Gabo-PC, Opus 5.6)

**Outcome:** one real CV bug found and fixed, live as `1.51.7448-swallow-back-to-back`: a role was deleted when the next role at the same company was a promotion that kept its title. 10 more browser diags are green (row 152). E1-E4 done. Live attest PASS.

## Preflight / sync

- Monday 12-28 08:00 slot, dispatched Tuesday 12-29 11:58. Previous start 2026-12-26T17:35Z (2.7 d), no dispatch-gap flag.
- Exit 3 (WORKSPACE DIRTY, owner WIP). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-my8lfps2`, base `3af47931`, later `106e94ba`.
- TOKEN OK, expires 2027-01-03T11:30Z (5.0 d).
- Claim 1.51.7448-1.51.7467, one number used (7448).
- CI overlap: `nightly.yml` run 52492820244 (12-29) failed on credit, so nothing to skip.

## Baseline and final

| Check | Start (`3af47931`) | After the fix |
|---|---|---|
| `run-tests.mjs pwa` | 2340 / 0 | 2342 / 0 |
| `boot-smoke` | clean | clean |
| `check-register` | OK | OK |
| `check-cache-bust` | not run | OK (set + range) |

## Bands

| Band | Status |
|---|---|
| A (mobile + tab isolation) | not worked. Row 38 blocked: real device. Row 151 blocked: owner call. |
| B (data loss) | **shipped**: row 177. Rows 40, 41 not worked; their live guards are served and identical. |
| C, D | not worked. |
| E | done (below). |

## Register rows

| Row | Status |
|---|---|
| 177 `SWALLOW-BACK-TO-BACK-001` | **new, shipped, closed**. |
| 152 `DIAG-FLEET-ROT-001` | **advanced**: 23 of 74 left. |
| 38, 82, 60, 61, 57 | **verified** (E1), unchanged. 38: real device. 82: owner. 60: owner session. 61, 57: rule anchors. |
| 136 `CI-NIGHTLY-CREDIT-EXHAUSTED-001` | **verified** still failing. Blocked: owner. |
| 175 `DEPLOY-STALE-OVERWRITE-001` | **verified**, no new case. Blocked: owner decision. |

All other rows: not worked this run.

### Row 177

- "System Architect 2017 - 2020", then "System Architect & Change Control Lead 2020 - 2025": the shared year 2020 counted as overlap, so the first role was deleted with its years and bullets.
- Both roles are now kept. A component inside the merged span (your case of 18 July) is still dropped.
- The Innoviz roles in your 60 newest stored applications do not have this shape today. Other companies and other users were not checked. Roles already lost from a stored CV do not come back by themselves.

### Row 152

- 28 untriaged diags re-run, all red, then read: 1 real bug (row 177), 9 stale and fixed, 4 blocked by row 160, `owner-batch-0612` partly blocked by it, 13 red with the cause not found.
- `role-decomp` is the tenth green one. It needed no edit.

## Band E

- **E1**: the 5 stalest rows, above.
- **E2** Settings churn: 4 panels, 0 mutations / 8 s, PASS; selftest PASS.
- **E3** button audit: 208 buttons (212 on 12-26), 0 page errors, 0 regressions, 7 active/ui-only flips (timing). 20 labels gone and 34 added; the list was not traced label by label.
- **E4** export/preview parity: OK (row 160 caveat stands: it does not read the rendered page).
- E2-E4 ran before the fix and were not repeated after it.

## Live attest (after the deploy, run 52509326346)

- Live `sw.js` CACHE `antcv-1.51.7448-swallow-back-to-back` = repo; `app.js?v=1.51.7428-gen-screen` = repo.
- Served `antcv-sections-normalize-415.js` equals the repo file (SHA-1, line endings normalised).
- `diag-live-guard-sidecars` 9/9. `browser-qa --only version-live,sidecars-live` 2/2.
- `/health` 200: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.7-sonnet-56`, docx-worker `1.14.180-cv-cycle`.

## Evidence index

- `pwa/test/merge-component-swallow.test.mjs` (new back-to-back case red before, 5/5 after), `pwa/test/diag-role-decomp.mjs` (red before, green after).
- `docs/qa/PANEL_BUTTON_AUDIT_2026-12-29.{md,json}`.
- Commits `99f407f3` (fix), `1b47c32e` (diags).

## Owner verify

- Row 169: one AI edit on a real letter changes the letter, not the CV.

## Owner decisions

- Row 160: answered 12-29 ("Match the export"), shipped as `1.51.7468-preview-results`. See REGISTER_CLOSED row 160.
- Row 175: check out `main` in the `deploy-pwa` job, so the last deploy always ships the newest build?
- Row 171: remove `--test-force-exit` from the 3 worker suite lines in `deploy.yml`?
- Row 136: top up the key for `nightly.yml`, or retire it.

## Non-claims

- No signed-in click-through, no real LLM generation, no worker deploy. Worker suites not run. D1: SELECT only.
- Partly overlapping spans (2017 - 2021 with 2020 - 2025) still drop the first role.
- Two roles with the identical title that share a boundary year still collapse to one, and the dropped years are not merged in. Read in the code, not reproduced.
