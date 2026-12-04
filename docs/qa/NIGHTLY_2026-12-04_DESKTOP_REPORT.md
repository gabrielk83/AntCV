# Desktop nightly 2026-12-04 (Gabo-PC, Opus 5.5)

**Outcome:** shipped `1.51.6807-cl-roller` CL-ROLLER-DEAD-001 (CL column-width roller hidden when no CL table renders). Live-verified. Row 152: `cl-ratio-drag-persist` green, 43 of 74 left. E1-E4 done. Live attest PASS.

## Preflight / sync

- `routine-preflight start` exit 3 (WORKSPACE DIRTY: owner WIP in `package.json`, `workers/access-relay/src/index.js`, its cluster test, an untracked DAMC doc; unchanged since 12-03). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-mx8zgnx8` on `origin/main` `9b400341`, rebased onto `6e2b2086` before push.
- TOKEN OK, expires 2026-12-09T13:47Z (5.0 d left). No DISPATCH GAP line; previous start 2026-12-03T09:08Z (1.2 d).
- Shift claim 1.51.6807-1.51.6826, used 1.51.6807.
- CI overlap: no CI report for today. `nightly.yml` run `47257196716` failed in 43 s: `Credit balance is too low` (row 136, day 37). No DESKTOP NIGHTLY entry for today, so a full run.

## Baseline

- `run-tests.mjs pwa`: 2229 pass / 0 fail (junction in place). After the fix: 2229 / 0 (one pinned lockstep token in `role-line-one.test.mjs` moved with the bump).
- `boot-smoke`: `glDemo=function, errors=0`, before and after.
- `check-register`: OK, 110 ACTIVE rows, before and after the register edits.

## Bands

| Band | Status |
|---|---|
| A (mobile + tab isolation) | not worked: open rows need a real device or an owner session. |
| B, C, D | not reached; the row-152 slice turned into a product fix. |
| E | done (below). |

## Register rows

| Row | Status |
|---|---|
| 164 `CL-ROLLER-DEAD-001` (new) | **shipped** `1.51.6807-cl-roller`, closed with evidence in `REGISTER_CLOSED.md`. |
| 152 `DIAG-FLEET-ROT-001` | **advanced**: `cl-ratio-drag-persist` green. 43 of 74 left. |
| 136 `CI-NIGHTLY-CREDIT-EXHAUSTED-001` | **verified** still failing (12-01, 12-03, 12-04). Blocked: owner key top-up. |
| 2 `LINKIFY-EXPORT-001` | **verified**: `main-column-ratio-width.test.mjs` 1/1. |
| 49 `SIDEBAR-GROUP-PAGE-BREAK-001` | **verified** not started; no per-group sidebar split in the worker. |
| 47, 50, 51 (mobile top bar, upload clip, preview jitter) | **blocked**: real device / owner live session. Not re-dated. |

### CL-ROLLER-DEAD-001 detail

- Symptom: the top bar showed 'CL table: "The role needs" column width' on every cover letter. RICH-BLOCK-001 made every default CL section a rich_block; BRING-RICH-BLOCK-001 converts a 'bring' table back on sight. rich_block never reads `clTableRatio`. The roller moved a number nothing used.
- Fix: render the roller only when an "on" CL section is `type:'table'`. A user who sets a section to the 2-column format still gets it, and it still drives that table.
- Site: one surgical edit in `pwa/app.js`, anchored on the roller title (occurrence count 1; `xo` = sections state, same component as `Xt`). Mirrored in `pwa/app.src.js` (`ro`). `app.js` still starts with `(()=>{`, no `"use strict"`.
- Cache-bust: app.js + 7 lockstep sidecars, version-override `?v`, boot seed, `sw.js` CACHE, TARGET_VERSION; STALE_VERSIONS += `1.51.6767-hwic-mk-pingpong`. `check-cache-bust --set` and `--range` OK.
- Diag `diag-cl-ratio-drag-persist.mjs` rewritten. Phase A: default rich_block CL, editor mounted (sliders bar + bring section in the DOM), roller hidden. Phase B: CL table 'focus', roller + handle present, drag 25 → 38 %, held through a forced re-render. Before the fix: A failed (roller shown, bar mounted), B passed. After: all 7 checks pass.

## Band E

- **E1**: rows 2, 49 verified; 47, 50, 51 blocked (real device / owner session); 136 re-verified.
- **E2** Settings churn: PASS, 4 of 4 panels at rest; selftest PASS.
- **E3** button audit: 214 buttons (218 on 12-03), 0 page errors, 0 regressions, 0 labels gone, 0 added. The -4 is CJLR instance visibility (hidden 9 → 5). 11 active/ui-only flips, timing. `docs/qa/PANEL_BUTTON_AUDIT_2026-12-04.md`.
- **E4** export/preview parity: OK (row 160 caveat stands: 0 preview Results blocks under the editor seed).

## Live attest

- `diag-live-guard-sidecars`: PASS, 9/9 served, executed, identical to repo (401s = unauthenticated relay calls, expected).
- Deploy run `47342983769`: lint, unit-tests, deploy-pwa success; deploy-worker skipped.
- Live `sw.js` CACHE `antcv-1.51.6807-cl-roller` = repo; live `app.js?v=1.51.6807-cl-roller` = repo; `CL-ROLLER-DEAD-001` marker in the served bundle.
- `browser-qa --only version-live,sidecars-live`: 2/2 PASS (version-live failed before the push, as expected: live 6767 below repo 6807).
- `/health` 200: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.4-brand-ink-match`, docx-worker `1.14.177-role-line-one`.

## Evidence index

- `pwa/app.js`, `pwa/app.src.js` (fix), `pwa/test/diag-cl-ratio-drag-persist.mjs`, `pwa/test/unit/role-line-one.test.mjs`.
- `docs/qa/PANEL_BUTTON_AUDIT_2026-12-04.{md,json}`, `docs/qa/last-browser-qa.json`.

## Owner verify

- Open a cover letter on antcv.pages.dev: the "CL" roller is gone from the top bar. Set a CL section to the 2-column table format: the roller comes back and moves the column.

## Owner decisions

- Row 136: top up the Anthropic key used by `nightly.yml`, or retire the CI nightly. It has failed every day for 37 days.
- Row 130: still owed (analytics export fix + cv-proxy deploy).
- Rows 141, 142: close calls.

## Non-claims

- No signed-in click-through on production; the live check is the served bundle and version, not a click.
- `experience-npage` (row 152) not triaged.
- No worker deploy. No real LLM generation.
- During the run the `node_modules` junction was removed while E2-selftest and E4 were running; both crashed on `ERR_MODULE_NOT_FOUND` and were re-run green. Not a product signal.
