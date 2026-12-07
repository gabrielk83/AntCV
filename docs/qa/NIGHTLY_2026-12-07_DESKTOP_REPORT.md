# Desktop nightly 2026-12-07 (Gabo-PC, Opus 5.5)

**Outcome:** shipped `1.51.6847-profile-opener` PROFILE-OPENER-RICHBLOCK-001 (the no-JD profile opener guard now reads a rich_block profile). Live-verified. Row 152: 3 more green, 40 of 74 left. E1-E4 done. Live attest PASS.

## Preflight / sync

- `routine-preflight start` exit 3 (WORKSPACE DIRTY: owner WIP in `package.json`, `workers/access-relay/src/index.js`, its cluster test, an untracked DAMC doc; unchanged since 12-03). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-mxd29pqq` on `origin/main` `0aeeb1d2`, rebased onto `cfe599d2` before the claim push.
- TOKEN OK, expires 2026-12-11T13:11Z (4.2 d left). No DISPATCH GAP line; previous start 2026-12-05T09:30Z (2.0 d).
- Shift claim 1.51.6847-1.51.6866, used 1.51.6847.
- The 12-05 antcv-nightly claim (1.51.6827-1.51.6846, bound to the main clone) is still on the ledger with no report and no run-log entry for 12-05: that run died after the claim. No number in it was used.
- CI overlap: no CI report since 10-28. `nightly.yml` run `47638083597` (12-06) failed: `Credit balance is too low` (row 136). No DESKTOP NIGHTLY entry for today, so a full run.

## Baseline

- `run-tests.mjs pwa`: 2229 pass / 0 fail. After the fix: 2233 / 0 (+4 new unit tests).
- `boot-smoke`: `glDemo=function, errors=0`, before and after.
- `check-register`: OK, 111 ACTIVE rows, before and after the register edits.

## Bands

| Band | Status |
|---|---|
| A (mobile + tab isolation) | not worked: open rows need a real device or an owner session. |
| B, C, D | not reached; the row-152 slice turned into a product fix. |
| E | done (below). |

## Register rows

| Row | Status |
|---|---|
| 167 `PROFILE-OPENER-RICHBLOCK-001` (new) | **shipped** `1.51.6847-profile-opener`, closed with evidence in `REGISTER_CLOSED.md`. |
| 152 `DIAG-FLEET-ROT-001` | **advanced**: `wizard-lang-two-table` (green, no edit), `cl-template-struct` (stale), `unsolicited-opener` (stale + real). 40 of 74 left; the 35 untriaged names are listed in the row. |
| 136 `CI-NIGHTLY-CREDIT-EXHAUSTED-001` | **verified** still failing (12-03 to 12-06). Blocked: owner key top-up. |

### PROFILE-OPENER-RICHBLOCK-001 detail

- Symptom: PROFILE-UNSOLICITED-GENERIC-001 (owner, repeated) should rewrite a no-JD profile that leads with "Electro-optics and ... with 15+ years" to "Product and project professional with 15+ years". `neutralizeUnsolicitedOpener` in `antcv-sections-normalize-415.js` returned early unless `s.content` was a string. PROFILE is a rich_block since RICH-BLOCK-001, so the guard has been dead for every profile.
- Fix: a rich_block branch rewrites the first non-empty, non-group body row. Same regex, same gate (no `antcv:lastJdText`), idempotent, input not mutated.
- Cache-bust: 415 `?v` (+ its VERSION), version-override `?v`, boot seed, `sw.js` CACHE, TARGET_VERSION; STALE_VERSIONS += `1.51.6807-cl-roller`. `check-cache-bust --set` and `--range origin/main..HEAD` OK. No `app.js` change.
- Diag: red before (no rewrite), 4/4 after. Unit test: 4/4, 2 red on the old file.

### cl-template-struct detail

- The diag looked for skeleton rows in the rendered letter. CV-PLACEHOLDER-DROP-001 (owner 2026-07, mirrors the worker) drops placeholder-only rich_block rows from the preview. Bisect: the rows stay absent with every sidecar blocked, so the drop is in `app.js` (the CV-PLACEHOLDER-DROP-001 predicate in the rich_block renderer). By design, not a bug.
- Rewritten to check stored `sections.cl`: v5 order, rich_block lead-ins, the why lead "Why this company and position", role_view + 3 priorities, bring + 3 rows, contribute + 3 rows + Goal, who lead, no legacy strings; preview: greeting + role_view render, no instruction row. Red on a seeded legacy letter (10 of 12 checks fail).

## Band E

- **E1**: rows 152, 136 re-verified (above). No other row re-dated.
- **E2** Settings churn: 4 of 5 runs PASS (0 mutations on all 4 panels). The first, cold run printed `DIAG FAIL — Personal`; its per-panel line was not captured. Four reruns all 0. Logged as a cold-start flake, not triaged. Selftest PASS.
- **E3** button audit: 218 buttons (214 on 12-04), 0 page errors, 0 throws. Labels gone: "What I Bring row 0 alignment" and "Reset the name colour"; added: "Reset the specialisation colour". 10 verdict flips. 1 new `unclickable` (label "▼"), not triaged. `docs/qa/PANEL_BUTTON_AUDIT_2026-12-07.md`.
- **E4** export/preview parity: OK (row 160 caveat stands: 0 preview Results blocks under the editor seed).

## Live attest

- Before the push: `diag-live-guard-sidecars` PASS 9/9; `browser-qa --only version-live,sidecars-live` 2/2 PASS; live CACHE and `app.js?v` = repo (`1.51.6807-cl-roller`).
- Deploy run `47799785933`: success (deploy-pwa; deploy-worker skipped).
- After: live `sw.js` CACHE `antcv-1.51.6847-profile-opener`, boot seed `1.51.6847-profile-opener`, `antcv-sections-normalize-415.js?v=1.51.6847-profile-opener`, `PROFILE-OPENER-RICHBLOCK-001` marker in the served file. `browser-qa` 2/2 PASS.
- `/health` 200: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.4-brand-ink-match`, docx-worker `1.14.177-role-line-one`.

## Evidence index

- `pwa/antcv-sections-normalize-415.js` (fix), `pwa/test/unit/profile-opener-richblock.test.mjs`, `pwa/test/diag-unsolicited-opener.mjs`, `pwa/test/diag-cl-template-struct.mjs`.
- `docs/qa/PANEL_BUTTON_AUDIT_2026-12-07.{md,json}`, `docs/qa/last-browser-qa.json`.

## Owner verify

- On antcv.pages.dev, with no JD loaded, start the PROFILE with "Electro-optics and ... with 15+ years ...": after a reload it reads "Product and project professional with 15+ years ...". With a JD loaded it stays as typed.

## Owner decisions

- Row 136: top up the Anthropic key used by `nightly.yml`, or retire the CI nightly. Still failing every day.
- The stale 12-05 antcv-nightly shift row (1.51.6827-1.51.6846): release it from the main clone (`node scripts/shift.mjs release`) or let it age out.
- Rows 130, 141, 142: unchanged from 12-04.

## Non-claims

- No signed-in click-through on production; the live check is the served files and version, not a click.
- The guard was not exercised on a real generated rich_block profile in production; the diag and unit test use a seeded profile.
- No worker deploy. No real LLM generation. No D1 read.
- E2 cold-run fail and the E3 "▼" unclickable not triaged.
