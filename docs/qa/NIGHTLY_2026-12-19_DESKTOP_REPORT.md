# Desktop nightly 2026-12-19 (Gabo-PC, Opus 5.5)

**Outcome:** no product change. Row 152: `analysis-panel-fit` fixed (stale), the other 34 untriaged diags re-run and still red, 39 of 74 left. E1-E4 done. Live attest PASS. CI nightly still dead on credit (row 136).

## Preflight / sync

- Slot was Mon 12-14 08:00; it fired Sat 12-19 21:26. DISPATCH GAP 12.5 d (previous start 2026-12-07T09:21Z). The 12-14 run did not happen.
- `routine-preflight start` exit 3 (WORKSPACE DIRTY: owner WIP in `package.json`, `workers/access-relay/src/index.js`, its cluster test, an untracked DAMC doc; unchanged since 12-03). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-mxuvbqby` on `origin/main` `638277b7`.
- TOKEN: start said EXPIRING (1.0 d, 2026-12-20T21:13Z); a later `routine-preflight token` read OK to 2026-12-26T20:28Z (renewed during the run). Row 110 not touched.
- Shift claim 1.51.6867-1.51.6886. No number used.
- CI overlap: `nightly.yml` runs 12-07, 12-08, 12-11, 12-15, 12-18 all failed. Run `50255380100` (12-18): `Credit balance is too low | is_error=true api_error_status=400`. No CI report exists since 10-28. No DESKTOP NIGHTLY entry for today, so a full run.

## Baseline

- `run-tests.mjs pwa`: 2233 pass / 0 fail.
- `boot-smoke`: `glDemo=function, errors=0`.
- `check-register`: OK, 111 ACTIVE rows.
- No `pwa/` runtime asset changed, so no rerun owed beyond `check-register` after the register edits.

## Bands

| Band | Status |
|---|---|
| A (mobile + tab isolation) | not worked: open rows need a real device or an owner session. |
| B, C, D | not reached. |
| E | done (below). |

## Register rows

| Row | Status |
|---|---|
| 152 `DIAG-FLEET-ROT-001` | **advanced**: `analysis-panel-fit` stale, fixed; 39 of 74 left. All 34 other untriaged names re-run at `fcf91509`: all exit 1 (none self-healed). Fail lines in the evidence file below. |
| 136 `CI-NIGHTLY-CREDIT-EXHAUSTED-001` | **verified** still failing (12-07 to 12-18, 5 runs). Blocked: owner key top-up. |
| 47 `MOBILE-TOPBAR-SAFEAREA-001` | **verified** (E1): safe-area padding 1 ref each in `app.src.js` + `app.js`; `antcv-topbar-tools-347.js` loaded once; `antcv-mobile-export-fab.js` not loaded. Blocked: real phone. |
| 50 `UPLOAD-SCREEN-TOP-CLIP-001` | **verified** (E1): unit test green. Blocked: owner live re-verify. |
| 51 `PREVIEW-SCROLL-JITTER-001` | **verified** (E1): unit test green (7/7 together with row 50's). Blocked: owner live re-verify. |

### analysis-panel-fit detail

- The diag stubbed `/api/active` for the row. Since ANALYSIS-PERSIST-ROW-001, `antcv-analysis-merge-344.js` takes the row from `window.AntcvJdScope.getCurrentAppId()` (numeric only) and returns early with no row. The diag never set the scope, so the merge never ran. Product behaviour is by design.
- Fix: run 1 seeds `AntcvJdScope` (row `3536`): fit fields merge (CHECK A, B PASS). Run 2 leaves it out as a negative control: no merge, rationale keeps only `detected_language` (CHECK C PASS). The pre-fix red is the same state as run 2.

## Band E

- **E1**: rows 47, 50, 51 (stalest, 2026-11-11) re-verified; rows 152, 136 above.
- **E2** Settings churn: selftest PASS; all 4 panels 0 mutations / 8 s, PASS (first run clean this time).
- **E3** button audit: 213 buttons (218 on 12-07), 0 page errors, 0 regressions, 1 recovery (`▼` unclickable 1 -> 0). Label swap: "Reset the specialisation colour" gone, "Reset the name colour" back (the reverse of 12-07; one of the two shows depending on state). 10 active/ui-only flips (timing). `docs/qa/PANEL_BUTTON_AUDIT_2026-12-19.md`.
- **E4** export/preview parity: OK (row 160 caveat stands: 0 preview Results blocks under the editor seed).

## Live attest

- `diag-live-guard-sidecars`: PASS 9/9 (3 console 401s, expected with no session).
- `browser-qa --only version-live,sidecars-live`: 2/2 PASS.
- Live `sw.js` CACHE `antcv-1.51.6847-profile-opener` = repo; live `app.js?v=1.51.6807-cl-roller` = repo.
- `/health` 200: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.4-brand-ink-match`, docx-worker `1.14.177-role-line-one`. Unchanged since 12-07.

## Evidence index

- `pwa/test/diag-analysis-panel-fit.mjs` (diag fix).
- `docs/qa/PANEL_BUTTON_AUDIT_2026-12-19.{md,json}`, `docs/qa/last-browser-qa.json`.
- Row-152 sweep, last line per diag:

| diag | fail line |
|---|---|
| application-qa | section not hidden on clear, on=true |
| cjlr-table, cw-canon, export-analysis-button, export-preview-inline-sheets, export-preview-pages, group-name-sidecar, owner-batch-0612, pageflow-options, photo-bridge, role-decomp | `<NAME> FAILED` (detail above the last line, not read) |
| cl-format-panel | slogan sits after the signature inside the panel |
| copenhagen-blue-preview, doc-chatbot, language-ui-merge, languages-card-personal, outcomes-results, owner-evening-0612, preview-refresh, pub-preview, results-laminate-preview, results-preview-lamination, section-rule-ink-preview, sidebar-promote-margin, visual-pkg-relabel | `<NAME> FAIL` |
| foundation-to-rich-block | FOUNDATION title not shown in preview |
| full-doc-health | CL preview missing: BRING_X |
| hwic-to-rich-block | HOW I WOULD CONTRIBUTE heading missing |
| personal-merge6-e2e | allHidden=false keptVisible=true covered=true |
| preview-chatbot | PREVIEW-CHATBOT-S1 FAIL |
| richblock-section-controls | pubs (list_italic) missing core section-row controls |
| salmon-empty-region | last row not A4 (got 1015, want 1123) |
| sidebar-preview-break | 1 check failed |
| sidecar-perf-944-verify | FAIL |

`full-doc-health` and `hwic-to-rich-block` look like the CV-PLACEHOLDER-DROP-001 class (placeholder rows dropped from the preview, see `cl-template-struct` on 12-07). Not proven.

## Owner verify

- None new.

## Owner decisions

- Row 136: top up the Anthropic key for `nightly.yml`, or retire the CI nightly. Failing on every run since early November.
- Dispatch gap: this weekly routine missed its 12-14 slot and fired 5 days late. The desktop app must be running at the slot for it to fire.
- The stale 12-05 antcv-nightly shift row (1.51.6827-1.51.6846, main clone): release it with `node scripts/shift.mjs release` from the main clone, or let it age out.

## Non-claims

- No signed-in click-through, no real LLM generation, no D1 read, no worker deploy.
- The 34 red diags are not triaged: each may be stale or a real regression.
