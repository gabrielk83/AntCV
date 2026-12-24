# Desktop nightly 2026-12-24 (Gabo-PC, Opus 5.5)

**Outcome:** no product change. Row 152: `cl-format-panel` stale (fixture had no UTF-8 charset), fixed; 38 of 74 left. E1-E4 done. Live attest PASS. CI nightly still dead on credit (row 136).

## Preflight / sync

- Slot was Mon 12-21 08:00; it fired Thu 12-24 09:51. DISPATCH GAP 4.5 d (previous start 2026-12-19T20:27Z). The 12-21 slot fired 3 days late.
- `routine-preflight start` exit 3 (WORKSPACE DIRTY: owner WIP in `package.json`, `workers/access-relay/src/index.js`, its cluster test, an untracked DAMC doc; unchanged since 12-03). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-my1bouq0` on `origin/main` `4aeeecc4`.
- TOKEN OK, expires 2026-12-27T21:55Z (3.5 d). Row 110 not touched.
- Shift claim 1.51.6887-1.51.6906. No number used.
- CI overlap: `nightly.yml` runs 12-11, 12-15, 12-18, 12-22 all failed. Run `51015901386` (12-22): `Credit balance is too low | is_error=true api_error_status=400`. No CI report since 10-28. No DESKTOP NIGHTLY entry for today, so a full run.

## Baseline

- `run-tests.mjs pwa`: 2234 pass / 0 fail.
- `boot-smoke`: `glDemo=function, errors=0`.
- `check-register`: OK, 110 ACTIVE rows.
- Only a diag file changed (not a loaded `pwa/` asset), so no cache-bust and no suite rerun owed beyond `check-register`.

## Bands

| Band | Status |
|---|---|
| A (mobile + tab isolation) | not worked: open rows need a real device or an owner session. |
| B, C, D | not reached. |
| E | done (below). |

## Register rows

| Row | Status |
|---|---|
| 152 `DIAG-FLEET-ROT-001` | **advanced**: `cl-format-panel` stale, fixed; 38 of 74 left. |
| 136 `CI-NIGHTLY-CREDIT-EXHAUSTED-001` | **verified** still failing (12-11 to 12-22). Blocked: owner key top-up. |
| 94 `CONTENT-LANG-STAMP-001` | **verified** (E1): `content_language` on 2 lines in `app.js`, 5 in the relay. Blocked: real LLM gen. |
| 92 `EXPORT-PREVIEW-PAGINATION-DIVERGENCE-001` | **verified** (E1): `sidebarPages`/`mainPages`/`__antcvPB` on 25 lines of the docx worker; live docx-worker `1.14.177-role-line-one`. Blocked: owner repro. |
| 114 `TELEMETRY-BGJOB-GAP-001` | **verified** (E1, D1 connector): `llm_calls` = 202 `v0.24` + 11 `srv:cascade`, last row 2026-11-08; 0 `srv:gen-job`. Blocked: a real background-job gen. |
| 123 `PKG-ID-PERSIST-MIGRATE-001` | **verified** (E1, live): `browser-qa --only palette-mix` FAIL, same shape (`lsResolved:false`, `toneResolved:true`). `__pkgNorm` 6 refs in `app.src.js`. Owner-gated app.js init edit. |
| 97 `DELIVERABLES-3CO-001` | not re-checked: unchanged since 11-14, waiting on the owner's Aimpoint JD and a live regen. |

### cl-format-panel detail

- Red lines: "slogan control re-parented INTO the panel", "slogan sits after the signature".
- Probe: page error `Invalid regular expression: /[ä¸€-é¿¿]/: Range out of order`. The fixture page had no `<meta charset>`, and the diag server sends `text/javascript` without a charset. Chromium decoded `antcv-cl-slogan-control.js` as windows-1252, so its literal CJK regex `[一-鿿]` (SPEC-SLOGAN-LANG-001) broke and the IIFE threw before mounting.
- Production is not affected: live `index.html` is `text/html; charset=utf-8` with `<meta charset="UTF-8">`. Sidecars are served `application/javascript` with no charset and inherit the document's UTF-8.
- Fix: the fixture declares `<meta charset="utf-8">`. 9/9 PASS. The pre-fix run is the negative control.
- Class check: the other 33 untriaged diags load the real `index.html`, so none shares this cause.

## Band E

- **E1**: rows 94, 92, 114, 123 (stalest, 2026-11-14) re-verified, above. 97 skipped (owner-blocked, no new input).
- **E2** Settings churn: selftest PASS; all 4 panels 0 mutations / 8 s, PASS.
- **E3** button audit: 213 buttons (213 on 12-19), 0 page errors, 0 regressions, 0 recoveries, 0 labels gone or added, 12 active/ui-only flips (timing). `docs/qa/PANEL_BUTTON_AUDIT_2026-12-24.md`.
- **E4** export/preview parity: OK (row 160 caveat stands: 0 preview Results blocks under the editor seed).

## Live attest

- `diag-live-guard-sidecars`: PASS 9/9 (console 401s, expected with no session).
- `browser-qa --only version-live,sidecars-live`: 2/2 PASS.
- Live `sw.js` CACHE `antcv-1.51.6847-profile-opener` = repo; live `app.js?v=1.51.6807-cl-roller` = repo.
- `/health` 200: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.4-brand-ink-match`, docx-worker `1.14.177-role-line-one`. Unchanged since 12-07.

## Evidence index

- `pwa/test/diag-cl-format-panel.mjs` (diag fix).
- `docs/qa/PANEL_BUTTON_AUDIT_2026-12-24.{md,json}`, `docs/qa/last-browser-qa.json`.

## Owner verify

- None new.

## Owner decisions

- Row 136: top up the Anthropic key for `nightly.yml`, or retire the CI nightly. Failing on every run since early November.
- Dispatch gap: the 12-21 slot fired 3 days late. The desktop app must be running at the slot.
- Token expires 2026-12-27. If no routine fires before then, re-save it.

## Non-claims

- No signed-in click-through, no real LLM generation, no worker deploy. D1 read was one SELECT through the connector.
- The 33 other red diags are not triaged: each may be stale or a real regression.
- A privacy hook refused shell commands that read files holding the owner's email (greps on `app.js`, a wrangler call). Code-presence counts came from the Grep tool (line counts, not occurrence counts), the D1 read from the connector.
