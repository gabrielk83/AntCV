# Desktop nightly 2026-12-03 (Gabo-PC, Opus 5.5)

**Outcome:** no product code shipped, no version consumed. Row 152: 2 more diags green (`orphan-preflight-real`, `orphan-preflight-sidebar`, both stale bookkeeping; the product behaves), 2 triaged and left red (`cl-ratio-drag-persist`, `experience-npage`). 44 of 74 left. E1-E4 done. Live attest PASS.

## Preflight / sync

- `routine-preflight start` exit 3 (WORKSPACE DIRTY: owner WIP in `package.json`, `workers/access-relay/src/index.js`, its cluster test, an untracked DAMC doc). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-mx7c17g2` on `origin/main` `87419365`.
- TOKEN OK, expires 2026-12-09T13:47Z (6.2 d left). No DISPATCH GAP line; previous start 2026-12-02T13:44Z (0.8 d).
- Shift claim 1.51.6787-1.51.6806, released unused (no `pwa/` asset changed).
- CI overlap: no CI report for today. `nightly.yml` failed again (run 47003502045, 34 s; also 12-01 and 11-30). No DESKTOP NIGHTLY entry for today, so a full run.

## Baseline

- `run-tests.mjs pwa`: 2222 pass / 0 fail / 7 skip before the `node_modules` junction existed; 2229 / 0 / 0 with it, before and after the edits.
- `boot-smoke`: `glDemo=function, errors=0`.
- `check-register`: OK, 109 ACTIVE rows.

## Bands

| Band | Status |
|---|---|
| A (mobile + tab isolation) | not worked: open rows need a real device or an owner session. |
| B, C, D | not reached; one row-152 slice took the slot. |
| E | done (below). |

## Register rows

| Row | Status |
|---|---|
| 152 `DIAG-FLEET-ROT-001` | **advanced**: 2 stale fixed, 2 triaged. 44 of 74 left. |
| 130 `ANALYTICS-EXPORT-SLOW-001` | **verified** unchanged: serial `await kv.get(k.name)` at `analytics-export.js:75` in both `workers/proxy` and `workers/demo-proxy`. Owner-gated. |
| 141 `ACCOUNT-ERASE-COMPLETE-001` | **verified**: `USER_ERASE_STATEMENTS` on main; live relay `/health` `auth-41-jt-doc-size` = repo `RELAY_VERSION`. Owner close call. |
| 142 `META-LEAK-GATE-001` | **verified**: `test_meta_guard.py` ALL PASS. Owner close call. |
| 144 `DEADLINE-ROW-NOTE-001` | **verified**: `test_check_postings.py` PASS. Close condition (a sweep archives on a row-note deadline) not seen yet. |

### Row 152 detail

- `orphan-preflight-real`: stale. EXPORT-CONDENSE-001 / NO-ORPHAN-002 fix a runt by condensing (`sec.item_condense` / `item_scale`); the diag measured the after state at full width and saw the condensed bullet as an orphan. NO-ORPHAN-005 (owner 11-08) ships the old bind when the reword has no route (`summary.fallbackBound`), so runts left = residue - fallbackBound. The diag now applies the condense in the after measure and subtracts fallbackBound. Result: the condensed bullet drops from 2 lines to 1, every bound target clean, 0 orphans left.
- `orphan-preflight-sidebar`: stale. SIDEBAR-PACKING (rule 40) reorders comma tokens (changed value, no NBSP); condense fixes 2 rows without a value change; NO-ORPHAN-005 sends a capped sidebar row to the reword. New checks: residue only from capped rows (4 of 4), runts + condensed + packed = 8 (≥ 5), changed values 5 = bound 0 + fallbackBound 3 + packed 2, every bound value NBSP-glued.
- Observation, not filed: in the sidebar run residue 4 but fallbackBound 3. One capped sidebar row has no bind candidate, so with no LLM route it ships as an orphan. With a route the reword handles it. Matches the NO-ORPHAN-005 design ("the early wrap is the last resort").
- `cl-ratio-drag-persist`: red, triaged. Its seed is a CL `type:'table'` section; RICH-BLOCK-001 Phase C upgrades every CL section to `rich_block`, so no CL table renders and the "Resize columns" handle never appears. A roller "CL table: \"The role needs\" column width" still shows in the top sliders with no table under it. Needs a new fixture against the rich_block column ratio; not fixed tonight. The orphan roller is worth a look (possible dead control).
- `experience-npage`: red, run only. Settles at `maxPage=1`, `expMap={}`; the seed no longer spans 3 pages. Not triaged.

## Band E

- **E1**: rows 130, 141, 142, 144 verified (above).
- **E2** Settings churn: PASS, 0 mutations on all 4 tabs; selftest PASS (80 per tab seen).
- **E3** button audit: 218 buttons (217 on 12-02), 0 page errors, 0 labels gone. 1 added: "What I Bring row 0 alignment" (the rich_block row-align control). 10 active/ui-only flips, timing. `docs/qa/PANEL_BUTTON_AUDIT_2026-12-03.md`.
- **E4** export/preview parity: OK (row 160 caveat stands: 0 preview Results blocks under the editor seed).

## Live attest

- `diag-live-guard-sidecars`: PASS, 9/9 served, executed, identical to repo (401s are the unauthenticated relay calls, expected).
- `browser-qa --only version-live,sidecars-live`: 2/2 PASS.
- Live `sw.js` CACHE `antcv-1.51.6767-hwic-mk-pingpong` = repo; live `app.js?v=1.51.6747-cph-bridge-live` = repo.
- `/health` 200: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.4-brand-ink-match`, docx-worker `1.14.177-role-line-one`.

## Evidence index

- `pwa/test/diag-orphan-preflight-real.mjs`, `pwa/test/diag-orphan-preflight-sidebar.mjs` (diag-only edits).
- `docs/qa/PANEL_BUTTON_AUDIT_2026-12-03.{md,json}`.
- `docs/qa/last-browser-qa.json`.

## Owner verify

- None new.

## Owner decisions

- Row 130: still owed (analytics export fix + cv-proxy deploy).
- Rows 141, 142: close calls.
- Open from 12-02: ACADEMY-EMPTY-001 hides any user's hearing-impaired line as an owner fact.

## Non-claims

- No product code changed. No deploy. No real LLM generation, so the L3 reword path was not exercised.
- `cl-ratio-drag-persist` and `experience-npage` are not proven stale or real.
- CI nightly failure not investigated.
