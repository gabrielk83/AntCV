# AntCV register — CLOSED

Finished rows and their evidence. Split out of `OPEN_REGISTER.md` on 2026-08-26.
Nothing here needs a nightly slot; it is kept so a back-reference to an old row number still
resolves. Row text is verbatim.

## ROLE-PARTIAL-OVERLAP-001 — CLOSED 2027-01-01 (owner request; follow-up to row 177; PWA `1.51.7528-partial-overlap`)

_verified: 2027-01-01_

**Found.** The two limits left open under row 177, both reproduced. (1) "Alpha Lead 2017 - 2021" beside "Alpha Lead & Beta Lead 2020 - 2025" lost the first role; so did the reverse order. (2) Two roles with the identical title at one company collapsed to one on any shared year, and the survivor was the later row, even when its span was the narrower one.

**Fix.** `antcv-sections-normalize-415.js`: a visible role is dropped only when the survivor covers its years (`_yrCovers`), in `swallowMergedComponents` and in the exact-title branch of `dedupeRoles`. A component inside the merged span (owner case 2026-07-18) is still dropped; an exact duplicate still collapses, and the wider span survives.

**Tests.** `merge-component-swallow.test.mjs`: 5 new cases, 4 red before, 10/10 after.

**Limits.** A role already removed from a stored CV is not restored. A bare role dated inside an open-ended merged role ("2022 - 2024" in "2017 - present") is still shown beside it, as before. The id-based duplicate rules in `dedupeRoles` do not compare years and are unchanged.

## Row 171 — RUN-TESTS-FORCE-EXIT-COUNT-001 — CLOSED 2027-01-01 (cloud thread; owner go: "all of them"; `deploy.yml` + docx-worker `npm test`)

_verified: 2027-01-01_

**Last leg.** The flag is gone from the docx-worker, access-relay and demo-proxy lines in `deploy.yml` and from the docx-worker `npm test`. It was hiding tests there too: demo-proxy `model-table-freshness.test.mjs` ran 34 of its 60 tests with the flag on Node 22 (suite total 69-72 instead of 98). Without it: docx-worker 87, access-relay 160, demo-proxy 98, 0 fail, no hang. The `unit-tests` job has a 20 min limit so a hang fails.

_History:_

_verified: 2026-12-26_

**2026-12-26.** desktop nightly: cause proven, runner fixed. `--test-force-exit` ends a file once the tests registered so far are done. A test registered after an `await` never runs, and a failing one still gives exit 0 (minimal repro, Node 24). On this tree it dropped 5 tests on every run: `bring-761` x3 and the skeleton pair x2 (all pass). Two files needed the flag: `prv004-procbusy` (endless poll) and the new `diagrams-default` (a 60 s race timer left by `ask()`; harmless in the app). Both now unref their timers; `scripts/run-tests.mjs` runs without the flag and fails a hang after 300 s (`RUN_TESTS_TIMEOUT_MS`). Count 2283 on 3 of 3 runs (2278 with the flag on the same tree). Guard: `scripts/tests/run-tests-late-failure.test.mjs`, 2 of 3 red before. **Open leg:** `deploy.yml` still passes the flag to the docx-worker, access-relay and demo-proxy suites (so does the docx-worker `npm test`). All 610 worker tests pass without it, but an edit to `deploy.yml` re-deploys the PWA, so it is left for the owner's word.

_prev verified 2026-12-24_

_OPEN (cloud routine 2026-12-24; test tooling, no code change)._

**Found.** `node scripts/run-tests.mjs pwa` on one tree reported 2243 and then 2223 tests, 0 fail, exit 0 both times. The missing names differ per run and span several files. `--test-force-exit` is the suspect (not isolated): it ends the run before late results are reported. Run one file at a time without the flag, 299 of 300 files exit 0 with 2245 tests; `unit/prv004-procbusy.test.mjs` hangs on its watchdog timer (the reason for the flag) and passes with it. Not shown: whether a late FAILURE can be dropped the same way with exit 0.

**To close.** Give `prv004-procbusy` its own forced exit (or unref the timer), drop the flag for the rest, and get the same count on 3 runs.

## Row 160 — PREVIEW-RESULTS-DERIVED-MISSING-001 — CLOSED 2026-12-29 (owner: "Match the export"; PWA `1.51.7468-preview-results`, PREVIEW-RESULTS-EXPORT-001)

_verified: 2026-12-29_

**Fix (option A).** `antcv-roles-richblock-adapter.js` runs the export's `applyOutcomesMode` on the stored CV and draws each role's Results line from it; the bullet it came from is hidden. `antcv-academy-preview.js` starts its bullet cap from the same roles. The label follows the CV language (Resultater / Resultados), as in the export. View only: stored sections and the editor do not change. Kill: `antcv:disable-preview-results=1`.

**Found on the way, fixed.** An edit on a Results line in the preview was never saved, stored lines included (older bug): `antcv-preview-bullets-dedup-341.js` searched the stored text and did not know `role.results`. It now saves to that role, or saves nothing when the role is not certain.

**Tests.** `diag-results-preview-export-parity` (E4) now reads the rendered page and compares it with `buildPayload()`: margin, band, no JD, Danish, section mode; red with the kill switch. New `diag-preview-results-edit` and `preview-results-export.test.mjs` (7).

**Limits.** The band preview still shows more bullets than the export, which caps them; the margin preview mirrors the cap. Bullets keep their stored tense in the preview.

_History:_

_verified: 2026-11-28_

_OPEN (found by the desktop nightly, Gabo-PC, Opus 5.5, 2026-11-28, while triaging row 152 `diag-outcomes-mode`); owner call._

**Found.** Since the ROLES-AS-RICHBLOCK cutover (`3c776053`, 2026-07-14, flag `antcv:roles-richblock` default ON) the CV preview draws experience through `antcv-roles-richblock-adapter.js`. `adapt()` adds a "Results:" row only when `role.results` is a stored non-empty string. The export runs `applyOutcomesMode` (`antcv-docx-client.js:726`, wrapped by `applyAcademyFormat`): in results mode (Copenhagen Modern default; forced for the margin/academy CV) it fills `role.results` from role outcomes, proof points, the SELECTED OUTCOMES pool or the role's own bullets. The old `app.js` Results block (single source = `AntcvApplyOutcomesMode`, `__antcvRR` memo) only runs on the legacy chimera render.

**Evidence.** Headless, `diag-outcomes-mode.mjs` fixture (2 roles, no stored results, SELECTED OUTCOMES 4 items): `AntcvApplyOutcomesMode` returns Results for both roles; the preview paper has no Results text, a MutationObserver sees 0 `[data-antcv-role-results]` adds, and `AntcvApplyOutcomesMode` is never called during render. Production D1 (SELECT, 25 newest `application` rows): #3538 and #3537 11 visible roles, 0 with stored `results`; #3536 5/11; #3527 3/9. E4 `diag-results-preview-export-parity.mjs` stays green because it compares `applyOutcomesMode` with itself and never reads the DOM.

**Why not fixed unattended.** A preview-only Results row would duplicate the bullet the export promotes and hides (RESULTS-LAMINATION-003), and the copycat / pinned-result rules pick the text. It changes every Copenhagen Modern and margin preview.

**To close.** Owner picks: (A) the adapter, preview only (not `forEditor`), takes each role's Results from `AntcvApplyOutcomesMode` on the full CV (memoised like `__antcvRR`) and hides the promoted bullet, so preview = export; `diag-outcomes-mode` and a DOM-reading E4 check go green; or (B) accept the gap and document it. Then fix E4 to read the rendered DOM either way.

## Row 177 — SWALLOW-BACK-TO-BACK-001 — CLOSED 2026-12-29 (desktop nightly, found + fixed same run; PWA `1.51.7448-swallow-back-to-back`)

_verified: 2026-12-29_

**Found.** `diag-role-decomp` (row 152). "System Architect 2017 - 2020" followed by "System Architect & Change Control Lead 2020 - 2025" at the same company lost the first role on every normalize pass. `swallowMergedComponents` (`antcv-sections-normalize-415.js`) counted the shared boundary year as overlap and deleted the earlier role, with its years and bullets. It dates from `1.51.1557` (2026-07-18).

**Who was hit.** Any CV where a promotion keeps the old title inside the new one. The Innoviz roles in the 60 newest stored applications do not have this shape today (D1, read only); other companies and users were not checked. A role already removed from a stored CV is not restored by this fix.

**Fix.** Two roles that share only the boundary year are both kept. A component inside the merged span (owner case 2026-07-18, 2017 - 2025 over 2017 - 2020) is still dropped.

**Tests.** `merge-component-swallow.test.mjs`: the new back-to-back case red before, 5/5 after. `diag-role-decomp` red before, green after.

**Limits.** Partly overlapping spans (2017 - 2021 with 2020 - 2025) still drop the component. Two roles with the identical title that share a boundary year still collapse to one (`dedupeRoles`), and the dropped role's years are not merged in.

## Row 176 — JT-LIST-ARM-STATE-001 — CLOSED 2026-12-29 (job-tracker nightly, found + fixed same run; script only)

_verified: 2026-12-29_

**Found.** `gen-runner.py list` printed a default-on row (no queue entry, real JD, no application) exactly like a row the owner armed. In EMPLOYED MODE only `queue[uk]=true` may be generated. On 2026-12-29 Ambu PLM Technical Workstream Lead was listed that way; the doc had to be read by hand to see that the flag was never set.

**Fix.** `eligible_rows` returns `armed` and `arm_state`; `cmd_list` prints ARMED / default-on / flag-off per row and a count line. Which rows are eligible did not change.

**Tests.** `scripts/job-tracker/test_list_arm_state.py` drives the real `eligible_rows` and `cmd_list`: 6 of 10 red before, 10/10 after, 3 sabotages red. Live `list` reads `0 ARMED, 1 default-on`.

**Limit.** A bare `gen-runner.py run` still generates default-on rows; EMPLOYED MODE is held by the task prompt, not by the script.

## Row 174 — SHIFT-CLAIM-RACE-001 — CLOSED 2026-12-26 (desktop nightly, found + fixed same run; script only)

_verified: 2026-12-26_

**Found.** Commits `7b0f98bb` and `e3815fb9`, 8 s apart, both claimed 1.51.7188-1.51.7207. `shift.mjs claim` read origin before the first claim was pushed. Its own push was rejected, and the retry added its row back with the range computed before that claim. No harm done: the nightly used no number.

**Fix.** On the retry the claim is checked against the fresh origin rows. On an overlap the later claim moves to the next free range, prints `MOVED`, and its commit subject names the new range. The first claim on origin keeps its range. A push that keeps losing is retried 5 times, not 2.

**Tests.** `scripts/tests/shift-claim-race.test.mjs` forces the race with a git hook: 2 of 3 red before, 3/3 after. `shift-claim-shared-gitdir` 3/3.

**Limit.** A checkout on an older commit still runs the old script until it is rebased.

## Row 115 — PWA-COST-METER-OPUS55-001 — CLOSED 2026-12-26 (evidence: meter-by-model shipped, tests pin it to the relay table)

_verified: 2026-12-26_

**CLOSED 2026-12-26.** Owner 2026-12-26 "fix row 115". PWA `1.51.7188-sonnet-56`: the meter now prices a call by the model id in its usage record (inline table, longest key wins, same rule as the worker `rateFor`) and falls back to `C[provider]` only for an id outside the table. The table holds the Claude ids (fable 5.x, opus 5.x / 4.8 / 4.7, sonnet 5.x / 4.6, haiku 5.5 / 4.5) plus gpt-5.5 and gpt-5.4-mini; `pwa/test/llm-cost-provider-rates.test.mjs` pins every key to the access-relay `rateForStrict()` and evals the function out of both bundles (opus-5-6 → [4,20], opus-5 → [5,25], mistral → fallback). `q()` usage records now carry the model it sends (`claude-opus-5-6`, or the response `model` on the non-stream path) instead of the router-table label, so the `llm_call` event and telemetry `model` are right too. A thorough gen on Opus 5.6 now meters at [4,20], not [2,10].

_prev verified 2026-12-26_

**2026-12-26.** gen pin moved to `claude-opus-5-6` [4,20] (PWA `1.51.7128-claude-56`); `C.claude` still [2,10], so the client meter still runs 2x low when Opus serves. Server telemetry is now exact: D1 rows for claude-opus-5-6 [4,20] and claude-sonnet-5-5 [2,10] written 2026-12-26.

**2026-12-25.** off-cycle tune: `C.claude` still [2,10], `q()` still pins opus-5-5; no claude call since 11-08. Opus 5.6 is new at the same [4,20]; a pin swap (row 172) would not change this row's 2x gap.

**2026-12-19.** monthly tune: `C.claude` still [2,10], `q()` still pins opus-5-5; no claude call since 11-08.

**2026-12-02.** weekly tune: `C.claude` still [2,10], `q()` still pins opus-5-5; no claude call in 30 d.

_2026-11-25 weekly tune: re-verified, not fixed. `C.claude` / `C.anthropic` still [2,10], `q()` still pins `claude-opus-5-5` [4,20]. 188 calls in 30 d, none on claude. Owner call unchanged._

_2026-11-19 weekly tune: re-verified, not fixed. `C.claude` / `C.anthropic` still [2,10], `q()` still pins `claude-opus-5-5` [4,20]. 188 calls in 30 d, none on claude. Owner call unchanged._

_2026-11-12 weekly tune: re-verified, not fixed. `C.claude` / `C.anthropic` still [2,10], `q()` still pins `claude-opus-5-5` [4,20]. 195 calls in 30 d, none on claude. Owner call unchanged._

_2026-11-05 weekly tune: re-verified, not fixed. `C.claude` / `C.anthropic` still [2,10], `q()` still pins `claude-opus-5-5` [4,20]. The 11-03 session (6 calls) made no claude call; no claude row in 30 d. Owner call unchanged._

_2026-10-23 weekly tune: re-verified, not fixed. `C.claude` / `C.anthropic` still [2,10] (`app.src.js` ~1220), `q()` still pins `claude-opus-5-5` [4,20]. The 2026-10-20 session (7 calls) made no claude call, so there is still no opus-5-5 row in `llm_calls`. Owner call unchanged._

_2026-10-15 weekly tune: re-verified, not fixed. `C.claude` / `C.anthropic` still [2,10] (`app.src.js` ~1221), `q()` still pins `claude-opus-5-5` [4,20]. Still no opus-5-5 row in `llm_calls` (no LLM call of any kind since 2026-09-28, 17 days). Owner call unchanged._

_2026-10-08 weekly tune: re-verified, not fixed. `C.claude` / `C.anthropic` still [2,10] (`app.src.js` ~1221), `q()` still pins `claude-opus-5-5` [4,20]. No opus-5-5 row in `llm_calls` yet (no LLM call of any kind since 2026-09-28), so the served model on that path is still unobserved. Owner call unchanged: meter by the returned model id, app.js + cache-bust set in a shift lane._

**Found by the weekly cost-quality desktop cross-check 2026-10-01 (step 1b(ii)).** The PWA `C` map (`pwa/app.src.js` ~1207) prices `anthropic` and `claude` at [2,10], the sonnet-5 rate. The dispatcher sends provider `claude` to `q()` (`app.src.js:1811`), whose request body pins `claude-opus-5-5` [4,20] since `1.51.4666-opus55-adopt`, and meters the call with `C[a]` (`app.src.js:3251`). When opus-5-5 serves the call, the client per-generation meter (GEN-COST-CEILING-001, `window.__antcvGenCost`) and the client-reported `cost_usd` are 2x low, so the cost ceiling trips late. Server telemetry is not affected: `estimateCostUsd()` prices from D1 then `rateForStrict()` and uses the client number only on a miss. The 09-28 calls on this provider logged `claude-sonnet-5`, so the served model depends on the proxy path; the first post-adoption `llm_calls` row will show which.

**Owed:** meter by the model id the response returns (or the body's model) instead of the provider. `app.js` + `app.src.js` + full cache-bust set, in a shift lane. Owner call; not done in a cross-check run.

---

## Row 124 — CASCADE-RETIRED-IDS-2026-10-001 — CLOSED 2026-12-26 (evidence: every cascade id live in the vendor model lists 2026-12-26)

_verified: 2026-12-26_

**CLOSED 2026-12-26.** All three dead tails replaced on the owner's word. Mistral (MISTRAL-CHAIN-2026-12-001, `9bbd0c74`): large-latest, medium-latest, mistral-5-flash, small-latest. Gemini (GEMINI-CHAIN-2026-12-001): 2.5-pro, 2.5-flash, 3.6-flash, 3.1-flash-lite; 2.0-flash, 1.5-*, 1.0-pro, gemini-pro dropped (absent from v1beta/models). Anthropic: sonnet-4-20250514 and every 3.x / 2.x id dropped (absent from /v1/models). `8c4fbc83`, cv-proxy + antcv-demo-proxy `3.8.6-claude-56` (deploy runs 51982029979 + 51982159140). Freshness tests pin all three chains.

_prev verified 2026-12-26_

**2026-12-26.** owner call made for MISTRAL: chain is now large-latest, medium-latest, mistral-5-flash, small-latest (MISTRAL-CHAIN-2026-12-001, `9bbd0c74`, deployed to both proxies); 2411 / 2407 / medium-2312 / open-mistral-7b gone. STILL OPEN: the Gemini tails (`gemini-2.0-flash`, `gemini-1.5-pro`/`-002`).

**2026-12-25.** off-cycle tune: tails unchanged. FIRST LIVE COST: the 12-24 analysis request fell to `mistral-large-2411` (failed, 159 ms) and `mistral-large-2407` (60 s timeout) before `mistral-medium-latest` answered.

**2026-12-19.** monthly tune: `PROVIDER_MODELS` tails unchanged; `gemini-4-argon` off the vendor page (routes to Carbon since 12-15), key kept; naming `gemini-3.5-flash-lite` still an owner call.

**2026-12-02.** weekly tune: tails unchanged; Gemini 2.5 routing LANDED 12-01: `gemini-2.5-flash` head now served by 3.5 Flash-Lite at the same rate, `gemini-2.5-pro` re-keyed to 3.8 Flash [0.75,3.75].

_2026-11-25 weekly tune: re-verified, tails unchanged. `/v1/models` lists none of `mistral-large-2411` / `-2407` / `mistral-medium-2312`. The Gemini 2.5 routing switch is 2026-12-01 (read verbatim); this was the last tune before it. Owner call._

_2026-11-19 weekly tune: re-verified, tails unchanged. Google routes `gemini-2.5-flash` → `gemini-3.5-flash-lite` (same billed rate) and `gemini-2.5-pro` → `gemini-3.8-flash` on 2026-12-01; the 11-26 tune is the last before it. Owner call._

_2026-11-12 weekly tune: re-verified, tails unchanged (`mistral-large-2411`, `mistral-medium-2312`, `gemini-2.0-flash`, `gemini-1.5-pro` still in `workers/proxy/src/multi-llm.js`). The Gemini 2.5 routing switch on 2026-12-01 is one tune away. Owner call unchanged._

_2026-11-05 weekly tune: re-verified, tails unchanged. Related vendor change: from 2026-12-01 Google routes every `gemini-2.5-pro` request to `gemini-3.8-flash` and every `gemini-2.5-flash` request to `gemini-3.5-flash-lite`, so `gemini-2.5-pro` in a tail stops being the model it names. Owner call unchanged._

_2026-10-23 weekly tune: re-verified, unchanged. Mistral `GET /v1/models` (63 ids) still lists none of `mistral-large-2411` / `-2407` / `mistral-medium-2312`; the cascade tails still carry them. Owner call._

**Filed 2026-10-15 (weekly cost-quality tune, owner follow-up catalogue sweep).** While diffing the
vendor model pages against the rate table, the `PROVIDER_MODELS` fallback cascades in
`workers/proxy/src/multi-llm.js` and `workers/demo-proxy/src/multi-llm.js` turned out to carry ids
the vendors have retired:

- `mistral-large-2411` (Mistral Large 2.1, retired 2026-05-31), `mistral-large-2407` (Large 2.0,
  retired 2025-03-30), `mistral-medium-2312` (Medium 1.0, retired 2025-06-16) — per
  docs.mistral.ai models overview "Deprecated and retired"; `GET /v1/models` (2026-10-15, 54 ids)
  lists none of them. Live equivalents: `mistral-large-2512` (= `mistral-large-latest`),
  `mistral-medium-2604` (= `mistral-medium-latest`), `mistral-small-2603`.
- `gemini-2.0-flash`, `gemini-1.5-pro`, `gemini-1.5-pro-002` — under "Previous models" (shut down)
  on ai.google.dev/gemini-api/docs/models; the 2.5 line is "access limited to past users", the
  live fast tiers are `gemini-3.6-flash` / `gemini-3.8-flash` / `gemini-3.5-flash-lite`.

Effect: a request that falls past the cascade head reaches a dead id, fails, and burns a retry
before the next provider — a latency + retry-rate cost that the weekly tune then scores against
that provider. The head ids (`mistral-large-latest`, `gemini-2.5-pro`/`-flash`) are live, so
nothing is broken today; this is tail hygiene.

**Owner call (not done by the tune):** per SCHEDULED_ROUTINES 1a-bis(ii), editing `PROVIDER_MODELS`
is adoption, not pricing. Proposed: replace the three Mistral ids with `mistral-large-2512` +
`mistral-medium-2604`, replace the Gemini 2.0/1.5 ids with `gemini-3.6-flash` + `gemini-3.5-flash-lite`
(both keyed in the rate table), keep the current heads. Worker deploy ×2 after. Severity LOW.

---

## Row 157 — MISTRAL-LATEST-LARGE4-001 — CLOSED 2026-12-26 (evidence: D1 row written, Large 4 kept)

_verified: 2026-12-26_

**CLOSED 2026-12-26.** Owner 2026-12-26 "update d1": the `llm_provider_costs` row (`mistral`, `mistral-large-latest`, 0.70, 2.10, 1795564800) is written (9-row INSERT, 34 → 43 rows; SELECT count confirmed). Owner also chose new Mistral models over pinning `mistral-large-2512`: `mistral-large-latest` (Large 4) stays head.

_prev verified 2026-12-26_

**2026-12-26.** owner "replace mistral models with new mistral models" read as keep Large 4: `mistral-large-latest` stays head, `mistral-large-2512` not added; the D1 `llm_provider_costs` INSERT is the one call left (SQL in `COST_QUALITY_WEEKLY_2026-12-25.md` §2).

**2026-12-25.** off-cycle tune: `/v1/models` alias still Large 4 [0.70,2.10] (seventh check); the head timed out (60 s) on the only request this window; D1 INSERT still NOT applied, SQL in `COST_QUALITY_WEEKLY_2026-12-25.md` §2.

**2026-12-19.** monthly tune: `/v1/models` alias still Large 4 [0.70,2.10]; D1 INSERT still NOT applied, SQL repeated in `COST_QUALITY_WEEKLY_2026-12-19.md` §2.

**2026-12-02.** weekly tune: alias still Large 4 [0.70,2.10]; D1 INSERT NOT applied, still owed, now with a second row for gemini-2.5-pro in `COST_QUALITY_WEEKLY_2026-12-02.md` §2.

_CODE SHIPPED 2026-11-25 (weekly cost-quality tune, Gabo-PC, Opus 5.5, worktree-isolated; commit `09d14274`, PWA `1.51.6685-mistral-large4`); two owner calls open._

**Found.** `GET /v1/models` 2026-11-25 lists `mistral-large-latest` under `mistral-large-4`. The 11-05 probe had it on `mistral-large-2512` (Large 3). The 11-12 and 11-19 tunes skipped the probe, so the switch date is 11-05 < date ≤ 11-25. The id is the mistral cascade head and leads `supervisor` and `analysis`. Price [0.5,1.5] → [0.70,2.10], +40%.

**Fixed.** Explicit key in all three `RATES` mirrors, PWA `C.mistral` [0.7,2.1] in `app.js` + `app.src.js`, tests. PWA and access-relay live. `SCHEDULED_ROUTINES.md` step 1a-quinquies makes the probe unconditional.

**Open, owner.** (1) D1 `llm_provider_costs` still holds `('mistral','mistral-large-latest',0.5,1.5)`, which wins over the table; the superseding INSERT is in `COST_QUALITY_WEEKLY_2026-11-25.md` §2. (2) Keep Large 4, or pin `mistral-large-2512` (Large 3; retires 2027-03-05 by the models page, day-first dates inferred). No quality evidence for Large 4 on our prompts. (3) proxy + demo-proxy carry the old rate until row 147 deploys.

## Row 172 — CLAUDE-56-PIN-SWAP-001 — CLOSED 2026-12-26 (evidence: workers + PWA shipped, live probe through cv-proxy)

_verified: 2026-12-26_

**CLOSED 2026-12-26.** Owner 2026-12-26 "move to opus 5.6 sonnet 5.5" (Sonnet 5.5, not the proposed 5.6; both [2,10]). Workers `8c4fbc83`, cv-proxy + antcv-demo-proxy `3.8.6-claude-56` (deploy runs 51982029979 + 51982159140): cascade head `claude-sonnet-5-5`, opus tier `claude-opus-5-6`, previous pins as next fallbacks; callAnthropic default, supervisor, gen-coherence and byok canonical on sonnet-5-5; ALWAYS_THINKING covers opus-5-6 / sonnet-5-6; the pass-through sends `effort:'low'` to a Sonnet 5.5/5.6 call that set none. PWA `1.51.7128-claude-56`: gen pin `q()` + key test → `claude-opus-5-6`, router table anthropic model + 4 sidecars (data importer, doc chatbot, orphan export preflight, orphan measure bind) → `claude-sonnet-5-5`. Probes 2026-12-26: opus-5-6 400s on thinking:disabled; sonnet-5-5 with no effort spent 1,130 of 1,600 tokens thinking (6.9 s), with effort low 78 (1.1 s); live through cv-proxy after deploy: sonnet-5-5 83 out-tokens 975 ms, opus-5-6 78 out-tokens 1,363 ms, text block first. D1 rows for both ids written. Gen quality on Opus 5.6 not benchmarked.

_prev verified 2026-12-25_

_OPEN (relay cost-quality tune 2026-12-25, `COST_QUALITY_WEEKLY_2026-12-25.md` §4; owner call, writer/gen + cascade edits are owner-gated)._

**Found.** The Anthropic models overview on 2026-12-25 lists Fable 5.2, **Opus 5.6**, **Sonnet 5.6** and Haiku 5.5 as the current lineup; Opus 5.6 is the vendor's "start here" model. Opus 5.6 bills [4,20], the same as the AntCV gen pin `claude-opus-5-5`; Sonnet 5.6 bills [2,10], the same as the cascade head `claude-sonnet-5`. Both have knowledge cutoff Oct 2026 and retirement not before 2027-12-21.

**Proposed.** (1) Gen pin `claude-opus-5-5` → `claude-opus-5-6`: `pwa/app.src.js` `q()` + `app.js` (cache-bust set, shift lane) and both `multi-llm.js`. Thinking is always on, as on 5.5, so the `effort:'low'` path holds. (2) Cascade head `claude-sonnet-5` → `claude-sonnet-5-6`: thinking is "Adaptive (always on)", so `thinking:disabled` would 400 as on `sonnet-5-5`; check the OPUS55-ADOPT-001 regex in both `index.js` first. Run the gen benchmark (`COST_QUALITY_BENCHMARK_2026-07-11.md`) before either swap.

**Done so far.** Both ids keyed in the three rate mirrors (RATES-2026-12-25-001). No pin or cascade changed. Close when the owner decides (swap shipped, or declined).

## Row 147 — PROXY-POSTING-GUARD-UNDEPLOYED-001 — CLOSED 2026-12-26 (owner: "update proxy and demo proxy"; evidence: both workers deployed, `/health` 3.8.5-mistral-chain)

_verified: 2026-12-26_

**CLOSED 2026-12-26 (owner-requested deploy, Gabo-PC).** proxy run 51957279768 + demo-proxy run 51957365560 (deploy.yml, one at a time, head `9bbd0c74`), both success; `/health` 200 `3.8.5-mistral-chain` on cv-proxy and antcv-demo-proxy. Shipped POSTING-GUARD-001 (both), LLM-LOG-SERVER-001 (demo-proxy), the rate tables 11-12 … 12-25 and MISTRAL-CHAIN-2026-12-001. VERSION bumped in both workers as this row asked.

_prev verified 2026-12-25_

**2026-12-25.** off-cycle tune: cv-proxy + antcv-demo-proxy still on the 11-05 deployments; the demo cap now runs six rate tables behind (11-12 … 12-25). access-relay deployed 12-25 (`0860beb9`).

**2026-12-19.** monthly tune: `wrangler deployments list` cv-proxy 11-05T10:07Z, antcv-demo-proxy 11-05T08:38Z; still undeployed; a deploy would carry five rate tables (11-12, 11-19, 11-25, 12-02, 12-19).

**2026-12-02.** weekly tune: cv-proxy + demo-proxy still on the 11-05 deployments; deploy would carry the 11-12, 11-19, 11-25 and 12-02 rate tables.

**2026-11-25 (weekly tune, Gabo-PC, Opus 5.5):** `wrangler deployments list`: cv-proxy 2026-11-05T10:07Z, antcv-demo-proxy 2026-11-05T08:38Z. Still undeployed; cv-proxy `/health` `3.8.4-brand-ink-match`. A deploy would now carry the 11-12, 11-19 and 11-25 rate tables. Until then the demo cap meters `mistral-large-latest` at Large 3 [0.5,1.5], 1.4x under (row 157). Blocked: owner call.

**2026-11-23 (desktop nightly, Gabo-PC, Opus 5.5, HEAD `140e00bb`):** `wrangler deployments list`: cv-proxy 2026-11-05T10:07Z, antcv-demo-proxy 2026-11-05T08:38Z. Both `/health` `3.8.4-brand-ink-match`. Still undeployed. Blocked: owner call.

_previous:_ verified: 2026-11-22

**2026-11-22 (desktop nightly):** both proxies `/health` still `3.8.4-brand-ink-match`. Still undeployed. Blocked: owner call.

_verified: 2026-11-19_

**2026-11-19 (desktop nightly):** `wrangler deployments list`: cv-proxy last 2026-11-05T10:07Z, antcv-demo-proxy 2026-11-05T08:38Z. Still undeployed. `/health` both `3.8.4-brand-ink-match`. Blocked: owner call.

_verified: 2026-11-18_

**2026-11-18 (desktop nightly, E1 staleness sweep, HEAD 9774bd3a):** still undeployed. `wrangler deployments list`: cv-proxy last 2026-11-05T10:07Z, antcv-demo-proxy 2026-11-05T08:38Z. Blocked: owner call. Kept ACTIVE.

_verified: 2026-11-17_

**Re-verified 2026-11-17 (desktop nightly):** still undeployed. `wrangler deployments list`: cv-proxy last 2026-11-05T10:07Z, antcv-demo-proxy 2026-11-05T08:38Z; live `/health` both `3.8.4-brand-ink-match`. Not deployed here (owner call). Kept OPEN.

_verified: 2026-11-16_

_OPEN (found by desktop nightly 2026-11-16, Gabo-PC, Opus 5.5; no code change; owner call)._

**Found.** `91deec12` POSTING-GUARD-001 (#390, posting integrity guard for JDs and user messages) merged to main 2026-11-05 11:23 +01. `wrangler deployments list`: last cv-proxy deployment 11-05 10:07Z, last antcv-demo-proxy deployment 11-05 08:38Z. Push deploys skip `deploy-worker`; no `deploy.yml` dispatch for either worker since. The guard is not live on either proxy. Same class as DOCX-ROLE-LINE-UNDEPLOYED-001 (11-15). VERSION stays `3.8.4-brand-ink-match` in both sources, so `/health` cannot show the gap.

**Pending on these two workers:** proxy = `91deec12` + `c2c7bf0e` (rates); demo-proxy = `c2da4988` LLM-LOG-SERVER-001 + `91deec12` + `c2c7bf0e`.

**Why not deployed by the nightly.** The guard can reject live JD / message traffic; a false positive blocks generation. Shipping a merged-but-never-live feature to the production proxy is the owner's call, same as the 11-12 tune left it.

**To close.** Owner decides. If yes: bump VERSION in both `workers/{proxy,demo-proxy}/src/index.js` (so `/health` shows it), `gh workflow run deploy.yml -f target=proxy -f mode=deploy -f confirm=proxy`, watch, `/health`, then demo-proxy; one real JD analysis on antcv.pages.dev after. Closes the proxy legs of row 89 too.

## Row 168 — JT-READY-LIST-PACKAGED-001 — CLOSED 2026-12-24 (job-tracker nightly, evidence: `list` rev 445 prints the owner-packaged block, 10 rows; ready block 26 real leads, none Submitted / drafted)

_verified: 2026-12-24_

**CLOSED 2026-12-24 (job-tracker nightly, Gabo-PC).** The close condition is met: `gen-runner.py list` on rev 445 printed "NOT QUEUED, owner-packaged (10)" with Thales Denmark, WD 186, Weibel 6, RED Global 207, Siemens 267 + 268, Veo Platform, WSA x2 and Axis; the ready block held 26 real leads (the 12-20 discovery leads included) and no Submitted or drafted row.

_prev verified 2026-12-19_

_FIXED 2026-12-19 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/gen-runner.py` + `test_ready_list_packaged.py`; no `pwa/` asset, no version consumed)._

**Found.** The owner cleared the clock flag on the hand-packaged rows named by rows 118 and 127. With `queue=False` and no artifact, `unqueued_ready_rows` listed them under "NOT QUEUED but ready ... real JD, no application yet ... flip the clock in the tracker to include one". Rev 441: 10 of 42 listed rows were Submitted / CV drafted / CV/CL drafted with a 📦 package line (Thales Denmark, WD 186, Weibel 6, RED Global 207, Siemens 267 + 268, Veo Platform, WSA x2, Axis). Arming one from that list drafts a duplicate of a package the owner already sent.

**Fix.** `owner_packaged_hit(row)` returns (status hit, package hit) on the same regex and 📦 test `owner_packaged_rows` used; that function now calls it. `unqueued_ready_rows(doc, packaged=False)` keeps real leads only; `packaged=True` returns the hand-packaged rows (with status). `print_unqueued_summary` prints them in a second block, "NOT QUEUED, owner-packaged (n) ... Arming one drafts a duplicate", also when there are no real leads. Eligibility unchanged (report-only).

**Tests.** `test_ready_list_packaged.py`, 22 checks on the real functions: live 12-19 shape split, status carried, each signal alone, closed / default-on / has-application excluded from both lists, `owner_packaged_rows` unchanged, both headers, ready block clean, packaged block alone, silent when empty. Pre-fix source: red (TypeError, no `packaged`). Sabotages by line: split off 8/22, package marker off 2/22, block call off 2/22, early-return call off 1/22; restored 22/22. 38/38 job-tracker python files PASS (`test_owner_packaged` 19, `test_closed_row_gate` 43, `test_jd_archive` unchanged). Live `list` rev 442: ready 25, owner-packaged 10.

**To close.** The next nightly `list` prints the owner-packaged block and no Submitted / drafted row in the ready block.

## Row 161 — POSTING-MAINTENANCE-001 — CLOSED 2026-12-24 (job-tracker nightly, evidence: 26 days since the fix with no SUSPECT on a maintenance URL)

_verified: 2026-12-24_

**CLOSED 2026-12-24 (job-tracker nightly, Gabo-PC).** The second close condition is met: the 14-day window ended 2026-12-12, and no sweep since the 11-28 fix (job-tracker 11-29, 12-04, 12-07, 12-19, 12-24; position-discovery runs incl. 12-20) logged a SUSPECT on a maintenance URL. Tonight: 52 checked, one ERROR (DTU Nanolab jobindex HTTP 502, strike 0/2), no maintenance redirect. The ERROR path stays covered by the 9 checks in `test_check_postings.py`.

_prev verified 2026-11-29_

**RE-VERIFIED 2026-11-29 (job-tracker nightly, Gabo-PC).** Workday answered: `nvidia_2` LIVE (HTTP 200), `postingcheck` misses 0, last_strike cleared. No maintenance redirect tonight, so the ERROR path was not exercised live. Close rule unchanged (an ERROR "maintenance page" line, or 14 days with no maintenance SUSPECT, i.e. 2026-12-12).

_FIXED 2026-11-28 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/check-postings.py` + `test_check_postings.py`; no `pwa/` asset, no version consumed)._

**Found.** Tonight's sweep: NVIDIA / Interconnect Hardware Engineer (nvidia_2, Workday) read `SUSPECT -> strike 1/2`, "redirected to non-posting page https://static.community.workday.com/maintenance-page.html". Workday was in maintenance; the ad says nothing either way. SUSPECT is soft evidence, so a second maintenance night on a later day would have archived a live posting. Workday hosts many tracked rows (NVIDIA, Ambu, Demant, Danaher), so one long outage could hit several.

**Fix.** `classify`: inside the existing "redirected, final URL has no job path" branch, a final URL whose host or path names maintenance (`_MAINT_URL`: maintenance, /outage, /unavailable.html) or a landing page that says "down for / under / scheduled / planned maintenance" or "we're performing (scheduled) maintenance" (`_MAINT_TEXT`, first 3000 chars) returns ERROR "redirected to a maintenance page". ERROR is in neither grade and never strikes; the strike count holds. A redirect onto another POSTING whose slug says maintenance never reaches the branch (stays LIVE); an un-redirected JD that mentions scheduled maintenance is untouched.

**Tests.** 9 new checks on the real `classify` (Workday URL, maintenance host, two landing-page wordings, ERROR not in HARD/SOFT, detail text, plain off-posting redirect stays SUSPECT, maintenance-technician posting stays LIVE, un-redirected JD stays LIVE). Pre-fix source: 6 red. Sabotages by line: drop URL arm (4 red), drop text arm (2), disable branch (6), break regex (4), move the check ahead of the job-path test (2). Restored: PASS; 37/37 job-tracker python files green.

**Live.** `check --only nvidia_2` (dry run) after the fix: `ERROR -> strike 1/2`, "redirected to a maintenance page https://static.community.workday.com/maintenance-page.html", nothing written. Tonight's applied strike 1 stays; it cannot advance while Workday is in maintenance, and the next LIVE resets it.

**To close.** A sweep prints ERROR "redirected to a maintenance page" for a row and leaves its strike alone, or 14 days pass with no SUSPECT on a maintenance URL.

## Row 163 — FOLLOWUP-FLAG-DATE-001 — CLOSED 2026-12-19 (job-tracker nightly, evidence: `due` lists both Siemens rows with `since_kind` owner-flag)

_verified: 2026-12-19_

**CLOSED 2026-12-19 (job-tracker nightly, Gabo-PC).** The close condition is met: `followups.py due --json` on rev 442 lists Siemens 267 (`siemens_pm_ea_525564`) and 268 (`siemens_pm_rd_523884`) at 20 d with `since_kind` "owner-flag", read from "Submitted (owner 2026-11-29)" in the flag cell. The three other due rows read first-seen.

_prev verified 2026-12-03_

_FIXED 2026-12-03 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/followups.py` + `test_followups.py`; no `pwa/` asset, no version consumed)._

**Found.** `followups.py due` on rev 425 printed both Siemens rows (267 `siemens_pm_ea_525564`, 268 `siemens_pm_rd_523884`) as "no readable submitted date - run stamp or set-submitted". Both are Submitted with no `followups` record, and each flag cell opens with "📤 Submitted (owner 2026-11-29)". The owner's date was on the row; the tool read only `followups[uk].submitted`. A first-seen `stamp` would have dated them to the stamp night, a later date than the real one, so the follow-up would come late.

**Fix.** `flag_submitted_day(row)` reads `\bSubmitted \((?:owner )?(20\d\d-\d\d-\d\d)\)` from the flag cell (col 10). `due`: the flag date is used when there is no record or the record is a first-seen stamp (a lower bound), with `since_kind` "owner-flag"; a `set-submitted` owner date still wins; an undated flag is still a date problem. `stamp`: a row with no record gets the flag date with source "owner-flag", else today as first-seen; existing records are never rewritten.

**Tests.** 15 new checks on the real `flag_submitted_day` / `due` / `stamp` (multi-line flag, optional "owner ", undated flag, word boundary, short row, not-yet-due, still-a-problem, beats first-seen, loses to owner, non-Submitted ignored, due on day 10, stamp scope, stamp source, first-seen kept). Pre-fix source: red (AttributeError). Sabotages by line: regex never matches, due branch off, flag loses to first-seen, stamp branch off, "owner " mandatory, `\b` dropped: all 6 red. Restored: PASS (29 checks); 37/37 job-tracker python files green. Live read-only `due`: the two Siemens lines are gone, Thales Denmark still due (25 d).

**To close.** The first live `stamp` that writes an owner-flag date, or `due` on 2026-12-09 listing Siemens with `since_kind` owner-flag.

## Row 144 — DEADLINE-ROW-NOTE-001 — CLOSED 2026-12-19 (job-tracker nightly, evidence: Demant PM Diagnostics archived EXPIRED on its row-note deadline)

_verified: 2026-12-19_

**CLOSED 2026-12-19 (job-tracker nightly, Gabo-PC).** The close condition is met: the step 1b sweep printed `[EXPIRED] Demant / Project Manager, product development (software focus), Demant Diagnostics -> ARCHIVED (stated deadline 2026-12-14 has passed (row note))`, rev 441 → 442.

_prev verified 2026-12-03_

_E1 sweep 2026-12-03 (desktop nightly): `scripts/job-tracker/test_check_postings.py` PASS. No sweep has archived a row on a row-note deadline since; row stays open._

_prev verified 2026-11-11_

_FIXED 2026-11-11 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/check-postings.py` + `test_check_postings.py`; no `pwa/` asset, no version consumed)._

**Found.** Step 1b archived FMI / Teknisk projektleder til Forsvarets data- og AI-projekter (row 184) on 11-11 because jobindex said "annoncen er udløbet". Its deadline was 2026-11-09, so the 11-09 sweep should have archived it (DEADLINE-RELEVANCE-001: today counts as passed). The stored posting text (`jd[forsvarsministeriets_2]`, 6000 chars) has no deadline line; the date lived only in the row note (col 6, written by discovery: "Deadline 2026-11-09, start 2027-01-01"). Three rows in the live doc carry a row-note deadline (163, 184 archived; 240 future, 2027-01-06).

**Fix.** `probe_rows` reads the row note with the same `deadlines.find_deadline` only when the posting text states no deadline; the posting text wins when both have one. The engaged guard (`is_engaged`) still applies. The verdict detail names the source ("row note" / "posting text").

**Tests.** 5 new checks in `test_check_postings.py` driving the real `probe_rows` with a fake probe: FMI-shaped row archived with no network probe; future row-note deadline left to the probe; posting-text future deadline beats a past row-note deadline; engaged row never archived. Pre-fix (HEAD `check-postings.py`): 2 FAIL. Sabotage line 523 (`jd_deadline = None`): red. Sabotage line 522 (`if True:`, row note always wins): red. Restored byte-identical, PASS. `test_deadlines.py` 14/14, `run-tests.mjs` ALL PASS. Tonight's live doc: no row changes verdict (the only open row-note deadline is in 2027). Close after a sweep archives a row on its row-note deadline.

## Row 167 — PROFILE-OPENER-RICHBLOCK-001 — CLOSED 2026-12-07 (desktop nightly, shipped `1.51.6847-profile-opener`, live-verified)

_verified: 2026-12-07_

**CLOSED 2026-12-07 (desktop nightly, Gabo-PC, Opus 5.5).** Found by row 152 (`diag-unsolicited-opener` triage). PROFILE-UNSOLICITED-GENERIC-001 (owner, repeated; 1.50.503) rewrites a no-JD profile that leads with a niche identity ("Electro-optics and hardware-software product architect with 15+ years ...") to "Product and project professional with 15+ years ...". `neutralizeUnsolicitedOpener` in `antcv-sections-normalize-415.js` returned early unless `s.content` was a string. RICH-BLOCK-001 made PROFILE a rich_block (the text sits in `items[].t`), so the guard has not fired on any profile since then.

**Fix.** A rich_block branch rewrites the first non-empty, non-group body row with the same rule; the text shape is unchanged; leads, groups and later rows stay as stored; a JD still leaves the profile alone; idempotent.

**Evidence.** `diag-unsolicited-opener` (read fixed to content or items[].t): no-JD rewrite FAIL on the old file, 4/4 OK after. `unit/profile-opener-richblock.test.mjs` runs the real function from the sidecar: 4/4, 2 red on the old file. `run-tests pwa` 2233/0 (2229 + 4). Boot-smoke clean. Live: see the run-log entry for 2026-12-07.

## Row 165 — JOBSRC-FREEHIRE-APPLYURL-001 — CLOSED 2026-12-07 (position-discovery, evidence: fetcher freehire 1,623 rows over 44 queries)

_verified: 2026-12-07_

**CLOSED 2026-12-07 (position-discovery, Gabo-PC).** The close condition is met: `job_sources.py --source all` over 44 queries returned freehire 1,623 rows (1 on 12-02 and 12-04), 0 source errors. Residual (go links do not dedupe by URL) unchanged; the discovery vet matched on company + title.

_FIXED 2026-12-05 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/job_sources.py` + `test_job_sources.py`; no `pwa/` asset, no version consumed)._

**Found.** The 12-04 position-discovery run logged freehire at 1 row on two runs in a row (905 on 11-27) and left it uninvestigated (owner ask 3). Live probe 12-05 (`q=engineer`, `countries=dk`, `posted_within_days=14`): HTTP 200, 50 rows, `url` empty on 50 of 50, `apply_url` set on 50 of 50 as `https://freehire.me/api/v1/go/<slug>?src=web` (302 to the employer page, e.g. jobs.danfoss.com). `parse_freehire` skipped any row without `url`, so the source returned nothing. The health check did not flag it: the yield was 1, not 0, and the junk scan only sees parsed rows.

**Fix.** When `url` is empty, `parse_freehire` takes `apply_url`. A freehire go link is cut to `https://freehire.me/api/v1/go/<slug>` (`_FREEHIRE_GO`, drops `src=web`) so one ad keeps one stable link; any other `apply_url` goes through `_strip_tracking` like a normal url. A real `url` still wins.

**Tests.** 7 new checks on the real `parse_freehire` with row shapes from the live payload: url "" kept, url None kept, go link loses `src=web`, www host kept, direct employer apply_url kept with utm stripped, real url wins, no-link row dropped, closed go row dropped, company/location/via/posted still read, the go pattern refuses a look-alike host. Pre-fix source: red (IndexError). Sabotages by line: fallback off (571), `src` kept (574), non-go apply_url dropped (574): all 3 red. Restored: PASS (95 checks); 37/37 job-tracker python files green. Live through the real `search_freehire`: engineer 50, optics 12, projektleder 50.

**Residual.** A go link is not the employer URL, so a freehire row does not dedupe by URL against the same ad from jobnet or jobindex; the discovery vet still matches on company + title. Resolving each redirect would cost one request per row (about 900 a run); not done.

**To close.** A position-discovery run whose fetcher line shows freehire back in the hundreds.

## Row 164 — CL-ROLLER-DEAD-001 — CLOSED 2026-12-04 (desktop nightly, shipped `1.51.6807-cl-roller`, live-verified)

_verified: 2026-12-04_

**CLOSED 2026-12-04 (desktop nightly, Gabo-PC, Opus 5.5).** Found by row 152 (`cl-ratio-drag-persist` triage, 12-03). The top-bar CL roller ('CL table: "The role needs" column width') showed on every cover letter, but RICH-BLOCK-001 made every default CL section a rich_block and BRING-RICH-BLOCK-001 converts a 'bring' table back on sight; rich_block never reads `clTableRatio`, so the roller resized nothing. Fix: the roller renders only when an "on" CL section is `type:'table'` (a section the user set to the 2-column format), where it still drives the table. One surgical site in `pwa/app.js` (anchored on the roller title, `xo` = sections state), mirrored in `pwa/app.src.js` (`ro`). Evidence: `pwa/test/diag-cl-ratio-drag-persist.mjs` phase A red before (roller shown, bar mounted), green after; phase B green both times (drag 25 -> 38 %, held through a re-render). `run-tests pwa` 2229/0, boot-smoke clean, deploy run `47342983769` all jobs green, live `sw.js` CACHE and `app.js?v` = `1.51.6807-cl-roller`, bundle marker served, `browser-qa version-live,sidecars-live` 2/2.

## Row 158 — POSTING-FINAL-SKIP-001 — CLOSED 2026-11-28 (job-tracker nightly, evidence: the sweep printed "skipped 14 row(s) with a final outcome" and probed 75)

_verified: 2026-11-28_

**CLOSED 2026-11-28 (job-tracker nightly).** `check --apply` on rev 418: `checked 75 row(s)`, `skipped 14 row(s) with a final outcome (Rejected / Offer declined / Withdrawn / Hired)`. Rows 6 and 91 no longer print `GONE -> KEPT`; 14 fewer LinkedIn requests per sweep. No code change since the fix.

_FIXED 2026-11-27 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/check-postings.py` + `test_check_postings.py`; no `pwa/` asset, no version consumed)._

**Found.** Tonight's sweep probed 85 rows. 14 had a final outcome (Rejected 12, Offer declined 2). Since row 156 a sent row can never be archived, so their probes decide nothing, yet each is a LinkedIn guest-API request toward the 429 limit that has cut sweeps short before (POSTING-RATE-DOMAIN-001). Rows 6 and 91 printed `GONE -> KEPT` and would every night.

**Fix.** `FINAL_STATUSES` = Rejected, Offer declined, Withdrawn, Hired (exact, case- and space-insensitive). `probe_rows` skips such a row before any probe or `postingcheck` write and counts it; `--only` still probes a named row. The report prints `skipped N row(s) with a final outcome`; `--json` carries `skipped_final`. "No response", "Offer", Submitted and Interview stay probed: the process is open and the ad state is information.

**Tests.** 17 new checks drive the real `probe_rows` and `cmd_check` with a counting fake network (no probe call, `postingcheck` untouched, band unchanged; 7 open statuses still probed; a mixed sweep; the `--only` override; report and JSON lines). The row 156 loop now names its final-status rows with `--only`, so the KEPT path stays covered. Pre-fix source: red (`cp.is_final` missing). 8 sabotages by line (468, 472, 639 x2, 641, 681, 734, 746) each red; restored PASS; 37/37 job-tracker python files green; `run-tests.mjs` ALL PASS.

**Live.** Offline on the rev 417 mirror: 85 probe-eligible rows, 14 final. Dry run `check --limit 3`: 3 LIVE, `skipped 4 row(s) with a final outcome`, nothing written.

**To close.** The next `check --apply` sweep prints `skipped 14 row(s)` (or the current count) and probes about 71.

## Row 146 — DISCOVERY-MED-MUST-NEGATION-001 — CLOSED 2026-11-27 (position-discovery, evidence: the 11-15 repro ad, Ambu NPI Engineer, passed live with a negated medical must in its fit note; pre-fix gate skips it)

_verified: 2026-11-27_

**2026-11-27 (position-discovery, Gabo-PC). CLOSED.** 4 added, 1 skipped (pay gate, DTU Nanolab). Ambu / NPI Engineer (Process Development), the ad that found this row on 11-15, came back; its `fit` note read "medical-device experience 'likely' (not a must)". Pre-fix `_evidence_gate` (`e5602975^`): skip, "medical-device experience is a must"; current: `None`; `add` wrote row `ambu_10`. Both legs now proven on live data (language 11-25, medical 11-27).

**2026-11-25 (position-discovery, Gabo-PC).** 7 added, 0 skipped. First negated must in a live ad: TICRA "English is the working language, and Danish is not required". Pre-fix script (`e5602975^`): `_language_gate` FLAG on that sentence; current script: PASS. Language leg proven live. No candidate carried a negated medical must, so the medical leg rests on its unit tests; row stays open.

**2026-11-23 (position-discovery, Gabo-PC).** 5 added, 0 skipped, but no candidate carried a negated must: the pre-fix `_evidence_gate` (`e5602975~1`) also passes all five. Close test not exercised; row stays open.

**FIXED 2026-11-20 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; script only, no version consumed).** Probe on `origin/main` `baa2f874`: "Medical-device experience is not a must.", "... is not required.", the CellaVision fit note and "Erfaring med medicinsk udstyr er ikke et krav." all returned a must; `_language_gate("Fluent Danish is not a requirement.")` returned FLAG. Fix: `_NEG_MUST` (not / no / never + must / required / requirement / mandatory / essential / necessary / needed / prerequisite; Danish ikke (et) krav / nødvendig / påkrævet / obligatorisk / forudsætning, krævet ikke; Swedish krävs inte, inte (ett) krav). `_medical_must` tests `_MUST` on the sentence with negated phrases removed, so a second, real must still gates; `_language_gate` skips a sentence carrying a negated requirement. 13 checks in `test_discover_positions.py` (real `_medical_must`, `_evidence_gate` with the Ambu fit note, `_language_gate`), musts kept as controls. Red: 8 pre-fix; sabotage line 305 → 5; sabotage line 367 → 3. Restored: 115/115 PASS. **Pending (next run):** the next position-discovery run skips no row on a negated must, then CLOSE.

_OPEN (found by position-discovery 2026-11-15, Gabo-PC, Opus 5.5; script only, no `pwa/` asset)._

**Found.** `discover-positions.py add` skipped Ambu / NPI Engineer (Process Development) with "evidence gate: medical-device experience is a must". The quoted sentence was the routine's own `fit` note ("Medical-device experience 'likely', not a must"). The posting says "you likely have experience within healthcare or the medical device industry", for which `_medical_must` correctly returns `None`. Probe on the worktree copy: "Medical-device experience is not a must." and "Medical-device experience is not required." both return the sentence: `_MUST` matches `must` / `required` with no negation check, and no soft marker covers "not".

**Impact.** Low. One T3 lead lost this run; a real posting that says "medical device experience is not required" would be skipped the same way.

**Fix.** Treat "not (a )?must", "not required", "not mandatory", "not essential" as soft in `_medical_must` (check `_LANG_MUST` for the same shape). Negative controls: the two probe sentences pass; "is required" and "must have" stay musts. Until then, discovery `fit` notes avoid the word "must".

**2026-11-19 (position-discovery, Gabo-PC).** Second occurrence: `add` skipped CellaVision / Test Leader - Scanner Solutions & Hardware on the routine's `fit` text "Medtech / regulated experience 'preferred', not a must". The posting reads "... MedTech, or another regulated industry is preferred." Re-added with `override_gate` + reason. Still open; same fix.


## Row 156 — POSTING-SUBMITTED-KEEP-001 — CLOSED 2026-11-27 (job-tracker nightly, evidence: the sweep printed KEPT for rows 6 and 91 and left their status and band alone)

_verified: 2026-11-27_

**CLOSED 2026-11-27 (job-tracker nightly).** `check --apply` (no code change in `apply_verdict`): GONE strike 2/2 on row 6 (Hamamatsu Optical Engineer II) and row 91 (Hamamatsu Optical Engineer for R&D Projects), both now Rejected; the report printed `KEPT (Rejected: the application outlives the ad)` for both, `0 archived`. Pulled rev 417: both rows OPEN, status Rejected, band DDEBF7, queue false; `postingcheck` holds the strike, no `archived_on`. Also survived a 409 replay (rev 415 → 416 → 417).

_FIXED 2026-11-25 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/check-postings.py` + `test_check_postings.py`; no `pwa/` asset, no version consumed)._

**Found.** Tonight's sweep put row 6 (Hamamatsu Optical Engineer II, status Submitted) at GONE strike 1; the next sweep would have written "Archive / closed" over Submitted. It has happened before: row 135 Elma, Submitted 2026-11-08, archived 2026-11-15 on "annoncen er udløbet". Of the rows with a `status_history`, Elma is the only casualty; older rows have no history to check. An archived row also leaves `followups.py due` (status must be Submitted).

**Cause.** `is_engaged` guards only the stored-deadline path (`probe_rows`). `apply_verdict`, which every probe verdict goes through, had no status check, so CLOSED / EXPIRED / GONE / SUSPECT archived a sent row.

**Fix.** `is_sent(row)`: exact tracked status in Submitted, Applied, Interview, Offer, Hired, Offer declined, Rejected, No response, Withdrawn. `apply_verdict` never archives such a row (first pass and 409 replay); the verdict and strike count are still recorded, and the report prints `KEPT (<status>: the application outlives the ad)`. Drafted and proposed rows archive as before: a closed ad can no longer be answered.

**Tests.** 18 new checks drive the real `probe_rows`, `reapply_results` and `cmd_check` with a fake network, 17 red pre-fix (12 on behaviour, 5 only because the `kept` field did not exist; the 18th is the WALLED control); 12 sabotages by line red (455 x2, 456, 461 x4, 562, 574, 734 x2, 735); restored PASS. **Live (dry run, `--only`):** row 6 prints KEPT, row 91 (CV/CL drafted) strike 1/2.

**Not done.** Row 135 Elma was not restored: a data write outside this routine's task. **OWNER:** set Elma back to Submitted, or leave it archived.

**To close.** A sweep with `--apply` prints KEPT for a sent row and leaves its status and band alone (expected next run, row 6).

## Row 159 — JT-DOC-SIZE-001 — CLOSED 2026-11-25 (evidence: two routine runs after the trim, no conflict line, doc under the 1.8 MB warning)

_verified: 2026-11-25_

**CLOSED 2026-11-25.** Close condition met by two runs logged in `REGISTER_RUNLOG.md`, both on a checkout that holds `005b4be1`: the job-tracker nightly (doc 1,352,735 bytes, no conflict line on its first `pull --render`, rev 399: row 155 below) and position-discovery (doc 1,396,567 bytes at rev 402, "no conflict line"). Neither log names the JT-DOC-SIZE-001 line; it prints only past 1,800,000 bytes. Growth since the trim: 1,336,094 → 1,396,567 bytes with 10 new rows, about 60 KB in a day and a half, against a mean of 17 KB a day from 10-30 to 11-23.

_FIXED 2026-11-24 (owner-approved, desktop session, Gabo-PC, Opus 5.5, worktree-isolated; PR #407 `005b4be1`; `workers/access-relay` + `scripts/job-tracker`; no `pwa/` asset, no version consumed)._

**Found.** `job_tracker.doc` is one string per user. Cloudflare's D1 limits page (modified 2026-11-20): maximum string, BLOB or table row size 2,000,000 bytes. Live: 1,374,012 bytes on 10-30, 1,744,525 on 11-23, 1,803,683 at rev 393, 1,805,180 at rev 394. `jd` alone was 1,241,810 bytes: 194 closed rows 918,348, 61 open rows 318,631.

**Readers of `doc.jd`.** Island (JD icon and filter, Open, "Save submitted version", Top-5 score, Ask-AI list), `gen-runner.py` (eligible / ready / owner-packaged), `check-postings.py` (deadline), `discover-positions.py` (eligibility sweep), `interview_prep.py`, `job-tracker-sync.py` (merge). No other worker. They disagree on "closed": the sweep reads the band, the eligibility sweep the status, gen-runner and the island either. Open on a row with an application sends `doc.jd` to that application, so a marker there could overwrite its ad text.

**Fix.** (1) Relay PUT: `doc_bytes`, `size_warning` past 1.8 MB, size on a failed write; it never refuses a write. (2) `job-tracker-sync.py`: `status` size + warning; `pull` (nightly) and `push` the warning. (3) `jd_archive.py plan / apply / show / restore`: a row moves only when every reader skips it (Archive band AND Archive status), closed 14+ days ago, no application, package, submitted version, interview, follow-up, pin or armed flag. Stored in `application_snapshot` kind `jd_archive` (insert-only, already in the account copy and delete). The key keeps a ~100-character marker: both mergers union keys, so a removed key comes back from a stale copy.

**Live, 2026-11-24.** Backup `~/.antcv/job_tracker_backups/job_tracker_rev394_20261124-102858.json` (read back). 97 texts archived and read back word for word; doc rev 394 → 395, 1,805,180 → 1,336,094 bytes. D1: 273 rows, 255 jd keys, 97 markers; `application_snapshot` 97 rows, 503,380 bytes. Against the backup: only `jd.*` changed, rows identical, nine nightly reads identical. `pull` on a copy of the Drive files converged to the cloud byte count.

**Stays in the doc (closed rows with ad text at rev 393).** 38 with an application (164 KB), 29 closed for some readers only (136 KB), 20 closed under 14 days ago (102 KB), 6 packaged by hand (32 KB), 4 short or undated (5 KB).

**Live, 2026-11-25.** The job-tracker nightly read the doc at 1,352,735 bytes (67.6%), pulled rev 399 and 400 and rebuilt the Excel. Its POSTING-SUBMITTED-KEEP-001 (row 156) showed the sweep could write an Archive status over Submitted, so the 97 rows were re-checked: of the 9 already present in the 2026-08-20 copy none was sent or drafted, none of the 97 matches any of the 96 stored applications by company and role, no flag says sent. Elma (135) was never in the set: its `status_history` holds Submitted and it closed 9 days before.

**When the warning returns.** 403 KB of room at 1,396,567 bytes: about 24 days at 17 KB a day, about 10 at the pace since the trim. Report `jd_archive.py plan` to the owner; `apply` only on the owner's word.

## Row 155 — SYNC-SUPPORT-STUB-001 — CLOSED 2026-11-25 (job-tracker nightly, evidence: next run printed no `support` conflict and no local-only count)

_verified: 2026-11-25_

**CLOSED 2026-11-25 (job-tracker nightly).** First `pull --render` of the run (rev 399, no code change in `job-tracker-sync.py`): no conflict line, no local-only `support` count; the render dropped or restored the blocks the build re-derives.

_FIXED 2026-11-24 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/job-tracker-sync.py` + `test_sync_merge.py`; no `pwa/` asset, no version consumed)._

**Found.** `pull --render` printed `conflicts (local kept): support[academic_work_client](local-wins)`, a first. The 11-23 render had left the derived stub (ROLE / FIT / FLAG) in the local doc; on 11-23 the cloud gained a real block for that row (WHY BEST FIT, SALARY EXPECTATION); both differ from the base, so the stub won the merge. `_reassert_support` put the cloud block back because the run rendered; a plain `pull` or a 409 `push` would have kept the stub and overwritten the cloud. The "149 local-only entries" every run reports (runlog: "do not push") are the same thing: on rev 394, 149 of 149 restate their own row line by line, 0 hold anything else. Measured: local doc 1,898,004 bytes vs cloud 1,805,180, so one `push` would have added 92,824 bytes toward the 2,000,000-byte D1 limit (JT-DOC-SIZE-001).

**Fix.** `_is_row_stub(text, row)`: header equals the one the build derives, and every other line is found in the row’s fit or flag cell (a flag the sweep later prepended "posting closed" to still matches). `_merge_uk_dict` skips such a local `support` block (checked against the local and the cloud row): never local-only intel, never beats a cloud block. `_reassert_support` drops it after the build instead of letting it fill an empty key. A block with one extra line (NEED, WHY BEST FIT, an edited FIT) is real and keeps the old rules. The local-only count now reads the merged doc.

**Tests.** 3 new tests drive the real `cmd_pull` / `_merge` / render; 3 red pre-fix; 9 sabotages by line (278, 280 x3, 294 x2, 323 x3) each red; restored 13/13 PASS; 37/37 job-tracker python files green. **Live (rev 394, three `pull --render`).** No conflict, no local-only count, local `support` 273 → 124 = cloud, local doc = cloud doc key for key, `status`: "local edited since last sync: False". Excel rebuilt (273 rows, 218 inbox leads). No `push` was run. Close after the next job-tracker or discovery run prints no `support` conflict and no "kept N local-only" line.

## Row 150 — SYNC-ENVELOPE-STALE-001 — CLOSED 2026-11-24 (job-tracker nightly, evidence: next run printed no `envelope` conflict)

_verified: 2026-11-24_

**CLOSED 2026-11-24 (job-tracker nightly).** First `pull --render` of the run (rev 394, before any code change) printed no `envelope` conflict; local envelope = cloud; `postingcheck` merged. The one conflict it did print is a `support` stub: row 155.

_FIXED 2026-11-23 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/job-tracker-sync.py` + `test_sync_merge.py`; no `pwa/` asset, no version consumed)._

**Found.** `pull --render` printed `conflicts (local kept): envelope(local-wins)` on every run. Cloud vs local vs snapshot on rev 392: snapshot = cloud, local differs in two cells, both shorter prefixes of the cloud text (Salary and Work tasks notes, the 2026-11-01 additions missing). The island appends reject reasons and rulings to the notes cell; nothing edits the envelope locally (`import-xlsx` reads only Weekly Tracker, the build re-emits what it read). `_merge` started from `dict(local)` and never took the cloud envelope, so the Excel Dream Envelope tab was stale since 2026-11-01 and a `push` would have reverted the owner’s ruling. Same cause: cloud-only top-level keys never reached the local doc; `postingcheck` (209 records) was missing, so a `push` would have wiped the strikes. Generation and discovery read the relay doc, so neither was affected.

**Fix.** `_merge_envelope`: per-dimension 3-way; local unchanged since base or a pure prefix of the cloud cell takes the cloud; a real local edit stays; a real both-changed dimension keeps local and is named in the conflict line. `_merge` keeps cloud-only top-level keys. `postingcheck` added to `UK_DICT_FIELDS`.

**Tests.** 3 new tests drive the real `cmd_pull` / `_merge`; 3 red pre-fix; sabotage lines 266, 321, 333, 334 (two ways), 335, 358, 361 each red; restored 10/10 PASS. **Live:** `pull --render` twice on rev 392 → no envelope conflict, local envelope = cloud, `postingcheck` 209 = 209, both 2026-11-01 notes in the Excel tab. Close after the next job-tracker or discovery run prints no `envelope` conflict.

## Row 149 — POSTING-5XX-SOFT404-001 — CLOSED 2026-11-23 (position-discovery, evidence: live sweep archived VML MAP on strike 2)

_verified: 2026-11-23_

**CLOSED 2026-11-23 (position-discovery).** `check-postings.py check --apply`: 76 probed, 75 LIVE, VML MAP (WPP) / Product Specialist GONE (HTTP 500 serving a 404 page), second day → archived, doc rev 389 → 390. 0 ERROR rows in the sweep.

**FIXED 2026-11-22 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; script only, no version consumed).** `scripts/job-tracker/check-postings.py` + `test_check_postings.py`.

**Symptom.** VML MAP (WPP) / Product Specialist (Catalyst Adoption) read ERROR HTTP 500 for 18 sweep days (since 2026-10-20). ERROR never counts, so the row could never archive and the owner was asked to drop the URL by hand on every run.

**Diagnostic.** curl with a browser UA: the position URL answers HTTP 500 with the site's 404 page (`<title>404</title>`, `metadata-keywords` "404, page not found"). A bogus position id on the same path answers the same 500. A live position taken from `wt-map.com/careers` answers 200 with a real title. The careers index does not list 8600453002. The Greenhouse board API for the `map` board returns 404 for 8600453002 and 200 for the live id. The posting is gone; the server mis-codes its not-found page as 500.

**Fix.** `_SOFT404_TITLE` + a branch in `classify`: a 5xx whose `<title>` is a not-found title (`404…`, `Page not found…`, `Not found…`) reads GONE, soft evidence, two strikes on separate days. Any other 5xx stays ERROR. Only the title counts; a 404 mentioned in an outage body does not.

**Tests.** 9 checks drive the real `classify`: three GONE cases (500 `404`, 503 `Page not found | …`, 500 `404 - Not Found`), the detail string, four ERROR controls (outage title, 404 only in the body, a title with job id 40412, empty body), and a 200 control. 4 red pre-fix; sabotage line 317 (`if m:` → `if False:`) → 4 red; sabotage line 110 (regex on `<body`) → 4 red; restored PASS. 36/36 job-tracker python files green; `run-tests.mjs` ALL PASS. The real saved VML page classifies GONE; the live VML position page fed as a 500 stays ERROR.

**Live.** `check --apply --only vml_map_wpp` → GONE strike 1/2, doc rev 387 → 388.

**To close (pending, next run).** The 2026-11-23 sweep archives VML MAP on strike 2 (GONE again on a second day).

## Row 145 — RENDER-SUPPORT-CLOBBER-001 — CLOSED 2026-11-19 (job-tracker nightly, evidence: local vs cloud `support` 0 differ after a fourth `pull --render`)

_verified: 2026-11-19_

**CLOSED 2026-11-19 (job-tracker nightly).** `pull --render` on rev 382 printed `restored 54 support block(s)`; afterwards local vs cloud `support` read 116 cloud keys, 116 shared, 0 differ, 0 cloud-only, 136 local-only stubs. The substantive test (0 differ) has now held on 11-16, 11-17, 11-18 and 11-19. The literal close test (no restore line) cannot be met: the Drive build re-derives `support` on every render, so the restore line always prints. Closed on the substantive test.

**RE-VERIFIED 2026-11-16 (job-tracker nightly).** `pull --render` on rev 378 printed `restored 42 support block(s)`; afterwards local vs cloud `support`: 116 cloud keys, 0 differ, 136 local-only stubs. The restore line prints on every render by design (the Drive build always re-derives), so the literal close test below is wrong; the substantive one (0 differ) held two runs. Owner close call.

_FIXED 2026-11-15 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/job-tracker-sync.py` + `test_sync_merge.py`; no `pwa/` asset, no version consumed)._

**Found.** The "kept N local-only entries, run `push`" line grew 124 → 131 across runs. All 131 are `support` keys for real cloud rows. Cause: step 6 `pull --render` runs the Drive `build_workbook.py`, which re-emits `job_tracker_doc.json` with `support` rebuilt from the row tuple alone (ROLE / FIT / FLAG lines) and replaces the whole dict. On the next pull the base is the cloud, so the stub reads as a local edit and the per-key 3-way keeps it without a conflict. Measured 2026-11-15 at rev 375: 116 shared keys, 41 differ; 35 differ only in fresher derived lines; 6 are cloud research blocks of 2.0-2.9 KB held locally as 75-577-char stubs (`3shape-optics-engineer-s-4143`, `career-opportunities-exp-8337`, `hamamatsu-photonics-a-s--0014`, `hamamatsu-photonics-a-s--4229`, `the-lego-group-senior-te-0973`, `peak-wind-product-projec-9259`). A `push` (owner ask 3 in the last three nightlies) would have overwritten them; gen-runner reads `support`. The build also discarded local-only intel blocks.

**Fix.** `_reassert_support(doc_path, merged, cloud)` runs right after the build in `cmd_pull(render=True)`: support = build stub, overlaid by the pre-render merged value, overlaid by the cloud value. Prints `render: restored N support block(s)`.

**Tests.** `test_render_does_not_replace_cloud_support_with_a_stub` drives the real `cmd_pull(render=True)` with a stub build script: cloud block kept, local-only block kept, stub only on the empty key. Pre-fix (HEAD sync script): red. Sabotage line 236 (`n = 0`, call removed): red. Sabotage line 278 (`out.update(cs)` → `pass`): red. Restored byte-identical: 7/7 PASS.

**Live.** Re-ran `pull --render` with the fix: `restored 41 support block(s)`; local vs cloud support now 0 differ, 131 local-only stubs (rows the cloud has no block for; harmless fill).

**Close when** the next nightly's `pull --render` prints no restore line, or only keys the cloud changed since.

## Row 148 — POSTING-RATE-DOMAIN-001 — CLOSED 2026-11-18 (job-tracker nightly, evidence: live sweep archived the 8 Workday S22 rows on strike 2, 0 Workday rows WALLED)

_verified: 2026-11-18_

_FIXED 2026-11-16 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/check-postings.py` + `test_check_postings.py`; no `pwa/` asset, no version consumed)._

**Found.** The step 1b sweep read 12 rows WALLED HTTP 429, all on `*.myworkdayjobs.com` (NVIDIA wd5, Hamamatsu wd103, CIP wd103); the same rows read LIVE on 11-15. `probe_rows` paced (2 s) and retried 429 (5/15/45 s) only when `probe_target` rewrote the URL (LinkedIn guest API, jobnet BFF); every other host got one bare `probe()`. Discovery adds Workday rows in clusters, so they sit back to back.

**Diagnostic.** Burst of 6 Workday probes: 6 x 429. After 20 s, `probe_with_backoff`: Hamamatsu 200 LIVE, NVIDIA 429 after the full backoff. The CXS JSON endpoint and a bogus job id also answered 429 (an HTML throttle page), so the limit is per client across tenants, not per posting.

**Fix.** `rate_domain(url)` = last two host labels. Every probe waits `HOST_DELAY` (2 s) after the previous probe to the same rate domain and retries 429 with `LI_BACKOFF`. A domain whose 429 outlives the backoff joins a per-run cold set: later rows on it get one probe, no backoff (65 s once per domain, not per row). `probe_with_backoff(sleep=None)` resolves `time.sleep` per call so tests can record it. A surviving 429 still classifies WALLED: never a strike.

**Tests.** 9 checks in `test_check_postings.py` drive the real `probe_rows` (fake `probe`, recorded `time.sleep`): shared key for Workday tenants; walled night = WALLED x3, misses 0, first row 4 fetches, later rows 1 each, backoff once, `HOST_DELAY` gap, other host untouched, nothing archived; a 429 that clears reads LIVE and does not cool the domain. Pre-fix: red (`rate_domain` missing). Sabotage by line index: 552 (`dom = target`) 3 red; 557 (`backoff=()`) 4 red; 560 (`pass`) 2 red. Restored byte-identical; all 36 job-tracker python test files green.

**Not live-proven.** The diagnostic probes kept the IP throttled; a dry-run `check --only` on two Hamamatsu rows after the fix still read 429.

**ADVANCED 2026-11-17 (job-tracker nightly) — root cause corrected.** The 11-17 sweep still read 8 Workday rows WALLED 429. Diagnostic: `probe()` (urllib) got HTTP 429 with a Cloudflare "Security Check / Enable JavaScript and cookies to continue" page on three tries in a row, with the browser UA, `Mozilla/5.0` and `curl/8.4.0` as UA; curl (Schannel TLS, System32 and mingw builds) got 200 for the same URL in the same minute. So the wall is a client fingerprint, not a rate limit, and backoff cannot clear it (the 11-16 "throttle across tenants" reading was wrong). Second finding: the Workday job page is a JS shell; curl got 200 and `classify` LIVE for a bogus id (`Bogus_JR999999`).

**Fix 2 (POSTING-CF-FINGERPRINT-001).** `is_bot_challenge(status, text)` = 403/429 with a challenge page. `probe_with_backoff` re-fetches such a page once with `probe_curl` (curl subprocess, browser UA, `-sL --compressed`, `-w` trailer for status + final URL). A curl answer that is not a challenge is classified as usual; no curl, status 000 or curl walled too → the old backoff path (WALLED, never a strike).

**Fix 3 (POSTING-WORKDAY-CXS-001).** `workday_cxs(url)` maps `https://<tenant>.wdN.myworkdayjobs.com/[xx-XX/]<site>/(job|details)/<path>` to `/wday/cxs/<tenant>/<site>/job/<path>` (query dropped); `probe_target` uses it. CXS answers 200 + `jobPostingInfo` for a listed job, 404 for an unknown id, 403 `errorCode` S22 for a requisition no longer public. `classify`: CXS 403 S22 → SUSPECT (soft, two strikes on separate days); a CXS challenge page stays WALLED. Evidence for S22: CIP JR103198, NVIDIA JR2019709 / JR2020852 / JR2020858, Philips 587622 all 0 hits in their own site search; NVIDIA JR2012829 (200) 1 hit; Hamamatsu JR100470 absent from both the Job_Index (16) and PhotonicsLinkedIn (19) lists.

**Tests.** 29 new checks in `test_check_postings.py`: challenge detection; curl path (LIVE through curl, one urllib probe, no backoff sleep, curl only for challenged rows; curl 404 → GONE strike 1; curl walled / no curl → WALLED, backoff once); `probe_curl` parsing with a fake `subprocess.run` / `shutil.which`; CXS mapping (locale, no location, `/details/`, non-Workday untouched, site root untouched); `classify` S22 / non-CXS 403 / CXS challenge / 200 / 404; integrated S22 strike 1 with nothing archived. The 11-16 rate checks now count probes by `probe_target`. Pre-fix red (AttributeError `is_bot_challenge`). Sabotage line 199 (`if cxs:`) 3 red, 305 (S22 branch) 2 red, 373 (`is_bot_challenge`) 8 red, 394 (`probe_curl` return) 1 red, 407 (curl accept) 5 red. Restored: PASS; all 36 job-tracker python test files green.

**Live.** `check --apply --only` on the 13 open Workday rows: 5 LIVE (CXS 200), 8 SUSPECT strike 1/2, 0 archived; doc rev 379 → 380.

**Close when** the 11-18 sweep archives the S22 rows on strike 2 (or the owner re-labels them) and reads no Workday row WALLED.

**CLOSED 2026-11-18 (job-tracker nightly).** Close test met. `check --apply`: 85 probed, LIVE 74, SUSPECT 9, GONE 1, ERROR 1, WALLED 0. The 8 Workday rows at strike 1/2 on 11-17 read CXS 403 S22 again and were archived on strike 2 (NVIDIA Senior Silicon Photonics Design Ghent, NVIDIA Interconnect Engineer x2, NVIDIA Senior Validation & Qualification, Hamamatsu BI Business Analyst I x2, Philips Customer Project Manager, CIP Product Specialist IRBD). The other Workday rows read LIVE via CXS. Rev 380 -> 381.

## Row 137 — DISCOVERY-MED-MUST-EXAMPLE-001 — CLOSED 2026-11-09 (job-tracker nightly, evidence: 6 new checks on the real `_evidence_gate`; 2 red on pre-fix HEAD; 3 line-index sabotages red)

_verified: 2026-11-09_

**FIXED 2026-11-09 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/discover-positions.py`, `test_discover_positions.py`; script-only, no `pwa/` asset, no version, no shift claim).** (a) `_medical_must` skips a sentence whose medical term sits in an example list (`_EXAMPLE_LIST`: such as / for example / for instance / including / eksempelvis / såsom / som fx) that holds at least two items before any must marker (`_example_items`). A must followed by a non-medical example, or a list whose only item is medical ("such as medical devices, is required"), stays rejected. (b) `_BELOW_FLOOR`'s envelope branch needs pay context after it (pay / salary / løn / floor / band / range / dkk); "below the envelope's specialist/manager framing" no longer trips it. Tests: 6 new checks (Subra sentence, Hamamatsu `why`, 4 negative controls); pre-fix 2 red (the two 11-01 false positives), controls green. Sabotage by line index: 294 (`continue` → `pass`) 1 red, 282 (`break` → `pass`) 1 red, 273 (`_BELOW_FLOOR` reverted) 1 red; restored byte-identical. Suite 98/98, all job-tracker python tests green.

**Found by the position-discovery run 2026-11-01 (Sunday 22:00 fire, ran past midnight; Gabo-PC, Opus 5.5).** `discover-positions.py add` skipped two leads on evidence-gate false positives.

1. **Subra / Technical Project Manager, New Factory** — skipped as `medical-device experience is a must`. The sentence: "5–10 years of experience with managing complex technical projects in a manufacturing setting, such as pharma, medtech, or electronics." `_medical_must` needs `_MED_TERM` (medtech) + `_EXP_WORD` (experience) + `_MUST` (the `\d+\+?\s*years` branch) and no `_SOFT` match. `_SOFT` has no example-list case ("such as", "e.g.", "for example", "or electronics"). The owner rule (GATE-002) is: skip only when medical-device experience is a must. Here medtech is one of three examples. Re-added with `override_gate` + `override_reason`, recorded on the row.
2. **Hamamatsu Photonics / NPI Engineer** — skipped as `pay noted below the envelope floor`. `_BELOW_FLOOR` matched "below the envelope's specialist/manager framing" in the routine's own `why` text (a title remark, not pay). Re-added with the `why` reworded. Lower risk: the regex is wider than its name.

**Owed:** (a) an example-list clause in `_SOFT`, or require the must-word to govern the medical term rather than a sibling "years", with a test on the Subra sentence and a negative control on a real must sentence; (b) narrow `_BELOW_FLOOR` to pay context (pay / salary / løn / DKK near the match). Script-only, no `pwa/` asset.

## Row 139 — JT-EARLIER-CAREER-RESULTS-DUP-001 — CLOSED 2026-11-05 (job-tracker nightly, evidence: negative-controlled test on the real `compact_jd_aware`; 4 red on pre-fix HEAD)

_verified: 2026-11-05_

_Found by the job-tracker nightly 2026-11-02, fixed by the job-tracker nightly 2026-11-05 (Gabo-PC, Opus 5.5, worktree-isolated). Script-only: no `pwa/` asset, no version, no shift claim._

PEAK Wind app 3527 rendered the Earlier career block with a "Results:" line repeating its own Meprolight entry. Isolated 2026-11-05: the stored role has `results: null` and four lines, Meprolight twice ("R&D Electro-Optics Engineer / Team Leader" from gen-runner's `_ROLE_MERGE` head, and "Electro-Optics Team Leader & R&D Electro-Optics Engineer" from the skeleton's `mepro-tl-2`). The captured skeleton carries the app's own stored merges (merged role `on:true`, constituents `on:false`); `compact_jd_aware` ignored `on`, merged the constituents and kept the merged copy too. The same cause stored Innoviz twice as full roles in 3527 (`innoviz-ccr` + `innoviz-ccr-2`). The export's tier-5 derive then moved the duplicate line into "Results:".

Fix: `gen-runner.py` `_drop_merge_products` (an " & " / " and " title with >=2 plain same-company roles inside its year span is dropped, same rule as `pwa/antcv-role-merge-dedup.js`) before `_merge_roles`, and `_cover_dropped` declares the dropped ids in `__covers`. `test_merge_products.py`: 9 checks, pre-fix 4 red, sabotage of lines 1769 / 1776 / 1934 → 4 / 4 / 2 red, restored byte-identical. Dry run on the real skeleton with the PEAK Wind JD: Innoviz once, Meprolight once. Residual export behaviour (a summary line labelled "Results:") is row 140.

## Row 138 — EARLIER-CAREER-CHRONO-001 — CLOSED 2026-11-02 (job-tracker nightly, evidence: negative-controlled test on the real `_select_and_summarize`; 3 red on pre-fix HEAD)

_verified: 2026-11-02_

_Found and fixed the same run by the job-tracker nightly 2026-11-02 (Gabo-PC, Opus 5.5, worktree-isolated). Script-only: no `pwa/` asset, no version, no shift claim._

PEAK Wind app 3527 printed "Computer Systems Administrator | IDF 2001 - 2003" above "Earlier career 2005 - 2014"; the course checklist failed Chronological order with start years [2022, 2017, 2017, 2014, 2001, 2010, 2010, 2006]. `gen-runner.py` `_select_and_summarize` keeps the JD-relevant roles in full (IDF won on IT / users / backup terms) and collapses the other early roles into one summary, then sorted with key (is-summary, -end-year): the summary was pinned last whatever its dates. The sort now uses `_role_order_key` = (-end-year, is-summary): the summary sorts by its end year like any role and goes last only on a tie or when it is the oldest entry. `test_earlier_career_order.py` (6 checks): the 3527 role shape orders [2026, 2025, 2020, 2017, 2014 summary, 2003]; a control without an older full role keeps the summary last; a same-year tie puts the full role first. Pre-fix: 3 red. Negative controls by line index: 1829 (key back to summary-first) → 2 red; 1822 (key → constant) → 2 red; restored byte-identical (`cmp`). 28 job-tracker python files green, `run-tests.mjs` ALL PASS. Not live-proven: app 3527 was generated before the fix and was not regenerated.

## Row 12 — AI-NOTICE-LEFT-CLOUDCONVERT-001 — CLOSED 2026-10-30 (desktop nightly, evidence: the "remaining 3" docx-baseline diags it was held open on all GREEN, full docx-worker diag baseline 51/51 vs 35/38 when filed)

_verified: 2026-10-30_

_Closed by the desktop nightly 2026-10-30 (Gabo-PC, Opus 5.5, worktree on `608e7059`). The anchor bug was fixed 2026-07-03 and five sweeps recommended closure; the row stayed ACTIVE only on the docx baseline "remaining 3". Re-run here: `workers/docx-worker/test/diag-cjlr-table-export.mjs` CJLR-TABLE-EXPORT OK, `diag-pageflow-export.mjs` PAGEFLOW-EXPORT OK, `diag-spacing-linkedin-export.mjs` SPACING-LINKEDIN-EXPORT OK; every `workers/docx-worker/test/diag-*.mjs` 51/51 exit 0; `pwa/test/unit/ai-notice-position.test.mjs` re-run 3/3 GREEN. Nothing left to re-file. Docs-only close, no version._

_reconcile 2026-10-18 (CI nightly, E1, HEAD `fe67552f`): `pwa/test/unit/ai-notice-position.test.mjs` RE-RUN GREEN (3/3); the page-relative margin-left encoding (0pt/275pt + jc) in `workers/docx-worker/src/index.js` is unchanged. The AI-NOTICE-LEFT anchor bug stays effectively resolved; row lingers only on the docx-baseline "remaining 3" (cjlr-table-export, pageflow-export, spacing-linkedin-export), SEPARATE tests. Recommendation stands (5th sweep): owner move to CLOSED and re-file the 3 baseline gaps under their own IDs if still open._

_reconcile 2026-10-09 (CI nightly, E1): `pwa/test/unit/ai-notice-position.test.mjs` RE-RUN GREEN (3/3) on HEAD `d5bda7eb`; the page-relative margin-left encoding (0pt/275pt + jc) in `workers/docx-worker/src/index.js` is unchanged. The AI-NOTICE-LEFT anchor bug stays effectively resolved; row lingers only on the docx-baseline "remaining 3" (cjlr-table-export, pageflow-export, spacing-linkedin-export), SEPARATE tests. Recommendation stands: owner move to CLOSED and re-file the 3 baseline gaps under their own IDs if still open._

_reconcile 2026-09-27 (CI nightly, E1): `pwa/test/unit/ai-notice-position.test.mjs` RE-RUN GREEN (3/3) on HEAD `0537eb7b`; the page-relative margin-left encoding (0pt/275pt + jc) in `workers/docx-worker/src/index.js` is unchanged. The AI-NOTICE-LEFT anchor bug stays effectively resolved; row lingers only on the docx-baseline "remaining 3" (cjlr-table-export, pageflow-export, spacing-linkedin-export), which are SEPARATE tests. Recommendation stands: owner move to CLOSED and re-file the 3 baseline gaps under their own IDs if still open._

_reconcile 2026-09-17 (CI nightly, E1): `pwa/test/unit/ai-notice-position.test.mjs` RE-RUN GREEN on HEAD `d8e041ea` (3/3, in the 8/8 pass); the page-relative margin-left encoding (0pt/275pt + jc) in `workers/docx-worker/src/index.js` is unchanged. The AI-NOTICE-LEFT anchor bug itself stays effectively resolved; row lingers only on the docx-baseline "remaining 3" (cjlr-table-export, pageflow-export, spacing-linkedin-export), which are SEPARATE tests. Recommendation stands: owner move to CLOSED and re-file the 3 baseline gaps under their own IDs if still open._

_reconcile 2026-09-07 (CI nightly, E1): the shipped page-relative margin-left encoding (0pt/275pt + jc, replacing the LibreOffice-ignored mso-position-horizontal keyword) is CONFIRMED in `workers/docx-worker/src/index.js`; `pwa/test/unit/ai-notice-position.test.mjs` GREEN (3/3) on HEAD `2cc4ba4f`. The AI-NOTICE-LEFT bug itself is effectively resolved; this row stays ACTIVE only because its text still carries the docx-baseline "remaining 3" (cjlr-table-export, pageflow-export, spacing-linkedin-export) — those are SEPARATE tests, not this anchor. Recommend the owner move this row to REGISTER_CLOSED and re-file the 3 baseline gaps under their own IDs if still open._

**OPEN-queue row (verbatim):**

```
| 12 | ~~diag-ai-notice-anchor RED~~ CLOSED (2026-07-03): the WORKER was right — AI-NOTICE-LEFT-CLOUDCONVERT-001 (owner 2026-07-01) replaced the mso-position-horizontal keyword (LibreOffice ignores it) with an explicit page-relative margin-left offset; the DIAG still asserted the abandoned keyword. Diag updated to the shipped encoding (margin-left 0pt/275pt + jc) → AI-NOTICE-ANCHOR OK; docx baseline now 35/38 (remaining 3: cjlr-table-export, pageflow-export, spacing-linkedin-export) | memory stale-status-deadflags → fixed | 2026-07-03 |
```

---


## Row 134 — POSTING-TRANSPORT-RETRY-001 — CLOSED 2026-10-27 (job-tracker nightly, evidence: negative-controlled test on the real `_req` / `get_doc` / `put_doc` / `cmd_check` of check-postings with urlopen stubbed; pre-fix HEAD dies on the same URLError)

_verified: 2026-10-27_

_Found and fixed the same run by the job-tracker nightly 2026-10-27 (Gabo-PC, Opus 5.5, worktree-isolated). Script-only: no `pwa/` asset, no version, no shift claim._

The step 1b sweep died at its first `GET /api/job-tracker` with `URLError [WinError 10054]` (TLS reset) and a traceback, before one URL was probed. `check-postings.py` `_req` caught only `HTTPError`; the same error at the PUT would have discarded every verdict the probes paid for. `_req` now uses gen-runner's idiom (GENRUNNER-TRANSPORT-RETRY-001): a transport error (`TimeoutError`, `URLError`, `ConnectionError`, `OSError`) becomes a synthetic 599. A GET retries twice (2 s, 4 s backoff, logged to stderr). A PUT is not retried, since a dropped PUT may have landed; its 599 takes the existing put_error path, which prints the verdicts as "would archive" and exits with the error. HTTPError body handling moved unchanged to `_http_error`. `test_transport_retry.py` (13 checks): GET reset then 200, GET dead x3 -> 599 and a clean `get_doc` exit, HTTP 409 not retried, PUT reset -> 599 after one attempt, and end to end on the real `cmd_check` (GET reset + 200, probe, PUT reset -> "NOT written: PUT failed: 599", one PUT). Sabotage by line index: 169, 180, 182 each red; restored byte-identical. Live `get_doc()` through the patched `_req`: rev 322, 218 rows.

## Row 133 — JT-STDOUT-ENCODING-001 — CLOSED 2026-10-26 (job-tracker nightly, evidence: negative-controlled test on the real `main()` of gen-runner list/health and job-tracker-sync status under a cp1252 pipe, 7 red on pre-fix HEAD)

_verified: 2026-10-26_

_Found and fixed the same run by the job-tracker nightly 2026-10-26 (Gabo-PC, Opus 5.5, worktree-isolated). Script-only: no `pwa/` asset, no version, no shift claim._

The nightly reads `gen-runner.py list` through a pipe. `gen-runner.py` and `job-tracker-sync.py` never pinned stdout, so on Windows the pipe used cp1252: tonight's `list` read "Lemvigh-M�ller" and "Ingeni�r", and a letter outside cp1252 ("ő", "→") raises UnicodeEncodeError in print() and kills `list` / `run` / `health` / `status`. Both `main()`s now call `sys.stdout.reconfigure(encoding="utf-8")`, the idiom of `check-postings.py`, `job_sources.py`, `discover-positions.py` (row 116, JOBSRC-STDOUT-ENCODING-001). `test_stdout_utf8.py` (7 checks) runs each real `main()` in a child with `PYTHONIOENCODING=cp1252`, network stubbed. Pre-fix 7/7 red (`'charmap' codec can't encode character '\u0151'`). Sabotage by line index: gen-runner 2665 → 5 red, job-tracker-sync 348 → 2 red; restored. Live after the fix: `list` prints "Lemvigh-Müller", "Ingeniør".

## Row 132 — JT-HEALTH-CMD-001 — CLOSED 2026-10-25 (job-tracker nightly, evidence: negative-controlled test on the real `dead_pointer_rows` / `cloud_app_ids` / `cmd_health`)

_verified: 2026-10-25_

_Found and fixed the same run by the job-tracker nightly 2026-10-25 (Gabo-PC, Opus 5.5, worktree-isolated). Script-only: no `pwa/` asset, no version, no shift claim._

Step 7 of the nightly (every `artifacts[uk].application_id` resolves to a live cloud app) had no tool, so each run rebuilt the check ad hoc. `gen-runner.py health` now does it: `dead_pointer_rows` compares ids as strings (the doc stores ints and strings), sorts by rank, tags closed rows and lists artifacts with no tracker row as "?"; `cloud_app_ids` returns None on a non-200 or a body with no list; `cmd_health` exits 0 clean, 1 on a dead pointer, 2 when the list cannot be read. Live on rev 315: 54 pointers vs 87 cloud apps, 1 dead (`veo_technologies` → 3500, row 118). `test_health_cmd.py` (20 checks), sabotage by line index: 938 → 10 red, 950 → 1 red (after tightening the test: a 500 carrying a list), 973 → 1 red; restored byte-identical.

## Row 131 — PYMUPDF-IMPORT-001 — CLOSED 2026-10-23 (job-tracker nightly, evidence: negative-controlled test on the real loaders with the `fitz` alias blocked, 16 red on pre-fix HEAD)

_verified: 2026-10-23_

_Found and fixed the same run by the job-tracker nightly 2026-10-23 (Gabo-PC, Opus 5.5, worktree-isolated). Script-only: no `pwa/` asset, no version, no shift claim._

**Found.** `gen-runner.py list` printed "warning: The `fitz` API is deprecated and will be removed in future. Use `import pymupdf` instead." on stdout (PyMuPDF 1.28.2). Seven job-tracker files still loaded PyMuPDF as `fitz`: module level in `gen-runner.py`, `cl_fit.py`, `cv_fit.py` (inside `try/except Exception` → `_HAVE_FITZ`), function level in `export_pdfs.verify_pdf`, `measure_density.measure`, `density_fit` (column verify) and `gold_audit.audit_app`. Only `course_checklist.py` used `import pymupdf as fitz`.

**Why it matters.** When PyMuPDF drops the alias, the module-level loaders set `_HAVE_FITZ = False` and gen-runner skips the measure-and-fit loop with no error (the documented "missing fitz" fallback), so a nightly persists unmeasured CVs and no test goes red. `verify_pdf` (nightly step 5) and `measure` would raise ImportError.

**Fix.** Every site uses the `course_checklist.py` idiom: `try: import pymupdf as fitz` / `except ImportError: import fitz`. The module-level ones nest it inside the existing `try/except Exception`, so `_HAVE_FITZ` keeps its meaning. `test_checklist_default.py` got the same.

**Test.** New `scripts/job-tracker/test_pymupdf_import.py`: sets `sys.modules["fitz"] = None`, reloads cl_fit / cv_fit / gen-runner and asserts `_HAVE_FITZ` and `fitz is pymupdf`; runs the real `export_pdfs.verify_pdf` and `measure_density.measure` on a generated 2-page PDF; an AST guard fails on any `import fitz` not in the handler of a pymupdf-first try across `scripts/job-tracker/*.py`; a subprocess gen-runner load must print no deprecation line. Pre-fix HEAD: 16 red. Sabotage by line index (gen-runner 1913 → 3 red, export_pdfs 55 → 2, measure_density 398 → 2, cl_fit 44 → 3, density_fit 912 → 1), each restored byte-identical. All 22 job-tracker python tests green; `run-tests.mjs` ALL PASS. Not in run-tests.mjs (row 108).

---
## Row 129 — SETTINGS-ROUTE-NOOP-001 — CLOSED 2026-10-19 (desktop nightly, evidence: real-browser island-path probe original 0/3 → fixed 5/5, history-guard diag 1/3 → 4/4, unit test red on the old bundle)

_verified: 2026-10-19_

_Found and fixed the same run by the desktop nightly 2026-10-19 (Gabo-PC, Opus 5.5, worktree-isolated, lane 1.51.5074-1.51.5093). Ship `1.51.5074-settings-route-fallback`. Found from row 21's E1 slot: `diag-settings-history-guard.mjs` FAILED 2 of 3 runs on this host while CI had one green run the same morning. Mechanism: the React-islands `SettingsRouter` (src/islands/SettingsRouter/SettingsRouter.tsx) replaces `window._antcvOpenSettingsRoute` in a `useEffect`; its `nav.openSettings()` records the intent and calls `window._antcvOpenSettings`, which app.js never sets (it is a render-local const). When the effect ran after app.js's last render the global stayed the island's hook and every caller got a silent no-op; `AntcvReactSettingsRouter.openSettings` was a no-op every time. The ⚙ button was unaffected (it sets app.js state directly). Fix: after `nav.openSettings()`, with no `_antcvOpenSettings`, call app.js's route (live global if app.js re-rendered after the island, else the one it replaced). Both island bundles rebuilt with vite after an identity round-trip gate (unedited source rebuilt byte-identical for core AND panels); core VERSION 1.51.619 → 1.51.5074 so the lazy panels load gets a fresh `?v`. Tests: new `pwa/test/settings-route-fallback.test.mjs` (3 checks, fails on the old bundle), suite 1837/1837, boot smoke OK, E2 churn PASS after the fix. Parent row 21 stays ACTIVE (real roller-side hardware Back eyeball)._

## Row 128 — GRAB-ZONE-SCROLL-TARGET-002 — CLOSED 2026-10-16 (desktop nightly, evidence: headless touch probe on the real app, negative control FAIL → OK, 6 unit checks, live served bundle carries the marker)

_verified: 2026-10-16_

_Found and fixed the same run by the desktop nightly 2026-10-16 (Gabo-PC, Fable 5.1, worktree-isolated, lane 1.51.5013-1.51.5032). Ship `1.51.5013-grab-zone-scroll-target`: surgical in-place `pwa/app.js` edit mirrored in `pwa/app.src.js`, cache-bust set (app.js ?v + the 19 lane-version sidecar refs + override ?v + boot seed + sw.js CACHE + TARGET_VERSION, STALE_VERSIONS gained `1.51.4993-medsec-cluster`), `check-cache-bust.mjs --set` OK. Parent rows 100 (GRAB-ZONE-DISMISS-THRESHOLD-001 + GRAB-ZONE-SCROLL-FORWARD-001) and 101 (ZOOM-FLOOR-001) refreshed, not closed — the real-device confirm is still owner-owed._

**Evidence.** Rows 100/101 shipped 2026-07-05 from a code-reading diagnosis and were locked only by source greps. The new probe `pwa/test/diag-mobile-grab-zone-touch.mjs` boots the real app at a 380 px phone viewport, opens the mobile bottom panel and fires native TouchEvents at `.antcv-panel-grab-zone`. Sections tab: the content is the handle's direct sibling (clientHeight 223 / scrollHeight 970), a 40 px drag moved it 40 px — SCROLL-FORWARD-001 works there. Analysis tab: the handle's `nextElementSibling` is the "📊 Generate a CV first to see the analysis." placeholder that `antcv-analysis-panel-jd-block-356.js` hides (`display:none`, `data-antcv-jd-empty-hidden`), and the injected "Analyse against a job description" block (137 / 218) is the sibling AFTER it; the forward wrote `scrollTop` on the hidden node and a 40 px drag moved the content **0 px**. That is the owner's original Android report ("sliding down with finger in the analysis … panel is not working") surviving the 07-05 fix on the Analysis tab. The 80 px dismiss threshold and the 0.1 zoom floor both held in the same probe.

**Fix.** `onTouchMove` now walks forward from the handle to the first sibling that is displayed (`getComputedStyle(...).display !== "none"`) AND overflows (`scrollHeight > clientHeight + 1`), and falls back to the panel element itself (overflow-y:auto since MOB-008) when nothing qualifies. Minified form `let scroller=e.currentTarget.nextElementSibling;for(;scroller&&("none"===getComputedStyle(scroller).display||scroller.scrollHeight<=scroller.clientHeight+1);scroller=scroller.nextElementSibling);scroller||(scroller=e.currentTarget.parentElement);`; `app.js` still starts with `(()=>{`, no `"use strict"`, `new vm.Script` parse gate clean, one anchor occurrence in each bundle. Sections-tab behaviour is unchanged by construction (its content is the first displayed overflowing sibling).

**Test.** Negative control with the patch stashed: A1 Sections OK (moved 40), A2 Analysis FAIL (moved 0), B dismiss OK, C zoom 46 % → 10 % → 20 % OK. After the patch: A1 OK, A2 OK (preset 60 → 20, moved 40), B OK, C OK, 0 page errors. `grab-zone-dismiss-threshold.test.mjs` +6 (18/18): `pickScroller` on Sections / Analysis / displayed-but-flat / nothing-scrollable shapes + source locks for the display check and the panel fallback in both bundles and the old direct-sibling form gone. Suite 1830/1830 (baseline 1824), boot smoke OK.

---
## Row 126 — DISCOVER-URLKEY-QUERY-001 — CLOSED 2026-10-16 (job-tracker nightly, evidence: negative-controlled test on the real _norm_url / _existing_keys / cmd_add, the FMI two-URL case)

_verified: 2026-10-16_

> **Renumbered 2026-10-15 at push: filed as row 125, which MEDSEC-CLUSTER-001 took in a concurrent push; the ID is the key.**

**Filed 2026-10-15 (position-discovery rerun, desktop Gabo-PC, Fable 5.1, worktree-isolated).** The run's
`discover-positions.py add --candidates` reported `SKIPPED 1: FMI / Teknisk projektleder til Forsvarets
data- og AI-projekter (duplicate/already-proposed)` although no FMI row and no such ledger key existed.

**Cause (code read, not assumed).** `_norm_url` at `scripts/job-tracker/discover-positions.py:75-78` does
`u.split("#")[0].split("?")[0].rstrip("/")` before lower-casing and host-stripping, so the ledger key of
`https://candidate.hr-manager.net/ApplicationInit.aspx?cid=3010&ProjectId=171037&DepartmentId=20125&MediaId=4735`
is `candidate.hr-manager.net/applicationinit.aspx` — identical to the key of the tracked
`…ApplicationInit.aspx?cid=1694&ProjectId=143818…` ad (context output line 230, a different employer). HR-Manager
(Talentech) addresses every ad by query string, so the second hr-manager ad ever proposed, and every one
after it, is silently dropped as a duplicate. Same shape applies to any ATS whose ad identity lives in the
query (SuccessFactors `career?…&rcm_…`, Workday search links).

**Workaround used this run:** re-added the row with the jobindex mirror URL `https://www.jobindex.dk/vis-job/h1708079`
(unique path) and the employer URL in `why`; ADDED 1, rev 288 → 289.

**Fix owed (scripts only, no `pwa/` asset, no version):** keep the query for hosts in a small allow-list, or
keep `ProjectId`/`cid`/`jobId`-class parameters generically; add a regression test with two hr-manager URLs
that must yield distinct keys and one `utm_`-only query that must still collapse. Owner-gated only by the
routine's data/docs-only remit; any nightly may ship it.

**FIXED 2026-10-16 (job-tracker nightly, Gabo-PC, Fable 5.1, worktree-isolated). Script-only: `scripts/job-tracker/discover-positions.py` + new `test_discover_positions.py`, no `pwa/` asset, no cache-bust, no version consumed, no shift claim.**

**Fix.** `_norm_url` keeps the query parameters that carry an ad's identity — a 30-key allow-list `_ID_QUERY_KEYS` (`cid`, `projectid`, `jobid`, `job_id`, `career_job_req_id`, `reqid`, `requisitionid`, `gh_jid`, `jk`, `id`, `vacancyid`, `positionid`, `postingid`, `jobnumber`, `adid`, `offerid`, `npostingtargetid`, …) — lower-cased and sorted after the path, and drops every other parameter (`utm_*`, `MediaId`, `DepartmentId`, `ref`, `source`), so two HR-Manager ads key apart and one ad reached through two channels keys together. A URL with no identity parameter keys byte-identical to before (path only), so every ledger key written before this change still matches. `_existing_keys` additionally re-keys each ledger entry from its stored `url`, so a legacy path-only entry still blocks its own ad and no longer blocks every other ad on its host.

**Test.** `test_discover_positions.py`, 24 checks, network-free: the two hr-manager URLs (cid 3010 / ProjectId 171037 vs cid 1694 / ProjectId 143818) key apart; `MediaId` / `DepartmentId` stay out; parameter order is irrelevant; a utm-only query collapses to the path; a path-only URL keys exactly as before; Indeed `jk` and the SuccessFactors `career_job_req_id` are identity; an empty id value is ignored; `_existing_keys` on a tracked row, on a legacy ledger entry beside it, and on a ledger-only entry; `cmd_add` end to end on the real function with stubbed `get_doc` / `put_doc`: the FMI ad is ADDED, the tracked hr-manager ad is SKIPPED as duplicate, the new ledger key carries the identity and stores the url, the proposed row is `queue=False`, a second run with the same candidates adds 0 / skips 2. Negative-controlled by line index: the keep-logic (discover-positions.py:101) set to `if False:` → 11 red; the ledger re-key (:143) set to `if False:` → 1 red; file restored byte-identical (`cmp`), green. The file runs under `run-tests.mjs` through its python leg.

---

## Row 124 — POSTING-SWEEP-PUT-FAIL-EVIDENCE-001 — CLOSED 2026-10-15 (job-tracker nightly, evidence: the real 401 of the 2026-10-12 sweep + negative-controlled test on the real cmd_check)

_verified: 2026-10-15_

_Found and fixed the same run by the job-tracker nightly dispatched 2026-10-12, finished 2026-10-15 (Gabo-PC, Fable 5.1, worktree-isolated). Script-only: `scripts/job-tracker/check-postings.py` + `test_check_postings.py`, no `pwa/` asset, no cache-bust, no version consumed, no shift claim._

**Evidence.** The step 1b sweep started 2026-10-12T12:02Z with a token good for 3.0 days, the host slept until 2026-10-15T15:52Z, the token expired at 11:12Z, and the PUT answered `401 unauthenticated`. The whole output of a three-day probe run was one line: `PUT failed: 401 {'error': 'unauthenticated'}`. `cmd_check` raised `sys.exit("PUT failed: ...")` inside the PUT loop, before `counts`, the verdict list, the live/archived tally and the `doc rev` line (the 409 x4 branch did the same). So the run-log could not say how many rows were probed, which were LIVE, which would have archived, nor which rev was read, and the verdicts of ~100 HTTP probes were discarded.

**Fix.** A terminal PUT failure (anything but 200 or 409, or the fourth 409) is kept as `put_error` and the loop breaks. Every result's `archived` is reset to False, because nothing reached the relay; `would_archive` stays, so the hard verdicts print as `would archive`. The text summary goes out as usual, the tally reads `N live, 0 archived  (NOT written: M would archive)`, the rev line reads `doc rev R0 (NOT written: PUT failed: 401 ...)`, and `--json` carries `applied: false` and `put_error` in the one stdout document. The script then exits non-zero with the same message on stderr, so callers that read the exit status see what they saw before. Verdict logic, the strike counter and the archive edit are untouched.

**Test.** `test_check_postings.py` +9 checks (102 `check(` lines) through a `run_check_fail(put, get)` helper that drives the real `cmd_check` with a 401 PUT stub and catches the `SystemExit`: exit carries the 401 after exactly one PUT; the summary names `checked 1 row(s)` and `GONE 1`; the row reads `would archive` and never `ARCHIVED`; the tally and the rev line read NOT written; the JSON stdout parses whole with `applied false`, `put_error` naming the 401, `rev_before 11`, `rev_after null`, row `archived false / would_archive true`; the 409 x4 path now prints the summary before its exit. The GET stub builds a fresh one-strike doc per call, because the earlier 409 end-to-end test archives the row inside the shared `d2` (the first draft read `d2` and hit an IndexError on an empty `rows`). **Negative-controlled by line index:** the `archived` reset at `check-postings.py:474` turned into `pass` -> 3 red; the early exit restored at `:467` -> 8 red; the file restored byte-identical (`cmp`) and green. The other 17 job-tracker python files green.

---

## Row 122 — POSTING-SWEEP-REV-TRAIL-001 — CLOSED 2026-10-09 (job-tracker nightly, evidence: live dry run after the fix + negative-controlled test on the real cmd_check)

_verified: 2026-10-09_

_Found and fixed the same run by the job-tracker nightly 2026-10-09 (Gabo-PC, Fable 5.1). Script-only: `scripts/job-tracker/check-postings.py` + `test_check_postings.py`, no `pwa/` asset, no cache-bust, no version consumed, no shift claim._

**Evidence.** Rule (5) asks every run entry for the doc rev before and after. The step 1b sweep's summary ended at "99 live, 1 archived" and named no rev, so the 10-08 and 10-09 entries recovered the numbers from the Excel pull (`job-tracker-sync.py pull` prints "pulled rev N") and from the other writer's log. `get_doc()` already returns the rev and the relay's 200 PUT answers `{ ok, rev: nextRev, updated_at }` (`workers/access-relay/src/index.js` ~3974); `cmd_check` threw both away. The new test also showed that the 409 progress line (`409 (rev moved to N), re-applying ...`) printed to stdout, so under `--json` a conflict made stdout two documents and `json.loads` raised "Extra data".

**Fix.** `cmd_check` keeps `rev_before` from the GET and `rev_after` from the 200 PUT body; the text summary gains a last line `doc rev R0 -> R1 (written)` on an apply and `doc rev R0 (not written)` on a dry run; `--json` carries `rev_before` and `rev_after` (null on a dry run); the 409 line goes to stderr. Verdict logic, strike counts and the archive edit are untouched.

**Test.** `test_check_postings.py` +6 checks through a `run_check()` helper that drives the real `cmd_check` with the existing `fake_probe` / `fake_put` (409 then 200) / `fake_get` stubs and captures stdout and stderr apart: the summary reads `doc rev 11 -> 13 (written)`; the 409 line is on stderr; the JSON stdout starts with `{` and parses whole with `rev_before 11, rev_after 13, applied true`; the dry run reads `doc rev 11 (not written)` with 0 PUTs; the dry-run JSON has `rev_after null`. The two older 409 scenarios now also redirect stderr. Negative control by line index: `rev_after = None` at check-postings.py:446 -> 2 red; the 409 print back on stdout at :458 -> 3 red; restored green. Live: `check --limit 1 --json` dry run on rev 286 -> `rev_before 286, rev_after null`, 0 bytes on stderr.

## Row 14 — JD-SCAN-HALLUCINATION-001 — CLOSED 2026-10-09 (desktop nightly E1, evidence: all three legs in both bundles at HEAD and on the served app.js, 17 unit checks green, the "needs real models" caveat predates the ship)

_verified: 2026-10-09_

**CLOSED 2026-10-09 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `45e11297`).** The deliverable is the ingest reorder: garble→vision first (`garbled_skip_llm_for_vision`), the filename↔content echo check (`filename_mismatch`), and the "Read visually (OCR)" chip. All three are deterministic string/DOM logic. Evidence: `filename_mismatch` ×2 and `garbled_skip_llm_for_vision` ×1 in `pwa/app.src.js` AND in `pwa/app.js`; the served `app.js?v=1.51.4812-import-rewrap-siblings` on antcv.pages.dev is byte-identical to the repo (modulo CRLF) and carries the same counts; `pwa/test/unit/jd-extract-hardening.test.mjs` + `pdf-garbled-vision-first.test.mjs` green in isolation and in the 1821/1821 suite. The row's own 2026-07-04 audit text says the "needs real models + owner present" caveat was written for the reorder before it shipped; no run in three months has named a concrete live leg. Fourteen E1 sweeps re-confirmed code presence with no change. If the owner sees a JD scan hallucinate again, file a NEW row with the file and the output; do not reopen this one.


_verified: 2026-09-26_

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** JD-scan-hallucination anchors present in `pwa/app.src.js` (`filename_mismatch` / `garbled_skip_llm_for_vision`, 3 refs). Code CLOSED; live model-behaviour leg still owner/live-gated. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** JD-scan-hallucination anchors present pwa/app.src.js (charset hardening / filename echo / garbled->vision route). Code CLOSED; live model-behaviour leg still owner/live-gated. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| 14 | JD-SCAN-HALLUCINATION-001 ingest reorder (garble → vision FIRST; filename↔company check; "used OCR" notice) — **CLOSED 2026-07-04 audit**: all three legs confirmed shipped in both bundles — garble→vision reorder (garbled_skip_llm_for_vision, before the image-only skip), fnEcho filename↔content mismatch check (`filename_mismatch(...)`, 1.51.100), and the "Read visually (OCR)" upload-chip notice. `pwa/test/unit/jd-extract-hardening.test.mjs` + `pdf-garbled-vision-first.test.mjs`, 17/17 passing. The "needs real models/owner present" caveat was written for the reorder itself before it shipped; the two remaining sub-legs (mismatch check, OCR notice) are deterministic string/DOM logic needing no live model call, and the register was simply never updated after 1.51.100/102 landed | ACTIVE_BUGS; ORPHANS_V2 prompt stretch; 1.51.100, 1.51.102 | closed |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 14 | JD-scan-hallucination ingest reorder — needs real models + owner present | DONE 1.51.100/102 — see detailed row below. verified: 2026-08-23 (E1 sweep, CI nightly) JD-SCAN-HALLUCINATION-001 anchors RE-CONFIRMED present in `pwa/app.src.js` (charset-statistics hardening ~892, filename↔content echo ~929, garbled-text-layer→vision-OCR route ~1003-1012); code-shipped, live model-behaviour leg still owner/live-gated. |
```

---

## Row 52 — GROUP-EMPTY-HIDE-001 — CLOSED 2026-10-09 (desktop nightly E1, evidence: helper in both bundles + worker at HEAD, served app.js identical, worker live, 29-case preview↔export parity test green)

_verified: 2026-10-09_

**CLOSED 2026-10-09 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `45e11297`).** Shipped 1.51.194 and deployed (docx-worker run 28832019410); the row has been "verified, no change" on eleven sweeps since 2026-07-28 and the owner has not re-reported the dangling heading. Evidence at HEAD: `__grpHasChild` ×3 `pwa/app.src.js`, minified mirror `__gc` ×3 occurrences in `pwa/app.js` (and ×3 in the served `app.js`, byte-identical to the repo modulo CRLF), `renderRichBlock` ×7 `workers/docx-worker/src/index.js`; live docx-worker `/health` 200 at `1.14.174-appline-edit` = repo. `pwa/test/unit/group-empty-hide.test.mjs` brace-extracts both real helpers and asserts preview↔export parity on the shared fixture table; green in isolation (46/46 with the row-14 files) and in the 1821/1821 suite. Owner-verify (non-blocking): open a CV with a TOOLS & METHODS group that has an empty sub-group and confirm the heading is gone in preview and export. A regression is a NEW row.


_verified: 2026-09-26_

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** `__grpHasChild` ×3 app.src.js + minified mirror `__gc` ×3 app.js (occurrence count) + `renderRichBlock` ×7 docx-worker; `pwa/test/unit/group-empty-hide.test.mjs` green in the full suite. Shipped 1.51.194 intact. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** __grpHasChild x3 app.src.js + minified mirror __gc x3 app.js + renderRichBlock x7 docx-worker; group-empty-hide.test.mjs 29/29 green. Shipped 1.51.194 intact. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| **52** | **GROUP-EMPTY-HIDE-001 (owner 2026-07-06, screenshot — TOOLS & METHODS sidebar section):** a labeled-list group whose heading is rendered but which has NO child rows under it must be HIDDEN, not shown as a bare dangling label. Repro from the owner screenshot: a TOOLS & METHODS group shows the "Methods" (and similar Expertise/Tools sub-) heading with nothing beneath it — an orphaned group title occupying a line for no content. Rule: at render/export time, a group with zero visible children (all children hidden, empty, or placeholder-only) is suppressed along with its own heading; a group regains its heading the moment it has ≥1 real child again. Distinct from empty-ROLE hiding (antcv-empty-role-hide.js, memory empty-role-source-fix, which hides on:true roles born blank) and from row 49 (page-breaking a LONG group) — this is the inverse: suppress an EMPTY group. NOT STARTED — scope: find the labeled-list/group render path (TOOLS & METHODS = rich_block group section, see RICHBLOCK-SHAPE-001 + the Hidden-group family 1.51.114-117) in BOTH the app.js preview render AND the docx-worker export so preview/export stay in parity (sanitize-for-export layer per memory export-sanitize-and-preview-parity); prefer a deterministic sidecar belt keyed on "group node has no non-empty/non-placeholder children" over a gen-prompt line. Verify-first: reproduce the empty-group render headlessly, count children, assert the heading is gone when 0 and present when ≥1 | owner 2026-07-06 screenshot | not started — scoped, needs a session |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **52** | **GROUP-EMPTY-HIDE-001** (owner 2026-07-06, screenshot) — a labeled-list group (TOOLS & METHODS) with a heading but NO child rows must be hidden (heading + all), not left as a bare dangling label; regains its heading when it has ≥1 real child. Preview + export parity; deterministic belt, not a prompt line. | **SHIPPED 1.51.194** — `__grpHasChild(gi)` look-ahead added IN-RENDER at both sites (preview rich_block map in app.src.js + minified app.js mirror `__gc`; export renderRichBlock in docx-worker); each mirrors its own side's row-drop rules so a group hides iff zero following rows (to the next `{grp}`) render. Test group-empty-hide.test.mjs (29) brace-extracts BOTH real helpers, runs a shared 9-case fixture table, asserts preview↔export parity. Suite 1199/1199; boot-smoke OK; quintet done. **docx-worker DEPLOYED** (run 28832019410, palette/registry tests green) so the export half is live; PWA auto-deployed on push. verified: 2026-08-25 (E1 sweep, CI nightly — stalest un-swept row rotated in; RE-CONFIRMED on current source HEAD `d51376bb`: `__grpHasChild`×3 `pwa/app.src.js`, minified mirror `__gc`×3 `pwa/app.js`, `renderRichBlock`×7 `workers/docx-worker/src/index.js`; guard `pwa/test/unit/group-empty-hide.test.mjs` re-run in isolation 29/29 green; no code change since); prior: verified: 2026-07-31 (E1 sweep, CI nightly — re-verified against current code, was 2026-07-28: helpers still present both bundles + worker: `__grpHasChild`×3 app.src.js, mirror `__gc` app.js, `renderRichBlock`×7 docx-worker; guard `group-empty-hide.test.mjs` 29/29 green; no code change since) |
```

---

## Row 121 — POSTING-409-REPROBE-001 — CLOSED 2026-10-08 (job-tracker nightly, evidence: live 409 in the run's own sweep + negative-controlled test on the real cmd_check)

_verified: 2026-10-08_

_Found and fixed the same run by the job-tracker nightly 2026-10-08 (Gabo-PC, Fable 5.1). Script-only: `scripts/job-tracker/check-postings.py` + `test_check_postings.py`, no `pwa/` asset, no cache-bust, no version consumed, no shift claim._

**Evidence.** The step 1b sweep (`check-postings.py check --apply`, 79 rows) printed `409 (rev moved to None), re-checking (attempt 1)...` and then probed all 79 URLs again before its write landed. The relay answers a stale `base_rev` with `{ error: 'conflict', rev, doc }` (`workers/access-relay/src/index.js` ~3963), but `_req` returned `{"error": e.read().decode()[:300]}` on every HTTPError, so the rev and the doc were gone before the caller saw them. `cmd_check` had the whole probe loop inside its 4-attempt retry: each 409 meant one more GET and one more sweep of every posting (LinkedIn rows paced 2 s apart), and after four 409s it fell out of the loop and printed the summary as if the archive had been written. `gen-runner.py` and `job-tracker-sync.py` already parse error bodies as JSON; `discover-positions.py` has the same `[:300]` shape but re-merges from a fresh GET and is out of scope here.

**Fix.** `_req` keeps a JSON error body (non-JSON still comes back as `{error: text}`). `cmd_check` probes once (`probe_rows`), then on 409 takes the body's `rev` + `doc` and replays the already-probed verdicts onto it (`reapply_results`): the strike count is recomputed from THAT doc's `postingcheck` through `next_misses`, so the per-day gate and the other writer's counts hold; a row the other writer archived or removed is dropped from the results. A 409 with no doc (older relay) falls back to one fresh GET, still no re-probe. Four 409s exit non-zero. The per-verdict fold moved into `apply_verdict`, logic unchanged.

**Test.** `test_check_postings.py` 72 -> 87 checks: `_req` with a raised HTTPError (JSON and non-JSON bodies), `reapply_results` (server count 1 -> 2 archives, the other writer's archive untouched, dry run counts without archiving), and the real `cmd_check` with stubbed `probe`/`put_doc`/`get_doc`: 1 probe, 1 GET, PUTs against revs [11, 12], strike 2 and the archive in the replayed doc, the log names rev 12; the bare-409 fallback (2 GETs, 1 probe); four 409s -> SystemExit. Negative control by line index: replay set back to `probe_rows` (:455) -> 3 red; JSON parse set to `None` (:172) -> 1 red; restored green.

---

## Row 120 — CACHE-BUST-SET-001 — CLOSED 2026-10-06 (desktop nightly, evidence: negative control on origin/main + live constants after deploy)

_verified: 2026-10-06_

_Found and fixed by the desktop nightly 2026-10-06 (Gabo-PC, Fable 5.1), `1.51.4833-cache-bust-set`, commit `ebb00fff`, lane 1.51.4833-1.51.4852._

**What.** PR #379 (`b6175919`, `1.51.4832-edu-detail`, cloud thread opbo38) bumped `sw.js` CACHE and TARGET_VERSION, bumped `antcv-bullet-targets.js?v`, and left the `index.html` boot seed `window.ANTCV_VERSION` and the `antcv-version-override.js?v=` loader line at `1.51.4812-import-rewrap-siblings`. PR #376 (`1.51.4813`) one day earlier had the same shape (TARGET 4813, seed 4812). `check-cache-bust.mjs --range b6175919~1..b6175919` reports the override as changed without a ?v bump; nothing ran it: the gate lives in the local pre-push hook only, and a PR merges through GitHub. Live before the fix: `sw.js` CACHE 4832, boot seed 4812, override ?v 4812. A browser holding the cached override pins 4812 while the service worker says 4832; the headless `version-live` check passes because a fresh profile has no stale cache, so the live attest cannot see this class.

**Fix.** Set completed at 1.51.4833. `check-cache-bust.mjs --set` (`parseReleaseSet` / `setOffenders`) asserts CACHE, TARGET_VERSION, boot seed and the override's own ?v are one version and that TARGET is not in STALE_VERSIONS. `pwa/test/unit/cache-bust-set.test.mjs`: 7 fixture checks + a real-tree lock (suite 1805 → 1813). Negative control: the pure check on origin/main's three files reports exactly the two #379 offenders. `hdr-type-controls.test.mjs` compared the seed with app.js's ?v (a coincidence of that release, it broke on the first sidecar-only bump); it now compares with TARGET_VERSION. The pre-push hook runs `--set` on any push touching `pwa/`. New `.github/workflows/pr-gate.yml` runs `--range`, `--set` and the PWA suite on every pull_request to main.

**Owner.** Make "AntCV PR gate" a required status check in branch protection. `main` is unprotected today, so the workflow reports but cannot block a merge.

---

## Row 73 — CLOSED 2026-10-06 (desktop nightly E1, evidence: deliverable DONE 2026-07-08; residual lives in row 61)

_verified: 2026-10-06_

**CLOSED 2026-10-06.** The CV REVIEW-4 line-fill pass was delivered 2026-07-08 (0 runts, 2 pages, even columns). Its rules are in `docs/qa/DELIVERABLE_PREFLIGHT_CHECKLIST.md` (word-method, two-full-line fill; verified present at HEAD). The one residual, page-2 lower dead-space, is the float-spine leg tracked by row 61 `LINE-DISTRIBUTION-GUIDELINES-001` (ACTIVE). Three CI sweeps (09-13, 09-22, 09-23) refreshed this row with no change; it carries no work of its own.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-09-23_ — CI E1 re-verify against HEAD 38630d58 (all cited markers intact, remaining work unchanged & CI-ungated): verify-first. The 2026-07-08 CV REVIEW-4 line-fill pass delivered (0 runts, 2 pages, even columns); the word-method + 2-full-line-fill rules are captured in checklist §2 + memory. REMAINING residual = page-2 lower dead-space, which is the float-spine job tracked to row 61 and owed to a real render CI cannot do. Kept ACTIVE as the residual pointer.

**TO-DO SUMMARY row (verbatim):**

```
| **73** | **CV REVIEW-4 — LINE-FILL DEEP PASS + accessibility/competency (owner 2026-07-08: "lines are very very uneven", green=extend/purple=compress, "97.5% fit is not").** Root method fixed: PyMuPDF `get_text("dict")` FRAGMENTS justified text → switched to a `get_text("words")` line-fill measurement (group words by y-band, fill = last-word-x1 / colwidth). Found every 2-line bullet had a full first line + a stranded short last line (0.12-0.53). **Rewrote ALL experience bullets to EVEN TWO-FULL-LINE paragraphs** (last line ≥0.65) — this evens the lines AND fills the page (an earlier all-1-line pass under-filled page 2 = "not compressed"). Iterated build→render→measure to **0 runts <0.5** both columns. Also: **ACCESSIBILITY moved off page 1** (ordered at the sidebar end); **competency table both Focus labels AND Strengths single-line** (`tableRatio` 0.22→0.36 for the labels + trimmed the longest Strength for the narrower col); interests re-balanced to one reasonable line each; narrow-sidebar single-word runts fixed ("(Toronto)"/"(Teknologisk)"). | DONE 2026-07-08. Verified 0 runts, 2 pages, page-1 full + even, page-2 main ~68% (up from ~40%). Delivered (original names). Rules → checklist §2 + memory line-distribution-guidelines (word-method + 2-full-line-fills-page + accessibility-p2 + competency-both-single-line). **RESIDUAL:** page-2 lower dead-space (sidebar content ends before the page since STANDARDS sits on p1) — the float-spine (row 61) is the real fill; per-payload balancing has limits. | 
```

---

## Row 72 — AI-NOTICE-ANCHOR-FIX-001 — CLOSED 2026-10-06 (desktop nightly E1, evidence: worker marker at HEAD + live worker version)

_verified: 2026-10-06_

**CLOSED 2026-10-06.** Worker fix 1.14.136 confirmed at HEAD: `const __mt = bodyLevel ? 822 : 806;` at `workers/docx-worker/src/index.js:23839`. Live `docx-worker /health` → `1.14.174-appline-edit` (≥ 1.14.136, 200). HEADING-TABLE-GAP-001 content rules are in the checklist. The deferred item, page-2+ sidebar dead-space, is row 61 float-spine (ACTIVE). Nothing else remains here.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-09-23_ — CI E1 re-verify against HEAD 38630d58 (all cited markers intact, remaining work unchanged & CI-ungated): verify-first against HEAD. Worker fix SHIPPED (1.14.136) confirmed: `__mt = bodyLevel ? 822 : 806` in `workers/docx-worker/src/index.js` (the page-anchored notice lift to pin at the page bottom) intact; HEADING-TABLE-GAP-001 content rules captured in checklist. DEFERRED page-2+ sidebar dead-space needs the FLOAT-SPINE (row 61) + a real CloudConvert render CI cannot do. Kept ACTIVE.

**TO-DO SUMMARY row (verbatim):**

```
| **72** | **CV REVIEW-3 + worker 1.14.136 (owner 2026-07-08) — "handle as UNIVERSAL for gen/enhance/fix".** WORKER (universal): **AI-NOTICE-ANCHOR-FIX-001** — the inline notice (1.14.135) "regressed to the initial problem" (sat after the last sidebar line); real bug was the page-anchored VML sliding off the page edge → reverted to page-anchored + lifted `__mt` 824→806pt so it PINS at the page bottom fully visible (verified y=820/842). **HEADING-TABLE-GAP-001** — heading after-space → 0 for `type:'table'` sections so the grid hugs the heading (owner: "spacing of 2 after the headline fucks the distance"). CONTENT (payload, now standing rules in checklist+memory): foreningsarbejde not "Volunteer"; Danish = "Intermediate"; REFERENCES generic (owner did NOT expose recommender names — removed Innoviz/Welltec/TAU/Pan-Idræt); publication count owner-set at TWO (not 4); no LinkedIn on the pubs link line (Scholar only); INTERESTS one concise line each (not 3-line sprawl); TOOLS & METHODS restored to 7 kernel GROUPS; competency table `tableRatio` 0.28→0.22 + trimmed Strengths → all 5 rows single-line; role header kept to one line (shortened company). ORPHANS: trimmed the volunteer-header + STANDARDS runts. | DONE 2026-07-08, **deployed docx-worker 1.14.136-ainotice-anchor-heading-gap**. Verified: 2 pages, AI-notice pinned at page bottom (y=820), all 5 competency rows single-line, foreningsarbejde/Intermediate/Two-pubs/generic-refs present, Scholar link only, 0 em-dash. Delivered (PDF original name; docx `_rev4` — original locked). **DEFERRED (#13 "tables to the end of page"): page-2+ sidebar content dead-space** — main has more than the sidebar on p2, so the sidebar empties above the pinned notice. A true fill needs the FLOAT-SPINE; reducing the row-fill slack blind re-triggers PDF-BLANK-PAGE (8-blank-pages incident) and can't be CloudConvert-tested locally. Tracked to row 61 float-spine. | 
```

---

## Row 71 — AI-NOTICE-INLINE-001 — CLOSED 2026-10-06 (desktop nightly E1, evidence: worker markers at HEAD + live worker version)

_verified: 2026-10-06_

**CLOSED 2026-10-06.** Worker fix 1.14.135 confirmed at HEAD: `ai_wm_side` (1) and `mainTint` (2) in `workers/docx-worker/src/index.js`. Live `docx-worker /health` → `1.14.174-appline-edit` (≥ 1.14.135, 200). The 9 CV content rules are in the checklist §1/§2. The residual, page-2 sidebar bottom slack, is row 61 float-spine (ACTIVE).

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-09-23_ — CI E1 re-verify against HEAD 38630d58 (all cited markers intact, remaining work unchanged & CI-ungated): verify-first against HEAD. Worker fix SHIPPED (1.14.135) confirmed: `ai_wm_side` + `mainTint` tokens present in `workers/docx-worker/src/index.js` (3 markers). CV content rules (9 issues) delivered + captured in checklist §1/§2. RESIDUAL = page-2 sidebar bottom slack (inline notice sits after content, not pinned — acceptable; float-spine/row 61 would pin it). Kept ACTIVE as residual pointer.

**TO-DO SUMMARY row (verbatim):**

```
| **71** | **CV REVIEW-2 FIXES + worker 1.14.135 (owner 2026-07-08, 9 issues).** All applied + verified on the Trackman CV: **(1)** ACCESSIBILITY must NEVER say "Hearing has not limited my career" (banned in every application) — only "Hearing-impaired; clear visual contact and written follow-up work well". **(2)** AI notice was LOST in Word (the page-anchored VML frame does not render in Word ExportAsFixedFormat for two-column CVs) → **worker AI-NOTICE-INLINE-001: render it as a visible inline italic paragraph at the last-page column bottom** (light-grey on dark sidebar / teal on light main; route via `ai_wm_side`). **(3)** publications too detailed for a PM role → condensed to patent + one-line summary + active-link line. **(4)** EDUCATION abbreviates once ("M.Sc. Electrical Engineering (EE)") then reuses ("B.Sc. EE"). **(5)** every INTERESTS item needs a why/specific, never a bare word. **(6)** dates never "20XX-present" for Gabriel → "20XX-2026". **(7)** ORPHANS — main body ~76 chars/line; RESULTS = 1 line; trimmed the 3 results + reworded REFERENCES to kill single-word tails. **(8)** added RESULTS to the Volunteer + Research-Assistant roles. **(9)** patent NUMBER once (kept in PUBLICATIONS; Sirin says "a patented …" with no number). **Option (a):** `style.mainTint` light-tint token added (worker MAIN-TINT-001); body hyperlinks already work via `[text](url)` markdown (inlineRuns) — no worker change needed. | DONE 2026-07-08, **deployed docx-worker 1.14.135-ainotice-inline-maintint**. CV verified: 2 pages, AI-notice visible (p2 sidebar), 241997 once, 0 em-dash, no "present", hyperlink annots present (Scholar+LinkedIn), main-tint subtle. Delivered to Downloads (PDF original name; docx `_rev3` — original locked). Checklist §1/§2 updated. Residual: page-2 sidebar bottom slack (inline notice sits after content, not pinned to page bottom — acceptable; float-spine would pin it). Also committed the JOB-TRACKER-001 phase-2 files (parallel session landed them as acbe397). | 
```

---

## Row 70 — CLOSED 2026-10-06 (desktop nightly E1, evidence: deliverable DONE 2026-07-08; its three legs live in rows 71, 66, 61)

_verified: 2026-10-06_

**CLOSED 2026-10-06.** CV REBUILD v2 was delivered 2026-07-08. Of the three worker-feature gaps it surfaced: (i) main light-brand tint SHIPPED as `mainTint` (worker 1.14.135, row 71); (ii) body active hyperlinks → row 66 `LINKEDIN-CLICK-001` (ACTIVE); (iii) page-2 sidebar slack → row 61 (ACTIVE). Pure pointer row; nothing to verify here that rows 66 and 61 do not already carry.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-09-23_ — CI E1 re-verify against HEAD 38630d58 (all cited markers intact, remaining work unchanged & CI-ungated): verify-first. Delivered CV REBUILD v2 (2 pages, all mandatory sections, gold header) — DONE 2026-07-08; slogan (both-placement, one-visible) + softened-closure rules captured. Of the surfaced worker-feature gaps: (i) main light-brand-TINT is now SHIPPED (row 71 `mainTint`); (ii) body active-hyperlinks tie to row 66 LINKEDIN-CLICK-001; (iii) page-2 sidebar slack → row 61. Kept ACTIVE as pointer to those legs.

**TO-DO SUMMARY row (verbatim):**

```
| **70** | **CV REBUILD v2 (owner 2026-07-08: "do the CV for my review") + slogan/closure rule refinements.** Trackman CV re-sourced from the master-profile KERNEL (not an export) with the row-66 fixes applied: tabular CORE COMPETENCIES (`type:'table'`, orange header); **Copenhagen Wolves elevated to a VOLUNTEERING & COMMUNITY role** in universal/transferable language (owner: "make all new roles universal"); ACCESSIBILITY section (kernel wording verbatim); INTERESTS bulleted with the CATS punchline LAST (rugby carried by the Volunteering role; "team player" stays unwritten per kernel `never_render_raw`); PUBLICATIONS bulleted (moved to sidebar = kernel location, which also FILLED the dead page-2 sidebar and pulled main from 3→2 pages); REFERENCES moved to the MAIN column end; STANDARDS given an Imaging & optics group (ISO 12233/15739, EMVA 1288, MTF/SFR, IEC 60825). **Slogan rule refined (owner):** support BOTH placements (top OR embedded lead-in), render only ONE visible chosen by the POSTING TONE. **Closure rule refined (owner):** serve the homework/fit read SOFT ("I see … as / to my understanding") and BUILD strength across the paragraph ("the closer I look, the stronger the match") — never the blunt "I understand the priorities behind this role". CL foundation also trimmed 8→6 lines (owner: ≤6). **OPEN worker-feature gaps surfaced by the CV (need a docx-worker change, not payload):** (i) NO main-column light-brand-TINT token (checklist §2 rule 12 "light main tint vs dark sidebar" is unshippable today — main stays white); (ii) body-text ACTIVE HYPERLINKS not wired — Google Scholar / LinkedIn render as plain text in the pubs bullet (header LinkedIn is link-styled); (iii) page-2 sidebar bottom slack ~3.5cm (deliberate anti-blank per sidebar-fill-gap memory; float-spine would close it). | DONE 2026-07-08. CV verified: 2 pages, all mandatory sections present, cats punchline + Wolves role + EMVA/MTF-SFR + 0 em-dash, columns bottom out together, gold header renders. Delivered to Downloads (`CV_…_20260708.pdf`; docx as `_rev2.docx` — original locked open). Awaiting owner review. (i)/(ii) → generator-baseline worker backlog (row 62/66 family); (iii) → row 61 column-balance / float-spine. |
```

---

## Row 113 — PERSIST-SKELETON-GATE-001 — CLOSED 2026-10-06 (job-tracker nightly, evidence: sweep archive + app 3508)

_verified: 2026-10-06_

**CLOSED 2026-10-06.** The gate shipped 2026-09-30; fixtures captured on Gabo-PC 2026-10-04; Celare regenerated full-fidelity as app 3508 on 2026-10-05 (CV 2 pages, CL 1 page, 0 banned dashes). The last leg, the Danfoss regen, is moot: `check-postings.py check --apply` archived Danfoss / Production Testing Engineer on 2026-10-06, GONE strike 2/2 (SuccessFactors HTTP 200 "not available at this time", first strike 10-05). Leftover: apps 3504 (Danfoss) and 3505 (Celare) are still in the cloud as 4-block flat CVs; deleting them is an owner call in the PWA, not a defect.

**OPEN-queue row (verbatim):**

```
| 113 | `PERSIST-SKELETON-GATE-001` | 2026-10-05 | (found by the job-tracker nightly 2026-09-30) - gen-runner `--persist` without `~/.antcv/cv_skeleton.json` saved a 4-block flat CV (apps 3504, 3505). Gate SHIPPED; fixtures captured on Gabo-PC 2026-10-04 from cloud prefs; Celare regenerated full-fidelity as app 3508 (2026-10-05); REMAINING: the Danfoss leg, pending the posting (taken down, strike 1/2) |
```

**ACTIVE detail (verbatim at close):**

_verified: 2026-10-05_

**Found by the job-tracker nightly 2026-09-30 (Gabo-PC).** `gen-runner.py run --persist` loads the captured
me() skeleton from `~/.antcv/cv_skeleton.json` and overlays the 8 generated sections onto it. When the file
is missing it printed one warning and persisted anyway: the CV became 4 flat text blocks (profile, outcomes,
core, specialization), with no experience roles, no sidebar, no furniture. It then set `queue[uk]=false` and
wrote `artifacts[uk]`, so the tracker showed the row as done. Gabo-PC has never had the fixture (earlier
full-fidelity runs were on the other machine). Two apps were hit: **3504** Danfoss / Production Testing
Engineer (2026-09-29, generated outside this routine) and **3505** Celare Quantum Communications / Optical
Engineer (this run). Both were confirmed with `GET /api/applications/<id>`: 4 cv_sections, all type text.
`export_pdfs.py` cannot verify them on this host either: `~/.antcv/export_settings.json` is missing too.

**SHIPPED (script-side, no `pwa/` asset, no version number).** `persist_preflight(persist, allow_flat,
skeleton)` runs in `cmd_run` right after row selection and before any research or model call. Without a
usable skeleton it prints an ABORT and exits 5, so armed rows stay armed. The `--allow-flat` flag lets
someone choose the old behaviour on purpose. `--dry` and non-persist runs are not gated. Test
`scripts/job-tracker/test_persist_skeleton_gate.py` (9 checks) drives the real `cmd_run` with stubbed I/O.
Negative-controlled: the guard at line 1068 was sabotaged, 3 checks went red, and the restore went green.
Live proof: `run --persist --force --row celare_quantum_commu` → ABORT, rc=5, no model call.

**REMAINING, owner legs.** (1) Capture `cv_skeleton.json` + `export_settings.json` on Gabo-PC (browser
localStorage `sections` + the export settings), or copy them from the other machine. (2) Regenerate on a
host with the fixtures: `gen-runner.py run --persist --force --row celare_quantum_commu` and
`--row danfoss-production-testi-4818`. Neither app is fit to send as is. Both tracker rows carry a ⚠ note.

**Re-verified 2026-10-01 (job-tracker nightly).** Both fixtures are still missing on Gabo-PC (`~/.antcv/` holds only `keys.env` and `token`). Owner legs unchanged.

**Advanced 2026-10-04 (job-tracker nightly).** Fixtures still missing. Diagnostic for a cloud capture path: a full PWA app (`GET /api/applications/3501`) has the same section ids the overlay targets (cv `profile`, `work_style`, `outcomes`, `core_comp`, `experience`, the sidebar set; cl `greeting` to `closure`). A `skeleton-from-app` command could write the fixture without a browser. Blocker before shipping it: when a generated section comes back empty or as scaffold, `build_structured_sections` keeps the skeleton text (the profile path says so explicitly). With a me() skeleton that is generic default text; with an app-derived skeleton it is another employer's tailored text. The command must reset the job-specific slots (profile, work_style, outcomes, core_comp, every CL slot) to the kernel defaults or me() scaffold first, with a test that drives the overlay on an empty section. `export_settings.json` has no cloud source yet (app `style_config` is a partial candidate). Owner legs unchanged.

**Leg (1) DONE 2026-10-04 (owner-approved, desktop session).** Both fixtures written to `~/.antcv/` on Gabo-PC from the cloud, no browser: `GET /api/prefs` returns the synced PWA prefs, including `sections` (cv 16 / cl 8, the shape the overlay targets) and the style keys. `cv_skeleton.json` = `prefs.sections` with every CL slot tied to the active app (3501 Hamamatsu: greeting, opening, why, who, bring, contribute, closure) reset to `[...]` placeholders, so an empty generated slot is dropped by the final sweep instead of reusing Hamamatsu text. CV slots carry no employer names and are kept. `export_settings.json` = 24 localStorage keys rebuilt from prefs (styleConfig, stylePackage, ratios, fontSizes, personalInfo, photo, signature + CL closing/sign-name with the `antcv:` prefix per `antcv-cl-cloud-sync-extra.js`). Per-app `clSlogan`/`clSloganCtx` left out. Not in prefs, so defaults apply: `antcv:cvLayout`, `antcv:brandV2`, `antcv:itemPages` and similar. Check: `load_skeleton()` OK, styleConfig 51 keys, `export_pdfs.py --apps 3501` renders CV (3 pages, as saved) + CL 1 page, with sidebar, experience and AI notice. Veo app 3500: owner confirmed deleted on purpose; the dead `veo_technologies` pointer is expected. REMAINING: leg (2), regenerate 3505 + 3504.

**Re-verified 2026-10-05 (job-tracker nightly).** Both fixtures are on Gabo-PC (`cv_skeleton.json` 37 KB, `export_settings.json` 485 KB, written 10-04 20:19). Leg (2) is still owed. Not done unattended: rows `celare_quantum_commu` and `danfoss-production-testi-4818` are `queue=false`, the regen needs `--force`, and a forced run is outside the nightly's eligible set (armed, or never generated). A re-arm alone would not trigger it either: see row 118. REMAINING: owner go-ahead for the nightly to run both with `--force`, or a manual run of the two commands in leg (2).

**Leg (2) half DONE 2026-10-05 (owner go-ahead, same-day follow-up).** Celare: `run --persist --force --row celare_quantum_commu` persisted **app 3508** with the skeleton overlay (cv 16 / cl 9 sections). `export_pdfs.py --apps 3508`: CV 2 pages, CL 1 page, 0 banned dashes, AI notice, sidebar and experience present. The fixture captured from cloud prefs is proven on a real generation. The ⚠ line was removed from the Celare tracker flag. Danfoss was NOT regenerated: the posting (req 51342) is taken down, see CLOSED row 119, and the sweep holds it at GONE strike 1/2. Apps 3505 and 3504 are still in the cloud as low-fidelity leftovers; deleting them is the owner's call. REMAINING: the Danfoss leg is pending the posting. If the next sweep archives the row, the leg is void and this row closes. If the posting returns, run `gen-runner.py run --persist --force --row danfoss-production-testi-4818`.

---

---

---

## Row 102 — DEMAND-SEED-SEARCH-TOKEN-MISSING-001 — CLOSED 2026-10-05 (owner + desktop session, evidence: live relay probes)

_verified: 2026-10-05_

**2026-10-05 (weekly demand-seed, CLOUD routine) — ADVANCED: the SEARCH leg is CLOSED from the cloud; the WRITE leg and the credential-hygiene leg stay OPEN.** (1) **SEARCH leg PASS, first time ever for this routine.** `GET /api/cse-search?q=software engineer&siteSearch=jobindex.dk&dateRestrict=m3` returned **200** `{"ok":true,"source":"brave"}` with 10 real Jobindex hits. The guard is still fail-closed — wrong token 401, absent token 401, unknown path still the different `unauthenticated` body — and `workers/access-relay/src/index.js:5027-5030` is unchanged strict equality, so this is the Worker secret now MATCHING the routine env, not drift and not a bypass. (2) **The fix was applied the wrong way round, so the hygiene leg stays open.** The routine's `CSE_PROXY_TOKEN` is STILL the 39-char `AIza`-prefixed **Google API key** root-caused on 2026-09-21; it now authenticates only because that same billable Google credential was copied into the relay secret, instead of both sides being moved to `openssl rand -hex 32` as `docs/deployment/google-cse-setup.md` §4 requires. The 09-21 warning therefore still applies in full: a billable Google key is serving as a bearer token AND sitting in a scheduled-trigger env. **Owner-owed, unchanged in substance:** rotate the `AIza…` key in Google Cloud, generate a 64-hex token, set it on the relay (`wrangler secret put CSE_PROXY_TOKEN`) and in the routine env. Value never printed, logged or committed (shape read only). (3) **WRITE leg still BLOCKED, and it is now isolated to the CLOUD env.** `POST /api/cluster-demand-research` with `{"clusters":{}}` (writes nothing, isolates auth) returned **401 `unauthorized`** on the cloud's 51-char `CLUSTER_RESEARCH_TOKEN`, 13 h after the DESKTOP value was accepted by the same route (`total_inserted:226`). The two envs hold different write tokens. **Consequence: a cloud run that finds a real demand shift still cannot persist it** — no impact on 2026-10-05 (nothing shifted, so nothing was owed), but the next cloud run that does find one is blocked at step 4b. Fix: set the cloud routine's `CLUSTER_RESEARCH_TOKEN` to the value the relay holds (the one the desktop uses), then re-probe for **400** `no_known_clusters`. (4) **Nothing else was left inconsistent:** zero D1 writes this run, read-only verify returned 9 clusters x 20, ranks 1..20, `rows_written:0`, all `updated_at` from the 10-04 push; no cluster mid-edit; SQL fallback not used (authorised only when the relay is DOWN, and it is UP). No seed change, no cache-bust, no version consumed.

**2026-10-04 (weekly demand-seed, DESKTOP Gabo-PC) — ADVANCED: the desktop legs are unblocked; the run completed end to end.** (1) WRITE leg FIXED on the desktop: `CLUSTER_RESEARCH_TOKEN` is now a User env var (51 chars), and the empty-body probe returned **400 `no_known_clusters`** (accepted). The live push then returned `{"ok":true,"clusters_updated":9,"total_inserted":226,"unknown":[]}`. (2) SEARCH leg reachable: `CSE_PROXY_TOKEN` is still unset on the desktop, but `~/.antcv/token` is valid (preflight `TOKEN OK`, exp 2026-10-08), so `POST /api/research` with `siteSearch: "jobindex.dk"` returned `{"ok":true,"source":"brave"}` with Jobindex hits. First run of this routine to reach the site-scoped Brave search since the Brave switch. That route lives only as long as the 7-day JWT (row 110), so `CSE_PROXY_TOKEN` (64-hex relay token) is still the durable fix. (3) Still owner-owed and not verifiable from the desktop: the CLOUD routine env holds a 39-char `AIza` Google key in the `CSE_PROXY_TOKEN` slot and a refused `CLUSTER_RESEARCH_TOKEN`; rotate the Google key, then set both cloud values. Method note: Jobindex hosted `vis-job/h*` pages carry only the teaser plus a recommended-jobs list, so the site-scoped search gives Danish ROLE evidence, not requirement-level posting shares (426-ad sample discarded; see SESSION_LOG_2026-10-04_DEMAND_SEED.md). Seed and `__global_market__` refreshed after 39 days stale.

**OPEN-queue row (verbatim):**

```
| **102** | **DEMAND-SEED-SEARCH-TOKEN-MISSING-001 (found by the weekly demand-seed run 2026-08-26, first run to PROBE rather than assume).** the routine's prescribed search backend is unreachable from an unattended run. `POST /api/research` gates on an owner session JWT (`identityFromRequest`) → 401 `unauthenticated` headless. `GET /api/cse-search` gates on the machine token `CSE_PROXY_TOKEN` (`x-antcv-cse-token` header) → 401 `unauthorized`, because that token is NOT provisioned on this machine (only `CLUSTER_RESEARCH_TOKEN` is, which is the WRITE token and does not open the search leg). So the Brave-backed **site-scoped** search (`siteSearch=jobindex.dk`, Glassdoor) has been silently unavailable to every run of this routine since the Brave switch, and Danish evidence keeps arriving second-hand via plain WebSearch (this run: the IT-Branchen/Jobindex analysis) instead of from Jobindex postings directly. NOT a code bug — the headless-friendly route already exists and works by design. **OWNER-OWED one-line fix:** set `CSE_PROXY_TOKEN` as a Windows User env var on the desktop, same value as the relay secret, exactly as `CLUSTER_RESEARCH_TOKEN` already is; then the routine regains Nordic site-scoped coverage with no code change. Note this supersedes the optimistic framing in `docs/deployment/google-cse-setup.md` §6 ("UNBLOCKED 2026-08-18 via Brave") — the backend is unblocked, the routine's access to it is not.  **ESCALATED 2026-09-14 (weekly demand-seed run, cloud routine):** `CSE_PROXY_TOKEN` is now provisioned (39 chars, well-formed) but the relay STILL refuses it, and the WRITE token has regressed with it — `GET /api/cse-search` and `POST /api/cluster-demand-research` both 401 `{"error":"unauthorized"}`, though the same write route accepted its token on 2026-08-26 (`total_inserted:226`). Relay is UP and the handlers ARE reached (an unknown path returns the different `unauthenticated` body), so this is the `tok !== env.<TOKEN>` comparison failing, not an outage or a code bug; both env values are clean (no placeholders/quotes/whitespace, re-probed trimmed). Diagnosis: Worker-secret vs routine-env DRIFT — the working 2026-08-26 push ran from the desktop, this run is the cloud routine. Fix (owner-owed, no code): `wrangler secret put CSE_PROXY_TOKEN` + `CLUSTER_RESEARCH_TOKEN` on `antcv-access-relay`, or correct the routine's env vars, then re-run. **Consequence: the 2026-09-14 weekly run produced NOTHING** — no research pass, no seed change, no D1 write (spec says STOP on a 401). D1 verified clean and consistent: all 9 clusters still 20 rows, ranks 1..20, nothing mid-edit. The hand-rolled-SQL fallback was deliberately NOT used — it is authorised only when the relay is DOWN.  **ROOT-CAUSED 2026-09-21 (second consecutive blocked week) — the 2026-09-14 "drift" diagnosis was wrong; the env value is the WRONG KIND of secret.** Both routes re-probed, identical 401s (the write leg probed with an empty `{"clusters":{}}` body, which would 400 `no_known_clusters` if the token were accepted — isolates auth, writes nothing; unknown-path control still returns the different `unauthenticated`, so the relay is UP and both handlers are reached). Length is not the test, KIND is: `docs/deployment/google-cse-setup.md` §2 defines a 39-char `AIza`-prefixed string as **`GOOGLE_CSE_KEY`** (the billable Google credential) and §4 defines `CSE_PROXY_TOKEN` as **`openssl rand -hex 32`** (64 hex chars, no prefix). The routine's `CSE_PROXY_TOKEN` env var is **39 chars beginning `AIza`** — it is a Google API key in the proxy-token slot, so no rotation of the relay secret can ever make it match. **Credential-hygiene consequence (owner action):** §4 explicitly warns never to paste `GOOGLE_CSE_KEY` into "a commit, PR body, screenshot, or a scheduled-trigger prompt", and a value of exactly that shape is in this scheduled routine's env — **rotate the Google key**. It also buys nothing: the endpoint's backend is Brave (`env.BRAVE_API_KEY`) since `CSE-PROXY-GOOGLE-ENTITLEMENT-001`, so `GOOGLE_CSE_KEY` is not even the live upstream key. The value was never printed, logged or committed (shape read, value never emitted). **Fix, ordered:** (1) rotate the `AIza…` key in Google Cloud; (2) set `CSE_PROXY_TOKEN` in the routine env to the relay's self-issued random token, not an `AIza…` key, and re-sync `CLUSTER_RESEARCH_TOKEN` (51 chars, also refused); (3) if the relay-side values are unknown, `wrangler secret put` both on `antcv-access-relay` and paste the same two into the routine config; (4) verify in 30s — `/api/cse-search?q=test` should return `{"ok":true,"source":"brave"}` and `POST /api/cluster-demand-research` with `{"clusters":{}}` should return **400**, not 401. **RE-CONFIRMED 2026-09-28 (THIRD consecutive blocked week, cloud routine) — nothing in the environment moved.** Both routes re-probed, byte-identical 401s (write leg again probed with an empty `{"clusters":{}}` body — writes nothing); unknown-path control still `unauthenticated`, so the relay is UP. `CSE_PROXY_TOKEN` is still the same 39-char `AIza`-prefixed value and `CLUSTER_RESEARCH_TOKEN` still the same refused 51-char value — the 2026-09-21 root cause stands and needs no further diagnosis, only the owner fix. Relay code re-verified correct (`workers/access-relay/src/index.js:2879-2880` and `:5028-5029` read exactly the header/env names the routine sends), so nothing here is fixable from the repo; note both guards are `!env.X || tok !== env.X`, so an UNSET Worker secret 401s identically to a mismatched one — `wrangler secret put` both rather than assuming drift. **Process finding:** 09-14 and 09-21 both reported only into draft PRs and **#365 is still open and unreviewed**, which is why this is week three — a blocked routine reporting only into a draft PR is invisible; 09-28 therefore also pushes a notification and stacks onto #365 instead of opening a third PR. **Cost now 33 days** — seed and `__global_market__` both last refreshed 2026-08-26, four refreshes skipped. D1 untouched (zero writes, nothing mid-edit); this run again could not re-run the verifying `SELECT` (D1 MCP needs interactive OAuth; a direct Cloudflare REST read was declined by the environment's credential policy). Hand-rolled-SQL fallback still unused. **Consequence: the 2026-09-21 run also produced nothing** — seed and `__global_market__` rollup both last refreshed 2026-08-26, now 26 days stale. No D1 writes attempted, so the rollup is untouched; this run could not re-run the verifying `SELECT` itself (the Cloudflare D1 MCP server needs interactive OAuth a routine cannot perform, and no token-gated read route exists) — filed as a follow-up: a read-only `GET /api/cluster-demand-research` under the same token would let every future run self-verify. **RE-CONFIRMED 2026-09-29 (FOURTH blocked week, DESKTOP scheduled run on Gabo-PC) — the desktop is missing BOTH tokens outright.** `CLUSTER_RESEARCH_TOKEN` and `CSE_PROXY_TOKEN` are unset in the process, User and Machine env (`HKCU\Environment` = OneDrive, OneDriveConsumer, Path, TEMP, TMP only), so gate 1 failed before any probe could be sent; the original 08-26 claim that this machine had the write token as a User env var no longer holds. The `AIza` misplacement is therefore a cloud-env defect only; the desktop needs both values added, not corrected. Stopped per spec: no research, zero D1 writes, no SQL fallback. **D1 verify gap CLOSED:** the D1 MCP connected this run and the read-only rollup SELECT returned 9 clusters × 20, ranks 1..20, `rows_written:0`. PR #365 is merged, so the blocker is visible on `main`. Stale 34 days. Owner fix: `wrangler secret put` both tokens on `antcv-access-relay`, then set the same two values in the desktop User env AND the cloud routine env; verify 400 on `{"clusters":{}}` and `{"ok":true,"source":"brave"}`. | OPEN — filed 2026-08-26, verified: 2026-09-29 |
```

---

**CLOSED 2026-10-05.** All legs done.
- **Relay:** `CSE_PROXY_TOKEN` rotated to a fresh 64-hex value (`wrangler secret put` on `antcv-access-relay`). This supersedes the earlier 2026-10-05 cloud-run finding that the relay secret had been set to the `AIza` Google key (the "wrong way round" fix): the relay no longer holds any Google credential, so the billable key is no longer a bearer token. The cloud run's write-leg 401 predates the owner's cloud-env edit below.
- **Desktop:** `CSE_PROXY_TOKEN` set as a Windows User env var and in `~/.antcv/keys.env`. Probe `GET /api/cse-search?q=test` with `x-antcv-cse-token` → `{"ok":true,"source":"brave"}`, 10 items. `CLUSTER_RESEARCH_TOKEN` already accepted 2026-10-04 (400 `no_known_clusters` on an empty body; live push `clusters_updated:9`).
- **Cloud:** owner replaced the `AIza…` value in the cloud environment's Environment variables with the new `CSE_PROXY_TOKEN` and re-set `CLUSTER_RESEARCH_TOKEN` to the desktop value (both verified against the relay above). First cloud run after 2026-10-05 is the end-to-end confirmation; a 401 there reopens this row.
- **Hygiene (owner, outside the repo):** revoke the old `AIza…` Google key that sat in the cloud env. Not a blocker: the relay search runs on Brave.
- **Confirmed 2026-10-15 (weekly demand-seed, desktop Gabo-PC):** first scheduled run after the close. `GET /api/cse-search?q=test` with the desktop `CSE_PROXY_TOKEN` (64-hex) → 200 `{"ok":true,"source":"brave"}`; write probe 400 `no_known_clusters`; live push `clusters_updated:9`. Desktop legs closed end to end. Cloud-run confirmation still pending (next cloud run).

---

## Row 119 — POSTING-SOFT404-001 — CLOSED 2026-10-05 (job-tracker nightly follow-up, evidence: live probe + test)

_verified: 2026-10-05_

_Found and fixed the same day by the job-tracker nightly follow-up (Gabo-PC, Fable 5.1)._

**Evidence.** The row 113 regen was about to spend a model call on Danfoss / Production Testing Engineer. A direct fetch of `jobs.danfoss.com/job/Production-Testing-Engineer/51342-en_GB/` returned HTTP 200, title "Job Details | Danfoss", no job content and one sentence: "You can't view this job because it's not available at this time." The morning sweep had graded the same URL LIVE (`HTTP 200`): `classify` knew only 404/410 as GONE and a fixed list of closed-ad phrases, and this SuccessFactors wording was in neither.

**OPEN-queue row (verbatim):**

```
| 119 | `POSTING-SOFT404-001` | 2026-10-05 | (found by the job-tracker nightly follow-up 2026-10-05) - an ATS that answers HTTP 200 for a taken-down req (SuccessFactors: "You can't view this job because it's not available at this time") was graded LIVE by `check-postings.py`, so a dead posting stayed in the list and could take a generation. |
```

---

**CLOSED 2026-10-05.** `check-postings.py` gains `SOFT_GONE_RE` and one branch in `classify`, after the hard closed phrases: the SuccessFactors sentence grades **GONE**. It is soft evidence on purpose. "At this time" is hedged, so the row needs two strikes on separate days, the same as a real 404, and a hard closed phrase on the same page still wins. `scripts/job-tracker/test_check_postings.py` adds 5 checks on the real `classify`: the sentence with a plain, an entity and a typographic apostrophe is GONE; with "Position has been filled" it is CLOSED; an open JD whose prose says a benefit is "not available at this time" stays LIVE. Negative control: the new branch (line 219) set to `if False:`, 3 checks red, green after restore. Live: the Danfoss URL classifies GONE, and the sweep re-run recorded strike 1/2 on `danfoss-production-testi-4818`. Script-only, no `pwa/` asset, no version number.

---

## Row 107 — IMPORT-REWRAP-SIBLING-DROP-001 — CLOSED 2026-10-05 (desktop nightly, evidence: real-code test + live bundle verify)

> **Renumbered 2026-08-26: was row 102.** A document written before that date citing "row 102" may mean this row or DEMAND-SEED-SEARCH-TOKEN-MISSING-001. The ID is the key.

_verified: 2026-10-05_

_Filed by the desktop nightly 2026-08-26 as a residual of row 18; fixed by the desktop nightly 2026-10-05 (Gabo-PC, Fable 5.1), `1.51.4812-import-rewrap-siblings`._

**Evidence.** Reproduced on the shipped expression: the 1.51.4406 photo-only rewrap, fed an unwrapped blob with all 21 siblings, keeps `photo` and returns `undefined` for the other 20 (negative control in the test). After the fix the real arrow, extracted from `pwa/app.js` and from `pwa/app.src.js`, keeps all 21.

**OPEN-queue row (verbatim):**

```
| **107** | **IMPORT-REWRAP-SIBLING-DROP-001 (2026-08-26 desktop nightly, residual of row 18).** The settings-import rewrap now carries `photo` across (1.51.4406) but still drops every OTHER top-level sibling an UNWRAPPED personalInfo blob may carry: `language`, `navyColor`, `profileDoc`, `skillsDoc`, `wordsDoc`, `danishDoc`, `memoryDigest`. (`apiKey` / `proxyUrl` are safe — they are disjuncts earlier in the same guard, so a blob carrying them is never rewrapped at all.) Only `photo` had a reported user-visible symptom, so only `photo` was carried; widening the carry-set is a deliberate, separately-testable change and was NOT done blind. No known owner-facing symptom today — filed so the next hand-pasted blob that loses a `navyColor` is diagnosed in one minute instead of one night. Fix shape: extend the same ternary, or hoist the sibling reads above the rewrap. | ACTIVE_BUGS 2026-08-26 top block; `pwa/app.src.js` settings-import block | TO DO — filed 2026-08-26, not started |
```

---

**CLOSED 2026-10-05.** The rewrap is one arrow that copies the chain's whole top-level read-set onto the wrapper when the value is not null or undefined: the 7 keys the row names plus `memoryDigestHash`, the openai / mistral / gemini keys and models, `lineTargets`, `fontSizes`, `cvTableRatio`, `clTableRatio`, `consensusEnabled`, and `photo` as before. `language` is copied only as a 2-letter string, so a prose `language` field in a hand-written personalInfo cannot become the app language. Fields outside the read-set are not hoisted. Surgical edit in `pwa/app.js`, mirrored in `pwa/app.src.js`. Test `pwa/test/unit/import-rewrap-keeps-photo.test.mjs`: 24 checks on the real code of both bundles, two negative controls, and a lock that every `n.<key>` read between the rewrap and the personalInfo apply is in the carried list, so a new reader added to the chain without a carry fails the suite. Suite 1801/1801, boot smoke OK. Live: deploy run 37296932788 green; served `app.js?v=1.51.4812-import-rewrap-siblings` is byte-identical to the repo and carries the new expression; production boots at 1.51.4812. Not driven: the admin Import click in a signed-in browser; the tab renders only for `is_admin`.

---

## Row 116 — JOBSRC-STDOUT-ENCODING-001 — CLOSED 2026-10-05 (job-tracker nightly, evidence: live repro + test)

_verified: 2026-10-05_

_Found by the position-discovery run 2026-10-04; fixed by the job-tracker nightly 2026-10-05 (Gabo-PC, Fable 5.1)._

**Evidence.** Reproduced before the fix, with `PYTHONIOENCODING` unset: `job_sources.py search --q produktchef --source jobindex --limit 5 --json > file` wrote 1451 bytes, and a UTF-8 decode failed at byte 0xf8 (position 360).

**OPEN-queue row (verbatim):**

```
| 116 | `JOBSRC-STDOUT-ENCODING-001` | 2026-10-04 | (found by the position-discovery run 2026-10-04) — `job_sources.py search --json > file` on Windows writes cp1252 bytes (stdout encoding), so a UTF-8 reader of the file fails on the first Danish letter; workaround `PYTHONIOENCODING=utf-8` |
```

---

**CLOSED 2026-10-05.** `job_sources.py` `main()` and `discover-positions.py` `main()` now pin stdout to UTF-8 with `sys.stdout.reconfigure(encoding="utf-8")`, the same block `check-postings.py` already carried. All three scripts a routine redirects to a file now write UTF-8 on any console codepage. `scripts/job-tracker/test_job_sources.py` adds 4 checks (16 -> 20): two child processes run the real `main()` with stdout piped and `PYTHONIOENCODING=cp1252`, with only the network call stubbed (`SOURCES`, `get_doc`). The fixture holds "ø" and "ő": unpinned, the first leaves as byte 0xf8 and the second raises in `print()`. Negative control: each `reconfigure` line replaced with `pass` (job_sources.py:232, discover-positions.py:236), 2 checks red each time, green after restore. Live after the fix: the repro command parses as UTF-8 JSON (5 rows), and `discover-positions.py context > file` decodes (313 lines). The `PYTHONIOENCODING=utf-8` workaround is no longer needed. Script-only, no `pwa/` asset, no version number.

---

## Row 108 — JOBTRACKER-PYTEST-UNWIRED-001 — CLOSED 2026-10-02 (CI cloud nightly, evidence: suite run + guard test)

_verified: 2026-10-02_

_Found by the job-tracker nightly 2026-08-27; wired + closed by the CI cloud nightly 2026-10-02 (Opus 4.8, GitHub Actions)._

**Evidence.** The repo's self-running `test_*.py` belts (now 18, up from the 14 at filing) ran by hand only — `scripts/run-tests.mjs` had no python leg, so the closed-row gate, obsolescence classifier and board parsers were green-by-nobody-looking between the runs that touched that dir. Wired an OPTIONAL python leg into the harness exactly as the row prescribed: `scripts/lib/python-test-leg.mjs` (`walkPyTests` scope-aware discovery + `pickPython` interpreter detection) and a scope-respecting leg in `run-tests.mjs`. Verified: (a) `node scripts/run-tests.mjs scripts/job-tracker` runs all 18 python belts, exit 0; (b) full `node scripts/run-tests.mjs` = 307 node files (2199 tests) + 18 python files, exit 0; (c) the two safety invariants proven — `node scripts/run-tests.mjs pwa` collects ZERO python tests (1782/1782 node, byte-for-byte unchanged, so the pre-push + CI gate is untouched), and a PATH with node-but-no-python prints a loud `SKIPPED` notice and exits 0 (a missing interpreter can NOT redden the suite). Guard test `scripts/tests/run-tests-python-leg.test.mjs` (7 checks: pwa-scope-empty, interpreter detection, fallback, null-on-absent, no-throw-on-error). "Same treatment in the nightly" is covered: every nightly/pre-push already runs `run-tests.mjs`, which now includes the python belts. Test-infra only, no `pwa/` asset, no version, no shift claim.

**OPEN-queue row (verbatim):**

```
| 108 | JOBTRACKER-PYTEST-UNWIRED-001 (found by the job-tracker nightly 2026-08-27) — the 14 network-free python tests under `scripts/job-tracker/` are run by HAND only. `scripts/run-tests.mjs` has no python leg and no workflow invokes them, so `test_check_postings.py`, `test_closed_row_gate.py`, `test_job_sources.py`, `test_gold_residue.py`, `test_cl_v5_structure.py` and the other nine are green-by-nobody-looking between the runs that happen to touch that directory. They are cheap (all 14 finish in seconds, zero network) and they guard the belts that decide whether a model call gets spent — the closed-row gate, the obsolescence classifier, the board parsers. Filed, NOT fixed blind: wiring python into the node suite is a separate change with its own failure mode (a missing interpreter on a CI runner turning the whole PWA suite red), so it wants a deliberate design — most likely an OPTIONAL python leg that SKIPS loudly when no interpreter is present rather than failing, plus the same treatment in the nightly. verified: 2026-08-27 |
```

---

## Row 115 — JT-READY-LIST-CLOSED-001 — CLOSED 2026-10-01 (job-tracker nightly, evidence: live list + test)

_verified: 2026-10-01_

_Found and fixed the same night by the job-tracker nightly (Gabo-PC, Opus 5.5)._

**Evidence.** `gen-runner.py list` printed 40 rows under "NOT QUEUED but ready". A probe of the pulled doc (rev 262) with the real `is_closed_row` found 13 of them closed: FalCom, Eaton, Tetra Pak, Radiometer_3, Everllence, VENZO, ElevateIT, FOSS, Novo Nordisk, Karnov, Alfa Laval, Demant (Archive band D9D9D9) and Phanofi (status "Archive / closed", T1 band). The owner was being told to arm jobs that no longer exist.

**OPEN-queue row (verbatim):**

```
| 115 | `JT-READY-LIST-CLOSED-001` | 2026-10-01 | (found by the job-tracker nightly 2026-10-01) — `gen-runner.py list` "NOT QUEUED but ready" block reported archived rows as ready (13 of 40). `check-postings --apply` archives with queue=False, which matches the unarmed signature, and `unqueued_ready_rows` had no closed-row filter. Fix: skip `is_closed_row(row)`, same belt as `eligible_rows`. |
```

---

**CLOSED 2026-10-01.** `unqueued_ready_rows` now skips `is_closed_row(row)` first. `scripts/job-tracker/test_closed_row_gate.py` adds 4 checks (16 -> 20) on the real function: unarmed live row listed; archived band not listed; closed status on a T1 band not listed; mixed pair lists only the live one. Negative control: the guard (line 416) replaced with `if False:` -> 3 checks red; restored -> green. All 15 job-tracker python tests green. Live: the ready list drops 40 -> 27 on the real doc. Script-only, no `pwa/` asset, no version number.

## Row 112 — POSTING-LI-SLUG-001 — CLOSED 2026-09-30 (desktop session, evidence: live guest-API probe + test)

_verified: 2026-09-30_

_Found and fixed the same day in a desktop session (owner-reported)._

**Evidence.** `check-postings.py` read 4 closed postings as LIVE: Novo Nordisk, Karnov Group, Alfa Laval, FOSS. All 4 used LinkedIn slug URLs (`dk./se.linkedin.com/jobs/view/<title>-at-<co>-<id>`). The slug page returns 200 with no closed banner (`curl` on the Novo URL: 0 hits for "no longer accepting"). The guest endpoint `/jobs-guest/jobs/api/jobPosting/4445506698` for the same id renders `closed-job__flavor--closed` "No longer accepting applications". Novo, Karnov, Alfa Laval archived by hand 2026-09-30. Parallel LinkedIn probing also drew HTTP 429 (WALLED) on most rows.

**OPEN-queue row (verbatim):**

```
| 112 | `POSTING-LI-SLUG-001` | 2026-09-30 | `scripts/job-tracker/check-postings.py` probes LinkedIn slug URLs (`*.linkedin.com/jobs/view/<slug>-<id>`) as-is; the slug page never renders the closed banner, so closed ads read LIVE (4 rows: Novo Nordisk, Karnov, Alfa Laval, FOSS). Fix: pull the trailing 8+ digit id and probe `/jobs-guest/jobs/api/jobPosting/<id>`; probe LinkedIn sequentially with a delay and back off on 429. Graded-evidence rules unchanged. |
```

---

**CLOSED 2026-09-30.** `linkedin_job_id()` + `probe_target()` route any `*.linkedin.com/jobs/view/` URL (slug or plain) to the guest jobPosting endpoint; `classify()` receives the guest URL as the requested URL, so no false SUSPECT. LinkedIn probes are spaced `LI_DELAY` = 2 s apart and `probe_with_backoff()` retries 429 after 5/15/45 s; a surviving 429 stays WALLED (no strike). Live: the Novo slug now classifies CLOSED. `test_check_postings.py` PASS with slug->id (dk./se./www, lookalike host, short number), a guest-API closed fixture trimmed from the live response, and 429 backoff cases; negative-controlled (identity `probe_target` fails it). All 14 `scripts/job-tracker/test_*.py` pass; `node scripts/run-tests.mjs` 2137/2137. FOSS (`foss`) marked closed in the tracker 2026-09-30 after a live guest-API probe returned CLOSED; the owner rejection note is kept under the closed marker.

## Row 111 — JOBSRC-JOBBANK-PARAM-001 — CLOSED 2026-09-30 (desktop session, evidence: live key= filtering + test)

_verified: 2026-09-29_

_Found by the `antcv-position-discovery` rerun 2026-09-29 (JOB-DISCOVERY-001, worktree-isolated). Not fixed here: the routine is data/docs-only._

**Evidence.** `job_sources.py search --source all` over 10 queries returned jobbank 20 ads each, but the jobbank URL sets were identical across all 10 (1 distinct set): Ørsted, CERN, Region Syddanmark nurses for "technical product manager". `curl https://www.jobbank.dk/job/?soegeord=produktchef` shows pagination to page 561 = whole catalogue. The page's own `mainSearchForm` field is `key`: `/job/?key=produktchef` returns 4 matching ads (Eurofins Produktchef, Tryg, Moment, JP/Politiken). `keywords=` is also ignored.

**Workaround used this run.** jobbank searched through the fetcher's own `parse_jobbank_html` with `key=` (12 queries, 190 cards, 127 unique).

**Fix owed (follow-through, ~2 lines).** `scripts/job-tracker/job_sources.py` line 44: `JOBBANK_SEARCH = "https://www.jobbank.dk/job/?key={q}"`. Add a network-gated test asserting two different queries yield different URL sets, so a future param change fails loud instead of reading as "20 rows". `key=` OR-matches multi-word input; prefer single-word or quoted Danish titles.

**OPEN-queue row (verbatim):**

```
| 111 | `JOBSRC-JOBBANK-PARAM-001` | 2026-09-29 | (found by the position-discovery run 2026-09-29) — jobbank.dk moved its search param from `soegeord=` to `key=`: `job_sources.py` JOBBANK_SEARCH (`/job/?soegeord=<q>`) now returns the unfiltered 561-page catalogue, the SAME 20 ads for every query (10 queries -> 1 distinct result set), so the jobbank leg reads as "20 rows" while being blind. Silent regression of JOBSRC-FETCH-001's fetcher. Fix: `JOBBANK_SEARCH = "https://www.jobbank.dk/job/?key={q}"` + a test that two different queries return different sets. Note `key=` OR-matches multi-word queries (noise on "technical product manager"); single-word terms are clean. |
```

---

**CLOSED 2026-09-30.** `JOBBANK_SEARCH` now sends `key=`. Live diagnostic: `soegeord=` gave 1 distinct 20-ad set across produktchef/fysiker/optik; `key=` gave 3 distinct filtered sets (4/5/2 ads). `test_job_sources.py` 16/16 with a new URL check, negative-controlled (reverting to `soegeord=` fails it). SCHEDULED_ROUTINES.md source table updated.

## Row 109 — DEPLOY-YML-CF-AUTH-BROKEN-001 — CLOSED 2026-09-29 (desktop nightly, evidence: green deploy runs)

The Cloudflare repo secrets have been rotated: `deploy.yml` deploys again. Evidence on 2026-09-29:

- `gh run list --workflow=deploy.yml` shows **four green runs today** — `workflow_dispatch`
  `36625185693` (20:16Z), `36628782575` (20:47Z), `36628929136` (20:48Z) and `push` run
  `36630429311` (21:01Z). Under the row's own 2026-09-25 re-verify these could only have been
  `pull_request` events (lint + unit-tests, never deploy); these are not.
- `36628929136` **actually deployed a worker**: its `deploy-worker` job ran wrangler to
  completion — `Total Upload: 1132.36 KiB`, bindings intact (`env.ANALYTICS` KV
  `1cfec90c37c043c9a03d7db32df178ba`, `ALLOWED_ORIGINS`, `SETUP_URL`),
  `Uploaded docx-worker`, `Current Version ID: 08b107f5-2e18-4507-a7d1-4563007a824e`. The
  failure mode this row tracked — `Failed to automatically retrieve account IDs for the logged
  in user` — does not occur.
- `36630429311` (push) deployed Pages green in the same window.
- The one red run today, `36628097053`, failed on a DOCX render diag
  (`diag-header-navy-invisible.mjs`, "1pt para font (sz=2)" / "line=20 exact"), not on
  credentials; it passes locally at HEAD and the next push run was green, so the parallel
  EXEC-LINEAR session fixed it. Recording it here so the red run is not later mistaken for a
  relapse of this row.

**Found in passing, NOT open work.** The documented FALLBACK for this row — a local
`npx wrangler deploy` from the desktop — is itself dead: `wrangler whoami` fails
`Failed to fetch auth token: 400 Bad Request` because the OAuth token in
`~/.wrangler/config/default.toml` expired `2026-08-27T07:20:16Z`, and no `CLOUDFLARE_API_TOKEN`
/ `CLOUDFLARE_ACCOUNT_ID` is set in the desktop environment. It is not filed as a row because
the primary path works and one owner `wrangler login` restores it; but if `deploy.yml` regresses
again there is currently **no** second path, and row 39's live `MODEL_ROLES` check and row 89's
D1 INSERTs are blocked on that same missing credential today.

_Original row text is preserved verbatim below._

### Original row 109 text

_verified: 2026-09-25_

_CI nightly 2026-09-25 (E1 sweep, HEAD `ab2a43c7`): STILL BROKEN — `gh run list --workflow=deploy.yml` shows every `push`-to-main run failing, last at 2026-09-10 (`push`, failure); the only `success` runs since (09-14/09-21/09-23) are `pull_request` events, which the workflow gates to lint + unit-tests and NEVER deploy (deploy.yml header comment + push/dispatch gate confirm this). No push-triggered deploy run has succeeded since 2026-08-01. Owner secret rotation (`CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID = 17c026b6d08c3e0ba63425cb26a5a7d9`) still owed — credentials are owner-only, an agent cannot rotate them._

**OPEN-queue row (verbatim):**

```
| **109** | **DEPLOY-YML-CF-AUTH-BROKEN-001 (found 2026-09-15 while deploying the rate fixes).** `.github/workflows/deploy.yml` has failed on every push to `main` since 2026-08-01 (last green: run `30697485564`, "Merge pull request #358"). Every run since dies in ~35 s at the same step: wrangler `✘ [ERROR] Failed to automatically retrieve account IDs for the logged in user. You may have incorrect permissions on your API token, or your authentication may have expired.` The workflow reads `secrets.CLOUDFLARE_API_TOKEN` + `secrets.CLOUDFLARE_ACCOUNT_ID` (deploy.yml lines 127/177/186) and no `wrangler.toml` carries an `account_id`, so an expired/under-scoped token or a missing account id both produce exactly this. NOT a production outage: `antcv.pages.dev` served `1.51.4526-slogan-paper-contrast` = repo `TARGET_VERSION` on 09-15 (Pages deploys via its own Git integration, not this job), and the relay was redeployed 08-16 (`auth-38-subtitle-guard-qual-put`, after the last green run) by another path. It IS the reason the 09-06 + 09-10 worker rate fixes sat undeployed for 9 days — every routine that says "deploy via `gh workflow run deploy.yml`" has been silently no-op'ing. Worked around 09-15 with local `wrangler deploy` (row 89). **OWNER:** rotate `CLOUDFLARE_API_TOKEN` (Account→Workers→Edit, Account→Pages→Edit) and set `CLOUDFLARE_ACCOUNT_ID` = `17c026b6d08c3e0ba63425cb26a5a7d9`; then re-run `deploy.yml` with `mode=dry-run` on any worker to confirm green. Credentials are owner-only — an agent cannot do this step. | desktop 2026-09-15, `gh run list --workflow=deploy.yml` + `gh run view 34483645567 --log-failed` | no — OWNER (secret rotation) |
```

---

## Row 78 — JOBTRACKER-OPEN-DESKTOP-REVERIFY-001 — CLOSED 2026-09-14 (CI nightly, Band-E E1 sweep)

Row from the 2026-07-13 job-tracker batch that was already **owner live-verified end-to-end** in its
own text (its head reads `CLOSED 2026-07-13`) but still sat in the ACTIVE queue — it passed
`check-register.mjs` only because the detail body carries OPEN_MARKER words (`Owed`, `re-test`) that
now describe an **optional** owner spot-check, not open work. Verify-first confirmed the shipped code
is intact on HEAD before the move.

- **Row 78 — JOBTRACKER-OPEN-DESKTOP-REVERIFY-001 — CLOSED.** Shipped 1.51.365/392. Live-verified
  end-to-end on the deployed **1.51.392** via the Browser pane on a FRESH device (the exact
  stale-pointer scenario): tracker Open on the brand-fitted NVIDIA row → after reload the panel shows
  the NVIDIA JD (4840 chars, byte-match to D1), `window.__antcvBrandFit=true` + the 🎨 checkbox
  TICKED, the 📋 button OPENS the tracker (pure delegated path — makeButton no longer attaches an
  element listener), and D1 `active_application_device` gained a row for the pane device → 724.
  The device-stamped active pointer (`active_application_device`) lands via the per-device sync model
  (PARALLEL-GEN-POINTER-002); confirmed still in place on HEAD (`antcv:jdRemoved` tombstone + pointer
  guards mirrored in both bundles). Remaining "re-test on the owner's desktop device" is explicitly
  **now optional** per the row's own CLOSED block — no open leg. (Same close class as rows 46/48
  below: shipped + owner-live-verified, only an optional owner spot-check outstanding.)

## Rows 46 + 48 — mobile 07-05 batch — CLOSED 2026-09-11 (CI nightly, Band-E E1 sweep)

Two rows from the 2026-07-05 mobile live-session batch were already SHIPPED + LIVE-VERIFIED in
their own text but still sat in the ACTIVE queue (they passed `check-register.mjs` only because
the `CLOSED` marker sits past the first-400-char head window). Verify-first confirmed the code is
intact on HEAD, then both were moved here.

- **Row 46 — MOBILE-PANEL-ZOOM-001 — CLOSED.** Shipped 1.51.140; the upload-screen `.fade`
  container is a scroll box (`height:"100dvh", overflowY:"auto"`, inner wrapper `margin:"auto 0"`)
  in `pwa/app.src.js` + the minified `app.js` mirror — CONFIRMED present on HEAD. Diag
  `pwa/test/diag-mobile-panel-zoom.mjs` present. LIVE-VERIFIED 2026-07-05 on the owner's real
  Galaxy S24 Ultra (`scripts/phone-qa.mjs`, viewport 411×750, Speed/Cap $/Brand-fit all visible,
  no scroll). No open leg. (Later extended by row 50 / UPLOAD-SCREEN-TOP-CLIP-001, still ACTIVE.)
- **Row 48 — TOPBAR-UNDO-UNIFY-001 — CLOSED.** Shipped 1.51.181; `antcv-mobile-export-fab.js`
  DELETED (confirmed absent + 0 refs in `index.html`); `.antcv-top-undo` unified with the
  resize-undo stack (`data-antcv-undo-unify-wired` marker present in
  `pwa/antcv-sidebar-visibility-ux.js`). Found + fixed two real pre-existing bugs en route
  (`driveRoller` plain `Event`→`InputEvent`; global flag→per-node marker). LIVE-VERIFIED
  2026-07-05 on the real S24 Ultra via a real click (resize 0.25→0.28→undo→0.25). No open leg.

## REGISTER-HYGIENE-FIXTURE-DRIFT-001 — CLOSED 2026-09-08 (CI nightly, same run)

`main` was RED (`register-hygiene.test.mjs:83` failing, `fixture drift: row 25 verified cell not
found`). The negative control hardcoded row 25's verified date `2026-07-02` in its sabotage regex;
the 2026-09-07 E1 sweep re-dated row 25 to `2026-09-07`, so the `replace()` missed and the case's
own guard tripped. Fixed by matching the date agnostically (captured ID prefix + `\d{4}-\d{2}-\d{2}`),
matching the sibling sabotage cases. Suite restored to **1714/1714**. Test-only change, no cache-bust.
Full detail in `ACTIVE_BUGS.md` top block + `REGISTER_RUNLOG.md` 2026-09-08 CI entry.

## REGISTER-HYGIENE-001 — the split itself (2026-08-26, owner-approved)

One 524 KB file became four. 155 source rows in, 155 placed, 0 dropped, 0 duplicated (round-trip
asserted by the builder). 94 ACTIVE / 16 archived. Five colliding row numbers renumbered (see the
redirect map in `OPEN_REGISTER.md`). Enforced by `scripts/check-register.mjs` +
`pwa/test/unit/register-hygiene.test.mjs` (12 tests, every rule negative-controlled).
Full detail in the `ACTIVE_BUGS.md` top block and `REGISTER_RUNLOG.md`.

## Rows archived from the OPEN queue (2026-08-26)

Archived only when the row announced its own closure up front AND carried no open-work marker
anywhere in its text (no REMAINING / still owed / partial / owner-gated / pending / BLOCKED /
not started / follow-up). Anything ambiguous stayed ACTIVE.

| # | Item | Source / detail | verified |
|---|------|-----------------|----------|
| 4 | ~~rich_block RULE editor decoupling~~ CLOSED (stale-open; verify-first 2026-07-03): the EDITOR half shipped 1.51.16 + wk 1.14.108 (commit 7810b90 "rule editable independently of the headline" — the "— Rule" button in antcv-rich-block-editor.js toggles a standalone `headlineRule` while headlineOff, plus the "│ Cue" control); export parity was 1.51.64 (WHY-RULE-EXPORT-PARITY-001); app.js preview render reads headlineRule. Nothing remains | 2026-06-28 queued → shipped 1.51.16/64 | 2026-07-03 |
| 5 | ~~Candidate-header click + rules~~ CLOSED (batches 17-18, 1.51.83-85 + wk 1.14.125): HEADER-ROW-CLICK-001 (button stopPropagation + row-click interactive-child early-out — the double-toggle collapse is dead) + HEADER-ROW-DBLCLICK-001 (dblclick anywhere on the row opens the detailed editor) + SECTION-ROW-DBLCLICK-001 (1.51.84 — the SAME ends-open dblclick on the shared section-row component used by the SIDEBAR, MAIN and BODY panels) + HEADER-ITEM-RULE-001 COMPLETE (engine 1.51.83/wk 1.14.125; UI + parity 1.51.85: antcv-header-rule-control.js = per-field 'Rule line below' controls INSIDE each header field's DETAILED EDITOR in the side panel (owner corrected the placement, 1.51.86: on/off + 0.5-2pt + colour + auto-theme, injected into the ← Back panels next to the CJLR control) — AND the __antcvHdrRuleDiv/Html/Style render helpers consumed by the live preview + HTML export via guarded splices with exact-legacy fallbacks; preview/HTML/DOCX/PDF read ONE store; absent store = copenhagen-modern default = the previous look; 3 unit tests). Owner eyeball: open a header field editor → the Rule-line row is at its bottom; a Name-rule toggle round-trips preview+export | ACTIVE_BUGS batches 17-18 | 2026-07-03 |
| 7 | ~~CL slogan/signature F3~~ CLOSED (1.51.82, CL-FORMAT-PANEL-001): new antcv-cl-format-panel.js builds a distinct "COVER LETTER FORMAT" panel in Settings→Layout and re-parents the signature + slogan/sign-off controls into it (controls keep their markers/stores/self-heal — re-parenting is isConnected-safe; slogan follows the signature naturally). diag-cl-format-panel.mjs 9/9 (mount-once, wrap both, re-render dedup, kill switch). Owner eyeball on the live panel | memory cl-slogan-signature → batch 17 | 2026-07-03 |
| 9 | ~~Cluster demand model: worker pipeline + nightly recruitment-site refresh~~ **CLOSED 2026-07-13 (in production)** — full pipeline built + live: JD-extraction + recompute + fit (source='jd'), the source='research' WRITER (POST /api/cluster-demand-research + `insertResearchQualifications` union, access-relay deployed) + `scripts/cluster-demand-research-push.mjs`, the weekly refresh routine (`antcv-demand-seed-weekly`, LIVE Fri trigger), and both fuse unions (writer floor-retain + client SEED∪D1). D1 populated + verified 2026-07-13 (181 rows). See the TO-DO-summary row 9 above + google-cse-setup §8 + SESSION_LOG_2026-07-13. **Run 2026-07-24** (first under the STANDING RULE 0 preflight/heartbeat gate, after the 07-17 fire silently no-op'd): all 9 clusters refreshed (11-day-stale catch-up, larger-than-usual shift set), client SEED → `1.51.3722-demand-seed-refresh`, D1 push `total_inserted:198`, pwa suite 1464/1464 green. See SESSION_LOG_2026-07-24. **Run 2026-08-01** (on-cadence, 8 days since 07-24, no missed-fire gap): 9 parallel background-agent WebSearch passes vs the shipped baseline, mostly evidence-backed reorders — no items silently dropped. Notable: "evaluating/reviewing AI-generated output" promoted as a skill distinct from AI-tool fluency (engineering_software r16→r4; consulting NEW item r17); Excel re-promoted in finance (r5→r1) and data_analytics (r9→r2) on fresh posting-frequency evidence; consulting ESG/CSRD demoted (EU Omnibus cut mandatory CSRD scope ~85%). Client SEED → `1.51.4086-demand-seed-refresh`, D1 push `total_inserted:207` (9/9 clusters recomputed), pwa suite 1570 (1563 pass/7 skip/0 fail), cache-bust gate OK. Draft PR: https://github.com/gabrielk83/AntCV/pull/358 (D1 write already live per the routine's design; PR is the code/doc trail). See docs/analysis/cluster_top20_research_2026-08-01.json. **Run 2026-08-14** (13-day missed-fire catch-up — the scheduled 08-08 Fri 22:00 fire produced no run, similar gap class to 07-24): 9 parallel background-agent WebSearch passes vs the shipped baseline; 6/9 clusters changed (mostly reorders/wording, one add+drop pair), 4 confirmed unchanged after fresh-evidence recheck. Notable: consulting's AI-augmented-delivery item moved #2→#1 (56% wage-premium + ~7x posting-mention growth evidence); photonics_eng's silicon-photonics-test item broadened to cover co-packaged optics for AI-datacenter interconnects (new hyperscaler-driven hiring niche); executive swapped "Market & competitive strategy" for "Customer & client centricity / experience ownership" (82% C-suite JD prevalence) plus a reorder toward commercial/operational items; engineering_software/research_phd/photonics_eng got minor tool-list wording updates (RAG, MATLAB, git). Client SEED → `1.51.4126-demand-seed-refresh`, D1 push `total_inserted:214` (9/9 clusters recomputed, verified live), pwa suite 1570 (1563 pass/7 skip/0 fail), cache-bust gate OK. PR (merged): https://github.com/gabrielk83/AntCV/pull/359. See docs/analysis/cluster_top20_research_2026-08-14.json. **Run 2026-08-18** (ad-hoc dispatch, only 4 days after 08-14 — NOT the Fri cron; short interval stated in the artefact, so no market movement is claimed and every change is a gap-fill from a source earlier runs had not reached): 9 cluster research passes run inline via WebSearch/WebFetch (13 searches + 1 direct fetch), 6/9 changed, 3 re-confirmed unchanged (research_phd, data_analytics, executive) with no forced churn. Theme — **hard posting-share data beats AI-hype in rank order**: IT-Branchen’s quantitative Jobindex analysis (security 18.8% of Danish IT postings > cloud 14.5% > AI/ML 12.3% — the FIRST Danish site-scoped posting data available to this model since the CSE proxy died) moved engineering_software secure-coding 7→5 / cloud 5→6 / CI-CD 6→7; two HR datasets (data analysis 36% vs AI 31% of new-skill postings; AI named in only ~9% of HR postings vs ~45% in data roles) moved people_soft people-analytics 6→3 / AI-literacy 3→4. No AI item was demoted below top-5 in any cluster. Second theme — the EU regulatory calendar moved consulting: the AI Act high-risk deadline (2026-08-02) added “AI governance, risk & EU AI Act conformity advisory” at r16, and Omnibus I (ESRS scope cut to >1000 employees / >€450M turnover, ~85% fewer companies) dropped the ESG advisory item out of the top 20. Wording broadenings: pm_process r3 names emotional intelligence (Ceipal 2026), photonics_eng r15 names photonic packaging & assembly, finance r17 adds MBA (FP&A MBA requirement +13pp to 39%). Client SEED → `1.51.4306-demand-seed-refresh`, D1 push `total_inserted:218` (9/9 clusters recomputed), pwa suite 1574 (1567 pass/7 skip/0 fail), cache-bust gate OK. PR (merged `1cbd082`): https://github.com/gabrielk83/AntCV/pull/360. See docs/analysis/cluster_top20_research_2026-08-18.json. | memory cluster-demand-model | CLOSED 2026-07-13 |
| 10 | ~~Ordering spec: JD-cluster top-20 skills weighting~~ CLOSED (1.51.78, ORDERING-JD-CLUSTER-001): the gen prompt now injects the classified cluster's top-20 demanded qualifications (antcv-cluster-demand classifyJD + seed) as a SELECTION/ORDERING weighting rule (__clusterRule src / __cr app.js in the tense/lang/brandFit chain); silent no-op when unsolicited/unclassified; byte-parity locked. Worker pipeline + nightly refresh remain row 9 | ACTIVE_BUGS batch 17 | 2026-07-03 |
| 13 | ~~PAN-IDRAET-BULLET-NEARDUP-001~~ CLOSED (1.51.78): preview half shipped as antcv-neardup-preview-hide.js — INDEX-SAFE by construction (display:none + marker, stored arrays and roles.N.bullets.M paths untouched, fully reversible) using THE EXPORT'S OWN predicate via window.AntcvCollapseRoleBullets (exposed by docx-client — zero drift); 5 unit tests incl. cleaner-line-wins + KEEP_MIN parity. Export half was 1.51.70 | ACTIVE_BUGS batch 17 | 2026-07-03 |
| 15 | ~~GEN-UNSOL-STALE-JD-001 Patch D~~ CLOSED (1.51.77): antcv-unsol-company-scrub.js — meta.company empty/Unsolicited + prior antcv:activeAppCompany → word-boundary scrub of cv+cl prose to a neutral phrase; EMPLOYER names protected (workHistory + experience roles); write-on-change only; kill-switch; 6 unit tests | ACTIVE_BUGS 1.51.54 block → batch 17 | 2026-07-03 |
| 104 | RELAY-TUNE-NAN-FALLBACK-001 (found + FIXED by weekly cost-quality tune 2026-07-22): `scoreRows` in `scripts/relay-cost-quality-tune.mjs` guarded the quality composite on `Number(r.health_score) != null`. Since `Number(undefined) === NaN` and `NaN != null` is `true`, the intended fallback to `success_rate` NEVER fired when a snapshot lacked `health_score` — poisoning `quality` (and `costQuality`) with NaN. This is exactly the offline snapshot the routine builds from D1 `llm_calls` (no `health_score` column) whenever the relay admin token is unavailable (the 2026-07-22 and 2026-07-15 runs). Fix: guard on the raw field (`r.health_score != null ? Number(...) : Number(r.success_rate) || 0`) + a covering test ("missing health_score falls back to success_rate"). Pure scoring-script change, no deploy, no version consumed; suite 14→15 green. | `scripts/relay-cost-quality-tune.mjs:92` + `scripts/tests/relay-cost-quality-tune.test.mjs`; COST_QUALITY_WEEKLY_2026-07-22.md | DONE 2026-07-22 (docs/script only) |
| **79** | ~~JOBTRACKER-SAVE-409-SIGNALS-001~~ **CLOSED 1.51.392 (commit 1f28ab7, SAVE-409-MERGE-001)** — `persist()` now rebases ONCE onto the server doc on a 409 (server-added rows/keys survive — discovery rows, app-written rationale/scores, pin/park/discovered ledgers; this session’s per-row edits win) and re-PUTs with the server rev; the hard-conflict "re-apply your edit" path remains as fallback. Note "Saved ✓ (merged a concurrent update)" shows when the rebase fired. Original hazard: — the tracker doc PUT uses rev-based optimistic concurrency, and the app now auto-PUTs analysis rationale onto the row after Open (1.51.361) → the island's rev goes stale and its NEXT save 409s. On conflict `persist()` REPLACES local state with serverDoc, so signals typed-but-not-saved before pressing Open can be silently dropped (the owner's NVIDIA/Tech-Mahindra rows had NO signals/sigfiles keys in D1 — consistent with this path). Fix: 409 → auto-merge-retry (re-apply the local field deltas onto serverDoc) or force a save before prepareAndOpen proceeds. | this session (2026-07-12, code-read + D1 evidence) | no |
| **80** | ~~BRAND-FIT-READBUTTON-PALETTE-001~~ **CLOSED 1.51.392 (commit 1f28ab7)** — the Read-from-Cloud restore (occ-2) now APPLIES `meta.styleConfig` via the same setter as cold-restore (`Ja`/`wa` binding verified in-scope before patching; app.js surgical ×1 mirrored in app.src.js). Original scope: — the Read-from-Cloud path (occ-2) now ARMS the brand-fit flag/checkbox (1.51.365 `__bf2`) but still does not APPLY `meta.styleConfig` (only cold-restore occ-1 calls `wa(styleConfig)` per BRAND-FIT-OPEN-001). Tracker Open always reloads → occ-1 covers it, so this only shows when a user presses "Read from Cloud" manually on a brand-fitted app. Fix = mirror the occ-1 styleConfig apply at occ-2. | this session (2026-07-12) | no |
| **84** | ~~MATRIX-CONFLICTS-OWNER-CALL-001~~ **CLOSED 1.51.397 (owner rulings 2026-07-13)** — (a) CORE-COMP-ROWSPEC-001: owner clarified TABLE ROWS vs cell LINES are different dimensions — the spec is 3-4 TABLE rows with every cell rendering in <=2 column-width lines; matrix caps.core_comp_data_rows 2→4 + _min 3, prompt block rewritten, 290 guard floor back to 3, corecomp test restored (2 rows retries). (b) EU-CITIZEN-CANON-SWEEP-001: "matrix is correct" — canonical is "EU citizen"; swept 10 app.src/app.js sites + 4 sidecars (outputs/placeholders/prompt examples lowercased; dict keys gained a lowercase sibling and 292's reverse map an alias so LEGACY stored "EU Citizen" stays recognized). (c) ROLE-BULLETS-GEN-CAP-001: role_bullets_max is a GENERATION cap — wired into the gold prompt block ("at most 3 bullets per role"). | owner rulings on the containment audit | 2026-07-13 |
| **85** | ~~DENSITY-WIP-RESCUE-001~~ **CLOSED 2026-07-13 (density session, same day)** — PR #343 was CONFLICTING because its first commit duplicated 07df2e5 already on main; the ONE unique commit 084aa06 (the rescued density-script fixes) cherry-picked onto main CLEAN as **a7cbdfe**, suite 1257/1257, PR #343 closed with explanation, branch `wip/1.51.396-matrix-containment` deleted. The rescued content: PUB-CANONICAL-ORDER-001, DASH-MATCH-001 + hyphenation-tolerant cell fallback, bidirectional header-ink audit probe, refined narrow-cell label lever (hard 34 / prefix strip / min-12). | this session (2026-07-13, nothing-lost sweep) → density session | 2026-07-13 |
| **87** | ~~SETTINGS-PERSONAL-DEDUP-001~~ **CLOSED 1.51.438-personal-dedup (2026-07-13, shift worktree; PR #344 MERGED 2026-07-13, live via auto-deploy)** — the 5 contact fields (Location, Citizenship, Email, Phone, LinkedIn) were editable BOTH in Settings → STANDARD → Personal AND in the "Review & Edit my data" dialog (same personalInfo keys, two surfaces). A prior sandboxed session investigated only (two screenshots, traced both render sites, pulled the SETTINGS-PERSONAL-FREEZE-001 precedent; no live browser, so no app.js edit under hotfix discipline). This session removed the Settings copies — static render-tree deletion in app.js (count-1 anchored, 611 chars) mirrored into app.src.js; Full Name + Headline kept (owner call). `antcv-quick-contact-collapse.js` patched so the owner's 2026-06-17 identity lift survives zero contact rows (Full Name placeholder fallback; collapse group skipped when empty); hook-283's localStorage restore path untouched. Verified: suite 1257/1257, freeze diag FROZEN:false 0/8 misses, churn stable, NEW `pwa/test/diag-settings-personal-dedup.mjs` 7/7 GREEN. Owner visual pass welcome (one glance at the slimmer Personal tab). Detail: ACTIVE_BUGS 2026-07-13. | this session (2026-07-13, owner ask) | 2026-07-13 |
| **88** | ~~PHOTO-REMOVE-LAST-RESET-001~~ **CLOSED 1.51.458-remove-last-reset (2026-07-13, owner report)** — the 1.51.418 carousel's ✕ on the LAST library photo left the previously ACTIVE photo in place ("use ↺ Reset" by design); owner: removing both X-ed photos must return the block to the default ant. `removeCurrent()` now drives the app's native (hidden) Reset when zero entries remain — same mechanism as "↺ Reset", idempotent with the PHOTO-RESET-CLEAR-001 capture listener. Non-last ✕ unchanged (neighbour activated). NEW `diag-photo-remove-last-reset.mjs` 9/9 GREEN on a synthetic panel (live account never touched); suite 1257/1257. Owner glance on live welcome. | this session (2026-07-13, owner report) | 2026-07-13 |
| **90** | ~~PHOTO-CAROUSEL-SHAPE-001~~ **CLOSED 1.51.499-owner-followups (2026-07-13, owner report; PR #347 MERGED, live via auto-deploy)** — the 1.51.418 carousel overlay `<img>` hardcoded a circle, so Square/Rounded/Pentagon photos previewed round. `antcv-photo-library.js` now reads `personalInfo.stylePrefs.photoShape` (`readPhotoShape`) and mirrors it onto the pic (`applyShapeTo`: square→0, rounded→12px, pentagon→clip-path, else 50%), keyed into the overlay signature + `antcv:photo-shape-changed` listener. Style-only writes. NEW `diag-photo-carousel-shape.mjs` 8/8. RE-LAND: first orphaned on the already-merged PR #345 branch (1.51.498), never reached main; re-landed off current main. Suite 1257/1257. | this session (2026-07-13, owner report) | 2026-07-13 |
| **91** | ~~SPEC-SLOGAN-LANG-001~~ **CLOSED 1.51.499-owner-followups (2026-07-13, owner report; PR #347 MERGED, live via auto-deploy)** — the CL slogan input PLACEHOLDER (`subtitleFallback` in `antcv-cl-slogan-control.js` + `-element.js`) read the stale `kernelShowcase` (raw generation-language, never re-langed) FIRST, so a Danish specialization triad showed on an EN/ES/ZH app. Now reads `personalInfo.specialization` FIRST (current-ribbon, kept live by the babel-fish translate pass); `kernelShowcase` last resort; + a non-Latin script guard blanks a Latin candidate on a zh/ar/he/ru ribbon → generic hint. NEW `diag-slogan-placeholder-language.mjs` 6/6 GREEN. Suite 1257/1257. | this session (2026-07-13, owner report) | 2026-07-13 |

### TO-DO SUMMARY twins of the rows above (verbatim)

| # | One-line remaining scope | TO DO |
|---|---|---|
| 9 | Cluster demand model — worker pipeline + nightly recruitment-site refresh | **CLOSED 2026-07-13 (in production)** — verified: 2026-08-23 (E1 sweep, CI nightly) writer pipeline RE-CONFIRMED on current source: `recomputeClusterTop20` at `access-relay/src/index.js:2496`, invoked on JD extraction at :2574 and :2900, rank-scaled (NOT flat) weight comment at :2592 (`RESEARCH_WEIGHT*(21-rank)/20`); still CLOSED/in-production; prior: verified: 2026-07-07 (E1 sweep) worker WRITE pipeline now EXISTS (recomputeClusterTop20, access-relay:2113, invoked :2191 on JD extraction, source='jd'; CLUSTER-DEMAND-GLOBAL-001 shipped 2026-07-05 — supersedes the old "no worker writes table" note). **Weekly demand-seed CLIENT refresh now on a LIVE trigger (scheduled task antcv-demand-seed-weekly, Fri 22:00).** Run 2026-07-13 (1.51.478-demand-seed-refresh): re-researched all 9 clusters (WebSearch fallback — CSE still 403/no token), applied 5 bounded evidence-backed shifts (pm_process +AI/EU-AI-Act item; executive/software/HR/data AI+cybersecurity rank bumps), 4 clusters confirmed unchanged; docs/analysis/cluster_top20_research_2026-07-13.json. **D1 research WRITER now BUILT 2026-07-13** (was the last-open leg): POST /api/cluster-demand-research (access-relay, token CLUSTER_RESEARCH_TOKEN) + insertResearchQualifications (rank-scaled weight `RESEARCH_WEIGHT*(21-rank)/20` so order is deterministic AND ≤0.4 < real-JD 1.0) + scripts/cluster-demand-research-push.mjs (the routine's write step, replacing the 2026-07-10 manual D1 write). Tests: cluster-demand-research-writer.test.mjs (12) + cluster-demand-research-push.test.mjs (6); full access-relay suite 79/79. **DEPLOYED 2026-07-13** — access-relay deployed (deploy.yml), CLUSTER_RESEARCH_TOKEN secret set by owner; live-verified /health 200 + POST /api/cluster-demand-research 401-gated (route live, fail-closed). **FUSE shipped 2026-07-13 (1.51.558-cluster-fuse, owner "fuse the deterministic and research list so nothing is lost")**: (a) WRITER union — insertResearchQualifications now RETAINS a qual dropped from the new top-20 at a floor weight (RESEARCH_WEIGHT/40, below rank-20) instead of a destructive replace, so nothing leaves application_qualification and a dropped qual can resurface; (b) CLIENT union — app.js/app.src.js __clusterRule now UNIONs the live D1 top-20 with the static deterministic SEED (dedup by normalized text, live leads, SEED-only appended, slice widened 20→24) instead of live-OR-seed. Tests: writer 14/14, cluster-rule-live-preference 8/8 (incl. executable union lock), pwa suite 1260/1260. **COMPLETE + IN PRODUCTION 2026-07-13**: CLUSTER_RESEARCH_TOKEN set (relay secret + Windows User env var); access-relay redeployed with the UNION writer; FIRST PUSH RUN — `total_inserted:181` (pm_process 21 = 20 fresh + 1 retained), verified in D1: rank-scaled weights step 0.400→0.020, "Obsolescence management" retained at floor 0.010 (nothing lost), rollup rank-5 = the new "AI/GenAI + EU AI Act" item (deterministic order). Client union live-verified on antcv.pages.dev/app.js?v=1.51.579-cluster-fuse. Future Fri runs write D1 automatically (SKILL.md step 4b — URL hardcoded, token from env). No wrangler cron needed. See docs/deployment/google-cse-setup.md §8 + SESSION_LOG_2026-07-13. **ROW CLOSED.**  **REFRESH 2026-08-26 (weekly run, `1.51.4386-demand-seed-refresh`, PR #363 / `3179f67`):** all 9 clusters re-researched, 7 changed / 2 re-confirmed; 3 promotions (photonics packaging 15→9, consulting change-management 15→11, finance business-partnering 8→4), 1 add+drop (engineering_software gains an enterprise-platform item, drops perf profiling), 5 wording broadenings. Seed verified row-for-row equal to the artefact (180/180); suite 1621/1614/0/7; D1 push `{"ok":true,"clusters_updated":9,"total_inserted":226}`. Row STAYS CLOSED (this is data refresh of a closed feature, not a feature increment). One NEW row filed against the routine's search leg — see row 102 (DEMAND-SEED-SEARCH-TOKEN-MISSING-001). |

## CLOSED (evidence; most recent first)

- **2026-08-21 — LLM-COST-EFFECTIVE-FROM-001: the D1 price lookup now honours `effective_from` (access-relay, DEPLOYED `d447d450-5c3b-4d50-a5b8-cbed2eff4068`, commit `60d8b07`).** `telemetry.js` prices every `llm_call` from `llm_provider_costs` before the row is written, but the lookup was `WHERE provider = ? AND model = ? ORDER BY effective_from DESC LIMIT 1` with **no cutoff** — the newest row won unconditionally, so `effective_from` meant insert order rather than start date, and a future-dated row would price today traffic from the moment it was inserted. That defeats the column purpose: staging an announced price change ahead of its start date. Found while live-verifying the 08-20 gemini/mistral correction against production D1, where the 2024-05-01 `gemini-2.5-flash` row at {0.075, 0.30} proved to be the actual source of every logged gemini cost (the PWA meter then carried {0.15, 0.6} and never reached the log). Nothing was mispriced — the 08-20 correction was back-dated to 08-20 — and the guarded query was **verified against production D1** to return the same four in-traffic rates as the unguarded one: `gemini-2.5-flash [0.3, 2.5]`, `mistral-large-latest [0.5, 1.5]`, `claude-sonnet-5 [3, 15]`, `gpt-5.4-mini [0.75, 4.5]`. NULL `effective_from` stays always-in-effect; when every row is future-dated the relay falls through to its own `model-rates` table, never to the client self-reported cost. `pwa/test/llm-cost-effective-from.test.mjs`, 5 tests, negative control 3/5 fail without the guard. Suite 1946/1946 at ship.

- **2026-07-22 — LANG-GUARD-KEY-001: generation no longer "starts in Chinese" (PWA `1.51.2200`, eb36a8e, live-diagnosed).** The three loss-guards (CL prose / outcomes / core competencies) cache the last real generated content keyed by `company|role` and re-inject it during a later generation’s skeleton window. They were LANGUAGE-BLIND, so a Chinese cache poisoned a fresh English generation ("starts in Chinese, switches to English") — the generation-time leg of the same family as APP-SWITCH-CONTENT-LANG-DETECT-001 (`1.51.2012`, selector-side). Fix = append the current output language to each guard’s cache key (`company|role|lang`) so a generation only restores from a same-language snapshot; the stale lang-less zh caches no longer match. Test `lang-guard-key.test.mjs` (12) + updated guard behavioural tests; suite 1401/1401; live-verified the new `…|en` key does not match the CJK caches.

- **2026-07-22 — EXPORT-PREVIEW-ZOOM-DECOUPLE-001: export preview no longer follows the editor zoom and stops chopping pages ~half (PWA `1.51.2085`, 745b88d, live-verified).** One root cause: the editor bakes its zoom as an inline `transform: scale()` on `.antcv-preview-paper` (`app.src.js` ~51102) and the export modal clones the paper via `p.outerHTML`, so the clone inherited the zoom AND double-scaled it against the modal’s own fit zoom (a transform’s layout box stays full-size → page-row desync → half-page clip). Fix = `.antcv-preview-paper { transform: none !important }` in the gate srcdoc `<style>` (beats the inline transform); the preview now fits independently via body `zoom: var(--antcv-fit)`. Test `export-preview-zoom-decouple.test.mjs`; suite 1378/1378; live on deployed 2085: computed transform `none` (DECOUPLED) with editor at `scale(0.955)`, single fit `zoom=0.512`.

- **2026-07-22 — HTML-TO-PDF-001: JD-analysis report exports via CloudConvert (PWA `1.51.2072`, docx-worker `1.14.162`, shipped + live-verified).** Owner: "add the analysis to export with CloudConvert." The analysis report printed via offscreen-iframe `window.print()` (ATS-illegible, no ToUnicode CMap); now it renders server-side through the docx-worker’s new `POST /generate-analysis-pdf` (CloudConvert Chrome HTML→PDF, `convertHtmlToPdf`), same gates + BYOK as `/generate-pdf`. PWA `exportPdf()` tries the worker first (gated by `__antcvUseServerPdf`+`isPdfWorkerAvailable`) and keeps the browser-print path as `printViaIframe()` fallback. Test `html-to-pdf.test.mjs`; worker CI 17/17; PWA 1365/1365; live `/health` `1.14.162-analysis-html-pdf`; direct POST = 200 `application/pdf` 30KB; driven e2e on the deployed PWA — POSTed to `/generate-analysis-pdf`, downloaded the PDF, `window.print` 0 calls.

- **2026-07-17..19 — Brand-colour engine + application data-hygiene family (desktop session; 7 PWA versions + 3 relay fixes, all deployed + live-verified).** Worker exonerated (`palette.js`/`mergeStyle` honour `payload.style`); all causes PWA/relay-side. **BRAND-EXPORT-PARITY-001** (`1.51.1544`): `buildStyle` resolved `--header-bg`/`--sidebar-bg` from `document.body` (package token) while an active brand sets those vars inline on the paper-WRAPPER + `:root` has a default, so export reverted to the package band even for a brand-fitted app; an active brand now wins over the token. **BRAND-PREVIEW-PARITY-001** (same): publish `antcv:brandV2` on a FRESH apply, not only restore. **BRAND-PERSIST-PERAPP-001** (same): stamp `meta.brandV2`, both restore gates arm on it → a reloaded saved app repaints. **Relay (deployed):** **HYGIENE-CATEGORY-DOWNGRADE-001** (a JD-less save must not downgrade a real targeted app to unsolicited — the root of the live Ibsen row stored unsolicited, which cleared the JD on reopen), **DEDUP-BY-EMPLOYER-ROLE-001** (dedup by employer+role, not the JD-text hash — killed the duplicate-row spawning), **TARGETED-SENTINEL-001** (`targeted` is a valid non-unsolicited placeholder, auto-upgrades). **Client:** MANUAL-SAVE-CATEGORY-001 (`1.51.1576`), AUTO-COMMIT-FRESHEST-001 (`1.51.1580`, sections were committing to a stale duplicate → "regen doesn't stick"), MERGE-COMPONENT-SWALLOW-001 (`1.51.1557`). Data repair: Ibsen row 796 given the real SBC JD + `program_management`; dup row 809 deleted. Full detail in ACTIVE_BUGS top block + `docs/plan/AntCV_Generation_Upgrade_Plan_2026-07-17.md`.
- **2026-07-19 — AUTO-ANALYSE-ON-JD-LOAD-001 (`1.51.1768`).** Analysis now auto-runs when a JD is loaded (headless runner in `antcv-analysis-panel-jd-block-356.js`), not only after opening the Analysis panel; shares the `AUTORUN_KEY` fingerprint (≤1 LLM run per JD). See FT-AUTO-ANALYSE-ON-JD-LOAD. (Transient error follow-up = OPEN row 93.)
- **2026-07-19 — SALARY-ENVELOPE-CHECK-001 (`1.51.1794`).** The Job-Tracker salary check now runs even when pay is not stated (market ESTIMATE, suffixed `(est)`) and compares stated-OR-estimated against the ~55-75k DKK/month Dream Envelope. See FT-SALARY-ENVELOPE-CHECK. Note: `1.51.1794` was ALSO used by a parallel session's APP-SWITCH-CONTENT-LANG-001 — a version-number collision (both live under distinct suffixes; flagged in ACTIVE_BUGS).

- **2026-07-21 — EXPORT-PDF-PANEL-WORKER-001 end-to-end LIVE-DRIVEN (verification only, no ship).** The 07-19 reconcile registered the fix (`1.51.1556`, bea9cf6) on live-served + suite evidence; the end-user click-through had never been driven. Driven on live `antcv.pages.dev` (`1.51.1943`) against the owner s signed-in account: fixed gate confirmed running (`__antcvPdfPreviewGateInstalled = 1.51.1556-pdf-panel-worker`) and the `app.js` policy exposure confirmed to have survived later app.js re-touches (`__antcvUseServerPdf()` -> `true`). Root cause reproduced (Preview tab: export button present -> Analysis tab: absent, while the preview paper + export FAB remain). **Result: "Save as PDF" with the Analysis panel open called `exportPdfViaWorker(doc=cv)` -> real POST to `docx-worker...workers.dev/generate-pdf`, modal auto-closed on success, `window.print` called 0 times.** Follow-up (only one, minor): the modal s double-`rAF` build stalls in a throttled/backgrounded tab (`island-raf-freeze` class) — consider a `setTimeout` fallback in `antcv-pdf-preview-gate.js`; no evidence of a live user hitting it.

- **2026-07-21 — SAVED-APPLICATION LIFECYCLE CLUSTER + LINKEDIN-CARD-EXTRACT-001 (desktop session, Opus 4.8; full prose in the ACTIVE_BUGS top entries).** Five owner-reported defects on the saved-application / JD-list path, all live-verified: **SWITCH-OPEN-JDONLY-001** (`1.51.1708`, 35b6120) — History Switch refused JD-only apps (cloud row has `cv_sections:null`); `__hasReal` widened to open any record carrying a JD/identity, me() floor supplies the template. **WIPE-NONDESTRUCTIVE-RESTORE-001** (relay 0af16b9, deployed `27def9ec`) — the ROOT of "many apps have null sections": `wipe-generated` NULLs the ACTIVE app at regen START, so an abandoned/mis-routed regen loses the CV forever. New `cv_sections_bak`/`cl_sections_bak` columns (ALTERed live on `ant_memory`); the wipe snapshots before nulling; the EXPLICIT single-app GET restores + self-heals (never the `/api/prefs` active seed, which would re-seed contamination). Verified e2e: simulated wipe on #796 → reopen restored 15 cv + 8 cl, bak cleared. **DEDUP-ROLE-NORMALIZE-001** (`1.51.1800` 1ca51c9 + relay) — duplicate apps (Aimpoint ×3, Demant ×4, 3Shape ×2): `jd_hash` goes stale vs `jd_text` AND the employer+role dedup used an exact `jd_role` match that missed dash/suffix variants. Now matches a NORMALIZED role key within the employer; cleanup merged **11 duplicate rows** (freshest-with-content kept, active app protected, empty-role `主动申请` placeholders excluded) — 0 dup groups remain. **APP-SWITCH-CONTENT-LANG-001** (`1.51.1800`, 1ca51c9) — the selector was set from `jd_language` (the JOB's language) not the CV's content script; now derived from the content, falling back to `jd_language`. Entry-point half of the Chinese-stuck family (content-heal half = BABEL-* `1.51.1818`/`1.51.1838`, parallel session — complementary). **LINKEDIN-CARD-EXTRACT-001** (`1.51.1882`, 492ca1e; cv-proxy `105bfd9c` + demo-proxy `c37d0871`) — the LinkedIn guest fragment has NO `<title>`, so the tracker's manual-add Company/Role pre-fill went blank. Role/company now read from the top-card, preferring the body-confirmed trailing employer over the recruiter org-name (owner-confirmed: "DTU Wind fetched"). Remaining legs filed as rows 92-94.

- **2026-07-13 — Owner rulings on the matrix conflicts (row 84) shipped as 1.51.397-matrix-rowspec.** CORE-COMP-ROWSPEC-001 (3-4 TABLE rows / <=2 rendered lines per cell — two different dimensions; matrix, prompt block, 290 floor, tests all aligned), EU-CITIZEN-CANON-SWEEP-001 (canonical "EU citizen" everywhere new; legacy capital form still matched), ROLE-BULLETS-GEN-CAP-001 (generation cap in the gold prompt block). quality_pass trims to the new cap automatically (reads caps.core_comp_data_rows from the site).

- **2026-07-13 — Desktop refresh + nothing-lost sweep (owner ask "refresh my desktop and make sure nothing is lost").**
  - **Clone:** was parked on the already-merged `fix/cse-search-brave-first-regression` (PR #340) with mixed staged/unstaged work while a parallel session shipped 1.51.396 in the SAME checkout mid-sweep. End state verified: `main` checked out, clean, == origin (07df2e5); every tree change accounted for by diff — either contained in origin (PRs #340/#341 + 07df2e5) or rescued to `origin/wip/1.51.396-matrix-containment` (row 85). No force, no stash, conflict-marker + syntax scans clean before the rescue commit.
  - **Browser:** opened the app in the owner's desktop Chrome — 1.51.396-matrix-containment live, signed in, profile + sections (29 KB) + NVIDIA JD (4840 chars) intact, tracker button present, SW active. Pre-existing tabs need one manual F5 (extension can only drive tabs it opens).

- **2026-07-13 — JD-REMOVE-STICKY-001: removed JD no longer re-seeds on refresh (desktop session, owner repro; commits f231723 + c90b63e = 1.51.395-jd-remove-sticky).** The JD chip's "✕ Remove" cleared only local state (`Dt(null), Ft(null)`); the OPEN-JD-VISIBLE-001 cloud-restore seeding re-added the same `jd_text` every refresh — and that seeding is exactly what the tracker Open flow depends on, so removal and Open had to be DISTINGUISHED (the owner's ask). Device-local tombstone: Remove writes `antcv:jdRemoved` (`<len>:<first-48>` of the removed jd) + blanks `antcv:lastJdText`; cold-restore (occ-1) suppresses JD-file seeding on a tombstone match UNLESS `antcv:lastJdText` equals the jd — only a tracker Open/Reopen stages that right before its reload (`prepareAndOpen`), so that match = deliberate re-stage → tombstone cleared, seeds; the explicit "Read from Cloud" (occ-2) always clears + seeds; a DIFFERENT jd never matches, so uploads/other rows seed normally. Cloud `jd_text` is untouched (the tracker keeps the row's JD; signals seeding and the lastJdText mirror stay correct while suppressed). app.src.js + 4 surgical minified-app.js anchors (parse-gated); `jd-remove-tombstone.test.mjs` executes the predicate from the deployed bundle's own bytes (suppress / re-stage / different-jd / repeat-refresh). Suite 1257/1257. Shipped through a moving origin (PR #339 merge + night-shift docs mid-flight): stash-WIP → rebase → push; pre-push gate caught the version-override `?v` (c90b63e). Owner live re-check = row 83.

- **2026-07-13 — GOLDEN GATING MATRIX: role control + da/es/zh canon (owner: "make sure your work fits in the golden gating matrix role control, and if it does not already cover for it - I want also danish spanish and chenese canon"; 1.51.394-role-canon-lang).**
  - The matrix had NO roles section — the role-identity work (SAME-ID 1.51.353, BASE-ID/GEN-ID 1.51.358, ROLE-COVERS 1.51.362) was enforced in code but not expressed in the control site. **gold-rules.json 1.4.0 adds `roles`**: the identity rule (one visible role per canonical id; suffixed twins + gen schema ids collapse onto the canonical id) + **`canon_titles` — canonical titles for all 13 canonical role ids in en/da/es/zh** (da from the verified native gen, zh from owner pins 变更请求负责人/系统架构师/学生会代表/球队运营经理（协会志愿工作）+ established forms, es new this session).
  - **ROLE-CANON-LANG-001 enforcement** (antcv-sections-normalize-415.js 1.51.394): new `roleCanonTitles` pass runs AFTER dedupeRoles on en/da/es/zh ribbons — deterministic titles from the gold table (runtime gold-rules.json fetch, mirrored fallback), so LLM title drift can never fork a position across languages; he/am/ar keep the translate output; merged titles with more &-segments than the canon are never overwritten. CW-CANON-LANG now reads the same table (da/es localized for the volunteer role; was English-forced).
  - **Suite gate** `pwa/test/unit/gold-role-canon.test.mjs` (4 tests, in the pwa suite): all 13 ids × 4 languages non-empty; the sidecar fallback is an EXACT mirror of the gold JSON; ASCII-hyphen typography + owner pins locked; pipeline wiring (after dedupe) asserted. Suite 1249+4 green.
  - Narrative row added to GOLD_STANDARD_LOCKER.md § 3b. Follow-up: row 82 (audit leg in gold_audit.py once the concurrent WIP lands; owner eyeball of es/zh wordings).
- **2026-07-13 — NIGHT SHIFT hardening + scheduled-routine framing + weekly relay cost-quality tune (desktop, owner ask "fix 1-5 + frame scheduled routines + relay quality-cost reviewed & modified weekly"; full detail `docs/qa/NIGHT_SHIFT.md` + `docs/qa/SCHEDULED_ROUTINES.md`).**
  - **Shift-hardening leftovers #1-#5.** #1 CLAUDE.md § Sync discipline now carries the CLAIM-A-LANE step; #2 `shift.mjs` reads the ledger from `origin/main` (fetch + `git show`), not the local working copy — a dirty tree (can't `pull --rebase`) can no longer cause a stale read / double-claim (all commands rebased on `originLedgerClaims()`); #3 NIGHT SHIFT pointer added to 5 standing prompts (BACKLOG_RECONCILE, NEXT_SESSION_PROMPT, NIGHTLY_PAGES/JD_CAPTURE/PREVIEW_BUTTON_AUDIT); #4 pre-push hook soft-reminds (never blocks) a versioned pwa push with no active claim; #5 documented origin-authoritative reads + intentional never-reuse of ranges.
  - **SCHEDULED_ROUTINES.md (new).** Register of every recurring routine + the STANDING RULE that each syncs + claims before pushing; each routine's own prompt should point here.
  - **RELAY-COST-QUALITY-TUNE-001 (new weekly routine).** Reviews the week's `llm_provider_health` + `llm_quality_signals` per role AND modifies the router head (`MODEL_ROLES` / `roleHeadOrder()`) so cost-per-acceptable-output trends down while quality holds — bounded per-role flips, adequacy floor + keep-fallback guardrails, dated before→after reports with a logged rollback. **Automation SHIPPED:** `scripts/relay-cost-quality-tune.mjs` reads `MODEL_ROLES` + the `/api/llm-health` snapshot and emits the proposed `MODEL_ROLES` diff + per-role rationale (pure core unit-tested 8/8; `--apply` writes both wrangler.toml but never deploys — apply+deploy stay agent/owner-gated since it affects every user's generation).
  - Registered in FEATURES_REGISTRY (FT-SCHEDULED-ROUTINES, FT-RELAY-COST-QUALITY-TUNE) + ACTIVE_BUGS. Docs + coordination tooling only; no cache-bust.

- **2026-07-13 — Register rows 78-80 closed (owner ask "fix 78,79,80"; commit 1f28ab7 = 1.51.392-row-fixes; live-verified on the deployed build).**
  - **Row 79 / SAVE-409-MERGE-001** — tracker-doc save conflicts no longer drop local edits: one automatic rebase onto the server doc (per-row maps overlay incl. signals/sigfiles/pin/park/discovered; server-only rows survive; local-only rows appended; envelope local-wins) then re-PUT with the server rev.
  - **Row 80 / BRAND-FIT-READBUTTON-PALETTE-001** — occ-2 Read-button restore applies meta.styleConfig (occ-1 parity).
  - **Row 78 verification** — full Open flow exercised live on 1.51.392 (fresh Browser-pane device): JD switched to the opened row (NVIDIA 4840 chars), brand-fit flag + checkbox armed, 📋 button opens via the delegated listener, and the relay per-device pointer row was created by the island's device-stamped Open (D1-verified). Suites 1249/1249. Shipped through an ACTIVE same-tree race with the 1.51.393 session — their in-flight ?v tag lines kept verbatim per the same-tree-race rule.

- **2026-07-13 — Photo panel: CJLR leak guard + upload-button fuse + strip layout (desktop session, owner report; commits 2f65c3d/6d0d957/caff74e/0e2dcc4 = 1.51.390/391-photo-fuse, 7d5d3c2 = 1.51.393-photo-strip; feature FT-PHOTO-LIBRARY; memory same-tree-commit-race).**
  - **PW-CJLR-PHOTO-LEAK-002 (1.51.390)** — the profile/work-style CJLR cycler got stuck over the upload menu's Profile Photo card. Root cause: the photo-library strip (1.51.382) pushed the card to >=3 buttons — exactly `panelRows()`' section-row threshold — and the PW-CJLR-PHOTO-LEAK-001 guard `/^profile\s*photo\b/` failed because sibling-div textContent concatenates WITHOUT spaces ("Profile PhotoDefault photo active…" has no word boundary after "photo"). Fix in `antcv-profile-workstyle-cjlr-238.js`: boundary-free guard + belts (reject any ancestor row holding `[data-antcv-photo-library]` or a file input; never anchor on strip buttons; stale-button sweep extended to remove already-leaked cyclers).
  - **PHOTO-BTN-FUSE-001 (1.51.390, owner ask)** — one upload control. "＋ Add photos…" is the single path: multi-select, every image COMPRESSED under the 500KB cloud entry cap (600px downscale + JPEG re-encode, stepping quality/scale until it fits — oversized images are no longer SKIPPED) then saved to the library, first becomes active through the app's own hidden-input pipeline. Native single-file "Change photo" hidden as redundant (app.js untouched); "☆ Save current" removed (adding IS saving); the Add button stays visible at MAX_ENTRIES (oldest entries evict). **PHOTO-RESET-CLEAR-001** — the native Reset (restores the embedded default ant) now ALSO empties the library, via a capture-phase click listener scoped to the photo panel. Retro-registers PHOTO-LIBRARY-001 (1.51.382, never given a registry row) as FT-PHOTO-LIBRARY.
  - **PHOTO-STRIP-RESET-001 (1.51.393, commit 7d5d3c2, owner follow-up)** — the "Library:" label span is removed, and the strip renders its OWN "↺ Reset" in a column directly UNDER "＋ Add photos…" (same `btn()` factory → identical teal-outline style; column flex stretches both to equal width). The strip Reset clicks the app's own native Reset (restores the embedded default ant through the app's normal path) then empties the library; the native Reset joins "Change photo" as hidden-not-removed (`hideNativeButtons`, strip-owned buttons skipped). Always visible — a no-op when the default ant is active and the library is empty. Suite 1249/1249.
  - **SAME-TREE COMMIT RACE (process incident + fix, 1.51.391)** — the concurrent cell-cascade session committed+pushed 633fbd6 90s before this session's commit, sweeping this session's in-flight version plumbing (seed/CACHE/TARGET already at 1.51.390) into its commit; production briefly referenced the new photo `?v` tags BEFORE the sidecar content landed (window clients would pin stale bytes under new tags + same SW CACHE name), and this session's revert of the other session's WIP `?v` line briefly regressed the bullet-targets cache-bust (fixed 6d0d957). Unpinned with a fresh full quartet 1.51.391-photo-fuse (caff74e); the pre-push gate then caught the version-override.js `?v` drift (0e2dcc4). Lesson (memory same-tree-commit-race): never revert another session's plumbing line — bump forward; the gate catches asset-without-?v-bump but NOT tags-shipped-before-content. Suite 1245/1245. Owner visual verify = row 81.

- **2026-07-12 — Job-tracker Signals: attach MATERIALS + three Open-flow fixes (desktop session, owner repro; commits a681e82 + 7348d72; memories signal-materials / active-pointer-device-stamp).**
  - **SIGNAL-MATERIALS-001 (1.51.364, commit a681e82)** — the Signals column was manual-text-only; every row now has a 📎 that attaches a file (PDF/text/image-scan) through the app's own extractor chain (PDF.js → LLM document → vision OCR), stored per row as `doc.sigfiles[uk]=[{name,text,added}]` (extracted TEXT only, 6k cap/file, blank lines collapsed so app.js's ADDITIONAL-SIGNALS regex keeps the whole block) with removable chips. Typed signals + materials compose into ONE block consumed everywhere: Open's `ADDITIONAL SIGNALS (owner-added)` in supporting_context (→ upload-panel additional info + in-app JD analysis), Top-5 (fit %, 📌 card line, ✨ refine + tracker Ask-AI), and the nightly gen-runner (`_signals_for(uk)`, prompt cap 2500→8000). Suite 1222/1222; live-verified (22 rows × 📎 render).
  - **STALE-JD-ON-OPEN / PARALLEL-GEN-POINTER-002 client half (1.51.365, commit 7348d72)** — owner opened Tech Mahindra, panel still showed NVIDIA. Root cause (D1-verified): the relay PREFERS the per-device active pointer; the island's createApplication/setActive sent no `device_id`, so only the legacy global row moved and the desktop's own device row (still 724/NVIDIA) won on reload — a concurrent gen-runner active-guard restore of the global pointer compounded it. Both island calls now stamp `AntcvJdScope.deviceId()`.
  - **BRAND-FIT-OPEN-002 (1.51.365)** — Open applied the sampled palette (meta.styleConfig) but the upload panel's session-only 🎨 Brand-fit CHECKBOX stayed off → next generation ran without the brand-fit rule. Both restore paths (cold + Read-button) detect intent (`meta.styleConfig` or the `

BRAND-FIT:` line in supporting_context), arm `window.__antcvBrandFit`, tick `input[data-antcv-brandfit]`; `defaultChecked` reads the flag for late renders. app.js surgical ×3 (script-file patcher, anchors counted 1 each), mirrored in app.src.js.

- **2026-07-11 — Parallel-generation isolation + parallel-session coordination + live-verify (desktop, owner: "run generations in parallel"; full log `docs/qa/SESSION_2026-07-10_PARALLEL_GEN_AND_LANG.md`). This is the SERVER-side foundation the 1.51.365 island device-stamping (07-12 block above) builds on.**
  - **PARALLEL-GEN-POINTER-002 (relay + client, 1.51.259; corrective bump 1.51.260).** The account active pointer is no longer a single `active_application` row — new D1 `active_application_device` (PK user_hash+device_id) gives each device its OWN pointer. Relay `writeActivePointer`/`readActivePointer` (both tables; per-device with legacy-global fallback); client `AntcvJdScope.devQ()` sends `?device_id=` on the prefs/active GETs. Table created live in prod D1. `scripts/tests/relay-per-device-pointer.test.mjs` 7/7. Evolves row 39a (TAB/DEVICE ISOLATION). RULE: never re-add a raw `INSERT INTO active_application … ON CONFLICT(user_hash)`. Corrective bump undid a stale-base merge that regressed the quintet to 245/246 below the deployed 259.
  - **TAB-DOC-ISOLATION wired (1.51.300, commit 3bb486e).** `antcv-tab-doc-isolation.js` (per-tab sessionStorage doc snapshot, shipped 1.51.253) was DEAD — served but no `<script>` in index.html — until wired now. Caught by the new sidecars-live check on its first run.
  - **WIZARD-NEW-USER (1.51.322, commit 3d6997c).** The onboarding wizard never opened for a signed-in new user (Gate 1 skips when authenticated; Gate 2 could only close). Fixed so Gate 2's fresh-user branch opens it when there is no flag + no REAL personalInfo; content heuristic aligned with WIZARD-AUTOLOAD-001. Live-verified by gate simulation. (Distinct from row 6 Wizard/Settings-UX, still TO DO.)
  - **NIGHT SHIFT coordination (tooling).** `docs/qa/NIGHT_SHIFT.md` + `scripts/shift.mjs` (claim a version RANGE from the true git high-water mark + work in a git worktree). SHIFT PROTOCOL in both MULTIRUN work orders + CLOUD_ROUTINE_PROMPT — the process fix for the cross-session version collisions repeatedly seen (e.g. the 245/246 regress).
  - **LIVE-VERIFY.** Manual in-app-Browser-pane procedure (`docs/qa/LIVE_VERIFY_BROWSER_PANE.md`) + automated `node scripts/browser-qa.mjs --only version-live|sidecars-live` (checks in `scripts/qa-checks.mjs`).
  - **BTN-DEAD-CLONE-001 (1.51.365)** — after Open the 📋 Job Tracker button did nothing: an app re-render serializes + recreates it (inline styles survive as attributes, the element click listener doesn't) and `ensureButton` keeps the dead clone as "already placed". Click handling is now a DELEGATED document-level capture listener on `#antcv-job-tracker-btn`.
  - **"No additional signals" was NOT a pipeline bug** — D1 showed the tracker doc had no `signals`/`sigfiles` keys and none of apps 724/794/800 carried an ADDITIONAL SIGNALS block; the seeding works once signals exist (relay upsert refreshes supporting_context on every Reopen). Residual hazard registered as row 79. Follow-ups: rows 78-80.

- **2026-07-13 — Job-tracker: bi-weekly position DISCOVERY + fit-ranked Top-5 pipeline (this session).**
  - **JOBTRACKER-AUTOFILL-TOP5-001 (1.51.388, commit 82d6eaa; spec docs/qa/JOBTRACKER_AUTOFILL_TOP5_SPEC.md)** — new `src/islands/JobTracker/rank.ts` (pure `computeTier`/`fitScore`/`orderTop5`, unit-tested 9/9) wired into JobTracker.tsx. (1) Top-5 is now DETERMINISTIC fit-ranked (pins first, then highest fitScore; closed + parked excluded), recomputed on every doc change so any add re-evaluates against the current Top-5. (2) Pin / Park / Reject split replaces the single "drop": Pin forces into Top-5 (stays in list); Park removes from Top-5 but keeps the row LIVE (not archived); Reject archives WITH a reason → envelope learning AND writes `doc.discovered[key]` so the discovery task never re-proposes it. (3) AUTO-TIER manual adds via `computeTier` (location gate → domain tokens → cluster blend) + learn-from-prior gen-tier + "Review & tailor" next-step. (4) Async LLM refine on add (rides analyzeJd): tier upgrade + extracts location/salary/deadline/hiring-manager + tailored next-step + envelope-conflict flags + auto brand-colour sample; deterministic baseline is the fallback, never fabricates, never blocks. LIVE-VERIFIED on antcv.pages.dev non-destructively (island boots 1.51.388 no errors; 23 rows + 5 cards each with Pin/Park/Reject; Top-5 fit-ranked — rank #6 surfaced above 4/5; Park refills by fit; doc left clean at rev 54). Deployed bundle == committed == fresh rebuild (identical sha256). Remaining: live add-flow test (row 75). Concurrent-session caution held (4 density files left untouched; only my 7 files committed).
  - **JOB-DISCOVERY-001 (scheduled task `antcv-position-discovery`, cron `0 22 * * 0,2` = Sun+Tue 22:00; helper commit d133762)** — twice-weekly agent run finds NEW openings vs the Dream Envelope, dedups, and adds them as PROPOSED rows (group "Proposed", 🔎, fit-tier band) for owner review. `scripts/job-tracker/discover-positions.py` does the safe persistence: `context` (dedup vs rows + a new `discovered` ledger) + `add` (append proposed rows, `queue[uk]=False` so they NEVER auto-generate until the owner flips ⏰, rev-safe PUT). Closes the "nothing sources positions" gap (memory position-discovery-task). Owner tip: click "Run now" once to pre-approve WebSearch/WebFetch/Bash.
  - **PROPOSED-INBOX-TAB-001 (commit 3c67eb3)** — `job-tracker-sync.py pull --render` injects a "Proposed Inbox" worksheet (tier-sorted discovered leads, clickable posting links, first-seen) after "Weekly Tracker"; read-only view (import-xlsx reads only Weekly Tracker); unit-verified on a synthetic workbook. Renders on the next Drive-connected sync (Drive is not filesystem-mounted in the sandbox).
  - **BANNED-DASH-MEASURE-001 (commit d162e47)** — `export_pdfs.py` now scans the rendered PDF for banned em/en/figure dashes + U+2010/2011 + minus (deliverable-standards §6/§7). Caught + fixed two live leaks (stale fixture clSlogan en-dash; app 792 CV U+2010). Full persisted batch (apps 790-812) re-verified full-fidelity in the density-era worker (1.14.151): 2pg CV / 1pg CL, AI-notice + sidebar-spine present, 0 blank pages.


- **2026-07-03/04 owner live wave 2 (1.51.113-117, this session):**
  - **MERGED-TITLE-JOIN-001 (1.51.113, rule 41)** — deterministic role-merge joins with " & " (closes row 28's rule-17a render leg; Innoviz ORDER confirmed correct by owner).
  - **CL-GUARD-SKELETON-CAPTURE-002 (1.51.113)** — guard classifier: ANY bracketed template segment in guarded CL prose = placeholder; poisoned buckets purge; stale row-restores now AUTO-HEAL (kills the re-clobber loop that forced same-tick edits; row 31 leg (b) practical mitigation).
  - **Hidden-group family (1.51.114-117, spec rules 42/42a/43/44)** — per-app "Hidden - <category>" review rows; least-space restore; long-press/right-click hide menu (per-token + whole element + Restore entries); visibility analytics -> gen-prompt feedback (VISIBILITY-FEEDBACK-001); UNDO for hide + sidebar/table resize (roller-driven); RICHBLOCK-SHAPE-001 root-caused live (tools = rich_block, visibility = section-level map) and the whole family made shape-aware; browser diag harness diag-longpress-hide.mjs 6/6.
  - **SIDEBAR-LINE-ECONOMY-001 (1.51.113, rule 40)** — the owner's packing technique as a gen rule (long+short adjacency, hide irrelevant, compressed forms).
  - **APPJS-REGEX-BACKSLASH-REPAIR (1.51.117)** — app.js CV-PLACEHOLDER-DROP-001 regex had lost its backslashes (dead in prod); restored + test-locked.

- **2026-07-04 reconcile — NIL-campaign legs shipped (1.51.103-116 + wk 1.14.126-131, parallel live session).** Discrete items now closed; rows 26/28/29/31 stay OPEN for their remaining gen/render/row-repair legs:
  - **META-revert writers killed** — META-DOWNGRADE-GUARD-001 (1.51.105, 277's GET mirror refuses a company→empty/"Unsolicited" downgrade) + META-DRIFT-GUARD-002 (1.51.108, the second unguarded cloud-adoption block — an appjs/appsrc mirror divergence — guarded in BOTH bundles). Locks: `meta-downgrade-guard.test.mjs`, `meta-drift-guard-both-blocks.test.mjs`. NIL meta survived reload + export in round-4. (Rows 29/31 primary revert closed; row-repair + 277 sequence-guard legs remain.)
  - **QA standalone page** — QA-SECTION-DURABLE-001 (1.51.107) + QA-STANDALONE-PAGE-001 + QA page-2 proper (1.51.110-112, wk 1.14.126): spec rule 24. Q&A is a real self-contained page 2 (own header, closure, alternate sign-off, name); the durable section is the source of truth (never auto-hidden). Verified in delivered CL "(9)/(10)". (Closes row 28 rule-24 leg.)
  - **Export enforcement belts (1.51.109)** — ROLE-CLASS-HIDE-001, BULLET-CAP-BELT-001, PLACEHOLDER-EXPORT-GATE-001, SIDEBAR-DEFAULT-32-001, ACCESS-MIDDLE-001; `export-belts-9704.test.mjs`. (Closes row 28 rules 16/17/18/34/36/38 in the export path.)
  - **PROFILE-ACCESS-SCRUB-001 (1.51.103/104/109) + kernel v10b seed scrub** — the banned "has not limited his career" / disability / filler sentences dropped from profile + accessibility in BOTH section shapes AND removed at the kernel SOURCE (v10b, 3 places — the actual seed). PATENT-WORD-001 (rule 21): "patented stray-light" in both pinned copies. (Closes row 28 rules 20/21/22.)
  - **TOOLS-HIDDEN-RESIDUE-001 (1.51.114/115/116, spec rules 42/42a/43)** — tools trimmed inside a compressed value surface as a per-app "Hidden - <category>" review row (never rendered in preview/PDF); eye-restore inserts tokens at the least-space position; long-press / right-click hide menu + hide/unhide analytics fed into the gen prompt. SIDEBAR-LINE-ECONOMY-001 (1.51.113, rule 40) turns the owner's packing technique into a gen rule. (Advances row 26 — the mechanism; exact gold-text acceptance is the open remainder.)
  - **CL-AI-NOTICE-FOOTER-001 (wk 1.14.131)** — CL AI notice moved to the section footer: every page, true bottom, engine-native (CV keeps its VML last-page frame). MERGED-TITLE-JOIN-001 (1.51.113, rule 41): role-merge joins with " & ". CL-RULE-BALANCE-002 worker leg (wk 1.14.132); preview leg still open (row 28-adjacent, live getComputedStyle hunt).
  - **CL-PROSE-LOSS-GUARD-002 regression test (e2d99b6, 2026-07-03)** — HWIC-vanishes-after-edit re-insertion path locked (`cl-prose-loss-guard-reinsert.test.mjs` D/E/F/G); the owner's #1 inline-edit persistence bug (fixed 1.51.7) now has a headless lock. See memory [[nightly-settled-headless-items]].

- Old row 13 (DATA-LOSS load-grace guard) — VERIFIED 2026-07-03: DATA-LOSS-LOAD-GRACE-001 code in BOTH bundles (`__hasReal` guard ×6 in app.js; the ID string is a src-only comment).
- Old row 14 (access-relay D1-WRITE-RETRY) — VERIFIED 2026-07-03: D1-WRITE-RETRY-001 in workers/access-relay/src/index.js (retry wrapper + 2 call sites); relay redeployed 2026-07-03 (JD-SCOPE Stage 2). Watch: `d1_write_failed` recurrence in telemetry.
- Old row 10 CORE (Kernel v2 + upload→kernel ingestion) — was stale "not started": SHIPPED 1.50.515-521 + relay kernel-v2 routes per docs/plan/KERNEL-V2-AND-INGESTION.md status log (D1 staging, tense, language, ingest engine, file extraction, import UI + conflict/gap modals, D1 persistence, entry button, reader bridge, auto-sync, structured apply, language step). Remainder tracked as NEW row 8.
- Old row 5 (photo bridge in-cell float-wrap) — SUPERSEDED by FIGURE-CONTACT-REF-001 (wk 1.14.120): the page-anchored medallion escapes the column/table entirely (worker comment marks the supersession); owner confirmed placement good 2026-07-03.
- Old row 29 (SIDEBAR-HEADLINE-PAGE2-ALIGN + HEADER-CONTACT-PHOTO-FIT) — batch 12/13: align round 2 = wk 1.14.122 spacer paragraph (owner PDF confirm rides new row 20a); contact fixed wk 1.14.120, owner confirmed placement, tracking tightened wk 1.14.123 (eyeball rides new row 20f).
- Old rows 25-28 (CL line-fill + signature spacing; CV orphans root cause; TA/SG results; core-comp table padding) — batches 12-13, PWA 1.51.71/72 + wk 1.14.121/122; sidebar runt mystery closed batch 15 (SIDEBAR-FONT-METRIC-001, 1.51.75, 8/8 proven in diag-orphan-preflight-sidebar.mjs).
- Old row 20 (gen-prompt example-text leftovers) — GEN-DEHARDCODE-003, 1.51.67; de-hardcode sweep COMPLETE.
- Old row 1 (candidate-header 3-col grid) — superseded by owner reference DOCX geometry (wk 1.14.119/120), deployed + owner-confirmed 2026-07-03.
- Owner round-2 batch 13: RESULTS-PIN-OWNER-EDIT-001 + SIDEBAR-TIGHTEN-001 (1.51.72) + ALIGN-002 (wk 1.14.122); batch 14: COMPRESSION-VS-LINE-WIDTH-001 general rule + TONE-DEFAULT-SCANDINAVIAN-002 (1.51.74); batch 16: RESULTS-PIN-NO-NUMBER-001 (1.51.76).
- Orphans v2 (EXPORT-METRIC-MEASURE-001 + EXPORT-PREFLIGHT-ORPHANS-001) — 1.51.57; sidebar half 1.51.71/75.
- Demo/template flicker loops — 1.51.56/1.51.59. CL base template struct — 1.51.58; converters tone-default + hydration family — 1.51.64.
- Gabriel gen-prompt de-hardcode rounds — 1.51.60/62/64/67 (+ workers 3.7.x). Demo-proxy gen-job/coherence/salary parity — workers 3.7.0, verified live.
- Preview pagination promotion gate (SIDEBAR-PROMOTE-MARGIN-001) — 1.51.63. app.js conflict-marker incident — broken 1.51.65, repaired 1.51.66.
- Demo-cap UX (DEMO-CAP-UX-001) — 1.51.68/69. PAN-IDRAET export half — 1.51.70.

- **UNSOL-GEN-DEFECTS-2026-07-29** (owner, from Terma app-generated CV+CL, Nordic Minimal) — generator/measure defects to fix (need render+live-kernel; capture for a render-capable session): (1) **CV renders 5 pages with no reason** — measurement over-splits + crams too many subsections onto page 1 instead of distributing across 2 (pagination/density_fit); (2) **Strategic Expertise table cells render 3 lines** — must be ONE line per row (Nordic Minimal ~55-char cell cap); SCE one-line-per-row not enforced; (3) **Profile renders 9 lines** — cap ≤7 (Nordic Minimal 200-280 chars); writing-engine profile compression not applied; (4) **strange gap before Profile** (spacing); (5) **CL missing SLOGAN** (slogan feature not rendering in generated CL — see [[cl-slogan-content-spec]]/[[slogan-readiness-plan]]); (6) **interests/hobbies missing from output** — add the 6-item interests list to the LIVE kernel (Rugby & inclusive sport / Tai-chi / Culture & Social / Hiking / Reading / Home supervision-cats; owner: "should already be covered by hobbies"). Also apply owner content defaults (memory gabriel-cv-output-defaults): merged role "Electro-Optics Engineer & Team Leader" (Engineer first, no R&D), never-name-the-ODM ("an ODM in Sweden"), accessibility no "(cochlear implant)", DEFAULT VISUAL = figure header-left + rounded boxes (navy-executive/header-left). PM-EN interim delivered as a hand-corrected docx; full batch (5 positions × EN+ES) owed via the app.

- **UNSOL-APP-DEFECTS-2026-07-29** (owner, Terma app-gen CV/CL — sibling of UNSOL-GEN-DEFECTS; APP-SIDE + render-dependent, need the running app/render to fix+verify): (a) **✏ edit → "apply to docs" throws a SCRIPT ERROR** (app.js edit-apply path) — **ROOT CAUSE FOUND + FIXED 1.51.3942 (GAP-APPLY-RICHBLOCK-001):** the gap-closure payload builder had no `rich_block` branch, so on this very app (D1 2751: CV 15/15 rich_block, CL 7/9) the model received 2 of 24 sections and was asked to patch the rest. Fixed + locked by a test that runs the REAL shipping builder. The exact SCRIPT ERROR text was never captured, so re-verify on the owner's next attempt and capture the console message if it recurs; (b) **a control gives NO RESPONSE** (Fit/Fuse? — owner "I press [f]…"); (c) **CL opening is EMPTY** (proxy/writing-engine greeting/opening not generated); (d) **brand-fit colours captured TOO BRIGHT / low-contrast AND don't match the real Terma site** — brand-fit sampler picks wrong/over-bright colours (ties [[brand-colors-contrast-accessibility]]); (e) **banner FIGURE + name/spec/contact are NOT inside the Word section header (header1.xml)** — they sit in the BODY, so they shift out of position; owner wants them INSIDE the Word header (ties the figure-header-left + rounded-boxes default); (f) **CL SLOGAN missing** — the worker already resolves `meta.slogan || meta.cl_slogan` (CL-SLOGAN-META-FIELD-001, L25617); still-empty means the APP isn't forwarding the LLM `cl_slogan` (or none generated) → APP/proxy fix, NOT the worker (subtitle fallback is wrong: slogan must be a sharp observation, not the Process·Products·People triad). All app-side/render items owed to a render+app session; content defaults in [[gabriel-cv-output-defaults]].

- **[CLOSED 2026-07-29, all layers — gen prompt OPENING-MANDATORY 1.51.4045 + sidecar fallback + load fixes 3962/3983; see SESSION_LOG_2026-07-29 §7]** **CL-OPENING-EMPTY-GEN-001** (owner 2026-07-29, "fix — proxy/gen-flow, owed") — the CL **opening** (rich_block) is persisted EMPTY at GENERATION (distinct from the LOAD bug fixed in UNSOL-CL-LOAD-HYDRATE-001 / CL-OPENING-SEED-985). Root cause: the opening skeleton item is a bracketed instruction (`[OPENING & APPLICATION CONTEXT …]`, app.src.js:4634); when the LLM's opening is rejected as placeholder-like (prose-guard bracket-LED detection) or the model omits the slot, it's cleared to "" and — with no prior real opening — stays blank. **Fix (proxy/writing-engine, workers/proxy CL gen):** guarantee the `opening` section is generated and VALIDATED non-empty (retry the slot if empty) and NEVER persist an empty/placeholder opening; if the model still returns nothing, fall back to a real JD-derived opener ("Following my interest in <role> at <company>, …") rather than "". **Interim client guard (PWA, lower-risk):** in `antcv-cl-prose-loss-guard-985.js`, if the opening is empty/placeholder AND no snapshot exists, build a fallback opener from `meta.role`+`meta.company` so an empty opening never renders/exports. Repro: generate a CL where the opening comes back empty (e.g. app 2810 before manual fill). Verified live via relay audit (2810 opening was "" pre-fix). Session log: SESSION_LOG_2026-07-29_CL_LOAD_2810_GUIDE.md.

- **[CLOSED 2026-08-20, same day — fixed + DEPLOYED (cv-proxy `f45a9605`, antcv-demo-proxy `c0db3c0e`); worker suite 42/42, repo 1914/1914. Root cause was NOT the filed one: stylesheets were read through `readCapped(200 KB)` and KOMBIT's theme.min.css is 3.9 MB of reset-greyscale first, so the CORRECT site scored "no usable colors" before the `.com` guess mattered. Three legs shipped — stream-scan the whole stylesheet (`tallyHexFromStream`, flat memory), `tldHints` ccTLD candidates after `.com` (gen-runner derives them from the JD language AND from the ccTLD of a posting host the recruiter guard drops), and `isNonEmployerPage()`. The live page also turned out to be a bot-CHALLENGE interstitial from Cloudflare's network, not the parking page a browser sees. Live: KOMBIT+dk hint → `www.kombit.dk` `#2e2e2e`/`#eb052f`; no hint → honest no-brand; Trackman/NKT unchanged. RESIDUAL (small, no row): an interstitial worded outside `BLOCK_PHRASES` still slips through, and `.com` is still tried before the ccTLD hints. See ACTIVE_BUGS 2026-08-20.]** ~~BRAND-CANONICAL-SITE-CCTLD-001~~ (found 2026-08-20 job-tracker nightly, Opus 5 — CI worker deploys still blocked by `CI-CF-TOKEN-EXPIRED-001`) — `workers/proxy/src/fetch-brand-colors.js` `buildCandidates()` guesses a company domain as **`<slug>.com` only**. For KOMBIT (`kombit.dk`) that resolves to `www.kombit.com`, an unrelated **parked "Coming Soon" page**, whose Tailwind-slate `#0f172a`/`#64748b` pass `isBrandWorthy` — so the loop breaks on it and returns `brandLike: true` with the WRONG company's palette presented as verified. Two legs: **(a)** no ccTLD candidates, so every non-`.com` employer (the whole Nordic pipeline) is exposed; **(b)** no parked/placeholder rejection, so a squatter page outranks a real miss. This is the wrong-brand twin of `BRAND-URL-RECRUITER-GUARD-001` — and that guard makes it WORSE, because it deliberately routes every ATS/recruiter-hosted posting (hr-manager.net, eightfold, workday…) through exactly this name-guess path. Verified live 2026-08-20: `POST /api/fetch-brand-colors {companyName:"KOMBIT"}` → `sampledHost: www.kombit.com`; and **passing an explicit correct `jdUrl: https://kombit.dk/` returned the same wrong host**, so a right answer supplied by the caller does not win. Proposed fix: derive ccTLD candidates from the row's country/JD language before `.com`; reject a sampled page whose text is a parking/placeholder stub; prefer the caller's `jdUrl` host when it validates. Interim mitigation applied tonight: `brand[udbudskonsulenter-i-udbu-6538]` hand-set from `kombit.dk`'s own `theme.min.css` (dominant UI `#2e2e2e`, KOMBIT brand red `#eb052f`), replacing a record previously sampled from the `hr-manager.net` ATS host.

- **[CLOSED 2026-08-20, same day — `STRUCTURAL_IDS = {"role_view", "who"}` generalises role_view's existing carve-out to the WHO block, so both drop levers spend their deficit elsewhere; label matching was impossible because WHO-LANG-001 localises those labels. Test `scripts/job-tracker/test_cl_fit_structural.py` 3/3, RED pre-fix, and pins that ordinary sections stay droppable.]** ~~CL-FIT-WHO-GOAL-DROP-001~~ (found 2026-08-20 job-tracker nightly, Opus 5 — `CL-V5-WHO-GOAL-001` makes the WHO I AM lead sentence and the **`My goal`** row MANDATORY and `Eligibility` the ONLY optional one. `cl_fit` LEVER A ("drop relevance-tail items", `cl_fit.py:169-185`) drops any item whose `b != "lead"` while keeping >=2 non-lead items per section — it has no knowledge of which WHO rows are mandatory. On app **3490** (KOMBIT, 1-page CL, 7 renders) it dropped **`How I operate` AND the mandatory `My goal`** and kept the optional `Eligibility`, i.e. it kept exactly the row the spec allows it to cut and cut the one it must not. The parser's `[who-gate]` warning did NOT fire — both rows were parsed correctly and lost downstream — so today nothing reports the violation. Fix: mark the WHO block's mandatory rows undroppable in `_body_items`/LEVER A (or give them a protected `b` key) and make the fit loop spend its deficit elsewhere.

- **[CLOSED 2026-08-20, same day — `pull` now runs the same 3-way merge `push` does, and BOTH sides gained `_merge_uk_dict` over all 15 uk-keyed dicts (a 409 push was dropping CLOUD-only entries just as pull dropped local-only ones). Union semantics, local wins a genuine conflict and it is reported, snapshot still records the cloud rev, `pull --force` restores the old behaviour. Test `scripts/job-tracker/test_sync_merge.py` 4/4, RED pre-fix.]** ~~JOBTRACKER-PULL-CLOBBERS-LOCAL-SUPPORT-001~~ (found 2026-08-20 job-tracker nightly, Opus 5 — the documented nightly step `job-tracker-sync.py pull --render` is **destructive**: `cmd_pull` does `_save(DOC, doc)` with the cloud doc, overwriting the local file wholesale. `push` has a careful row-level 3-way `_merge`; `pull` has none, and it merges nothing outside `rows` at all. Measured tonight before running it: the local doc held **34 support entries the cloud did not have** (`nvidia_siph`, `napatech`, `templafy`, `quantum_machines`, `satair_airbus`, …) plus 22 differing ones — a blind pull would have silently deleted all 34 blocks of role intel. Worked around by hand this run (backup `job_tracker_doc.json.bak-2026-08-20-nightly` on the Drive, then an **additive-only** local→cloud merge of `support`/`webintel`/`signals`/`notes`/`urls` — 35 keys, never overwriting a cloud value — then pull, rev 210, 72 rows, Proposed Inbox 32 leads). Fix: give `pull` the same 3-way merge `push` has, extended to the non-`rows` dicts, or make it refuse when `status` reports local edits unless `--force`.

- **[CLOSED 2026-08-20, same day — NOT A DEFECT. `discover-positions.py` documents `queue[uk]=False` on every proposed row as a HARD SAFETY INVARIANT: an auto-discovered lead must never generate without the owner arming it, so flipping the 13 rows would have violated it and nothing was flipped. The real problem was that the backlog was INVISIBLE — `gen-runner list` and the end of every `run` now print a `NOT QUEUED but ready` block (`unqueued_ready_rows`/`print_unqueued_summary`), which reports all 13 today. OWNER STILL DECIDES whether to arm any of them.]** ~~JT-DISCOVERY-SEEDS-UNQUEUED-001~~ (observed 2026-08-20 job-tracker nightly, Opus 5 — the doc holds **13 rows with a real JD (>200 chars) and no `artifacts[uk]`** (ranks 59-71: `quantum_machines`, `falcom_gn_group`, `radiometer_danaher_2`, `eaton`, `tetra_pak_processing`, `satair_airbus`, `radiometer_danaher_3`, `microsoft_2`, `3shape_2`, `ambu`, `everllence`, `venzo`, `elevateit_a_s`) that `gen-runner list` skips because `queue[uk]` is **`false`**, not absent. The eligibility gate treats absent-and-ungenerated as eligible but explicit-false as declined, so these never surface to a nightly. Either the discovery routine seeds `queue=false` (a seeding defect) or the owner declined them (correct behaviour, nothing owed) — the doc does not record which. Owner call: if these should generate, flip their `⏰` in the tracker island (or the seeder should leave `queue` absent); tonight's run did NOT touch them.

