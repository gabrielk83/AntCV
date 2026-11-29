# Desktop nightly 2026-11-29 (Gabo-PC, Opus 5.5)

**Outcome:** one product fix shipped and live: `1.51.6747-cph-bridge-live` (CPH-BRIDGE-LIVE-001, the Copenhagen sidebar inset now follows a live photo-position switch). Row 152: 2 more diags green (`demo-toggle` stale, `photo-positions` stale + the real bug above), 48 of 74 left. E1-E4 done. Live attest PASS.

## Preflight / sync

- `routine-preflight start` exit 3: owner WIP in the shared clone (`package.json`, `workers/access-relay/*`, untracked DAMC doc). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-mx27menp`.
- Base `0a66007d` (origin/main). Claim commit `be6df3d2`; ships `01e05492` (diag), `1febef22` (fix).
- TOKEN OK, expires 2026-12-04T10:46Z (4.7 d left). No DISPATCH GAP line; previous start 2026-11-28T07:08Z (1.5 d).
- Shift claim 1.51.6747-1.51.6766; used 1.51.6747.

## Duplicate / CI overlap

No CI report for today. The GitHub nightly failed again in 34 s (run 46252052493, 11-29), fifth day running; carried under row 136, not read. No desktop entry for 11-29 in `REGISTER_RUNLOG.md`. Full run.

## Baseline → final

| Check | Baseline | Final |
|---|---|---|
| `run-tests.mjs pwa` | 2224 pass, 0 fail | 2224 pass, 0 fail |
| `boot-smoke.mjs` | glDemo=function, errors=0 | glDemo=function, errors=0 |
| `check-register.mjs` | OK, 108 rows | OK, 108 rows |
| `check-cache-bust --range origin/main..HEAD` | n/a | OK, 2 changed assets bumped |

## Bands A-D

| Row | Status |
|---|---|
| 152 `DIAG-FLEET-ROT-001` | **advanced**: `demo-toggle` stale, fixed; `photo-positions` stale + one real bug, both fixed. 48 of 74 left. |
| CPH-BRIDGE-LIVE-001 (found under 152) | **shipped** `1.51.6747-cph-bridge-live`, live-verified. ACTIVE_BUGS top block. |
| 160, 159, 151, 147, 153, 154, 157 | blocked: owner decision. Not re-checked. |
| 45, 41, 19, 35 | blocked: owner session / real device / real LLM gen. Not re-checked. |

## Row 152: diags triaged

| Diag | Verdict | Detail |
|---|---|---|
| `demo-toggle` | stale, fixed | ACCOUNT MODE is a disclosure, collapsed by default since 1.50.861 (owner 06-24); the Demo button was never visible. Diag now asserts the collapsed default and the "ACCOUNT MODE" head, opens it, clicks Demo. Negative control (pre-expanded via `antcv:demoToggleCollapsed=0`) goes red. |
| `photo-positions` | stale + **real** | Stale: the default CV layout is margin (MARGIN-LAYOUT-001); no candidate band; header-left, header-right and band-overlap put the photo in the sidebar card. Real: see CPH-BRIDGE-LIVE-001. Diag now switches the way the photo panel does (setter + `storage` event keyed `photoPosition`), asserts the bridge inset, expects the card photo for the three header-adjacent positions. 12/12 with the fix; bridge-middle/bottom red without it. |

## CPH-BRIDGE-LIVE-001 (shipped)

- `antcv-copenhagen-v2-001.js` `buildCSS` picks the sidebar rule from the DOM at apply time: bridge (`[data-antcv-bridge-spacer]` present) = 3.2 px side inset, otherwise 7.4 px inset panel.
- Its listeners: `storage` for the flag / `fontSizes`, `antcv:sections-updated`, `antcv:fontsizes-changed`. The photo pickers (`antcv-photo-ui-427.js`, `antcv-photo-bridge-button.js`) call the React setter and fire a synthetic `storage` event keyed `photoPosition`. Nothing re-ran `apply()`.
- Repro (headless, margin layout, boot `sidebar-top`, switch via the UI path, 2.5 s settle): bridge-middle kept `margin-left: 7.4px`, sidebar right edge 672 px, medallion centre 665 px (7 px off the seam). Fresh boot in bridge-middle: 3.2 px, edge 668, centre 665. Leaving a bridge kept 3.2 px.
- Fix: on a `storage` event keyed `photoPosition`, re-run `apply()` at 60 ms and 600 ms (the spacer exists only after React commits; `apply()` compares textContent, so a repeat is free). After: live switch = fresh boot in both directions.
- Preview only; export does not read this sidecar.
- Cache-bust: copenhagen-v2 is in the app.js lockstep set (`hdr-type-controls.test.mjs`), so the whole set moved to `1.51.6747-cph-bridge-live`; `app.js` bytes unchanged (live sha1 `1254c955` = repo). `role-line-one.test.mjs` literal updated, as in `fd9979b7`.

## Band E

### E1 (stalest by `check-register --stalest`)

| Row | Status | Blocker for the rest |
|---|---|---|
| 33 `WHY-RULE-EXPORT-PARITY-001` | **verified**: `antcv:nameLineAlign` ×2 docx-client, `headlineAlign` ×3 worker, `export-align-parity` 6/6 | owner signed-in export eyeball |
| 24 `ANALYTICS-BUTTONS-SESSION-TIMEOUT-001` | **verified**: `api/prefs` scope ×2 in `antcv-auth.js`, `auth-401-wipe-scope` 5/5, relay 200 | owner three-button click-through (row 130) |
| 26 `TOOLS-SIDEBAR-COMPRESS-001` | **verified**: sidecar loaded 1×, `sidebar_compact` rule present, `sidebar-compact` 8/8 | owner visual |
| 30 `LLM-IMAGE-ROUTING-001` | **verified**: `VISION_BLIND` ×3 in both proxies, `image-routing-ee` 3/3 | owner close call |
| 32 `CL-PLATFORM-SIGNALS-001` | **verified**: `__platformRule` ×2 src, `__pr` in app.js, `cl-platform-signals` 10/10 | real gen tone check |

### E2 Settings-panel churn

`--selftest` PASS; real run 4/4 panels at rest.

### E3 button audit pass 2

218 buttons (212 on 11-28), 0 regressions, 0 recoveries, 0 page errors. CJLR hidden 4 → 10 (state from earlier clicks), 5 active ↔ ui-only flips (settle timing). Verify-only (`PANEL_BUTTON_AUDIT_2026-11-29.md` / `.json`).

### E4 export/preview parity

`RESULTS-PREVIEW-EXPORT-PARITY OK`. Row 160 caveat stands (the diag does not read the rendered preview).

## Live attest

- `sw.js` CACHE, `app.js?v`, `antcv-copenhagen-v2-001.js?v`, override `?v` = `1.51.6747-cph-bridge-live` live and in the repo (deploy runs 46299978256, 46300633714 success).
- Live copenhagen-v2 carries `CPH-BRIDGE-LIVE-001` (1 hit). `app.js` live sha1 `1254c955` = git blob.
- `diag-live-guard-sidecars` 9/9; `browser-qa --only version-live,sidecars-live` 2/2.
- `/health` 200 on all four: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.4-brand-ink-match`, docx-worker `1.14.177-role-line-one` (row 159 unchanged).

## Evidence index

- `pwa/antcv-copenhagen-v2-001.js` (fix), `pwa/test/diag-photo-positions.mjs` (green with, red without), `pwa/test/diag-demo-toggle.mjs`.
- Commits `01e05492`, `1febef22`.
- `docs/qa/last-browser-qa.json`. Probe scripts were scratch-only, not committed.
- Register rows 24, 26, 30, 32, 33, 152.

## Owner-verify

- Photo panel: pick "◐ Bridge middle" on a Copenhagen Modern CV. The medallion should sit on the sidebar/main seam without a reload.

## Owner decisions

- Band layout only (margin off): header-right shows the photo over the sidebar midline, same as header-left, because CPH-PHOTO-CENTER-001 (owner 07-23) pins every band photo there. Seen with the margin kill switch; not changed. Say if header-right should sit on the right in the band layout.
- Carried: row 160 preview Results policy; row 159 docx-worker 1.14.178 deploy; 152 manual role order; 154 banned-list import; 153 `npm audit fix`; 151 tab-claim fix; 147 proxy deploy; 157 D1 rate INSERT; 136 CI key credit (CI nightly failing daily).

## Non-claims

- No signed-in click-through, no real generation, no real export.
- The fix was verified headless on a synthetic fixture and by served bytes; not seen in the owner's signed-in session.
- The medallion still sits 3 px left of the seam in bridge mode (owner-tuned 3.2 px inset, same as a fresh boot); not changed.
- The band-layout pass (margin off) was probed, not added to the diag. A sidebar-position switch (left/right) may have the same live-apply gap; not tested.
- 48 diags are still red (one, `outcomes-mode`, is row 160).
