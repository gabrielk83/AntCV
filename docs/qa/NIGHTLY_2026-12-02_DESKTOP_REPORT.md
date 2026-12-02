# Desktop nightly 2026-12-02 (Gabo-PC, Opus 5.5)

**Outcome:** one product fix shipped and live: `1.51.6767-hwic-mk-pingpong` (HWIC-MK-PINGPONG-001). Two sidecars fought over the bullet markers of HOW I WOULD CONTRIBUTE, ~60 `sections-updated` a second at rest, without end. Row 152: 2 more diags green (`additional-partition` stale, `contribute-edit-coalesce` stale + the real bug above), 46 of 74 left. E1-E4 done. Live attest PASS.

## Preflight / sync

- `routine-preflight start` exit 3: owner WIP in the shared clone (`package.json`, `workers/access-relay/*`, untracked DAMC doc). Worked in `C:/Users/Karpg/antcv-worktrees/routine-antcv-nightly-mx66gnq0`.
- Base `1fc4aaa3` (origin/main). Claim `a6c105c9`; ships `e7e167e9` (diag), `2de16873` (fix); rebased onto `f501f01b`, pushed as `0d1b3f08`.
- TOKEN OK, expires 2026-12-06T19:11Z (4.2 d left). No DISPATCH GAP line; previous start 2026-11-29T19:06Z (2.8 d).
- Shift claim 1.51.6767-1.51.6786; used 1.51.6767.

## Duplicate / CI overlap

No CI report for today. The GitHub nightly (`AntCV nightly (cloud)`) failed again on 11-30 and 12-01 (runs 46410601936, 46724181328); carried under row 136, not read. No desktop entry for 12-02 in `REGISTER_RUNLOG.md`. Full run.

## Baseline → final

| Check | Baseline | Final |
|---|---|---|
| `run-tests.mjs pwa` | 2224 pass, 0 fail | 2228 pass, 0 fail (+4 new) |
| `boot-smoke.mjs` | glDemo=function, errors=0 | glDemo=function, errors=0 |
| `check-register.mjs` | OK, 108 rows | OK, 108 rows |
| `check-cache-bust --range origin/main..HEAD` | n/a | OK, 2 changed assets bumped |

## Bands A-D

| Row | Status |
|---|---|
| 152 `DIAG-FLEET-ROT-001` | **advanced**: `additional-partition` stale, fixed; `contribute-edit-coalesce` stale + one real bug, both fixed. 46 of 74 left. |
| HWIC-MK-PINGPONG-001 (found under 152) | **shipped** `1.51.6767-hwic-mk-pingpong`, live-verified. ACTIVE_BUGS top block. |
| 160, 159, 151, 147, 153, 154, 157 | blocked: owner decision. Not re-checked. |
| 45, 41, 19, 35 | blocked: owner session / real device / real LLM gen. Not re-checked. |

## Row 152: diags triaged

| Diag | Verdict | Detail |
|---|---|---|
| `additional-partition` | stale, fixed | Asserted `{group}` rows inside ADDITIONAL INFORMATION. Since ADDITIONAL-EXPLODE-001 (owner 06-18) the section splits into separate `languages` / `interests` / `accessibility` sections. ACADEMY-EMPTY-001 (owner 11-06) hides ACCESSIBILITY when personalInfo has no accessibility/communication line, and hides owner-fact rows ("Copenhagen Wolves") in a foreign CV. Two fixtures now: A hides both, B (positive control) shows both. Red with `antcv:disable-academy-format=1`. |
| `contribute-edit-coalesce` | stale + **real** | Stale: RICH-BLOCK-001 Phase C turns the seeded `text_bullets` section into `rich_block` at boot, so there is no `intro` field to persist; the check is now "rich_block rows intact after the burst". BOOT-STORM-DAMP-001 swallows a dispatch inside a 24 ms burst and re-sends one untagged event; the diag counts that too. Real: see HWIC-MK-PINGPONG-001. New idle check (≤ 2 dispatches in 1 s): 0 with the fix, 97 without. 3/3 green. |

## HWIC-MK-PINGPONG-001 (shipped)

- `antcv-cl-text-cleanup.js` `ensureContribStructure` (CL-V5-CONTRIB-3-CLOSE-001, owner 07-29): a first row whose bold lead names the section ("How I would contribute") is the intro, set `mk:false`; the last row too when the section has 5+ rows.
- `antcv-hwic-to-rich-block-760.js` repair path: the intro is a first row ending in ":" only. Otherwise every row gets `mk:true`.
- An intro sentence ending in "." made the two flip `mk` on every `sections-updated`. Stack tally, 1 s idle, fixture letter: 28-33 writes from 760, 30-32 from cl-text-cleanup, 32-40 damper re-sends. It does not stop. The core-comp loss guard (and every other `sections-updated` listener) wakes each time.
- Fix: 760 takes the same intro test (lead names "contribut"); in that case the closing follows the 5-row rule, so a 4-row section keeps its third bullet. Colon intros and plain bullet lists are unchanged.
- Proof: `pwa/test/hwic-mk-pingpong.test.mjs` loads both real sidecars in one vm and alternates them: 4/4 with the fix; the old 760 gives no fixed point after 40 rounds in 2 cases. Browser idle probe: 0 dispatches/s after, ~60 before.
- Cache-bust: 760 is not in the app.js lockstep set; only its `?v`, the seed, override `?v`, CACHE, TARGET moved. STALE_VERSIONS gained `1.51.6747-cph-bridge-live`.

## Band E

### E1 (stalest by `check-register --stalest`)

| Row | Status | Blocker for the rest |
|---|---|---|
| 140 `JT-EC-RESULTS-DERIVE-001` | **verified**: `earlier-career` guard ×1 in `antcv-docx-client.js`, `unit/earlier-career-no-derive` green | owner export eyeball |
| 27 `MAIN-RUNT-ORPHAN-SWEEP-001` | **verified**: 4 ORPHAN-PREFLIGHT-V3 sidecars loaded 1× each | real render / regen |
| 28 `NIL-GEN-ADAPTATION-001` | **verified**: profile-access-scrub + sidebar-relevance-cut loaded 1× each | real gen + export |
| 29 `NIL-TARGETED-STATE-STICK-001` | **verified**: `META-DRIFT-GUARD-002` ×2 src, `277-SEQUENCE-GUARD-001` ×5, `CL-HYDRATE-EXPORT-GATE-001` ×3 | leg C, signed-in session |
| 96 `CV-HEADER-BOX-001` | **verified**: `id="AntCVHeadBox"` ×1, `headerBox:` ×1 in the worker; live docx-worker `1.14.177-role-line-one` | owner export legs |

### E2 Settings-panel churn

`--selftest` PASS; real run 4/4 panels at rest. `diag-rerender-storm` OK (1.4/s page-fit attribute only).

### E3 button audit pass 2

217 buttons (218 on 11-29), 0 page errors. One flagged regression, not a fault: "100%" active → DEAD. It is the preview zoom readout (− 100% +); a click at 100% changes nothing. On 11-25..11-29 it scored "active" only because it "wrote" `antcv:coreCompGuard`, which the core-comp guard snapshots on every `sections-updated`. That was the storm firing. With the storm gone the click is a real no-op. CJLR hidden 10 → 9, 11 active ↔ ui-only flips (settle timing). Files `PANEL_BUTTON_AUDIT_2026-12-02.md` / `.json`.

### E4 export/preview parity

`RESULTS-PREVIEW-EXPORT-PARITY OK`. Row 160 caveat stands.

## Live attest

- Deploy run 46897783496 success. Live `sw.js` CACHE, seed, override `?v`, TARGET_VERSION, `antcv-hwic-to-rich-block-760.js?v` = `1.51.6767-hwic-mk-pingpong` = repo. `app.js?v` = `1.51.6747-cph-bridge-live` = repo (`app.js` unchanged).
- Live 760 carries `HWIC-MK-PINGPONG-001` (1 hit); served sha1 `dd3b6891` = git blob.
- `diag-live-guard-sidecars`: first run FAIL 4 targets (`net::ERR_FAILED`, run alongside E3), re-run 9/9 PASS. `browser-qa --only version-live,sidecars-live` 2/2.
- `/health` 200 on all four: relay `auth-41-jt-doc-size`, cv-proxy and antcv-demo-proxy `3.8.4-brand-ink-match`, docx-worker `1.14.177-role-line-one` (row 159 unchanged).

## Evidence index

- `pwa/antcv-hwic-to-rich-block-760.js` (fix), `pwa/test/hwic-mk-pingpong.test.mjs` (new), `pwa/test/diag-contribute-edit-coalesce.mjs`, `pwa/test/diag-additional-partition.mjs`.
- Commits `e7e167e9`, `2de16873` (pushed via `0d1b3f08`).
- `docs/qa/PANEL_BUTTON_AUDIT_2026-12-02.*`, `docs/qa/last-browser-qa.json`. Probe scripts were scratch-only, not committed.
- Register rows 27, 28, 29, 96, 140, 152.

## Owner-verify

- Open a letter whose HOW I WOULD CONTRIBUTE starts with a bold "How I would contribute" row ending in ".". The intro and closing rows should show no bullet marker and the editor should not stutter.

## Owner decisions

- ACADEMY-EMPTY-001 treats "hearing impaired" / "live captions" / "cochlear" as owner facts. Another user who is hearing-impaired gets that line hidden from the margin CV, with no notice. Keep, or match only the owner's exact sentence?
- Carried: band-layout header-right photo (11-29); row 160 preview Results policy; row 159 docx-worker 1.14.178 deploy; 152 manual role order; 154 banned-list import; 153 `npm audit fix`; 151 tab-claim fix; 147 proxy deploy; 157 D1 rate INSERT; 136 CI key credit (CI nightly failing daily).

## Non-claims

- No signed-in click-through, no real generation, no real export.
- The fix was verified headless on synthetic fixtures and by served bytes. Not seen in the owner's session. How many real letters hit the "." intro shape is not measured.
- The "In" → "in" lowercase on the first contribute row (C4 lead-continuation in cl-text-cleanup) was seen, not judged.
- 46 diags are still red (one, `outcomes-mode`, is row 160).
