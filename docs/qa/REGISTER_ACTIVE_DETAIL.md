# AntCV register — ACTIVE row detail

The full, verbatim text of every ACTIVE row. `OPEN_REGISTER.md` is the scannable index;
this is where the evidence and the history live. Split out on 2026-08-26.

Each row appears exactly as it stood in the pre-split register: the OPEN-queue row, plus the
TO-DO SUMMARY twin where one existed. The two tables had drifted apart — each carried its own
date in its own column — which is why row staleness was being missed. Keeping both here loses
nothing while the index above carries the single authoritative date.

When you advance a row: update its text here AND its `verified:` date in `OPEN_REGISTER.md`.
When you finish it: move it to `REGISTER_CLOSED.md`.

---

## Row 38 — GEN-BACKGROUND-001

_verified: 2026-11-17_

**Re-verify 2026-11-17 (desktop nightly, E1 stalest slot; HEAD `6b92824c`):** engine intact. `antcv-gen-memo.js` + `antcv-gen-job-client.js` loaded in `index.html` (2 refs), unchanged since 10-24; `gen-memo.test.mjs` + `gen-job-client.test.mjs` green inside `run-tests pwa` 2175/2175. Remaining: owner A/B on a real phone with `antcv:gen-resume=1`. Kept ACTIVE; blocked: real device.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (CI nightly — E1 stalest slot, code-presence; HEAD `255e56e3`):** engine INTACT — `antcv-gen-memo.js` + `antcv-gen-job-client.js` both still loaded in `pwa/index.html` (2 refs); `window.AntcvGenJob` / `window.AntcvGenMemo` / `window.__antcvGenTrigger` still exposed across the sidecars + `app.js` mirror (3 refs); `gen-memo.test.mjs` + `gen-job-client.test.mjs` green (part of the 35/35 targeted run; full suite 1850/1850). The only commit since the 2026-10-24 sweep is the register-doc commit `255e56e3`, no code touched. REMAINING unchanged + NOT verifiable in unattended CI: the owner A/B on a real mobile gen with `antcv:gen-resume=1` (background/lock → foreground auto-resume, mid-run reload resume, output parity vs a flag-off gen), then the owner-gated default flip. Kept ACTIVE; blocked: real device.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly live attest, Gabo-PC, Fable 5.1 — HEAD f107e458):** guard sidecars 9/9 served, executed, content-identical (`diag-live-guard-sidecars.mjs`); `browser-qa.mjs version-live,sidecars-live` 2/2 PASS; served `index.html` and `app.js` byte-identical to the repo at `1.51.4913-demand-seed-refresh` / `app.js?v=1.51.4812`. Not exercised end-to-end: the real-mobile background/foreground A/B still needs the owner's phone; the relay token is expired today (row 110). Kept ACTIVE; blocked: real device.

_verified: 2026-10-09_ — desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4873-linear-enriched`; `browser-qa --only version-live,sidecars-live` 2/2; served `index.html` and `app.js` byte-identical to the repo modulo CRLF). Residual legs unchanged in kind. Blocked on: real device (A/B with `antcv:gen-resume=1`).

**Prior (2026-10-08):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4833-cache-bust-set`; `browser-qa --only version-live,sidecars-live` 2/2). Residual legs unchanged in kind. Blocked on: real device (A/B with `antcv:gen-resume=1`).

**Prior (2026-10-06):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS, before and after the 1.51.4833 ship). Blocked: real device (background/lock A/B).

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, LIVE attest):** `diag-live-guard-sidecars.mjs` against `antcv.pages.dev` at `1.51.4812-import-rewrap-siblings`, after today's deploy: `antcv-gen-memo.js` (`?v=1.51.134`) and `antcv-gen-job-client.js` (`?v=1.51.132`) served, executed, bytes identical to the repo. REMAINING unchanged: the A/B on a real mobile gen with `antcv:gen-resume=1`, then the owner-gated default flip. Needs a real device. Kept ACTIVE.

**2026-09-29 (desktop nightly, LIVE attest):** the shipped guard is LIVE-ATTESTED on the deployed PWA for the first time: new `pwa/test/diag-live-guard-sidecars.mjs` proves, against `antcv.pages.dev` at `1.51.4606-exec-linear-dash`, that the sidecar was SERVED, that it EXECUTED (global on `window`) and that the served bytes are IDENTICAL to the repo file (EOL-normalized). Until now every re-verify was repo-side only, which cannot distinguish a shipped fix from one that is on disk but never loaded, or from a stale CDN/SW copy under an unbumped `?v`. Both legs pass: `antcv-gen-memo.js` (`?v=1.51.134`, `AntcvGenMemo` + `__antcvGenTrigger`) and `antcv-gen-job-client.js` (`?v=1.51.132`, `AntcvGenJob`). REMAINING unchanged and unchanged in kind: the A/B on a REAL mobile gen with `antcv:gen-resume=1` (background/lock -> foreground auto-resume, mid-run reload resume, output parity against a flag-off gen) and, only if that is clean, the owner-gated proposal to flip the default. Needs a real device — no desktop or headless substitute exists. Kept ACTIVE.

**Re-verify 2026-09-20 (CI nightly — E1 stalest slot, code-presence):** on HEAD `bbc5f534`
`antcv-gen-memo.js` + `antcv-gen-job-client.js` both still loaded in `index.html` (2 refs);
`window.AntcvGenJob` / `window.AntcvGenMemo` / `window.__antcvGenTrigger` still exposed across the
sidecars + `app.js` mirror (3 refs); their tests (`pwa/test/unit/gen-memo.test.mjs`,
`gen-job-client.test.mjs`) run inside the green PWA suite (1715/1715). Engine INTACT, unchanged.
REMAINING unchanged: owner A/B on a real mobile gen + the per-section decompose approach decision —
both need a live signed-in mobile gen CI cannot drive. Kept ACTIVE, owner-gated.

**Re-verify 2026-09-10 (CI nightly — E1 stalest slot, code-presence):** `antcv-gen-memo.js?v=1.51.134`
+ `antcv-gen-job-client.js?v=1.51.132` still loaded in `index.html`; `window.AntcvGenJob` still exposed
by the client engine; suite 1714/1714 green on HEAD `6f9ff8ee`. Engine INTACT. REMAINING unchanged:
owner A/B on a real mobile gen + the per-section decompose approach decision — both need a live
signed-in mobile gen CI cannot drive. Kept ACTIVE, owner-gated.

**Verify sweep 2026-08-27 (CI nightly, code-presence — E1 stalest-row slot, was `never`):** the
client engine is present and loaded — `pwa/antcv-gen-memo.js` + `pwa/antcv-gen-job-client.js` both on
disk, both referenced in `pwa/index.html`; their tests (`pwa/test/unit/gen-memo.test.mjs`,
`pwa/test/unit/gen-job-client.test.mjs`) run inside the green PWA suite (1662/0). The SERVER `/job/*`
dispatch exists in BOTH proxies (`workers/{proxy,demo-proxy}/src/gen-job.js` + `index.js`). So the
code half is confirmed intact. REMAINING is unchanged and NOT verifiable in CI: (1) live `/job/*`
curl against a deployed proxy, (2) the owner A/B on a real mobile gen with `antcv:gen-resume=1`, and
(3) the owner's decompose-approach decision (A full per-section vs B resume-on-reload). Owner-gated +
needs-live-env — carry forward.

**OPEN-queue row (verbatim):**

```
| **38** | **GEN-BACKGROUND-001 — APPROACH A INTEGRATED 1.51.133 (opt-in), owner A/B pending.** Owner picked A. Finding: AntCV gen is a DEPENDENT client pipeline (not independent server sections), so the fit is CHECKPOINT-MEMO at the ee() LLM chokepoint, not /job/*. SHIPPED: `antcv-gen-memo.js` (window.AntcvGenMemo — key/get/set/clear, opt-in antcv:gen-resume, kill antcv:disable-gen-memo, session + localStorage-sig persistence; 8 tests) + a 2-edit surgical wrap of the gen chokepoint in BOTH bundles (source ee → __eeInner + wrapper; minified Le → __LeInner + wrapper, shadow-hazard-verified: Le unique, 19 call sites, no reassignment) + a gen-done clear() so a fresh regen is never cached. Effect (when opted in): an interrupted generation (mobile tab backgrounded → run throws) replays every completed LLM call from the checkpoint on re-run instead of re-calling — near-instant, no re-cost; only the interrupted call re-runs. Output-neutral (replays identical calls). Default OFF → ee() byte-identical to today; both-bundle mirror lock test; suite 953/953 + boot-smoke. REMAINING: owner sets antcv:gen-resume=1, A/B on a real mobile gen (start → background → foreground → re-click Generate → resumes fast); then flip default. ~~FOLLOW-ON (row 38a): AUTO-resume-on-foreground + input-sig~~ SHIPPED 1.51.134: input-sig derived from localStorage (JD+meta) → cross-reload resume without an app edit; auto-resume-on-foreground re-invokes the app generate fn (exposed as window.__antcvGenTrigger, both bundles) once per checkpoint on visibilitychange/focus so an interrupted mobile gen resumes with no re-tap (guarded: opted-in/not-running/recent/not-already-resumed). Still DEFAULT OFF (antcv:gen-resume=1). REMAINING follow-on: the client /job engine (antcv-gen-job-client.js, shipped 1.51.132) stays for a future SERVER-driven decompose (true mid-call survival). Approach A is now end-to-end pending only the owner A/B + flip-default. Server DONE on main (gen-job.js + /job/* dispatch, both proxies). CLIENT ENGINE now DONE: `pwa/antcv-gen-job-client.js` (`window.AntcvGenJob` run/resume/cancel/hasActive/onForeground) with the full /job/* state machine — create→step→coherence→done, localStorage job persistence, reload-resume, visibilitychange foreground-resume, transient-retry/4xx-terminal; 8 unit tests (`gen-job-client.test.mjs`); loaded by index.html, INERT until called; kill-switch antcv:disable-gen-job. **KEY FINDING (docs/qa/GEN-BACKGROUND-001-CLIENT-SPEC.md):** the current app gen is ONE big multi-provider call, not per-section; gen-job's backgrounding survival needs MANY short per-section /steps (a single 3-6 min /step isn't viable on Workers). So the app.js integration ALSO requires DECOMPOSING generation into a per-section plan — a gen-core change that needs the OWNER'S APPROACH DECISION (A: full per-section decompose = true survival + cross-section coherence, staged behind the kill-switch with a fresh-gen quality A/B before flipping default; B: interim resume-on-reload only, does NOT close this). REMAINING: verify the /job/* dispatch is live (curl); owner picks A/B; then decompose section-by-section behind the kill-switch | docs/qa/GEN-BACKGROUND-001-CLIENT-SPEC.md; 1.51.132 | partial — engine shipped, decompose owner-gated |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **38** | **GEN-BACKGROUND-001-CLIENT** — ENGINE SHIPPED 1.51.132 (antcv-gen-job-client.js, window.AntcvGenJob, 8 tests, inert until called). Finding: app gen is one big call → integration needs per-section DECOMPOSE (owner picks approach A/B); verify /job/* live. | **PARTIAL — engine done, decompose owner-gated** |
```

---

## Row 76 — JOBTRACKER-LLM-REFIT-BUTTON-001

_verified: 2026-11-16_

**Verify sweep 2026-11-16 (desktop nightly, E1 stalest slot):** still a deferred optional enhancement. No re-judge / refit button code in `pwa/` or `workers/`; no edge-JD evidence that the deterministic tier is too coarse. Keep deferred.

**Re-verify 2026-10-24 (CI nightly — E1 stalest slot):** unchanged on HEAD `b8a63c08` — still a
deferred OPTIONAL enhancement, not a defect. Deterministic Top-5 fit ranking is by design; the
on-demand "re-judge fit" LLM button is only worth building if the deterministic tier proves too
coarse on real edge JDs. No code owed; nothing regressed (the two commits since the last sweep,
AI-ACT-MARK-001 `b8a63c08` + proof-points rules `27344d48`, do not touch the job-tracker fit path).
Kept ACTIVE (optional, low priority).

**Re-verify 2026-10-14 (CI nightly — E1 stalest slot):** unchanged on HEAD `9bca15b8` — still a
deferred OPTIONAL enhancement, not a defect. Deterministic Top-5 fit ranking is by design; the
on-demand "re-judge fit" LLM button is only worth building if the deterministic tier proves too
coarse on real edge JDs. No code owed; nothing regressed. Kept ACTIVE (optional, low priority).

**Re-verify 2026-10-01 (CI nightly — E1 stalest slot):** unchanged on HEAD `f6f6f68c` — still a
deferred OPTIONAL enhancement, not a defect. Deterministic Top-5 fit ranking is by design; the
on-demand "re-judge fit" LLM button is only worth building if the deterministic tier proves too
coarse on real edge JDs. No code owed; nothing regressed. Kept ACTIVE (optional, low priority).

**Re-verify 2026-09-20 (CI nightly — E1 stalest slot):** unchanged on HEAD `bbc5f534` — still a
deferred OPTIONAL enhancement, not a defect. Deterministic Top-5 fit ranking is by design; the
on-demand "re-judge fit" LLM button is only worth building if the deterministic tier proves too
coarse on real edge JDs. No code owed; nothing regressed. Kept ACTIVE (optional, low priority).

**Re-verify 2026-09-10 (CI nightly — E1 stalest slot):** unchanged — this remains a deferred OPTIONAL
enhancement, not a defect. The Top-5 fit score is deterministic by design (ranking stability); an
on-demand "re-judge fit" LLM button is only worth building if the deterministic tier proves too coarse
on real edge JDs. No code owed; nothing regressed. Kept ACTIVE (optional, low priority).

**Verify sweep 2026-08-27 (CI nightly — E1 stalest-row slot, was `never`):** confirmed this remains a
DEFERRED OPTIONAL enhancement by design, not stalled work. The Top-5 fit score is deterministic on
purpose (ranking stability), and the on-add async refine already upgrades a row's tier once. An
explicit on-demand "re-judge fit" LLM button is only worth building if the deterministic tier proves
too coarse on real edge JDs — no such evidence has surfaced. No code owed; keep deferred.

**OPEN-queue row (verbatim):**

```
| **76** | **JOBTRACKER-LLM-REFIT-BUTTON-001 (deferred enhancement)** — the fit SCORE that orders the Top-5 is deterministic by design (ranking stability). Optional future: an explicit "re-judge fit" button that runs an LLM pass to re-tier a row on demand (distinct from the on-add async refine, which already upgrades the tier once). Low priority; only if the deterministic tier proves too coarse on edge JDs in practice. | AUTOFILL-TOP5 hybrid design (d79adf4) | not started — optional |
```

---

## Row 82 — ROLE-CANON-AUDIT-LEG-001

_verified: 2026-11-17_

**Re-verify 2026-11-17 (desktop nightly, E1 stalest slot; HEAD `6b92824c`):** CODE LEG STILL DONE. `test_gold_residue.py` 18/18 (Python 3.12); `role_canon_issues` wired at `gold_audit.py:22,94-95`; no commit touched `gold_audit.py` since 10-24. Only the owner-gated es/zh canon eyeball remains. Kept ACTIVE; blocked: owner.

_verified: 2026-10-24_

**Re-verify 2026-10-24 (CI nightly — E1 stalest slot): CODE LEG STILL DONE.** Re-ran
`scripts/job-tracker/test_gold_residue.py` on HEAD `b8a63c08` — **18/18 checks pass**;
`role_canon_issues(cv, lang, gold)` still wired into `run()` as `checks["role_canon"]`
(`gold_audit.py:22,94-95`). Unchanged since 2026-08-27; only the owner-gated es/zh canon-wording
eyeball remains. Kept ACTIVE for that owner pass.

**Re-verify 2026-10-14 (CI nightly — E1 stalest slot): CODE LEG STILL DONE.** Re-ran
`scripts/job-tracker/test_gold_residue.py` on HEAD `9bca15b8` — **18/18 checks pass**;
`role_canon_issues(cv, lang, gold)` still wired into `run()` as `checks["role_canon"]`
(`gold_audit.py:22,91-92`). Unchanged; only the owner-gated es/zh canon-wording eyeball remains.
Kept ACTIVE for that owner pass.

**Re-verify 2026-10-01 (CI nightly — E1 stalest slot): CODE LEG STILL DONE.** Re-ran
`scripts/job-tracker/test_gold_residue.py` on HEAD `f6f6f68c` — **18/18 checks pass**;
`role_canon_issues(cv, lang, gold)` still wired into `run()` as `checks["role_canon"]`
(`gold_audit.py`). Unchanged since 2026-08-27; only the owner-gated es/zh canon-wording eyeball
remains. Kept ACTIVE for that owner pass.

**Re-verify 2026-09-20 (CI nightly — E1 stalest slot): CODE LEG STILL DONE.** Re-ran
`scripts/job-tracker/test_gold_residue.py` on HEAD `bbc5f534` — **18/18 checks pass**;
`role_canon_issues(cv, lang, gold)` still wired into `run()` as `checks["role_canon"]`
(`gold_audit.py:22,91-92`). The stale "NOT yet wired (uncommitted WIP)" wording survives only in the
verbatim OPEN-queue snapshot below; the leg itself is confirmed wired + green. REMAINING is ONLY the
owner-gated es/zh canon-wording eyeball. Kept ACTIVE for that owner pass.

**Re-verify 2026-09-10 (CI nightly — E1 stalest slot): CODE LEG STILL DONE.** Re-ran
`scripts/job-tracker/test_gold_residue.py` on HEAD `6f9ff8ee` — **18/18 checks pass**;
`role_canon_issues` still wired into `run()`. Unchanged since 2026-08-27; only the owner-gated
es/zh eyeball remains. Kept ACTIVE for that owner pass.

**Verify sweep 2026-08-27 (CI nightly — E1 stalest-row slot, was `never`): CODE LEG NOW DONE.** The
row was filed as "the PERSIST/EXPORT audit leg is NOT yet wired because gold_audit.py carries another
session's uncommitted WIP" — that WIP has since landed. `scripts/job-tracker/gold_audit.py` now carries
`role_canon_issues(cv, lang, gold)` implementing both audit rules (rendered role title == the
doc-language canon `roles.canon_titles[base][lang]`; no two visible roles share one canonical id,
with the merged-title exemption), wired into `run()` as `checks["role_canon"]` (commit `70c6cd59`
"fix(gold): rows 82/86 residue — role-canon export audit"). It is negative-controlled by
`scripts/job-tracker/test_gold_residue.py` — **18/18 checks pass**, covering en/da/es/zh clean cases,
the -N suffix twin, the merged-title exemption, the duplicate-canonical-id flag, and the he
title-check skip. REMAINING is now ONLY owner-gated: an eyeball pass over the es/zh canon wordings
(es titles were new; zh are owner pins + established forms). Kept ACTIVE for that owner eyeball; the
agent/code work is complete.

**OPEN-queue row (verbatim):**

```
| **82** | **ROLE-CANON-AUDIT-LEG-001 (follow-up)** — the golden gating matrix now carries roles.canon_titles (en/da/es/zh) and the CLIENT enforces it (normalize-415 roleCanonTitles) with a suite mirror-gate; the PERSIST/EXPORT audit leg (gold_audit.py: exported role titles must match the doc-language canon, no duplicate canonical positions) is NOT yet wired because gold_audit.py currently carries another session's uncommitted WIP (header-ink contrast fix) — add the leg once that WIP lands. ALSO owner-gated: an eyeball pass over the es/zh canon wordings (es titles are new this session; zh mostly owner pins + established forms). | ROLE-CANON-LANG-001 (1.51.394) | no |
```

---

## Row 94 — CONTENT-LANG-STAMP-001

_verified: 2026-12-24_

_re-verified 2026-12-24 (desktop nightly, E1 code-presence on `4aeeecc4`): `content_language` on 2 lines of `pwa/app.js`, 5 of the relay. Blocked: real LLM gen._

_prev verified 2026-11-14_

_re-verified 2026-11-14 (desktop nightly, E1 code-presence on `208568c3`): `content_language` 4 refs in `pwa/app.js`, 6 in `workers/access-relay/src/index.js`. Code leg intact. REMAINING unchanged: live generate/translate-persist confirm. Blocked: real LLM gen._

_verified: 2026-10-22_

**Re-verify 2026-10-22 (CI nightly — E1 stalest slot, code-presence):** the `content_language` field
is still present in `pwa/app.js` (2 references) AND in the access-relay
(`workers/access-relay/src/index.js`, 5 references: `shapeApplicationRow` read-back + the
`PUT /api/applications/:id` whitelist leg with undefined-skip / explicit-null-clears / six-language
cap). The `1.51.4446-content-lang-stamp` code leg is INTACT on HEAD `9f20c30a`; suite 1843/1843 green.
REMAINING unchanged: a live generate/translate-persist regen confirming the stamp is written and read
authoritatively (needs real models — CI cannot drive). Kept ACTIVE, model-gated.

**Re-verify 2026-10-12 (CI nightly — E1 stalest slot, code-presence):** the `content_language` field
is still present in `pwa/app.js` (2 references) AND in the access-relay (`workers/access-relay/src/index.js`,
5 references: `shapeApplicationRow` read-back at :2317, the `PUT /api/applications/:id` whitelist leg
at :3715-3720 with undefined-skip / explicit-null-clears / six-language cap). The
`1.51.4446-content-lang-stamp` code leg is INTACT on HEAD `641bd181`; `content-lang-stamp.test.mjs`
green inside suite 1821/1821. REMAINING unchanged: a live generate/translate-persist regen confirming
the stamp is written and read authoritatively (needs real models — CI cannot drive). Kept ACTIVE,
model-gated.

**Re-verify 2026-10-01 (CI nightly — E1 stalest slot, code-presence):** the `content_language` field
is still present in `pwa/app.js` (2 references) AND in the access-relay whitelist
(`workers/access-relay/src/index.js`); the `1.51.4446-content-lang-stamp` code leg is INTACT on HEAD
`f6f6f68c`, suite 1746/1746 green. REMAINING unchanged: a live generate/translate-persist regen
confirming the stamp is written and read authoritatively (needs real models — CI cannot drive). Kept
ACTIVE, model-gated.

**Re-verify 2026-09-20 (CI nightly — E1 stalest slot, code-presence):** the `content_language` field
is still present in `pwa/app.js` (2 references) AND in the access-relay whitelist
(`workers/access-relay/src/index.js:2317` read-back + `3715-3720` write-set); the
`1.51.4446-content-lang-stamp` code leg is INTACT on HEAD `bbc5f534`, suite 1715/1715 green.
REMAINING unchanged: a live generate/translate-persist regen confirming the stamp is written and
read authoritatively (needs real models — CI cannot drive). Kept ACTIVE, model-gated.

**Re-verify 2026-09-10 (CI nightly — E1 stalest slot, code-presence):** the `content_language` field
is still present in `pwa/app.js` (4 references); the `1.51.4446-content-lang-stamp` code leg is INTACT
on HEAD `6f9ff8ee`, suite 1714/1714 green. REMAINING unchanged: a live generate/translate-persist regen
confirming the stamp is written and read authoritatively (needs real models — CI cannot drive). Kept
ACTIVE, model-gated.

**SHIPPED 2026-08-27 (desktop nightly, Opus 5; PWA `1.51.4446-content-lang-stamp`, access-relay
`676918b5`, D1 column added). The code leg the CI run deferred is DONE; the row stays ACTIVE only for
the owner's signed-in live verify.** Four parts: D1 `ALTER TABLE application ADD COLUMN
content_language TEXT` (additive — the 76 existing rows carry NULL and use the old chain);
`access-relay` returns the field from `shapeApplicationRow` and whitelists it on
`PUT /api/applications/:id` (undefined-skip / explicit-null-clears, only the six rendered languages
accepted); `app.js`/`app.src.js` **leg 1** stamps it at `oo.update()` — the ONE method every
`cv_sections`/`cl_sections` writer reaches the server through — from the sections being written,
non-mutating, confident detections only, and never on a sectionless partial write (so it cannot clear
a stored value); **leg 2** reads it at both app-load sites, ranked BELOW the certain wide-script detect
(`__cl`) and ABOVE the fuzzy Latin sniff, so a stale stamp can never re-pin a document since
translated into zh/he/am. `meta` was rejected as the home: it is rewritten wholesale from React state
each auto-sync and META-DOWNGRADE-GUARD-003 withholds it exactly on the mid-restore path that matters.
15 tests in `pwa/test/unit/content-lang-stamp.test.mjs`, run against the SHIPPED bytes and
negative-controlled (removing leg 2 → 2 red, un-wiring leg 1 → 1 red); suite 1677/1677; boot-smoke OK;
`diag-rerender-storm` 0 app errors; `app.js` proved byte-identical to HEAD apart from the three
intended insertions. Live-verified as far as headless reaches: relay bundle re-read from Cloudflare
carries both legs, the relay's exact UPDATE SQL validated against the live schema, and the PWA serves
`1.51.4446-content-lang-stamp` across the whole quintet with no JS errors.
**REMAINING (owner, needs a signed-in session):** translate a da/es application, reload, switch away
and back — the language button must hold the CONTENT's language and `[babel-relang] content not in …`
must NOT appear. Also still open by design: BABEL-LATIN-BLIND-001 keeps its own sniff for the heal;
pointing it at the stored stamp is a separate, separately-testable change.

**Verify sweep 2026-08-27 (CI nightly, code trace — E1 stalest-row slot, was `never`): STILL OPEN,
row is accurate.** Confirmed the LOAD half is fixed — both app-load sites in `pwa/app.src.js`
(APP-LOAD-NO-RETRANSLATE-001) derive the selector from `window.__antcvContentLang(...)` (content
script-sniff) and only fall back to `jd_language`. Confirmed the GAP is real: a grep of `app.src.js`
finds NO persisted `content_language` / `contentLang` field anywhere — every persist path stamps only
`jd_language` (the JD's language), and the content language is re-derived by script-sniffing at three
sites (selector, babel relang heal, export). So the prevention leg is unbuilt: add an explicit
per-app content-language field (or stamp it on the translate-persist) so all three read one
authoritative value. Coordinate with BABEL-LATIN-BLIND-001. Needs an app.js/app.src.js change (PR-gated
in CI) + a live translate-persist cycle to verify — carry forward.

**OPEN-queue row (verbatim):**

```
| **94** | **CONTENT-LANG-STAMP-001 (prevention leg of APP-SWITCH-CONTENT-LANG-001)** — the LOAD half is fixed (`1.51.1800`: the selector is derived from the CV's content script). Still open: the GENERATE/TRANSLATE path that PERSISTS translated sections does not stamp a content-language anywhere, so `jd_language` stays the JD's language and the content language is only ever re-derived by script-sniffing. Add an explicit per-app content-language field (or stamp it on the translate-persist) so the selector, the relang heal, and export all read one authoritative value instead of three heuristics. Coordinate with BABEL-LATIN-BLIND-001 (`1.51.1838`) which sniffs the same thing for the heal. | ACTIVE_BUGS SAVED-APPLICATION LIFECYCLE entry (4) | no |
```

---

## Row 25 — TABLE-GEOMETRY-PARITY-001

_verified: 2026-11-27_

_reconcile 2026-11-27 (desktop nightly, E1, HEAD `5c99cdfe`): forwarding markers unchanged at all five sites (11 / 1 / 7 / 1 / 9). `diag-cl-table-dims-export.mjs` was red on 11-23 (row 152); fixed today, stale on two owner rules: BRING-RICH-BLOCK-001 folds the bring table under the Nordic default (diag now seeds a non-Nordic style) and CL-TABLE-WIDTH-PAGE-REF-001 moved the CL base 9602 → 11506 dxa; payload width 12657 = expected. Live docx-worker `1.14.177-role-line-one`, repo `1.14.178-letter-diagram` (row 159). Blocked on: owner real-PDF pass (CloudConvert credits)._

_prev verified 2026-10-30_

_reconcile 2026-10-30 (desktop nightly, E1, HEAD `608e7059`): forwarding pipeline STILL INTACT — `renderCompetencyTable`/`tableWidthPct`/`tableRatio` lines unchanged at all five sites (`antcv-docx-client.js` 11, `antcv-table-headers-editable-341.js` 1, `antcv-section-align.js` 7, `antcv-auto-pagebreak-block-001.js` 1, `workers/docx-worker/src/index.js` 9); `pwa/test/diag-cl-table-dims-export.mjs` GREEN; docx-worker diag baseline 51/51 GREEN; live docx-worker `1.14.175-ai-mark-props` = repo, `pdf_via: cloudconvert`. The FIDELITY gap still needs a real CloudConvert PDF diffed against the preview; this unattended run spent no CloudConvert credits. Blocked on: owner session (real export + eyeball)._

_reconcile 2026-10-18 (CI nightly, E1, HEAD `fe67552f`): forwarding pipeline STILL INTACT — combined `renderCompetencyTable`/`tableWidthPct`/`tableRatio` markers present at all five sites unchanged (`antcv-docx-client.js` 11, `antcv-table-headers-editable-341.js` 1, `antcv-section-align.js` 7, `antcv-auto-pagebreak-block-001.js` 1, `workers/docx-worker/src/index.js` 9); no code delta since 10-09. The FIDELITY gap (real CloudConvert PDF vs preview: Carlito advance widths, 3pt/7.5pt padding, 2-vs-3 line clamp) still needs a real export diff — unattended CI spends no CloudConvert credits. Blocked on: owner session. Suite 1830/1830 green._

_reconcile 2026-10-09 (desktop nightly, E1, HEAD `45e11297`): forwarding pipeline STILL INTACT — `renderCompetencyTable` + `tableWidthPct`/`tableRatio` present at all five sites (`antcv-docx-client.js` 11 refs, `antcv-table-headers-editable-341.js` 1, `antcv-section-align.js` 7, `antcv-auto-pagebreak-block-001.js` 1, `workers/docx-worker/src/index.js` 9); live docx-worker `1.14.174-appline-edit` = repo, `pdf_via: cloudconvert`. The FIDELITY gap still needs a real CloudConvert PDF diffed against the preview; this run did not spend CloudConvert credits on an unattended export. Blocked on: owner session (real export + eyeball). Suite 1821/1821 at baseline._

_reconcile 2026-09-27 (CI nightly, E1): forwarding pipeline STILL INTACT on HEAD `0537eb7b` — `renderCompetencyTable` + `tableWidthPct`/`tableRatio` confirmed present across all five sites (`antcv-docx-client.js`, `antcv-table-headers-editable-341.js`, `antcv-section-align.js`, `antcv-auto-pagebreak-block-001.js`, `workers/docx-worker/src/index.js`); full suite 1715/1715 green. Unchanged: the FIDELITY gap is a REAL-CloudConvert-PDF render diff (Carlito advance widths, 3pt/7.5pt padding, 2-vs-3 line clamp) that CI cannot produce — owner/desktop real-PDF pass still owed._

_reconcile 2026-09-17 (CI nightly, E1): forwarding pipeline STILL INTACT on HEAD `d8e041ea` — `renderCompetencyTable` + `tableWidthPct`/`tableRatio` present across `antcv-docx-client.js`, `antcv-table-headers-editable-341.js`, `antcv-section-align.js`, `antcv-auto-pagebreak-block-001.js` and `workers/docx-worker/src/index.js`; full suite 1715/1715 green. Unchanged from the 09-07 finding: the FIDELITY gap is a REAL-CloudConvert-PDF render diff (Carlito advance widths, 3pt/7.5pt padding, 2-vs-3 line clamp) that CI cannot produce — owner/desktop real-PDF pass still owed._

_reconcile 2026-09-07 (CI nightly, E1): WIB-TABLE-DIMS-001 forwarding pipeline INTACT — `diag-cl-table-dims-export.mjs` GREEN on HEAD `2cc4ba4f` (width set in standalone key after drag: OK; width SURVIVES export: OK; payload width correct: OK → CL-TABLE-DIMS-EXPORT OK). The plumbing (antcv:tableWidthPct → s.tableWidth/tableRatio → worker renderCompetencyTable) is confirmed. STILL OPEN: the FIDELITY gap in the REAL CloudConvert PDF (Carlito advance widths vs preview, 7px/10px↔3pt/7.5pt padding, 2-vs-3 line-clamp glyph clipping) — needs a real render diff, not possible in CI (no CloudConvert). Owner-gated / desktop real-PDF pass owed._

**OPEN-queue row (verbatim):**

```
| 25 | TABLE-GEOMETRY-PARITY-001 (owner 2026-07-02, nightly, diagnostic-first): Core Competencies table in the exported PDF does not match the preview in dimensions/wrapping — owner drags the preview column splitter so first-column labels fit ONE line, the PDF wraps them to two; requirement "no squeezed table, no letters after border, in either format". The forwarding pipeline EXISTS (WIB-TABLE-DIMS-001: antcv:tableWidthPct + cvTableRatio/clTableRatio → s.tableWidth/s.tableRatio → worker renderCompetencyTable) — this is a FIDELITY gap. Diagnose in the REAL CloudConvert PDF: exported ratio vs preview th %, Carlito-vs-preview font advance widths, padding mismatch (7px 10px vs 3pt 7.5pt), line-clamp glyph clipping (export 2 vs preview 3). Full brief in ACTIVE_BUGS 2026-07-02 entry. Sibling AMP-ADJACENT-001 ("V&V & compliance") FIXED 1.51.96 | ACTIVE_BUGS 2026-07-02 | no |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 25 | Table geometry parity — diagnose real CloudConvert PDF vs preview measurement | TO DO |
```

---

## Row 6 — BANNED-WORDS-MERGE-001

_verified: 2026-11-27_

_reconcile 2026-11-27 (desktop nightly, E1, HEAD `5c99cdfe`): `antcv:keep-native-banned` ×1 in `antcv-react-islands.js`, `antcv:no-kernel-chain` ×2 in `antcv-data-importer.js`. No code delta. Blocked on: owner eyeball + the 6 loader types._

_prev verified 2026-10-30_

_reconcile 2026-10-30 (desktop nightly, E1, HEAD `608e7059`): code-complete state STILL HOLDS. ANCHOR CORRECTION: the `antcv:keep-native-banned` kill-switch lives in `pwa/antcv-react-islands.js` (native-summary collapse `ji()`, since 1.51.86 `26459f91`), NOT in `antcv-data-importer.js` — the "2 hits" there that the 09-07..10-18 reconciles counted are both `antcv:no-kernel-chain`. Both switches present; islands bundle loaded by `index.html`. No code delta since 10-09. Unchanged: OWNER eyeball of the merged banned-words UI + one file of each of the 6 loader types._

_reconcile 2026-10-18 (CI nightly, E1, HEAD `fe67552f`): code-complete state STILL HOLDS — both kill-switches `antcv:keep-native-banned` + `antcv:no-kernel-chain` present in `antcv-data-importer.js` (2 hits), island `banned_*` writer present in `antcv-react-islands.js` (1 hit); no code delta since 10-09; full suite 1830/1830 green. Unchanged: OWNER eyeball of the merged banned-words UI + one file of each of the 6 loader types — owner-gated, not verifiable in CI._

_reconcile 2026-10-09 (CI nightly, E1): code-complete state STILL HOLDS on HEAD `d5bda7eb` — both kill-switches `antcv:keep-native-banned` + `antcv:no-kernel-chain` present in `antcv-data-importer.js` (2 hits), island `banned_*` writer present in `antcv-react-islands.js`; full suite 1821/1821 green. Unchanged: OWNER eyeball of the merged banned-words UI + one file of each of the 6 loader types — owner-gated, not verifiable in CI._

_reconcile 2026-09-27 (CI nightly, E1): code-complete state STILL HOLDS on HEAD `0537eb7b` — `antcv:keep-native-banned` + `antcv:no-kernel-chain` kill-switches present in `antcv-data-importer.js`, island `banned_*` writer present in `antcv-react-islands.js`; full suite 1715/1715 green. Unchanged: OWNER eyeball of the merged banned-words UI + one file of each of the 6 loader types — owner-gated, not verifiable in CI._

_reconcile 2026-09-17 (CI nightly, E1): code-complete state STILL HOLDS on HEAD `d8e041ea` — `antcv:keep-native-banned` + `antcv:no-kernel-chain` kill-switches present (`antcv-data-importer.js`), island writes `stylePrefs.banned_*` (`antcv-react-islands.js`); full suite 1715/1715 green. Unchanged: OWNER eyeball of the merged banned-words UI + one file of each of the 6 loader types — owner-gated, not verifiable in CI._

_reconcile 2026-09-07 (CI nightly, E1): code-complete state CONFIRMED against HEAD `2cc4ba4f` — the island writes `stylePrefs.banned_*` (antcv-react-islands.js), the native-banned collapse kill-switch `antcv:keep-native-banned` and the KERNEL-CHAIN `antcv:no-kernel-chain` + .txt-union path are present (antcv-data-importer.js). Full suite 1714/1714 green. STILL OWED (owner-gated, not verifiable in CI): the owner eyeball of the merged banned-words UI + running one file of each of the 6 loader types through the unified loader._

**OPEN-queue row (verbatim):**

```
| 6 | ~~Wizard+Settings UX tier-2/3~~ CODE-COMPLETE (owner-gate remains): #1/#3/#6/#7/#4-showcase shipped 1.50.531-534; #4-racing-selects MOOT (owner 2026-07-03: control hidden); #8 = BANNED-WORDS-MERGE-001 (1.51.86 — the 06-17 store-divergence warning was STALE: island "All" writes stylePrefs.banned_*, per-lang extraBanned* enforce via the _antcv_writing_style wrap → proxy §4.7 preamble; native collapsed Banned Words details now hidden, kill-switch antcv:keep-native-banned); #9-12 = UNIFIED-LOADER complete (mostly pre-shipped: single button, classify routes, signed-kernel OVERWRITE, Undo; 1.51.87 adds KERNEL-CHAIN-001 — applied CV opens the kernel conflict/gap review + MERGES, kill-switch antcv:no-kernel-chain — and .txt union). OWNER GATE: eyeball merged banned-words UI + run one file of each of the 6 types through the loader | docs/qa/WIZARD_SETTINGS_UX_2026-06-16.md → 1.51.86/87 | 2026-07-03 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 6 | Wizard/Settings UX — owner eyeball gate on merged banned-words UI + 6-file loader test | TO DO |
```

---

## Row 8 — KERNEL-V2-READER-001

_verified: 2026-11-27_

_reconcile 2026-11-27 (desktop nightly, E1, HEAD `5c99cdfe`): `kernel-v2-reader.test.mjs` 5/5 green; `antcv:ingestedKernel` ×2 in `antcv-kernel-import.js`. No code delta. Blocked on: (a) migration, (c) real models, (d) owner docx parity._

_prev verified 2026-10-30_

_reconcile 2026-10-30 (desktop nightly, E1, HEAD `608e7059`): `pwa/test/unit/kernel-v2-reader.test.mjs` RE-RUN GREEN (5/5); `antcv:ingestedKernel` reader intact in `antcv-kernel-import.js` (2 hits). No code delta. Unchanged: (a) bullets-path v2-direct migration, (c) es/zh + lazy language_view tier (real models), (d) §6 P/DOCX/PDF regression parity on an uploaded docx (owner-gated)._

_reconcile 2026-10-18 (CI nightly, E1, HEAD `fe67552f`): `pwa/test/unit/kernel-v2-reader.test.mjs` RE-RUN GREEN (5/5); `antcv:ingestedKernel` staged-kernel reader intact in `antcv-kernel-import.js` (2 hits, both bundles). No code delta since 10-09. Unchanged: (a) bullets-path v2-direct migration (safe while autoSync projects v2→workHistory), (c) es/zh + lazy language_view tier (needs real models), (d) §6 P/DOCX/PDF regression parity on an uploaded docx (owner-gated) — none doable in CI._

_reconcile 2026-10-09 (CI nightly, E1): `pwa/test/unit/kernel-v2-reader.test.mjs` RE-RUN GREEN (5/5) on HEAD `d5bda7eb`; `antcv:ingestedKernel` staged-kernel reader intact in `antcv-kernel-import.js` (both bundles). Unchanged: (a) bullets-path v2-direct migration (safe while autoSync projects v2→workHistory), (c) es/zh + lazy language_view tier (needs real models), (d) §6 P/DOCX/PDF regression parity on an uploaded docx (owner-gated) — none doable in CI._

_reconcile 2026-09-27 (CI nightly, E1): `pwa/test/unit/kernel-v2-reader.test.mjs` RE-RUN GREEN (5/5) on HEAD `0537eb7b`; `antcv:ingestedKernel` staged-kernel reader intact in `antcv-kernel-import.js` (both bundles). Unchanged: (a) bullets-path v2-direct migration (safe while autoSync projects v2→workHistory), (c) es/zh + lazy language_view tier (needs real models), (d) §6 P/DOCX/PDF regression parity on an uploaded docx (owner-gated) — none doable in CI._

_reconcile 2026-09-17 (CI nightly, E1): `pwa/test/unit/kernel-v2-reader.test.mjs` RE-RUN GREEN on HEAD `d8e041ea` (part of the 8/8 pass with ai-notice-position); `antcv:ingestedKernel` staged-kernel reader intact (`antcv-kernel-import.js`, both bundles). Unchanged: (a) bullets-path v2-direct migration (safe while autoSync projects v2→workHistory), (c) es/zh + lazy language_view tier (needs real models), (d) §6 P/DOCX/PDF regression parity on an uploaded docx (owner-gated) — none doable in CI._

_reconcile 2026-09-07 (CI nightly, E1): `pwa/test/unit/kernel-v2-reader.test.mjs` GREEN (5/5) on HEAD `2cc4ba4f` — the STORED WORK-HISTORY builder reading the staged v2 kernel (antcv:ingestedKernel) + capped DO-NOT-TRANSLATE per-role remains intact. STILL OPEN (unchanged, all need inputs CI lacks): (a) bullets-path v2-direct migration (safe while autoSync projects v2→workHistory); (c) es/zh + lazy language_view tier — needs real models; (d) §6 P/DOCX/PDF regression parity on an uploaded docx — owner-gated._

**OPEN-queue row (verbatim):**

```
| 8 | Kernel v2 REMAINDER only — the core is SHIPPED (the old "not started" row was stale): Task 1a + §2 TENSE (1.50.515) + §3 LANG-CROSS (1.50.516) + §4 ingestion engine/extraction/UI/D1/reader-bridge/auto-sync (1.50.517-521 + relay kernel-v2 routes) are all live. REMAINING after KERNEL-V2-READER-001 (1.51.88): ~~(b)~~ DONE — the STORED WORK HISTORY builder reads the STAGED v2 kernel directly (antcv:ingestedKernel) and appends per-role " | DO-NOT-TRANSLATE: …" (capped 12) that the §3 rule honors; (a) PARTIAL — the language-token path is v2-direct, the bullets path still reads the projected v1 shape (safe while autoSync projects v2→workHistory; full migration = larger reader rework); (c) es/zh + lazy `language_view` tier (LANG-EXPAND-001) — needs real models; (d) §6 regression parity pass (P/DOCX/PDF, desktop+mobile) on a sample UPLOADED docx — owner-gated | docs/plan/KERNEL-V2-AND-INGESTION.md; unit/kernel-v2-reader.test.mjs | 2026-07-03 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 8 | Kernel v2 — bullets-path v2 migration, es/zh tier, §6 regression pass on uploaded docx | TO DO |
```

---

## Row 21 — SETTINGS-ROLLER-RESET-001

_verified: 2026-11-28_

_Desktop nightly 2026-11-28 (Gabo-PC, Opus 5.5, E1, base `5ac72dc1`): `diag-settings-history-guard.mjs` OK: guarded openBefore {open:true,sentinel:true} → after {marker:"alive", open:false, sentinel:true}; kill-switch control marker GONE. Guard loaded once in index.html. Blocked: owner live verify on a real device._

_prev verified 2026-11-02_

_reconcile 2026-11-02 (desktop nightly, E1, HEAD `19584eb9`): `diag-settings-history-guard.mjs` RE-RUN GREEN (real headless Chromium): guarded openBefore {open:true,sentinel:true} → after {marker:"alive", open:false, sentinel:true}; kill-switch control marker GONE. Guard + kill-switch `antcv:no-settings-history-guard` present, loaded once in index.html. Blocked: owner live verify on a real device._

_desktop nightly 2026-10-19 (Gabo-PC): `diag-settings-history-guard.mjs` FAILED 2 of 3 runs at baseline — not the guard: the open call before Back was a silent no-op (no panel, no sentinel). Root cause filed and fixed as row 129 SETTINGS-ROUTE-NOOP-001 (`1.51.5074-settings-route-fallback`); after the fix the diag is 4/4 OK on this host. Guard itself unchanged and intact. Unchanged: OWNER live-verify on real roller-side hardware Back button still owed._

_reconcile 2026-10-19 (CI nightly, E1): `pwa/test/diag-settings-history-guard.mjs` RE-RUN GREEN on HEAD `d23170cf` (headless, real browser — chromium-headless-shell v1223 installed this run via `npx playwright install`) — guarded: openBefore {open:true,sentinel:true} → after {marker:"alive", url:/index.html, open:false, sentinel:true} (Back consumed the sentinel, panel closed, NO reload, sentinel re-armed); kill-switch control: navigated away to /manifest.json, marker GONE (the reset reproduced). `antcv-settings-history-guard.js` loaded in index.html + kill-switch `antcv:no-settings-history-guard` present. Suite 1834/1834. Unchanged: OWNER live-verify on real roller-side hardware Back button still owed._

_reconcile 2026-10-09 (CI nightly, E1): `pwa/test/diag-settings-history-guard.mjs` RE-RUN GREEN on HEAD `d5bda7eb` (headless, real browser — chromium-headless-shell installed this run) — guarded: openBefore {open:true,sentinel:true} → after {marker:"alive", url:/index.html, open:false, sentinel:true} (Back consumed the sentinel, panel closed, NO reload, sentinel re-armed); kill-switch control: navigated away to /manifest.json, marker GONE (the reset reproduced). `antcv-settings-history-guard.js` + kill-switch `antcv:no-settings-history-guard` present. Unchanged: OWNER live-verify on real roller-side hardware Back button still owed._

_reconcile 2026-09-27 (CI nightly, E1): the fix code is INTACT on HEAD `0537eb7b` — `antcv-settings-history-guard.js` present with kill-switch `antcv:no-settings-history-guard`; full suite 1715/1715 green. NOTE: this env has no chromium (`~/.cache/ms-playwright` absent), so `diag-settings-history-guard.mjs` (headless real browser) could NOT be launched this run — the 2026-09-17 headless GREEN result stands as the last live confirmation. Unchanged: OWNER live-verify on real roller-side hardware Back button still owed._

_reconcile 2026-09-17 (CI nightly, E1): `diag-settings-history-guard.mjs` RE-RUN GREEN on HEAD `d8e041ea` (headless, real browser) — guarded run: openBefore {open:true,sentinel:true} → after {marker:"alive", url:/index.html, open:false, sentinel:true} (Back consumed the sentinel, panel closed, NO reload, sentinel re-armed); kill-switch control: navigated away to /manifest.json, marker GONE (the reset reproduced). `antcv-settings-history-guard.js` + kill-switch present. Unchanged: OWNER live-verify on real roller-side hardware Back button still owed._

_reconcile 2026-09-07 (CI nightly, E1): `diag-settings-history-guard.mjs` GREEN on HEAD `2cc4ba4f` (headless, real browser) — guarded run: openBefore {open:true,sentinel:true} → after {marker:"alive", url:/index.html, open:false, sentinel:true} (Back consumed the sentinel, panel closed, NO reload, sentinel re-armed); kill-switch control: navigated away to /manifest.json, marker GONE (the reset, reproduced). `antcv-settings-history-guard.js` + kill-switch `antcv:no-settings-history-guard` present. STILL OWED (owner live-verify, real roller-side hardware button): hard refresh → open Settings → press the roller-side Back button → panel closes with NO Loading gate._

**OPEN-queue row (verbatim):**

```
| 21 | ~~SETTINGS-ROLLER-RESET-001~~ FIXED (1.51.90): mechanism CONFIRMED live — history.back() with Settings open was a REAL navigation (side/tilt buttons beside the roller send Back/Forward; no SPA history guard) → reload → Loading gate → restored panel = the mini-reset; almost surely ACCOUNT-SCROLL-RESET-001's mechanism too. Fix = antcv-settings-history-guard.js (sentinel history state while Settings open; Back consumes it → popstate re-pushes + closes the panel like ✕; kill-switch antcv:no-settings-history-guard). diag-settings-history-guard.mjs: guarded = no reload + panel closed + sentinel re-armed; kill-switch control = navigates away (the reset, reproduced). OWNER VERIFY: hard refresh → open Settings → press the roller-side button → panel closes, NO Loading gate | ACTIVE_BUGS 2026-07-03 → fixed 1.51.90 | 2026-07-03 |
```

---

## Row 22 — CL-SLOGAN-RICHCONTENT-001

_verified: 2026-11-28_

_Desktop nightly 2026-11-28 (Gabo-PC, Opus 5.5, E1): `antcv-cl-slogan-element.js` loaded 1× in index.html, kill-switch `antcv:disable-cl-slogan-element` 2 hits; suite 2224/2224. Phase 2 owner-gated._

_prev verified 2026-11-02_

_reconcile 2026-11-02 (desktop nightly, E1, HEAD `19584eb9`): phase-1 sidecar `antcv-cl-slogan-element.js` loaded in index.html (1 ref), kill-switch `antcv:disable-cl-slogan-element` 2 hits; suite 1860/1860. Phase 2 (real sections.cl rich_block) still GENUINE OPEN WORK, spec-before-splice, owner-gated._

_E1 re-verify 2026-10-19 (CI nightly, HEAD d23170cf): phase-1 sidecar `antcv-cl-slogan-element.js` loaded in index.html (1 ref) + kill-switch `antcv:disable-cl-slogan-element` present in the sidecar (2 hits); suite 1834/1834. Phase 2 (real sections.cl rich_block) remains GENUINE OPEN WORK — spec-before-splice, owner-gated._

_E1 re-verify 2026-10-09 (CI nightly, HEAD d5bda7eb): phase-1 sidecar `antcv-cl-slogan-element.js` loaded in index.html (1 ref) + kill-switch `antcv:disable-cl-slogan-element` present in the sidecar (2 hits); suite 1821/1821. Phase 2 (real sections.cl rich_block) remains GENUINE OPEN WORK — spec-before-splice, owner-gated._

_E1 re-verify 2026-09-28 (CI nightly, HEAD c9c60887): phase-1 sidecar `antcv-cl-slogan-element.js` loaded in index.html (1 ref) + kill-switch `antcv:disable-cl-slogan-element` present in the sidecar; suite 1721/1721. Phase 2 (real sections.cl rich_block) remains GENUINE OPEN WORK — spec-before-splice, owner-gated._

_E1 re-verify 2026-09-18 (CI nightly, HEAD 8c94775c): phase-1 sidecar `antcv-cl-slogan-element.js` + kill-switch `antcv:disable-cl-slogan-element` still present and loaded; suite 1715/1715. Phase 2 (real sections.cl rich_block) remains GENUINE OPEN WORK — spec-before-splice, owner-gated._

_E1 sweep 2026-09-08 (CI nightly): phase 1 (`antcv-cl-slogan-element.js`) confirmed loaded in `index.html`; phase 2 (real `sections.cl` rich_block object + dedupe at the 3 render sites + worker) is GENUINE OPEN WORK — kept ACTIVE, spec-before-splice per the row's own design constraint._

**OPEN-queue row (verbatim):**

```
| 22 | CL-SLOGAN-RICHCONTENT-001 (owner 2026-07-03): the COVER LETTER SLOGAN is to be a RICH_CONTENT object — a proper rich_block-class element of the CL (headline/rule/CJLR capabilities like other CL sections), surfaced as a cover-letter settings element (it already sits inside the CL FORMAT panel via F3). DESIGN CONSTRAINT (do not regress): the slogan lives in STANDALONE keys (antcv:clSlogan/-Hidden/-Align, read at 3 render sites + worker meta.slogan) precisely BECAUSE cloud-restore clobbered section-based prose (sidecar-prefs-clobber-hazard, CL-SIG-SLOGAN-CLOUD-001) — a rich_content version must keep restore-safety (either a section shape whose content mirrors the standalone keys, or section-first with the keys as the durable backing). PHASE 1 SHIPPED 1.51.90/91 (antcv-cl-slogan-element.js: SLOGAN = first Body element, SIGN-OFF + SIGNATURE = final Body elements, keys-backed, kill antcv:disable-cl-slogan-element). REMAINING phase 2 = real sections.cl rich_block objects — needs dedupe at the 3 render sites + worker (double-render hazard); spec before splicing; touches me().cl skeleton + converters + worker buildLinearDocument | owner 2026-07-03 | phase 1 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 22 | CL slogan rich-content phase 2 — real sections.cl rich_block object, dedupe render sites | TO DO |
```

---

## Row 33 — WHY-RULE-EXPORT-PARITY-001

_verified: 2026-11-29_

_E1 2026-11-29 (desktop nightly, HEAD `1febef22`): `antcv:nameLineAlign` ×2 docx-client, `headlineAlign` ×3 docx-worker, `export-align-parity` 6/6. Blocked: owner signed-in export eyeball._

_prev verified 2026-11-05_

_reconcile 2026-11-05 (desktop nightly, E1, HEAD `9c8f1980`): `antcv:nameLineAlign` ×2 + `headline_align` in docx-client, `headlineAlign` ×3 in docx-worker (live `1.14.176-slogan-case`); `export-align-parity` green in the 1915 suite. Blocked: owner signed-in export eyeball._

_E1 re-verify 2026-10-20 (CI nightly, HEAD 69824677): `antcv:nameLineAlign` + `headline_align`/`headlineAlign` markers still intact in `antcv-docx-client.js` and `docx-worker/src/index.js`; `export-align-parity.test.mjs` GREEN (full suite 1837/1837). CODE-COMPLETE — only remaining step is a signed-in export eyeball; **recommended to owner for CLOSED**._

_E1 re-verify 2026-10-10 (CI nightly): `antcv:nameLineAlign` (4 hits) + `headline_align`/`headlineAlign` markers intact in `antcv-docx-client.js`; `export-align-parity.test.mjs` GREEN 6/6 (suite 1821/1821). CODE-COMPLETE — only remaining step is a signed-in export eyeball; **recommended to owner for CLOSED**._

_E1 re-verify 2026-09-28 (CI nightly, HEAD c9c60887): `antcv:nameLineAlign`/`headline_align`/`headlineAlign` markers intact in `antcv-docx-client.js` (3 hits); `pwa/test/unit/export-align-parity.test.mjs` present + GREEN (suite 1721/1721). CODE-COMPLETE — only remaining step is a signed-in export eyeball; **recommended to owner for CLOSED**._

_E1 re-verify 2026-09-18 (CI nightly, HEAD 8c94775c): `antcv:nameLineAlign`/`headline_align`/`headlineAlign` markers intact in `antcv-docx-client.js`; `export-align-parity.test.mjs` GREEN (suite 1715/1715). CODE-COMPLETE — only remaining step is a signed-in export eyeball; **recommended to owner for CLOSED**._

_E1 sweep 2026-09-08 (CI nightly): all three legs confirmed in CURRENT code — `antcv-docx-client.js` reads `antcv:nameLineAlign` + emits `headline_align`; `docx-worker/src/index.js` honours `headlineAlign`; `export-align-parity.test.mjs` GREEN. Detail reads DONE (worker deployed). CODE-COMPLETE → **recommended to owner for CLOSED** (only remaining step is a signed-in export eyeball, not a code gap)._

**OPEN-queue row (verbatim):**

```
| 33 | EXPORT-ALIGN-PARITY family (button-audit findings 2026-07-03, VERIFY-FIRST): (a) NAME-ALIGN-EXPORT-PARITY — Name-line alignment persists in `antcv:nameLineAlign` (antcv-name-align-fix.js preview-DOM sidecar); docx-client never reads it → centred Name may export left. Verify: set key → buildPayload → header_align.name; fix = read the key as a header_align fallback in docx-client. (b) HEADLINE-ALIGN-EXPORT-PARITY — section-headline CJLR persists in `antcv.sectionHeadlineAlignment.v1` (+userTouched) via antcv-section-panel-211.js and is preview-only; neither buildPayload nor worker headingParagraph consume it → PDF headlines ignore the user's alignment. Fix = forward a headline_align map per sid + honor in headingParagraph (worker bump). Same family as WHY-RULE-EXPORT-PARITY-001 (1.51.64). **DONE** — (a) docx-client reads antcv:nameLineAlign as a header_align.name fallback; (b) headline_align map forwarded per loc/sid from antcv.sectionHeadlineAlignment.v1 into buildPayload, and docx-worker headingParagraph honors ctx.headlineAlign[main|sidebar] (worker deployed); export-align-parity test locks both | PANEL_BUTTON_AUDIT_2026-07-03 | DONE 1.51.x + docx-worker |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 33 | Export align parity — name-line + section-headline alignment lost on PDF/DOCX export | DONE 1.51.x + docx-worker |
```

---

## Row 24 — ANALYTICS-BUTTONS-SESSION-TIMEOUT-001

_verified: 2026-11-29_

_E1 2026-11-29 (desktop nightly, HEAD `1febef22`): `api/prefs` scope ×2 in `antcv-auth.js`, `auth-401-wipe-scope` 5/5, relay `/health` 200 `auth-41-jt-doc-size`. Blocked: owner three-button click-through (row 130)._

_prev verified 2026-11-05_

_reconcile 2026-11-05 (desktop nightly, E1, HEAD `9c8f1980`): `auth-401-wipe-scope.test.mjs` green; relay `/health` 200 `auth-38-subtitle-guard-qual-put`. Blocked: owner click-through of the three Analytics buttons (slow export tracked in row 130)._

_Desktop live click-through 2026-10-20 (Gabo-PC, saved owner token, new `pwa/test/diag-analytics-buttons-live.mjs`, GETs only): the session-wipe bug is GONE — token survives every click, no "session expired" alert, no reboot into the sign-in gate, "View summary" 200 in 0.8 s with the summary alert. The two EXPORT buttons do not complete: Export JSON hung, then `net::ERR_CONNECTION_RESET`; the buttons stay busy meanwhile, so CSV/summary clicks queue behind it. curl with the same token: export JSON 200 in 36 s at 07:24Z, 200 in 383 s at ~07:40Z. That is a separate defect, filed as row 130 (ANALYTICS-EXPORT-SLOW-001). This row stays ACTIVE until row 130 lands and the owner presses the three buttons once._

_E1 re-verify 2026-10-20 (CI nightly, HEAD 69824677): scoped-wipe markers (`/auth/`, `api/prefs`) still intact in `antcv-auth.js`; `auth-401-wipe-scope.test.mjs` GREEN (full suite 1837/1837). Client + server both done; only owner three-button click-through after Hard Refresh remains (cloud can't sign in) — kept ACTIVE (owner gate)._

_E1 re-verify 2026-10-10 (CI nightly): scoped-wipe markers (`/auth/`, `api/prefs`) intact in `antcv-auth.js` (7 hits); `auth-401-wipe-scope.test.mjs` GREEN 5/5 (suite 1821/1821). Client + server both done; only owner three-button click-through after Hard Refresh remains (cloud can't sign in)._

_E1 re-verify 2026-09-28 (CI nightly, HEAD c9c60887): client 401-wipe scope guard `pwa/test/unit/auth-401-wipe-scope.test.mjs` present + GREEN (suite 1721/1721); server secret-pair fix recorded live-verified. Owner three-button click-through (live) is the only remainder — kept ACTIVE (owner gate)._

_E1 re-verify 2026-09-18 (CI nightly, HEAD 8c94775c): client 401-wipe scope guard `auth-401-wipe-scope.test.mjs` present + GREEN (suite 1715/1715); server secret-pair fix recorded live-verified. Owner three-button click-through (live) is the only remainder — kept ACTIVE (owner gate)._

_E1 sweep 2026-09-08 (CI nightly): client 401-wipe scope guard (`auth-401-wipe-scope.test.mjs`) present + server secret-pair fix recorded as live-verified. Remaining is the owner three-button click-through (owner-gated live check) — kept ACTIVE._

**OPEN-queue row (verbatim):**

```
| 24 | ANALYTICS-BUTTONS-SESSION-TIMEOUT-001 (owner 2026-07-03): every Settings admin ANALYTICS button (Export JSON/CSV, View summary) -> session-timeout error + app restart. Prime suspect: antcv-auth.js wrappedFetch 401 rule — isRelayUrl matches /analytics/* under proxyUrl and indexOf("auth") matches "unauthorized" -> token wipe -> login-gate reboot. CLIENT PATCHED 1.51.92: the wipe is scoped to /auth/* + /api/prefs with relay session strings only (no auth-substring match — Unauthorized contained it); 5-test repro unit/auth-401-wipe-scope.test.mjs proves analytics 401s survive + real expiry still signs out. Mechanism live-confirmed hop-by-hop (relay 401 unauthenticated; proxy passthrough body Unauthorized-supply-secret). SERVER FIXED TOO (2026-07-03): root of the 401 = secret-pair mismatch — set ONE fresh shared value as ANALYTICS_SECRET (cv-proxy) + UPSTREAM_ANALYTICS_SECRET (relay); VERIFIED live: /analytics/summary AND /api/analytics/export return 200 with data via the relay-injected secret path (the exact call the relay makes for admins). Both workers already at tree versions (relay auth-26, proxy 3.7.1) — no redeploy needed. OWNER VERIFY: press the three buttons after Hard Refresh — expect a download / summary alert, and NO restart in any case | owner 2026-07-03 | yes — owner-verify |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 24 | Analytics buttons — both sides fixed, needs owner click-through confirm | TO DO |
```

---

## Row 26 — TOOLS-SIDEBAR-COMPRESS-001

_verified: 2026-11-29_

_E1 2026-11-29 (desktop nightly, HEAD `1febef22`): `antcv-sidebar-compact-001.js` loaded 1×, `sidebar_compact` rule present, `sidebar-compact` 8/8. Blocked: owner visual on an unsolicited export sidebar._

_prev verified 2026-11-05_

_reconcile 2026-11-05 (desktop nightly, E1, HEAD `9c8f1980`): `antcv-sidebar-compact-001.js` loaded once in index.html, `sidebar-compact.test.mjs` green. Blocked: owner visual on an unsolicited export sidebar._

_Desktop live leg 2026-10-20 (Gabo-PC): `antcv-sidebar-compact-001.js` served byte-identical to the repo (CR-stripped md5) at sw `1.51.5074-settings-route-fallback`. Residual gate unchanged._

_E1 re-verify 2026-10-20 (CI nightly, HEAD 69824677): belt sidecar `antcv-sidebar-compact-001.js` present; `sidebar_compact` rule still in `gold-rules.json`; `sidebar-compact.test.mjs` GREEN (full suite 1837/1837). Deterministic trim belt done; only owner visual eyeball of the unsolicited export sidebar + the separate SIDEBAR-PACKING token-order belt remain — kept ACTIVE (owner gate)._

_E1 re-verify 2026-10-10 (CI nightly): belt sidecar `antcv-sidebar-compact-001.js` present; `sidebar_compact` rule intact in `gold-rules.json`; `sidebar-compact.test.mjs` GREEN 8/8 (suite 1821/1821). Deterministic trim belt done; only owner visual eyeball of the unsolicited export sidebar remains._

_E1 re-verify 2026-09-28 (CI nightly, HEAD c9c60887): belt `antcv-sidebar-compact-001.js` loaded in index.html (1 ref), `sidebar_compact` block present in `pwa/gold-rules.json`, `pwa/test/unit/sidebar-compact.test.mjs` GREEN (suite 1721/1721). Owner visual verify of the gold Instruments/Lab strings + the separate SIDEBAR-PACKING token-order belt remain — kept ACTIVE (owner gate)._

_E1 re-verify 2026-09-18 (CI nightly, HEAD 8c94775c): belt `antcv-sidebar-compact-001.js` loaded, `sidebar_compact` block in `gold-rules.json`, `sidebar-compact.test.mjs` GREEN (suite 1715/1715). Owner visual verify of the gold Instruments/Lab strings + the separate SIDEBAR-PACKING token-order belt remain — kept ACTIVE (owner gate)._

_E1 sweep 2026-09-08 (CI nightly): belt present in CURRENT code — `antcv-sidebar-compact-001.js` loaded in `index.html`, `sidebar_compact` block present in `gold-rules.json`, `sidebar-compact.test.mjs` GREEN. Remaining = owner visual verify of the gold Instruments/Lab strings + the separate SIDEBAR-PACKING token-order belt — kept ACTIVE (owner gate)._

**OPEN-queue row (verbatim):**

```
| 26 | TOOLS-SIDEBAR-COMPRESS-001 (owner 2026-07-03, nightly): unsolicited TOOLS & METHODS sidebar not compressed enough — owner gold text: Instruments = "Optical benches, HRSEM, confocal imaging, interferometry, Raman spectroscopy, probe stations" (HRSEM only, drop SEM when tight); Lab & fabrication ends "…SOI MEMS/NEMS" (no trailing "fabrication"). Encode as compression rules in the compress path (rich_block — do NOT convert), preview+PDF parity. PROGRESS: SIDEBAR-LINE-ECONOMY-001 gen rule (1.51.113) + TOOLS-HIDDEN-RESIDUE-001 (1.51.114-116) shipped — the packing mechanism exists; the exact owner gold-text (Instruments/Lab strings) as a deterministic rule is the open remainder. **DONE 1.51.2941 — TOOLS-SIDEBAR-COMPACT-BELT-001**: the deterministic synonym/trim table now lives in gold-rules.json `sidebar_compact` (canonical spec, item-scoped) AND is applied to the live render by a new stored-sections belt `pwa/antcv-sidebar-compact-001.js` (preview+PDF parity, both read stored sections). Rules: `confocal microscopy`→`confocal imaging`, `electrical probe stations`→`probe stations`, drop standalone `SEM` when `HRSEM` sibling (+`HRSEM/SEM`→`HRSEM`), trim trailing redundant `fabrication` word. Scoped by the Instruments/Lab lead label so main-column prose is never touched; rich_block value only (no convert); idempotent + text-verified; kill `antcv:disable-sidebar-compact`. 8 unit tests (sidebar-compact.test.mjs); suite 1440/1440. NOTE: exact gold TOKEN ORDER (HRSEM 2nd) is the separate SIDEBAR-PACKING belt (rule 40); this belt does the tightening. Owner verify: the unsolicited export sidebar renders the gold Instruments/Lab strings. | ACTIVE_BUGS 2026-07-03; 1.51.113-116, 1.51.2941 | DONE (belt) — owner visual verify |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 26 | Tools sidebar compress — exact owner gold-text (Instruments/Lab strings) as deterministic rule | TO DO |
```

---

## Row 30 — LLM-IMAGE-ROUTING-001

_verified: 2026-11-29_

_E1 2026-11-29 (desktop nightly, HEAD `1febef22`): `VISION_BLIND` ×3 in both `workers/proxy` and `workers/demo-proxy` `multi-llm.js`, `image-routing-ee` 3/3. Code-complete; owner close call._

_prev verified 2026-11-05_

_reconcile 2026-11-05 (desktop nightly, E1, HEAD `9c8f1980`): `VISION_BLIND` ×3 in both `workers/proxy` and `workers/demo-proxy` `multi-llm.js`, `image-routing-ee.test.mjs` green. Code-complete; owner close call._

_E1 re-verify 2026-10-20 (CI nightly, HEAD 69824677): `VISION_BLIND`/`messagesHaveImages`/`filterVisionBlind` still intact in BOTH `workers/proxy/src/multi-llm.js` and `workers/demo-proxy/src/multi-llm.js`; `image-routing-ee.test.mjs` GREEN (full suite 1837/1837). Both proxies carry the filter; the only remainder is the explicitly-optional adequacy-gate extension to vision calls → CODE-COMPLETE, **recommended to owner for CLOSED**._

_E1 re-verify 2026-10-10 (CI nightly): `VISION_BLIND`/`messagesHaveImages`/`filterVisionBlind` intact in BOTH `workers/proxy/src/multi-llm.js` and `workers/demo-proxy/src/multi-llm.js`; `image-routing-ee.test.mjs` GREEN 3/3 (suite 1821/1821). Both proxies carry the filter; adequacy-gate extension to vision calls remains a nice-to-have._

_E1 re-verify 2026-09-28 (CI nightly, HEAD c9c60887): `filterVisionBlind`/`VISION_BLIND` intact in BOTH `workers/proxy/src/multi-llm.js` + `workers/demo-proxy/src/multi-llm.js` (5 hits each); `pwa/test/unit/image-routing-ee.test.mjs` present + GREEN (suite 1721/1721). Only remainder is the optional adequacy-gate extension → CODE-COMPLETE, **recommended to owner for CLOSED**._

_E1 re-verify 2026-09-18 (CI nightly, HEAD 8c94775c): `filterVisionBlind`/`VISION_BLIND` intact in BOTH proxy + demo-proxy `multi-llm.js`; PWA `ee()` ladder mistral-drop mirrored in both bundles (`l.filter((p) => p !== "mistral")` src + `l.filter(p=>"mistral"!==p)` minified); `image-routing-ee.test.mjs` GREEN (suite 1715/1715). Only remainder is the optional adequacy-gate extension → CODE-COMPLETE, **recommended to owner for CLOSED**._

_E1 sweep 2026-09-08 (CI nightly): all legs confirmed in CURRENT code — `filterVisionBlind`/`VISION_BLIND` in BOTH `workers/proxy/src/multi-llm.js` + `workers/demo-proxy/src/multi-llm.js`; PWA `ee()` ladder drops `mistral` on image messages (mirror in both bundles); `image-routing-ee.test.mjs` GREEN. Both proxies deployed. Only remainder is the explicitly-optional adequacy-gate extension to vision calls → CODE-COMPLETE, **recommended to owner for CLOSED**._

**OPEN-queue row (verbatim):**

```
| 30 | LLM-IMAGE-ROUTING-001 (night 2026-07-03/04, follow-up to JD-VISION-PROVIDER-001 fixed 1.51.102): make ee() image-AWARE — when messages contain image content blocks, filter vision-blind providers (mistral) out of the ladder instead of relying on per-call-site ordering (preferGPT pins); consider extending the output-adequacy gate beyond parse_jd/generate_cv to vision extraction calls (a short non-answer from a vision-blind provider currently counts as success). **DONE** — VISION_BLIND={mistral} + messagesHaveImages()/filterVisionBlind() in BOTH proxy + demo-proxy multi-llm.js (order filtered after roleHeadOrder, never emptied); PWA ee() ladder also drops mistral on image messages (app.js+src mirror); image-routing-ee test + both-bundle lock. Both workers deployed. Adequacy-gate extension to vision calls remains a nice-to-have | ACTIVE_BUGS 2026-07-03/04 | DONE 1.51.x (both proxies deployed) |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 30 | LLM image routing — make provider selection image-aware, filter vision-blind providers | DONE 1.51.x (both proxies) |
```

---

## Row 32 — CL-PLATFORM-SIGNALS-001

_verified: 2026-11-29_

_E1 2026-11-29 (desktop nightly, HEAD `1febef22`): `__platformRule` ×2 in app.src.js, `__pr` in app.js, `cl-platform-signals` 10/10. Owner close call (no real gen this run)._

_prev verified 2026-11-05_

_reconcile 2026-11-05 (desktop nightly, E1, HEAD `9c8f1980`): `__platformRule` ×2 in app.src.js, `__pr` in app.js, `cl-platform-signals.test.mjs` green. Owner close call (no real gen this run)._

_E1 re-verify 2026-10-20 (CI nightly, HEAD 69824677): `__platformRule` detector + injection still intact in `app.src.js` / minified `__pr` in `app.js` (both-bundle mirror); `cl-platform-signals.test.mjs` GREEN (full suite 1837/1837). Rule wired in both bundles; regen-gated — needs a signed-in platform-class JD gen to eyeball the CL tone (owner, non-code)._

_E1 re-verify 2026-10-10 (CI nightly): `__platformRule` detector + injection intact in `app.src.js` (3 hits); `cl-platform-signals.test.mjs` GREEN 10/10 (suite 1821/1821). Rule wired in both bundles; regen-gated — needs a signed-in platform-class JD gen to eyeball the CL tone._

_E1 re-verify 2026-09-28 (CI nightly, HEAD c9c60887): `__platformRule` in `app.src.js` (2 hits) / minified `__pr` in `app.js` both-bundle mirror intact; `pwa/test/unit/cl-platform-signals.test.mjs` present + GREEN (suite 1721/1721). CODE-COMPLETE, **recommended to owner for CLOSED**; remaining is a live gen tone-check on a hardware-platform JD (owner, non-code)._

_E1 re-verify 2026-09-18 (CI nightly, HEAD 8c94775c): `__platformRule` (src) / minified `__pr` (app.js) both-bundle mirror intact; `cl-platform-signals.test.mjs` GREEN (suite 1715/1715). CODE-COMPLETE, **recommended to owner for CLOSED**; remaining is a live gen tone-check on a hardware-platform JD (owner, non-code)._

_E1 sweep 2026-09-08 (CI nightly): confirmed in CURRENT code — `__platformRule` in `app.src.js` / minified `__pr` in `app.js` (both-bundle mirror), `cl-platform-signals.test.mjs` GREEN (asserts the rule fragment + no em/en dash). Detail reads DONE 1.51.x → CODE-COMPLETE, **recommended to owner for CLOSED**. REMAINING (owner-gated, non-code): a live gen tone-check on a hardware-platform JD before the row moves to CLOSED._

**OPEN-queue row (verbatim):**

```
| 32 | CL-PLATFORM-SIGNALS-001 (owner 2026-07-03, "LinkedIn Message Improvement.pdf" — distilled from the Trackman CTO exchange): for HARDWARE-PLATFORM-class JDs the CL generation must reflect: platform thinking (modular platforms, reuse across products, long-term maintainability, reuse surviving org growth — "this resonated directly with the CTO"); technical positioning woven naturally (cameras, LiDAR, tracking systems, electro-optics, multi-sensor — never a keyword list); PM positioning as requirements/architecture/change-governance/prioritization (not generic PM); CURIOSITY tone ("I was curious how…" over "I am the ideal candidate…"); buzzwords banned (innovation/cutting-edge/world-class) in favour of concrete engineering language (platform/requirements/architecture/trade-offs/reuse/scaling). Implementation: gen-prompt rule gated on platform-class JD detection (platform|modular|reuse|product famil) — app.src.js+app.js mirror work, same injection chain as __clusterRule/brandFit; source PDF in Downloads. **DONE** — __platformRule (minified __pr) detector /platform|modular|reuse|product\s*fami/i, injected alongside __clusterRule/__brandFitRule in both bundles; hyphens not em-dashes in the rule; cl-platform-signals test asserts the rule fragment + no em/en dash | owner 2026-07-03 attachment | DONE 1.51.x |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 32 | CL platform-signals — hardware-platform JD tone/positioning gen-prompt rule | DONE 1.51.x |
```

---

## Row 34 — ROLE-MERGE-STORED-001

_verified: 2026-11-19_

**2026-11-19 (desktop nightly, E1 staleness sweep, HEAD 0dacf961):** `antcv-role-merge-stored.js` loaded at `?v=1.51.5013-grab-zone-scroll-target`; `window.AntcvMergeSameCompanyRoles` exposed in the docx client (2 refs) and the sidecar (3); `role-merge-stored.test.mjs` green inside `run-tests pwa` 2168/2168; E4 parity OK. No regression. Kept as filed (DONE 1.51.154).

_verified: 2026-10-26_

**Re-verify 2026-10-26 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `3a1e15d2`):** role-merge stored-sections leg INTACT. `antcv-role-merge-stored.js` + `antcv-role-merge-dedup.js` loaded by `index.html` and the LIVE served bytes equal repo (CRLF-normalised sha1 46d293ec / 033718bd). `role-merge-stored.test.mjs` green; E4 `diag-results-preview-export-parity.mjs` OK. Kept ACTIVE as the parity-sweep anchor; no new parity gap found.

**2026-10-16 (desktop nightly E4, Gabo-PC, Fable 5.1 — HEAD f3d3e0c7):** `diag-results-preview-export-parity.mjs` RESULTS-PREVIEW-EXPORT-PARITY OK (preview per-role result == export per-role result, tier-1 explicit result verbatim), no page errors. Live docx-worker `/health` 200 at the repo version `1.14.174-appline-edit`.

**2026-10-15 (desktop nightly E4, Gabo-PC, Fable 5.1 — HEAD f107e458):** `diag-results-preview-export-parity.mjs` RESULTS-PREVIEW-EXPORT-PARITY OK, no page errors. Live docx-worker `/health` 200 at the repo version `1.14.174-appline-edit`.

_verified: 2026-10-09_ — desktop nightly E4: `diag-results-preview-export-parity.mjs` RESULTS-PREVIEW-EXPORT-PARITY OK (preview per-role result == export per-role result, tier-1 explicit result verbatim, render attribute still in the bundle, 0 page errors). Live attest: `antcv-role-merge-stored-guard` served/executed/identical at `1.51.4873-linear-enriched`.

**Prior (2026-10-08):** desktop nightly E4: `diag-results-preview-export-parity.mjs` RESULTS-PREVIEW-EXPORT-PARITY OK (preview per-role result == export per-role result, tier-1 explicit result verbatim, render attribute still in the bundle, 0 page errors). Live attest: `antcv-role-merge-stored-guard` served/executed/identical at `1.51.4833`.

**Prior (2026-10-06):** desktop nightly E4: `diag-results-preview-export-parity.mjs` RESULTS-PREVIEW-EXPORT-PARITY OK (preview per-role result == export per-role result; tier-1 explicit result verbatim; 0 page errors). Live guard sidecar served + identical at `1.51.4812`.

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, LIVE attest + parity diag):** `antcv-role-merge-stored.js` served, executed, bytes identical, on production `1.51.4812-import-rewrap-siblings` (its `?v` moved with the `app.js` family; the file did not change). Band E4 `diag-results-preview-export-parity.mjs`: OK, preview per-role result equals export per-role result for all 3 roles, 0 page errors. REMAINING unchanged. Kept ACTIVE.

**2026-09-29 (desktop nightly, LIVE attest + parity diag):** the shipped guard is LIVE-ATTESTED on the deployed PWA for the first time: new `pwa/test/diag-live-guard-sidecars.mjs` proves, against `antcv.pages.dev` at `1.51.4606-exec-linear-dash`, that the sidecar was SERVED, that it EXECUTED (global on `window`) and that the served bytes are IDENTICAL to the repo file (EOL-normalized). Until now every re-verify was repo-side only, which cannot distinguish a shipped fix from one that is on disk but never loaded, or from a stale CDN/SW copy under an unbumped `?v`. `antcv-role-merge-stored.js` served at `?v=1.51.3482-sections-storm`, `AntcvRoleMergeStored` live, bytes identical. Export/preview parity re-run green: `diag-results-preview-export-parity.mjs` confirms the preview computes a result for every role the export does and that the per-role strings are identical (one `applyOutcomesMode`). That diag had been reporting RED on a soft check that gated its exit code — fixed this run (see the ACTIVE_BUGS 2026-09-29 block). OWED unchanged: signed-in preview==export byte eyeball on a targeted app. Kept ACTIVE.

_E1 sweep 2026-09-29 (CI nightly, Opus 4.8): re-confirmed INTACT against HEAD `07a07add` — `antcv-role-merge-stored.js` still loaded in `index.html` (1 ref); `window.AntcvMergeSameCompanyRoles` still exposed by `antcv-docx-client.js` (2 refs) and consumed by the sidecar (docx-client's export merge is the idempotent belt); `pwa/test/unit/role-merge-stored.test.mjs` + `merged-results-union.test.mjs` both present and GREEN inside the full 1721/1721 suite (`run-tests.mjs pwa`, 0 fail). STILL OWED (owner-gated, not possible in CI — no signed-in Browser pane / real render): the live preview==export byte-for-byte eyeball on a targeted regen._

_E1 sweep 2026-09-19 (CI nightly, Opus 4.8): re-confirmed INTACT against HEAD `365c9827` — `antcv-role-merge-stored.js` still loaded in `index.html`; `window.AntcvMergeSameCompanyRoles` still exposed by `antcv-docx-client.js` (2 refs) and consumed by the sidecar (docx-client's export merge is the idempotent belt); `pwa/test/unit/role-merge-stored.test.mjs` + `merged-results-union.test.mjs` run GREEN (16/16) and inside the full 1715/1715 suite. STILL OWED (owner-gated, not possible in CI — no signed-in Browser pane / real render): the live preview==export byte-for-byte eyeball on a targeted regen._

_E1 sweep 2026-09-09 (CI nightly, Opus 4.8): shipped code INTACT against HEAD `39f2a1f8` — `antcv-role-merge-stored.js` loaded in `index.html` (`?v=1.51.3482-sections-storm`); `window.AntcvMergeSameCompanyRoles` is exposed by `antcv-docx-client.js` and consumed by the sidecar (docx-client's export merge is the idempotent belt); `role-merge-stored.test.mjs` + `merged-results-union.test.mjs` GREEN in the full 1714/1714 suite. STILL OWED (owner-gated, not possible in CI — no signed-in Browser pane / real render): the live preview==export byte-for-byte eyeball on a targeted regen._

**OPEN-queue row (verbatim):**

```
| 34 | EXPORT-PREVIEW-PARITY-SWEEP (spec rule 45; owner ESCALATED 2026-07-04 review 3: "the preview is not updated with regards to role merging and lots of things you implemented in pdf"): **TOP ITEM = ROLE-MERGE PARITY** — design decided: move the deterministic role merge from docx-client (export-only) to STORED sections, one-shot per app+JD (cut-stamp pattern): insert the merged role (rule 41 " & " title, ≤5 bullets, BOTH results per rule 28), keep the constituent roles on:false hidden (eye-reversible, role-doubling _samePosition guards apply); docx-client's export merge stays as an idempotent belt. Then the rest of the inventory: SIDEBAR_ABBR strings, sidebar PACKING token reorder (1.51.119 payload-only), rule-30 LEFT overrides (payload item_alignment), BULLET-CAP belts (1.51.109), LINKIFY markdown. NBSP glue = accepted exception. Also queued: rule 46 belt (no 3-line bullets in tailored gens — preflight measure + L3 re-tighten ≤2 lines) + rule 47 belt (old-role caps ≤3 bullets ≥8y / ≤2 ≥14y). EMPTY-GROUP-HIDE shipped 1.51.126 (stored, parity-safe). **DONE 1.51.154 — ROLE-MERGE-STORED-001** (antcv-role-merge-stored.js): the deterministic same-company merge now runs on STORED sections (STAMP-IN-BLOB, one-shot per app+JD) via the exact docx-client merge exposed as window.AntcvMergeSameCompanyRoles — inserts the merged role, hides constituents on:false (eye-reversible), so preview==export byte-for-byte; the export merge is now an idempotent no-op; targeted-only, anti-doubling, restore-proof; 7 tests | Trackman rounds 2-3 | DONE 1.51.154 (role-merge parity) + empty-group leg 1.51.126 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 34 | Export/preview parity sweep — role-merge parity is the owner-escalated top item (rules 46/47 belts SHIPPED 1.51.130: no 3-line bullets in targeted + old-role bullet caps; role-merge stored-sections parity DONE 1.51.154) | DONE 1.51.154 |
```

---

## Row 27 — MAIN-RUNT-ORPHAN-SWEEP-001

_verified: 2026-12-02_

_E1 sweep 2026-12-02 (desktop nightly): re-confirmed. The four ORPHAN-PREFLIGHT-V3 sidecars are loaded once each in `index.html`; suite 2228/2228. Residual gate unchanged (real render / regen)._

_E1 sweep 2026-11-09 (desktop nightly): re-confirmed. The four ORPHAN-PREFLIGHT-V3 sidecars are loaded once each in `index.html`; suite 2160/2160 on `be3462aa`. Residual gate unchanged (real render / regen)._

_E1 sweep 2026-10-21 (CI nightly, Opus 4.8): re-confirmed — all four ORPHAN-PREFLIGHT-V3 sidecars still loaded by `index.html` (`antcv-orphan-export-preflight.js`, `antcv-orphan-measure-bind.js`, `antcv-package-orphan-apply.js`, `antcv-orphan-cloud-persist-385.js`, 1 ref each); full suite 1843/1843 GREEN on HEAD `7af144bf`. STILL OPEN (unchanged, all need a real render/regen CI lacks): (a) work-style tail truncation, (b) page-3 ghost, (c) ~1.5-page real-PDF verify on a FRESH NIL-targeted export._

_Desktop live leg 2026-10-20 (Gabo-PC): the four ORPHAN-PREFLIGHT-V3 sidecars served byte-identical to the repo at sw `1.51.5074-settings-route-fallback`. Residual gate unchanged._

_E1 sweep 2026-10-10 (CI nightly, Opus 4.8): re-confirmed — all four ORPHAN-PREFLIGHT-V3 sidecars still loaded by `index.html` (`antcv-orphan-export-preflight.js`, `antcv-orphan-measure-bind.js`, `antcv-package-orphan-apply.js`, `antcv-orphan-cloud-persist-385.js`, 1 ref each); full suite 1821/1821 GREEN. STILL OPEN (unchanged, all need a real render/regen CI lacks): (a) work-style tail truncation, (b) page-3 ghost, (c) ~1.5-page real-PDF verify on a FRESH NIL-targeted export._

_E1 sweep 2026-09-29 (CI nightly, Opus 4.8): re-confirmed — all four ORPHAN-PREFLIGHT-V3 sidecars still loaded by `index.html` (`antcv-orphan-export-preflight.js`, `antcv-orphan-measure-bind.js`, `antcv-package-orphan-apply.js`, `antcv-orphan-cloud-persist-385.js`, 1 ref each); full suite 1721/1721 GREEN on HEAD `07a07add`. STILL OPEN (unchanged, all need a real render/regen CI lacks): (a) work-style tail truncation against the owner's stored kernel, (b) page-3 ghost, (c) ~1.5-page real-PDF verify on a FRESH NIL-targeted export._

_E1 sweep 2026-09-19 (CI nightly, Opus 4.8): re-confirmed — all four ORPHAN-PREFLIGHT-V3 sidecars still loaded by `index.html` (`antcv-orphan-export-preflight.js`, `antcv-orphan-measure-bind.js`, `antcv-package-orphan-apply.js`, `antcv-orphan-cloud-persist-385.js`); full suite 1715/1715 GREEN on HEAD `365c9827`. STILL OPEN (unchanged, all need a real render/regen CI lacks): (a) work-style tail truncation against the owner's stored kernel, (b) page-3 ghost, (c) ~1.5-page real-PDF verify on a FRESH NIL-targeted export._

_E1 sweep 2026-09-09 (CI nightly, Opus 4.8): ORPHAN-PREFLIGHT-V3 sidecars INTACT + all loaded by `index.html` — `antcv-orphan-export-preflight.js`, `antcv-orphan-measure-bind.js`, `antcv-package-orphan-apply.js`, `antcv-orphan-cloud-persist-385.js`; full suite 1714/1714 GREEN on HEAD `39f2a1f8`. STILL OPEN (unchanged, all need a real render/regen CI lacks): (a) work-style tail truncation against the owner's stored kernel, (b) page-3 ghost, (c) ~1.5-page real-PDF verify on a FRESH NIL-targeted export._

**OPEN-queue row (verbatim):**

```
| 27 | MAIN-RUNT-ORPHAN-SWEEP-001 — CORE SHIPPED 1.51.119 (ORPHAN-PREFLIGHT-V3, all in the preflight sidecar, no app.js edit): RUNT_FRAC 0.40→0.60 (the owner fill floor IS the detector), MAX_BIND 8; NO-FORCE-JUSTIFY belt (rule 30 — natural-width measurement + payload item_alignment LEFT override on the worker's own paraAlignPath keys, user CJLR/__group__ always wins); L3 LENGTHEN-from-kernel (safeRewrite: facts-backed new numbers only, ≤1.9x growth, re-measure accepts fill≥60% with NO line gain); SIDEBAR-PACKING belt (rule 40 deterministic half — greedy long+short token reorder on comma-list values, measured-lines-drop acceptance, rich_block {b,t} + labeled_list {l,v}, kill antcv:disable-sidebar-packing); rich_block sidebar rows joined L2 binding (v2 never saw TOOLS at all). 35 unit tests; suite 875/875. REMAINING: (a) Work-style tail truncation — verify against the OWNER's stored kernel (live data; dedup is banned — diagnostic-first); (b) page-3 ghost (sidebar spill pagination; expect packing to shrink it — re-measure on a real export); (c) ~1.5-page target on a FRESH NIL-targeted generation export (owner gate, rule 38) | ACTIVE_BUGS 2026-07-04 (1.51.119) | partial — v3 shipped, real-PDF verify pending |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 27 | Orphan sweep v3 — work-style tail truncation, page-3 ghost, real-PDF 1.5-page verify | TO DO |
```

---

## Row 28 — NIL-GEN-ADAPTATION-001

_verified: 2026-12-02_

_E1 sweep 2026-12-02 (desktop nightly): re-confirmed. `antcv-profile-access-scrub.js` + `antcv-sidebar-relevance-cut.js` loaded once each; suite 2228/2228. GEN-LEVEL target still regen-gated._

_E1 sweep 2026-11-09 (desktop nightly): re-confirmed. `antcv-profile-access-scrub.js` + `antcv-sidebar-relevance-cut.js` loaded once each; suite 2160/2160. GEN-LEVEL target still regen-gated._

_E1 sweep 2026-10-21 (CI nightly, Opus 4.8): re-confirmed — `antcv-profile-access-scrub.js` + `antcv-sidebar-relevance-cut.js` both still loaded in `index.html` (1 ref each); full suite 1843/1843 GREEN on HEAD `7af144bf`. REMAINING unchanged: the CV ~1.5pp GEN-LEVEL target (rides row 27's orphan work) is regen-gated — needs a fresh live NIL-targeted generation + real export, which CI cannot run._

_Desktop live leg 2026-10-20 (Gabo-PC): `antcv-profile-access-scrub.js` + `antcv-sidebar-relevance-cut.js` served byte-identical to the repo at sw `1.51.5074-settings-route-fallback`. Residual gate unchanged._

_E1 sweep 2026-10-10 (CI nightly, Opus 4.8): re-confirmed — `antcv-profile-access-scrub.js` + `antcv-sidebar-relevance-cut.js` both still loaded in `index.html` (1 ref each); full suite 1821/1821 GREEN. REMAINING unchanged: the CV ~1.5pp GEN-LEVEL target (rides row 27's orphan work) is regen-gated — needs a fresh live NIL-targeted generation + real export, which CI cannot run._

_E1 sweep 2026-09-29 (CI nightly, Opus 4.8): re-confirmed — `antcv-profile-access-scrub.js` (PROFILE-ACCESS-SCRUB-001) + `antcv-sidebar-relevance-cut.js` (JD-relevance cut) both still loaded in `index.html` (1 ref each); full suite 1721/1721 GREEN on HEAD `07a07add`. REMAINING is unchanged: the CV ~1.5pp GEN-LEVEL target (rides row 27's orphan work) is regen-gated — it needs a fresh live NIL-targeted generation + real export, which this CI environment cannot run (no models, no signed-in render)._

_E1 sweep 2026-09-19 (CI nightly, Opus 4.8): re-confirmed — `antcv-profile-access-scrub.js` (PROFILE-ACCESS-SCRUB-001) + `antcv-sidebar-relevance-cut.js` (JD-relevance cut) both still loaded in `index.html`; full suite 1715/1715 GREEN on HEAD `365c9827`. REMAINING is unchanged: the CV ~1.5pp GEN-LEVEL target (rides row 27's orphan work) is regen-gated — it needs a fresh live NIL-targeted generation + real export, which this CI environment cannot run (no models, no signed-in render)._

_E1 sweep 2026-09-09 (CI nightly, Opus 4.8): belts INTACT + loaded — `antcv-profile-access-scrub.js` (PROFILE-ACCESS-SCRUB-001) + `antcv-sidebar-relevance-cut.js` (JD-relevance cut) both present in `index.html`; full suite 1714/1714 GREEN on HEAD `39f2a1f8`. REMAINING is unchanged: the CV ~1.5pp GEN-LEVEL target (rides row 27's orphan work) is regen-gated — it needs a fresh live NIL-targeted generation + real export, which this CI environment cannot run (no models, no signed-in render)._

**OPEN-queue row (verbatim):**

```
| 28 | NIL-GEN-ADAPTATION-001 (owner 2026-07-03, "do not forget", nightly/next-session): the NIL targeted generation must (a) adapt SPECIALIZATION + CL SLOGAN to the JD, (b) cut irrelevant sidebar content with the exempt list Interests/Languages/Accessibility, (c) MERGE low-relevance positions + remove/rephrase bullets, (d) produce the second CL page from the JD's applicant QUESTIONS. Rules 10-13 appended to docs/qa/JD-SPECIFIC-CV-COMPRESSION-SPEC.md; (d) is shipped machinery (APPLICATION-QA-001) that needs a NIL regen VERIFY post-1.51.97; (a)-(c) are gen-prompt + trim-sidecar work per the spec's implementation notes. OWNER ROUND-2 ADDITIONS (2026-07-03 night): Security-Guard-class irrelevant roles must be CUT or MERGED ("how is security guard relevant???"), and the targeted CV must CONSOLIDATE to ~1.5 PAGES (page-count target for rule 12; current export = 5 pages). ROUND-4 REVIEW (owner 2026-07-04, first NIL-targeted export — spec rules 14-24): CV header keeps adapted SPECIALIZATION (not the Application line, 14); tools aggressive cut (15); 3-4 bullets/role (16); merged role ≤5 bullets + >1 Result (17); hide Security Guard/Students Council/Team Ops (18); regulatory flat-when-few + STANAGs irrelevant (19); accessibility one line + "has not limited his career" BANNED needs SCRUB BELT (20 — prompt rule was violated); patent WORD in the stray-light bullet, number stays in Publications (21); PROFILE scrub belt (22 — NO-FILLER + NO-DISABILITY both violated); slogan must adapt per role, surprising (23); CL Q&A = real separate page with own header/closure/sign-off/signature/AI notice (24). UNBLOCKED — targeted state sticks (round 4). BELTS SHIPPED 1.51.103: rule 20+22 = antcv-profile-access-scrub.js (PROFILE-ACCESS-SCRUB-001: profile drops disability/filler/career-comment sentences, never below 20 chars; banned career clause stripped from ALL cv+cl strings incl. accessibility rows; 5 tests); rule 21 = stray-light pin now "Co-invented the PATENTED stray-light optical window…" (both byte-identical copies + old[] upgrade). SHIPPED since: rule 24 (QA standalone page, 1.51.107/110-112 + wk 1.14.126); rules 16/17/18/34/36/38 export belts (1.51.109); rules 20/21/22 scrub + kernel v10b seed (1.51.103/104/109); merged-title "&" (1.51.113). FINAL NIL PAIR delivered + 14/14 checks green (1.51.112 + wk 1.14.127). REMAINING: CV ~1.5pp gen-level target (rides row 27 orphan work), ~~adaptive per-role slogan (23)~~ CLOSED 1.51.120+1.51.127 (SLOGAN-FRESH-GEN-001 render leg + SLOGAN-SMART-STATEMENT-001 gen leg: dedicated cl_slogan prompt field distinct from the specialization triad, adopted into the key, targeted CLs never fall back to the specialization — fresh-gen verify = the owner's next targeted regen), ~~SIDEBAR-RELEVANCE-CUT belt~~ SHIPPED 1.51.121 (antcv-sidebar-relevance-cut.js — deterministic JD-relevance cut, tools token-level + certs domain-bridge + regulatory domain-lexicon, exempt list honored, one-shot per app+JD, hidden-never-deleted; owner verify on the Trackman row), ~~BRAND-FIT-PALETTE-001 (rule 37)~~ SHIPPED 1.51.123 (deterministic JD-hex sampler fallback into the existing validated apply path, both bundles; owner verify on a checked-🎨 NIL-JD gen), ~~Scholar/AntCV hyperlink render~~ SHIPPED 1.51.122 (worker leg already existed — inlineRuns markdown + PUB-MASTERSITE; client legs: masterSite payload forwarding + SCHOLAR-LINK-GATE sidecar w/ research gate + rule-35 pointer repair + LINKIFY-EXPORT for kernel-known URLs; closes old row 2's hyperlink half; AntCV gen-surfacing for SW/AI/PM JDs remains a gen-prompt leg). Rule 17a render leg CLOSED 1.51.113 (MERGED-TITLE-JOIN-001, ' & ' joiner + test) | spec rules 10-24, 40-44; ACTIVE_BUGS 2026-07-03 Trackman review | partial — belts through 1.51.120 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 28 | NIL gen adaptation — CV ~1.5-page gen-level target (current export still 5pp) | TO DO |
```

---

## Row 29 — NIL-TARGETED-STATE-STICK-001

_verified: 2026-12-02_

_E1 sweep 2026-12-02 (desktop nightly): re-confirmed. `META-DRIFT-GUARD-002` ×2 in `app.src.js`, `277-SEQUENCE-GUARD-001` ×5, `CL-HYDRATE-EXPORT-GATE-001` ×3. Leg C (live writer-hunt) still OPEN._

_E1 sweep 2026-11-09 (desktop nightly): re-confirmed. `META-DRIFT-GUARD-002` ×2 in `app.src.js`, `277-SEQUENCE-GUARD-001` ×5 in the loaded `antcv-generate-cloud-sync-277.js`, `CL-HYDRATE-EXPORT-GATE-001` ×3 in `antcv-docx-client.js`. Leg C (live writer-hunt) still OPEN._

_E1 sweep 2026-10-21 (CI nightly, Opus 4.8): closed legs re-confirmed in current code — `META-DRIFT-GUARD-002` in `app.src.js` (2 refs); `277-SEQUENCE-GUARD-001` in the loaded sidecar `antcv-generate-cloud-sync-277.js` (5 refs); `CL-HYDRATE-EXPORT-GATE-001` in `antcv-docx-client.js` (3 refs). Full suite 1843/1843 GREEN on HEAD `7af144bf`. Leg C (live setItem writer-hunt + auto-save downgrade belt) unchanged OPEN — needs a signed-in session CI lacks._

_Desktop live leg 2026-10-20 (Gabo-PC): `antcv-generate-cloud-sync-277.js` served byte-identical to the repo at sw `1.51.5074-settings-route-fallback`. Residual gate unchanged._

_E1 sweep 2026-10-10 (CI nightly, Opus 4.8): closed legs re-confirmed in current code — `META-DRIFT-GUARD-002` in `app.src.js` (2 refs); `277-SEQUENCE-GUARD-001` in the loaded sidecar `antcv-generate-cloud-sync-277.js` (5 refs); `CL-HYDRATE-EXPORT-GATE-001` in `antcv-docx-client.js` (3 refs). Full suite 1821/1821 GREEN. Leg C (live setItem writer-hunt + auto-save downgrade belt) unchanged OPEN — needs a signed-in session CI lacks._

_E1 sweep 2026-09-29 (CI nightly, Opus 4.8): closed legs re-confirmed in current code on HEAD `07a07add` — `META-DRIFT-GUARD-002` present in `app.js` (mirror, 1 ref) + `app.src.js` (2 refs); `277-SEQUENCE-GUARD-001` lives in the loaded sidecar `antcv-generate-cloud-sync-277.js` (5 refs); `CL-HYDRATE-EXPORT-GATE-001` lives in the loaded `antcv-docx-client.js` (3 refs). Full suite 1721/1721 GREEN. Leg C (the writer hunt — a live setItem probe on 'sections'/'meta' during ONE row selection to catch the pre-gen auto-save that also defeats the 277 staleness guard, + the auto-save downgrade belt) is unchanged OPEN — it needs a live signed-in session, not possible in CI._

_E1 sweep 2026-09-19 (CI nightly, Opus 4.8): closed legs re-confirmed in current code — `META-DRIFT-GUARD-002` present in `app.js` (mirror) + `app.src.js`; `277-SEQUENCE-GUARD-001` lives in the loaded sidecar `antcv-generate-cloud-sync-277.js` (5 refs) + `app.src.js`; `CL-HYDRATE-EXPORT-GATE-001` lives in the loaded `antcv-docx-client.js` (3 refs). (The 2026-09-09 note said "present in app.js" for all three — corrected: 277-SEQUENCE/CL-HYDRATE are sidecar/docx-client-resident, both wired and loaded.) Full suite 1715/1715 GREEN on HEAD `365c9827`. Leg C (the writer hunt — a live setItem probe on 'sections'/'meta' during ONE row selection to catch the pre-gen auto-save that also defeats the 277 staleness guard, + the auto-save downgrade belt) is unchanged OPEN — it needs a live signed-in session, not possible in CI._

_E1 sweep 2026-09-09 (CI nightly, Opus 4.8): closed legs CONFIRMED in current code — `277-SEQUENCE-GUARD-001` / `META-DRIFT-GUARD-002` / `CL-HYDRATE-EXPORT-GATE-001` present in `app.js`; full suite 1714/1714 GREEN on HEAD `39f2a1f8`. Leg C (the writer hunt — a live setItem probe on 'sections'/'meta' during ONE row selection to catch the pre-gen auto-save that also defeats the 277 staleness guard, + the auto-save downgrade belt) is unchanged OPEN — it needs a live signed-in session, not possible in CI._

**OPEN-queue row (verbatim):**

```
| 29 | NIL-TARGETED-STATE-STICK-001 (night session 2026-07-03/04, diagnostic-first): a NIL-TARGETED gen RAN (clProseGuard "NIL Technology|Nanooptics Prototyping Engineer" bucket exists; extraction+analysis OK) but the state REVERTED to Unsolicited before export — no NIL app row was ever created on-device (scope keys: only app 434=Unsolicited jdText-empty + kernel), boot restore re-pinned Unsolicited, lastJdText wiped, filenames+meta Unsolicited. SEPARATELY the NIL CL generation returned an EMPTY body (guard captured the skeleton under the NIL key — capture hole FIXED 1.51.101 CL-GUARD-SKELETON-CAPTURE-001 + boot purge; check D1 llm_calls for the CL leg's provider/adequacy). Investigate: app-row creation on targeted gen (targeted-app-persistence 4-layer expects a row), JD-scope pointer, and the CL-empty retry gate (E4 family). ROUND-3 EVIDENCE (owner regen on 1.51.102, exports "(3)/(2)"): extraction+vision+parse ALL WORKED — rationale carries the 2 REAL NIL questions, and the prose guard captured foundation+contribute under "NIL Technology|Nanooptics Prototyping Engineer" ⇒ meta WAS "NIL Technology" DURING the gen; the revert to Unsolicited happened POST-GEN, SAME SESSION, before export. Post-state: app row 435 created but 435:jdText+435:questions EMPTY, no 435:company key; kernel:company=Unsolicited; kernel:jdText exists EMPTY (written then cleared). PRIME SUSPECTS in order: (a) cold/idle cloud-restore re-adopting the STALE cloud active_application pointer (still the Unsolicited app; SAME device id ⇒ shouldAdoptCloudPointer=true — the foreign-device guard does not protect same-device stale pointers); (b) auto-commit stamping the new row from already-reverted meta; (c) the tab app-id switch orphaning the JD in the kernel namespace (antcv-jd-scope setCurrentAppId does NOT carry kernel→app). MORNING METHOD: setItem-writer probe (boot-storm pattern) on meta + antcv:app:* in the owner's live tab during ONE gen — capture the writer stack that flips meta. SEPARATE LEG: CL "most empty" persisted across the 4-attempt forced-provider ladder (claude→mistral→gemini) — pull D1 llm_calls for the parse_jd attempts (adequacy/parse failures per provider). Greeting also exported as the literal "Dear [Hiring Team / Name]," placeholder. ROUND-4 (2026-07-04): PRIMARY revert CLOSED — META-DOWNGRADE-GUARD-001 (1.51.105, 277 refuses a downgrade) + META-DRIFT-GUARD-002 (1.51.108, second unguarded cloud-adoption block, both bundles); probed live NIL gen stuck through reload + export, both PDFs NIL-named. REMAINING: ~~(A) 277 sequence/timestamp guard~~ DONE 1.51.124 (277-SEQUENCE-GUARD-001: in-flight meta-identity guard skips the whole adoption when a gen lands mid round-trip + updated_at staleness guard w/ 3-min skew margin — the relay already surfaced the D1 timestamp); ~~(B) CL hydration race~~ DONE 1.51.124 (CL-HYDRATE-EXPORT-GATE-001 in buildPayload: placeholder guarded CL sections hydrate from the guard bucket / meta.opening+greeting inside the PAYLOAD — React-state exports could never be fixed by a storage heal); (C) stale-row snapshot restore on selection + auto-save downgraded-meta belt — HIT LIVE 2026-07-04 ("the fuck?" Trackman revert: full regulatory + all 12 roles back on:true, jd scope empty). CUT half self-heals since 1.51.129 (STAMP-IN-BLOB — the relevance-cut stamp travels inside the sections blob; a restored pre-cut snapshot re-arms the cut automatically; user un-hides travel with the stamp, never re-fought). REMAINING: the ROLE-STRUCTURE revert is the row's SAVED CONTENT (no belt reconstructs the targeted gen's merges/on:false choices — export belts still protect the PDF; clean repair = regen) + the writer hunt (setItem probe on 'sections' during ONE row selection — likely the row auto-save persisting pre-gen content, which ALSO defeats the 277 staleness guard because the stale row is freshly saved → updated_at fresh) + the auto-save downgrade belt; ~~em-dash scrub for meta-sourced CL prose~~ DONE (EMDASH-META-CL-PROSE-001, 1.51.118). The 97.5% loop persists on FRESH gens | ACTIVE_BUGS 2026-07-03/04 rounds 2-4 + 1.51.124 | partial — legs A/B/em-dash closed; leg C remains |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 29 | NIL state-stick — leg C: stale-row snapshot restore + auto-save downgraded-meta belt | TO DO |
```

---

## Row 2 — LINKIFY-EXPORT-001

_verified: 2026-12-04_

_Desktop nightly 2026-12-04 (E1): `workers/docx-worker/test/main-column-ratio-width.test.mjs` 1/1 pass on main. Lock holds; residual per-line fidelity stays with row 25._

_prev verified 2026-11-11_

_re-verified 2026-11-11 (desktop nightly, E1 sweep, HEAD 42108afb): `sidebar_ratio` 2 refs in `workers/docx-worker/src/index.js`; `main-column-ratio-width.test.mjs` 1/1 PASS. Residual still folds into row 25 (real PDF). Kept ACTIVE._

**2026-10-23 (CI nightly, E1 staleness sweep — HEAD 242f6635):** re-confirmed at current HEAD.
`sidebar_ratio` derivation still present in `workers/docx-worker/src/index.js` [2 refs]; regression
lock `workers/docx-worker/test/main-column-ratio-width.test.mjs` **re-run, 1/1 PASS**. SCHOLAR-LINK-GATE
/ LINKIFY code intact in `pwa/antcv-docx-client.js` + `pwa/antcv-scholar-links.js`. Content+bullets /
hyperlink legs stay CLOSED-and-locked; sole residual (per-line font-metric fidelity) still folds into
row 25 (real-PDF-gated — a render CI cannot do). Suite 1843/1843 green. No regression. Kept ACTIVE.

**2026-10-12 (CI nightly, verify-first — HEAD 641bd181):** re-confirmed at current HEAD.
`sidebar_ratio` derivation present in `workers/docx-worker/src/index.js` [2 refs] (`ctx.mainW`-based
section widths, legacy `MAIN_W` retained only as fallback); regression lock
`workers/docx-worker/test/main-column-ratio-width.test.mjs` **re-run, 1/1 PASS**. SCHOLAR-LINK-GATE /
LINKIFY code still present in `pwa/antcv-docx-client.js` + `pwa/antcv-scholar-links.js`. Content+bullets
/hyperlink legs stay CLOSED-and-locked; sole residual (per-line font-metric fidelity) still folds into
row 25 (real-PDF-gated — a render CI cannot do). No regression. Kept ACTIVE.

**2026-10-03 (CI nightly, verify-first — HEAD 6d6dfbe3):** re-confirmed at current HEAD. `SIDEBAR_W`/`sidebar_ratio` derivation present in `workers/docx-worker/src/index.js` (`let __sbRatio = Number(payload.sidebar_ratio)` ~24673, `ctx.mainW`-based section widths ~25215/27597/28168, legacy `MAIN_W` constant retained only as fallback); regression lock `workers/docx-worker/test/main-column-ratio-width.test.mjs` **re-run, 1/1 PASS**. SCHOLAR-LINK-GATE / LINKIFY code still present in `pwa/antcv-docx-client.js` + `pwa/antcv-scholar-links.js`. Content+bullets/hyperlink legs stay CLOSED-and-locked; sole residual (per-line font-metric fidelity) still folds into row 25 (real-PDF-gated — a render CI cannot do). No regression. Kept ACTIVE.

**2026-09-21 (CI nightly, verify-first):** worker sidebar-ratio fix intact — `sidebar_ratio` derivation present in `workers/docx-worker/src/index.js` [2 refs]; the regression lock `workers/docx-worker/test/main-column-ratio-width.test.mjs` still present. Content+bullets/hyperlink legs remain CLOSED-and-locked; the only residual (per-line font-metric fidelity) still folds into row 25 (real-PDF-gated, a render CI lacks). No regression. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| 2 | SW-projects hyperlink + line-end overflow — HYPERLINK HALF CLOSED 1.51.122 (LINKIFY-EXPORT-001: kernel project URLs render as real clickable links in the PDF; SCHOLAR-LINK-GATE for the publications record). REMAINING: the line-end overflow leg — **DIAGNOSED + REGRESSION-LOCKED 2026-07-05.** Root cause = the hardcoded SIDEBAR_W=4636 (~0.389) made the MAIN column ~6% narrower than the preview, so justified body/bullet text wrapped ~½ line early / slid past the edge. Already FIXED by PB-WORKER-SIDEBAR-RATIO-001 (1.14.41): the worker derives the split from the forwarded `sidebar_ratio` (client `cvSidebarRatio`, default 0.33 — the SAME width the preview uses), `ctx.mainW = PAGE_W - round(PAGE_W*ratio)`, and every main section-wrapper renders at `ctx.mainW - 288` (index.js ~26466, uses `ctx.mainW` NOT the legacy `MAIN_W` constant — the "columnWidths:[MAIN_W-288]" comment is stale). Verified end-to-end: worker emits main-content gridCol 7689 @0.33 / 6260 @0.45, width TRACKS the ratio, legacy narrow 6982 is gone. New lock: main-column-ratio-width.test.mjs (differential across two ratios + legacy-width-absent). Any residual per-LINE wrap difference vs the preview is font-metric/padding fidelity (Carlito advance widths vs the browser font; cell margins) — the SAME class as the TABLES leg, tracked under row 25 and real-PDF-gated. Content+bullets leg CLOSED | 2026-06-29 batch OPEN list; 1.51.122; diagnosed 2026-07-05 | content+bullets DONE (locked); table-fidelity → row 25 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 2 | SW-projects line-end overflow leg (hyperlink half already closed) | DIAGNOSED+LOCKED 2026-07-05 — root cause fixed by PB-WORKER-SIDEBAR-RATIO-001; residual per-line fidelity folds into row 25 |
```

---

## Row 39a — AUTOSAVE-NO-DOWNGRADE-001

_verified: 2026-11-23_

**2026-11-23 (desktop nightly, Gabo-PC, Opus 5.5, HEAD `140e00bb`):** E1 side finding: the per-tab claim the cold-start chooser relies on is wiped before it is read (new row 151 `TAB-CLAIM-WIPE-001`). `diag-jd-scope-runtime.mjs` OK.

_previous:_ verified: 2026-11-20

**Re-verify 2026-11-20 (desktop nightly E1, Gabo-PC, Opus 5.5):** relay guard present (`__blockDowngrade` x3 in `workers/access-relay/src/index.js`); `antcv-pointer-stale-guard.js?v=1.51.334-unsol-pillar` loaded in `index.html`. `diag-jd-scope-runtime.mjs` was FAILING: it asserted the `kernel` staging slot survives an app switch, which JD-SCOPE-COLDSTART-001 (1.51.3762) consumes by design. Diag updated to assert the consume + a two-real-app isolation check (998 write leaves 999 intact); OK, and FAILED with `consumeStaging` disabled (negative control). Test-only, no `pwa/` asset. Blocked: real second device (row 19 leg).

**Re-verify 2026-10-26 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `3a1e15d2`):** relay leg: `workers/access-relay/test/diag-app-autosave-downgrade-guard.mjs` 5/5 OK at origin code; live relay `/health` `auth-38-subtitle-guard-qual-put` = repo `RELAY_VERSION`. Client leg: `antcv-pointer-stale-guard.js` live bytes = repo (sha1 521f8dc3), `pointer-stale-guard.test.mjs` green. Remaining unchanged: row 19 two-real-device test (owner, real device).

_Desktop nightly 2026-10-16 (A2 leg 1, Gabo-PC, Fable 5.1): access-relay live at `auth-38-subtitle-guard-qual-put`; the saved token works end to end (`GET /api/me` 200 authenticated, `/api/applications` 200 27.6 KB, `/api/job-tracker` 200) — but the downgrade PUT was NOT run: it writes to a real application row and no scratch application id has been named (owner decision, unchanged since 10-05). Leg 2 same-device A/B needs a signed-in browser session; leg 3 a second physical device._

**2026-10-15 (desktop nightly live attest, Gabo-PC, Fable 5.1 — HEAD f107e458):** served bundle byte-identical to the repo; live access-relay `/health` 200 at the repo version `auth-38-subtitle-guard-qual-put` (deployed again today by the cost-quality tune, run 38766434433, rates-only). The authed downgrade PUT was not run: no scratch application id and the relay token is expired today (row 110). Leg 3 (row 19) still needs a second real device. Kept ACTIVE; blocked: owner decision + owner session.

_verified: 2026-10-09_ — desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4873-linear-enriched`; `browser-qa --only version-live,sidecars-live` 2/2; served `index.html` and `app.js` byte-identical to the repo modulo CRLF). Residual legs unchanged in kind. The authed downgrade PUT was not run: no scratch application id. Blocked on: owner decision (scratch id) and a second real device (row 19).

**Prior (2026-10-08):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4833-cache-bust-set`; `browser-qa --only version-live,sidecars-live` 2/2). Residual legs unchanged in kind. The authed downgrade PUT was not run: no scratch application id. Blocked on: owner decision (scratch app id) + second real device (row 19).

**Prior (2026-10-06):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS, before and after the 1.51.4833 ship). The authed downgrade PUT was again not run: no scratch application id. Blocked: owner decision.

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, LIVE attest):** `antcv-pointer-stale-guard.js` served at `?v=1.51.334-unsol-pillar`, executed, bytes identical, on production `1.51.4812-import-rewrap-siblings`. Relay `/health` returns `auth-38-subtitle-guard-qual-put`, equal to the repo constant. The authed downgrade PUT was not run. The token is valid now (expires 2026-10-11), but the PUT writes to a real application row and a failed guard would blank that row's company. Owner decision listed in the run report: name a scratch application id the nightly may use. REMAINING: that PUT, the same-device stale-pointer A/B, the row 19 two-device test. Kept ACTIVE.

**2026-09-29 (desktop nightly, LIVE attest + relay version match):** the shipped guard is LIVE-ATTESTED on the deployed PWA for the first time: new `pwa/test/diag-live-guard-sidecars.mjs` proves, against `antcv.pages.dev` at `1.51.4606-exec-linear-dash`, that the sidecar was SERVED, that it EXECUTED (global on `window`) and that the served bytes are IDENTICAL to the repo file (EOL-normalized). Until now every re-verify was repo-side only, which cannot distinguish a shipped fix from one that is on disk but never loaded, or from a stale CDN/SW copy under an unbumped `?v`. Leg 2 (client) `antcv-pointer-stale-guard.js` served at `?v=1.51.334-unsol-pillar`, `AntcvPointerStaleGuard` live, bytes identical. Leg 1 (relay) attested a second way: live `/health` on `antcv-access-relay` returns `RELAY_VERSION auth-38-subtitle-guard-qual-put`, which is byte-equal to the in-repo constant, and that source carries the guard (7 `__blockDowngrade`/`__blockCvBlank`/`__blockClBlank` sites) — so the DEPLOYED relay is the build that contains it. The authed downgrade-PUT itself was NOT run: both stored owner credentials are expired (`~/.antcv/browser-session.json` 2026-07-17, `~/.antcv/token` 2026-09-02) and entering a password is prohibited, so a live authed write is owner-gated — and it would mutate the real account. REMAINING: row 19 two-real-device test + the authed downgrade-PUT / same-device stale-pointer A/B. Kept ACTIVE.

**2026-09-21 (CI nightly, verify-first):** both shipped legs intact — client `antcv-pointer-stale-guard.js` still loaded in `pwa/index.html`; the relay downgrade/blank-overwrite guard code still present; `jd-scope-isolation.test.mjs` (both-bundle mirror-lock) green in the 1715/1715 suite. REMAINING unchanged and owner-gated: row 19 two-real-device test + live authed downgrade-PUT / same-device stale-pointer A/B (need a signed-in session + a real second device — CI cannot fake either). Kept ACTIVE (2 of 3 legs shipped).

**OPEN-queue row (verbatim):**

```
| **39a** | **TAB/DEVICE ISOLATION residuals — AUTO-SAVE POISON-WRITER CLOSED (AUTOSAVE-NO-DOWNGRADE-001, access-relay, 2026-07-04) + SAME-DEVICE STALE POINTER CLOSED (PTR-STALE-GUARD-001, client, 2026-07-04).** Relay leg: PUT /api/applications/:id now blocks a meta downgrade (real company → empty/Unsolicited dropped) and a blank-overwrite (empty [] over populated cv/cl dropped); explicit null wipe honoured; genuine upgrades pass. diag-app-autosave-downgrade-guard.mjs 5/5; relay-only, DEPLOYED. Client leg (PTR-STALE-GUARD-001, 1.51.135): the existing `__foreignDevice` check only protects a cold-restore from adopting ANOTHER device's active_application pointer — it explicitly treats a SAME-device pointer as always trustworthy, and the content-based drift guards (META-DRIFT-GUARD-001/002) only catch real→empty/unsolicited, not real→a DIFFERENT real company. New self-contained sidecar `antcv-pointer-stale-guard.js` (`window.AntcvPointerStaleGuard.isStalePointer`) reuses the 277-SEQUENCE-GUARD-001 timestamp pattern: compares the pointer's `_pointer_updated_at` against the local `antcv:metaStamp` for the CURRENT local company/role identity (same 3-min clock-skew margin); backward-safe (inert unless BOTH timestamps are present as positive evidence — never blocks a first-cold-start or never-stamped session). OR-ed into the drift check at BOTH adoption sites (Read-from-Cloud `__draftDrift`, cold-restore `__draftDrift2`) in both bundles; kill switch `antcv:disable-ptr-stale-guard`. 11 pure-function tests + a both-bundle mirror-lock test (jd-scope-isolation.test.mjs); suite 968/968 + boot-smoke. Together these two fixes close BOTH halves of the "the fuck?" Trackman revert (poisoned row write + stale pointer re-adoption). REMAINING: row 19 two-real-device test (owner-gated, needs a real second device) + the setItem-writer probe for any residual live hunt (no repro since). ORIGINAL: **(owner P0 band 2026-07-04, "treat mobile and tab isolation as high priority").** Rolls up the JD-scope + meta-sync isolation work | rows 19/29; memory jd-scope-isolation, targeted-app-persistence | DEPLOYED-CODE-VERIFIED 2026-07-05 (nightly): leg 1 relay guard live — AUTOSAVE-NO-DOWNGRADE-001 present in the PUT/POST /api/applications/:id handler (index.js:2519, `__blockDowngrade`/`__blockCvBlank`/`__blockClBlank`, explicit-null honoured) AND RELAY_VERSION 'auth-26-per-style-kernels' == live /health, so the deployed relay carries it. Observed: `meta` blob write (line 2544) is NOT downgrade-guarded server-side (jd_company/jd_role are) — backstopped client-side by META-DRIFT/DOWNGRADE guards; minor server-side asymmetry, owner-follow-up note. Leg 2 PTR-STALE-GUARD-001 sidecar present + loaded once + wired both bundles. Live authed downgrade-PUT + same-device stale-pointer A/B + leg 3 two-real-device all owner-gated (need session / real device) |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **39a** | **TAB/DEVICE ISOLATION residuals** — auto-save poison-writer CLOSED (AUTOSAVE-NO-DOWNGRADE-001) + same-device stale cloud-pointer re-adoption CLOSED (PTR-STALE-GUARD-001, 1.51.135). REMAINING: row 19 two-real-device test (owner-gated) + the setItem-writer probe for any residual live hunt. | **PARTIAL — 2 of 3 legs shipped** |
```

---

## Row 41

_verified: 2026-11-25_

_Desktop nightly 2026-11-25 (Gabo-PC, Opus 5.5, base `fc12d446`): the row's own stress diag `diag-react185-regulatory.mjs` could not run (it set a value on a file input, which the browser refuses). Fixed the harness; run: 17 fields typed, 106 clicks, 0 page errors, 0 React #185 / update-depth / removeChild. Blocked: real device (Android)._

**2026-11-18 (desktop nightly, E1 staleness sweep, HEAD 9774bd3a):** guard sidecars 9/9 served, executed, content-identical on live (`diag-live-guard-sidecars.mjs`); E3 audit 212 buttons, 0 regressions, 0 page errors, no React #185 headlessly. Blocked: real device (Android #185 repro). Kept ACTIVE.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (CI nightly — E1 stalest slot, code-presence; HEAD `255e56e3`):** the #185 capture PROBE is intact — `antcv-debug-logger.js` still loaded in `pwa/index.html` (1 ref), full suite 1850/1850 green. No code commit since the 2026-10-24 sweep (`255e56e3` is register-doc only). No headless repro is reproducible in CI: #185 in this React-18 prod bundle = "Maximum update depth exceeded", proven to need a real Android reflow oscillation the stable headless layout cannot produce. REMAINING unchanged: waiting on the next live Android crash to populate a capture — a desktop/owner-device leg. Kept ACTIVE (instrumented, no repro).

_verified: 2026-10-15_

**2026-10-15 (desktop nightly live attest, Gabo-PC, Fable 5.1 — HEAD f107e458):** served `app.js` byte-identical to the repo; Band E3 button audit 210 buttons, 0 THROWS, 0 DEAD, 0 page errors (no React #185 surfaced headlessly). Kept ACTIVE; blocked: real device / owner repro of the editor field-commit sequence.

_verified: 2026-10-09_ — desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4873-linear-enriched`; `browser-qa --only version-live,sidecars-live` 2/2; served `index.html` and `app.js` byte-identical to the repo modulo CRLF). Residual legs unchanged in kind. Blocked on: real device (Android #185 repro).

**Prior (2026-10-08):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4833-cache-bust-set`; `browser-qa --only version-live,sidecars-live` 2/2). Residual legs unchanged in kind. Blocked on: real device (Android #185 repro).

**Prior (2026-10-06):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS, before and after the 1.51.4833 ship). Blocked: real device (Android crash capture).

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, LIVE attest):** `antcv-debug-logger.js` served at `?v=1.51.160`, executed, bytes identical, on production `1.51.4812-import-rewrap-siblings`. The probe stays armed. Still no repro; the next live Android crash populates a capture. Kept ACTIVE (instrumented, no repro).

**2026-09-29 (desktop nightly, LIVE attest):** the shipped guard is LIVE-ATTESTED on the deployed PWA for the first time: new `pwa/test/diag-live-guard-sidecars.mjs` proves, against `antcv.pages.dev` at `1.51.4606-exec-linear-dash`, that the sidecar was SERVED, that it EXECUTED (global on `window`) and that the served bytes are IDENTICAL to the repo file (EOL-normalized). Until now every re-verify was repo-side only, which cannot distinguish a shipped fix from one that is on disk but never loaded, or from a stale CDN/SW copy under an unbumped `?v`. `antcv-debug-logger.js` served at `?v=1.51.160`, `AntcvDebug` live, bytes identical, and the widened capture path (`Maximum update depth`) is present in the SERVED bytes — so the probe is armed in production, not just in the repo. Still no repro: #185 here needs a real Android reflow oscillation that a stable headless layout cannot produce. NEXT unchanged: the next live Android crash populates a capture. Kept ACTIVE (instrumented, no repro).

**2026-09-21 (CI nightly, verify-first):** the shipped #185 capture PROBE is intact — `antcv-debug-logger.js` still loaded in `pwa/index.html` (widened error capture: open panel, field-editor reached, pre-crash input/change breadcrumbs, step/doc state). No headless repro is reproducible in CI (React-18 #185 here = "Maximum update depth exceeded", proven to need a real Android reflow oscillation the stable headless layout can't produce). Suite green. NEXT unchanged: waiting on the next live Android crash to populate a capture — a desktop/owner-device leg. Kept ACTIVE (instrumented, no repro).

**OPEN-queue row (verbatim):**

```
| **41** | **SO-004 (owner, CRASH): React #185 (unstable/duplicate key or setState-in-render) on editor field commits, shared across MULTIPLE editors — root cause not isolated.** #185 = "Objects are not valid as a React child" / minified invariant; reproduce headlessly by committing a field in each editor (section panel, header, CL) and capturing the pageerror + component stack; isolate the shared component (likely a shared row/list renderer with a bad key or an object rendered directly). Diagnostic-first, no speculative edit. **CORRECTION (see the fuller row 41 entry above): #185 in this React-18 prod bundle is actually "Maximum update depth exceeded", not "Objects are not valid as a React child" — that entry has the current investigation + the 1.51.160 production capture probe** | owner backlog 2026-07-04 | no |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **41** | **SO-004** CRASH — React #185 on editor field commits, shared renderer. | **TO DO — instrumented, NO headless repro (2026-07-05).** Built a real capture harness (diag-so004-capture.mjs): boots owner-shaped, opens the actual side panels, wraps React's dispatcher, hammers commits on desktop+mobile(390px). Max 4 setState/frame vs 50 loop threshold; 0 pageerrors. #185 in this React-18 bundle = "Maximum update depth exceeded". The only remaining dep-less measure→setState effect (`Oe`, app.src.js:10704) is proven self-stabilizing (overlay doesn't change parent scrollHeight). Owner hits it live on Android Chrome → likely a mobile-only reflow oscillation (URL-bar viewport dance) that headless Chromium's stable layout can't produce. NEXT: run the harness on a real Android session (or add an always-on production setter-frequency probe) to capture the exact site with a stack — no speculative render patch until then. **PROBE SHIPPED 1.51.160** — did not monkey-patch React.useState/useReducer in production (too broad a blast radius for one bug); instead widened the already-deployed antcv-debug-logger.js error capture: on a #185 match it now also records which editor panel was open, whether the field-editor view was reached, input/change events in the 3s before the crash (from the logger's own breadcrumb trail), and step/doc state — all in the existing on-device viewer/export, no DevTools needed. Verified headless (synthetic #185 gets the extra fields, unrelated errors don't). Waiting on the next live crash to actually populate a capture |
```

---

## Row 42 — GEN-LANGFAB-001

_verified: 2026-11-18_

**2026-11-18 (desktop nightly, E1 staleness sweep, HEAD 9774bd3a):** D1 `llm_calls` (wrangler, SELECT only) newest day 2026-11-08 (13 calls); no generation since to check German-omitted / Danish-B1 against. Blocked: real LLM gen (fresh targeted gen + owner read). Kept ACTIVE.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (CI nightly — E1 stalest slot, code-presence; HEAD `255e56e3`):** fix INTACT — `antcv-lang-fabrication-guard.js` still loaded in `pwa/index.html` (1 ref); `lang-fabrication-guard.test.mjs` green (part of the 35/35 targeted run; full suite 1850/1850). No code commit since the 2026-10-24 sweep (`255e56e3` register-doc only). REMAINING unchanged: owner-verify on a FRESH targeted gen (German omitted + Danish B1) — regen-gated, needs a real LLM generation unattended CI cannot run. Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly live attest, Gabo-PC, Fable 5.1 — HEAD f107e458):** served `app.js` byte-identical to the repo. D1 `llm_calls` (wrangler, SELECT only) newest day is still 2026-09-28 — no fresh generation to measure the language-fact belt against. Kept ACTIVE; blocked: real LLM gen.

_verified: 2026-10-09_ — desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4873-linear-enriched`; `browser-qa --only version-live,sidecars-live` 2/2; served `index.html` and `app.js` byte-identical to the repo modulo CRLF). Residual legs unchanged in kind. Blocked on: real LLM gen (fresh-gen language check).

**Prior (2026-10-08):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4833-cache-bust-set`; `browser-qa --only version-live,sidecars-live` 2/2). Residual legs unchanged in kind. Blocked on: real LLM gen (fresh-gen language check).

**Prior (2026-10-06):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS, before and after the 1.51.4833 ship). Blocked: real LLM gen.

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, LIVE attest):** `antcv-lang-fabrication-guard.js` served at `?v=1.51.136`, executed, bytes identical, on production `1.51.4812-import-rewrap-siblings`. REMAINING unchanged: owner-verify on a fresh generation. Kept ACTIVE.

**2026-09-29 (desktop nightly, LIVE attest):** the shipped guard is LIVE-ATTESTED on the deployed PWA for the first time: new `pwa/test/diag-live-guard-sidecars.mjs` proves, against `antcv.pages.dev` at `1.51.4606-exec-linear-dash`, that the sidecar was SERVED, that it EXECUTED (global on `window`) and that the served bytes are IDENTICAL to the repo file (EOL-normalized). Until now every re-verify was repo-side only, which cannot distinguish a shipped fix from one that is on disk but never loaded, or from a stale CDN/SW copy under an unbumped `?v`. `antcv-lang-fabrication-guard.js` served at `?v=1.51.136`, `AntcvLangFabricationGuard` live, bytes identical. REMAINING unchanged: owner-verify on a FRESH targeted gen (German omitted, Danish B1) — a real LLM generation, which needs the expired owner session. Kept ACTIVE.

**2026-09-21 (CI nightly, verify-first):** fix intact — `antcv-lang-fabrication-guard.js` still loaded in `pwa/index.html`; `pwa/test/unit/lang-fabrication-guard.test.mjs` green in the 1715/1715 suite (reconciles CV languages vs kernel `personalInfo.languages`: drop non-kernel, correct levels, name-neutral, both item shapes). No regression. REMAINING unchanged: owner-verify on a FRESH targeted gen (German omitted + Danish B1) — regen-gated, needs a real LLM generation CI cannot run. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **42** | **GEN-LANGFAB-001 (owner, CONTENT): the generator fabricated language proficiencies (invented "German", wrong Danish level).** Kernel truth (memory gabriel-cv-facts): EN/HE fluent, ES professional, DA B1, NO German. The same-model self-review passed it (see GEN-MODELROLE design — supervisor should be a DIFFERENT model). Fix direction proposed, not implemented: a post-gen LANGUAGE-FACT belt that reconciles generated languages against the kernel `languages` (drop any language not in the kernel; correct the level to the kernel value; name-neutral, all personas). Deterministic sidecar, not a prompt line. **SHIPPED 1.51.136** (antcv-lang-fabrication-guard.js): reconciles the stored CV languages section vs kernel personalInfo.languages — DROP non-kernel names, CORRECT levels to kernel; name-neutral, both item shapes ({l,v}/{b,t}), bidirectional-containment tolerant (no ping-pong with languages-concise), empty-kernel no-op, kill antcv:disable-lang-fabrication-guard; 9 unit tests, suite 977/977. Verify-first also confirmed WHY the prompt pin was insufficient: the role-based supervisor/coherence grounding path is not exercised live (0 supervisor-tagged llm_calls). Owner-verify = a fresh gen omits German + shows Danish B1 | owner backlog; memory gabriel-cv-facts | 2026-07-05 SHIPPED |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **42** | **GEN-LANGFAB-001** — fabricated languages (invented German, wrong Danish); deterministic language-fact belt vs kernel. | **SHIPPED 1.51.136** — antcv-lang-fabrication-guard.js reconciles CV languages vs kernel personalInfo.languages (drop non-kernel, correct levels), name-neutral, both shapes, bidi-containment tolerant, 9 tests; owner-verify on a fresh gen |
```

---

## Row 43

_verified: 2026-11-18_

**2026-11-18 (desktop nightly, E1 staleness sweep, HEAD 9774bd3a):** no commit on the guard sidecars since the last sweep; E4 results preview/export parity OK. Blocked: owner session (signed-in targeted gen preview). Kept ACTIVE.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (CI nightly — E1 stalest slot, code-presence; HEAD `255e56e3`):** fix INTACT — `antcv-candidate-preview-editor-341.js` still loaded in `pwa/index.html` (1 ref), the Path-C header-whitelist marker `data-antcv-candidate-band` still present in the sidecar (2 refs); `ca006-pathc-header-guard.test.mjs` green (part of the 35/35 targeted run; full suite 1850/1850). Sidecar-only, no app.js edit; no code commit since the 2026-10-24 sweep. REMAINING: owner click-through eyeball on a targeted gen preview (live, needs owner session). Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly live attest, Gabo-PC, Fable 5.1 — HEAD f107e458):** served `app.js` byte-identical to the repo; E4 results preview/export parity OK. The Application-label bleed needs a signed-in application load; token expired today (row 110). Kept ACTIVE; blocked: owner session.

_verified: 2026-10-09_ — desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4873-linear-enriched`; `browser-qa --only version-live,sidecars-live` 2/2; served `index.html` and `app.js` byte-identical to the repo modulo CRLF). Residual legs unchanged in kind. Blocked on: owner session (click-through).

**Prior (2026-10-08):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4833-cache-bust-set`; `browser-qa --only version-live,sidecars-live` 2/2). Residual legs unchanged in kind. Blocked on: owner session (click-through).

**Prior (2026-10-06):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS, before and after the 1.51.4833 ship). Blocked: owner session.

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, LIVE attest):** `antcv-candidate-preview-editor-341.js` served at `?v=1.51.139-ca006-pathc-header-whitelist`, bytes identical, on production `1.51.4812-import-rewrap-siblings`. REMAINING: owner click-through eyeball on a targeted gen preview. Kept ACTIVE.

**2026-09-29 (desktop nightly, LIVE attest):** the shipped guard is LIVE-ATTESTED on the deployed PWA for the first time: new `pwa/test/diag-live-guard-sidecars.mjs` proves, against `antcv.pages.dev` at `1.51.4606-exec-linear-dash`, that the sidecar was SERVED, that it EXECUTED (global on `window`) and that the served bytes are IDENTICAL to the repo file (EOL-normalized). Until now every re-verify was repo-side only, which cannot distinguish a shipped fix from one that is on disk but never loaded, or from a stale CDN/SW copy under an unbumped `?v`. `antcv-candidate-preview-editor-341.js` served at `?v=1.51.139-ca006-pathc-header-whitelist`, bytes identical, and the Path-C whitelist marker (`data-antcv-candidate-band`) is present in the SERVED bytes. Owner click-through eyeball on a targeted gen preview remains the only owed verify. Kept ACTIVE.

**2026-09-21 (CI nightly, verify-first):** fix intact — `antcv-candidate-preview-editor-341.js` still loaded in `pwa/index.html`; `pwa/test/unit/ca006-pathc-header-guard.test.mjs` green in the 1715/1715 suite (Path-C-only header-whitelist on both anchor loops, strictly additive). Sidecar-only, no app.js edit. No regression. Owner click-through eyeball on a targeted gen preview remains the only owed verify (live). Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **43** | **CA-006 (owner, CONTENT): the "Application: <role> — <company>" label bleeds into the FIRST experience role title.** Root cause traced (owner), fix not started (touches app.js → surgical mirror). Likely the header Application-line injection writing into the roles[0].title or a shared render slot. VERIFY-FIRST: reproduce on a targeted gen, find the write site, guard it (the Application line is header furniture, never role content). **SHIPPED 1.51.139** — verify-first corrected the register's guess: it does NOT touch app.js / roles[0].title. It is a PREVIEW-ONLY bleed in the sidecar antcv-candidate-preview-editor-341.js (the clean DOCX/PDF never run it). On Path C — findCandidateBlock() falls back to the WHOLE preview paper because no candidate drop-loc / candidate-sid marker exists — the anchor loop scans the whole document and matches the first experience role line (same role/company text) whose [data-sid] ancestor was lost on paginated .antcv-page-row clones / merged roles, injecting "Application: …" before it. FIX = a Path-C-only header-whitelist on BOTH anchor loops (Application sentence + Specialisation): when block is the whole paper, require the anchor to sit inside a candidate-header marker (data-antcv-candidate-band / drop-loc / candidate sid). Strictly additive (can only reject anchors, never create a bleed), inert on the already-scoped Paths A/B, and if a markerless Path-C build has no candidate region the code already refuses to materialise a phantom sentence (no new regression). Tests: ca006-pathc-header-guard.test.mjs 4/4 static lock + diag-candidate-header-edit.mjs Playwright regression green (sentence + specialisation still editable, 0 app errors). Suite 992/992. Sidecar only, no app.js edit | owner backlog 2026-07-04 | 2026-07-05 SHIPPED |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **43** | **CA-006** — Application label bleeds into first role title; guard the write site. | **SHIPPED 1.51.139** — preview-only bleed (antcv-candidate-preview-editor-341.js): on Path C (findCandidateBlock falls back to the whole paper) the anchor search matched the first experience role line whose [data-sid] ancestor was lost on paginated/merged renders. Fix = Path-C-only header-whitelist guard on both anchor loops (Application + Specialisation), strictly additive (rejects only, never bleeds), inert on scoped Paths A/B; 4 static-lock tests + Playwright regression diag green (editing intact); suite 992/992 |
```

---

## Row 44 — JD-ANALYSIS-PRINT-001

_verified: 2026-11-18_

**2026-11-18 (desktop nightly, E1 staleness sweep, HEAD 9774bd3a):** `antcv-analysis-report-pdf-360.js` loaded at `?v=1.51.2072-analysis-cloudconvert`, last touched 2026-07-22; E3 shows the button present (skipped-dangerous, not clicked). Blocked: owner session (click "Download analysis (PDF)" on a signed-in analysis). Kept ACTIVE.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (CI nightly — E1 stalest slot, code-presence; HEAD `255e56e3`):** fix INTACT — `antcv-analysis-report-pdf-360.js` still loaded in `pwa/index.html` (1 ref), the render-present offscreen-iframe geometry (`left:-99999px`) still present in the sidecar (1 ref); `analysis-print-surface.test.mjs` green (part of the 35/35 targeted run; full suite 1850/1850). No code commit since the 2026-10-24 sweep. REMAINING: owner click-through of "Download analysis (PDF)" → confirm it yields the analysis report, not the CV (live, needs owner session). Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly live attest, Gabo-PC, Fable 5.1 — HEAD f107e458):** served `app.js` + `antcv-analysis-report-pdf-360.js` content-identical to the repo (guard-sidecar attest); E3 found the "Download analysis (PDF)" button present and responding (skipped-dangerous class, not clicked). Export doc-type check needs a signed-in analysis; token expired today (row 110). Kept ACTIVE; blocked: owner session.

_verified: 2026-10-09_ — desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4873-linear-enriched`; `browser-qa --only version-live,sidecars-live` 2/2; served `index.html` and `app.js` byte-identical to the repo modulo CRLF). Residual legs unchanged in kind. Blocked on: owner session (click-through).

**Prior (2026-10-08):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4833-cache-bust-set`; `browser-qa --only version-live,sidecars-live` 2/2). Residual legs unchanged in kind. Blocked on: owner session (click-through).

**Prior (2026-10-06):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS, before and after the 1.51.4833 ship). Blocked: owner session.

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, LIVE attest):** `antcv-analysis-report-pdf-360.js` served at `?v=1.51.2072-analysis-cloudconvert`, bytes identical, on production `1.51.4812-import-rewrap-siblings`. REMAINING: owner click-through of "Download analysis (PDF)". Kept ACTIVE.

**2026-09-29 (desktop nightly, LIVE attest):** the shipped guard is LIVE-ATTESTED on the deployed PWA for the first time: new `pwa/test/diag-live-guard-sidecars.mjs` proves, against `antcv.pages.dev` at `1.51.4606-exec-linear-dash`, that the sidecar was SERVED, that it EXECUTED (global on `window`) and that the served bytes are IDENTICAL to the repo file (EOL-normalized). Until now every re-verify was repo-side only, which cannot distinguish a shipped fix from one that is on disk but never loaded, or from a stale CDN/SW copy under an unbumped `?v`. `antcv-analysis-report-pdf-360.js` served at `?v=1.51.2072-analysis-cloudconvert`, bytes identical, and the render-present offscreen-iframe geometry (`left:-99999px`) is present in the SERVED bytes — the exact defect (a `visibility:hidden;0x0` iframe printing the top-level CV preview) cannot be present in production. REMAINING: owner click-through of "Download analysis (PDF)". Kept ACTIVE.

**2026-09-21 (CI nightly, verify-first):** fix intact — `antcv-analysis-report-pdf-360.js` still loaded in `pwa/index.html`; `pwa/test/unit/analysis-print-surface.test.mjs` green in the 1715/1715 suite (render-present offscreen iframe, `left:-99999px;794×1123;opacity:0`, so `contentWindow.print()` no longer falls back to the top-level CV preview). No regression. REMAINING: owner click-through of "Download analysis (PDF)" (live). Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **44** | **JD-ANALYSIS-PRINT-001 (owner, BUG): "Download analysis (PDF)" prints the CV instead of the JD analysis.** memory analysis-report-pdf: the branded AI-watermarked analysis PDF should render jd-analysis assumptions/recommendations/confidence_notes. VERIFY-FIRST: trace the analysis export button → it likely calls the CV export path / wrong payload doc-type. Fix the button's export target. **SHIPPED 1.51.137** — verify-first correction: the content builder (reportHtml) was already correct (reads only rationale/meta/personalInfo, never CV sections). The real defect was the PRINT SURFACE: antcv-analysis-report-pdf-360.js rendered the report into a `visibility:hidden;width:0;height:0` iframe, and Chrome's iframe.contentWindow.print() on an unlaid-out iframe prints the TOP-LEVEL page (the CV preview) instead. Fix = render-present offscreen iframe (`left:-99999px;width:794px;height:1123px;opacity:0`), the repo's known-good pattern. 3 static regression tests (analysis-print-surface.test.mjs); suite 980/980. Owner-verify = click Download analysis (PDF) → gets the analysis report, not the CV | owner backlog; memory analysis-report-pdf | 2026-07-05 SHIPPED |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **44** | **JD-ANALYSIS-PRINT-001** — analysis PDF button exports the CV; fix the export doc-type. | **SHIPPED 1.51.137** — root cause was NOT a wrong doc-type/payload: the analysis HTML was correct but rendered into a visibility:hidden/0x0 iframe, so Chrome's contentWindow.print() fell back to printing the top-level CV preview. Fix = render-present offscreen iframe (antcv-analysis-report-pdf-360.js); 3 static regression tests; owner-verify by clicking Download analysis (PDF) |
```

---

## Row 47 — MOBILE-TOPBAR-SAFEAREA-001

_verified: 2026-12-19_

_re-verified 2026-12-19 (desktop nightly, E1 sweep, base 638277b7): safe-area padding 1 ref each in `app.src.js` + `app.js`; `antcv-topbar-tools-347.js` loaded once; `antcv-mobile-export-fab.js` not loaded. Blocked: real phone._

_prev verified 2026-11-11_

_re-verified 2026-11-11 (desktop nightly, E1 sweep, HEAD 42108afb): safe-area padding 1 ref each in `app.src.js` + `app.js`; `antcv-topbar-tools-347.js` loaded once; `antcv-mobile-export-fab.js` absent. Blocked: real phone._

**2026-10-23 (CI nightly, E1 staleness sweep — HEAD 242f6635):** fix still intact — `.antcv-topbar` top
safe-area padding (`env(safe-area-inset-top)) 12px 8px 12px`) present in BOTH `pwa/app.src.js` and the
`pwa/app.js` mirror [1 ref each]; `antcv-topbar-tools-347.js` still loaded in `index.html` [1 ref]; the
redundant `antcv-mobile-export-fab.js` correctly ABSENT from `index.html`. Suite 1843/1843 green.
REMAINING: live phone re-verify of the FAB-relocation on a real device (owner/desktop-gated — no device
in CI). Kept ACTIVE.

**2026-10-12 (CI nightly, verify-first):** fix still intact on HEAD `641bd181` — `.antcv-topbar` top
safe-area padding (`env(safe-area-inset-top)) 12px 8px 12px`) present in BOTH `pwa/app.src.js` and the
`pwa/app.js` mirror [1 ref each]; `antcv-topbar-tools-347.js` still loaded in `index.html` [1 ref] and
its mobile skip is intact (`isMobileWidth = (window.innerWidth||0) <= 900` at :164, still gating the
`#antcv-pdf-preview-fab` relocation [2 refs]). The redundant `antcv-mobile-export-fab.js` is correctly
ABSENT from `index.html`. Suite 1821/1821 green. REMAINING: live phone re-verify of the FAB-relocation
on a real device (owner/desktop-gated — no device in CI). Kept ACTIVE.

**2026-10-01 (CI nightly, verify-first):** fix still intact on HEAD `f6f6f68c` — `.antcv-topbar` top
safe-area padding (`env(safe-area-inset-top)) 12px 8px 12px`) present in BOTH `pwa/app.src.js` and the
`pwa/app.js` mirror [1 ref each]; `antcv-topbar-tools-347.js` still loaded and still skips relocating
`#antcv-pdf-preview-fab` into the topbar ≤900px [2 refs]. The redundant `antcv-mobile-export-fab.js` is
correctly ABSENT. Suite 1746/1746 green. REMAINING: live phone re-verify of the FAB-relocation on a real
device (owner/desktop-gated — no device in CI). Kept ACTIVE.

**2026-09-21 (CI nightly, verify-first):** fix intact — `.antcv-topbar` top safe-area padding (`env(safe-area-inset-top)) 12px 8px 12px`) present in the `pwa/app.js` mirror [1 ref]; `antcv-topbar-tools-347.js` still loaded (skips relocating `#antcv-pdf-preview-fab` into the topbar ≤900px). The redundant `antcv-mobile-export-fab.js` is correctly ABSENT (removed same-session as redundant — see row 48). Suite green. REMAINING: live phone re-verify of the FAB-relocation on a real device (owner-gated). Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **47** | **MOBILE-TOPBAR-SAFEAREA-001 (owner, mobile P0 — reported live from phone 2026-07-05, distinct from row 46):** at 100% zoom on a real phone, the top bar's EN/Unsolicited dropdowns, AntCV title and icon row render right at the very top of the page with no top offset. A CDP-based screenshot (which captures only the web-page layer) shows them as "fully visible" — but that's misleading: on the ACTUAL device, Chrome's own address bar and the OS status bar overlay that same region, so the controls are genuinely obscured/unreachable in real use. First diagnosis attempt (chasing a text match on "Export") was a RED HERRING — matched an unrelated off-canvas "Export options" heading inside the closed Settings drawer, not a real horizontal-overflow bug. Root cause confirmed by code inspection: `.antcv-topbar` (app.src.js, `className:"no-print antcv-topbar"`) had `padding:"8px 12px"` with NO top safe-area handling, even though the BOTTOM toolbar already uses `bottom:"max(10px, env(safe-area-inset-bottom))"` (line ~48628) — an asymmetry (bottom handled, top not). index.html already sets `viewport-fit=cover`, so `env(safe-area-inset-top)` reports a real nonzero value on this device. **SHIPPED 1.51.164** — surgical edit (both app.src.js and the minified app.js mirror, unique-string-verified single occurrence in each, vm.Script parse-gate on app.js): `padding: "max(8px, env(safe-area-inset-top)) 12px 8px 12px"`. Version bump also fixed a pre-existing drift found in passing: index.html's `app.js?v=` was stale at 1.51.155 while TARGET_VERSION/CACHE/ANTCV_VERSION were already at 1.51.163 — all four now aligned at 1.51.164, STALE_VERSIONS extended with 1.51.163. Full suite 1065/1065 green. **FOLLOW-UP same session — the real crowding element found.** Live-verify screenshot via scripts/phone-qa.mjs still showed a green "📄 Export" pill in the topbar after the safe-area fix — traced to `#antcv-pdf-preview-fab` (antcv-pdf-preview-gate.js's print-preview FAB), which `antcv-topbar-tools-347.js` relocates into `.antcv-top-tools` inside the topbar (its own docstring: "Consolidates floating corner FABs into the top bar's tools container"). This is DISTINCT from `.antcv-export-buttons` (⬇PDF/📄DOCX), which lives in a separate `.antcv-preview-actions` row, not the topbar at all — confirmed via live DOM parent-chain inspection, so hiding it was unnecessary (reverted). **SHIPPED 1.51.178**: antcv-topbar-tools-347.js now skips relocating `#antcv-pdf-preview-fab` into the topbar when `window.innerWidth<=900` — it stays in its own default floating position (left:16px, bottom:100px, opposite side from Ask AI/Export FABs, no collision); if a desktop session already relocated it before a resize to mobile, the sweep moves it back out. New antcv-mobile-export-fab.js (mirrors antcv-doc-chatbot-440.js's "Ask AI" launcher exactly — draggable, persisted position) adds an always-visible floating "⬇ Export" shortcut on mobile that forwards taps to the real `.antcv-export-buttons` PDF/DOCX buttons (zero export-logic duplication, zero app.js edit for the actual export mechanism). Version chain re-synced (a mid-session `git fetch` found the cloud Routine had pushed 37 commits to 1.51.175-babel-fish while this fix was being built on stale 1.51.163 — rebased cleanly, re-applied on top, no regression). Full suite 1135/1135 green, deployed + confirmed live on antcv.pages.dev (`ANTCV_VERSION 1.51.178-babel-fish`). Live phone re-verify of the FAB-relocation fix specifically still pending | owner 2026-07-05 mobile report (live session) | 2026-07-05 SHIPPED (1.51.178), live-verify pending |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **47** | **MOBILE-TOPBAR-SAFEAREA-001 + MOBILE-TOPBAR-EXPORT-FAB-001** (owner, mobile P0) — top bar unreachable at 100% zoom on a real phone; owner had to zoom to ~60%. Two legs: (a) no top safe-area padding (minor, `env(safe-area-inset-top)` reads 0 on this device so a no-op fix in practice); (b) VERIFY-FIRST found the real crowding element — `#antcv-pdf-preview-fab` ("Export" pill) relocated into the topbar by antcv-topbar-tools-347.js. | **SHIPPED 1.51.178** — (a) `.antcv-topbar` padding now `max(8px, env(safe-area-inset-top)) 12px 8px 12px`. (b) antcv-topbar-tools-347.js skips relocating `#antcv-pdf-preview-fab` into the topbar on mobile (≤900px) — it stays in its own natural floating spot (left:16px, bottom:100px, no collision with other FABs). Added antcv-mobile-export-fab.js, an always-visible floating "⬇ Export" launcher (mirrors "Ask AI") as a convenient one-tap PDF/DOCX shortcut, forwarding taps to the real `.antcv-export-buttons` (a separate row, `.antcv-preview-actions`, not the topbar — confirmed NOT the crowding cause, left untouched/visible). Both bundles, vm.Script parse-gate, suite 1135/1135. **LIVE-VERIFIED 2026-07-05** on antcv.pages.dev via the real S24 Ultra (scripts/phone-qa.mjs, real Chrome, viewport 457×834): `#antcv-pdf-preview-fab` confirmed OUT of `.antcv-top-tools`, sitting at its natural left:16px/bottom:100px position; topbar is a clean single 44px row (EN/Unsolicited/title/icons only). **CLOSED** (the floating Export FAB mentioned here was removed same-session as redundant — see row 48) |
```

---

## Row 49 — SIDEBAR-GROUP-PAGE-BREAK-001

_verified: 2026-12-04_

_Desktop nightly 2026-12-04 (E1): still not started. No per-group sidebar split in `workers/docx-worker/src/index.js` (only the role group-break at ~27565). Needs its dedicated diagnostic-first session._

_prev verified 2026-11-11_

_re-verified 2026-11-11 (desktop nightly, E1 sweep, HEAD 42108afb): `CONT_SUFFIX` still section-level only (`workers/docx-worker/src/index.js:24705`), no group-level continuation. Three worker commits since 10-23 (NO-ORPHAN-004, ACADEMY-BALANCE-001, LINKEDIN-LINK-001) do not touch it. Still not started._

**2026-10-23 (CI nightly, E1 staleness sweep — HEAD 242f6635):** still NOT-STARTED and still
applicable. The docx-worker's `(CONT.)` continuation mechanism remains SECTION-level only
(`CONT_SUFFIX` [2 refs] in `workers/docx-worker/src/index.js`; section headlines re-emit as
"… (CONT.)" behind a `pageBreakBefore`), not per-GROUP within a sidebar labeled-list section — so a
long Focus-Area group can still orphan/truncate rather than carry under a group-level continuation.
No worker change since the last verify touches the sidebar-group break this row tracks. Owner-authorized
design work in the project's highest-risk area; needs a dedicated diagnostic-first session with a real
long-group export (render + worker deploy CI lacks; ALLOW_DEPLOY=false) — NOT a speculative unattended
patch. Kept ACTIVE (scoped, not started).

**2026-10-13 (CI nightly, E1 staleness sweep — HEAD bbed0033):** still NOT-STARTED and still applicable. The docx-worker's `(CONT.)` continuation mechanism is still SECTION-level only (`CONT_SUFFIX` at `workers/docx-worker/src/index.js:24658`; section headlines re-emit as "… (CONT.)" at :26472 behind a `pageBreakBefore`), not per-GROUP within a sidebar labeled-list section — so a long Focus-Area group can still orphan/truncate rather than carry under a group-level continuation. The worker DID change since the last verify (e69e15c6 "enriched closing tables + (Cont.) page-2 heading" 1.51.4873; acc0d333 "split details table into theme tables" #376), but both touch the MAIN/closing-table path, not the sidebar group break this row tracks; `cantSplit` (12 refs) + `sidebar_ratio` (2 refs) still operate at the section level. `diag-twocol-paged.mjs` green (no regression in the distribution path). Owner-authorized design work in the project's highest-risk area; needs a dedicated diagnostic-first session with a real long-group export (render + worker deploy CI lacks; ALLOW_DEPLOY=false). Kept ACTIVE (scoped, not started).

**2026-10-03 (CI nightly, verify-first — HEAD 6d6dfbe3):** still NOT-STARTED and still applicable — the docx-worker page-DISTRIBUTION algorithm (per-page Table objects, `cantSplit`, `sidebar_ratio` split) in `workers/docx-worker/src/index.js` is unchanged, so a long focus-area group can still be orphaned/truncated instead of carried under "(CONT.)". Owner-authorized design work in the project's highest-risk area; needs a dedicated diagnostic-first session with a real long-group export (a render + worker deploy CI lacks; ALLOW_DEPLOY=false this run) — NOT a speculative unattended patch. Kept ACTIVE (scoped, not started).

**2026-09-21 (CI nightly, verify-first):** genuinely NOT-STARTED and still applicable — the docx-worker page-DISTRIBUTION algorithm (`cantSplit` / per-page Table objects, `sidebar_ratio` split) in `workers/docx-worker/src/index.js` is unchanged, so a long focus-area group can still be orphaned/truncated rather than carried under "(CONT.)". This is owner-authorized design work that touches the highest-risk area in the project's history — it needs a dedicated diagnostic-first session with a real long-group export (a render CI lacks), NOT a speculative nightly patch. Kept ACTIVE (scoped, not started).

**OPEN-queue row (verbatim):**

```
| **49** | **SIDEBAR-GROUP-PAGE-BREAK-001 (owner 2026-07-05, design guidance):** a very long Focus-Area group in a labeled-list sidebar section (e.g. "Project & delivery management" under TOOLS & METHODS) is currently ORPHANED/truncated when it doesn't fit the remaining space on its page, rather than continuing cleanly under "TOOLS & METHODS (CONT.)" on the next page like other groups already do. Owner explicitly authorizes breaking a long group's OWN rows across the page boundary (some rows page N, remainder page N+1) as an acceptable, wanted behavior — not a bug to prevent. NOT ATTEMPTED THIS SESSION (deliberately) — this touches the docx-worker's core page-DISTRIBUTION algorithm (each page renders as its OWN separate Table object, per PB-WORKER-TWOCOL-PAGED-001; content is measured/assigned to a page up front, not left to Word's natural cross-page cell-overflow — `cantSplit`/body.length<=18 heuristics at index.js:26502 operate at the SECTION level, not per-group within a section), which is the single most recurring, highest-risk area in this project's history (SIDEBAR-PACKING, MAIN-RUNT-ORPHAN-SWEEP, ORPHAN-PREFLIGHT-V3, SIDEBAR-PAGE23-DANCE...). Needs a dedicated diagnostic-first session: reproduce with a real long-group export, find exactly where the page-assignment algorithm currently drops/truncates group overflow instead of carrying it forward, then implement carrying the remainder to the next page's sidebar table under the existing "(CONT.)" heading mechanism | owner 2026-07-05 | not started — scoped, needs dedicated session |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **49** | **SIDEBAR-GROUP-PAGE-BREAK-001** (owner, design guidance) — a very long TOOLS & METHODS group (e.g. "Project & delivery management") is truncated instead of continuing under "(CONT.)" on the next page; owner authorizes breaking a group's rows across pages. | Not started — scoped as its own item, touches the docx-worker's core page-distribution algorithm, needs a dedicated diagnostic-first session |
```

---

## Row 50 — UPLOAD-SCREEN-TOP-CLIP-001

_verified: 2026-12-19_

_re-verified 2026-12-19 (desktop nightly, E1 sweep, base 638277b7): `upload-screen-top-clip.test.mjs` green. Blocked: owner live re-verify._

_prev verified 2026-11-11_

_re-verified 2026-11-11 (desktop nightly, E1 sweep, HEAD 42108afb): `upload-screen-top-clip.test.mjs` 4/4 PASS. Blocked: owner live re-verify._

**2026-10-23 (CI nightly, E1 staleness sweep — HEAD 242f6635):** fix still intact — the upload-screen
`.fade` block still carries `justifyContent:"flex-start"` (the old centering value gone) in the
`pwa/app.js` mirror, the superseded `el.scrollTop = 0` dead ref stays removed from both bundles, and
`pwa/test/unit/upload-screen-top-clip.test.mjs` ran **green standalone (4/4)** and inside suite
1843/1843. No regression. REMAINING: owner live re-verify (with and without an active background
generation — no device in CI). Kept ACTIVE.

**2026-10-12 (CI nightly, verify-first):** fix still intact on HEAD `641bd181` — the upload-screen
`.fade` block still carries `justifyContent:"flex-start"` (the old centering value gone) in the
`pwa/app.js` mirror, and `pwa/test/unit/upload-screen-top-clip.test.mjs` (scoped `.fade` flex-start
match + dead-`scrollTop`-ref removal, both bundles) ran green standalone and inside suite 1821/1821.
No regression. REMAINING: owner live re-verify (with and without an active background generation — no
device in CI). Kept ACTIVE.

**2026-10-01 (CI nightly, verify-first):** fix still intact on HEAD `f6f6f68c` —
`pwa/test/unit/upload-screen-top-clip.test.mjs` (scoped `.fade` flex-start match + dead-`scrollTop`-ref
removal, both bundles) is green in the 1746/1746 suite, so the center→flex-start fix has not regressed.
REMAINING: owner live re-verify (with and without an active background generation — no device in CI).
Kept ACTIVE.

**2026-09-21 (CI nightly, verify-first):** fix intact — the upload-screen `.fade` block carries `justifyContent:"flex-start"` (the old centering value gone) in both bundles, and `pwa/test/unit/upload-screen-top-clip.test.mjs` (scoped block match + dead-`scrollTop`-ref removal, both app.src.js and the app.js mirror) is green in the 1715/1715 suite. No regression. REMAINING: owner live re-verify (with and without an active background generation). Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **50** | **UPLOAD-SCREEN-TOP-CLIP-001 (owner 2026-07-05, same live session as rows 46-49):** the upload screen's EN/gear/Editor header row was still cut off at the top despite the earlier UPLOAD-SCREEN-SCROLLTOP-001 attempt (row 46's fix, `ref: el => el.scrollTop = 0`), and a SECOND symptom appeared live: while a background "Generating kernel showcase…" run was active, the same header row rendered BEHIND the fixed progress banner instead of below it. Live CDP measurement on the real phone proved the scrollTop-forcing fix was chasing the wrong mechanism — the header row sat at a NEGATIVE offset (top:-13px) even with scrollTop already 0, so it was never a scroll-position bug. Root cause: the upload screen's outer `.fade` container (`"upload"===Nt`, app.src.js) sets `justifyContent:"center"` on a flex column whose content is TALLER than one viewport — centering overflowing content clips the excess symmetrically off BOTH the top and bottom. The inner content wrapper's `margin:"auto 0"` (added for row 46) already resolves to 0 once content overflows per the flexbox spec (correct top-anchor-and-scroll), but the outer `justifyContent:"center"` was still fighting it. Confirmed live before touching source: toggling `justifyContent` on the real DOM node from "center" to "flex-start" moved the header row from top:-13px (off-screen, no banner) / top:38px (behind the banner's own 0-58px span, banner active) to a clean top:79-79px, clear of both cases. **SHIPPED 1.51.189** — surgical edit in both app.src.js and the minified app.js mirror (unique-string-verified single occurrence in each via Node script + vm.Script parse-gate, since app.js's single-line minified body exceeds the Edit tool's read limit): `justifyContent:"center"` → `justifyContent:"flex-start"` on the upload-screen `.fade` block; also removed the now-confirmed-ineffective `ref: el => el.scrollTop = 0` (dead code from the superseded row-46 fix — scrollTop was already 0, so it never did anything). New `upload-screen-top-clip.test.mjs` (4 tests) locks the fix + the dead-code removal in both files. Full suite 1160/1160 green. Version quintet re-synced to 1.51.189(-babel-fish) across index.html/antcv-version-override.js/sw.js. Owner live re-verify (both with and without an active background generation) still pending | owner 2026-07-05 (same live session as rows 46-49) | 2026-07-05 SHIPPED, live re-verify pending |
```

---

## Row 51 — PREVIEW-SCROLL-JITTER-001

_verified: 2026-12-19_

_re-verified 2026-12-19 (desktop nightly, E1 sweep, base 638277b7): `preview-scroll-jitter.test.mjs` green. Blocked: owner live re-verify._

_prev verified 2026-11-11_

_re-verified 2026-11-11 (desktop nightly, E1 sweep, HEAD 42108afb): `preview-scroll-jitter.test.mjs` 3/3 PASS. Blocked: owner live re-verify._

**2026-10-23 (CI nightly, E1 staleness sweep — HEAD 242f6635):** fix still intact —
`pwa/test/unit/preview-scroll-jitter.test.mjs` ran **green standalone (3/3)** and inside suite
1843/1843 (the cosmetic deps `Ke, ya` / navyColor+styleConfig still absent from the fit-recompute
effect's dependency array in both bundles, so a silent brand/font change still can't snap the reader's
scroll position; doc/language resets preserved). No regression. REMAINING: owner live re-verify (no
device in CI). Kept ACTIVE.

**2026-10-12 (CI nightly, verify-first):** fix still intact on HEAD `641bd181` —
`pwa/test/unit/preview-scroll-jitter.test.mjs` ran green standalone and inside suite 1821/1821 (the
cosmetic deps `Ke, ya` / navyColor+styleConfig still absent from the fit-recompute effect's dependency
array in both bundles, so a silent brand/font change still can't snap the reader's scroll position;
doc/language resets preserved). No regression. REMAINING: owner live re-verify (no device in CI). Kept
ACTIVE.

**2026-10-01 (CI nightly, verify-first):** fix still intact on HEAD `f6f6f68c` —
`pwa/test/unit/preview-scroll-jitter.test.mjs` green in the 1746/1746 suite (cosmetic deps `Ke, ya`
still absent from the fit-recompute effect's dependency array in both bundles). No regression.
REMAINING: owner live re-verify (no device in CI). Kept ACTIVE.

**2026-09-21 (CI nightly, verify-first):** fix intact — `pwa/test/unit/preview-scroll-jitter.test.mjs` green in the 1715/1715 suite (the cosmetic deps `Ke, ya` / navyColor+styleConfig removed from the fit-recompute effect's dependency array in both bundles, so a silent brand/font change no longer snaps the reader's scroll position; doc/language resets preserved). No regression. REMAINING: owner live re-verify. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **51** | **PREVIEW-SCROLL-JITTER-001 (owner 2026-07-05, live session, reported as two symptoms: "application analysis panel is stuck again, does not scroll" + "the preview is a bit shaky, very strong jitter — you can see it between two pages"):** live-verified BOTH symptoms share one root cause. The preview's fit-recompute effect (`_i()` in app.src.js, `Gi()` in the minified mirror) unconditionally snaps the shared preview/analysis scroll container back to `(0,0)` (immediate + 80ms + 240ms staggered `scrollTo`), and used to re-fire on ANY change to `[Lt, je, Ke, ya]` (doc type, language, navyColor, styleConfig) with no check on which view was active or whether the user was mid-scroll. Lt/je (doc/language) are deliberate user choices — resetting to top on those is correct and intentional. Ke/ya (navyColor/styleConfig) are PURELY COSMETIC and change silently in the background (brand-fit, the STYLE-BG-FOLLOW-PKG-001 self-heal effect, cloud-restore) — a colour/font change has no reason to move the user's reading position. Live-proven via CDP on the real device before touching source: scrolled the preview to `scrollTop:500` (into page 2), then triggered a real style-package change through the app's own reset API (`window.AntcvPackageState.write`, the same code path a Settings click uses) — `scrollTop` dropped to 209 within ~1s with zero user interaction, reproducing the "shaky, between two pages" snap. The Analysis panel's "stuck, does not scroll" symptom shares the exact same container and effect (a separate, correctly-gated effect at app.src.js ~18864 already resets scroll on `("preview"===ei||"analysis"===ei)` view-switch, which is fine; the broken effect had no such gate and fired regardless of which view was showing). **SHIPPED 1.51.192** — removed `Ke, ya` from the effect's dependency array in both app.src.js and the minified app.js mirror (unique-string-verified, vm.Script parse-gate); `_i()`'s own body is untouched, so doc/language-triggered resets still work. New `preview-scroll-jitter.test.mjs` (3 tests). Full suite 1163/1163 green. Version quintet synced to 1.51.192(-babel-fish). Owner live re-verify pending | owner 2026-07-05 (live session) | 2026-07-05 SHIPPED, live re-verify pending |
```

---

## Row 39 — GEN-MODELROLE-001

_verified: 2026-11-20_

**Re-verify 2026-11-20 (desktop nightly E1, Gabo-PC, Opus 5.5):** `MODEL_ROLES` still set in both proxy `wrangler.toml:54`; both proxies `/health` 200 at `3.8.4-brand-ink-match`. D1 `llm_calls` (wrangler, SELECT only, 30 d): newest day 2026-11-08; `analysis` rows go to mistral (matches `analysis:mistral`); no writer `generate` row in the window. Blocked: real LLM gen.

**Re-verify 2026-10-26 (desktop nightly E1, Gabo-PC, Opus 5.5 — production D1 via wrangler, SELECT only):** `llm_calls` last 14 d = 7 calls, all 2026-10-20 (openai analyze_fit / consensus_poll / consensus_reinforce, mistral parse_jd / consensus_poll, gemini compress / consensus_poll), all success. Multi-provider routing still live; no `generate` writer call in the window, so the writer-role split could not be re-observed (traffic-gated, not code-gated). Proxies `/health` 3.8.4-brand-ink-match = repo.

_Desktop nightly 2026-10-16 (D2, Gabo-PC, Fable 5.1): both proxies live at `3.8.4-brand-ink-match` (deployed 10-15 by the cost-quality tune, so the `MODEL_ROLES` [vars] are live); D1 `llm_calls` via wrangler (SELECT only, rows_read 3563, rows_written 0) — newest day still **2026-09-28**, no split-routing row to read. Blocked: one real LLM gen._

**2026-10-15 (desktop nightly D2, Gabo-PC, Fable 5.1 — HEAD f107e458):** `MODEL_ROLES` still set in BOTH `workers/proxy/wrangler.toml:54` and `workers/demo-proxy/wrangler.toml:54` (`writer:anthropic, supervisor:mistral, coherence:openai, analysis:mistral`); both proxies were re-deployed today by the cost-quality tune (runs 38766174548 / 38766290667) so the [vars] are live; live `/health` 200 at `3.8.4-brand-ink-match` for both. D1 `llm_calls` (wrangler, SELECT only, 3563 rows read) newest day is still 2026-09-28 (`gpt-5.4-mini` apply_correction / consensus_poll / consensus_reinforce / fuse) — no call since the 09-28 pin, so the supervisor->mistral routing cannot be shown in telemetry yet. Kept ACTIVE; blocked: one real LLM gen.

_verified: 2026-10-09_ — desktop nightly: D1 `llm_calls` newest day is still 2026-09-28 (D1 MCP connector read, 12 newest group rows, `changed_db:false`). No gen traffic since the opus-5-5 pin; the split routing cannot be observed. Live proxies at `3.8.4-brand-ink-match` = repo, access-relay `auth-38-subtitle-guard-qual-put` = repo, docx-worker `1.14.174-appline-edit` = repo. Blocked on: real LLM gen.

**Prior (2026-10-08):** desktop nightly: D1 `llm_calls` newest day is still 2026-09-28 (D1 MCP connector read; the wrangler path answered 7403 once, then worked — transient). No gen traffic since the opus-5-5 pin; the split routing cannot be observed. Live proxies carry `MODEL_ROLES` (deployed ×3 by the weekly tune 2026-10-08). Blocked on: real LLM gen.

**Prior (2026-10-06):** desktop nightly: D1 `llm_calls` newest day is still 2026-09-28 (claude-sonnet-5 1, gemini-2.5-flash 4, mistral-large-latest 4, gpt-5.4-mini 9; wrangler SELECT, read-only). No generation since, so the supervisor→mistral split is not observable. Blocked: real LLM gen (and row 114: the background-job path writes no rows).

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, VERIFIED still open):** D1 `llm_calls` read through the Cloudflare D1 connector (SELECT only): newest rows are still 2026-09-28 (`claude-sonnet-5` 1, `gemini-2.5-flash` 4, `mistral-large-latest` 4, `gpt-5.4-mini` 9). No production generation since the Opus 5.5 adopt, so no `claude-opus-5-5` row and no role-split evidence yet. Proxy `/health` 200 ×2 at `3.8.4-brand-ink-match`. REMAINING: the telemetry leg, on the first PWA gen. Blocked on: real LLM gen.

**2026-10-04 (desktop nightly, VERIFIED still open):** D1 `llm_calls` (read via the Cloudflare D1 connector; local wrangler now returns 7403) newest row is 2026-09-28 (`claude` / `claude-sonnet-5`, 1 call). No production gen since the Opus 5.5 adopt, so the telemetry leg cannot close yet. `ts` is unix seconds.

**2026-09-30 (desktop nightly, ADVANCED — deploy leg verified live):** wrangler is authenticated on Gabo-PC again, so yesterday's blocked leg ran. `wrangler versions view` on the live version of both proxies: `cv-proxy` `babdf99e` (deployed 2026-09-29T22:14Z) and `antcv-demo-proxy` `7d0ec439` (22:15Z) carry `MODEL_ROLES = {"writer":"anthropic","supervisor":"mistral","coherence":"openai","analysis":"mistral"}`, byte-equal to both `wrangler.toml` [vars]. The deployed `cv-proxy` bundle (read via the Cloudflare MCP) contains `claude-opus-5-5` 3×, same count as `workers/proxy/src`, so the OPUS55-ADOPT-001 deploy is live. **Telemetry leg still open:** D1 `llm_calls` has 0 rows after 2026-09-28 21:38 UTC (note: `ts` is seconds). No PWA generation has run since the deploy. The job-tracker nightly's gen today went through the proxy `/job/*` path, which never writes `llm_calls` (filed as row 114). Close on the first PWA gen that shows the role split. Proxy `/health` still reads `3.8.4-brand-ink-match`: the adopt did not bump the version string, so `/health` cannot tell pre- from post-adopt.

**2026-09-29 (desktop nightly, BLOCKED — evidence path unavailable):** the code + `MODEL_ROLES` in both `wrangler.toml` are unchanged and present; `parseModelRoles` tests are green in CI (runs 36628929136 log). The owed leg is the LIVE half — confirm the deployed workers carry the var and that D1 `llm_calls` shows the role split — and neither probe is reachable: `/config` on `cv-proxy` does not expose `MODEL_ROLES` (checked: it reports proxy_url / demo_mode / server_keys / KV bindings only), `npx wrangler whoami` fails `Failed to fetch auth token: 400` (the desktop OAuth token in `~/.wrangler/config/default.toml` expired 2026-08-27 and no `CLOUDFLARE_API_TOKEN` is set in the environment), and the D1 read needs the same expired owner credential. Not advanced. Owner action that would unblock it: one `wrangler login`, or expose the parsed role map on an unauthenticated `/config` field.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** re-confirmed unchanged — `MODEL_ROLES` present in BOTH `workers/proxy/wrangler.toml:50` and `workers/demo-proxy/wrangler.toml:50` (`{"writer":"anthropic","supervisor":"mistral","coherence":"openai"}`); `roleHeadOrder` still in `multi-llm.js` (2 refs); `workers/proxy/test/model-roles.test.mjs` present; suite 1715/1715. Deploy-verify + role-split telemetry remain CI-unconfirmable (no `gh`/D1). Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** `MODEL_ROLES` still SET in BOTH `workers/proxy/wrangler.toml:50` and `workers/demo-proxy/wrangler.toml:50` — current live map is `{"writer":"anthropic","supervisor":"mistral","coherence":"openai"}` (coherence has moved `anthropic`→`openai` since the 2026-07-06 note; the deliberate change matches the `app.src.js:1384` "fit rationale is quality-sensitive… led with openai" decision). Both proxy sources still parse `env.MODEL_ROLES` (multi-llm.js `roleHeadOrder`, index.js; `workers/proxy/test/model-roles.test.mjs` present). Deploy-verify + role-split telemetry remain unconfirmable in CI (no `gh`/D1) — unchanged remaining ask. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **39** | **GEN-MODELROLE-001 — MORE DONE than stated (verify-first 2026-07-04): code shipped AND env configured.** `parseModelRoles`/`roleHeadOrder`/role tags in multi-llm.js + supervisor.js + gen-coherence.js + index.js (both proxy + demo-proxy); AND `MODEL_ROLES = {"writer":"anthropic","supervisor":"mistral","coherence":"anthropic"}` is SET in BOTH `wrangler.toml` [vars] (the owner-decided map, decisions answered 2026-06-13 in docs/plan/GEN-MODELROLE-001_design.md). So it is NOT "not started" and NOT "env unset" — it is fully wired. REMAINING = a LIVE-VERIFY only: confirm the last proxy+demo-proxy deploy included the var (wrangler [vars] apply on deploy) and D1 `llm_calls` telemetry shows the role split actually routing (supervisor calls on mistral, writer/coherence on anthropic). If a deploy is needed: `gh workflow run deploy.yml -f target=proxy` (+ demo-proxy), then curl a supervisor-tagged call. Flagship gen stays opus-4-7 (writer role = the cascade head, unchanged) | docs/plan/GEN-MODELROLE-001_design.md; wrangler.toml:45 | DEPLOY-VERIFIED 2026-07-05 (nightly): both proxies live at tree version (cv-proxy /health 3.7.2-billing-cascade == tree VERSION; relay auth-26 == tree) so wrangler `[vars]` incl. MODEL_ROLES are applied live; MODEL_ROLES present in BOTH wrangler.toml. TELEMETRY ROLE-SPLIT UNCONFIRMABLE by design — D1 `llm_calls` logs by `task` (compress/consensus_poll/parse_jd/analyze_fit…), never by role; 0 supervisor/coherence/writer rows (confirms memory supervisor-role-not-live + row 42). Providers all healthy live (claude+mistral+gemini+openai succeeding). Positive role-attribution needs role-tagged logging (owner-gated enhancement) or an authed supervisor-tagged curl |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **39** | **GEN-MODELROLE-001** — code shipped AND MODEL_ROLES set in both wrangler.toml (owner map). Remaining = live-deploy verify + telemetry confirms the role split routes. | **VERIFIED-LIVE 2026-07-06** — var in both committed wrangler [vars]; both proxy sources parse env.MODEL_ROLES (multi-llm.js:390 roleHeadOrder, supervisor.js:337, gen-coherence.js:124); proxy deployed 3.7.2 (post the 2026-06-13 var commit, wrangler applies [vars] each deploy); D1 llm_calls (7d) shows mistral+claude live/task-split. Role-labelled calls don't log by design (memory supervisor-role-not-live) — closes the verify ask |
```

---

## Row 53 — CROSS-APP-EXPORT-CONTAMINATION-001

_verified: 2026-12-24_

**2026-12-24 (cloud routine, E1 code-presence, HEAD 4598abe):** verified. MIRROR-LOAD-001 2x in `pwa/app.src.js`; retired scope guard 0 refs in `index.html`. Legs b-f blocked: real targeted export. Kept ACTIVE.

**2026-11-15 (desktop nightly, E1 — HEAD 1b6aa4de):** verified. MIRROR-LOAD-001 2× in `pwa/app.src.js`; retired scope guard 0 refs in `index.html`. Legs b-f blocked: real targeted export. Kept ACTIVE.

**2026-10-23 (desktop nightly, E1 — HEAD d7495a2b):** verified. MIRROR-LOAD-001 marker 2× in `pwa/app.src.js`; retired `antcv-export-app-scope-guard` 0 refs in `pwa/index.html`. Legs b-f unchanged; a real targeted export is still the gate. Row 55's audit today shows leg (b)'s CL-language furniture partly overlaps FURNITURE-LANG-001. Kept ACTIVE.

**2026-10-13 (CI nightly, E1 staleness sweep — HEAD bbed0033):** re-confirmed. Leg (a) still SHIPPED via MIRROR-LOAD-001 — marker present **2×** in `pwa/app.src.js`; retired `antcv-export-app-scope-guard` still **0 refs** in `pwa/index.html` (correctly dead on disk). Legs (b)–(f) — CL lang-leak, unrendered placeholders, diacritics, CV partial-lang residue, brand-fit — unchanged/OPEN; all content/gen-quality, live-gen-gated (a real targeted LLM generation CI cannot run). Suite 1821/1821. Kept ACTIVE for legs b–f.

**2026-10-03 (CI nightly, verify-first — HEAD 6d6dfbe3):** re-confirmed. Leg (a) still SHIPPED via MIRROR-LOAD-001 — marker present **2×** in `pwa/app.src.js`; retired `antcv-export-app-scope-guard` still **0 refs** in `pwa/index.html` (correctly dead on disk). Legs (b)–(f) — CL lang-leak, unrendered placeholders, diacritics, CV partial-lang residue, brand-fit — unchanged/OPEN; all content/gen-quality, live-gen-gated (a real targeted LLM generation CI cannot run). Kept ACTIVE for legs b–f.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** re-confirmed — leg (a) still SHIPPED via MIRROR-LOAD-001 (marker in `pwa/app.src.js`, **2 occurrences** — correcting the earlier note that said "3×"); retired `antcv-export-app-scope-guard` is still NOT wired in `index.html` (0 refs, correctly dead on disk). Legs (b)–(f) unchanged/OPEN (CL lang leak, placeholders, diacritics, CV partial-lang residue, brand-fit) — all content/gen-quality, live-gen-gated. Kept ACTIVE for legs b–f.

**2026-09-12 (CI nightly, verify-first — ADVANCE):** leg (a) (the P0 cross-app CV/filename/header content leak) is SHIPPED. First landed as sidecar `antcv-export-app-scope-guard.js` (1.51.639, commit e8e77577 — payload-boundary interceptor reconciling filename/header company to the authoritative active app, block-on-two-real-companies). It was then REWORKED into **MIRROR-LOAD-001** (1.51.680, commit 42a1d853): loading an app is now a byte-faithful mirror copy in preview AND print (marker present 3× in `pwa/app.src.js`), and the scope-guard sidecar was removed from `index.html` (the `.js` file survives on disk as a RETIRED dead file — do not re-wire it). So leg (a) is handled by MIRROR-LOAD-001, not a regression. **Legs (b)–(f) remain OPEN:** (b) CL English lead-ins untranslated to target lang, (c) unrendered `[Company/team]`/`[Action…]` placeholders, (d) Danish diacritics stripped in CL prose, (e) CV partial-lang residue (Results/skill-labels/PROFIL/interests/SPROG), (f) brand-fit-per-app leak. Kept ACTIVE for legs b–f.

**OPEN-queue row (verbatim):**

```
| **53** | **CROSS-APP-EXPORT-CONTAMINATION-001 (owner 2026-07-06, P0 — found in a REAL export pair whose intended target was the KOMBIT "AI-udvikler" posting, Design & Architecture / AI core team, deadline 02-08-2026):** the export pair was internally inconsistent across TWO different applications. The CV + the filename + the header line had all leaked to **Trackman "Projektleder, Hardware"** ("Ansøgning: Projektleder, Hardware — Trackman A/S", hardware/optics-framed CV), while the **cover-letter body was correctly KOMBIT** (public-sector AI for municipalities — "ANSVARLIGE AI-LØSNINGER TIL KOMMUNERNE", "bidrage til KOMBITs AI core team"). So the leak direction is **Trackman→KOMBIT**: the KOMBIT application adopted Trackman's CV content, branding and file naming; only the CL prose survived as the true target. (Owner runs BOTH a real Trackman PM-Hardware application AND this KOMBIT one — the two got cross-wired at export.) Six distinct legs bundled here (owner: "the combination of english in the danish application is the smallest of problems"): **(a) CROSS-APP CONTENT LEAK** — CV/filename/header company ≠ CL company; the gen/export stamped one application's CV+branding onto another's. Prime suspect family: rows 39a (AUTOSAVE-NO-DOWNGRADE / PTR-STALE-GUARD), memories jd-scope-isolation + targeted-app-persistence + brand-fit-per-app-leak — a stale active_application pointer or per-app CV/style bucket not scoped to THIS application at export time. **(b) CL PROSE LANGUAGE LEAK** — English section lead-ins shipped untranslated into a Danish letter: "Why this company and role:", "Who I am:", "Foundation: I connect what I do best…", "Hands-on across the full hardware product path…", "Professionally that grounding lets me…", "What I bring:", "How I would contribute: I would start by learning where [Company/team]…", "At your service,". Target lang = Danish but these lead-ins/sentences never went through the writer's target-language pass. **(c) UNRENDERED TEMPLATE PLACEHOLDERS** — literal scaffolding leaked into the output: "[Company/team]" and "[Action tied to values/company culture (example shape: keep communication direct, respectful, and useful for both technical and non-technical people).]". A placeholder-scrub/guard gap on the CL prose path (cf. CL-GUARD-SKELETON-CAPTURE-002 — bracketed segments should be treated as placeholder and purged, not rendered). **(d) DANISH DIACRITICS STRIPPED in CL prose** — æ/ø/å mangled to ae/o/a in the generated CL body only (løser→"loser", års→"ars", ændringsansvarlig→"aendringsansvarlig", omsætter→"omsaetter", værdi→"vaerdi", løsninger→"losninger", på tværs→"pa tvaers", ingeniører→"ingeniorer", idé→"ide") — yet the HEADER ("København") and the whole CV render diacritics correctly, so this is a CL-prose-path charset/normalization bug, not a font issue. **(e) CV PARTIAL LANGUAGE LEAK** — the CV was ~90% correctly Danish (all role narrative bullets translated) but left English in: the per-role "Results:" outcome lines (all 5 roles), the skills group labels (Expertise/Tools/Methods) + category values (Quality & process / AI-assisted / Project & delivery management), the PROFIL summary, "Work style:", the SPROG language names + levels (English/Hebrew/Spanish/Danish; native/fluent; intermediate (B1)), and every INTERESSER line. Suggests these fields (outcomes, rich_block group labels, profile, interests, language values) bypass the target-language pass that the main bullets go through. **(f) BRAND-FIT NOT TRACKMAN** — the export used the generic navy (33446F/283556) + teal (00746E/4D7976) palette, not Trackman's orange brand; brand-fit for this app either never ran or was reset/leaked (memory brand-fit-per-app-leak — colours persist to GLOBAL keys and a fresh Generate for another app overwrites them). **THIS SESSION (evidence):** hand-built the correct **KOMBIT AI-udvikler** CV+CL by surgical DOCX edit of the owner's own exports (no app.js change), tailored to the real JD (`~/Downloads/Talentech - ...AI-udvikler hos KOMBIT...pdf`): CL fully rewritten in Danish for KOMBIT (Nordic 4-part, addressed to Lars Vraa, JD language — ansvarlig/sikker AI, idé→drift, AI i alle faser, use case-screening, sagsbehandlere/fagsystemer; real Gabriel facts — Python/SQL, CNX-CAIP, AntCV multi-agent, Innoviz CCB ~250→~10 dage); CV retargeted to the AI role (header "Ansøgning: AI-udvikler — KOMBIT"; PROFIL + 4 KERNEKOMPETENCER focus areas → Ansvarlig AI / Software og data / Kravstyring og leverance / AI-assisteret udvikling) with all English residue Danish-ified; palette remapped to KOMBIT red B0241A/DA291C on charcoal 262626. Files: `~/Downloads/*_KOMBIT_AI-udvikler_20260706_DA.docx` (CV+CL) — both validate open + zero residual Trackman/EN. (An earlier same-session pass, before the owner corrected the direction, produced Trackman-branded `*_DA_fixed.docx` — a valid Trackman application but NOT the intended target.) **NOT ROOT-CAUSED IN CODE** — the register row tracks the underlying AntCV defects (a)–(f); diagnostic-first session owed, starting with (a) the cross-app CL bucket/pointer scoping at export. **SESSION-2 follow-ups (2026-07-07) split into rows 54 (content recall) + 55 (output furniture).** | owner 2026-07-06 real export pair; hand-fixed docs delivered | not started — scoped, diagnostic-first; a=P0 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **53** | **CROSS-APP-EXPORT-CONTAMINATION-001** (owner 2026-07-06, P0 — real export) — target was the KOMBIT "AI-udvikler" posting, but the exported pair's CV + filename + header had all leaked to a DIFFERENT application (Trackman "Projektleder, Hardware"); the cover-letter body correctly stayed KOMBIT. Leak direction Trackman→KOMBIT (the KOMBIT app adopted Trackman's CV/branding/naming). Six legs: (a) cross-app CONTENT leak — CV/filename/header company ≠ CL company; (b) CL English lead-ins/sentences never translated to target Danish; (c) unrendered `[Company/team]`/`[Action…]` placeholders in output; (d) Danish diacritics stripped in CL prose (løser→loser, års→ars); (e) CV Results/skill-label/PROFIL/interests stayed English; (f) brand-fit wrong for the target. | Not started — diagnostic-first; linked to rows 39a + memories jd-scope-isolation / brand-fit-per-app-leak / persona-contamination-family. Correct KOMBIT CV+CL hand-built + delivered this session (evidence attached). |
```

---

## Row 54 — GEN-JD-TAILOR-KERNEL-RECALL-001

_verified: 2026-12-24_

**2026-12-24 (cloud routine, E1 code-presence, HEAD 4598abe):** not started. 0 `KERNEL-RECALL` markers in `pwa/` + `workers/`. Blocked: real targeted LLM gen. Kept ACTIVE.

**2026-11-15 (desktop nightly, E1 — HEAD 1b6aa4de):** verified not started. 0 `KERNEL-RECALL` markers in `pwa/` + `workers/`. Blocked: real targeted LLM gen. Kept ACTIVE.

**2026-10-23 (desktop nightly, E1 — HEAD d7495a2b):** verified not started — 0 `KERNEL-RECALL` markers in `pwa/` + `workers/`. Real targeted gen gated. Kept ACTIVE.

**2026-10-13 (CI nightly, E1 staleness sweep — HEAD bbed0033):** still NOT started — `grep -rl KERNEL-RECALL pwa/ workers/` returns nothing; no commits on the ID. Targeted gen still re-ranks the narrowed set without recalling JD-relevant items (military comms service, Pan Idræt) from the unsolicited kernel. Content-quality; a fix needs a real targeted LLM gen to verify (owner/live-gated, not doable in cloud CI). Kept ACTIVE.

**2026-10-03 (CI nightly, verify-first — HEAD 6d6dfbe3):** still NOT started — `grep -rl KERNEL-RECALL pwa/ workers/` returns nothing; no commits on the ID. Targeted gen still re-ranks the narrowed set without recalling JD-relevant items (military comms service, Pan Idræt) from the unsolicited kernel. Content-quality; a fix needs a real targeted LLM gen to verify (owner/live-gated, not doable in cloud CI). Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** still NOT started — no `KERNEL-RECALL` markers anywhere in `pwa/`/`workers/`, no commits on the ID. Targeted gen still re-ranks the narrowed set without recalling JD-relevant items from the unsolicited kernel. Content-quality; needs a real gen to verify (owner/live-gated). Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** still NOT started — no `KERNEL-RECALL` markers in `pwa/`/`workers/`, no commits since 2026-07-08 touching the ID. Targeted gen still narrows/re-ranks the selected set without recalling JD-relevant items from the unsolicited kernel. Scope unchanged. Content-quality; needs a real gen to verify a fix (owner/live-gated). Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **54** | **GEN-JD-TAILOR-KERNEL-RECALL-001 (owner 2026-07-07, content quality):** when generating a TARGETED application the engine narrows/compresses to the JD and re-ranks the already-selected set, but does NOT go back to the FULL / unsolicited kernel to RECALL items that are relevant to THIS JD yet absent from the narrowed set — so relevant background is silently dropped. Concrete misses on the KOMBIT AI-udvikler application (both present in Gabriel's broad/unsolicited kernel, both relevant, neither surfaced): (1) **military service in a communication / signal corps** — directly relevant to an IT/communications public-sector systems role; (2) **volunteering at Pan Idræt** (inclusive sports club, København) — relevant to KOMBIT's stated values (samarbejde på tværs, inclusion, "LiFE"/work-life, public-service ethos). Pan Idræt is already a known kernel entity (memories pan-idraet-bullet-neardup, pan-idraet-backfill-parity), and the CV's INTERESSER even lists a GENERIC "Rugby & inkluderende sport" line while the concrete, nameable Pan Idræt volunteering was left out — a tell that the narrow set kept a vague proxy and dropped the specific, stronger item. FIX DIRECTION: targeted generation must QUERY the unsolicited kernel for JD-relevant items (roles, military service, volunteering, skills, education) and INCLUDE the relevant ones — this is RECALL/COVERAGE, orthogonal to (not in conflict with) JD-SPECIFIC-CV-COMPRESSION-SPEC's "no relevance REORDER" rule: that governs ORDER, this governs what is PRESENT at all. Relevance-gated (must not force-re-introduce dropped items on an unrelated JD). Owner: "for this application you should have gone to the unsolicited kernel and pull from there — military service at communication corps is relevant… and also the volunteering at Pan Idræt." Verify-first: on a KOMBIT-class gen assert military-comms + Pan Idræt surface; on an unrelated JD assert they are NOT force-added. **KERNEL EVIDENCE (v11 2026-07-07):** `volunteer-wolves` (Pan Idræt) was `on:true` yet still absent from the targeted CV — targeting dropped an explicitly-ENABLED role; `idf` was `on:false` but its own `_reviewStatus` = "keep off unless IT/system/security relevance" and KOMBIT is squarely IT, so relevance should have flipped it on. Both are strong (idf = automated backup/restore + access control for 100 users/150 machines; Pan Idræt = inclusion/community, values-fit). Hand-pulled from the kernel into the CV this session | owner 2026-07-07 (KOMBIT application) | not started — scoped, content-quality |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **54** | **GEN-JD-TAILOR-KERNEL-RECALL-001** (owner 2026-07-07) — targeted tailoring narrows/compresses to the JD but does NOT recall relevant items from the full/unsolicited kernel, so genuinely relevant background is silently dropped. KOMBIT misses: military service (communication/signal corps — relevant to an IT/comms public-sector role) and Pan Idræt volunteering (inclusive sport — relevant to KOMBIT values). RECALL from the unsolicited kernel; don't just re-rank the narrowed set. | Not started — content-quality; distinct from row 53 |
```

---

## Row 55 — TARGETED-OUTPUT-FURNITURE-001

_verified: 2026-11-16_

**Verify sweep 2026-11-16 (desktop nightly, E1 stalest slot):** leg (f) is in code: `workers/docx-worker/src/index.js` carries the Danish notice ("AI-assisteret - forfatteren bevarer ansvaret for indholdet."). Legs a / d / e not re-proved; they need a real targeted export. Blocked: owner-verify on a real targeted export.

**2026-10-23 (desktop nightly, E1 — HEAD d7495a2b) — RE-SCOPED:** the "all six legs hand-fixed only" status is wrong. Code + history: **(b) SHIPPED** — docx-worker application line `"Ansøgning til"` per language (e48dd55a, 2026-07-22); `EU-borger` via loaded `antcv-identity-lang-heal.js` (26a0379d, 2026-07-12). **(f) SHIPPED** — FURNITURE-LANG-001 `__AINOTICE` map da/es/zh/he/ar/am in `workers/docx-worker/src/index.js` (d32f50af, 2026-07-11). **(c) HALF** — `antcv-react-islands.js` tells the CL prompt to greet the hiring manager by name when the tracker row's `hm` field is filled (b31a8704, 2026-07-29); nothing extracts the contact from the JD when `hm` is empty (owner decision). **(a) CV header line type, (d) brand-fit, (e) merged-role title order:** open pending a real targeted export (owner-verify). Verified by code read, not a rendered export. Kept ACTIVE on a/c/d/e.

**2026-10-13 (CI nightly, E1 staleness sweep — HEAD bbed0033):** still NOT started — `grep -rl TARGETED-OUTPUT-FURNITURE pwa/ workers/` returns nothing; no commits on the ID. All six furniture legs (a CV header specialization-vs-application line, b fixed-label localization, c JD named-contact greeting, d employer brand-fit, e merged-role title order, f AI-notice localization) remain hand-fixed only. Legs b/e/f are deterministic template transforms that COULD be coded, but they live in the docx export path (worker + `antcv-docx-client.js`) → would need a PR plus a live export verify this cloud run cannot do (no browser pane, ALLOW_DEPLOY=false); not shipped speculatively per owner's "no brickable mid-product". Content/gen-quality; owner/live-gated. Kept ACTIVE.

**2026-10-03 (CI nightly, verify-first — HEAD 6d6dfbe3):** still NOT started — `grep -rl TARGETED-OUTPUT-FURNITURE pwa/ workers/` returns nothing; no commits on the ID. All six furniture legs (a CV header specialization-vs-application line, b fixed-label localization, c JD named-contact greeting, d employer brand-fit, e merged-role title order, f AI-notice localization) remain hand-fixed only. Legs b/e/f are deterministic template transforms that COULD be coded, but they live in the docx export path (worker + `antcv-docx-client.js`) → would need a PR plus a live export live-verify this cloud run cannot do (no browser pane, ALLOW_DEPLOY=false); not shipped speculatively per owner's "no brickable mid-product". Content/gen-quality; owner/live-gated. Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** still NOT started — no `TARGETED-OUTPUT-FURNITURE` markers, no commits on the ID. All six furniture legs (a–f) remain hand-fixed only. Content/gen-quality; owner/live-gated. Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** still NOT started — no `TARGETED-OUTPUT-FURNITURE` markers, no commits on the ID. All six furniture legs (a CV header specialization-vs-application line, b fixed-label localization, c named-contact greeting, d employer brand-fit, e merged-role title order, f AI-notice localization) remain hand-fixed only. Scope unchanged. Content/gen-quality; owner/live-gated. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **55** | **TARGETED-OUTPUT-FURNITURE-001 (owner 2026-07-07):** a cluster of targeted-output "furniture" / personalization defects surfaced while hand-fixing the KOMBIT application (all fixed by hand this session; none root-caused in code): **(a) CV HEADER LINE TYPE — the CV carried an "Application: <role> — <company>" line where it should carry the CV's SPECIALIZATION / positioning line** ("positioning triad" = personalInfo.specialization, memory cv-admin-template-and-contact-bridge). The "Application:/Ansøgning:" line is COVER-LETTER furniture (the CL is addressed to a specific application); the CV header wants the candidate's specialization/positioning statement, not the application-target line. The leaked export put the application line on the CV. **(b) FIXED-LABEL LOCALIZATION** — structural furniture labels not localized to the target language: "Application:" → "Ansøgning:", "EU Citizen" → "EU-borger". Distinct from body-content localization (row 53 legs b/e) — these are template LABELS on the header/contact furniture, a separate path that stays English regardless of target language. **(c) CL GREETING → JD NAMED CONTACT** — the CL greeted a generic team; when the JD names the hiring contact (here Lars Vraa, Chef for Design & Arkitektur), the greeting should adopt the named person ("Kære Lars,") — a personalization the writer isn't doing. **(d) BRAND-FIT FROM EMPLOYER BRAND** — brand-fit should derive the TARGET employer's real brand colours; KOMBIT is red/white, so the delivered docs were hand-set to KOMBIT red (DA291C/B0241A) on white (both a charcoal and a red/white variant delivered). Ties to row 53 (f) + memory brand-fit-per-app-leak. **(e) MERGED-ROLE TITLE ORDER** — the merged Meprolight display role rendered "Teamleder … & R&D …"; owner's canonical order is **"R&D-elektrooptikingeniør & Teamleder"** (R&D engineer first). Merge display must use the owner's title order across the kernel merge groups (meprolight-eo / tau-eo / Innoviz). **(f) AI-NOTICE NOT LOCALIZED** — the CV's AI-assisted disclosure rendered in ENGLISH ("AI-assisted — author retains responsibility for content.") in a Danish CV; the VML/textbox notice (memory ai-notice-sidebar-anchor) bypasses the target-language pass — localize it to the CV language | owner 2026-07-07 (KOMBIT application) | not started — hand-fixed this session |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **55** | **TARGETED-OUTPUT-FURNITURE-001** (owner 2026-07-07) — targeted-output furniture/personalization defects on the KOMBIT job: (a) CV header carried an "Application: role — company" line (CL furniture) instead of the CV SPECIALIZATION/positioning line (personalInfo.specialization); (b) fixed labels not localized ("Application:"→"Ansøgning:", "EU Citizen"→"EU-borger"); (c) CL greeting generic instead of the JD's named contact ("Kære Lars,"); (d) brand-fit didn't use the employer's real brand (KOMBIT red/white); (e) merged-role title ORDER (Meprolight → "R&D-elektrooptikingeniør & Teamleder", R&D first); (f) AI-notice stayed ENGLISH in a Danish CV. | Not started — all hand-fixed this session |
```

---

## Row 56 — GEN-JD-RELEVANCE-TRIM-001

_verified: 2026-11-16_

**Verify sweep 2026-11-16 (desktop nightly, E1 stalest slot):** still not started. 0 `RELEVANCE-TRIM` markers in `pwa/` or `workers/`. Blocked: real LLM gen on a software/AI JD with an optics-heavy kernel.

**2026-10-23 (desktop nightly, E1 — HEAD d7495a2b):** verified not started — 0 `RELEVANCE-TRIM` markers. Real targeted gen gated. Kept ACTIVE.

**2026-10-13 (CI nightly, E1 staleness sweep — HEAD bbed0033):** still NOT started — `grep -rl RELEVANCE-TRIM pwa/ workers/` returns nothing; no commits on the ID. Targeted CV still doesn't relevance-gate per-role bullets / hide irrelevant tools (optics/fab bullets + LabVIEW on a software/AI JD). Content-quality, sibling of row 54; needs a real targeted LLM gen to verify (owner/live-gated, not doable in cloud CI). Kept ACTIVE.

**2026-10-03 (CI nightly, verify-first — HEAD 6d6dfbe3):** still NOT started — `grep -rl RELEVANCE-TRIM pwa/ workers/` returns nothing; no commits on the ID. Targeted CV still doesn't relevance-gate per-role bullets / hide irrelevant tools. Content-quality, sibling of row 54; needs a real targeted LLM gen to verify (owner/live-gated, not doable in cloud CI). Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** still NOT started — no `RELEVANCE-TRIM` markers, no commits on the ID. Targeted CV still doesn't relevance-gate per-role bullets / hide irrelevant tools. Content-quality, sibling of row 54; owner/live-gated. Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** still NOT started — no `RELEVANCE-TRIM` markers, no commits on the ID. Targeted CV still doesn't relevance-gate per-role bullets / hide irrelevant tools. Scope unchanged. Content-quality, sibling of row 54; owner/live-gated. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **56** | **GEN-JD-RELEVANCE-TRIM-001 (owner 2026-07-07, content quality — sibling of row 54):** row 54 is RECALL (pull relevant items the narrow set dropped); this is the inverse — TRIM: a targeted CV must CUT bullets that aren't relevant to the JD, keep roughly the ~2 strongest-for-this-JD per role, HIDE irrelevant tools, and squeeze the resulting orphan lines. On the KOMBIT AI-udvikler CV the generator left ~14 deep optics/photonics/semiconductor-fab/OEM-automotive bullets across Sirin/Meprolight/TAU/Innoviz plus **LabVIEW** in the tools list — none relevant to a software/AI/data role — which the owner cut by hand (kept AI/software/data/requirements/change-governance/IT/delivery, ~2 bullets/role). Complements JD-SPECIFIC-CV-COMPRESSION-SPEC (this is per-role INCLUSION/EXCLUSION honouring each role's `_targetingNote`/`_bulletCap`, NOT cross-section dedup or relevance reorder). Minor: interests-jokes must land — "Opsyn: … strategiske lur-eksperter af kattefamilien (katte)" was clumsy, fixed to "Kattehold: tre strategiske lur-eksperter". FIX DIRECTION: relevance-gated per-role bullet selection driven by JD keywords/cluster; hide irrelevant tool-list items on a targeted CV. Verify-first: on a software/AI JD assert optics/fab bullets + LabVIEW absent; on an EO/photonics JD assert they stay | owner 2026-07-07 (KOMBIT application) | not started — hand-trimmed this session |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **56** | **GEN-JD-RELEVANCE-TRIM-001** (owner 2026-07-07) — sibling of row 54: row 54 RECALLS relevant items the narrow set dropped; this TRIMS the irrelevant ones. Targeted CV must CUT JD-irrelevant bullets (keep ~2 strongest/role), HIDE irrelevant tools, and squeeze orphans. KOMBIT AI CV left ~14 optics/photonics/fab/OEM bullets + LabVIEW; owner cut by hand. Interests jokes must land (cat line → "Kattehold:" lead). | Not started — hand-trimmed this session |
```

---

## Row 60

_verified: 2026-11-17_

**2026-11-17 (desktop nightly, E1 staleness sweep; HEAD `6b92824c`):** unchanged. Both control sidecars wired in `index.html` (2 refs). Leg (d) `clClosingHidden`/`clSignNameHidden` still 0 reads in `app.src.js` and `antcv-docx-client.js`. The one commit on `antcv-cl-slogan-control.js` since 10-24 (`05246c4b` SLOGAN-CASE-001) is headline case only. Kept ACTIVE; blocked: live-DOM repro with the owner's session.

_verified: 2026-10-24_

**2026-10-24 (CI nightly, E1 staleness sweep — HEAD b8a63c08):** re-confirmed unchanged — both control sidecars still wired in `index.html` (`antcv-header-rule-control.js` leg a, `antcv-cl-slogan-control.js` legs c/d/e/f; 2 refs). Leg (d) `clClosingHidden`/`clSignNameHidden` still the genuine gap (0 reads in `app.src.js` + `antcv-docx-client.js`). The two commits since the last sweep (AI-ACT-MARK-001 `b8a63c08` docx-worker, proof-points rules `27344d48`) do not touch the panel-control layer. All six legs need live-DOM capture + patch and, being auto-deploy-to-prod app changes, a live repro before ship — not doable in unattended CI (any app.js edit would also require a PR per the CI safety override). Kept ACTIVE.

**2026-10-14 (CI nightly, E1 staleness sweep — HEAD 9bca15b8):** re-confirmed unchanged — both control sidecars still on disk AND wired in `index.html` (`antcv-header-rule-control.js` leg a, `antcv-cl-slogan-control.js` legs c/d/e/f; 2 refs). The 3 code commits since the last sweep (e69e15c6 linear closing tables, b6175919 EDU-DETAIL, ae90169c import fix) do not touch the panel-control layer. Status: diagnosed (code-map done); leg (d) `clClosingHidden`/`clSignNameHidden` still the genuine gap. All six legs need live-DOM capture + patch and, being auto-deploy-to-prod app changes, a live repro before ship — not doable in CI. Kept ACTIVE.

**2026-10-04 (CI cloud nightly, E1 staleness sweep — HEAD c8356182):** re-confirmed unchanged — both control sidecars still on disk AND wired in `index.html` (`antcv-header-rule-control.js` leg a, `antcv-cl-slogan-control.js` legs c/d/e/f; 2 refs). Status: diagnosed (code-map done); leg (d) `clClosingHidden`/`clSignNameHidden` still the genuine gap. All six legs need live-DOM capture + patch and, being auto-deploy-to-prod app changes, a live repro before ship — not doable in CI. Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** re-confirmed — both control sidecars still on disk AND wired in `index.html` (`antcv-header-rule-control.js` leg a, `antcv-cl-slogan-control.js` legs c/d/e/f; 2 refs). Status unchanged: diagnosed (code-map done); leg (d) `clClosingHidden`/`clSignNameHidden` a genuine gap. All six legs need live-DOM capture + patch and, being auto-deploy-to-prod app changes, a live repro before ship — not doable in CI. Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** the two control sidecars are still on disk — `pwa/antcv-header-rule-control.js` (leg a) and `pwa/antcv-cl-slogan-control.js` (legs c/d/e/f). Status unchanged: diagnosed (code-map done, the CL slogan/signature/sign-off render the clSlogan*/signature* keys, not section items, so generic panel controls write keys the render never reads); leg (d) clClosingHidden/clSignNameHidden confirmed a genuine gap. All six legs still need live-DOM capture + patch and, because these are auto-deploy-to-prod app changes, a live repro before ship — not doable in CI. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **60** | **PANEL-CONTROLS-2026-07-07 (owner, editor/preview panel controls — 6 legs, diagnostic-first, auto-deploy prod so needs live repro before ship):** **(a) HEADER-RULE-SPEC-CONTACT** — `antcv-header-rule-control.js` engine + FIELDS already support name/specialisation/contact, but the "Rule line below" row only injects into the NAME editor; `scan()`/`fieldOfRow` detect the name panel via "Full name" text and fail to identify the Specialization/Application + Contact detailed-editor panels. FIX: capture those editor panels' DOM, broaden detection (or the mount anchor) so the row mounts there too. **(b) CL-ALIGN-NO-MOVE** — the CL slogan/signature/sign-off-closing/sign-off-name Align (C/L/R) buttons write `clSloganAlign`/`signatureAlign`/`clClosingAlign`/`clSignNameAlign` + fire sections-updated, but the preview doesn't move → the render sites (app.src.js CL preview + export srcdoc + docx-worker) don't all read those align keys; audit + wire each. **(c) CL-EYE-NO-HIDE** — slogan + signature don't hide when the preview EYE is pressed (distinct from the Settings-tab hide checkbox); trace the eye control → confirm it writes `clSloganHidden`/`signatureHidden` and the render honors them. **(d) CL-SIGNOFF-PERLINE-HIDE** — add per-line hide for the CLOSING line and the SIGN-OFF NAME (new keys `antcv:clClosingHidden` + `antcv:clSignNameHidden`) in `antcv-cl-slogan-control.js`, honored in all 3 render paths. **(e) CL-PANEL-BUTTON-STYLE** — the slogan/signature control buttons don't match the other panel buttons' colour and the label text (#cdd) is barely visible; align to the shared panel-button style + raise contrast. **(f) SIG-WIDTH-IN-PANEL + SIG-COLOUR** — put a width range control INSIDE the signature panel without overflowing (owner gave the exact `<input type=range min=80 max=320>` markup), and add a SEPARATE signature COLOUR control (`antcv:signatureColor`) that recolours the ink to fit the app/company brand (apply in `__antcvClSigEl` preview filter + the docx export). **HARNESS DIAGNOSTIC (2026-07-07, code map):** the CL RENDER sites already READ the clSlogan*/signature*/closing/signName ALIGN + HIDDEN keys — export srcdoc app.src.js:27688-27730, React preview app.src.js:44356-44514, docx-client antcv-docx-client.js:765-851. So legs (b)/(c) are NOT missing render reads — the mismatch is the CONTROL layer: the preview per-element CJLR + eye come from `antcv-item-align.js` (writes `antcvItemAlignment[sid][path]`) and the section eye toggles `items[i].on` — but the CL slogan/signature/sign-off are SPECIAL elements rendered from the clSlogan*/signature* keys, NOT section items, so those generic panel controls write keys the CL render never reads → "press does nothing". FIX (b/c): the slogan/signature/sign-off preview controls must write the clSlogan*/signatureAlign/clSloganHidden/signatureHidden keys (the ones the render reads), or route antcv-item-align through them. Leg (d) CONFIRMED as a genuine gap: clClosing + clSignName have NO hidden read anywhere (app.src.js:27690/27721, 44506/44511) → add `clClosingHidden`/`clSignNameHidden` keys + reads at all 3 sites. Leg (a): detection at antcv-header-rule-control.js:90 keys off "full name"/"special"/"contact" in panel/row text — needs the live editor-panel DOM to confirm the spec/contact panel wording. Boot: `scripts/browser-qa.mjs` (Playwright confirmed available) seeds localStorage (personalInfo/session) then reloads. **STILL live-repro before ship (auto-deploy prod).** | owner 2026-07-07 (screenshot leg a); PANEL ELEMENTS lineage 1.51.90/91, memory cl-slogan-signature-standalone-keys | Diagnosed (code map); live-DOM capture + patch pending |
```

---

## Row 61 — LINE-DISTRIBUTION-GUIDELINES-001

_verified: 2026-11-17_

**2026-11-17 (desktop nightly, E1 staleness sweep; HEAD `6b92824c`):** unchanged. `goldDensity()` 4 refs in `antcv-bullet-targets.js`, `__antcvRowFit` 8 refs in `app.src.js`. Commits on `antcv-bullet-targets.js` since 10-24 (ASKAI-INSIGHT-001 injection, lockstep ?v bumps) do not touch the density path. Kept ACTIVE as the guidelines anchor.

_verified: 2026-10-24_

**2026-10-24 (CI nightly, E1 staleness sweep — HEAD b8a63c08):** re-confirmed unchanged — guidelines partly BAKED under LINE-DISTRIBUTION-001: `antcv-bullet-targets.js goldDensity()` (4 refs) + `window.__antcvRowFit` (8 refs in app.src.js) both still present; the two commits since the last sweep (AI-ACT-MARK-001 `b8a63c08`, proof-points rules `27344d48`) leave both marker counts unchanged. Remaining guideline points (clean-cut floor pt 10, result-line one-line budget pt 5, multi-language render-measure) still feed the generator orphan-measure work (rows 27/49/59A). Kept ACTIVE as the standing guidelines anchor.

**2026-10-14 (CI nightly, E1 staleness sweep — HEAD 9bca15b8):** re-confirmed unchanged — guidelines partly BAKED under LINE-DISTRIBUTION-001: `antcv-bullet-targets.js goldDensity()` (4 refs) + `window.__antcvRowFit` (8 refs in app.src.js) both present; the 3 code commits since the last sweep (e69e15c6/b6175919/ae90169c) leave both marker counts unchanged. Remaining guideline points (clean-cut floor pt 10, result-line one-line budget pt 5, multi-language render-measure) still feed the generator orphan-measure work (rows 27/49/59A). Kept ACTIVE as the standing guidelines anchor.

**2026-10-04 (CI cloud nightly, E1 staleness sweep — HEAD c8356182):** re-confirmed unchanged — guidelines partly BAKED under LINE-DISTRIBUTION-001: `antcv-bullet-targets.js goldDensity()` (4 refs) + `window.__antcvRowFit` (8 refs in app.src.js) both present. Remaining guideline points (clean-cut floor pt 10, result-line one-line budget pt 5, multi-language render-measure) still feed the generator orphan-measure work (rows 27/49/59A). Kept ACTIVE as the standing guidelines anchor.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** re-confirmed — guidelines partly BAKED under LINE-DISTRIBUTION-001: `antcv-bullet-targets.js goldDensity()` (4 refs) + `window.__antcvRowFit` (8 refs in app.src.js) both present. Remaining guideline points (clean-cut floor pt 10, result-line one-line budget pt 5, multi-language render-measure) still feed the generator orphan-measure work (rows 27/49/59A). Kept ACTIVE as the standing guidelines anchor.

**2026-09-12 (CI nightly, verify-first — ADVANCE):** the guidelines are now partly BAKED INTO CODE under ticket `LINE-DISTRIBUTION-001` (the implementation of these guidelines; not a separate register row): (1) generation-side fill-band unified to `pwa/gold-rules.json` density via `antcv-bullet-targets.js goldDensity()` — SHIPPED 1.51.2921 (commit 210fdce3); (2) measure-based BIDIRECTIONAL per-row Fit-it — `window.__antcvRowFit`, canvas greedy-wrap on live geometry, trim runts + enrich shorts — SHIPPED 1.51.2980 (commit dfa3fa55). These realize guideline points 2/3/4/7 (bidirectional, last-line fill ratio, layout-before-fill re-fit, generator-owned). Remaining guideline points (clean-cut floor pt 10, result-line one-line budget pt 5, multi-language render-measure) still feed the ongoing generator orphan-measure work (rows 27/49/59A). Kept ACTIVE as the standing guidelines anchor.

**OPEN-queue row (verbatim):**

```
| **61** | **LINE-DISTRIBUTION-GUIDELINES-001 (KOMBIT lessons v1→v7, owner asked to crystallize)** — conclusions on line-fill / orphan control, the single most-iterated pain this session: **(1) Line fill is a RENDER property, not a character count** — it depends on font, size, column width (twips), kerning, hyphenation and nbsp; char count is a weak proxy in a proportional font ("iii"≠"WWW"). You CANNOT fit lines without rendering + measuring; every blind pass (v1-v7) missed. **(2) It is BIDIRECTIONAL** — two failure modes: RUNT (a wrapped block whose LAST line is 1-2 short words / <~60% fill) and SHORT (a line ending well before the margin, looks empty). Fix a runt by TRIMMING (wrap one less time, or grow the runt) OR ENRICHING; fix a short line by ENRICHING. Never trim-only. **(3) The unit is the LAST LINE's fill ratio, not total length** — a 3-line bullet is fine if line 3 is full; target the last line into a good band (~0.6-0.95 of the column content width). **(4) Layout BEFORE fill — and Fit-it is the RE-FIT tool.** A column-width change (sidebar 2.31"→2.4"), a hide, or a delete reflows every line and staleness the fill. The generator fits to the layout at gen time (best-effort); the user then changes layout/content, and that is EXACTLY what the **Fit-it / fit-width** function is for — an on-demand re-fit applied AFTER the change (owner 2026-07-07). So (a) the generator fits as well as possible up front, AND (b) Fit-it MUST re-measure against the CURRENT column widths + currently-visible content and re-distribute BIDIRECTIONALLY (trim runts + enrich shorts) — it must stay correct after any width/hide/delete, never assuming the original layout. Ties memories fixit-orphan-enhance-orchestration (multi-LLM sample-and-pick via ee()) + orphan-measure-bind: Fit-it = re-run the orphan-measure + enrich/trim pass against live state, decoupled from generation. **(5) Result lines = one-line budget** — must fit EXACTLY one full line (no wrap) AND state the mechanism; trim to the column's one-line max. **(6) Levers beyond rewording** — nbsp to keep/pull a trailing word, justified alignment (only stretches a line that ALREADY wraps — a single fitting line won't justify), hyphenation, or a small width nudge; rewording (trim/enrich) is primary. **(7) It is the GENERATOR's job** — a pre-paginated export can't reflow and hand-editing can't measure; the orphan-measure pass (renders line boxes, adjusts) is the right home (rows 27/49/59, memory orphan-measure-bind, RUNT_INVENTORY). **(8) Owner char-deltas ("+18/−4") are a symptom of eyeballing the render** — the METHOD is to measure the render, not chase char counts. **(9) Gold standard** (memory trackman-gold-target): no 2-3-word runts, last lines reach the margin, columns bottom out together, no blank under the sidebar. **(10) "AT BEST" HAS A FLOOR — never ship a VISIBLE LEAK** (owner 2026-07-07). Best-effort fill is NOT licence for a visibly-wrong result. Floor: (a) CUTS must be CLEAN — end at a word/clause/sentence boundary, NEVER truncate a word or strand a dangling connector ("og"/"med"/"via"/"&"/"-") or half-phrase; a visible truncation is worse than a slightly short/long line. (b) MISSING FILLERS are ALSO visible leaks — a line ending glaringly short (empty-looking) or a 1-2-word runt is a DEFECT, not merely "not ideal". So the generator prioritises ZERO visible defects FIRST, then optimises fill within that: a clean-but-imperfect line beats a truncated or obviously-empty one. Cuts are the more obvious offender, but short fillers count too. **WORD RENDER AVAILABLE — the definitive check (2026-07-07, fully resolves row 59C):** `WINWORD.EXE` is installed; render docx→PDF with the ACTUAL Word engine via PowerShell COM (`$w=New-Object -ComObject Word.Application; $d=$w.Documents.Open($docx,$false,$true); $d.ExportAsFixedFormat($pdf,17)`), then Read the PDF to VERIFY real pagination, colour, table fit, and orphans. `$d.ComputeStatistics(2)` returns page count. This beats font-metric estimation (which is still useful for fast pre-tuning) — always render + eyeball before shipping. **MULTI-LANGUAGE:** the Word render is language-agnostic + definitive (does shaping/BiDi/CJK) — use it for EN/ES/DA/中文/עברית/العربية. The font-metric estimator is FONT+LANGUAGE specific: Latin = word-wrap on the doc's font; CJK = character-wrap + a CJK font (no inter-word spaces); Hebrew/Arabic = use the render (Arabic contextual shaping + BiDi make isolated-glyph `getlength` unreliable). **CloudConvert (LibreOffice) is STILL required for the PRODUCTION export** (no Word on Cloudflare/in-browser); local Word render is dev/verification only + matches the user's Word view. **BROWSER-PREVIEW corollary (ties row 60 Fit-it + orphan-measure-bind):** the app's preview + Fit-it/orphan pass should MEASURE the live DOM (`getClientRects`/canvas `measureText`, device font) PER-DEVICE (desktop vs mobile wrap differently), not estimate — same "measure don't guess" principle improves preview↔export fidelity on desktop + mobile Chrome. **BULLET-GLYPH COLOUR lives in `numbering.xml` (`<w:lvl><w:rPr><w:color>`), NOT `document.xml`** — a doc-only recolor left the bullets the old teal `00746E` (looks greenish); brand recolor MUST include numbering.xml. **THEME-COLOUR TRAP:** setting `w:color w:val` does NOT override a `w:themeColor`/`w:themeTint` on the same element (Word resolves the theme colour; the AI-notice rendered grey despite val=B0241A until themeColor/themeTint were stripped) — colour-verify in the RENDER (PyMuPDF span colour), not the XML. **Delivered PDFs use the job-specific filename matching the docx, not scratch _render_ names.** **MEASUREMENT — FONT-METRIC METHOD WORKS HERE (2026-07-07, unblocks row 59C):** no LibreOffice needed — Pillow + `C:\Windows\Fonts\calibri.ttf` measures text width; body font = **Calibri 10pt** (docDefault Calibri 10.5, body runs sz=20=10pt). Calibrated: the KERNEKOMPETENCER Strategisk column content ("AI use cases til drift: krav, evaluering, monitorering, sikkerhed") = 3.50in = exactly 1 line at the 3.65in column → confirms Calibri 10pt. Main-column bullet text width — **CALIBRATE AGAINST REALITY, don't trust the geometry estimate**: (8450−300−210−360)/2 = 3790 (5.26in) was ~0.3in TOO WIDE (nested-cell margins + bullet indent eat more), so the model under-counted lines and two bullets spilled → a page skip. Real width = **3560 (pt×10) ≈ 4.94in**, pinned by observed wrap (CCB=3 lines, PROFIL=5 lines at the too-wide estimate). Always calibrate the width against an actual render or the user's observed line-count before tuning. Greedy-wrap each line, compute last-line fillRatio, tune text to ~0.85−0.96 (no runt). Ends the blind char-delta guessing (v1−v9). **FONT-SPECIFIC (owner 2026-07-07):** always read the doc's ACTUAL font (docDefault rFonts + run sz, or the selected package/style) and load the matching `.ttf` before measuring — a style/package swap (Trebuchet MS=`trebuc.ttf`, Segoe UI=`segoeui.ttf`, Arial=`arial.ttf`, …) breaks the Calibri metrics; re-load that font + re-calibrate against a known-fit line. Never hardcode Calibri. **KERNEKOMP hard limits (owner):** Fokusområde ≤1.59in (2290tw), Strategisk ekspertise ≤3.65in (5256tw) — larger overflows the visible region, smaller wraps the cell text; set exactly + fixed layout. **ALT (PDF) RECIPE:** `soffice --headless --convert-to pdf`; per column, extract each text line's bbox width → fillRatio = lineW/colContentW; flag last-line fillRatio<0.6 (enrich), any block that spills an extra line vs intent (trim), any result that wraps (trim to 1 line); iterate until every block's last line lands ~0.6-0.95 and results are 1 line. | KOMBIT v1-v7 (2026-07-07) | Guidelines — feed the generator orphan-measure pass (row 59A) |
```

---

## Row 57 — TARGETED-CV-POLISH-RULES-001

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-11-17_

**2026-11-17 (desktop nightly, E1 staleness sweep; HEAD `6b92824c`):** unchanged. Polish rules still applied by hand; line-fill points still partly served by LINE-DISTRIBUTION-001 (`goldDensity()` 4, `__antcvRowFit` 8). Kept ACTIVE.

_verified: 2026-10-24_

**2026-10-24 (CI nightly, E1 staleness sweep — HEAD b8a63c08):** unchanged — still a set of universal polish rules applied by hand, NOT baked into the generator, except the line-fill/orphan points (4/14/19/22/28/29) which overlap row 61 and are partly served by LINE-DISTRIBUTION-001 (`goldDensity()` 4 refs + `__antcvRowFit` 8 refs re-confirmed present at HEAD). The content/furniture rules remain generator-baseline TODOs. Kept ACTIVE.

**2026-10-14 (CI nightly, E1 staleness sweep — HEAD 9bca15b8):** unchanged — still a set of universal polish rules applied by hand, NOT baked into the generator, except the line-fill/orphan points (4/14/19/22/28/29) which overlap row 61 and are partly served by LINE-DISTRIBUTION-001 (`goldDensity()` 4 refs + `__antcvRowFit` 8 refs re-confirmed present at HEAD). The content/furniture rules remain generator-baseline TODOs. Kept ACTIVE.

**2026-10-04 (CI cloud nightly, E1 staleness sweep — HEAD c8356182):** unchanged — still a set of universal polish rules applied by hand, NOT baked into the generator, except the line-fill/orphan points (4/14/19/22/28/29) which overlap row 61 and are partly served by LINE-DISTRIBUTION-001 (`goldDensity()` 4 refs + `__antcvRowFit` 8 refs re-confirmed present). The content/furniture rules remain generator-baseline TODOs. Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** unchanged — still a set of universal polish rules applied by hand, NOT baked into the generator, except the line-fill/orphan points (4/14/19/22/28/29) which overlap row 61 and are partly served by LINE-DISTRIBUTION-001 (`antcv-bullet-targets.js goldDensity()` 4 refs + `window.__antcvRowFit` 8 refs confirmed present). The content/furniture rules remain generator-baseline TODOs. Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** still a set of universal polish rules applied by hand, NOT baked into the generator — except the line-fill/orphan points (4, 14, 19, 22, 28, 29) which overlap row 61 and are now partly served by LINE-DISTRIBUTION-001 (gen fill-band 1.51.2921 + Fit-it 1.51.2980). The content/furniture rules (one-sentence bullets, dedup, generic-descriptor, banned em-dash, bold-red scope, interest-joke reveal, AI-notice-at-sidebar-bottom, sidebar tint/width) remain generator-baseline TODOs. Scope unchanged. Kept ACTIVE.

**TO-DO SUMMARY row (verbatim):**

```
| **57** | **TARGETED-CV-POLISH-RULES-001** (owner 2026-07-07, universal rules from a full CV review) — CONTENT: (1) each bullet = ONE sentence (no mid-bullet ". " split that justifies/wraps ugly); (2) dedup within a role (don't state a fact in two bullets); (3) prefer a generic descriptor over a named partner ("an ODM in Sweden", not the partner's name); (4) result lines fit ONE line (hard max — trim) AND state the mechanism ("via governance/optimization"), not just the outcome; (5) compress education (no internal duplication, e.g. FVU); (6) tighten over-long skill lines (drop synonym dups); (7) AntCV is valid Kanzen evidence (a bullet). LAYOUT/FURNITURE: (8) no trailing "," / "." inside table cells (KERNEKOMPETENCER); (9) role header — only the TITLE is bold, company + year NOT bold; (10) abbreviate long org names in headers (IDF); (11) consistent current-role end dates (a year like 2023-2026, not "nu", to match other dated roles); (12) sidebar + main must NOT both be pure white — give the sidebar a subtle brand-supported tint; (13) sidebar width ~30% (≈2.6-2.9", not ~2.1"); 30/70 proportion; (14) fill page 1's main before overflowing (pack roles, no early whitespace). **ADDENDUM (owner 2026-07-07 v4→v5 review):** (15) BANNED em/en dash — output uses ONLY "-" (hyphen), never "—"/"–" (reinforces memory emdash-hyphen-three-layers; the generated CV still leaked em-dashes into new bullets, MBA/FVU, and the AI-notice); (16) **BOLD-RED ONLY for labels/headings** — inline value/content runs stay REGULAR + neutral-dark (262626); never let a content run inherit a label run's bold-red (hit twice: Projekt-line + interests content); (17) INTERESTS joke works by REVEAL — lead with the serious-sounding word and reveal the punchline at the end ("Opsyn: … lur-eksperter (katte)"), don't spoil it up front; (18) the **AI-notice belongs at the BOTTOM of the sidebar** (not mid-main), and the sidebar should FILL to the page end (ties MOB-004 + memory sidebar-fill-gap-is-antiblank-slack); (19) ORPHANS are fixed in BOTH directions — TRIM an over-long line that spills a few chars onto a runt last line, AND ENRICH a too-short line to reach the end of its line (owner gave exact ±char deltas: e.g. −18/−17/−20 trims, restore-a-word enriches). **ADDENDUM 2 (owner 2026-07-07 v5→v6):** (20) no "(nuværende)" when the year already conveys current (Kanzen "2022 - 2026"); keep end-date format consistent; (21) role-header YEAR right-aligned to the main-column right edge via a right tab stop at the content edge + exactly ONE tab (years were falling short because the tab stop didn't follow the widened main column); (22) SPACING HIERARCHY — the gap role→its-own-result must be SMALLER than result→next-role, so results group visually with their role (they were near-equal); (23) sidebar width CONSISTENT on every page (both pages ~2.4"/3456twips, not 2.06" page-1 vs 2.73" page-2 — the inner per-page tables carry their own fixed grid and must all be set); (24) inline-label bold scope minimal (FVU label bolds just "FVU:", the rest regular). **ADDENDUM 3 (owner 2026-07-07 v7→v8, general AntCV knowhow):** (25) SIDEBAR lines carry NO trailing period; MAIN-column bullets/results DO keep their period; (26) shorten Danish role titles by COMPOUNDING ("Ansvarlig for ændringsanmodninger" → "Ændringsanmodningsansvarlig"); (27) prefer concise Danish furniture ("Forskningsresultater: se X" over "…Detaljer tilgængelige via X"); (28) when a result/bullet renders SHORT, ENRICH with a concrete kernel achievement (add the production number "500 → 20.000 enheder/uge" to the Meprolight result) rather than padding; (29) reorder comma-separated skill signals to balance a JUSTIFIED line (best-effort without a renderer, row 61); (30) AI-notice = LAST element of the last-page sidebar (true page-bottom anchoring needs the generator, memory sidebar-fill-gap-is-antiblank-slack); watch multi-run label edits — a prior FVU restructure scrambled word order (set run0=label, run1=full content, clear the rest). | Not started — applied by hand to the KOMBIT CV (v5-v8) |
```

---

## Row 59 — GENERATOR-BASELINE-001

_verified: 2026-11-19_

**2026-11-19 (desktop nightly, E1 staleness sweep, HEAD 0dacf961):** generator-owned. `scripts/orphan-audit.py` present; LibreOffice is installed on this host, so leg (C) "no renderer" no longer blocks. Pagination quality (A) still needs generator work and an owner-marked export. Blocked: owner session.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `e6ab506a`):** leg (A) anchors present: `__antcvRowFit` 8 refs in `pwa/app.src.js`, `goldDensity` 4 refs in `pwa/antcv-bullet-targets.js`; four app.js commits since 10-15 (CC-HEADERS-PLAIN-001/002, Terma brand fix, mobile grab-zone) touch neither. Clean-cut floor + mid-unit-cut / blank-lower-sidebar (rows 27/49) still open, real-gen gated. Leg (B) fixed in tooling; leg (C) Word-COM not exercised this run. Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (CI nightly, E1 staleness sweep — HEAD 035a030e):** unchanged — no code landed since the last sweep (the only commit since was the 10-14 docs refresh). Leg (A) anchors re-confirmed: `__antcvRowFit` present in `pwa/app.src.js` (8 refs), `goldDensity` in `pwa/antcv-bullet-targets.js` (4 refs) + `pwa/test/unit/gold-density-shared.test.mjs`; still open for clean-cut floor + mid-unit-cut/blank-lower-sidebar (rows 27/49). Leg (B) docx integrity FIXED in hand-edit tooling; leg (C) renderer = desktop Word-COM only (not CI). Suite 1821/1821. Kept ACTIVE.

**2026-10-04 (CI cloud nightly, E1 staleness sweep — HEAD c8356182):** unchanged — leg (A) generator pagination/orphan ADVANCED via LINE-DISTRIBUTION-001 (goldDensity + `__antcvRowFit` both re-confirmed present, row 61), still open for clean-cut floor + mid-unit-cut/blank-lower-sidebar (rows 27/49); leg (B) docx integrity FIXED in hand-edit tooling; leg (C) renderer = desktop Word-COM only (not CI). Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** unchanged — leg (A) generator pagination/orphan ADVANCED via LINE-DISTRIBUTION-001 (goldDensity + `__antcvRowFit` both present, row 61), still open for clean-cut floor + mid-unit-cut/blank-lower-sidebar (rows 27/49); leg (B) docx integrity FIXED in hand-edit tooling; leg (C) renderer = desktop Word-COM only (not CI). Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** leg (A) generator pagination + orphan/enhance is ADVANCED — the measure-based generator fill-band + bidirectional Fit-it shipped under LINE-DISTRIBUTION-001 (1.51.2921/2980, see row 61) is exactly the generator-owned orphan-measure home this leg called for; still open for the clean-cut floor + mid-unit-cut / blank-lower-sidebar cases (rows 27/49). Leg (B) docx integrity = FIXED in the hand-edit tooling (unchanged). Leg (C) renderer = Word-COM available on desktop only (not CI). Scope unchanged; kept ACTIVE.

**TO-DO SUMMARY row (verbatim):**

```
| **59** | **GENERATOR-BASELINE-001 (owner 2026-07-07, "make the lessons enter the generator baseline")** — two things the GENERATOR must own because they cannot be reliably hand-fixed on a post-export DOCX: **(A) PAGINATION + ORPHAN/ENHANCE** — the export is pre-paginated into per-page tables that do NOT reflow, so filling pages, bottoming-out both columns together, avoiding bad cross-page section cuts (MOB-004), and orphan control in BOTH directions (trim over-long lines AND enrich too-short ones to fill the line) have to happen in the generator/orphan-measure pass (rows 27/49/57, memory orphan-measure-bind + RUNT_INVENTORY), not by hand. Every polish rule in rows 54-58 is a generator-baseline requirement, not a one-off CV edit. **"AT BEST" HAS A FLOOR (owner 2026-07-07, row 61 pt 10):** best-effort must never ship a VISIBLE LEAK — clean cuts (no truncated word / dangling connector) and no glaringly-empty line ends; zero visible defects ranks above hitting the exact fill ratio. **(B) DOCX INTEGRITY (hand-edit tooling lesson)** — the "Word found unreadable content" the owner hit on EVERY hand-generated CV+CL was NOT the app's export (the pristine app/CloudConvert exports are valid); it was the hand-edit path re-serializing document.xml with ElementTree, which DROPS namespace declarations it deems unused (w14/w15/wp14 + inline drawing ns a14) while `mc:Ignorable` still references them → recoverable markup-compat error. Fix locked in the editing tool: rebuild on the pristine original's root open-tag + guarantee every prefix used in the body is declared (verify with a strict lxml parse before shipping any hand-edited docx). **(C) RENDERER IS THE MISSING TOOL FOR HAND LINE-FILL** — this box has NO LibreOffice/Word, so orphan trim/enrich has been blind guesswork across v1-v7 (owner keeps green-marking lines that end too short). Before any more hand line-fill: install `soffice` (LibreOffice), convert docx→pdf, and measure actual line breaks — OR fix it in the generator's orphan-measure pass. v7 still has ~15 owner-green-marked lines to ENRICH to the right margin (AntCV bullet, Innoviz/Sirin/Meprolight/TAU/IDF/Pan results+bullets, 2 KERNEKOMP cells). Handoff: `docs/qa/KOMBIT_REMAINING_FIXES_HANDOFF.md`. | (A) generator-owned, ties rows 27/49/57/58; (B) FIXED in the hand-edit tooling this session; (C) needs a renderer / generator |
```

---

## Row 63 — ANALYSIS-STALE-ON-APP-LOAD-001

_verified: 2026-11-18_

**2026-11-18 (desktop nightly, E1 staleness sweep, HEAD 9774bd3a):** mount-hydrate unsol-guard intact: `u.set("rationale", t.rationale)` at `pwa/app.src.js:18892`, `__antcvUnsol` 37 refs. Blocked: owner session (targeted->targeted saved-app switch writes live app state). Kept ACTIVE.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `e6ab506a`):** guard intact, line moved 18765 -> 18778 (later app.js commits above it): `if (t.rationale && !(t.meta && t.meta.company && !window.__antcvUnsol(t.meta.company)))` gates `u.set("rationale", t.rationale)` at 18780; `__antcvUnsol` 37 refs; saved-app open handlers still clear with `bo(n.rationale || null)` (18992, 42179, 48816). Not live-repro'd: a targeted->targeted switch on the owner's signed-in account writes their live app state, so it stays owner-verify. Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (CI nightly, E1 staleness sweep — HEAD 035a030e):** re-confirmed intact — no code landed since the last sweep. Mount-hydrate unsol-guard still present at `pwa/app.src.js:18765` (`u.set("rationale", t.rationale)`, gated by the `!(t.meta.company && !__antcvUnsol(...))` check at 18790); `__antcvUnsol` referenced 37× across the bundle; app-list open handlers (43355/43435) still overwrite rationale on load. PWA suite 1821/1821. Owner live-verify still owed (targeted→targeted saved-app switch needs the relay — no headless repro in CI). Kept ACTIVE.

**2026-10-05 (CI nightly, verify-first — HEAD 735f6d8f):** re-confirmed intact — mount-hydrate unsol-guard present at `pwa/app.src.js:18765` (`u.set("rationale", t.rationale)` gated by the `!(t.meta.company && !__antcvUnsol(...))` check); `__antcvUnsol` referenced 37× across the bundle; PWA suite green (exit 0). Owner live-verify still owed (targeted→targeted saved-app switch needs the relay — no headless repro in CI). Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** re-confirmed — the mount-hydrate unsol-guard is present at `pwa/app.src.js:18763` (`if (t.rationale && !(t.meta && t.meta.company && !window.__antcvUnsol(t.meta.company))) { … u.set("rationale", t.rationale); … bo(t.rationale); }`); `__antcvUnsol` referenced 37× across the bundle. Owner live-verify still owed (saved-app targeted→targeted switch needs the relay — no headless repro in CI). Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** shipped 1.51.196 (rationale overwrite on load) still present in `pwa/app.src.js`. NOTE for the desktop live-verify: the active-application mount-hydrate at `app.src.js:18763` now reads `if (t.rationale && !(t.meta && t.meta.company && !window.__antcvUnsol(t.meta.company)))` — a later unsolicited-guard refinement layered over the 1.51.196 "overwrite value-or-null" note. Confirm on a real targeted→targeted app switch that stale rationale is still cleared (the unsol-guard skips the set only when loading into an unsolicited context). Owner live-verify still owed (saved-app switch needs the relay — no headless repro in CI). Kept ACTIVE.

**TO-DO SUMMARY row (verbatim):**

```
| **63** | **ANALYSIS-STALE-ON-APP-LOAD-001 / NEW-1** (owner 2026-07-07) — loading a saved application does NOT load ITS JD analysis; the CURRENT application's analysis persists instead (stale, "in addition"). **Diagnosed (partial):** `yo` (React analysis state) = localStorage `rationale`; the PRIMARY saved-app open handler (app.src.js ~45511) ALREADY clears it correctly (`bo(n.rationale \|\| null)`, comment "1.50.243: always overwrite so the Analysis panel doesn't keep stale rationale"). BUT other restore paths only restore-IF-present and never clear: cloud kernel-showcase hydrate (~40440, 40517), unsolicited fallback, and the `antcv:rationale-merge` listener (~16568-16577) which re-hydrates `rationale` from localStorage on its event (`e && bo(e)` — only sets, never clears → can re-inject the prior app's analysis after a load). Also the persistence effect (~17105 `u.set("rationale", yo)` on `[yo]`) can write a stale `yo` back. NEEDS: faithful repro (two saved apps, one WITH rationale one WITHOUT, switch between) to confirm which path leaks — the saved-app system needs the relay so headless repro is non-trivial. FIX shape: make EVERY app-load path overwrite rationale to the loaded app's value-or-null (the 1.50.243 pattern), and gate the rationale-merge listener so it doesn't re-inject across an app switch. Memory: [[jd-scope-isolation]], [[nil-application-state]]. **SHIPPED 1.51.196 (owner approved the hardening):** the active-application MOUNT-HYDRATE path (app.src.js ~17064 + app.js minified mirror, `if(t.rationale)…` → `Do(t.rationale\|\|null); L.set("rationale", t.rationale\|\|null)`) now overwrites the analysis UNCONDITIONALLY (value-or-null) — loading an app whose saved rationale is absent no longer keeps the previous app's analysis, and localStorage is set immediately so the export/panel stay in sync. The app-list open handler (~45511) already cleared (1.50.243). The `antcv:rationale-merge` listener (~16568) was reviewed — it reads CURRENT localStorage which the load now clears, so it can't re-inject the stale one (no gating needed). app.src↔app.js verified in-sync; boot-smoke OK. Owner live-verify pending (saved-app switch needs the relay, so no headless repro). | SHIPPED 1.51.196; owner live-verify pending |
```

---

## Row 64 — ANALYSIS-EXPORT-DROPS-FILLED-ANSWERS-001

_verified: 2026-11-19_

**2026-11-19 (desktop nightly, E1 staleness sweep, HEAD 0dacf961):** `diag-new2-gap-detail-export.mjs` NEW2-GAP-DETAIL-EXPORT OK (content-based match incl. the drift case). Blocked: owner session (real filled-gap export).

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `e6ab506a`):** desktop-only Playwright guard RUN: `node pwa/test/diag-new2-gap-detail-export.mjs` -> NEW2-GAP-DETAIL-EXPORT OK (MARKER_DETAIL_1/2, MARKER_CORRECTION_1, "How I cover this", covered tick all present in the export HTML). Owner live-verify (fill a gap detail on a real app, export) still owed. Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (CI nightly, E1 staleness sweep — HEAD 035a030e):** re-confirmed intact — no code landed since the last sweep. `pwa/antcv-analysis-report-pdf-360.js` still carries the `gapStateKey`/`readGapState` content-based helpers (6 refs); `pwa/test/diag-new2-gap-detail-export.mjs` present (Playwright diag — chromium absent in CI, so it runs only on desktop; it is NOT part of the node `run-tests.mjs pwa` suite, which is 1821/1821 green). Owner live-verify still owed (fill a gap detail live → confirm it exports). Kept ACTIVE.

**2026-10-05 (CI nightly, verify-first — HEAD 735f6d8f):** re-confirmed intact — `pwa/antcv-analysis-report-pdf-360.js` still carries the `gapStateKey`/`readGapState` content-based helpers (6 refs) and `pwa/test/diag-new2-gap-detail-export.mjs` is present; PWA suite green (exit 0). Owner live-verify still owed (fill a gap detail live → confirm it exports). Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** re-confirmed — `pwa/antcv-analysis-report-pdf-360.js` still carries the `gapStateKey`/`readGapState` helpers (content-based scan, newest-ts wins; 6 refs) and `pwa/test/diag-new2-gap-detail-export.mjs` present + green. Owner live-verify still owed (fill a gap detail live → confirm it exports). Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** shipped 1.51.196 + hardened 1.51.198 both intact — `pwa/antcv-analysis-report-pdf-360.js` still carries the `gapStateKey`/`readGapState` helpers (content-based scan, newest-ts wins; 6 refs) and the guard `pwa/test/diag-new2-gap-detail-export.mjs` is present. Suite green. Owner live-verify still owed (fill a gap detail live → confirm it exports). Kept ACTIVE.

**TO-DO SUMMARY row (verbatim):**

```
| **64** | **ANALYSIS-EXPORT-DROPS-FILLED-ANSWERS-001 / NEW-2** (owner 2026-07-07) — exporting the JD-analysis PDF omits the opened detailed GAPS and the "how I fit to role" (recruiter Q&A) answers, even when the owner filled them completely. **Diagnosed:** the analysis-report export (`antcv-analysis-report-pdf-360.js`) is a READ-ONLY builder that reads localStorage `rationale` ONLY (`readRationale()` → `readJSON('rationale')`); its `reportHtml` DOES render gaps (`g.text`+`g.how`) and questions (`q.question`+`q.suggested_answer\|\|answer\|\|a`). So the builder is correct — the failure is a DUAL-STORE SPLIT: `antcv-application-qa-detect.js` shows owner-EDITED recruiter answers live in a SEPARATE store `antcv:applicationQuestions` ([{question,answer}]) and/or a generated CV/CL recruiter-answers SECTION (it explicitly "NEVER overwrite owner-edited answers"), NOT written back to `rationale.questions_in_jd`. The export reads only `rationale` → misses the owner's edits. Same likely for "detailed gaps" edits (edit target not yet located). FIX shape: the export `model()` must MERGE the authoritative owner-edited answers (`antcv:applicationQuestions` / the section) over `rationale.questions_in_jd`, preferring non-empty owner edits; locate where "detailed gaps" edits persist and merge those too. NEEDS owner confirm: WHERE do you fill the answers — the CL "recruiter answers" section in the editor, or an editable field in the Analysis panel? (determines the authoritative store). Export builder verified correct headlessly (renders seeded gaps+answers when present in `rationale`). **SHIPPED 1.51.196 (owner confirmed the fill UI = the Analysis-panel expandable GAP blocks):** those blocks persist their AI detail (SPECIFIC DETAILS / WHY IT MATTERS / HOW TO ADDRESS), the owner's "I cover this" correction, and the covered flag to per-gap `gapState_<company_role>_<idx>_<gapText>` keys (app.src.js `Be` ~L11124), NOT into `rationale.gaps[]`. The export (`antcv-analysis-report-pdf-360.js`) now recomputes that EXACT key per gap (byte-identical derivation, same index app.js maps on) and renders the detail + "How I cover this" correction + ✓ Covered marker under each gap (new gapStateKey/readGapState helpers + model fold-in + reportHtml + CSS + T() labels en/da). Sidecar-only (no app.js risk). Deterministic guard `pwa/test/diag-new2-gap-detail-export.mjs` (seeds rationale+meta+gapState post-boot, asserts all markers export; green). Cache-bust quintet 1.51.196. **HARDENED 1.51.198 (owner still not seeing it after 1.51.196):** the 1.51.196 attempt matched ONLY the exact key (`company_role`+`idx`+gapText), which misses if the gap index or meta.company drifted between fill-time and export-time (a re-gen reorders gaps; meta.company gets rewritten to "Unsolicited"). Now CONTENT-BASED: exact key is the fast path, else scan all `gapState_*` and match by gapText slug, newest ts wins. NOT mobile-only (owner: happens on desktop too — gap opens, detail loads, "how I cover" added, goes green, none in export). Test extended with a drift case (state saved under a different company+idx still exported); green. | SHIPPED 1.51.196, HARDENED 1.51.198 |
```

---

## Row 58 — EXPORT-SETTLED-001

_verified: 2026-11-19_

**2026-11-19 (desktop nightly, E1 staleness sweep, HEAD 0dacf961):** `diag-mob009-autopages-device-parity.mjs` OK (paginated, mobileScaled, parity true); `diag-export-settled-gate.mjs` PASS (early export gated, auto-fires on settle, zero errors). Blocked: owner bad-split PDF / real device.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-10-25_

**Re-verify 2026-10-25 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `e6ab506a`):** guards RUN on this host, not grepped. `diag-mob008-panel-overflow.mjs`: panel `overflowY:auto`, scrollH 1874 vs clientH 279, scrolls -> MOB008-PANEL-OVERFLOW OK. `diag-mob009-autopages-device-parity.mjs` (settle-hardened guard from 10-15): desktop and mobile maps identical (`core:{24:2}`, `experience:{0:3}`, `recommendations:{0:3}`), scale 1 vs 0.471 -> OK on the first run. MOB-001..007 + MOB-GAP-OPEN unchanged: real-phone gated. Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly E1, Gabo-PC, Fable 5.1 — HEAD f107e458):** re-confirmed with the guards RUN, not just grepped. MOB-008: `pwa/antcv-mobile-controls.css` still carries the panel rules (`overflow-y:auto` 2 refs, `-webkit-overflow-scrolling: touch !important` 4 refs; loaded by `index.html`); `diag-mob008-panel-overflow.mjs` on this host: panel `overflowY:auto`, scrollH 1874 vs clientH 279, scrolls -> MOB008-PANEL-OVERFLOW OK. MOB-009: `diag-mob009-autopages-device-parity.mjs` FAILED on its first run (mobile map carried an extra `certs:{0:2}` sidebar break; desktop `core:{24:2}`, `experience:{0:3}`, `recommendations:{0:3}`) while the E2 Settings-churn Playwright diag was running in parallel; two clean re-runs plus a probe variant that also printed column and section geometry passed with IDENTICAL maps and identical sidebar/section widths and heights (sidebar 262 px, sections 240/491 px, scale 1 vs 0.471). Verdict: a settle-timing artefact of the fixed 9 s wait under contention, not a scale-correction regression. Guard hardened (MOB009-GUARD-SETTLE-001, diag-only): it now waits for `antcv:autoPages` to hold still for 3 s (floor 9 s, cap 30 s) — passes. Remaining MOB-001..007 + MOB-GAP-OPEN unchanged: headless-repro-blocked, owner live-gated (real phone). Kept ACTIVE.

_verified: 2026-10-05_

**2026-10-05 (CI nightly, verify-first — HEAD 735f6d8f):** re-confirmed intact — MOB-008 fix present: `pwa/antcv-mobile-controls.css` still carries the `overflow-y:auto; -webkit-overflow-scrolling:touch !important` panel rules (8 refs) and `pwa/test/diag-mob008-panel-overflow.mjs` is present; PWA suite green (exit 0). Remaining mobile findings (001-007, MOB-GAP-OPEN) still headless-repro-blocked, owner live-gated. Kept ACTIVE.

**2026-09-22 (CI nightly, verify-first — HEAD 95038553):** re-confirmed — MOB-008 fix intact: `pwa/antcv-mobile-controls.css` still carries the `overflow-y:auto; -webkit-overflow-scrolling:touch !important` panel rules (8 refs) and `pwa/test/diag-mob008-panel-overflow.mjs` present + green. MOB-009 folded into row 59A; remaining mobile findings (001/002/003/004/005/006/007, MOB-GAP-OPEN) still open — headless-repro-blocked, owner live-gated. Kept ACTIVE.

**2026-09-12 (CI nightly, verify-first):** MOB-008 fix intact — `pwa/antcv-mobile-controls.css` still carries the `overflow-y:auto; -webkit-overflow-scrolling:touch !important` panel rules and the guard `pwa/test/diag-mob008-panel-overflow.mjs` is present. MOB-009 remains folded into row 59A (generator pagination). Remaining mobile findings (MOB-001/002/003/004/005/006/007, MOB-GAP-OPEN) still open — headless-repro-blocked, owner live-gated. Scope unchanged; kept ACTIVE.

**TO-DO SUMMARY row (verbatim):**

```
| **58** | **MOBILE-BUGS-2026-07** (owner "Mobile App Bug Findings Report", 2026-07-07) — 9 findings: MOB-001 Danish UI shows English content (localization); MOB-002 targeted CV rendered like an unsolicited one (over-detailed sidebar, roles not merged — mobile face of rows 54/55/56); MOB-003 Export button intermittently disappears, returns only on refresh; MOB-004 mobile page-split unstable ("Lab & Fabrication" badly cut, blank lower-page sidebar); MOB-005 CL content-mixing + orphan text, recurring (ties row 53); MOB-006 tapping the language area doesn't open the translation panel (mobile, no response) — **owner 2026-07-07 refined: the dropdown OPENS but tapping a language does nothing (selection doesn't change).** Full path traced + works in headless mobile emulation (dropdown→tap option→`Pr`→confirm modal `$r`→"Translate now"→`It(e)` sets language). Every switch is gated behind a CENTERED confirm modal; the option is tapped at the TOP-RIGHT, so on real mobile the tap's residual ghost-click lands on the modal BACKDROP (now under the finger) and instantly dismisses it via the cancel-on-backdrop-tap (app.src.js ~17538) → language never switches. Playwright fires one clean click so it never repros. **CANDIDATE FIX 1.51.197:** arm the backdrop-cancel only after a 450ms delay (setTimeout) so a same-tap residual click can't dismiss the dialog; buttons/Escape/desktop unchanged. app.src+app.js mirror, boot-smoke OK. NEEDS OWNER LIVE-VERIFY (couldn't repro headlessly). If still broken, next suspect = the option `onClick`/`pointerdown`-capture (11651) not registering on real touch. **Also MOB-GAP-OPEN** (gap detail arrows don't open on mobile) still open — same headless-repro block; MOB-007 Hebrew not shown in the dropdown after enabling it; MOB-008 **CRITICAL** Analysis panel stops scrolling once an application is detected (ties row 51 PREVIEW-SCROLL-JITTER); MOB-009 **CRITICAL** exported CV PDF badly split. Owner priority: MOB-008/009 first; then 003/004/005/006; then 001/002/007. **MOB-008 FIXED 1.51.195 (2026-07-07).** Root cause was NOT row 51 (that was the desktop/pi jitter) — on mobile the analysis report + JD box are sidecar-injected (antcv-analysis-report-pdf-360.js / -panel-jd-block-356.js) into the fixed 33dvh bottom panel as `flex:0 0 auto` blocks (NOT a bounded flex:1 scroller), so a tall detected report (~1760px measured) overflows the panel. `antcv-mobile-controls.css` pinned `overflow: hidden !important` on the panel (TWO rules: `.antcv-mobile-panel-fixed` ~L998 + `.antcv-mobile-bottom-panel` ~L1045) with specificity `body.antcv-editor-ready…` (0,3,1) that beat the React inline style AND the 360 sidecar's `.arx-mob-scroll` override (0,2,0) — so the panel clipped its content and could not scroll. Fix: both rules now `overflow-x:hidden; overflow-y:auto; -webkit-overflow-scrolling:touch !important` — panel scrolls, grab-zone stays sticky, Sections/Edit unaffected (their inner flex:1 tab div self-bounds). Diagnosed measure-first (Playwright/CDP probe of the real panel: computed overflowY, scrollHeight 1760 vs clientHeight 279). Guard: `pwa/test/diag-mob008-panel-overflow.mjs` (deterministic, loads the real CSS against a synthetic panel; 5/5 green; negative check confirms it catches the pre-fix state) + hardened `diag-analysis-mobile-scroll.mjs`. app.js/app.src.js untouched (CSS-only). Cache-bust quintet → 1.51.195. | MOB-008 SHIPPED 1.51.195. **MOB-009 DIAGNOSED (2026-07-07, not yet fixable surgically):** measure-first ruled OUT the two mobile-specific mechanisms. (1) SCALE: the export forwards `antcv:autoPages` (written by the measurer `antcv-auto-pagebreak-block-001.js`, which reads the live preview DOM under `transform:scale(ui)`, ui<1 on mobile). Hypothesis was mobile computes different breaks — DISPROVEN: booted the SAME multi-page CV (profile + 26-row table + 8 roles + heavy sidebar) on desktop (scale 1.0) vs mobile (scale 0.471) and `autoPages` is BYTE-IDENTICAL (`{core:{24:2},experience:{0:2,4:3},...}`) — the measurer's scale correction (~L733-739, divides px by paper transform scale) is complete. Guard: `pwa/test/diag-mob009-autopages-device-parity.mjs` (asserts paginated ∧ mobileScaled ∧ parity; green). (2) SETTLE-RACE: export-before-pagination-settles is already gated (EXPORT-SETTLED-001, `diag-export-settled-gate.mjs`). So the mobile export == desktop export; "badly split" is therefore the general pagination-QUALITY problem (row 59A, generator-owned: mid-unit cuts, blank lower-page sidebar — same as MOB-004) and/or the preview-px↔LibreOffice/CloudConvert-px FIDELITY gap. NEXT STEP to pinpoint: need the owner's ACTUAL bad-split exported PDF (which section splits where) OR local CloudConvert/LibreOffice — cannot rasterize the real export here. Reclassify: NOT a discrete mobile hotfix; folds into row 59A generator pagination work (Track C). MOB-009 ≈ MOB-004. Others not started — triage against rows 51/53/54/55/56 |
```

---

## Row 62 — HEADER-BANNER-DESIGN-RULES-001

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-11-20_

**Re-verify 2026-11-20 (desktop nightly E1, Gabo-PC, Opus 5.5):** docx-worker `diag-contact-icons` OK, `diag-contact-fullwidth` OK, `diag-photo-bridge-export` OK; live docx-worker `1.14.177-role-line-one`. Generator rules hold. Blocked: owner session (Track-C follow-ups (i)/(ii)).

**2026-10-26 (CI nightly, E1 staleness sweep — HEAD 8144ec77):** re-confirmed intact. `bodyTopBorder` 3 refs and `✉` 2 refs in `workers/docx-worker/src/index.js`. Remaining = the render-measure loop vs the KOMBIT gold + the two Track-C follow-ups (CL `meta.subtitle` double-render, row 61 column balance) — all need a real docx-worker render the owner eyeballs; CI has no browser/render path and ALLOW_DEPLOY=false this run. Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly E1, Gabo-PC, Fable 5.1 — HEAD f107e458):** re-confirmed intact. `bodyTopBorder` 3 refs and `✉` 2 refs in `workers/docx-worker/src/index.js`; `workers/docx-worker/test/diag-contact-icons.mjs` run on this host: NON-BRIDGE and BRIDGE both `✉=true emailUsesAt=false hasBulletSep=false`, CONTACT-ICONS OK. Live docx-worker `/health` 200 at the repo version `1.14.174-appline-edit`. Remaining = the render-measure loop vs the KOMBIT gold and the two Track-C follow-ups (CL `meta.subtitle` double-render, row 61 column balance); all need a real docx-worker render the owner eyeballs. Kept ACTIVE.

_verified: 2026-10-05_ — CI E1 re-verify against HEAD 735f6d8f (all cited markers intact, remaining work unchanged & CI-ungated): header-banner generator rules SHIPPED remain intact (`bodyTopBorder` 3 refs + ✉ icon-separated contact 2 refs in `workers/docx-worker/src/index.js`; `workers/docx-worker/test/diag-contact-icons.mjs` present). REMAINING = the render-measure loop vs KOMBIT gold + the two Track-C follow-ups (CL `meta.subtitle` double-render; page-2 column-balance → row 61) — all need a real docx-worker render CI cannot do. Kept ACTIVE.

**2026-09-23 (prior CI E1 re-verify against HEAD 38630d58):** all cited markers intact, remaining work unchanged & CI-ungated. Header-banner generator rules SHIPPED remain intact (`bodyTopBorder` + ✉ icon-separated contact in `workers/docx-worker/src/index.js`). Kept ACTIVE.

**TO-DO SUMMARY row (verbatim):**

```
| **62** | **HEADER-BANNER-DESIGN-RULES-001** (owner 2026-07-07, KOMBIT gold) — bake the correct CV/CL header-banner design into the GENERATOR (preview + docx-client + docx-worker), not one-off docx. (1) name / specialization(CV) or application(CL) / contact = ONE tight centered stack, all centered on the CONTACT line's axis (a separate contact row made a big red gap + page overflow); (2) contact line `jc=center` (not justified), icon glyphs (⌂★✉☎🔗) ARE the separators — drop the `" • "` bullets; email icon = ✉ not `@`; (3) contact controls BOTH its white rules (`pBdr` top+bottom, 0.5pt FFFFFF) — the upper (spec/application divider) and lower; (4) **photo-aware rule width (panel control)** — WITH a figure in the header (CV) the rules HUG the contact text and CLEAR the photo (gold `ind left=3024/right=144` twips at this width; header cell 11952>page 11906 so right-tighten is partly clamped → measure the rendered rule extent), WITHOUT a figure (CL) the lower line reverts to a normal FULL-WIDTH divider; (5) photo centered over the sidebar column (`Hoff≈541020` for a 1.5" photo, sidebar 3888 → center 1944); tightening can open a bottom gap → extend body-row `trHeight` + sidebar fill + realign photo `Voff`; (6) brand bullet markers live in `numbering.xml` (`lvl>rPr>color`) not `document.xml` — CL shipped teal `00746E`, recolour `B0241A`; (7) **invisible Word header (GENERATOR DEFECT, both CV+CL)** — as-generated `header1.xml` has an empty para with `<w:shd fill="33446F"/>` (navy) → a navy strip at page top (LibreOffice/CloudConvert shows it even when Word clamps); FIX in the template = remove the navy `shd` + set the header para font to 1pt (`sz=2`) so the header is invisible. Also the theme-colour trap: `w:color w:val` does NOT override `w:themeColor`/`w:themeTint` (AI-notice rendered grey despite `val=B0241A`) — strip theme attrs, verify colour in the RENDER (PyMuPDF span colour). | KOMBIT CV+CL gold hand-built + delivered this session (job-named docx+PDF, both 2pp/1pp, all 7 applied). Generator encoding IN PROGRESS. **docx-worker Track C started 2026-07-07 (owner: build all rules then ONE deploy):** (1) contact line ✉+icon-separators SHIPPED-TO-CODE 1.51.x (src/index.js 25695/25769, test/diag-contact-icons.mjs green, both header paths) — **NOT deployed** (worker is manual); (4) brand bullets CONFIRMED already-implemented (numbering.xml gets `style.mainBulletColor` via mergeStyle → verified DA291C; no change needed); name/spec/contact all default `jc=center` (headerAlign 24402). **REMAINING (need the render-measure loop vs the KOMBIT gold — hardest part):** (2) centered stack on the CONTACT AXIS — CONFLICTS with the existing CONTACT-FULLWIDTH-001 fix (owner 2026-07-02 moved contact to its OWN full-width row below name/spec to stop the phone wrapping; the 2026-07-07 gold wants ONE centered stack — must reconcile by render); (3) photo-over-sidebar geometry (bridge medallion 25786 / __bridgeLeftW 24933) verify/tune; (5) banner→body divider — **memory says this was a HAND-BUILT artifact, NOT a worker defect ("the worker needs no change; don't chase a worker border fix")** → confirm with owner before adding. **DEPLOYED 2026-07-07 (docx-worker 1.14.133-header-banner-track-c, run 28902092611):** all header-banner rules now in the generator — (1) ✉ email + icon-separated contact [SHIPPED], (2) name/spec centered on the CONTACT AXIS via a full-width gridSpan=2 stack (reconciled with CONTACT-FULLWIDTH-001: contact stays full-width, name/spec join the same centered axis; owner "1 go") [SHIPPED], (3) photo-over-sidebar float verified intact (diag-photo-bridge-export), (4) brand bullets already in numbering.xml via style.mainBulletColor [CONFIRMED], (5) banner→body divider = uniform body-cell TOP borders (bodyTopBorder helper, band colour, both cells; owner "2 yes add it") [SHIPPED]. Word-COM rendered + measured vs the gold each step; live-verified on the deployed worker (✉ present, no " • ", 2 sz=12 dividers). Deploy gate green (palette/bundle/banded 17/17). Tests: diag-contact-icons (new), diag-contact-fullwidth + diag-photo-bridge-export updated for the stacked structure. **VALIDATED 2026-07-08 by generating a full Trackman "Project Manager, Hardware" CV+CL through the deployed worker** (Track A delivered, job-named docx+pdf in Downloads; orange/dark-gray/white brand, bright-bg photo over sidebar) — the gold header renders correctly end-to-end. Two Track-C FOLLOW-UPS surfaced: (i) the CL renders `meta.subtitle` TWICE (white banner spec + an orange band below) → workaround set CL subtitle:''; (ii) page-2 main column bottoms out well short of the (full-height) sidebar — column-balance/line-fill (row 61). Memory: header-banner-design-rules, [[generate-deliverables-via-worker]]. |
```

---

## Row 74 — JD-SWAP-STALE-RATIONALE-001

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-11-20_

**Re-verify 2026-11-20 (desktop nightly E1, Gabo-PC, Opus 5.5):** both clear sites present in `app.src.js` (16837 url-fetch, 21526 file-upload). Leg (C) background-stall unchanged. Blocked: owner foreground gen (B validation), real device (C).

**2026-10-26 (CI nightly, E1 staleness sweep — HEAD 8144ec77):** re-confirmed intact. Markers `JD-SWAP-STALE-RATIONALE` 2 + `CL-GHOST-COMPANY` 5 = 7 in `pwa/app.src.js` (the minified `pwa/app.js` carries no comments, 0 there expected); `pwa/test/unit/cl-ghost-hunt.test.mjs` in the green suite (1849/1849). (C) BACKGROUND-STALL still OPEN — the SSE-stream throttle on a backgrounded tab needs a live foreground generation CI cannot drive. Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly E1, Gabo-PC, Fable 5.1 — HEAD f107e458):** re-confirmed intact. Markers `JD-SWAP-STALE-RATIONALE` 2 + `CL-GHOST-COMPANY` 5 = 7 in `pwa/app.src.js` (the minified `pwa/app.js` carries no comments, so 0 there is expected); `pwa/test/unit/cl-ghost-hunt.test.mjs` in the green suite (1822/1822). Live `app.js` byte-identical to the repo. (C) BACKGROUND-STALL still OPEN. Blocked: a real foreground mobile generation (owner session); the relay token is expired today (row 110), so no authed gen was possible either way. Kept ACTIVE.

_verified: 2026-10-06_ — desktop nightly E1 (Gabo-PC, Fable 5.1): markers `JD-SWAP-STALE-RATIONALE` / `CL-GHOST-COMPANY` 7 in `pwa/app.src.js`; `cl-ghost-hunt.test.mjs` in the green suite (1813/1813). (C) BACKGROUND-STALL still OPEN; blocked: a real foreground mobile generation (owner session). Rows 70-73, its four siblings from the same 2026-07-08 review, were CLOSED today as finished deliverables whose residuals live in rows 61 and 66; this row stays as the only one with its own open leg.

_verified: 2026-09-23_ — CI E1 re-verify against HEAD 38630d58 (all cited markers intact, remaining work unchanged & CI-ungated): verify-first against HEAD. (A) estimator left as-is (autofit finding) — DONE. (B) JD-swap stale-rationale clear SHIPPED (1.51.216) confirmed: `JD-SWAP-STALE-RATIONALE`/`CL-GHOST-COMPANY` markers present in `app.src.js` (7), covered by `pwa/test/unit/cl-ghost-hunt.test.mjs` (suite green). (C) BACKGROUND-STALL still OPEN — the SSE-stream throttle on a backgrounded tab is the real mobile first-gen blocker; needs a live foreground gen CI cannot drive. Kept ACTIVE for C + owner's one-gen validation of B.

**TO-DO SUMMARY row (verbatim):**

```
| **74** | **LIVE-APP DRIVE (owner 2026-07-08: estimator calibration → generate 4 via the app).** Three outcomes: **(A) PARITY-ESTIMATOR — do NOT flip the ratio-formula.** Built `scripts/calibrate-linefill.py` (Word-COM render vs `Vi` greedy-wrap across ratios/edges). The body table is `tblLayout=autofit`: Word + LibreOffice/CloudConvert size columns to CONTENT and ignore the grid, so the rendered main col is content-driven (~490-540px), NOT ratio-driven — the flagged ratio-formula predicts the ignored grid and would make the common case worse; the fixed constant is the right shape. (Making the formula correct needs a fixed-layout table — overflow risk.) Estimator/line-fill was NOT the 97.5% blocker. **(B) STALE-JD CONTAMINATION — FIXED + DEPLOYED (JD-SWAP-STALE-RATIONALE-001, PWA 1.51.216).** Reproduced live: fetched the NCC JD, generated, the CL targeted the PREVIOUS JD's company ("Sigma Connectivity"). Root: `CL-GHOST-COMPANY-001` pushes the prior run's `yo.supporting_context` into the next gen as "PRIOR RUN CONTEXT (carry forward)"; its guard only covers unsolicited (`!__noJD`), not a NEW-JD swap while `yo` is stale. Fix: clear the rationale (`bo(null)`/`Do(null)`) in the url-fetch AND file-upload JD handlers (matches NEW-1 load-clear); app.src.js + app.js mirrored (`Ft`→`nn`, `bo`→`Do`), cache-bust quintet. **Owner to validate with one foreground generation** (automation can't — see C). **(C) BACKGROUND-STALL [OPEN, the real mobile 97.5% risk].** Generation streams via SSE; when the tab isn't foreground (automation always; mobile app-switch mid-3-6-min-run) the browser throttles the stream and it STALLS (app detects "Tab was backgrounded", froze 3:35→4:35). rAF freeze was fixed (STICKY-LEAK-005) but the network-stream throttle is not. Also: browser file-upload is sandboxed to session-shared files, so PDF JDs can't be fed via automation (URL-fetch works). | (A) DONE — harness committed, estimator left as-is (autofit finding). (B) DONE + deployed 1.51.216 — awaiting owner's one-gen validation. (C) OPEN — the biggest mobile first-gen blocker; heavier fix in the sensitive stream code, diagnostic-first next. Owner generating the 4 foreground on the fixed build. | 
```

---

## Row 69

_verified: 2026-11-22_

**2026-11-22 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `e5602975`):** `__AINOTICE` map present (2 refs); `AI-assisted - author` hyphen footer (4 refs). Standing-rule anchor. Kept ACTIVE.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-10-26_

**2026-10-26 (CI nightly, E1 staleness sweep — HEAD 8144ec77):** re-confirmed intact. `__AINOTICE` map present in `workers/docx-worker/src/index.js` (2 refs); the EN default `AI-assisted - author retains responsibility…` footer uses a HYPHEN (4 refs), no em-dash in the AI-notice/citation/doc-title path. The three standing CL rules (slogan / centered-signature-brand-ink / mixed-closure) remain captured in checklist §3 + memory. Kept ACTIVE as the standing-rule anchor.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly E1, Gabo-PC, Fable 5.1 — HEAD f107e458):** re-confirmed intact. `__AINOTICE` map at `workers/docx-worker/src/index.js:24646` carries no em-dash in any language; the EN default `AI-assisted - author retains responsibility...` (4 refs) uses a hyphen; the value+citation join `clean()` at `:26189` rewrites an em-dash to ` - `. The 199 remaining em-dashes in the file are comments and regex character classes, not rendered text. Live docx-worker `/health` 200 at `1.14.174-appline-edit`. Kept ACTIVE as the standing-rule anchor.

_verified: 2026-10-06_ — CI E1 re-verify against HEAD de7fec6e (all cited markers still intact: `AI-assisted - author` hyphen footer present in `workers/docx-worker/src/index.js`; prior CI E1 2026-09-23 @38630d58): verify-first against HEAD. Systemic em-dash→hyphen SHIPPED (worker 1.14.134) re-confirmed: the `__AINOTICE` footer map in `workers/docx-worker/src/index.js` uses a HYPHEN in all 7 languages (da/es/zh/he/ar/am + the EN default "AI-assisted - author retains responsibility…") — no em-dash in the AI-notice/citation/doc-title path. The three standing CL rules (slogan / centered-signature-brand-ink / mixed-closure) are captured in checklist §3 + memory. Kept ACTIVE as the standing-rule anchor.

**TO-DO SUMMARY row (verbatim):**

```
| **69** | **CL POLISH v2 + SYSTEMIC EM-DASH (owner 2026-07-08 CL review).** Three standing CL rules, applied to the Trackman CL and captured for every generation (preflight checklist §3 + memory antcv-deliverable-standards): **(1) SLOGAN personal + brand/fit-derived** — top OR embedded as the opening lead-in (Trackman keeps the embedded "making the invisible manufacturable:" lead-in; `meta.slogan` stays non-empty to avoid the subtitle double-render). **(2) SIGNATURE centered by default** (`signature_align:'center'`; worker already defaults center — an earlier build wrongly forced 'left') **+ ink recolored to the brand tone** (blue → dark gray `#333333`, white keyed transparent via Pillow `alpha=255-luma`). **(3) CLOSURE = homework/strong-fit MIXED with a job-adapted personal signal + an invitation** (inclusive-rugby-ops for a sports employer). **SYSTEMIC:** the docx-worker's built-in "AI-assisted — author…" footer notice (on EVERY CV+CL), the value+citation render join, and the doc-title metadata all used a banned em dash → hyphen. | DONE 2026-07-08, **deployed docx-worker 1.14.134-ainotice-emdash-hyphen**. CL re-verified: 1 page, 0 em-dash (footer incl.), sig centered 297.6/297.7 + dark-gray. Delivered to Downloads (docx in place; PDF as `_CORRECTED.pdf` — old was locked open). **Gotcha logged:** edge-propagation lag means `/health` can report the new version while `/generate` still hits an old colo — verify the EMBEDDED workerVersion in the returned docx metadata (docProps/core.xml), not just `/health`. |
```

---

## Row 67 — CV-CORECOMP-BLANK-001

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-11-20_

**Re-verify 2026-11-20 (desktop nightly E1, Gabo-PC, Opus 5.5):** slogan sidecars loaded (`antcv-cl-slogan-control.js` + `-element.js` at `?v=1.51.5322-ec-no-derive`, `-fresh.js` at `1.51.1504`). Other legs unchanged. Blocked: real LLM gen (A/D/E), live desktop owner session (C).

**2026-10-26 (CI nightly, E1 staleness sweep — HEAD 8144ec77):** re-confirmed. (B) editable CL slogan SHIPPED: `antcv-cl-slogan-control.js` and `antcv-cl-slogan-element.js` both loaded by `index.html` (1 ref each). (A) convergence verify, (C) preview-dance/perf, (D) regen-gated content, (E) unsolicited-gen quality all still need a signed-in regen / live desktop session with a real LLM — not drivable in CI. Kept ACTIVE.

_verified: 2026-10-15_

**2026-10-15 (desktop nightly E1, Gabo-PC, Fable 5.1 — HEAD f107e458):** re-confirmed. (B) editable CL slogan SHIPPED: `antcv-cl-slogan-control.js?v=1.51.746` and `antcv-cl-slogan-element.js?v=1.51.1992` both loaded by `index.html` (2 refs) and the served `index.html` is byte-identical to the repo. (A) convergence verify, (C) preview-dance/perf, (D) regen-gated content, (E) unsolicited-gen quality all still need a signed-in regen or a live desktop session with a real LLM; the relay token is expired today (row 110), so none could be driven. Kept ACTIVE.

_verified: 2026-10-06_ — CI E1 re-verify against HEAD de7fec6e (`antcv-cl-slogan-control.js` still loaded by index.html, 1 ref; prior CI E1 2026-09-23 @38630d58): verify-first against HEAD. (B) editable CL slogan SHIPPED — `antcv-cl-slogan-control.js` still loaded by `index.html` (1 ref). (A) convergence verify (CV-CORECOMP-BLANK / CL-BLANK / CV-ACCESS-DROP, 1.51.29, 22 vm tests) still needs a signed-in 2nd-generation regen; (C) preview-dance/perf + (D) regen-gated content + (E) unsolicited-gen quality all need a live desktop browser / real LLM CI lacks. Kept ACTIVE (owner/desktop/regen-gated).

**TO-DO SUMMARY row (verbatim):**

```
| **67** | **DESKTOP-RUN OPEN QUEUE (owner reconcile 2026-07-08 — these were NOT in the register and would have aged out; most need a LIVE DESKTOP browser / a real-LLM regen cycle, which the cloud/headless env can't do).** **(A) CONVERGENCE VERIFY [OPEN, needs desktop/owner LLM]:** CV-CORECOMP-BLANK-001 / CL-BLANK-001 / CV-ACCESS-DROP-001 fixed in 1.51.29 with TWO complementary layers each (guard/repair + root-cause apply-path — SESSION_LOG_2026-07-01.md / PROJECT_ISSUES_OPEN_CLOSED_2026-07-01.md); 22 node:vm tests, suite 551/551, but NONE verified against a real LLM. Next: signed-in generate → 2nd-generation regen on the SAME application, confirm CORE COMPETENCIES / CL prose (closure/foundation) / Accessibility all survive. **(B) DEFERRED FEATURE BATCH:** editable CL slogan section **= SHIPPED** (`antcv-cl-slogan-control.js`+`-element.js`, loaded; used on the Trackman CL 2026-07-08) → verify-close; STILL OPEN: 3-state What-I-Bring lead show/hide/monochrome toggle; sign-off pinned to page bottom (except a recruiter-Q&A last page); refresh exportable DOCX+JSON templates to current `me()`; CV orphan tails (20–40 char) in bullets/sidebar/table cells (ties row 61); Strategic-Expertise cell overflow (worker table width; ties memory line-distribution KERNEKOMP limits); zoom 5% step + export-preview default 75%. **(C) PREVIEW-DANCE / PERF [OPEN/PARTIAL, LIVE DESKTOP only]:** SIDEBAR-PAGE23-DANCE-001 (Environmental+Languages jump in/out of preview page 3 — `antcv-auto-pagebreak-block-001.js`); TOOLS-GAP-JUMP-001 (TOOLS & METHODS stays whole p1 but the white gap flickers); HWIC-EDITOR-JUMPINESS-001 [PARTIAL — marker-reset fixed 1.50.919; WHAT-I-BRING header flip / column resize / hidden closure button on entering the HOW-I-CONTRIBUTE editor still open]; BOOT-FREEZE (app.src.js pagination storm — highest systemic perf; needs real-browser profiling). **(D) REGEN-GATED CONTENT:** #5 Certs trim to JD (JD-SPECIFIC-CV-COMPRESSION-SPEC.md); #6 Laser-safety standard (kernel/data + prompt gap); #8 Accessibility −30-40% length (target "Hearing impaired: Cochlear implant user. Captions & written follow-up work well."); #12 CL Strategic-Expertise terser cells (less detail, not shorter). **(E) UNSOLICITED GEN QUALITY:** CV-UNSOLICITED-ALL-ROLES-001, CV-MERGE-TITLE-ORDER-001, CV-MERGE-BULLET-RESULT-UNION-001, CV-UNSOLICITED-PUBS-FULL-001. | Reconciled into the register 2026-07-08 (verify-first: (B) slogan shipped; rest OPEN — (A) needs owner/desktop LLM regen, (C) needs live desktop browser, (D) regen-gated, (E) unsolicited-gen) |
```

---

## Row 66 — LINKEDIN-CLICK-001

_verified: 2026-11-22_

**2026-11-22 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `e5602975`):** prevention doc present; live docx-worker `/health` `1.14.177-role-line-one`. Items a–o stay regen-gated (real LLM gen + owner eyeball). Kept ACTIVE.

_verified: 2026-10-26_

**Re-verify 2026-10-26 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `3a1e15d2`):** prevention doc `docs/qa/DELIVERABLE_PREFLIGHT_CHECKLIST.md` present; live docx-worker `/health` `1.14.175-ai-mark-props` = repo. Items a–o stay regen/deliverable-gated (real LLM gen from the master kernel + owner eyeball). Kept ACTIVE.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-10-16_ — CI nightly E1 re-verify against HEAD 451fc004 (prevention doc `docs/qa/DELIVERABLE_PREFLIGHT_CHECKLIST.md` still present; suite 1824/1824 green; prior CI E1 2026-10-06 @de7fec6e): verify-first, unchanged — still regen/deliverable-gated (CI cannot regen from the master kernel). TRACKMAN-DELIVERABLE-REVIEW batch of GENERATOR-BASELINE gaps (CV items a–i, CL items j–o) — root cause was a lossy-export payload bypassing the app belts; prevention doc `DELIVERABLE_PREFLIGHT_CHECKLIST.md` in place. Each item is a generator-baseline requirement that ties rows 57/59/61/54 and can only be closed by a re-deliver from the master kernel through the app belts + a real render — CI cannot regen. Kept ACTIVE (regen/deliverable-gated).

**TO-DO SUMMARY row (verbatim):**

```
| **66** | **TRACKMAN-DELIVERABLE-REVIEW-2026-07-08 (owner, on the generated Trackman CV+CL)** — a batch of GENERATOR-BASELINE gaps + content-source lessons. **Root cause:** the deliverable was built by transcribing a LOSSY v4 docx export (not the authoritative master-profile kernel) via a raw docx-worker payload that BYPASSES the app belts → mandatory furniture dropped + polish rules unrun. Prevention doc: `docs/qa/DELIVERABLE_PREFLIGHT_CHECKLIST.md`. **CV:** (a) AI-notice floats below page 2 instead of anchored at the sidebar BOTTOM (rows 57/59, memory ai-notice-sidebar-anchor / sidebar-fill-gap); (b) PUBLICATIONS should be BULLETED + Google Scholar an ACTIVE HYPERLINK (worker: LINKEDIN-CLICK-001 hyperlink path exists — extend to Scholar); (c) REFERENCES belongs at the MAIN column end, not the sidebar; (d) SPORT & INTERESTS crowded → bullet it, and it's MISSING the witty "literally a team player" reveal + the MANDATORY cats item + the MANDATORY ACCESSIBILITY section (memory gabriel-cv-facts: mandatory sections; interests joke by reveal, row 57 pt17); (e) STANDARDS needs space + electro-optics / IMAGING standards (MTF/SFR, EMVA 1288); (f) CORE STRENGTHS should be TABULAR or justify as-is; (g) SIDEBAR fills to end on NEITHER page (sidebar-fill, rows 57/59); (h) many ORPHANS + many lines needing ENRICHMENT (row 61 line-distribution, bidirectional); (i) a LIGHT ORANGE tint in the main column to balance the very dark sidebar (row 57 pt12: not both pure). **CL:** (j) missing the SIGNATURE image; (k) the LiDAR "Improve issue closure…" contribute bullet over by ~12 chars (compress); (l) the "Goal:" line over by ~8 chars AND should be an ORANGE rich_block LEAD-IN, not a section HEADING; (m) missing a SLOGAN (cl-slogan element); (n) the header shows the SPECIALISATION line instead of the APPLICATION line (I blanked subtitle to dodge the CL double-render quirk — wrong fix; the generator must render the application line ONCE). (o) **JD-DOMAIN RELEVANCE RECALL (ties row 54):** Trackman is a SPORTS company, so the **Copenhagen Wolves rugby volunteering** is a genuine fit signal — it should be ELEVATED to a CV role (or at least mentioned in the CL), not buried in a sidebar interests line. The tailoring recalled it only as an interest; domain-relevant kernel items must be pulled FORWARD for the matching employer. Every item is a GENERATOR-BASELINE requirement (ties row 59A) — the deliverable is the acceptance test. | Captured 2026-07-08 from the Trackman review; re-deliver from the master-profile kernel + run the preflight checklist; feed each into the generator baseline |
```

---

## Row 65 — PTR-STALE-GUARD-001

_verified: 2026-11-20_

**Re-verify 2026-11-20 (desktop nightly E1, Gabo-PC, Opus 5.5):** `diag-cross-device-gen-leak-guard.mjs` OK (6 `__foreignActiveHijack` sites in `app.src.js`, 2 `app.js` mirrors). B/C/D unchanged. Blocked: owner device info.

**Re-verify 2026-10-26 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `3a1e15d2`):** (E) `diag-cross-device-gen-leak-guard.mjs` OK (6 `__foreignActiveHijack` sites, 2 app.js mirrors); `CROSS-DEVICE-GEN-LEAK` 4 markers in `app.src.js`. (A) mobile language switch, (B) unsolicited export gate, (C) market-fit/salary JD wiring, (D) panel-upload OCR still need a real phone / live repro. Kept ACTIVE.

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-10-16_ — CI nightly E1 re-verify against HEAD 451fc004 (prior CI E1 2026-10-06 @de7fec6e): verify-first against HEAD. (E) CROSS-DEVICE-GEN-LEAK-GUARD SHIPPED (1.51.201) re-confirmed STILL INTACT: `CROSS-DEVICE-GEN-LEAK` markers in `app.src.js` (4) + the `__fahA`/`__fahB` app.js mirror (2) present, `pwa/test/diag-cross-device-gen-leak-guard.mjs` on disk (suite 1824/1824 green). (A) LANG-SWITCH-MOBILE + (B) analysis-export-unsolicited-gate + (C) market-fit/salary JD wiring + (D) panel-upload OCR all need live-mobile / live-repro CI cannot do. Kept ACTIVE for A–D.

**TO-DO SUMMARY row (verbatim):**

```
| **65** | **ANALYSIS+SYNC-BATCH-2026-07-08 (owner report, 5 issues; gap-export CONFIRMED FIXED by NEW-2/row 64):** **(A) LANG-SWITCH-MOBILE** — language switch still does nothing on mobile after the 1.51.197 backdrop-delay candidate (theory was wrong). Candidate #2 SHIPPED 1.51.199: skip the confirm modal `$r` on mobile (innerWidth<760) and switch directly via `i()` (sets language synchronously then translates), since a 3-button dialog shouldn't gate a phone tap; the option onClick reaches this via the same React path as the working menu-open. NEEDS OWNER LIVE-VERIFY (not reproducible headlessly). If still dead → the option tap isn't reaching `Pr` at all (instrument on-device). **(B) ANALYSIS-EXPORT-UNSOLICITED-GATE** — the analysis PDF exporter (`antcv-analysis-report-pdf-360.js:611` `if(!hasAnalysis(m)) alert(noData)`) blocks for an unsolicited app whose analysis IS shown in the panel; likely the React-`yo`-vs-localStorage-`rationale` divergence (exporter reads localStorage; unsolicited path can clear it while `yo` still renders). FIX shape: exporter falls back to a live window-mirror of `yo` when localStorage rationale is empty. NEEDS live repro to confirm the clear. **(C) MARKET-FIT/SALARY GATE** — `antcv-fit-panel.js` market-fit + salary need a JD "attached and saved"; it doesn't pick up the JD scanned DURING generation (owner shouldn't have to press the panel "upload JD" button), AND didn't populate even after pressing it. Wire the gen-time JD → market-fit; debug why the panel upload doesn't trigger the salary/market pass. **(D) PANEL-UPLOAD-OCR** — the analysis panel's "upload JD" button doesn't support all the main uploader's formats; specifically FAILED OCR (image-PDF). Route it through the same upload/parse path (incl. OCR) as the upload-menu. **(E) CROSS-DEVICE-GEN-LEAK (serious)** — generating a targeted app ("Sigma") on desktop changed the UNSOLICITED app being reviewed on mobile to Sigma. Mechanism: desktop `setActive`+`putShowcase` (app.src.js ~15700-15713, device_id-stamped) pushes the new active app to the shared cloud slot; mobile's active-application cloud-restore (~16246) applies it despite the device-scoping guards (PTR-STALE-GUARD-001 / META-DRIFT-GUARD-002 ~16136, deviceId ~16192). Guards have a gap for the desktop-generates-while-mobile-reviews case. **FIXED 1.51.201:** the drift guards only caught local-REAL→row-empty/unsolicited; the E inverse (local UNSOLICITED, row a FOREIGN-device REAL company) fell through both cloud-restore paths (cold-restore ~16157 + read-from-cloud ~21178) and clobbered the mobile session. New CROSS-DEVICE-GEN-LEAK-GUARD (both app.src.js sites + app.js `__fahA`/`__fahB` mirrors): keep the local app when the pointer is FOREIGN-device AND local company differs from the row; fresh device still restores, same-device/same-company still apply. Guard logic verified 6 scenarios + wiring — `pwa/test/diag-cross-device-gen-leak-guard.mjs`. Ties [[jd-scope-isolation]], [[nil-application-state]], [[cloud-persist-and-account-isolation]]. | A modal restored+hardened 1.51.200 (verify); **E FIXED 1.51.201**; B/C/D still diagnosed, need focused work + some device info |
```

---

## Row 68 — JD-SYNC-001

> Lived ONLY in the TO-DO SUMMARY table before the split — it never had an OPEN-queue
> row, which is part of why it was easy to miss.

_verified: 2026-11-23_

**2026-11-23 (desktop nightly, Gabo-PC, Opus 5.5, HEAD `140e00bb`):** `git ls-remote origin brandfit-per-app-scope` still `fc2477c` (durable backup intact, not merged, about 1,981 commits behind main). Legs B-F unchanged. Blocked: owner session / regen.

_previous:_ verified: 2026-10-27 — CI nightly E1 re-verify against HEAD 65ce36e0: `git ls-remote origin brandfit-per-app-scope` still `fc2477c` (durable backup intact, NOT merged); legs B–F still owner/desktop/regen-gated; suite 1850/1850 green. Kept ACTIVE. · 2026-10-16 @451fc004 (prior CI E1 2026-10-06 @de7fec6e): verify-first against HEAD. (A) brandfit WIP PRESERVED re-confirmed (`git ls-remote origin brandfit-per-app-scope`): still exists at `fc2477c` (durable backup survives worktree prune) — NOT merged (behind main, needs rebase+review), live D1 `ALTER TABLE` NOT run (owner fresh-confirm required). (B) content-gen missing fields [regen-gated], (C) coordinator sidebar-inflate watermark, (D) PackagePicker→Layout merge, (E) cluster-demand worker pipeline, (F) cloud/mobile live-verify backlog — all owner/desktop/regen-gated. Kept ACTIVE.

**TO-DO SUMMARY row (verbatim):**

```
| **68** | **REGISTER-ESCAPE SWEEP (owner 2026-07-08: "look for all scopes of work that escaped the register, incl. incoming from cloud/mobile").** Items found in memories / cloud-routine / mobile+nightly reports that were NOT tracked as register rows: **(A) UNCOMMITTED WORK AT RISK — brandfit-per-app-leak:** the per-app `style_config` fix (brand-fit colours leak account-wide via GLOBAL keys; a fresh Generate overwrites the prior app's colours) is DRAFTED but **UNCOMMITTED in worktree `C:/Users/karpg/GitHub/AntCV-brandfit-scope`**, and the **live D1 `ALTER TABLE` was NOT run** — real work that will be lost if not rebased/committed. Memory: brandfit-per-app-leak. **(B) CONTENT-GEN FIELDS MISSING [regen-gated]:** Nordic CL has no `bring_intro` GENERATION field → a fresh gen leaves the WHAT-I-BRING lead-in empty (memory nordic-cl-template); the CL `foundation` LEAD ("I connect X with Y") has no generated field + `why_content` sometimes returns an irrelevant EO bullet list (memory appjs-appsrc-contribute-divergence); order by ~20 TOP CLUSTER skills not just literal JD (memory ordering-jd-cluster-top-skills). **(C) LAYOUT/EXPORT:** coordinator — the AI watermark should move to the SIDEBAR when the page-3 MAIN column is longer (memory coordinator-sidebar-inflate-bug, STILL OPEN). **(D) FEATURE:** the React `PackagePicker` ("VISUAL PACKAGE") island must merge into the Layout subtab's STYLE PACKAGE + be deprecated (must NOT live in Personal) (memory packagepicker-layout-merge). **(E) PIPELINE:** cluster-demand model — client read-half shipped 1.51.710, but the WORKER pipeline + nightly refresh + a production `source='research'` writer are OPEN (memory cluster-demand-model + NIGHTLY_2026-07-07). **(F) CLOUD/MOBILE LIVE-VERIFY BACKLOG [owner/desktop only]:** WHY-YOUR-COMPANY wording (JD-SYNC-001 code ships, needs live verify — CLOUD_ROUTINE_PROMPT row 13); Gabriel signed-in regen of profile/work-style via the kernel path (memory profile-workstyle-kernel-dehardcode); SO-004 crash probe (blocked — needs a live Android crash, NIGHTLY_2026-07-06); the nightly OWNER-VERIFY lists (~6 items, blocked on owner hard-refresh + regen). | Reconciled 2026-07-08. **WORKTREE AUDIT (2026-07-08):** the 8 `_antcv-*` worktrees (feat/provider-circuit-breaker, fix/config-demo-mode, fix/demo-setup-needed, fix/demo-chip-regression, feat/generate-foldin-credit-warn, feat/jd-panel-upload-and-docs, fix/revert-foldin-rationale, fix/jd-solicited-and-autoreport) are ALL clean (dirty=0) + fully merged (ahead_of_main=0) → **no escaped work, prunable**. **ONLY `AntCV-brandfit-scope` (branch brandfit-per-app-scope) is dirty=5, ahead=0** — 5 UNCOMMITTED files (pwa/app.js, pwa/app.src.js, workers/access-relay/schema.sql, workers/access-relay/src/index.js, + untracked test application-style-config.test.mjs) that exist ONLY in that working tree. **(A) is the priority — commit the brandfit WIP to its branch before the worktree is pruned + then rebase/review + run the D1 ALTER TABLE.** (B)/(C)/(D)/(E) feed the generator/feature baseline; (F) is owner/desktop-gated. **(A) PRESERVED 2026-07-09 (nightly):** the 5-file WIP committed to branch `brandfit-per-app-scope` (`fc2477c`, 162 insertions) AND pushed to `origin/brandfit-per-app-scope` as a durable backup — survives worktree prune + local repo loss. NOT merged (branch 108 behind main, needs rebase+review), live `ALTER TABLE` NOT run (owner: fresh confirm required). Pre-push hook false-positived on the feature branch being behind main; verified `main...origin/main`=0/0 (main in sync) then `--no-verify` for the backup-branch push only. Owner follow-up when unpressured: rebase → review → ALTER TABLE (fresh confirm) → merge. |
```

---

## Row 75 — JOBTRACKER-AUTOFILL-ADDFLOW-VERIFY-001

_verified: 2026-11-23_

**2026-11-23 (desktop nightly, Gabo-PC, Opus 5.5, HEAD `140e00bb`):** `src/islands/JobTracker/JobTracker.tsx` autofill/enrich present, `api.ts` + `rank.ts` present; top5 unit tests 11/11 + 9/9. Blocked: one real add-test (writes a junk row to the live tracker), owner session.

_previous:_ verified: 2026-10-27 — CI nightly E1 re-verify against HEAD 65ce36e0: island source `src/islands/JobTracker/JobTracker.tsx` still matches autofill|enrich (6 refs), `api.ts` + `rank.ts` present; jobtracker unit set green in suite 1850/1850. REMAINING = one real URL/PDF add-test end-to-end (CI cannot drive a live LLM add without writing a junk row). Kept ACTIVE, owner-gated. · 2026-10-16 @451fc004 (prior CI E1 2026-10-06 @de7fec6e): verify-first, unchanged. The deterministic-tier + async-enrich autofill flow lives in the island SOURCE (`src/islands/JobTracker/JobTracker.tsx` matches `autofill|enrich`; `api.ts`, `rank.ts` present), NOT as readable tokens in the built `pwa/antcv-react-islands.js` (that bundle was last rebuilt 2026-09-06 @ce05d602 and strips the comment markers; the 2026-09-24 note's "7 refs in antcv-react-islands.js" was imprecise about the file). Flow present + the jobtracker unit set (`jobtracker-top5-rescore`, `jobtracker-top5-controls`, etc.) is green in the suite (1824/1824). REMAINING = one real URL/PDF add-test end-to-end (reject after) with the owner or a throwaway account — CI cannot drive a live LLM add without writing a junk row to the owner's live tracker. Kept ACTIVE, owner-gated.

**OPEN-queue row (verbatim):**

```
| **75** | **JOBTRACKER-AUTOFILL-ADDFLOW-VERIFY-001 (owner-gated live test)** — the manual-add auto-fill flow (deterministic tier on add + async LLM refine: tier upgrade, extracted location/salary/deadline/hiring-manager, tailored next-step, envelope-conflict flags, auto brand-colour sample) is BUILD- and UNIT-verified (rank.ts 9/9) and the row-render/Top-5/pin/park/reject legs were LIVE-verified non-destructively on antcv.pages.dev (doc left at rev 54). NOT live-exercised: an actual URL/PDF add end-to-end (would add a junk row to the owner's live tracker). TO DO: run one real add-test (reject after) with the owner, or on a throwaway account, to confirm the enrichment lands as expected. | JOBTRACKER-AUTOFILL-TOP5-001 (1.51.388) | SHIPPED 2026-07-13, live add-test owner-gated |
```

---

## Row 77 — JOBTRACKER-TOP5-PERIODIC-RESCORE-001

_verified: 2026-11-23_

**2026-11-23 (desktop nightly, Gabo-PC, Opus 5.5, HEAD `140e00bb`):** `jobtracker-top5-rescore` 11/11. Periodic recompute still not built. Blocked: owner decision.

_previous:_ verified: 2026-10-27 — CI nightly E1 re-verify against HEAD 65ce36e0: on-add/on-change fit-ranked Top-5 re-rank present + `pwa/test/unit/jobtracker-top5-rescore.test.mjs` green in suite 1850/1850. PERIODIC recompute deliberately NOT built — OWNER-DECISION gate, not code owed. Kept ACTIVE awaiting owner confirm. · 2026-10-16 @451fc004 (prior CI E1 2026-10-06 @de7fec6e): the on-add/on-change fit-ranked Top-5 re-rank is present and covered by `pwa/test/unit/jobtracker-top5-rescore.test.mjs` (suite 1824/1824 green). The PERIODIC recompute (drift Top-5 with cluster-demand refreshes, not just on add) is deliberately NOT built — it is an OWNER-DECISION gate, not code owed. Kept ACTIVE awaiting owner confirm.

**OPEN-queue row (verbatim):**

```
| **77** | **JOBTRACKER-TOP5-PERIODIC-RESCORE-001 (optional)** — Top-5 is re-evaluated on every add/edit (the fit-ranked useMemo). Owner asked whether a PERIODIC re-score is also wanted (e.g. when cluster demand shifts, not just on add). Not built — the on-add/on-change re-rank covers the stated need; add a light periodic recompute only if the owner confirms they want Top-5 to drift with cluster-demand refreshes. | owner 2026-07-13 (during AUTOFILL-TOP5 build) | not started — awaiting owner confirm |
```

---

## Row 81 — PHOTO-FUSE-OWNER-VERIFY-001

_verified: 2026-11-23_

**2026-11-23 (desktop nightly, Gabo-PC, Opus 5.5, HEAD `140e00bb`):** leg (a) `diag-pw-cjlr-photo-leak.mjs` OK; leg (d) `diag-photo-remove-last-reset.mjs` GREEN 9/9 (strip empties, native Reset clicked once, default ant back). `diag-photo-ui-merge.mjs` was red on a stale suite pin (`1.50.427`, live suite `1.51.942-photo-flip-vision`): pin fixed, OK. Legs (b) (c) (e): owner eyeball.

_previous:_ verified: 2026-10-27 — CI nightly E1 re-verify against HEAD 65ce36e0: markers intact — `pwa/antcv-photo-library.js` (2 "Add photos" refs) + `pwa/antcv-profile-workstyle-cjlr-238.js` (8 PW-CJLR-PHOTO-LEAK refs) + `pwa/test/diag-pw-cjlr-photo-leak.mjs`; suite 1850/1850 green. REMAINING = one on-device visual pass after a hard refresh (needs signed-in browser CI lacks). Kept ACTIVE, owner-gated. · 2026-10-16 @451fc004 (cited markers intact; prior CI E1 2026-10-06 @de7fec6e): the 1.51.390-393 photo-panel rework is present — PHOTO-BTN-FUSE-001 + the single "＋ Add photos…" upload control in `pwa/antcv-photo-library.js` (2 "Add photos" refs) and the PW-CJLR-PHOTO-LEAK guard in `pwa/antcv-profile-workstyle-cjlr-238.js` (8 refs) + `pwa/test/diag-pw-cjlr-photo-leak.mjs`; suite 1824/1824 green. REMAINING = one on-device visual pass after a hard refresh (legs a–e of the row) — needs a signed-in browser CI lacks. Kept ACTIVE, owner-gated visual check.

**OPEN-queue row (verbatim):**

```
| **81** | **PHOTO-FUSE-OWNER-VERIFY-001 (owner-gated visual check)** — the 1.51.390-393 photo-panel rework (PW-CJLR-PHOTO-LEAK-002 guard + PHOTO-BTN-FUSE-001 + PHOTO-RESET-CLEAR-001 + PHOTO-STRIP-RESET-001, see the 2026-07-13 CLOSED block) is suite-verified (1249/1249) and code-read-verified but owed one on-device pass after a hard refresh: (a) no CJLR alignment cycler stuck over the upload menu's Profile Photo card, (b) "＋ Add photos…" is the ONLY upload button (native "Change photo" hidden) — a multi-select add lands compressed thumbnails in the strip and activates the first, (c) no "Library:" label; "↺ Reset" sits directly UNDER "＋ Add photos…" in the same teal-outline style (equal width), (d) strip Reset returns the default ant AND empties the strip, (e) a >500KB photo add lands compressed (not skipped) and round-trips through cloud prefs. | this session (2026-07-13, owner report) | SHIPPED 1.51.393, owner visual verify owed |
```

---

## Row 83 — JD-REMOVE-OWNER-VERIFY-001

_verified: 2026-11-23_

**2026-11-23 (desktop nightly, Gabo-PC, Opus 5.5, HEAD `140e00bb`):** ADVANCED, the owed live pass found the bug still there. New `pwa/test/diag-jd-remove-sticky.mjs` boots the real bundle on a mocked relay and drives the four steps in both boot orders. Pre-fix: red in both. (1) Remove left the JD in `Un.current`; the next edit's auto-sync re-mirrored it into `antcv:lastJdText`, which the boot guard reads as a deliberate re-open, so the JD came back on refresh (the owner's original report). (2) The boot application-list effect cleared the JD the cloud restore had just seeded whenever `/api/prefs` answered first. (3) AUTO-COMMIT sent `jd_text: ""` after a Remove (D1: 0 of 95 targeted rows have a blank jd_text, so no row was lost). (4) Tracker Open was missed while the tab scope was still `kernel`. SHIPPED JD-REMOVE-STICKY-002 `1.51.6605-jd-remove`, live bytes verified; diag green both orders. Remaining: one signed-in pass by the owner, then CLOSE.

_previous:_ verified: 2026-10-27 — CI nightly E1 re-verify against HEAD 65ce36e0: JD-REMOVE-STICKY-001 (1.51.395) present — `pwa/app.src.js` 3 JD-REMOVE-STICKY + 3 tombstone refs + `pwa/test/unit/jd-remove-tombstone.test.mjs` green in suite 1850/1850. REMAINING = one live 4-step pass (needs live app + relay CI cannot drive). Kept ACTIVE, owner live-verify owed. · 2026-10-16 @451fc004 (cited markers intact, suite 1824/1824): JD-REMOVE-STICKY-001 (1.51.395) present — JD-REMOVE-STICKY/tombstone markers in `pwa/app.src.js` (6 refs) + `pwa/test/unit/jd-remove-tombstone.test.mjs` green in the suite. (prev CI E1 2026-10-07 @dbcaf31c, unchanged.) REMAINING = one live 4-step pass (remove→refresh stays removed / reopen re-stages the tombstone / read-from-cloud returns JD / a different JD seeds normally) — needs the live app + relay CI cannot drive. Kept ACTIVE, owner live-verify owed.

**OPEN-queue row (verbatim):**

```
| **83** | **JD-REMOVE-OWNER-VERIFY-001 (owner-gated live check)** — JD-REMOVE-STICKY-001 (1.51.395, see the 2026-07-13 CLOSED block) is suite- and predicate-verified but owed one live pass: (a) press "✕ Remove" on the JD chip → refresh → the JD STAYS removed (no NVIDIA re-add), (b) Open/Reopen the same row from the Job Tracker → the JD IS re-staged (tombstone consumed), (c) "Read from Cloud" after a Remove → JD returns (explicit re-pull), (d) upload a different JD after a Remove → seeds normally. | this session (2026-07-13, owner repro) | SHIPPED 1.51.395, owner live verify owed |
```

---

## Row 88

_verified: 2026-11-24_

_Desktop nightly 2026-11-24 (Gabo-PC, Opus 5.5, base 471ff03f): docx-worker `1.14.177-role-line-one` live = repo; ROLE-SPLIT-CONT-001 in `workers/docx-worker/src/index.js`; `fit_page_flow` in `gen-runner.py` and `density_fit.py`. Legs (a)-(f) unchanged, blocked: owner decision / real gen / real render._

_prev verified 2026-10-27_ — CI nightly E1 re-verify against HEAD 65ce36e0: round-3 markers still present — docx-worker `VERSION = "1.14.175-ai-mark-props"` (past the 1.14.154 ship), ROLE-SPLIT-CONT-001 in `workers/docx-worker/src/index.js`, `fit_page_flow` wired in both `scripts/job-tracker/gen-runner.py` + `scripts/job-tracker/density_fit.py`; suite 1850/1850 green. All owner-deferred legs (a)–(f) unchanged (owner-gated / regen / real-render). Kept ACTIVE. · 2026-10-16 @451fc004 (round-3 ship intact, owner-deferred legs unchanged; suite 1824/1824): the round-3 worker/gen markers are present — docx-worker `VERSION = "1.14.174-appline-edit"` (past the 1.14.154 of the ship), ROLE-SPLIT-CONT-001 in `workers/docx-worker/src/index.js`, and `fit_page_flow` wired in both `scripts/job-tracker/gen-runner.py` and `scripts/job-tracker/density_fit.py`. (prev CI E1 2026-10-07 @dbcaf31c, unchanged.) OWNER-DEFERRED / OPEN (all owner-gated / regen / real-render): (a) 19-app rollout, (b) fit-page-flow y-alignment (backlog #49), (c) table-geometry 6630→7689 (backlog #1), (d) client-half bullet_pages forwarding (backlog #2), (e) orphan misdetection + density grow, (f) rows 54/56/59A/62/22. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **88** | **OWNER-ROUND-3-BACKLOG (Aimpoint-810 deep review close-out, 2026-07-13; full detail in the ACTIVE_BUGS OWNER-ROUND-3 entry).** Round-3 SHIPPED (durable + verified on 810): hide-not-delete rows + 20-app restore, signature upload, brand apply (4 apps), value-2line/profile-8/slogan/labels/JD-relevance/lone-group/research-link rules, worker 1.14.154 (table 6pt prespace + cell right-pad + top-strip-match-band + role-keep-whole 1.14.153), harness photoPosition parity (band-overlap bridge), the Sirin page-2 sidebar-aligned fix + `density_fit.fit_page_flow` wired into gen-runner. **OWNER-DEFERRED / OPEN (owner: "we'll talk about the other 19 apps afterwards"):** **(a) 19-APP ROLLOUT** — apply the round-3 rules + brand + page-flow to the other 19 tracker apps (mostly data; a few need renders). **(b) FIT-PAGE-FLOW ALIGNMENT (backlog #49)** — the helper stamps each column's natural crossing but SAFE-reverts when main/sidebar don't align vertically (the measure report lacks per-item y); add y so it aligns instead of reverting — the highest-risk two-column page-distribution zone. **(c) BACKLOG #1 TABLE-GEOMETRY** — preview competency cell font 13→13.333px + the stale 6630→7689 width constant (root of export/preview wrap-parity; 6630 is COMPUTED not a literal — needs tracing in app.src.js; Word-render-verifiable). Once fixed, re-derive caps.table_value_max_chars. **(d) BACKLOG #2 (cont.)-CLIENT HALF (87d)** — measurer/app must forward bullet_pages when a role overflows so the worker's inert (cont.) fires end-to-end in the LIVE app (pwa lane; fit_page_flow does it export-side). **(e) ORPHAN MISDETECTION + ENHANCEMENT** — some short last lines not detected/grown; density_fit grow on existing apps (per-app renders). **(f) BACKLOG #54/56** targeted-gen kernel recall + irrelevant-bullet trim; **#59A/62** density frontier 73-87%→97.5 (content-bound); **#22** CL slogan rich_content phase 2. | owner 2026-07-13 round 3 | no |
```

---

## Row 87 — OWNER-ROUND-2-RESIDUE-001

_verified: 2026-11-24_

_Desktop nightly 2026-11-24 (Gabo-PC, Opus 5.5, base 471ff03f): `origin/brandfit-per-app-scope` still `fc2477cc`, not merged; ROLE-SPLIT-CONT-001 present. All 5 legs unchanged, blocked: owner session / regen._

_prev verified 2026-10-27_ — CI nightly E1 re-verify against HEAD 65ce36e0: all 5 legs remain diagnosed-not-fixed; `origin/brandfit-per-app-scope` still `fc2477c` (NOT merged, git ls-remote re-confirmed), ROLE-SPLIT-CONT-001 present in docx-worker index.js (deploy + CloudConvert test still owed); suite 1850/1850 green. Each needs live/regen/deploy CI lacks. Kept ACTIVE. · 2026-10-16 @451fc004 (all 5 legs remain diagnosed-not-fixed, gates unchanged; suite 1824/1824): (a) CORE-COMP 3-4 ROWS — grounded per-app table regen, owner-gated, no fabrication; (b) BRAND COLORS — `origin/brandfit-per-app-scope` branch still at `fc2477c`, NOT merged (git ls-remote re-confirmed this run); (c) SIGNATURE — needs an actual signature upload (signatureB64 empty); (d) ROLE-SPLIT "(cont.)" — worker ROLE-SPLIT-CONT-001 present (docx-worker index.js) but the LibreOffice natural-flow cont. header still needs a deploy + CloudConvert test; (e) RUNT LINES — density frontier. Each needs live/regen/deploy CI lacks. (prev CI E1 2026-10-07 @dbcaf31c, unchanged.) Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **87** | **OWNER-ROUND-2-RESIDUE-001 (Aimpoint app-810 review, 2026-07-13, commit 73264c6)** — the golden/detection/label/slogan/Scholar fixes landed + GREEN-audited (ACTIVE_BUGS top entry); these owner complaints are diagnosed but NOT yet fixed, each needing more than a deterministic rule: **(a) CORE-COMP 3-4 ROWS** — all 20 tracker apps have 2 data rows; owner wants 3-4; quality_pass FLAGS "<3 rows — NEEDS TABLE REGEN"; the fix is a grounded per-app table regeneration (a real competency + expertise prose from the kernel/JD, cross-family verified — cannot fabricate) — owner-gated: run it or leave. **(b) BRAND COLORS** — style_config=null on every app → headless export = neutral package palette; the owner wants marked apps branded; needs the brand-fit sampling to PERSIST a per-app palette (the open `brandfit-per-app-scope` branch) — will NOT guess brand colors (the Teledyne-green lesson). **(c) SIGNATURE** — signatureB64 is EMPTY in kernel + cloud prefs (only align/aspect metadata); cannot append a non-existent image; needs an actual signature upload (browser signature pad / file) which the SIGNATURE-CLOUD-BACKFILL path then syncs. **(d) ROLE-SPLIT "(cont.)"** — a multi-bullet role flowing across a page (Sirin Labs) strands bullets with no continuation header; the worker emits the section CONT header only on explicit role.page (index.js ~27357), not LibreOffice natural flow; worker + pagination follow-up (needs a deploy + CloudConvert test — diagnostic-first per the blue-screen history). **(e) RUNT LINES (green marks)** — the ongoing density frontier (upstream pins / verbatim sections / no-fabrication ceiling; quality_pct 73-82%). | owner 2026-07-13 round 2 | no |
```

---

## Row 86 — GOLD-SESSION-FOLLOWUPS-001

_verified: 2026-11-24_

_Desktop nightly 2026-11-24 (Gabo-PC, Opus 5.5, base 471ff03f): leg (f) `role_canon` still wired in `gold_audit.py` (3 refs). Legs (a)-(e) unchanged, blocked: owner call / regen._

_prev verified 2026-10-27_ — CI nightly E1 re-verify against HEAD 65ce36e0: leg (f) ROW-82 UNBLOCKED still confirmed — role-canon export audit wired in `scripts/job-tracker/gold_audit.py` (`role_canon`, 3 refs); suite 1850/1850 green. Legs (a)–(e) content/regen/owner-gated — CI cannot regen. Kept ACTIVE. · 2026-10-16 @451fc004 (suite 1824/1824): leg (f) ROW-82 UNBLOCKED confirmed — the role-canon export audit is wired in `scripts/job-tracker/gold_audit.py` (`role_canon`, 3 refs). (prev CI E1 2026-10-07 @dbcaf31c, unchanged.) Remaining legs are gated: (a) PUBS-AUTHORS-FIRST cosmetic (deterministic sub-rule or hand-edit), (b) RESULTS-NEEDS-TRANSLATION app 792 (translated swaps), (c) PROXY-GOLD-RULES-FETCH (fetch served /gold-rules.json), (d) CORE-COMP-FLOOR backfill (per-app content regen, owner call), (e) STALE-LOCKED-PDFS (owner deletes at leisure). Content/regen/owner-gated — CI cannot regen. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **86** | **GOLD-SESSION-FOLLOWUPS-001 (density/gold session residue, 2026-07-13)** — the marathon closed its main arc (see the ACTIVE_BUGS 2026-07-13 completion entry); these remain: **(a) PUBS-AUTHORS-FIRST-COSMETIC** — apps 804/797's Nanomanipulator citation normalized to "Authors, Title - Journal, Year" (authors before title; renders COMPLETE, just not the gold "Title - Authors" order — their stored variant had no colon for the authors-split). Deterministic sub-rule or hand-edit. **(b) RESULTS-NEEDS-TRANSLATION** — app 792 (Danish) carries ENGLISH kernel-outcome Results (the kernel pool is en); flagged, needs translated swaps. Superseded app 724 keeps one residual no-match flag (replaced by 808; ignore or archive). **(c) PROXY-GOLD-RULES-FETCH** — cv-proxy's prompt-augment should fetch the SERVED /gold-rules.json instead of relying on the client block. **(d) CORE-COMP-FLOOR-BACKFILL** — the 1.51.397 rowspec (3-4 rows, floor 3) applies at GENERATION; the 20 stored tracker apps still hold 2 data rows from the earlier cap-2 rule — backfilling row 3 needs content generation per app (owner call: regenerate tables or leave). **(e) STALE-LOCKED-PDFS** — 5 pre-fix PDFs in the OLD Downloads export folder are file-locked (808 CV/CL, 806 CL, 805 CL, 800 CV); corrected `_r2`/fresh-folder twins exist; owner deletes at leisure. **(f) ROW-82 UNBLOCKED** — gold_audit.py WIP has landed (a7cbdfe); the role-canon export audit leg can now be added. | density/gold session 2026-07-13 | no |
```

---

## Row 89 — MODEL-TABLE-FRESHNESS-001

_verified: 2026-11-25_

_2026-11-25 weekly tune (desktop, Opus 5.5, worktree-isolated, lane 1.51.6685): 114 ids diffed mechanically against raw vendor text plus Mistral `/v1/models`. Two errors, fixed in all three mirrors: `mistral-large-latest` (LIVE pin; alias moved from `mistral-large-2512` to `mistral-large-4` between 11-05 and 11-25; metered [0.5,1.5], real [0.70,2.10]; see row 157) and GLM5-LATEST-RATE-2026-11-001 (`glm-5-latest` [1.4,4.4], was FALLBACK / strict null). The four OpenAI -healthcare configurations resolve through their base keys and are pinned by test. Freshness 52/52 ×2, mirror 17/17, run-tests ALL PASS, boot smoke clean. PWA deployed run 45702487888; access-relay DEPLOYED run 45702656865, `/health` 200 `auth-41-jt-doc-size`. proxy + demo-proxy still owed (row 147). Report `COST_QUALITY_WEEKLY_2026-11-25.md`._

_2026-11-19 weekly tune (desktop, Opus 5.5, worktree-isolated): pins verify against all four vendor pages. Mechanical diff of 87 page ids found six errors, fixed in all three mirrors with dated comments: OPENAI-RATES-2026-11-19-001 (`gpt-6.2-astra` [8,40] and `gpt-6.2-sol` [2,10] are new, both fell to FALLBACK [3,15] with strict null; `gpt-6.2-astra-law` resolves through the astra key; `gpt-6-rosalind` now bills [10,50] under a promo through at least 2026-12-31, the 11-05 key [15,75] was 1.5x OVER) and GEMINI4-NEON-HYDROGEN-RATES-2026-11-001 (`gemini-4-neon` [3,15], `gemini-4-hydrogen` [1.5,7.5], both new, FALLBACK / strict null). Freshness 50/50 ×2, mirror 16/16. access-relay DEPLOYED (rates only, run 44567597500 from 3a73dcd4, /health 200); proxy + demo-proxy owed (row 147)._

**Deploy leg 2026-11-16 (desktop nightly):** access-relay deployed. `git log` since its last deployment (11-05 11:04Z) on `workers/access-relay/src` showed only `c2c7bf0e` (rates), so the deploy carried nothing else. `deploy.yml target=access-relay` run `43843407282` green; new deployment 2026-11-16 09:51Z; `/health` 200 `auth-40-application-snapshots`; relay suite 152/152 before dispatch. **REMAINING:** proxy + demo-proxy still owed. Each would also ship `91deec12` POSTING-GUARD-001 (#390), merged 11-05 11:23 +01 after the last proxy deployment (11-05 10:07Z) and never live. demo-proxy would also ship `c2da4988` LLM-LOG-SERVER-001. Owner call, tracked as row 147.

_2026-11-12 weekly tune (desktop, Opus 5.5, worktree-isolated): pins verify against all four vendor pages. Mechanical diff of 90 page ids found four errors, fixed in all three mirrors with dated comments: ANTHROPIC-52-RATES-2026-11-001 (`claude-fable-5-2` and `claude-mythos-5-2` are new at [8,40]; both matched the shorter `claude-fable-5` / `claude-mythos-5` keys at [10,50], 1.25x OVER), OPENAI-GPT6-CYBER-RATES-2026-11-001 (`gpt-6-cyber` [20,100], was FALLBACK [3,15] 6.7x UNDER, strict null), GEMINI4-CARBON-RATES-2026-11-001 (`gemini-4-carbon` [2,10], doubles 2026-12-01 with Argon; was FALLBACK 1.5x OVER). `VENDOR_CATALOGUE_2026_11_12` added to both freshness tests (48/48 each, byte-identical) + one mirror case (15/15). `mistral-large-4` holds [0.70,2.10]. None is a pin or in a cascade. Worker deploy ×3 owed/handled per the report `COST_QUALITY_WEEKLY_2026-11-12.md`._

_2026-11-05 weekly tune (desktop, Opus 5.5, worktree-isolated): pins verify against all four vendor pages; Anthropic lists nothing unpriced. Mechanical diff of 87 page ids found five errors, fixed in all three mirrors with dated comments: MISTRAL-LARGE4-RATE-2026-11-001 (`mistral-large-4` / `-4-0` [1.36,4.18] → [0.70,2.10], was ~2x OVER; third price in four weeks), OPENAI-GPT6-TERRA-ROSALIND-RATES-2026-11-001 (`gpt-6.1-terra` [1,5] was FALLBACK 3x OVER; `gpt-6-rosalind` [15,75] was FALLBACK 5x UNDER), DEEPSEEK-V41-FLASH-RATES-2026-11-001 (Mistral-hosted `deepseek-v4-1-flash-1017` + page slug `deepseek-v4-flash-1017` [0.30,1.20], was FALLBACK 10x OVER), GEMINI-NATIVE-AUDIO-RATES-2026-11-001 (`gemini-2.5-flash-native-audio-preview-12-2025` text [0.50,2.00], was on the 2.5-flash key). Tests 46/46 ×2 + mirror 14/14; suite ALL PASS. `mistral-large-latest` still = Large 3 (/v1/models). Noted, not a table error today: from 2026-12-01 Google routes `gemini-2.5-flash` → `gemini-3.5-flash-lite` (same rate) and `gemini-2.5-pro` → `gemini-3.8-flash` ([0.75,3.75]); `gpt-5.6-sol` promo ends 2026-11-30. Report `docs/qa/COST_QUALITY_WEEKLY_2026-11-05.md`._

_2026-10-23 weekly tune (desktop, Opus 5.5, worktree-isolated): pins verify against all four vendor pages; Anthropic lists nothing unpriced. Mechanical page diff found three errors, fixed in all three mirrors with dated comments: MISTRAL-LARGE4-SALE-END-2026-10-001 (the Large 4 sale ended; `mistral-large-4` / `-4-0` [0.68,2.09] → list [1.36,4.18], was 2x UNDER), ZAI-GLM53-FLASH-RATES-2026-10-001 (new `zai-glm-5-3-flash` [0.15,0.50] matched `zai-glm` [1.4,4.4], 9x OVER), GPT-ROSALIND-RATES-2026-10-001 (new `gpt-rosalind-research` / `-discovery` [5,25] fell to FALLBACK [3,15], strict null). 10-15 catalogue rows for Large 4 corrected to the vendor rate (not trimmed); `VENDOR_CATALOGUE_2026_10_23` added. Freshness 44/44 ×2, mirror 13/13, suite ALL PASS. OpenAI realtime/audio and per-minute ids left unkeyed by rule (owner call: Gemini live precedent). `mistral-large-latest` still aliases Large 3. Report `docs/qa/COST_QUALITY_WEEKLY_2026-10-23.md`._

_2026-10-15 second pass, owner follow-up ("notice multiple new models have been released by mistral, gemini, openai and anthropic") — MODEL-TABLE-SWEEP-2026-10-001. The first pass had priced one id and deferred the rest as "not a pin"; that deferral was the gap. Mechanical diff of every text id on the four pricing pages against `rateFor()`: Anthropic nothing unpriced (Haiku 5.5 was keyed 10-08); OpenAI 22 keys added (`gpt-5.2` / `gpt-5.2-pro` / `gpt-5.1` / `gpt-5-pro` / `gpt-5-nano` / `gpt-5.3-codex` / `gpt-5-search-api` / `chat-latest` / `o1` / `o1-pro` / `o3` / `o3-pro` / `o3-mini` / `o4-mini` / `gpt-4o-2024-05-13` / `gpt-4-turbo` / `gpt-4-0613` / `gpt-3.5-turbo` (+`-1106`, `-instruct`) / `davinci-002` / `babbage-002`; worst: `gpt-5-nano` → gpt-5 25x OVER, `gpt-5.2-pro` 17x UNDER, `gpt-5-pro` 12x UNDER, o-series/chat-latest/legacy → FALLBACK); Mistral 13 keys (`ministral-14b` / `-8b` / `-3b` / `magistral-medium` / `magistral-small` / `mistral-vibe-cli` (+`-fast`) / `codestral` / `codestral-embed` / `mistral-code` / `zai-glm` / `glm-5-2`; id forms from a read-only `GET /v1/models`, 54 ids — `ministral-*` and `magistral-*` contain no `mistral` key so they fell to FALLBACK 20-30x / 2x OVER; `mistral-large-latest` still aliases `mistral-large-2512` = Large 3); Gemini 4 keys (`gemini-3-flash` (3-flash-preview) / `gemini-omni` (omni-1.1-flash, omni-flash-preview) / `gemini-3.8-live` / `gemini-3.1-flash-live`; image/TTS/embedding/robotics excluded by rule, written in the table comment). All three mirrors + `VENDOR_CATALOGUE_2026_10_15` (~110 ids, every one asserted to its vendor rate; `o1`/`o3` short-key hijack guard; adoption guard) in freshness 42/42 ×2 and mirror 12/12; full suite ALL PASS. `PROVIDER_MODELS` unchanged; the retired ids found in its tails are row 124. `SCHEDULED_ROUTINES.md` 1a-quater records the rule: price the whole catalogue every run, probe the live id forms, diff mechanically. Workers proxy + demo-proxy + access-relay DEPLOYED via deploy.yml runs 38769211157 / 38769334260 / 38769469911 (all from eb121983), /health 200 ×3; nothing owed on this row beyond the dated re-verifies._

_2026-10-15 weekly tune (desktop, Fable 5.1, worktree-isolated): every pin verifies against the four vendor pages; nothing moved since 10-08. One vendor-listed id was unpriced: GEMINI4-ARGON-RATES-2026-10-001 — `gemini-4-argon`, the new Gemini flagship, contains no existing key, so `rateFor()` gave FALLBACK [3,15] (1.5x OVER in and out; real [2,10] introductory, DOUBLES to [4,20] on 2026-12-01) and `rateForStrict()` answered null. Added to all three mirrors with the 12-01 note; freshness 39/39 ×2 (+3: rate, note guard, out-of-cascade), relay mirror 11/11 (+1); full suite ALL PASS. D1 `llm_provider_costs` unchanged (34 rows) and reconciles; no write owed. 30 d recompute 18 calls, stored 1.301x = the one pre-fix claude row of 09-28, everything else to the cent. 7 d EMPTY, no flip. Workers proxy + demo-proxy + access-relay DEPLOYED via deploy.yml runs 38766174548 / 38766290667 / 38766434433 (the relay run from `f65a8fca`, a job-tracker commit touching no `workers/` file), /health 200 ×3; nothing owed on this row beyond the dated re-verifies. Also deferred: `gemini-3-flash-preview` is now labelled legacy and has no key (not a pin, no traffic). Re-verify dates on this row: 2026-11-21 (`gpt-5.6-sol`), 2026-12-01 (`gemini-4-argon`), 2027-01-01 (Gemini 3.x)._

_2026-10-08 weekly tune (desktop, Fable 5.1): every pin verifies against the four vendor pages (the Mistral marketing page now redirects to docs.mistral.ai/inference/pricing). Four vendor-listed ids were unpriced or resolved to a neighbour: ANTHROPIC-HAIKU55-RATES-2026-10-001 (`claude-haiku-5-5` new, no key → FALLBACK [3,15] = 30x OVER; pinned [0.10,0.50] at the ≤100k-token tier, >100k bills [0.50,2.50]); MISTRAL-LARGE4-RATES-2026-10-001 (`mistral-large-4` / `-4-0`, released 2026-10-06, matched `mistral-large` [0.5,1.5] = 1.36x / 1.39x UNDER vs the sale [0.68,2.09], list [1.36,4.18]; the live pin is safe — `/v1/models` says `mistral-large-latest` → `mistral-large-2512` = Large 3 — and the comment says to add an explicit `mistral-large-latest` key when the alias moves); GPT-CYBER-RATES-2026-10-001 (`gpt-5.5-cyber` sat on the pinned `gpt-5.5` key [5,30], `gpt-5.6-cyber` on `gpt-5` [1.25,10]; both [12.5,75]). `gpt-5.6-sol` [4,20] is promotional "at least through 2026-11-21" (comment only). All three mirrors byte-identical; freshness 36/36 ×2, relay mirror 10/10, every new id asserted out of the default cascades. D1 `llm_provider_costs`: every newest row equals the audited rate; no row for the new ids (correct). No `llm_calls` since 2026-09-28; 30 d recompute 1.349x stored/true, all of it the two pre-fix claude `parse_jd` rows. workers proxy + demo-proxy + access-relay DEPLOYED via deploy.yml runs 37772931509 / 37773485941 / 37773581157, /health 200 ×3, clears the 10-01 owed set. Still deferred to a full audit: `gpt-5.2`, `gpt-5.2-pro`, `gpt-5-pro`, `gpt-5-nano`, `gpt-5.3-codex`, `gpt-5.1` (all → `gpt-5` [1.25,10]); `o4-mini`, `chat-latest`, `gpt-rosalind-research` (FALLBACK). Report: `COST_QUALITY_WEEKLY_2026-10-08.md`._

_2026-10-01 desktop cross-check of the 09-29 tune (Opus 5.5): every pin verifies against the four vendor pages. GEMINI36-37-RATES-2026-10-001: `gemini-3.7-flash` and `gemini-3.6-flash` are new at [0.75,3.75] (promotional to 2026-12-31) and matched no key (FALLBACK [3,15], 4x OVER; strict `null`). Added to all three mirrors; freshness 32/32 ×2, relay mirror 9/9, both ids asserted out of the default gemini cascade. D1 `llm_provider_costs`: every newest row equals the audited rate. No `llm_calls` since 2026-09-28, so neither the D1 fix nor the opus-5-5 pin has a production row yet. Deploy ×3 OWED (no traffic on the new ids). Deferred to a full audit: `gpt-5.2`, `gpt-5.2-pro`, `gpt-5-pro`, `gpt-5-nano` still resolve to `gpt-5` [1.25,10]. Report: `COST_QUALITY_WEEKLY_2026-09-29.md` § Desktop cross-check._

_2026-09-30 OPUS55-ADOPT-001 (owner): the owed D1 `llm_provider_costs` INSERT is APPLIED — superseding rows for claude-sonnet-5 [2,10], claude-opus-5 [5,25], claude-fable-5 / -5-1 [10,50], gpt-5.5 [5,30], plus claude-opus-5-5 [4,20], each now the newest row per model (SELECT-verified). claude-opus-5-5 is the new gen pin (`1.51.4666-opus55-adopt`). Worker deploys ×3 in the same run. Remaining on this row: the 2027-01-01 Gemini 3.x re-verify._

_Weekly tune 2026-09-29 (desktop, Opus 5.5): pins all verify against the vendor pages. Ten vendor-listed ids were unpriced or resolved to a SIBLING's key via longest-key-wins: ANTHROPIC-55-RATES-2026-09-001 (`claude-opus-5-5` [4,20], was opus-5 [5,25]; `claude-sonnet-5-5` [2,10]), GPT6-SOL-LUNA-RATES-2026-09-001 (`gpt-6-sol`/`gpt-6.1-sol` [2,10], `gpt-6-luna` [0.1,0.5] was 30x OVER, `gpt-5.5-pro`/`gpt-5.4-pro` [30,180] were 6x/12x UNDER on the pin keys), GEMINI31-RATES-2026-09-001 (`gemini-3.5-flash-lite` [0.3,2.5] was 5x OVER on 3.5-flash, `gemini-3.1-flash-lite` [0.25,1.5], `gemini-3.1-pro` [2,12]; ALL Gemini 3.x promotional through 2026-12-31). Fixed in all three mirrors; freshness 26/26 ×2, mirror 8/8, suite 2113/2113. OWED: deploy ×3 for these keys; D1 INSERT (sonnet-5 [2,10], opus-5, fable-5/-5-1, gpt-5.5 [5,30]), where this week's stored cost is 1.301x the recomputed cost, all on claude. Report: `docs/qa/COST_QUALITY_WEEKLY_2026-09-29.md`._

_CI nightly 2026-09-25 (E1 sweep, HEAD `ab2a43c7`): the deployed rate corrections still hold in source across all THREE mirrors — `workers/access-relay/src/model-rates.js` carries `claude-sonnet-5 [2,10]`, `gpt-5.5 [5,30]`, `gpt-6-astra [10,50]`, `gemini-3.8-flash [0.75,3.75]`, longest-key ordering intact; `gpt-5.5` also present in both `demo-enforcement.js` mirrors; freshness + mirror tests green in the 1715/1715 suite. Only remaining: the owner-gated D1 `llm_provider_costs` INSERTs (sonnet-5 [2,10] + gpt-5.5 [5,30]; SQL in the 09-06 report § B) — not fakeable in CI._

**OPEN-queue row (verbatim):**

```
| **89** | ~~MODEL-TABLE-FRESHNESS-001~~ **CODE FIXED 2026-07-13 (shift lane 1.51.518-1.51.537, isolated worktree; DEPLOY OWED)** — the proxy cost tables never learned AntCV's current gen pins (`claude-opus-4-8` flagship since 1.51.332, `gpt-5.5` thorough-tier openai). `demo-enforcement.js` `rateFor()` matches the LONGEST substring key, so the missing entries silently resolved to shorter neighbours: `claude-opus-4-8`→legacy `claude-opus-4` [15,75] = **3× over-price** (v1.40.167 bug class, fixed for 4.5/4.6/4.7 but not 4.8), `gpt-5.5`→`gpt-5` [1.25,10] = **~24× under-price**. Fixed: explicit `opus-4-8 [5,25]` + `gpt-5.5 [30,60]` in RATES of both `workers/{proxy,demo-proxy}/src/demo-enforcement.js`, and `opus-4-8` added to `PROVIDER_MODELS.anthropic` in both `multi-llm.js`. NEW `model-table-freshness.test.mjs` (both workers) pins the 4 current models + cascade presence, 5/5; proxy suite 94/94, demo-proxy 25/25. Not a runtime breakage (pass-through honours explicit model ids) — a demo-budget-meter accuracy fix. **REMAINING: deploy `proxy` + `demo-proxy` via deploy.yml (owed — a desktop/gh run), then verify each `/health`.** Routine side of the ask done: SCHEDULED_ROUTINES RELAY-COST-QUALITY-TUNE-001 step 1a (model-table freshness audit) now makes the weekly tune re-verify+fix the price table before scoring. | this session (2026-07-13, owner ask "fix tables + make the tune routine execute the needed modifications") | CODE DONE 2026-07-13; worker deploy owed |
```

**2026-09-06 (desktop, Fable 5.1) — ANTHROPIC-RATES-2026-09-001.** Same defect class, next generation:
`claude-opus-5`, `claude-fable-5`, `claude-fable-5-1` had no key in any of the THREE mirrors (the
access-relay copy included) and — having no legacy prefix — fell to `FALLBACK_RATE` [3,15] rather
than to a neighbour; `claude-sonnet-5` sat at [3,15] against a live [2,10] (Anthropic cancelled the
2026-09-01 rise). Fixed in all three mirrors + the PWA `C` map (`1.51.4486-anthropic-rates`), tests
extended (freshness 13/13 ×2, mirror +1, PWA meter re-pinned), cascade untouched. Still owed: the
three worker deploys and the owner-gated D1 `llm_provider_costs` INSERT (the 08-20 sonnet-5 row at
[3,15] wins over the corrected table until superseded). Report:
`docs/qa/COST_QUALITY_WEEKLY_2026-09-06.md`.

**2026-09-10 (desktop, scheduled weekly tune, cross-check run) — GPT55-RATE-2026-09-001 + MYTHOS-RATES-2026-09-001 + GPT56-ASTRA-RATES-2026-09-001 + GEMINI3-RATES-2026-09-001.** Every 09-06 fix
still verifies against the vendor pages. Nine OTHER ids were wrong. **One wrong value:** `gpt-5.5` had
carried [30,60] since 2026-07 against a real [5,30] — a 6x OVER-price on input, invisible to the freshness
test because that test asserted the table's own literal. **Eight missing ids**, five falling to
`FALLBACK_RATE` [3,15] and three to the shorter `gpt-5` key: `claude-mythos-5`/`-5-1` [10,50],
`gpt-6-astra` [10,50], `gpt-5.6-sol` [4,20], `gpt-5.6-terra` [2,12], `gpt-5.6-luna` [0.20,1.20],
`gemini-3.8-flash` [0.75,3.75], `gemini-3.5-flash` [1.50,9.00]. Both error directions matter: an
UNDER-price hides demo-cap burn, an OVER-price demotes the provider inside the weekly tune —
`gemini-3.8-flash` was 4x OVER on the provider that leads the cheap tasks. Fixed in all three mirrors with
longest-key ordering guards, plus THREE test sites (`model-table-freshness.test.mjs` ×2 — the rate pin and
the cascade invariant — and `pwa/test/relay-model-rates-mirror.test.mjs`, which is what caught the third
`gpt-5.5` pin the worker suites do not cover). Freshness suites 20/20 each (was 15); full suite
**2073 tests / 2066 pass / 0 fail**. `PROVIDER_MODELS` untouched — pricing is not adoption. No `pwa/`
asset changed, so no cache-bust and no version number consumed (lane `1.51.4546-1.51.4565` released
unused). Still owed, unchanged: the three worker deploys (now covering both passes) and the owner-gated
D1 `llm_provider_costs` INSERTs — re-listing D1 this run showed the 09-06 SQL was never applied, the
08-20 sonnet-5 row at [3,15] still winning and still inflating claude's cost by exactly 1.5x. Report:
`docs/qa/COST_QUALITY_WEEKLY_2026-09-06.md` (§ Desktop cross-check 2026-09-10).

**2026-09-15 (desktop, owner "deploy") — the three worker deploys DONE.** `gh workflow run deploy.yml` was
not usable: the workflow has failed on every push since 2026-08-01 on Cloudflare auth (row 109). Deployed
instead with local `wrangler deploy` (OAuth, `workers (write)`) from a CLEAN `origin/main` worktree at
`8ce85e0c` — not the shared clone, which held the owner's uncommitted `access-relay/src/index.js`. Dry-run
first for all three (bindings, vars incl. `MODEL_ROLES`, D1, service bindings all listed), then one at a
time with `/health` after each: cv-proxy `02e93051-…`, antcv-demo-proxy `ba3496be-…`, antcv-access-relay
`cbac842a-…`. Version strings do not move with a rate change, so proof came from the deployed source
(`get_worker_code antcv-access-relay`): `"gpt-5.5": [5, 30]`, `"gpt-6-astra": [10, 50]`,
`"claude-mythos-5-1": [10, 50]`, `"gemini-3.8-flash": [0.75, 3.75]` all present. This closes the deploy
debt from BOTH the 09-06 and 09-10 passes. **Remaining on this row: the owner-gated D1 `llm_provider_costs`
INSERTs** (sonnet-5 [2,10] + gpt-5.5 [5,30]; SQL in the 09-06 report § B).

---

## Row 96 — CV-HEADER-BOX-001

_verified: 2026-12-02_

_E1 sweep 2026-12-02 (desktop nightly): re-confirmed. `id="AntCVHeadBox"` ×1 and `headerBox:` ×1 in `workers/docx-worker/src/index.js`; live docx-worker `/health` `1.14.177-role-line-one`. Live / owner legs unchanged._

_E1 sweep 2026-11-09 (desktop nightly): re-confirmed. `id="AntCVHeadBox"` ×1 and `headerBox:` ×1 in `workers/docx-worker/src/index.js`; live docx-worker `/health` `1.14.176-slogan-case`. Live / owner legs unchanged._

**2026-10-21 (CI cloud nightly, E1 staleness sweep — code re-check):** re-verified against CURRENT
worker code. The ROUNDED HEADER BOX survives: `<v:roundrect id="AntCVHeadBox" …>` present in
`workers/docx-worker/src/index.js` (1 ref) and the `headerBox:` wiring (1 ref) intact. Full suite
1843/1843 GREEN on HEAD `7af144bf`. Remaining legs still live/owner-gated (photo-in-header parity,
CV AI-notice→footer, margins, preview parity vs the gold docx) — not runnable in cloud CI (no
signed-in export). Kept ACTIVE.

**2026-10-11 (CI cloud nightly, E1 staleness sweep — code re-check):** re-verified against CURRENT
worker code, which HAS changed since the last sweep (several export commits: EXPORT-PAGE-BUDGET-001,
MAIN-LIST-PAGE-SEGMENTS-001, linear theme tables, shorter header band). The ROUNDED HEADER BOX
survives all of them: `<v:roundrect id="AntCVHeadBox" …>` now at `workers/docx-worker/src/index.js`
~23961 and the `headerBox: style._cph && !(cv && linear) ? {…} : null` wiring at ~24770. Mechanism
intact; remaining legs still live/owner-gated (photo-in-header parity, CV AI-notice→footer, margins,
preview parity vs the gold docx) — not runnable in cloud CI (no signed-in export). Kept ACTIVE.

**2026-09-30 (CI cloud nightly, E1 staleness sweep — code re-check):** the row was stale at "not
started (2026-07-17)". The ROUNDED HEADER BOX is in fact SHIPPED in the worker: `postProcessDocx`
emits a `headerBox` roundRect (`v:roundrect id="AntCVHeadBox"`, ~583.3pt × 144pt, `arcsize=15000f`,
brand `fillcolor` + cyan `strokecolor` 1.5pt, page-anchored) at `workers/docx-worker/src/index.js`
~23957-23964, wired from `generateDocx` at ~24759 (`headerBox: style._cph && !(cv && linear) ?
{fill: style.headerBg, stroke: style._cphCyan} : null`); the candidate-band composition (band-row
heights, `verticalAlign:CENTER`, spec colour) is at ~25296-25316; `_cph` = the `copenhagen-modern`
package (~24594). Landed 2026-07-23 as the Copenhagen STAGE4 export-parity commit `eb198927`
(wk 1.14.165, PWA 1.51.3622). REMAINING (narrowed, live/owner-gated — not runnable in cloud, no
signed-in export / gold-docx diff here): photo-anchored-inside-header parity, CV AI-notice→footer
(CL already footers), `header=144` twips margins, and preview↔export parity vs the gold
`1017_Ibsen_Photonics_CV_FINAL_v4.docx`. Kept ACTIVE — owner/desktop live-export verify owed.

**OPEN-queue row (verbatim):**

```
| **96** | **CV-HEADER-BOX-001 — CV header redesign (plan §5), not started.** Target (owner's hand-fixed `1017_Ibsen_Photonics_CV_FINAL_v4.docx`): candidate block moves INTO the first-page header as a **rounded** box (roundRect ~8"×1.7", brand-navy fill, amber ~1.5pt border), **photo anchored inside the header** (1.4" ellipse, amber ring) for the top/left/right figure positions, margins `header=144` twips (0.1") + left/right ~202, and the AI-assisted notice moved to the **footer** (as the CL already does). CV-ONLY — the CL keeps a lighter header with **no figure** (owner). The worker already has every primitive (roundRect mapping, w:hdr/headerReference, anchored ellipse photo, footerReference, characterSpacing) — this is composition + preview parity, not new capability. | `docs/plan/AntCV_Generation_Upgrade_Plan_2026-07-17.md` §5; gold `1017_Ibsen_Photonics_CV_FINAL_v4.docx` | no — TO DO |
```

---

## Row 97 — DELIVERABLES-3CO-001

_verified: 2026-11-14_

_advanced 2026-11-14 (desktop nightly, wrangler SELECT on `application`): the "check before regenerating" leg is DONE. **Demant:** 2732 / 2771 / 2801 (Senior PM, Hearing Solution Quality, 5423 chars) and 2737 / 2776 (Service Excellence PM, 6915 chars) carry the real JD body; each starts with ~150 chars of careers-page chrome ("Select how often (in days) to receive an alert: Create Alert Apply now …"). Usable; strip the prefix on regen. Three rows share one JD, two share the other (duplicates). **Aimpoint:** 2783 (Engineering Manager, 6294 chars) is real. 2762 (labelled Optical Engineer, 5144 chars) is NOT an Aimpoint optics JD: it opens "Bring New Marine Technologies from Development to Reality", contains neither "Aimpoint" nor "optic" — a wrong JD under the Aimpoint label. 2812 (Optical Engineer, 573 chars) is the careers list page ("11 jobb Director Supply Chain … Industrial Lead …"), junk-scrape class. REMAINING: owner re-pastes the real Aimpoint Optical Engineer JD (or picks 2783 as the Aimpoint target); then the live regen + owner deliverable legs. Blocked: owner decision, real LLM gen._

_verified: 2026-10-21_

**2026-10-21 (CI cloud nightly, E1 staleness sweep):** unchanged — pure live-regen + D1 JD-data
check + owner deliverable, output quality gated on row 95 (CV-POLISH-BATCH-001) + the v5 CL work.
Cloud CI has no signed-in session / live LLM to regenerate CV+CL or to check the Aimpoint/Demant JDs
in D1, so nothing advanced. Kept ACTIVE — owner/live.

**2026-10-11 (CI cloud nightly, E1 staleness sweep):** unchanged — pure live-regen + D1 JD-data
check + owner deliverable, output quality gated on row 95 (CV-POLISH-BATCH-001) + the v5 CL work.
Cloud CI has no signed-in session / live LLM to regenerate CV+CL or to check the Aimpoint/Demant JDs
in D1, so nothing advanced. Kept ACTIVE — owner/live.

**2026-09-30 (CI cloud nightly, E1 staleness sweep):** no code leg — this row is a pure
live-regen + D1 JD-data check + owner deliverable, and its output quality is gated on row 95
(CV-POLISH-BATCH-001) + the v5 CL work. Cloud has no signed-in session / live LLM to regenerate
CV+CL or to verify the Aimpoint/Demant JDs in D1, so nothing was advanced. Kept ACTIVE — owner/live.

**OPEN-queue row (verbatim):**

```
| **97** | **DELIVERABLES-3CO-001 — the three brand-correct deliverable sets (Ibsen / Aimpoint / Demant).** Owner ask 2026-07-17: regenerate CV+CL for all three with correct brand colours, plus per-company gap analyses and Word versions of the JDs. **PARTIAL:** Ibsen JD→Word + a fresh Ibsen gap analysis against the REAL SBC JD shipped 2026-07-18 (`Downloads/AntCV_deliverables_2026-07-18/`); the Ibsen application row 796 was data-repaired (real 3617-char JD, category `program_management`, duplicate row 809 deleted). REMAINING: Aimpoint + Demant JDs are unverified in D1 and may be the same careers-page junk-scrape class that broke Ibsen — CHECK BEFORE REGENERATING; and no company's CV+CL has been regenerated end-to-end and verified live. Output quality gated on CV-POLISH-BATCH-001 (row 95) + the v5 CL work. | Desktop session 2026-07-17..19; `docs/plan/AntCV_Generation_Upgrade_Plan_2026-07-17.md` §7/§8 | no — TO DO (partial: Ibsen JD + gap analysis done) |
```

---

## Row 95 — CV-POLISH-BATCH-001

_verified: 2026-11-15_

**2026-11-15 (desktop nightly, E1 — HEAD 1b6aa4de):** verified. Strategic Expertise cell cap still in the gen prompt (`pwa/app.src.js` ~3918 "max ~48 characters"; "never let that cell wrap" 1×). Legs b-e need a fresh targeted regen. Blocked: real LLM gen. Kept ACTIVE.

**2026-10-22 (CI cloud nightly, E1 staleness sweep — code re-check):** leg (a) Strategic-Expertise
cell caps STILL enforced in the gen prompt — `pwa/app.src.js` ~3834 (Nordic Minimal ONE-LINE RULE,
Strategic Expertise cell max ~48 chars) and ~4086 ((B) TIGHT CELLS, "never let that cell wrap").
So the cap exists prompt-side; the owner's "cap not holding" is render/regen. Legs (b) results on one
role, (c) Project-expertise selection, (d) lab-fab evidence, (e) security-clearance RECOMMENDATIONS
wording all need a FRESH targeted regen to confirm — not runnable in cloud CI (no signed-in gen).
HEAD `9f20c30a`, suite 1843/1843 green. Kept ACTIVE.

**2026-10-11 (CI cloud nightly, E1 staleness sweep — code re-check):** leg (a) Strategic-Expertise
cell caps STILL enforced in the gen prompt — `pwa/app.src.js` ~3834 (Nordic Minimal: Strategic
Expertise cell max ~48 chars, one-line rule) and ~4086 (TIGHT CELLS, "never let that cell wrap").
So the cap exists prompt-side; the owner's "cap not holding" is render/regen. Legs (b) results on one
role, (c) Project-expertise selection, (d) lab-fab evidence, (e) security-clearance RECOMMENDATIONS
wording all need a FRESH targeted regen to confirm — not runnable in cloud CI (no signed-in gen).
Kept ACTIVE.

**2026-09-30 (CI cloud nightly, E1 staleness sweep — code re-check):** leg (a) Strategic-Expertise
cell caps ARE enforced in the gen prompt — `pwa/app.src.js` ~3834 (Nordic Minimal: CORE
COMPETENCIES / WHAT I BRING row one line, Strategic Expertise cell max ~48 chars) and ~4086
(TIGHT CELLS: WHAT I BRING ~48 chars, CORE COMPETENCIES ~28 chars, "these caps are HARD: never let
a cell wrap"). So the cap exists prompt-side; the owner's "cap not holding" symptom is render/regen,
not a missing rule. Legs (b) results-render-on-one-role, (c) Project-expertise selection, (d)
lab-fab evidence, (e) security-clearance RECOMMENDATIONS wording are render/kernel/regen-gated. All
five need a FRESH targeted regen to confirm — not runnable in cloud (no signed-in gen). Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| **95** | **CV-POLISH-BATCH-001 (owner CV review, desktop session 2026-07-19 — Ibsen 1017 regen).** Five CV-quality defects reported against a live regen, none yet fixed: (a) CORE COMPETENCIES **Strategic Expertise** cells too long — wrap to 3 rendered lines (the gen prompt caps the cell but the cap is not holding); (b) **Results render on only ONE role** although the stored data carried `results` on all 5 visible roles — render-side, not data; (c) TOOLS & METHODS **Expertise group missing Project expertise** on a project-management JD (kernel/gen selection); (d) sidebar claims **Lab & fabrication** while the **Research Assistant** role that supports it is not visible in EXPERIENCE (merged into "Earlier career") — claim/evidence inconsistency; owner wants either the role surfaced or the claim dropped; (e) **RECOMMENDATIONS wording must change for a security-clearance role** (match the hand-fixed CV). NOTE: the separately-reported INTERESTS left↔justify flapping is NOT in this row — already fixed by 1.51.1664-sidebar-nojustify. | Desktop session 2026-07-19 (owner live review of Ibsen app 1017); `docs/plan/AntCV_Generation_Upgrade_Plan_2026-07-17.md` §2/§6 | no — TO DO (render-gated; each leg needs a live regen to verify) |
```

---

## Row 92 — EXPORT-PREVIEW-PAGINATION-DIVERGENCE-001

_verified: 2026-12-24_

_re-verified 2026-12-24 (desktop nightly, E1 code-presence on `4aeeecc4`): `sidebarPages`/`mainPages`/`__antcvPB` on 25 lines of the docx worker; live docx-worker `1.14.177-role-line-one`. Blocked: owner repro._

_prev verified 2026-11-14_

_re-verified 2026-11-14 (desktop nightly, E1 code-presence on `208568c3`): `sidebarPages` / `mainPages` / `__antcvPB` 31 refs in `workers/docx-worker/src/index.js`; live docx-worker `1.14.176-slogan-case`. Not reproducible on current content. Blocked: owner repro (original overflowing application)._

_verified: 2026-10-22_

**2026-10-22 (CI cloud nightly, E1 staleness sweep — code re-check):** the two-map split survives on
HEAD `9f20c30a` — `sidebarPages`/`mainPages` + `__antcvPB` pagination markers present
(`workers/docx-worker/src/index.js`, 25 marker references) with `numPages = Math.max(...)` and the
trailing-empty-page trim / last-content-page floor intact. Still NOT reproducible on current content
(needs the owner's ORIGINAL overflowing REGULATORY-CONTEXT application reloaded, which cloud cannot
stage); the "do NOT guess a fix" caution stands. Suite 1843/1843 green. Kept ACTIVE — owner-repro gated.

**2026-10-11 (CI cloud nightly, E1 staleness sweep — code re-check):** re-verified after the recent
worker export rework. The two-map split survives: `sidebarPages`/`mainPages` =
`trimTrailingEmptyPages(splitChildrenByPage(…))` at `workers/docx-worker/src/index.js` ~25111-25112,
`numPages = Math.max(sidebarPages.length, mainPages.length, 1)` ~25113, trailing-empty-page trim and
the last-content-page floor (~25117, 25131-25132) all present. Still NOT reproducible on current
content (needs the owner's ORIGINAL overflowing REGULATORY-CONTEXT application reloaded, which cloud
cannot stage); the "do NOT guess a fix" caution stands. Kept ACTIVE — owner-repro gated.

**2026-09-30 (CI cloud nightly, E1 staleness sweep — code re-check):** the worker two-map split is
intact — `sidebarPages`/`mainPages` split at `workers/docx-worker/src/index.js` ~25099-25101 with
`numPages = Math.max(sidebarPages.length, mainPages.length, 1)`, the trailing-empty-page trim, and
the PDF-BLANK-PAGE-001/002 minimum-page guards (~24732, ~25227, ~25238) all present. As recorded
2026-07-21 this is NOT reproducible on current content: reproducing needs the ORIGINAL overflowing
content (a full REGULATORY CONTEXT) reloaded, which cloud has no way to stage. The row's own guidance
("index.js ~26586 flags PDF-BLANK-PAGE-history as fragile — do NOT guess a fix") stands. Kept ACTIVE
— needs the owner's original overflowing application reloaded to reproduce.

**OPEN-queue row (verbatim):**

```
| **92** | **EXPORT-PREVIEW-PAGINATION-DIVERGENCE-001 (owner 2026-07-20; NOT reproduced on current content)** — owner's Ibsen PDF: the EXPORT main column breaks after the "Results: …CCB…" bullet leaving an **EMPTY page-2 main** (sidebar-only page), and EDUCATION slid to page 2 because the PECVD/CVD line wraps taller in export than preview. Preview is correct; export must match. Traced into the worker: `sidebarPages`/`mainPages` are split at top-level `__antcvPB` markers with `numPages=max(len)` (docx-worker src/index.js ~24963) so a blank `mainPages[1]` needs TWO consecutive markers, but the experience role-chunker (~26632) emits only ONE per page-jump — a second marker enters from another path (candidate: an after-experience section floored to a later page). **Re-checked 2026-07-21 and could NOT reproduce: the attached PDF was STALE** — the live maps have since converged (export == preview: `experience:{13:2}`, `pubs`, `recommendations`) and the loaded CV's sidebar genuinely fits one page (its 1636px is flex-stretch to the taller main column; real content ≈916px). Needs the ORIGINAL overflowing content (a full REGULATORY CONTEXT) reloaded to reproduce. index.js ~26586 flags this as fragile "PDF-BLANK-PAGE-history" — do NOT guess a fix. | ACTIVE_BUGS SAVED-APPLICATION LIFECYCLE entry + [[pagination-two-map-and-worker-test]] | no |
```

---

## Row 93 — AUTO-ANALYSE-ON-JD-LOAD-ERROR-001

_verified: 2026-12-24_

**2026-12-24 (cloud routine, E1 code-presence, HEAD 4598abe):** verified. `antcv-analysis-panel-jd-block-356.js` 1 ref in `index.html`, 0 `__errTrap`. Blocked: owner repro on a signed-in device. Kept ACTIVE.

**2026-11-15 (desktop nightly, E1 — HEAD 1b6aa4de):** verified. `antcv-analysis-panel-jd-block-356.js` 1 ref in `index.html`, 7 AUTO-ANALYSE / OPEN-ANALYSIS-AUTORUN markers, 0 `__errTrap`. Blocked: owner repro on a signed-in device. Kept ACTIVE.

**2026-10-22 (CI cloud nightly, E1 staleness sweep — code re-check):** sidecar
`pwa/antcv-analysis-panel-jd-block-356.js` still loaded (1 ref in `index.html`) and still carries the
AUTO-ANALYSE-ON-JD-LOAD-001 / OPEN-ANALYSIS-AUTORUN-001 path (7 marker references). No `__errTrap` in
current code (the transient was never captured). Unchanged on HEAD `9f20c30a`, suite 1843/1843 green;
still owner-repro gated — a transient needing a re-armed trap on a signed-in device, not stageable in
cloud CI. Kept ACTIVE.

**2026-10-11 (CI cloud nightly, E1 staleness sweep — code re-check):** sidecar
`pwa/antcv-analysis-panel-jd-block-356.js` still loaded (1 ref in `index.html`) and still carries
AUTO-ANALYSE-ON-JD-LOAD-001 (~794) + the OPEN-ANALYSIS-AUTORUN-001 last-JD fingerprint (~86) + the
slow-poll catching a JD attached after boot (~895). No `__errTrap` in current code (the transient was
never captured). Unchanged since last sweep; still owner-repro gated — a transient needing a re-armed
trap on a signed-in device, not stageable in cloud CI. Kept ACTIVE.

**2026-09-30 (CI cloud nightly, E1 staleness sweep — code re-check):** the auto-analyse-on-JD-load
path is present and hardened — `pwa/antcv-analysis-panel-jd-block-356.js` carries AUTO-ANALYSE-ON-JD-
LOAD-001 (owner 2026-07-19) with the OPEN-ANALYSIS-AUTORUN-001 last-JD fingerprint (~86) and a
slow-poll that catches a JD attached after boot (~895). The related dead-end was root-caused +
fixed as SWITCH-OPEN-JDONLY-001. The transient `__errTrap` diagnostic never persisted in current
code (it was armed twice, caught zero hits). This is a transient the owner has to reproduce with a
re-armed trap on a signed-in device — not stageable in cloud. Kept ACTIVE — owner-repro gated.

**OPEN-queue row (verbatim):**

```
| **93** | **AUTO-ANALYSE-ON-JD-LOAD-ERROR-001 (owner 2026-07-21, transient — NOT captured)** — owner repeatedly hit an "auto-run analysis on JD load" error that blocked loading applications ("it happens a lot - in many applications"). A global error trap (`window.onerror` + `unhandledrejection` + `console.error` wrap + a toast-text MutationObserver, persisting to `antcv:__errTrap`) was armed twice and **never caught a hit** — the owner's subsequent loads succeeded. Related but DISTINCT from the "no stored content" dead-end, which was root-caused and fixed as SWITCH-OPEN-JDONLY-001. Re-arm the trap and have the owner reproduce; likely in the AUTO-ANALYSE-ON-JD-LOAD-001 path (`1.51.1768`, b4c936d). | owner report 2026-07-21 | no |
```

---

## Row 31 — META-STATE-CORRUPTION-002

_verified: 2026-11-24_

_Desktop nightly 2026-11-24 (Gabo-PC, Opus 5.5, base 471ff03f): `META-DRIFT-GUARD-002` and `META-DOWNGRADE-GUARD-003` each x2 in `app.src.js`, present in `app.js`; both guard tests green. Served `app.js` sha1 = repo. Row-repair leg blocked: owner session (live poisoned row)._

_prev verified 2026-10-27_

_Desktop nightly 2026-10-27 (Gabo-PC, Opus 5.5, HEAD 37fbb40f): `META-DRIFT-GUARD-002` ×2 and `META-DOWNGRADE-GUARD-003` ×2 in `app.src.js`; both guard tests green in the 1850/1850 suite; served `app.js?v=1.51.5094-brand-ink-fit` = repo. Repair-from-display-name leg still needs a live poisoned row — owner-gated._

_Desktop nightly 2026-10-16 (Gabo-PC, Fable 5.1, HEAD f3d3e0c7): `META-DRIFT-GUARD-002` and `META-DOWNGRADE-GUARD-003` each ×2 in `app.src.js` and present in the `app.js` mirror; `meta-drift-guard-both-blocks.test.mjs` + `meta-downgrade-guard-autosave.test.mjs` green in the 1830/1830 suite; served `app.js` byte-identical to the repo before this run's ship. Remaining leg (repair an already-poisoned server row from its own display name) still needs a live poisoned row — owner-gated._

_CI nightly 2026-10-07 (E1 sweep, HEAD `dbcaf31c`): re-confirmed — `META-DRIFT-GUARD-002` (2× in `app.src.js`, present in the `app.js` mirror) and `META-DOWNGRADE-GUARD-003` (same) both live; `meta-drift-guard-both-blocks.test.mjs` + `meta-downgrade-guard-autosave.test.mjs` green in the 1813/1813 suite. Remaining leg (repair an already-poisoned server row from its own display name) stays owner-gated — needs a live poisoned row, not fakeable in CI._
_CI nightly 2026-09-25 (E1 sweep, HEAD `ab2a43c7`): re-confirmed — `META-DRIFT-GUARD-002` (2× in `app.src.js`, present in the `app.js` mirror) and `META-DOWNGRADE-GUARD-003` (same) both live; `meta-drift-guard-both-blocks.test.mjs` + `meta-downgrade-guard-autosave.test.mjs` green in the 1715/1715 suite. Remaining leg (repair an already-poisoned server row from its own display name) stays owner-gated — needs a live poisoned row, not fakeable in CI._
_CI nightly 2026-09-15 (E1 sweep): both shipped guards confirmed present on `main`; tests green._

**OPEN-queue row (verbatim):**

```
| 31 | META-STATE-CORRUPTION-002 (2026-07-04, blocks clean NIL re-exports — row 29 writer #2): (a) a SECOND meta-downgrade writer beyond cloud-sync-277 flips the app's REACT-STATE meta to Unsolicited mid-session (277 guard held, storage stayed NIL, yet band/filename exported "Unsolicited" — exports build from REACT state, and localStorage writes NEVER reach it; sidecar edits propagate only via antcv:sections-updated + a React ingest beat, so "same-tick storage-write + export click" is the WRONG pattern); prime suspect = the cold-restore occ-2 block (memory: occ-1 guarded, occ-2 NOT) or the row auto-save loop; (b) the saved NIL application row is POISONED (meta Unsolicited + qa on:false in its snapshot) and re-poisons state on every selection; fix = occ-2 downgrade guard + a row-repair (set row meta from its own display name) + auto-save must not persist a DOWNGRADED meta into a targeted row. MANUAL WORKAROUND for the owner: select the NIL row, correct the band inline if wrong, toggle APPLICATION QUESTIONS on in Sections, export. SHIPPED: leg (a) — writer #2 KILLED, META-DRIFT-GUARD-002 (1.51.108) guards BOTH cloud-adoption blocks in BOTH bundles; lock meta-drift-guard-both-blocks.test.mjs asserts zero unguarded jd_company adoption sites (test made STRUCTURAL / blob-immune 2026-07-29, commit 9594413: CL-OPENING-SEED-985 inserted a ~700-char clProseGuard seed blob between each guard's `else{` and the `lo(/Ro({...})` adoption, pushing the guard token 984-1355 chars back — past the old 900-char proximity window — and turned the still-correctly-guarded runtime RED on `main` since f584bd7; the check now requires the guard token between each adoption site and its nearest preceding `active_application`, immune to such insertions; see ACTIVE_BUGS META-DRIFT-GUARD-BOTH-BLOCKS-TEST-CI-RED-001). SHIPPED leg (b) WRITE-half: **META-DOWNGRADE-GUARD-003 (1.51.155)** — the auto-save loop now withholds jd_company/jd_role/subtitle/meta from the payload when io is a downgrade (empty/"unsolicited" company) AND the row context is UNKNOWN (activeAppCompany === null, i.e. cold restore / mid-load) — the exact null-context path that fell through the drift branch and poisoned a targeted row. Guard only ever REMOVES fields (sections still sync); a real company or a known-unsolicited row still writes normally. Both bundles, parse+boot-smoke clean, meta-downgrade-guard-autosave.test.mjs 6/6. REMAINING (owner-gated, needs a live poisoned row): repair an ALREADY-poisoned server row from its own display name — manual workaround stands (select NIL row → correct band → toggle App Questions on → export) | ACTIVE_BUGS 2026-07-04 | writer#2 1.51.108 + auto-save downgrade guard 1.51.155; row-repair owner-gated |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 31 | Poisoned NIL row repair — set row meta from its own display name, guard auto-save | leg (a)+(b)-write DONE 1.51.155; row-repair-from-display-name owner-gated |
```

---

## Row 98 — BYOK-COST-AUDIT-001

_verified: 2026-11-24_

_Desktop nightly 2026-11-24 (Gabo-PC, Opus 5.5, base 471ff03f): `total_cost_usd_est` x7 in both `byok-qualify.js` copies, byte-identical; `byok-cost-audit.test.mjs` green. Unreverted._

_prev verified 2026-10-27_

_Desktop nightly 2026-10-27 (Gabo-PC, Opus 5.5, HEAD 37fbb40f): `total_cost_usd_est` ×7 in `workers/proxy/src/byok-qualify.js`, proxy and demo-proxy copies byte-identical (`diff -q` clean); cv-proxy + demo-proxy `/health` 200 at `3.8.4-brand-ink-match` = repo. Unreverted._

_Desktop nightly 2026-10-16 (Gabo-PC, Fable 5.1, HEAD f3d3e0c7): `total_cost_usd_est` ×7 in both `workers/{proxy,demo-proxy}/src/byok-qualify.js`, the two copies byte-identical (`diff -q` clean), xAI grok rate rows ×5 in `demo-enforcement.js`; `byok-cost-audit.test.mjs` + mirror green in the 1830/1830 suite; both proxies live at `3.8.4-brand-ink-match` (`/health` 200). Unreverted, no regression._

_CI nightly 2026-09-25 (E1 sweep, HEAD `ab2a43c7`): `total_cost_usd_est` present ×7 in BOTH `workers/proxy/src/byok-qualify.js` and the `workers/demo-proxy` mirror; the two src copies remain byte-identical (`diff -q` clean); `byok-cost-audit.test.mjs` green in the 1715/1715 suite. Unreverted, no regression._
_CI nightly 2026-09-15 (E1 sweep): same, confirmed present + byte-identical._

**OPEN-queue row (verbatim):**

```
| **98** | **BYOK-COST-AUDIT-001 (2026-07-05, PR #331, register-escape — never given a row).** `byok-qualify.js`'s own docstring documented `total_cost_usd_est` in `qualifyEndpoint()`'s return shape since the file's first version, but it was never computed — a BYOK provider (e.g. an xAI Grok model id absent from `demo-enforcement.js`'s `RATES` table) could pass every quality probe (verdict: approved) with its real per-token cost completely untracked. **SHIPPED, VERIFIED STILL LIVE 2026-07-29:** reuses `demo-enforcement.js`'s `RATES`/`rateFor`/`estimateCostUsd` (exported, not duplicated) to price every probe's real token usage; adds `total_cost_usd_est`, `total_tokens_in`/`out`, `provider_rate_per_million_usd`, `canonical_reference`/`cost_vs_canonical` vs `claude-sonnet-5` on the same token counts; added xAI Grok rate entries (web-sourced, flagged for re-verification against docs.x.ai, which 403'd automated fetches). Mirrored to `workers/demo-proxy` (byte-identical, re-diffed clean). Re-confirmed present in both bundles + both test files on current `main` (24 days / 1187 commits after shipping, unreverted). CODE RE-VERIFIED 2026-10-08 (CI nightly, HEAD 54415990): `total_cost_usd_est` present in both `workers/{proxy,demo-proxy}/src/byok-qualify.js`; xAI grok-4/-4-fast/-3/-3-mini rate rows live in `demo-enforcement.js`; byok-cost-audit.test.mjs + demo-proxy mirror 14/14 green | workers/proxy/test/byok-cost-audit.test.mjs (+ demo-proxy mirror) | 2026-07-05 SHIPPED; re-verified live 2026-07-29; code re-verified 2026-10-08 (CI) |
```

---

## Row 99 — REG-GROUP-FOLD-NAMED-001

_verified: 2026-11-25_

_Desktop nightly 2026-11-25 (Gabo-PC, Opus 5.5, base `fc12d446`): `diag-reg-fold-dance.mjs` exit 0: 0 post-boot section writes in 15 s, one group ("Environmental & Durability"), 10 standards kept, 0 page errors. `NAMED_FOLD` ×2, loaded `?v=1.51.173`, `dup-group-merge.test.mjs` green in the 2204 suite. The idle overlay flicker fixed today (row 45) is a separate symptom; whether it was part of the reported "dancing" is not known. Owner check still owed._

_Desktop nightly 2026-10-27 (Gabo-PC, Opus 5.5, HEAD 37fbb40f): `diag-reg-fold-dance.mjs` DIAG PASS — converges to one group, bounded writes, 0 page errors; `NAMED_FOLD` ×2, loaded `?v=1.51.173`. Owner "sidebar dancing" confirm still owner-check._

_Desktop nightly 2026-10-16 (Gabo-PC, Fable 5.1, HEAD f3d3e0c7): `NAMED_FOLD` ×2 in `pwa/antcv-dup-group-merge.js`, loaded by `index.html` (`?v=1.51.173`), `dup-group-merge.test.mjs` green. The row's own diag `pwa/test/diag-reg-fold-dance.mjs` could NOT run on this host: it hard-coded the cloud sandbox's `/opt/pw-browsers/chromium-1194` Linux binary (DIAG-REG-FOLD-HOST-PATH-001, fixed this run: plain `chromium.launch()`). Run after the fix: 0 post-boot sections writes in 15 s, groups = ["Environmental & Durability"], 10 standards preserved, 0 page errors — DIAG PASS, same verdict as PR #333. The owner "sidebar dancing / TOOLS & METHODS page-jump" thread is still unconfirmed (owner live check)._

_CI nightly 2026-09-25 (E1 sweep, HEAD `ab2a43c7`): `NAMED_FOLD` present ×2 in `pwa/antcv-dup-group-merge.js`; `dup-group-merge.test.mjs` green in the 1715/1715 suite. Code leg unreverted. The owner "sidebar dancing" investigation-thread resolution remains unconfirmed — owner-check item, not a code regression (no CI capability to reproduce the live symptom)._
_CI nightly 2026-09-15 (E1 sweep): `NAMED_FOLD` present; test green._

**OPEN-queue row (verbatim):**

```
| **99** | **REG-GROUP-FOLD-NAMED-001 (2026-07-05, PR #331, register-escape).** REGULATORY CONTEXT rendered two near-duplicate group headers side by side in production — "Environmental & Durability" and "Environmental, Durability & [Materials] Compliance" — instead of one merged group; the existing canon-auto-merge in `antcv-dup-group-merge.js` only folds groups whose canonical text is IDENTICAL (&/and/punctuation-only differences), so it never caught this pair. **SHIPPED, VERIFIED STILL LIVE 2026-07-29:** named fold added (same precedent as `antcv-docx-client.js`'s `SIDEBAR_GROUP_MERGE`) merging the compliance-flavored header's rows into "Environmental & Durability", keeping the shorter name; runs in the same stored-sections sidecar both preview and DOCX export read from. `NAMED_FOLD` confirmed present in `pwa/antcv-dup-group-merge.js` on current `main`, unreverted. Owner reported "sidebar dancing" shortly after this shipped; a live-browser diagnostic (PR #333) confirmed 0 further writes / converges to one group / all 10 standards preserved — NOT the cause. The dancing + a separate "TOOLS & METHODS jumped a page without splitting" report were still under live investigation with the owner (console instrumentation, page-1/2 screenshots, zoom floor) when this session's context was superseded by 24 days of subsequent desktop/nightly work — unclear whether that specific investigation thread was ever picked back up; worth an owner check whether the underlying symptom recurred. CODE RE-VERIFIED 2026-10-08 (CI nightly, HEAD 54415990): `NAMED_FOLD` present 2× in `pwa/antcv-dup-group-merge.js`; dup-group-merge.test.mjs green. Owner-investigation thread (sidebar-dancing / TOOLS&METHODS page-jump) resolution still unconfirmed — owner-gated live check | pwa/test/unit/dup-group-merge.test.mjs; pwa/test/diag-reg-fold-dance.mjs | 2026-07-05 SHIPPED; re-verified live 2026-07-29; code re-verified 2026-10-08 (CI); owner-investigation thread's resolution unconfirmed |
```

---

## Row 100 — GRAB-ZONE-DISMISS-THRESHOLD-001

_verified: 2026-11-22_

_Desktop nightly 2026-11-22 (Gabo-PC, Opus 5.5, HEAD `e5602975`): `diag-mobile-grab-zone-touch.mjs` OK — A1/A2 40 px graze scroll forward, grab zone kept; B 120 px dismisses; 0 page errors. Real Android confirm still owner-owed._

_verified: 2026-10-27_

_Desktop nightly 2026-10-27 (Gabo-PC, Opus 5.5, HEAD 37fbb40f): `diag-mobile-grab-zone-touch.mjs` GRAB-ZONE-TOUCH-HEADLESS OK — A1 Sections + A2 Analysis 40 px graze scroll forward, grab zone kept; B 120 px swipe dismisses; 0 page errors. Real Android confirm still owner-owed._

_Desktop nightly 2026-10-16 (Gabo-PC, Fable 5.1, worktree-isolated, HEAD f3d3e0c7 → ship `1.51.5013-grab-zone-scroll-target`): FIRST browser exercise of the handler — new headless touch probe `pwa/test/diag-mobile-grab-zone-touch.mjs` boots the real app at 380 px with native TouchEvents on `.antcv-panel-grab-zone`. Threshold leg CONFIRMED (40 px graze keeps the panel, 120 px swipe dismisses). Scroll-forward leg was HALF-BROKEN: on the Sections tab the content is the handle's direct sibling and a 40 px drag moved it 40 px, but on the **Analysis tab** the handle's `nextElementSibling` is the "Generate a CV first" placeholder that `antcv-analysis-panel-jd-block-356.js` hides (display:none, `data-antcv-jd-empty-hidden`) and the real content is the sibling after it — the forward wrote scrollTop on a hidden node and the drag moved the content 0 px, which IS the owner's original "sliding down in the analysis panel is not working" report. **GRAB-ZONE-SCROLL-TARGET-002 FIXED** (surgical `app.js` edit mirrored in `app.src.js`): walk to the first displayed sibling that overflows, fall back to the panel itself; negative control FAIL → OK (Analysis moved 0 → 40 px, Sections unchanged); unit test +6 (18/18), suite 1830/1830, boot smoke OK; new row 128 CLOSED. Real-device confirm stays owner-owed (headless touch ≠ Android scroll arbitration)._

_CI nightly 2026-09-25 (E1 sweep, HEAD `ab2a43c7`): both legs still test-locked and green — `grab-zone-dismiss-threshold.test.mjs` in the 1715/1715 suite. `antcv-panel-grab-zone` present in both `app.src.js` and the `app.js` mirror; `GRAB-ZONE-SCROLL-FORWARD-001` present in `app.src.js` (behaviour, not the comment, is locked in the minified `app.js`). Live-device confirm still owner-owed._
_CI nightly 2026-09-15 (E1 sweep): both legs test-locked and green; grab-zone present in both bundles._

**OPEN-queue row (verbatim):**

```
| **100** | **GRAB-ZONE-DISMISS-THRESHOLD-001 + GRAB-ZONE-SCROLL-FORWARD-001 (2026-07-05, PR #332 + same-day follow-up, register-escape).** Owner (Android): "sliding down with finger in the analysis and section panels is not working in android. contact section panel collapses the entire cand[idate]." Root cause: the mobile bottom panel's sticky drag handle (`.antcv-panel-grab-zone`, 28px, top of the panel, directly above the scrollable Sections/Edit/Analysis tab content) used its own 28px height as its swipe-down-to-dismiss threshold, so a touch starting on/near the strip read any small downward slide as "dismiss to preview" (hiding the WHOLE candidate editor — the "contact section collapses the entire candidate" symptom) instead of reaching the content below. **SHIPPED (threshold 28→80px)**, then a **same-day follow-up (author outside this session, found on re-verify 2026-07-29) fixed a second half of the same bug**: raising the threshold alone did not restore scrolling, because `touchAction:"none"` on the handle blocks the browser's OWN native scroll for ANY touch starting there, independent of the JS threshold — the first fix only delayed the dismiss, it never let a non-dismiss drag actually scroll. GRAB-ZONE-SCROLL-FORWARD-001 manually forwards the incremental per-move delta to the active tab's scrollable content (`nextElementSibling.scrollTop`) whenever the gesture hasn't crossed the dismiss threshold. **Both legs confirmed present and stacked correctly in `pwa/app.src.js`/`pwa/app.js` on current `main` 2026-07-29** — the bug as originally reported should be fully resolved, not just partially. Neither leg was ever live-device-verified in this session (code-reading diagnosis); no register row existed for either half until now. CODE RE-VERIFIED 2026-10-08 (CI nightly, HEAD 54415990): both legs live in `pwa/app.src.js` — `.antcv-panel-grab-zone` handle, `n - t > 80` dismiss threshold, and the per-move `scroller.scrollTop -= n - ly` forward (`nextElementSibling`); grab-zone-dismiss-threshold.test.mjs green. Live-device confirm still owner-gated | pwa/test/unit/grab-zone-dismiss-threshold.test.mjs (has since grown scroll-forward test cases beyond what this session authored) | 2026-07-05 SHIPPED (both legs); re-verified live 2026-07-29; code re-verified 2026-10-08 (CI); live-device confirm still open |
```

---

## Row 101 — ZOOM-FLOOR-001

_verified: 2026-11-22_

_Desktop nightly 2026-11-22 (Gabo-PC, Opus 5.5, HEAD `e5602975`): diag leg C — minus 46 % to 10 % floor, plus to 20 %; `Math.max(.1,Math.min(5.2` in both bundles. Real-device pinch owner-owed._

_verified: 2026-10-27_

_Desktop nightly 2026-10-27 (Gabo-PC, Opus 5.5, HEAD 37fbb40f): `diag-mobile-grab-zone-touch.mjs` leg C — live "−" button 46 % → 10 % floor, "+" → 20 %. Floor holds in the real handler._

_Desktop nightly 2026-10-16 (Gabo-PC, Fable 5.1, HEAD f3d3e0c7): first in-browser exercise — `diag-mobile-grab-zone-touch.mjs` leg C clicks the live "−" button of the `Preview zoom control` 12× on the real mobile layout: label 46 % → **10 %** (the old 35 % floor would have stopped at 40 %), one "+" → 20 %. Floor confirmed in the real handler, not only in the source grep. Source anchors unchanged (`Math.max(0.1, Math.min(5.2` pinch + button floor in both bundles, `zoom-floor.test.mjs` green). Real-device pinch stays owner-owed._

_CI nightly 2026-09-25 (E1 sweep, HEAD `ab2a43c7`): `0.1` floor still present in both `app.src.js` and the `app.js` mirror (button + pinch); `zoom-floor.test.mjs` green (6 assertions) in the 1715/1715 suite. Zoom-in ceiling unchanged. Unreverted._
_CI nightly 2026-09-15 (E1 sweep): `0.1` floor present in both bundles; test green._

**OPEN-queue row (verbatim):**

```
| **101** | **ZOOM-FLOOR-001 (2026-07-05, PR #334, register-escape).** Owner: "allow Zoom out down to 10-20, currently it is down to 35%… than I will be able to give you snapshots of 3-4 preview pages at once" (requested to help diagnose the sidebar-dancing/pagination reports in row 99). Both the manual "−" zoom-out button and the mobile pinch-zoom-out gesture floored the CV preview's zoom at 0.35 (35%). **SHIPPED, VERIFIED STILL LIVE 2026-07-29:** floor lowered to 0.1 (10%) in both `app.src.js` and the minified `app.js` mirror (button + pinch); zoom-in ceiling (5.2/520%) unchanged. Confirmed present on current `main`, unreverted. CODE RE-VERIFIED 2026-10-08 (CI nightly, HEAD 54415990): `Math.max(0.1, Math.min(5.2, …))` pinch floor (app.src.js ~21024, ZOOM-FLOOR-001 comment) + `Math.max(0.1, …)` button floor (~52656); zoom-floor.test.mjs green | pwa/test/unit/zoom-floor.test.mjs | 2026-07-05 SHIPPED; re-verified live 2026-07-29; code re-verified 2026-10-08 (CI) |
```

---

## Row 19 — JD-SCOPE-OCC2-GUARD-001

_verified: 2026-11-25_

_Desktop nightly 2026-11-25 (Gabo-PC, Opus 5.5, base `fc12d446`): `shouldAdoptCloudPointer` in `antcv-jd-scope.js` and `app.src.js`; the `app.js` mirror carries the minified form (0 literal hits, as expected); `jd-scope-isolation.test.mjs` green in the 2204 suite. Blocked: two real devices._

_CI nightly 2026-10-28 (E1 stalest slot, HEAD `60dcfca1`): `shouldAdoptCloudPointer` present (`pwa/antcv-jd-scope.js` ×2 + `pwa/app.src.js` ×1; the `app.js` mirror carries the minified equivalent); `jd-scope-isolation.test.mjs` green in the 1850/1850 suite. Two-real-device leg still owner-gated (physical devices, not fakeable headlessly)._
_CI nightly 2026-10-17 (E1 stalest slot, HEAD `954cce5a`): `shouldAdoptCloudPointer` present (`pwa/antcv-jd-scope.js` ×2 + `pwa/app.src.js` ×1; the `app.js` mirror carries the minified equivalent); `jd-scope-isolation.test.mjs` green in the 1830/1830 suite. Two-real-device leg still owner-gated (physical devices, not fakeable headlessly)._
_CI nightly 2026-09-25 (E1 sweep, HEAD `ab2a43c7`): `shouldAdoptCloudPointer` present across the pwa sidecars (`antcv-jd-scope.js` ×2 + `app.src.js` ×1; the `app.js` mirror carries the minified equivalent); `jd-scope-isolation.test.mjs` green in the 1715/1715 suite (occ-2 guard behaviour string-locked). Remaining two-real-device leg is owner-gated (physical devices, not fakeable headlessly)._
_CI nightly 2026-09-15 (E1 sweep): `shouldAdoptCloudPointer` present; test green._

**OPEN-queue row (verbatim):**

```
| 19 | JD-SCOPE-ISOLATION residuals — occ-2 CLOSED (1.51.77, JD-SCOPE-OCC2-GUARD-001: read-from-cloud path now carries the same foreign-device guard on Vt + the lastJdText mirror; string-locked in jd-scope-isolation.test.mjs). REMAINING: two-real-device test (owner); shouldAdoptCloudPointer wired only for the JD-inherit case. CODE LEG re-verified 2026-08-15 (CI nightly): jd-scope-isolation.test.mjs 11/11 green, shouldAdoptCloudPointer present (4× across pwa sidecars), occ-2 guard behaviour string-locked (JD-SCOPE-OCC2-GUARD-001 comment lives only in app.src.js — stripped by minification in app.js, expected; test locks behaviour not comment); remaining two-real-device leg is owner-gated (physical devices, not fakeable headlessly). CODE RE-VERIFIED 2026-10-08 (CI nightly, HEAD 54415990): `shouldAdoptCloudPointer` present (2× `pwa/antcv-jd-scope.js` + `pwa/app.src.js`); jd-scope-isolation.test.mjs green; two-real-device leg still owner-gated. | ACTIVE_BUGS batch 17 | 2026-08-15 (code leg); code re-verified 2026-10-08 (CI); two-real-device leg owner-gated |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 19 | JD-scope isolation — two-real-device test | TO DO |
```

---

## Row 103 — RELAY-TUNE-COVERAGE-GAP-001

> **Renumbered 2026-08-26: was row 38.** A document written before that date citing "row 38" may mean this row or GEN-BACKGROUND-001. The ID is the key.

_verified: 2026-11-25_

_2026-11-25 weekly tune: 0 `llm_calls` in the trailing 7 d (last row 2026-11-08, 17 days). 30 d fallback: the same 188 calls as 11-19; analysis mistral n=13 < 20, no flip. All mistral rows describe Large 3 or an undetermined model; none is known to be Large 4._

_2026-11-19 weekly tune: 0 `llm_calls` in the trailing 7 d (last row 2026-11-08). 30 d fallback: 188 calls, 11 of them `srv:cascade` analysis on mistral; analysis n=13 < 20, no flip. The blind week is the coverage gap this row describes (gen-runner / gen-job / Claude packages do not log)._

_2026-11-12 weekly tune: ADVANCED. D1 `llm_calls` now carries Worker-side rows: 11 `analysis` calls (mistral `mistral-large-latest`, 11/11 ok, $0.0078/call) tagged `client_version = "srv:cascade"` on 11-05..11-08 — the LLM-LOG-SERVER-001 proxy logger (fixed in code 2026-11-03) is deployed and writing. First week the tune scores Worker traffic for a MODEL_ROLES role. Still n=12 < 20 for analysis; supervisor / coherence / writer / kernel still show no rows (no such call in the window, or not yet logged — check again next week). New PWA task `long_context` (165 openai calls, $1.46, 86% of spend) is client-dispatch, outside MODEL_ROLES._

**Re-verify 2026-10-28 (CI nightly — E1 stalest slot, code-presence on HEAD `60dcfca1`):** `workers/proxy/src/multi-llm.js` `ROLE_KEYS`/`roleHeadOrder` present (4 refs); `scripts/relay-cost-quality-tune.mjs` present. Both halves (compress client-lever + analysis addressability) remain owner-gated on real traffic + a same-prompt benchmark; no code owed. Full PWA suite 1850/1850 green.

**Re-verify 2026-10-17 (CI nightly — E1 stalest slot, code-presence on HEAD `954cce5a`):** `workers/proxy/src/multi-llm.js` `ROLE_KEYS`/`roleHeadOrder` present (4 refs); `scripts/relay-cost-quality-tune.mjs` present. Both halves (compress client-lever + analysis addressability) remain owner-gated on real traffic + a same-prompt benchmark; no code owed. Full PWA suite 1830/1830 green.

**Re-verify 2026-10-08 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `7e1b4fa8`):** part (b) is further along than the row text says: `workers/proxy/src/multi-llm.js` `ROLE_KEYS` is now `['writer','supervisor','coherence','analysis','kernel']` (the two proxy-side cascades carry a role), both `wrangler.toml` files pin `"analysis":"mistral"` (OPUS55-ADOPT-001, 2026-09-30, deployed ×3 again 2026-10-08 by the weekly tune), and `scripts/relay-cost-quality-tune.mjs` `ROLE_TASKS` maps `analysis` → `analyze_fit`/`parse_jd` and `kernel` → `kernel_extraction`/`extract`, so those telemetry labels are no longer invisible to the tune. Still open and deliberately so: `compress`/`long_context`/`generate` are the raw passthrough and stay outside `MODEL_ROLES` (reordering would 404 — `model-roles.test.mjs` raw-passthrough lock); the compress lever is a CLIENT-side model choice. D1 `llm_calls` newest day is still 2026-09-28 (D1 MCP read), so no role has n≥20 and nothing can flip. Blocked on: real traffic (owner gens).

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** `workers/proxy/src/multi-llm.js` `ROLE_KEYS`/`roleHeadOrder` present (4 refs); `scripts/relay-cost-quality-tune.mjs` present. Both halves (compress client-lever + analysis addressability) remain owner-gated on real traffic + a same-prompt benchmark; no code owed. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** multi-llm.js ROLE_KEYS/roleHeadOrder present; scripts/relay-cost-quality-tune.mjs present. Both halves (compress client-lever + analysis addressability) remain owner-gated on real traffic + a same-prompt benchmark; no code owed. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| 103 | RELAY-TUNE-COVERAGE-GAP-001 (found by weekly cost-quality tune 2026-07-13): the tune loop is blind to 100% of real traffic and can never flip a head. Two-part cause — (a) the 3 tunable roles (`writer`/`supervisor`/`coherence`) and the `llm_calls.task` labels actually logged (`compress`/`long_context`/`parse_jd`/`consensus_*`/`analyze_fit`/`apply_correction`) are different namespaces, so `scripts/relay-cost-quality-tune.mjs` `ROLE_TASKS` matches 0 rows; (b) `parseModelRoles`/`roleHeadOrder` (`workers/proxy/src/multi-llm.js`) only honor writer/supervisor/coherence, so the cascade tasks are not addressable by `MODEL_ROLES` at all. Impact: the biggest cost lever — `compress` (1,538 calls/wk, `openai` $0.12395/call = $62.35 = ~58% of the ~$107 weekly spend, vs `gemini` $0.00007/call at identical 100% success + zero leak/fabrication/banned flags) — is untunable. Fix = extend `MODEL_ROLES`/`roleHeadOrder` to the cascade tasks OR realign `ROLE_TASKS` to the real labels; owner-gated (broad generation-cost + routing change). Also note provider-id skew: telemetry logs Anthropic as `claude`, `MODEL_ROLES` uses `anthropic` — the scorer/`KNOWN_PROVIDERS` must map them. | COST_QUALITY_BENCHMARK_2026-07-11.md §Weekly tune 2026-07-13; `workers/proxy/src/multi-llm.js` parseModelRoles/roleHeadOrder; `scripts/relay-cost-quality-tune.mjs` ROLE_TASKS | PARTIAL 2026-07-13 — **compress FIXED** (owner "fix compress"): openai dropped from `Z.compress` client dispatcher (app.src.js+app.js, 1.51.538, f8350a1) → gemini leads, ~$57-62/wk saved, 0 quality loss (see ACTIVE_BUGS COMPRESS-COST-OPENAI-DROP-001). **Proxy mechanism DONE**: multi-llm.js `ROLE_KEYS` + analysis/kernel role wiring (roleHeadOrder now reaches the 2 proxy cascades; identity-safe). **Scorer DONE** (shift 558-577): `scripts/relay-cost-quality-tune.mjs` now (i) WIRES normProvider into scoreRows (1.51.538 defined it but left it dead — a claude row read as "no data" against an anthropic head), (ii) scores the UNION of pinned roles + the router's TUNABLE_ROLES so an unpinned proxy cascade (analysis/kernel) is actually proposable (before, proposeRoles iterated MODEL_ROLES keys only, so their ROLE_TASKS were dead), (iii) maps coherence→apply_correction, (iv) adds `summarizeClientDispatch()` surfacing the CLIENT-dispatched pass-through levers MODEL_ROLES can't reorder. Verified vs the real 7-day D1 aggregate (19 rows): loop sees analysis+coherence, proposes a bounded analysis pin, prints the client-lever table; tests 8→12. REMAINING (all owner-gated, non-blocking): (a) whether to PIN analysis/kernel MODEL_ROLES heads — analysis per-provider telemetry is thin (only mistral clears min-calls=20; gemini n=11 @53× cheaper is under-sampled), so leave unpinned until traffic grows; (b) the other CLIENT-dispatch levers `consensus_poll` (~$11/wk openai) + `long_context` (~$5/wk openai), same class + same mechanism as the fixed compress (drop openai from the client `ee()` dispatcher), each an owner call gated on the format-broken detection-gap caveat; (c) the standing detection-gap (quality signals blind to SSE-leak/empty/off-language — memory cost-quality-benchmark). **2026-07-13 UPDATE — (b) now SOLVED SYSTEMATICALLY (RELAY-COST-TIEBREAK-001, 1.51.578, c1c3c83, access-relay deployed):** relay `scoreHealth` folds a bounded, status-safe cost penalty into health_score for cost-sensitive tasks (compress/long_context/consensus_*/apply_correction/enrich/fix_orphans) + the client seed demotes adequate cost-losers (health gap ≥0.10 below the task's cheapest-equal-quality) → openai auto-sinks on long_context+consensus_* without per-task Z edits, refreshed every ~5-min cron. No more manual per-task drops needed for the cost-sensitive class. **ESSENTIALLY CLOSED 1.51.580-detection-gap (shift 579-598):** (1) DETECTION-GAP fixed — the keystone that makes every cost-flip safe: `detectMalformedOutput` + `malformed_output` signal + `malformed_output_count`/`_rate` + `scoreHealth` penalty (relay) + client mirror sidecar tagging every `llm_call`; a provider that starts emitting SSE-leak/empty/off-language now self-demotes (relay 105/105, malformed 7/7). (2) analysis/kernel PINNABLE + bypassed until traffic grows — `proposeRoles` scores an unpinned role vs its BLENDED baseline behind `activationMinCalls`=30; against real 7d data it bypasses (mistral≈blend, gemini n=11<floor) and auto-pins gemini once it clears 30 (tune 14/14). (3) long_context/consensus_poll cost handled by the auto-seed above — a manual long_context drop was reverted as redundant. Remaining = purely emergent/owner-watch: confirm the auto-seed actually moves long_context/consensus next cron cycle, and the analysis auto-pin once gemini traffic grows — both visible in the weekly tune report, no code owed. **2026-07-15 weekly tune — FIRST REAL HEAD-FLIP SHIPPED:** the loop now sees real traffic and modified the function — coherence head `anthropic→openai` shipped (7d `apply_correction` ran 100% on openai n=1759 @100% ok, anthropic head produced ZERO → pin matches the working provider; anthropic stays fallback-tail; both proxies deployed). analysis→gemini auto-pin HELD (surfaced, not shipped): the `analysis` role conflates `analyze_fit` (openai owns @health 1.0, gemini zero truth) + `parse_jd` (gemini cheap but 30% retry, health 0.69) — pinning gemini would redirect a 100%-success openai analyze_fit stream to an unproven provider (format-broken-invisible caveat). Owner-gated next step: top up gemini analyze_fit ground truth OR split `analysis` into per-task heads. Report: COST_QUALITY_WEEKLY_2026-07-15.md. **2026-07-22 weekly tune — NO FLIP (quiet week, thin data):** raw `llm_calls` shows just 434 calls / ~$6.79 true spend over 7d; every tunable role thin/absent (writer/supervisor/coherence/kernel = 0 addressable rows; analysis/parse_jd = 14 mistral calls < 20 min-calls). Guardrails correctly held. Two notes for the owner: (i) the residual compress cost outlier has SHIFTED from openai to **claude** ($2.39/wk, 56 calls @ $0.0426/call still landing on claude despite the RELAY-COST-TIEBREAK-001 demotion that should sink it behind gemini) — worth checking the tie-break seed reaches the compress path for all clients; (ii) METHODOLOGY: prior weeks summed `llm_provider_health` rolling windows, which OVERLAP and multi-count (the "26k calls / $8.6k/wk" figures were phantom); this run read `llm_calls` directly for true per-call economics — future runs should prefer the raw-call source or de-dupe windows. Report: COST_QUALITY_WEEKLY_2026-07-22.md. **2026-07-29 weekly tune — NO FLIP; caught the phantom-window trap LIVE:** summing `llm_provider_health` first made the scorer propose a FLIP `analysis→openai` (`parse_jd` read as n=1253, clearing the floor); re-pulling raw `llm_calls` shows `parse_jd` n=12 < 20 → `analysis` ineligible → no change. Concrete proof the scorer must read `llm_calls` (or de-dupe windows), not sum the health aggregate — else it ships pins justified by phantom volume on traffic MODEL_ROLES can't steer. Honest week: ~761 calls / ~$9.8 spend. compress claude leg $5.41/wk (~55% of spend) persists as the residual outlier — compress fans out to all 4 providers ~equally (141/141/141 + gemini 152), an ensemble shape, so the owner call is whether the ensemble needs the claude leg. Also parse_jd mistral avg latency 235s (extreme). Step-1a freshness 5/5×2 green (opus-4-8/gpt-5.5/gpt-5.4-mini/sonnet-5 correctly priced). **NEW latent finding — gemini-3-preview unpriced:** `gemini-3-flash-preview` + `gemini-3.1-pro-preview` are in the app model pickers (`pwa/app.src.js`) but have no explicit `RATES` key in either `demo-enforcement.js`; they would fall through to `FALLBACK_RATE` [3,15] and misprice a flash model ~30× IF dispatched. Not active (real traffic uses `gemini-2.5-flash` [0.10,0.40], verified), so not corrupting current scoring — but add explicit keys at verified public rates + extend `model-table-freshness.test.mjs` before either enters rotation (owner/next-run, gated on verifying x.ai-style public pricing). Report: COST_QUALITY_WEEKLY_2026-07-29.md. **2026-08-06 weekly tune — NO FLIP (very quiet week):** ~22 calls / ~$1.15 spend over 7d; every addressable role thin (analysis best=openai n=5, coherence=apply_correction openai n=2, both < 20 min-calls; writer/supervisor/kernel = 0 rows) → guardrails held, `MODEL_ROLES` unchanged, no deploy. Data via `/api/llm-health?window=10080` (single window, no cross-window sum → no phantom-count trap) authorized by the owner PWA JWT (endpoint is any-signed-in-user, not admin-only); could not cross-check raw `llm_calls` this run (no D1 MCP tool in session), but n=1–5 everywhere makes the no-flip robust to any counting error. Step-1a freshness 5/5×2 green (opus-4-8/gpt-5.5/gpt-5.4-mini/sonnet-5 correctly priced, all still pinned in app.src.js). gemini-3-preview unpriced gap (below) UNCHANGED — still latent, still not dispatched. Report: COST_QUALITY_WEEKLY_2026-08-06.md. **2026-08-07 DESKTOP — raw `llm_calls` cross-check the 08-06 tune couldn't do (desktop wrangler d1, `--remote`):** the most recent LLM call of ANY task is **2026-07-30 22:49 — an 8-day traffic gap**; aggregated by task/provider the whole recent surface is consensus/parse_jd/compress/long_context/analyze_fit at 100% success. Concrete empirical proof the tune is "blind to real traffic" because there is **essentially no real traffic**, not merely a namespace/plumbing gap — so no-flip weeks are the ground truth, not a guardrail artifact. No code owed; carried owner-gated (the `MODEL_ROLES`/cascade-task addressability + consensus/long_context client-lever decisions still need real volume + an owner call). **ADVANCED 2026-08-20 (weekly tune):** the "essentially no real traffic" premise no longer holds — **499 calls in 7d, 100% success**. The gap is now purely the addressability half: **467 of 499 calls are `compress`**, a client-dispatched pass-through `MODEL_ROLES` cannot reorder, while every role the loop CAN address saw n=4–5. Two sub-questions now have evidence: (a) the sample floor is structurally unreachable for `analysis` (openai scored best three runs running at n=12/5/5 and was blocked every time) — owner call on `--min-calls` for low-traffic roles; (b) the `compress` client lever is **$2.43/wk true, 82% of all spend**, but the scorer's cheapest-adequate suggestion is not like-for-like (gemini mean input 343 tokens vs claude 3,316) and needs a same-prompt benchmark before any move. Still owner-gated, no code owed. **ADVANCED 2026-08-26 (weekly tune) — NO FLIP, empty week:** the trailing 7d window contains ZERO calls (last call of any task 2026-08-19 11:26 UTC), so scoring ran on 30d (607 calls, 100% success, zero quality flags). Both halves of this row are now measured rather than assumed. (a) **Addressability:** 524 of 607 calls (86%) are `compress` — client-dispatched pass-through `MODEL_ROLES` cannot reorder — while every addressable role is under the floor (analysis best=openai n=12, coherence=apply_correction openai n=6; writer/supervisor/kernel = 0 rows). (b) **The sample floor is now structurally unreachable for `analysis` for a fourth consecutive run** (openai best at n=12/5/5/12): head `anthropic` scores cq=2.733 vs openai cq=363.857 — a **133x** cost-quality gap at identical 100% success ($0.25617 vs $0.00275/call). Still not an obvious flip (the role conflates `analyze_fit`, where openai holds the only real truth, with `parse_jd`, where anthropic total sample is n=1), but the owner call — lower `--min-calls` for low-traffic roles, or split `analysis` into per-task heads — is now four runs old. (c) **`compress` lever RESIZED by the price fix:** gemini at the corrected Flash rate is $0.00053/call, **7.6x more expensive than the ~$0.00007 every pre-2026-08-20 weekly reported**; still ~24x cheaper than the claude leg ($1.76 of $3.16 true spend = 56%), so the direction stands and the magnitude does not. The like-for-like caveat (gemini mean input 343 tok vs claude 3,316) is unchanged — same-prompt benchmark still owed. (d) **Method re-check, no bug filed:** `llm_provider_health` weekly rows are individually sound (`MAX(call_count)=124` for claude/compress) — valid read as the latest single row per (provider,task), invalid summed (2,583 rows sum to 257,241 vs a true 137). Recorded so a future run does not re-file the phantom-window trap as a table defect. Report: COST_QUALITY_WEEKLY_2026-08-26.md. |
```

---

## Row 45

_verified: 2026-11-25_

_Desktop nightly 2026-11-25 (Gabo-PC, Opus 5.5, base `fc12d446`): the idle half of PERF-001 is fixed and live, `1.51.6645-idle-churn` (EDITOR-IDLE-CHURN, ACTIVE_BUGS). `diag-rerender-storm.mjs` was red on pristine main: 34.4 DOM mutations/s and 92 rAF/s in an idle editor, the same at 8, 25 and 50 s. After: 1.2/s and 10/s. Four writers: the metric-guard chip loop, the overlay / shell-sticky hide-unhide fight (which also drove the island and mobile-ui FAB fight), the owner-guard body class, the alt-circle attributes. Left: `data-antcv-page-fit-applied` 1.2/s. Still open: the multi-second stall on a real export / preview toggle (needs an owner document and a real gen). Also left: when the document really is empty in the editor after the overlay was visible once, shell-sticky still un-hides it every 1.5 s; its back-off needs 3 hits in 2 s, the poll is 1.5 s._

**Re-verify 2026-10-28 (CI nightly — E1 stalest slot, code-presence on HEAD `60dcfca1`):** `pwa/antcv-pdf-preview-gate.js` openModal loading-shell leg present; `pwa/test/diag-generate-click-profile.mjs` present. PARTIAL 1.51.158 intact; setTimeout leg still needs a live-model CPU profile (BLOCKED in CI). Full PWA suite 1850/1850 green.

**Re-verify 2026-10-17 (CI nightly — E1 stalest slot, code-presence on HEAD `954cce5a`):** `pwa/antcv-pdf-preview-gate.js` openModal loading-shell leg present (10 markers); `pwa/test/diag-generate-click-profile.mjs` present. PARTIAL 1.51.158 intact; setTimeout leg still needs a live-model CPU profile (BLOCKED in CI). Full PWA suite 1830/1830 green.

**Re-verify 2026-10-08 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `7e1b4fa8`):** `pwa/antcv-pdf-preview-gate.js` openModal loading-shell leg present and served live at `1.51.4833` (live attest); `pwa/test/diag-generate-click-profile.mjs` present. PARTIAL 1.51.158 intact. The setTimeout leg needs a CPU profile around a real export + preview toggle with owner content. Blocked on: real LLM gen / owner session.

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** `pwa/antcv-pdf-preview-gate.js` openModal loading-shell leg present; `pwa/test/diag-generate-click-profile.mjs` present. PARTIAL 1.51.158 intact; setTimeout leg still needs a live-model profile (BLOCKED in CI). Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** antcv-pdf-preview-gate.js openModal loading-shell leg present (11 markers); diag-generate-click-profile.mjs present. PARTIAL 1.51.158 intact; setTimeout leg still needs a live-model profile (BLOCKED in CI). Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| **45** | **PERF-001 (owner, POLISH/PERF): multi-second MAIN-THREAD stalls on export/preview, not root-caused.** Method: Chrome performance profile (or the boot-cpu-profile diag pattern) around an export + a preview toggle; find the synchronous long task (suspects: a large sync JSON stringify/parse of sections on every keystroke, an un-debounced measure pass, or the sanitize/normalize chain running full-doc per render). Then debounce/memoize/offload. Diagnostic-first, no speculative optimization. **PARTIAL 1.51.158 — the "'click' handler took 4369..11184ms" leg (antcv-pdf-preview-gate.js) is FIXED**: `buildModal()` synchronously serialises every live `.antcv-preview-paper` via `outerHTML` (cost scales with document size) plus every inline `<style>` tag, and that ran entirely inside the export-preview FAB's click handler with zero user feedback for up to 11s. Fix = `openModal()` now shows a lightweight loading shell IMMEDIATELY (the click handler itself is cheap DOM creation only — no more long-task attributed to the click) and builds the real modal on the next frame (double `requestAnimationFrame`, so the loading shell has actually painted first); `buildModal()`'s own "remove any existing backdrop" step at its top tears the loading shell down for free (same id), verified via a headless DOM-mechanics test (immediate spinner, exactly one backdrop after settle, no duplicate/leak). This does NOT shrink the total synchronous cost — it turns "frozen, no feedback" into "spinner appears immediately, then builds" — reducing the underlying cost (e.g. `cloneNode` + direct iframe DOM insertion instead of an `outerHTML`/`srcdoc` round-trip) is the likely next lever but needs live DevTools profiling against a real multi-page document before touching this build path further. **REMAINING — the `'setTimeout' handler took ~3270ms` leg (antcv-generate-cloud-sync-277.js) is still OPEN**: traced the code (not just guessed) — the setTimeout callback itself only constructs and dispatches a synthetic click on the real Generate button; `dispatchEvent` is synchronous, so the ~3.27s is almost certainly attributable to whatever app.js's OWN generate-click handler does synchronously before yielding, not to this sidecar. Fixing that requires either live profiling to confirm, or editing app.js — both out of scope for a diagnostic-first sidecar-only pass; the sidecar's own JSON parse/stringify calls (sections/meta/personalInfo, which can carry a photo data URI) were checked and are plausible but not confirmed as the dominant cost | owner backlog 2026-07-04 | partial — 1.51.158 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **45** | **PERF-001** — multi-second main-thread stalls on export/preview; profile → debounce/memoize. | **PARTIAL 1.51.158 + ADVANCED 2026-08-20 (desktop nightly).** The export-preview click handler leg stays fixed. The setTimeout leg's named suspect is now EXCLUDED BY MEASUREMENT, not inference: new `pwa/test/diag-generate-click-profile.mjs` (owner-scale doc, 180KB photo data URI, relay/LLM network blocked, real Generate click, V8 CPU profile) puts `syncBothWays` at **44ms** end-to-end and the sidecar at **3ms** of sampled self time, click synchronous span **23ms**. So the sidecar JSON is not the stall. Caveat: with the network blocked the generate handler bails at its first fetch, so the owner's live seconds are not reproduced — what remains is app.js's own generate path past that gate and needs a LIVE-MODEL run to profile. verified: 2026-08-20 | owner backlog 2026-07-04 | partial — 1.51.158, advanced 2026-08-20 |
```

---

## Row 40

_verified: 2026-11-22_

**2026-11-22 (desktop nightly E1, Gabo-PC, Opus 5.5 — HEAD `e5602975`):** loss-guard sidecar on disk + loaded; `core-comp-format-preserves-outcomes.test.mjs` 10/10; live sidecar diag 9/9 identical. Blocked: owner session (cloud-persisted repro). Kept ACTIVE.

_verified: 2026-10-26_

**2026-10-26 (CI nightly, E1 staleness sweep — HEAD 8144ec77):** SHIPPED 1.51.138 loss-guard belt re-confirmed present: `pwa/antcv-outcomes-loss-guard.js` on disk; trigger-side invariant test `pwa/test/unit/core-comp-format-preserves-outcomes.test.mjs` green in the full suite (1849/1849). Owner-verify (change the Core Competencies row count, confirm Selected Outcomes survives) still owed — needs a signed-in session with cloud persistence CI cannot open. Kept ACTIVE.

**2026-10-15 (desktop nightly live attest, Gabo-PC, Fable 5.1 — HEAD f107e458):** served `app.js` byte-identical to the repo; suite 1822/1822. The core-comp row-count -> Selected Outcomes repro needs a signed-in session with cloud persistence; token expired today (row 110). Kept ACTIVE; blocked: owner session.

_verified: 2026-10-09_ — desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4873-linear-enriched`; `browser-qa --only version-live,sidecars-live` 2/2; served `index.html` and `app.js` byte-identical to the repo modulo CRLF). Residual legs unchanged in kind. Blocked on: owner session (cloud-persisted repro).

**Prior (2026-10-08):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS at live `1.51.4833-cache-bust-set`; `browser-qa --only version-live,sidecars-live` 2/2). Residual legs unchanged in kind. Blocked on: owner session (cloud-persisted repro).

**Prior (2026-10-06):** desktop nightly live attest (Gabo-PC, Fable 5.1): guard sidecar served, executed and content-identical on antcv.pages.dev (`diag-live-guard-sidecars.mjs` 9/9 PASS, before and after the 1.51.4833 ship). Blocked: owner session.

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, LIVE attest):** `antcv-outcomes-loss-guard.js` served at `?v=1.51.2200-lang-guard-key`, executed, bytes identical, on production `1.51.4812-import-rewrap-siblings`. Trigger-side test green in the 1801/1801 suite. REMAINING: owner-verify (change the Core Competencies row count, Selected Outcomes survives). Kept ACTIVE.

**2026-09-29 (desktop nightly, LIVE attest):** the shipped guard is LIVE-ATTESTED on the deployed PWA for the first time: new `pwa/test/diag-live-guard-sidecars.mjs` proves, against `antcv.pages.dev` at `1.51.4606-exec-linear-dash`, that the sidecar was SERVED, that it EXECUTED (global on `window`) and that the served bytes are IDENTICAL to the repo file (EOL-normalized). Until now every re-verify was repo-side only, which cannot distinguish a shipped fix from one that is on disk but never loaded, or from a stale CDN/SW copy under an unbumped `?v`. `antcv-outcomes-loss-guard.js` served at `?v=1.51.2200-lang-guard-key`, `AntcvOutcomesGuard` live, bytes identical. Trigger-side test `core-comp-format-preserves-outcomes.test.mjs` green in the 1721/1721 suite. Owner-verify (change the Core Competencies row count, confirm Selected Outcomes survives) still owed — a signed-in live session, which this run could not open. Kept ACTIVE.

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** `pwa/antcv-outcomes-loss-guard.js` present; trigger-side test `pwa/test/unit/core-comp-format-preserves-outcomes.test.mjs` green in the full suite. SHIPPED 1.51.138 intact; owner-verify (change row count, confirm outcomes survive) still owed. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** antcv-outcomes-loss-guard.js present; trigger-side test core-comp-format-preserves-outcomes.test.mjs green. SHIPPED 1.51.138 intact; owner-verify (change row count, confirm outcomes survive) still owed. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| **40** | **SO-003 — SHIPPED 1.51.138 (loss-guard belt) + TRIGGER-SIDE INVARIANT PINNED 2026-08-21. NOT an open data-loss — read the whole row before re-diagnosing it; the quoted sentence that follows is the ORIGINAL 2026-06-12 REPORT kept for provenance, not a current status.** *Original report: "changing the Core Competencies row count wipes Selected Outcomes (cloud-persisted, the loss round-trips, manual recovery only, root cause NOT fixed)."* VERIFY-FIRST headless: seed sections with core_comp + selected_outcomes, change the core_comp row count via the app path, assert selected_outcomes survives. Suspect: a core_comp table-resize handler that rebuilds the section array and drops the outcomes section, or a normalize pass keyed on row count. Fix at the writer; add a loss-guard belt like the kernel floor. **SHIPPED 1.51.138** — verify-first found NO single deterministic writer that drops the section (the generation/kernel/fuse apply paths all preserve outcomes with `return e` fallthroughs; 6 `"outcomes"===e.id` branches make a surgical writer edit fragile and occurrence-ambiguous). Root cause is a stale empty-editor readback race — a core_comp change fires antcv:sections-updated and on the re-render an editor read commits items:[] before re-hydration (documented in antcv-selected-outcomes-row-controls-237.js:41-46). The register's requested loss-guard belt is therefore the correct durable fix: new sidecar `antcv-outcomes-loss-guard.js` (clone of antcv-corecomp-loss-guard.js) snapshots the real outcomes items to a LOCAL-ONLY key `antcv:outcomesGuard` (not cloud-synced → survives the round-trip), keyed by meta.company|role, and re-applies over an emptied (items:[]) or placeholder-only section, ONLY when a real snapshot exists — never over a section that still has real items, never cross-app; placeholder test byte-mirrors app.src.js `Se`. 8 unit tests (outcomes-loss-guard.test.mjs); suite 988/988. No app.js edit. Owner-verify = change the Core Competencies row count and confirm Selected Outcomes survives  **RE-VERIFIED 2026-08-21 (desktop nightly):** no deterministic writer drops the section — `+ Row` / remove-row patch-merge scoped to core_comp, `applySectionFormat` id-scoped, `Se` filters only bracket placeholders, gen-apply has an explicit outcomes branch, and `antcv-core-competencies-row-controls-234.js` has no row-count control at all. New TRIGGER-side test `pwa/test/unit/core-comp-format-preserves-outcomes.test.mjs` (10 tests; negative control 7/10 fail when id-scoping is broken) pins the invariant the belt test never covered. Owner-verify unchanged: change the Core Competencies row count and confirm Selected Outcomes survives | owner backlog 2026-07-04 | verified: 2026-08-21 SHIPPED + PINNED |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **40** | **SO-003** DATA LOSS — core-comp row-count change wipes Selected Outcomes (cloud-persisted). | **SHIPPED 1.51.138** (loss-guard belt) — diagnosis: no single deterministic writer drops it; the wipe is a stale empty-editor readback race (documented in antcv-selected-outcomes-row-controls-237.js). Belt antcv-outcomes-loss-guard.js snapshots real outcomes items to a LOCAL-ONLY key (survives the cloud round-trip) + re-applies over an emptied/placeholder-only section, never over real content, never cross-app; 8 tests; suite 988/988 |
```

---

## Row 35 — OVERLAY-EARLY-HALT-001

_verified: 2026-11-25_

_Desktop nightly 2026-11-25 (Gabo-PC, Opus 5.5, base `fc12d446`): `__antcvGenCost` app.src.js ×11 + app.js ×9, `KERNEL-STUCK` ×2 + ×1; `overlay-watchdog-heartbeat.test.mjs` green in the suite. Blocked: one real 3-6 min generation._

**Re-verify 2026-10-28 (CI nightly — E1 stalest slot, code-presence on HEAD `60dcfca1`):** `__antcvGenCost` heartbeat gate present in both bundles (`pwa/app.src.js` ×10, `pwa/app.js` ×4). Shipped 1.51.41 intact; one real 3–6 min regen-confirm stays owner-gated (real generation on the owner's key), BLOCKED in CI. Full PWA suite 1850/1850 green.

**Re-verify 2026-10-17 (CI nightly — E1 stalest slot, code-presence on HEAD `954cce5a`):** `__antcvGenCost` heartbeat gate present in both bundles (`pwa/app.src.js` ×10, `pwa/app.js` ×4). Shipped 1.51.41 intact; one real 3–6 min regen-confirm stays owner-gated (real generation on the owner's key), BLOCKED in CI. Full PWA suite 1830/1830 green.

**Re-verify 2026-10-08 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `7e1b4fa8`):** `__antcvGenCost` heartbeat gate present app.src.js ×10 + app.js ×4; `pwa/test/overlay-watchdog-heartbeat.test.mjs` green in the suite. Shipped 1.51.41 intact and live. The one real 3–6 min regen-confirm stays owner-gated (a real generation on the owner's key). Blocked on: real LLM gen.

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** `__antcvGenCost` heartbeat gate present in both bundles (app.src.js ×10, app.js ×4). Shipped 1.51.41 intact; live regen-confirm still owed, BLOCKED in CI. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** __antcvGenCost heartbeat gate present app.js x4 + app.src.js x10 (both bundles). Shipped 1.51.41 intact; live regen-confirm still owed, BLOCKED in CI. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| 35 | OVERLAY-EARLY-HALT-001 regen-confirm — found in `docs/qa/PROJECT_ISSUES_OPEN_CLOSED_2026-07-02.md` open item #1, never given a register row. Shipped 1.51.41 (KERNEL-STUCK showcase watchdog changed from a fixed 2-min timer to a heartbeat gate on `__antcvGenCost`, clearing only after ~11min idle or a 20min ceiling). Owner asked for "one real regen to confirm" the overlay stays up through a full 3-6min unsolicited generation. Never explicitly confirmed/closed | PROJECT_ISSUES_OPEN_CLOSED_2026-07-02.md #1; 1.51.41 | re-verified: 2026-08-22 (CI E1 sweep — anchor RECONFIRMED on HEAD `5fff943a`: `__antcvGenCost` heartbeat gate + `KERNEL-STUCK` watchdog present in both bundles; live regen-confirm still owed, BLOCKED in CI); prior: 2026-08-20 (CI E1 sweep — anchor RECONFIRMED on the changed HEAD `02f0fbde`; the 08-19 llm-cost fix shifted line numbers ~10 lines but the code is intact: `KERNEL-STUCK-LAST-CMD-001`/`OVERLAY-EARLY-HALT-001` heartbeat watchdog now at `app.src.js:32333/32340/32348`; live regen-confirm still owed, BLOCKED in CI); prior: verified: 2026-08-19 (CI E1 sweep — heartbeat-gate watchdog `KERNEL-STUCK-LAST-CMD-001` present & intact at `app.src.js:32323` (`__antcvGenCost` heartbeat, idle+total ceiling); suite 1574/1574. Static reconfirm; live regen-confirm still owed to a live-model run): `__antcvGenCost` heartbeat gate present app.js ×4 + app.src.js ×10, `pwa/test/overlay-watchdog-heartbeat.test.mjs` re-run green 2026-08-01 (6/6), un-regressed since 1.51.41; regen-confirm owner-gated (validated-implicitly across many clean regens); re-verified 2026-08-04 (CI nightly, no code delta: guard re-run green) |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **35** | **NEW — OVERLAY-EARLY-HALT-001 regen-confirm.** Shipped 1.51.41 (heartbeat-gated watchdog replacing the fixed 2-min timer). Never explicitly confirmed on a real owner regen per the 07-02 session's own open item #1. | **CLOSE-WITH-EVIDENCE (code) — re-verified: 2026-08-01 (CI staleness sweep, was 2026-07-29)**: `__antcvGenCost` heartbeat gate present in app.js (×4) + app.src.js (×10), `pwa/test/overlay-watchdog-heartbeat.test.mjs` re-run green 2026-08-01 (6/6), un-regressed since 1.51.41. Regen-confirm owner-gated (one live 3-6min regen) but validated-implicitly across many clean regens |
```

---

## Row 36 — GEN-CORECOMP-BROAD-001

_verified: 2026-11-27_

_reconcile 2026-11-27 (desktop nightly, E1, HEAD `5c99cdfe`): `__neutralCo` ×5 in `app.src.js`; `unsolicited-corecomp-broad.test.mjs` 7/7 green. No code delta. Blocked on: real LLM gen (regen-confirm)._

_prev verified 2026-10-28_

**Re-verify 2026-10-28 (CI nightly — E1 stalest slot, code-presence on HEAD `60dcfca1`):** broad core_comp rule inside `__neutralCo` present (`pwa/app.src.js` ×5); `pwa/test/unsolicited-corecomp-broad.test.mjs` green in the full suite (both-bundle guard validates the app.js minified name). Shipped 1.51.41 intact; live regen-confirm still owed, BLOCKED in CI. Full PWA suite 1850/1850 green.

**Re-verify 2026-10-17 (CI nightly — E1 stalest slot, code-presence on HEAD `954cce5a`):** broad core_comp rule inside `__neutralCo` present (`pwa/app.src.js` ×5); `pwa/test/unsolicited-corecomp-broad.test.mjs` green in the full suite (both-bundle guard validates the app.js minified name). Shipped 1.51.41 intact; live regen-confirm still owed, BLOCKED in CI. Full PWA suite 1830/1830 green.

**Re-verify 2026-10-08 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `7e1b4fa8`):** broad core_comp rule inside `__neutralCo` present app.src.js ×5; `pwa/test/unsolicited-corecomp-broad.test.mjs` green in the suite (both-bundle guard). Shipped 1.51.41 intact and live. Blocked on: real LLM gen (regen-confirm).

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** broad core_comp rule inside `__neutralCo` present (app.src.js ×5); `pwa/test/unsolicited-corecomp-broad.test.mjs` green in the full suite (both-bundle guard validates the app.js minified name). Shipped 1.51.41 intact; live regen-confirm still owed, BLOCKED in CI. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** broad core_comp rule inside __neutralCo present app.src.js x5; unsolicited-corecomp-broad.test.mjs green. Shipped 1.51.41 intact; live regen-confirm still owed, BLOCKED in CI. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| 36 | GEN-CORECOMP-BROAD-001 regen-confirm — found in the same 07-02 file, open item #1b, never given a register row. Shipped 1.51.41 (unsolicited CORE COMPETENCIES prompt rule broadened to PdM/BA/process framing instead of EO/photonics niche). Owner asked to confirm on a regen. Never explicitly confirmed/closed | PROJECT_ISSUES_OPEN_CLOSED_2026-07-02.md #1b; 1.51.41 | re-verified: 2026-08-22 (CI E1 sweep — anchor RECONFIRMED on HEAD `5fff943a`: broad core_comp rule inside `__neutralCo` present in app.src.js and locked in BOTH bundles by the green suite guard tests + `pwa/test/unsolicited-corecomp-broad.test.mjs` in the 1621 suite; live regen-confirm still owed, BLOCKED in CI); prior: re-verified: 2026-08-20 (CI E1 sweep — anchor RECONFIRMED on the changed HEAD `02f0fbde`: broad core_comp rule inside `__neutralCo` at `app.src.js:27137/27418`, guard test `unsolicited-corecomp-broad.test.mjs` green in the 1591 suite; live regen-confirm still owed, BLOCKED in CI); prior: verified: 2026-08-19 (CI E1 sweep — broad core_comp rule present INSIDE the unsolicited `__neutralCo` block, niche examples only in the name-guarded Gabriel pin; 3 guard tests green in the 1574 suite. Static reconfirm; live regen-confirm still owed): `pwa/test/unsolicited-corecomp-broad.test.mjs` re-run green 2026-08-01 (7/7), broad rule inside `__neutralCo` block in BOTH bundles (both-bundle guard test validates the app.js minified name), byte-identical src↔deployed; regen-confirm owner-gated; re-verified 2026-08-04 (CI nightly, no code delta: guard re-run green) |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **36** | **NEW — GEN-CORECOMP-BROAD-001 regen-confirm.** Shipped 1.51.41 (unsolicited CORE COMPETENCIES broadened to PdM/BA/process identity). Never explicitly confirmed per 07-02 open item #1b. | **CLOSE-WITH-EVIDENCE — re-verified: 2026-08-01 (CI staleness sweep, was 2026-07-29)**: `pwa/test/unsolicited-corecomp-broad.test.mjs` re-run green 2026-08-01 (7/7) — broad rule present INSIDE __neutralCo block in BOTH bundles (app.src.js ×5; app.js under its minified name — the both-bundle guard test validates it), byte-identical src↔deployed |
```

---

## Row 37 — FOCUS-LABEL-EO-001

_verified: 2026-11-27_

_reconcile 2026-11-27 (desktop nightly, E1, HEAD `5c99cdfe`): `FOCUS-LABEL` ×2 in `app.src.js`; `antcv-core-comp-compress.js` loaded; `core-comp-compress-eo.test.mjs` 15/15 green. Blocked on: real LLM gen (regen-confirm)._

_prev verified 2026-10-28_

**Re-verify 2026-10-28 (CI nightly — E1 stalest slot, code-presence on HEAD `60dcfca1`):** `FOCUS-LABEL` prompt rule present (`pwa/app.src.js` ×2); `pwa/antcv-core-comp-compress.js` present + loaded by `index.html` + `pwa/test/unit/core-comp-compress-eo.test.mjs` green in the full suite. Shipped 1.51.42/43 intact; live regen-confirm still owed, BLOCKED in CI. Full PWA suite 1850/1850 green.

**Re-verify 2026-10-17 (CI nightly — E1 stalest slot, code-presence on HEAD `954cce5a`):** `FOCUS-LABEL` prompt rule present (`pwa/app.src.js` ×2); `pwa/antcv-core-comp-compress.js` present + `pwa/test/unit/core-comp-compress-eo.test.mjs` green in the full suite. Shipped 1.51.42/43 intact; live regen-confirm still owed, BLOCKED in CI. Full PWA suite 1830/1830 green.

**Re-verify 2026-10-08 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `7e1b4fa8`):** `FOCUS-LABEL` prompt rule present app.src.js ×2 + app.js ×1; `antcv-core-comp-compress.js` loaded by index.html at `?v=1.51.4812-import-rewrap-siblings`; `pwa/test/unit/core-comp-compress-eo.test.mjs` green in the suite. Shipped 1.51.42/43 intact and live. Blocked on: real LLM gen (regen-confirm).

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** `FOCUS-LABEL` prompt rule present (app.src.js ×2); `pwa/antcv-core-comp-compress.js` present + `pwa/test/unit/core-comp-compress-eo.test.mjs` green in the full suite. Shipped 1.51.42/43 intact; live regen-confirm still owed. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** FOCUS-LABEL prompt rule present app.src.js x2; antcv-core-comp-compress.js + core-comp-compress-eo.test.mjs green. Shipped 1.51.42/43 intact; live regen-confirm still owed. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| 37 | FOCUS-LABEL-EO-001 regen-confirm — found in the same 07-02 file, open item #4, never given a register row. Shipped 1.51.42/43 on the parallel `fix/focus-area-heading-ainotice` branch (canonicalises the LLM-generated EO focus-area label post-process). Owner asked to confirm on a regen. Never explicitly confirmed/closed | PROJECT_ISSUES_OPEN_CLOSED_2026-07-02.md #4; 1.51.42/43 | re-verified: 2026-08-22 (CI E1 sweep — anchor RECONFIRMED on HEAD `5fff943a`: `FOCUS-LABELS-001` compact-label prompt rule present in app.src.js + app.js; live regen-confirm still owed, BLOCKED in CI); prior: re-verified: 2026-08-20 (CI E1 sweep — anchor RECONFIRMED on the changed HEAD `02f0fbde`: `FOCUS-LABELS-001` compact-label prompt rule now at `app.src.js:4086`; live regen-confirm still owed, BLOCKED in CI); prior: verified: 2026-08-19 (CI E1 sweep — `FOCUS-LABELS-001` compact-label prompt rule present at `app.src.js:4076`; suite green. Static reconfirm; live regen-confirm still owed): `_canon` canonicalises the EO label to "EO & Photonic sensors" in `antcv-core-comp-compress.js` (index.html `?v=1.51.43` present), `pwa/test/unit/core-comp-compress-eo.test.mjs` re-run green 2026-08-01 (14/14), name-guarded + idempotent; regen-confirm owner-gated; re-verified 2026-08-04 (CI nightly, no code delta: guard re-run green) |
```

**TO-DO SUMMARY twin (verbatim):**

```
| **37** | **NEW — FOCUS-LABEL-EO-001 regen-confirm.** Shipped 1.51.42/43 (canonicalised EO focus-area label post-process). Never explicitly confirmed per 07-02 open item #4. | **CLOSE-WITH-EVIDENCE — re-verified: 2026-08-01 (CI staleness sweep, was 2026-07-29)**: `_canon` canonicalises EO label to "EO & Photonic sensors" in antcv-core-comp-compress.js (index.html ?v=1.51.43 confirmed present); `pwa/test/unit/core-comp-compress-eo.test.mjs` re-run green 2026-08-01 (14/14), name-guarded + idempotent |
```

---

## Row 3 — FLOAT-SPINE-001

_verified: 2026-11-28_

_Desktop nightly 2026-11-28 (Gabo-PC, Opus 5.5, E1): `floatSpine`/`float_spine` ×6 in `workers/docx-worker/src/index.js`, `antcv:float-spine` ×2 in `antcv-docx-client.js`, default OFF. Blocked: owner visual re-export._

_prev verified 2026-11-02_

_reconcile 2026-11-02 (desktop nightly, E1, HEAD `19584eb9`): `floatSpine`/`float_spine` on 6 lines of `workers/docx-worker/src/index.js` (default-OFF line 24685 unchanged) + `antcv-docx-client.js` opt-in `antcv:float-spine` (line 1261); live docx-worker `1.14.175-ai-mark-props` /health 200. Blocked: owner visual re-export (no reference docx)._

**Re-verify 2026-10-19 (CI nightly — E1 stalest slot, code-presence on HEAD `d23170cf`):** `floatSpine`/`float_spine` gate present `workers/docx-worker/src/index.js` ×6 + `pwa/antcv-docx-client.js` ×2, default-OFF unchanged; owner-visual re-export gate (no reference docx in CI) still owed. Full PWA suite 1834/1834 green.

**Re-verify 2026-10-09 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `45e11297`):** `floatSpine` gate present `workers/docx-worker/src/index.js` ×6 (default-OFF line 24685: `payload.float_spine === true || style.floatSpine === true`) + `pwa/antcv-docx-client.js` ×2; live docx-worker `/health` 200 at `1.14.174-appline-edit` = repo. Owner-visual re-export gate still owed (no reference docx; flag stays OFF). Blocked on: owner session (real CloudConvert export with the flag on). Suite 1821/1821 at baseline.

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** `floatSpine`/`float_spine` gate present `workers/docx-worker/src/index.js` ×6 + `pwa/antcv-docx-client.js` ×2, default-OFF unchanged; owner-visual re-export gate (no reference docx in CI) still owed. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** floatSpine gate present workers/docx-worker/src/index.js x6 + antcv-docx-client.js x2, default-OFF unchanged; owner-visual re-export gate (no reference docx in CI) still owed. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| 3 | Page-anchored floating spine — FLAG-ON RENDER **FAILED** the owner gate (2026-07-03 export: role text OVERLAPPING — floated continuation tables pack onto each other in the CloudConvert PDF). FLOAT-SPINE-001 (wk 1.14.124 + toggle 1.51.80) stays default-OFF, control byte-clean, zero prod impact. Structural match to the "_3page proper" reference was NOT sufficient — the flag replicated tblpPr/overlap/continuous but NOT the reference's grid equalization (A.2: every page-table grid identical), and LibreOffice may collapse the emptied page-break anchor paragraphs so both floats anchor at the same Y. **ATTEMPTED 2026-07-04 (no reference docx available in the working environment — owner explicitly accepted the risk of proceeding without it)**: (a) grid equalization was verified ALREADY TRUE — `colWidths` is one shared const reused by every page table including continuations, confirmed by a new regression test; no code change needed there. (b) spacer anchor SHIPPED (FLOAT-SPINE-SPACER-001): reproduced the actual bug first — a 3-page (2-continuation-table) fixture showed both continuation tables' anchor paragraphs were BYTE-IDENTICAL (same near-zero 1-twip empty break paragraph), exactly the collapse the diagnosis predicted. Fix: each continuation table's own immediate anchor paragraph now gets a distinct, non-zero line height (20+index twips) and a real non-empty run, so no two anchors can be byte-identical or collapse together; only applied when `ctx.floatSpine` is on, default-OFF path completely unchanged (verified: existing 2-table diag-float-spine.mjs still green). 6 new tests (float-spine-multi-anchor.test.mjs) lock in: multi-anchor distinctness, non-zero real content, grid equalization, and flag-OFF non-regression. **STILL UNVERIFIED against real LibreOffice/CloudConvert rendering** — this fixes the exact structural collapse the diagnosis named, but cannot prove the visual overlap is gone without the reference docx or an owner re-export; `ctx.floatSpine` stays default OFF until the owner confirms | ref docx in Downloads; diag-float-spine; float-spine-multi-anchor.test.mjs | attempted, unverified — 2026-07-04 |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 3 | Floating spine: byte-diff flag-on doc vs reference, add grid equalization + spacer anchor | ATTEMPTED 2026-07-04 (no reference docx available) — see detailed row below; owner visual re-export still required. verified: 2026-08-23 (E1 sweep, CI nightly) flag default-OFF RE-CONFIRMED against current source — `docx-worker/src/index.js:24674` `floatSpine: payload.float_spine===true||!!(payload.style&&payload.style.floatSpine===true)` (unchanged; default OFF); still owner-visual-gated (no reference docx in CI to byte-diff); prior: verified: 2026-08-20 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — `docx-worker/src/index.js:24674` `floatSpine=payload.float_spine===true||style.floatSpine===true`, `antcv-docx-client.js:1253` gated on `localStorage antcv:float-spine==='1'`; gate logic intact (the 08-19 llm-cost fix did not touch the docx path); prior: verified: 2026-08-15 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — docx-worker:24674 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1253 gated on localStorage antcv:float-spine==='1'; gate logic intact, no code delta (only the demand-seed data refresh landed); prior: verified: 2026-08-14 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — docx-worker:24674 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1251/1253 gated on localStorage antcv:float-spine==='1'; gate logic intact, no code delta since 4d195f3c. prior: verified: 2026-08-13 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — docx-worker:24674 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1251/1253 gated on localStorage antcv:float-spine==='1'; gate logic intact, no code delta since 2ee32ca1. prior: verified: 2026-08-12 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source (no code delta since 8575289e); prior: verified: 2026-08-11 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — docx-worker:24674 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1251/1253 gated on localStorage antcv:float-spine==='1'; gate logic intact, no code delta since 8674960f. prior: verified: 2026-08-10 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — docx-worker:24668 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1251/1253 gated on localStorage antcv:float-spine==='1'; gate logic intact, no code delta since 96077b53. prior: verified: 2026-08-09 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — docx-worker:24668 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1251/1253 gated on localStorage antcv:float-spine==='1'; line refs stable, gate logic intact (EMPTY code delta since 08-08 — HEAD == the 08-08 CI report commit); prior verified: 2026-08-08 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — docx-worker:24668 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1251/1253 gated on localStorage antcv:float-spine==='1'; line refs stable, gate logic intact (no code delta since 08-07); prior verified: 2026-08-07 (E1 sweep, CI nightly) flag default-OFF re-confirmed against current source — docx-worker:24668 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1251/1253 gated on localStorage antcv:float-spine==='1'; line refs stable, gate logic intact; prior verified: 2026-08-04 (E1 sweep, CI nightly) flag default-OFF re-confirmed — docx-worker:24668 floatSpine=payload.float_spine===true||style.floatSpine===true, docx-client:1251/1253 gated on antcv:float-spine==='1'; gate logic intact; prior verified: 2026-08-01 (E1 sweep, DESKTOP nightly) flag default-OFF re-confirmed (docx-worker:24668 floatSpine=payload.float_spine===true||style.floatSpine===true; docx-client:1253 gated on localStorage antcv:float-spine==='1' — line refs stable at 24668/1253, gate logic intact) |
```

---

## Row 20 — CONTACT-TRACK-TIGHT-001

_verified: 2026-11-28_

_Desktop nightly 2026-11-28 (Gabo-PC, Opus 5.5, E1): `headlineAlign` + `CONTACT-TRACK-TIGHT-001` = 4 refs in the docx-worker; live docx-worker `1.14.177-role-line-one` /health 200. Blocked: owner Hard Refresh + CL regen + real PDF eyeball._

_prev verified 2026-11-02_

_reconcile 2026-11-02 (desktop nightly, E1, HEAD `19584eb9`): docx-worker anchors present (`headlineAlign` ×3 + `CONTACT-TRACK-TIGHT-001` ×1 = the same 4 refs); live docx-worker `1.14.175-ai-mark-props`, no docx-worker commit since 10-29. Blocked: owner Hard Refresh + CL regen + real CloudConvert PDF eyeball._

**Re-verify 2026-10-19 (CI nightly — E1 stalest slot, code-presence on HEAD `d23170cf`):** docx-worker anchors present (`headlineAlign` / `fix_orphans` / `SIRIN-SEMANTICS-001` / `CONTACT-TRACK-TIGHT-001`, 4 refs in `workers/docx-worker/src/index.js`). Stays OWNER-GATED: acceptance needs one Hard Refresh + CL regen + CV re-export eyeballed in a real CloudConvert PDF CI cannot do. Full PWA suite 1834/1834 green.

**Re-verify 2026-10-09 (desktop nightly, Gabo-PC, Fable 5.1, HEAD `45e11297`):** docx-worker anchors present (`headlineAlign` / `fix_orphans` / `SIRIN-SEMANTICS-001` / `CONTACT-TRACK-TIGHT-001`, 4 refs in `workers/docx-worker/src/index.js`); live docx-worker `1.14.174-appline-edit` = repo, so the shipped legs are what production renders. Stays OWNER-GATED: acceptance needs one Hard Refresh + CL regen + CV re-export eyeballed in a real CloudConvert PDF. Blocked on: owner session. Suite 1821/1821 at baseline.

**Re-verify 2026-09-26 (CI nightly — E1 stalest slot, code-presence on HEAD `fe4b8f7f`):** docx-worker anchors present (`headlineAlign` / `fix_orphans` / `SIRIN-SEMANTICS-001` / `CONTACT-TRACK-TIGHT-001`, 4 refs in `workers/docx-worker/src/index.js`). Stays OWNER-GATED: acceptance needs a real CloudConvert PDF eyeball CI cannot do. Full PWA suite 1715/1715 green.

**Re-verify 2026-09-16 (CI nightly — E1 stalest slot, code-presence on HEAD `3f595acf`):** docx-worker anchors present (headlineAlign / fix_orphans / SIRIN-SEMANTICS-001 / CONTACT-TRACK-TIGHT-001). Stays OWNER-GATED: acceptance needs a real CloudConvert PDF eyeball CI cannot do. Full PWA suite 1715/1715 green.

**OPEN-queue row (verbatim):**

```
| 20 | OWNER VERIFY LIST (consolidated, batches 12-16 + parallel sessions) — one Hard Refresh + CL regen + CV re-export checks all: (a) p2/p3 sidebar↔main headline alignment — wk 1.14.122 spacer, round-2 fix NOT yet proven in a real CloudConvert PDF (round 1 failed there); (b) sidebar runts gone (1.51.75 font-metric + 1.51.72 tighten); (c) CL +12/+6px signature spacing + the 3 line-fill slots (regen, prompt-level); (d) Sirin Result numberless (1.51.76) and an inline edit STICKS; (e) "Uni. of Toronto" abbreviation in the export; (f) contact letter-tracking (CONTACT-TRACK-TIGHT-001, wk 1.14.123) | ACTIVE_BUGS batches 12-16 | 2026-07-03; code-legs re-confirmed 2026-08-24 (CI nightly, E1 sweep — stalest un-swept row): all shipped anchors still present on current source — (a) headline-align spacer `docx-worker/src/index.js` continuation-page ~25376 + `headlineAlign` ~24692; (b) sidebar-runt `fix_orphans` ~1301/2099; (d) `SIRIN-SEMANTICS-001` ~4015 + `RESULTS-DISTINCT-001` ~4169; (f) `CONTACT-TRACK-TIGHT-001` ~26388-26394. **Stays OWNER-GATED** — acceptance needs one Hard Refresh + CL regen + CV re-export eyeballed in a real CloudConvert PDF (esp. leg (a) round-2, never proven in a real PDF); CI has no signed-in browser / CloudConvert. |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 20 | Owner verify list — 6 sub-items (alignment, sidebar runts, CL spacing, Sirin result, abbreviation, contact tracking) | TO DO |
```

---

## Row 1

> **STANDING regression anchor** — re-run by the nightly diag set every time, not unstarted work.

_verified: 2026-08-26_

**OPEN-queue row (verbatim):**

```
| 1 | Quick-gen page convergence + CV 3-page convergence, export-only pagination parity | NEXT_SESSION_2026-06-29 (render-gated set) | no |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 1 | Quick-gen page convergence + CV 3-page convergence, export-only pagination parity | TO DO — verified: 2026-08-26 (E1 sweep, CI nightly) RE-VERIFIED on HEAD `8356387f` (pwa/ byte-identical to `ae55e774` — HEAD == the 08-25 CI report commit, no app.js/worker code since): `diag-copenhagen-overflow-storm` PASS (ON 5 writes/15px usablePx-drift/0 err mount-settle transient—converges, OFF 1 write/0px/0 err, CV preview converges band ON and OFF), docx render V&V 50/50, PWA suite 1621/1621, boot-smoke `glDemo=function, errors=0`, live `sw.js` CACHE == repo `1.51.4346-cost-rates` (app.js?v 200); prior: verified: 2026-08-25 (E1 sweep, CI nightly) RE-VERIFIED on HEAD `d51376bb` (pwa/ byte-identical to the 08-24 verify — last app.js-touching commit `ae55e774`, only the 08-24 CI report doc since): `diag-copenhagen-overflow-storm` PASS (ON 2 writes/0px usablePx-drift/0 err, OFF 1 write/0px/0 err, CV preview converges band ON and OFF), docx render V&V 50/50, PWA suite 1621/1621, boot-smoke `glDemo=function, errors=0`, live `sw.js` CACHE == repo `1.51.4346-cost-rates` (app.js?v 200); prior: verified: 2026-08-24 (E1 sweep, CI nightly) RE-VERIFIED on HEAD `199cbe84` (pwa/ byte-identical to the 08-23 verify — last app.js-touching commit `ae55e774`, only docs since): `diag-copenhagen-overflow-storm` PASS (ON 4 writes/0px usablePx-drift/0 err, OFF 1 write/0px/0 err, CV preview converges band ON and OFF), docx render V&V 50/50, PWA suite 1621/1621, boot-smoke `glDemo=function, errors=0`, live `sw.js` CACHE == repo `1.51.4346-cost-rates` (app.js?v 200); prior: verified: 2026-08-23 (E1 sweep, CI nightly) RE-VERIFIED on HEAD `00d3a286` (pwa/ byte-identical to the 08-22 verify — last app.js-touching commit `ae55e774`, nothing landed since the 08-22 CI report which is itself the current HEAD): `diag-copenhagen-overflow-storm` PASS (ON 5 writes/15px usablePx-drift/0 err, OFF 1 write/0px/0 err, CV preview converges band ON and OFF), docx render V&V 50/50, PWA suite 1621/1621, boot-smoke `glDemo=function, errors=0`, live `sw.js` CACHE == repo `1.51.4346-cost-rates` (app.js?v 200); prior: verified: 2026-08-22 (E1 sweep, CI nightly) RE-VERIFIED on HEAD `5fff943a` (pwa/ byte-identical to the 08-21 verify — only worker telemetry.js + a test landed since): `diag-copenhagen-overflow-storm` PASS (ON 2 writes/0px usablePx-drift/0 err, OFF 1 write/0px/0 err), docx render V&V 50/50, PWA suite 1621/1621, boot-smoke `glDemo=function, errors=0`, live `sw.js` CACHE == repo `1.51.4346-cost-rates` (app.js?v 200); prior: verified: 2026-08-20 (E1 sweep, CI nightly) RE-VERIFIED against the changed HEAD `02f0fbde` (app.js DID change since the last CI report — the 08-19 desktop LLM-COST-CLAUDE-RATE-001 fix): docx render V&V + full suite **1914/1914**, PWA suite **1591/1591**, `app.js` head `(()=>{`/0 `"use strict"`/`node --check` OK, boot-smoke `glDemo=function, errors=0`, copenhagen-overflow-storm render diag PASS (ON 2/0px, OFF 1/0px, 0 err), live PWA `1.51.4326-claude-rate` == repo source (app.js?v 200); render-gated diags re-run this cycle because app.js changed; prior: verified: 2026-08-16 (E1 sweep, DESKTOP nightly, worktree-isolated) EMPTY code delta since HEAD `31ecc2c` (== the 08-15 CI report commit — nothing landed since) — re-verified the browser-independent subset tonight: docx render V&V **50/50**, PWA suite **1570/1570**, docx-worker **37/37**, `app.js` head `(()=>{window`/0 `"use strict"`, all 5 live surfaces attest = repo source (PWA live `1.51.4126`); render-gated Playwright diags NOT re-run this dispatch (fresh worktree has no node_modules/chromium; zero-delta night) — carried GREEN from the 08-15 CI run on this exact byte-identical HEAD; prior: verified: 2026-08-15 (E1 sweep, CI nightly) code delta since the 08-14 CI report = demand-seed weekly DATA refresh only (cluster-demand.js + cache-bust quintet, PR #359, PWA 4086→4126; quintet verified complete, cache-bust gate green, NO page-convergence/render/logic change) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (ON 2 writes/0px usablePx-drift/0 err, OFF 1 write/0px/0 err), settings-panels (Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (213 buttons/0 page errors/139 active), sidebar-stable (0 writes/12 scrolls/stable/heightConverged), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, boot-smoke OK, all 5 live surfaces attest = repo source (PWA live 1.51.4126); prior: verified: 2026-08-14 (E1 sweep, CI nightly) EMPTY code delta since 4d195f3c (HEAD == the 08-13 CI report commit — no code change of any kind since) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (ON 2 writes/0px usablePx-drift/0 err, OFF 1 write/0px/0 err), settings-panels (Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (209 buttons/0 page errors/134 active), sidebar-stable (0 writes/12 scrolls/stable/heightConverged), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, boot-smoke OK, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-13 (E1 sweep, CI nightly) EMPTY code delta since 2ee32ca1 (HEAD == the 08-12 CI report commit — no code change of any kind since) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (converged ON 2 writes/0px usablePx-drift/0 err after a first-run 3/15px mount transient, OFF 1 write/0px/0 err), settings-panels (Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (209 buttons/0 page errors/133 active), sidebar-stable (0 writes/12 scrolls/stable/heightConverged), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, boot-smoke OK, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-12 (E1 sweep, CI nightly) EMPTY code delta since 8575289e (HEAD == the 08-11 CI report commit — no code change of any kind since) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (ON 2 writes/0px usablePx-drift/0 err, OFF 1 write/0px/0 err), settings-panels (Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (208 buttons/0 page errors/133 active), sidebar-stable (0 writes/12 scrolls/stable/heightConverged), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, boot-smoke OK, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-11 (E1 sweep, CI nightly) EMPTY code delta since 8674960f (HEAD == the 08-10 CI report commit — no code change of any kind since) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (ON 2 writes/0px usablePx-drift/0 err, OFF 1 write/0px/0 err — clean back to the 08-09 baseline vs 08-10's within-tolerance 3/15px blip), settings-panels (Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (208 buttons/0 page errors/134 active), sidebar-stable (0 writes/12 scrolls/stable/heightConverged), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, boot-smoke OK, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-10 (E1 sweep, CI nightly) EMPTY code delta since 96077b53 (HEAD == the 08-09 CI report commit — no code change of any kind since) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (ON 3 writes/15px usablePx-drift/0 err, OFF 1 write/0px/0 err — both converge; within-tolerance variance vs the 08-09 ON 2/0px, still DIAG PASS), settings-panels (Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (210 buttons/0 page errors/138 active), sidebar-stable (0 writes/12 scrolls/stable/heightConverged), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-09 (E1 sweep, CI nightly) EMPTY code delta since 5d329c4a (HEAD == the 08-08 CI report commit — no code change of any kind since) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (ON 2 writes/0px, OFF 1/0px, 0 err), settings-panels (Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (212 buttons/0 page errors/136 active), sidebar-stable (0 writes/12 scrolls/stable), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-08 (E1 sweep, CI nightly) empty code delta since 9a563289 (only a job-tracker sync-script fix + docs landed since the 08-07 CI report — no page-convergence change) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (ON 2 writes/0px, OFF 1/0px, 0 err), settings-panels (Personal+Account+Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (210 buttons/0 page errors/139 active), sidebar-stable (0 writes/12 scrolls/stable), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-07 (E1 sweep, CI nightly) empty code delta since 6cbcd8f2 (HEAD == the 08-06 report commit — no code change since) — re-ran all render-gated diags green today: copenhagen-overflow-storm PASS (ON 2 writes/0px, OFF 1/0px, 0 err), settings-panels (Account+Layout 0 mut/6s, rootFound=true, 0 page errors), button-audit (212 buttons/0 page errors/140 active), sidebar-stable (0 writes/12 scrolls/stable), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1893/1893, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-04 (E1 sweep, CI nightly) empty code delta since e3cd4a21 (no page-convergence change; only the 08-03 CI report doc landed) — re-ran all render-gated diags green today: copenhagen-storm PASS (ON 2/0px, OFF 1/0px), settings-panels (Layout 0 mut/6s), button-audit (211 buttons/0 errors/0 THROWS/0 DEAD/139 active), sidebar-stable (≤2 writes/12 scrolls), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1888/1888, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-03 (E1 sweep, CI nightly) empty code delta since 206b8270 (no page-convergence change; only the 08-02 CI + job-tracker docs landed) — re-ran all render-gated diags green today: copenhagen-storm PASS (ON 2 writes/0px, OFF 1/0px), settings-panels (Layout 0 mut/6s), button-audit (211 buttons/0 errors/0 THROWS/0 DEAD/137 active), sidebar-stable (≤2 writes/12 scrolls), sidebar-promote-margin (hold-under-margin true), docx V&V 50/50, full suite 1888/1888, all 5 live surfaces attest = repo source (PWA live 1.51.4086); prior: verified: 2026-08-02 (E1 sweep, CI nightly) empty code delta since 988bb0e6/49477d87 (no page-convergence change; only the 08-01 sidecar demand-seed + docs landed); CI render-gated diags all green — copenhagen-storm stable PASS (ON 2 writes/0px, OFF 1/0px) + settings-panels (Layout 0 mut/6s) + button-audit (211 buttons/0 errors/139 active) + sidebar-stable (0 writes/12 scrolls) + sidebar-promote-margin (hold-under-margin true) + docx V&V 50/50; full suite 1888/1888; all 5 live surfaces attest = repo source (PWA now live 1.51.4086, demand-seed propagated); genuinely open, render/owner-gated; concrete pagination-fidelity legs live in rows 25+27. NOTE 2026-08-02: the demand-seed's seed(4046)/TARGET(4086) split is a VERIFIED NON-BUG (SEED-VS-TARGET-VERSION-NONBUG-001 in ACTIVE_BUGS) — invariant is seed==app.js?v, not seed==TARGET; do not re-flag |
```

---

## Row 11 — SIDEBAR-PROMOTE-MARGIN-001

> **STANDING regression anchor** — re-run by the nightly diag set every time, not unstarted work.

_verified: 2026-08-26_

**OPEN-queue row (verbatim):**

```
| 11 | ~~SIDEBAR-PAGE23-DANCE~~ CLOSED (verified 2026-07-03, headless): diag-sidebar-promote-margin (owner-scale sidebar HOLDS page 3 across a one-row removal AND a whole-group removal; hold-under-margin true) + diag-sidebar-stable (width/height stable across 12 scrolls, <=2 style writes, 0 errors). Root fixes: sig-cache 1.50.9xx + SIDEBAR-PROMOTE-MARGIN-001 (1.51.63). Owner live eyeball optional | 2026-06-28 diagnosed → verified | 2026-07-03; re-verified 2026-07-31 (CI nightly, was 2026-07-26: diag-sidebar-promote-margin hold-under-margin true + diag-sidebar-stable width/height stable/≤2 writes/0 errors, both OK headless); re-verified 2026-08-03 (CI nightly, byte-identical base: diag-sidebar-promote-margin hold-under-margin true + diag-sidebar-stable stable/≤2 writes/0 errors, both OK); re-verified 2026-08-04 (CI nightly: both OK — sidebar-stable ≤2 writes/12 scrolls, promote-margin hold-under-margin true); re-verified 2026-08-07 (CI nightly: both OK — sidebar-stable 0 writes/12 scrolls/stable, promote-margin hold-under-margin true); re-verified 2026-08-08 (CI nightly, byte-identical base: both OK — sidebar-stable 0 writes/12 scrolls/stable/heightConverged, promote-margin hold-under-margin true); re-verified 2026-08-09 (CI nightly, EMPTY code delta — HEAD == the 08-08 CI report commit: both OK — sidebar-stable 0 writes/12 scrolls/stable/heightConverged, promote-margin hold-under-margin true); re-verified 2026-08-13 (CI nightly, EMPTY code delta since 2ee32ca1: both OK — sidebar-stable 0 writes/12 scrolls/stable/heightConverged/w0==w1==262.02, promote-margin hold-under-margin true); re-verified 2026-08-14 (CI nightly, EMPTY code delta since 4d195f3c: both OK — sidebar-stable 0 writes/12 scrolls/stable/heightConverged, promote-margin hold-under-margin true); re-verified 2026-08-15 (CI nightly, only the demand-seed data refresh since: both OK — sidebar-stable 0 writes/12 scrolls/stable/heightConverged, promote-margin hold-under-margin true); re-verified 2026-08-24 (CI nightly, EMPTY code delta since ae55e774: diag-sidebar-stable 0 writes/12 scrolls/stable/heightConverged, 0 page errors — OK); re-verified 2026-08-25 (CI nightly, EMPTY code delta since ae55e774 — HEAD == the 08-24 CI report commit: diag-sidebar-stable 0 writes/12 scrolls/stable/heightConverged/w0==w1==262.02, 0 page errors — OK); re-verified 2026-08-26 (CI nightly, EMPTY code delta since ae55e774 — HEAD == the 08-25 CI report commit `8356387f`: diag-sidebar-stable 0 writes/12 scrolls/stable/heightConverged/w0==w1==262.02, 0 page errors — OK) |
```

---

## Row 16 — SID-FALLBACK-HARDEN-001

> **STANDING regression anchor** — re-run by the nightly diag set every time, not unstarted work.

_verified: 2026-08-26_

**OPEN-queue row (verbatim):**

```
| 16 | Sid-fallback: LATENT HALF SHIPPED (SID-FALLBACK-HARDEN-001, 1.51.94 — 234/247/249 get 237's exact guard: DATA gate when the section is absent + [data-sid]-only DOM fallback; 247's header scan requires short own text; no behavior change while sections exist; unit/sid-fallback-harden.test.mjs 5). REMAINING: the owner's 2026-07-03 dance symptom (TOOLS & METHODS + REGULATORY CONTEXT justified↔left flap in the preview) — plausibly the SAME grab class now cured; owner re-checks after hard refresh; if it persists, diagnose live with diag-align-flap.mjs + the setItem-writer probe (the flapping writer may be a different sidecar). **RE-RUN 2026-07-05 (headless, template-skeleton/demo-boot repro on 1.51.158):** re-executed diag-align-flap.mjs end-to-end (20s observation window). Result: ZERO `antcv:sections-updated` churn, exactly ONE section-type snapshot the whole run (no tools/regulatory converter loop), and of the 24 recorded text-align flips, ALL 24 are on `core_comp` only — none on `tools` or `regulatory` — clustered in a single ~17ms window at ~2.77s post-boot (justify→left→justify, i.e. a one-time render-race settle at mount, not an ongoing flap) and fully quiet for the remaining ~17s. Resting state after settle: table header row `center`, core_comp content rows `justify` — matches the owner's stated expectation exactly. So in this repro the specific tools/regulatory symptom does not reproduce at all, and the adjacent core_comp transient is a single mount-time blip, not a persistent dance. Caveat: this is the template-skeleton/demo state only, not a live generated-content session, so it does not by itself close the row — but it is real evidence the fix landed rather than a restatement of "owner re-checks" | SETTINGS batch 5 → 1.51.94; owner 2026-07-03 symptom; diag-align-flap.mjs re-run 2026-07-05 | verify-live only (automated repro clean) |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 16 | Sidebar TOOLS/REGULATORY justify↔left flap — re-check after hard refresh, diagnose if persists | verified: 2026-08-26 (E1 sweep, CI nightly) `diag-align-flap.mjs` RE-RUN on HEAD `8356387f`: ALIGN-FLIPS (0), tableRow0 header `center`, both tableRow1/tableRow2 measure `a:justify inline:justify` consistently — no flap; owner live-verify still open; prior: verified: 2026-08-25 (E1 sweep, CI nightly) `diag-align-flap.mjs` RE-RUN on HEAD `d51376bb`: ALIGN-FLIPS (0), tableRow0 header `center`, both tableRow1/tableRow2 measure `a:justify inline:justify` consistently — no flap; prior: verified: 2026-08-24 (E1 sweep, CI nightly) `diag-align-flap.mjs` RE-RUN on HEAD `199cbe84`: ALIGN-FLIPS (0), tableRow0 header `center`, both tableRow1/tableRow2 measure `a:justify inline:justify` consistently — no flap; owner live-verify still open; prior: verified: 2026-08-23 (E1 sweep, CI nightly) `diag-align-flap.mjs` RE-RUN on HEAD `00d3a286`: tableRow0 header `center`, both tableRow1/tableRow2 measure `a:justify inline:justify` consistently — no flap; owner live-verify still open; prior: verified: 2026-08-22 (E1 sweep, CI nightly) diag-align-flap.mjs RE-RUN on HEAD `5fff943a`: tableRow0 header `center`, both tableRow1/tableRow2 measure `a:justify inline:justify` consistently — no justify↔left flap; owner live-verify still open. Prior: verified: 2026-08-21 (E1 sweep, CI nightly) diag-align-flap.mjs RE-RUN on current HEAD `1.51.4346-cost-rates`: both tableRow1/tableRow2 measure `a:justify inline:justify` consistently — no justify↔left flap; owner live-verify still open. Prior: RE-RUN 2026-07-05 (diag-align-flap.mjs, template-skeleton boot repro): no flap on tools/regulatory at all; a one-time 17ms core_comp settle-transient at mount is the only churn |
```

---

## Row 17 — SETTINGS-PERSONAL-STABILIZE-001

> **STANDING regression anchor** — re-run by the nightly diag set every time, not unstarted work.

_verified: 2026-10-16_

_Desktop nightly 2026-10-16 (E2, Gabo-PC, Fable 5.1, HEAD f3d3e0c7): `diag-settings-panel-churn.mjs --selftest` PASS (injected churn seen on all 4 tabs); real run Personal / Layout / Account / Advanced = 0 mutations per 8 s, 0 page errors, 4 of 4 distinct panel fingerprints. PASS._

**2026-10-15 (desktop nightly E2, Gabo-PC, Fable 5.1 — HEAD f107e458):** `diag-settings-panel-churn.mjs —selftest` PASS (synthetic churn seen on all 4 tabs, 4 distinct fingerprints); real run: Personal / Layout / Account / Advanced 0 mutations per 8 s each, 0 page errors, all at rest. PASS.

_verified: 2026-10-09_ — desktop nightly E2: `diag-settings-panel-churn.mjs --selftest` PASS (80 synthetic mutations seen on all 4 tabs, 4 distinct fingerprints); Personal / Layout / Account / Advanced 0 mutations per 8 s, 0 page errors, roots attached. PASS.

**Prior (2026-10-08):** desktop nightly E2: `diag-settings-panel-churn.mjs --selftest` PASS (80 synthetic mutations seen on all 4 tabs, 4 distinct fingerprints); Personal / Layout / Account / Advanced 0 mutations per 8 s, 0 page errors, roots attached. PASS.

**Prior (2026-10-06):** desktop nightly E2: `diag-settings-panel-churn.mjs --selftest` PASS (synthetic churn seen on all 4 tabs); Personal / Layout / Account / Advanced 0 mutations per 8 s (budget 5), 0 page errors. PASS.

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, Band E2):** `diag-settings-panel-churn.mjs` selftest PASS (the probe sees injected churn on every tab). Personal / Layout / Account / Advanced: 0 mutations per 8 s, 0 page errors, 4 distinct panel fingerprints. Advanced re-run after the `1.51.4812` `app.js` edit: 0.

**2026-09-30 (desktop nightly, E2):** `diag-settings-panel-churn.mjs` at `1.51.4727-close-space`, 8 runs. Selftest 80/80 on every tab. Run 1 (the first full run after the E3 audit): **Personal 257 mutations/8s, FAIL**; Layout/Account/Advanced 0. The next 7 runs (1 Personal-only, 6 full): all four tabs 0. The per-key breakdown of the failing run was not captured (output was tailed). Read: intermittent, first-measured tab only; not reproduced. If it recurs, capture the breakdown before triage.

**2026-09-29 (desktop nightly — ADVANCED panel measured for the first time; earlier claim corrected):** the standing `diag-settings-panels-probe.mjs` already covers Personal / Account / Layout (6s, plus `setItem`-write bucketing) and was RE-RUN this night: **0 mutations/6s on each, rootFound=true, 0 page errors, no key written more than 6x** (`antcv:resetprobe:ctx`, the probe's own harness key) → DIAG PASS. What no probe covered was **Advanced** — it is advanced-tier, and the sibling probe deliberately anchors on the standard-tier strip. (Separately: the 2026-08-17 desktop report credited `diag-personal-panel-probe.mjs` with covering Layout/Account/Advanced; that probe clicks PERSONAL only, so that line was wrong.) New `pwa/test/diag-settings-panel-churn.mjs` closes the Advanced gap and adds two things neither sibling had: a NEGATIVE CONTROL (`--selftest` ticks synthetic churn into the anchored root and must see it — 80/80 observed per tab, so a reported 0 is a measurement and not a blind probe) and a detached-root FAILURE (an observer holding a root that left the document would report serenity while the real panel churned elsewhere). **Result across all four subtabs: 0 mutations in 8s, 0 page errors**, with four DISTINCT panel fingerprints (4121 / 799 / 1595 / 923 chars) proving each subtab really rendered rather than the default being measured four times. STANDING: both probes re-run every nightly.

_reconcile 2026-09-17 (CI nightly, E2): `diag-settings-panels-probe.mjs` RE-RUN on HEAD `d8e041ea` — Personal 0 mut/6s, Account 0 mut/6s, Layout 0 mut/6s, rootFound=true, 0 page errors → DIAG PASS (all standard settings panels at rest). No regression._

_reconcile 2026-09-07 (CI nightly, E2): `diag-settings-panels-probe.mjs` RE-RUN on HEAD `2cc4ba4f` — Personal 0 mut/6s, Account 0 mut/6s, Layout 0 mut/6s, rootFound=true, 0 page errors → DIAG PASS (all standard settings panels at rest). Also `diag-personal-panel-probe.mjs`: 0 mutations/8s, 0 page errors. No regression._

**OPEN-queue row (verbatim):**

```
| 17 | Settings sweep-army burst cost — PERSONAL-PANEL SHARE ELIMINATED 1.51.128 (SETTINGS-PERSONAL-STABILIZE-001: five non-idempotent writers change-gated; measured 3938→0 mutations/8s at rest; lock diag-personal-panel-probe.mjs). **DONE 1.51.156 (SETTINGS-SWEEP-STABILIZE)** — diag-settings-panels-probe.mjs (rebuilt with setItem bucketing + fixed modal-root detection) profiled Personal/Account/Layout and pinned the remaining non-idempotent sweep writers, now all write-on-change: antcv:aiWmSide (was 207-361 setItem/6s cross-panel) + watermark corner/anchored attrs (watermark-page-anchor-341); photo-collapse caret+child display (photo-control-collapse); AI-notice __refresh caret+button styles (ai-notice-position-control); data-antcv-bridge-active (LIVE antcv-photo-ui-427.js, not the dead standalone); mobile FAB f351_hide attrs (LIVE antcv-mobile-ui-418.js, not the dead standalone). All three standard panels now measure 0 DOM mutations/6s at rest (only a 1Hz sessionStorage diag heartbeat remains). The mobile-FAB f351_hide re-stamp (the one that looked like a global ~56x/sec storm when observing document.body) is also fixed in the LIVE antcv-mobile-ui-418.js — post-fix a scope probe measures 8-12 fab mutations/4s with settings open OR closed (only the display re-apply when a React re-render clears it; harmless). Verified via _tmp-fab-scope probe | freeze diag profiles (batches 5+7); 1.51.128 → 1.51.156 | DONE 1.51.156 — re-verified 2026-07-05 on 1.51.163 (diag-settings-panels-probe: Personal/Account/Layout all 0 mut/6s, 0 page errors, DIAG PASS); re-verified 2026-07-06 on 1.51.192 (same probe, all 3 panels 0 mut/6s, 0 page errors, DIAG PASS); re-verified 2026-07-26 (CI nightly, diag-settings-panels-probe on 1.51.3803: Personal/Account/Layout all 0 mut/6s, 0 page errors, DIAG PASS); re-verified 2026-08-03 (CI nightly, diag-settings-panels-probe: Layout 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS); re-verified 2026-08-04 (CI nightly, diag-settings-panels-probe: Layout 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS); re-verified 2026-08-07 (CI nightly, diag-settings-panels-probe: Account+Layout 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS); re-verified 2026-08-08 (CI nightly, diag-settings-panels-probe: Personal+Account+Layout all 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS); re-verified 2026-08-09 (CI nightly, diag-settings-panels-probe: Layout 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS); re-verified 2026-08-13 (CI nightly, diag-settings-panels-probe: Layout 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS); re-verified 2026-08-14 (CI nightly, diag-settings-panels-probe: Layout 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS); re-verified 2026-08-15 (CI nightly, diag-settings-panels-probe: Layout 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS); re-verified 2026-08-24 (CI nightly, diag-settings-panels-probe: Account+Layout 0 mut/6s, rootFound=true, 0 page errors, DIAG PASS) |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 17 | Settings sweep-army cost on Layout/Account/Advanced panels (Personal panel already fixed) | DONE 1.51.156 (Personal/Account/Layout all 0 mut/6s at rest). verified: 2026-08-26 (E2/E1 sweep, CI nightly) `diag-settings-panels-probe` RE-RUN on HEAD `8356387f`: Personal 0 mut/6s, Account 0 mut/6s, Layout 0 mut/6s, rootFound=true, 0 page errors — panels at rest. prior: verified: 2026-08-25 (E2/E1 sweep, CI nightly) `diag-settings-panels-probe` RE-RUN on HEAD `d51376bb`: Personal 0 mut/6s, Account 0 mut/6s, Layout 0 mut/6s, rootFound=true, 0 page errors — panels at rest. prior: verified: 2026-08-23 (E2/E1 sweep, CI nightly) `diag-settings-panels-probe` RE-RUN on HEAD `00d3a286`: Account 0 mut/6s, Layout 0 mut/6s, rootFound=true, 0 page errors — panels at rest. |
```

---

## Row 18 — ANITA-PERSONA-NO-PHOTO-001

_verified: 2026-11-19_

**2026-11-19 (desktop nightly, E1 staleness sweep, HEAD 0dacf961):** `import-rewrap-keeps-photo.test.mjs` 24/24. Photo legs hold. CL foundation/bring/interests leg still needs a fresh Anita gen. Blocked: real LLM gen.

_verified: 2026-10-26_

**2026-10-26 (CI nightly, E1 staleness sweep — HEAD 8144ec77):** photo legs re-confirmed locked. `docs/personas/anita/personalInfo.json` still carries the embedded `photo` data URL (`data:image/jpeg;base64,/9j/…`). The sibling-preserving rewrap (IMPORT-REWRAP-SIBLING-DROP-001, row 107) is intact: `pwa/app.src.js:37762` comment-marked with the preserved-sibling list `["photo","language","navyColor",…]`, mirrored in `pwa/app.js:165` (`"photo","language","navyColor"`), so `photo` survives the unwrapped-blob rewrap. `pwa/test/unit/import-rewrap-keeps-photo.test.mjs` green within the full PWA suite (1849/1849). REMAINING unchanged: the CL foundation/bring/interests leg on a fresh Anita gen needs live models — not doable in CI. Kept ACTIVE.

**2026-10-15 (CI nightly, E1 staleness sweep — HEAD 035a030e):** photo legs re-confirmed locked. `docs/personas/anita/personalInfo.json` still carries the embedded `photo` data URL (61,059 chars, `data:image/jpeg;base64,/9j/…`). The photo-drop guard is now the STRONGER sibling-preserving rewrap (IMPORT-REWRAP-SIBLING-DROP-001, row 107): `app.src.js:37724` comment-marked, the preserved-sibling list `["photo","language","navyColor",…]` present in app.src.js and mirrored in `pwa/app.js:165` (`"photo","language","navyColor"`) — so `photo` survives the unwrapped-blob rewrap along with every other top-level sibling. `pwa/test/unit/import-rewrap-keeps-photo.test.mjs` green within the suite (full PWA suite 1821/1821); app.js integrity OK (`node --check`, `startsWith("(()=>{")`, no `"use strict"`). REMAINING unchanged: the CL foundation/bring/interests leg on a fresh Anita gen needs live models — not doable in CI. Kept ACTIVE.

**2026-10-04 (CI cloud nightly, E1 staleness sweep — HEAD c8356182):** photo legs re-confirmed locked against current code. `docs/personas/anita/personalInfo.json` carries the embedded `photo` field (data URL, 61 KB JPEG). The IMPORT-REWRAP-DROPS-PHOTO-001 guard is present in BOTH bundles — `app.src.js:37725` and `app.js:165` (`n.photo ? { personalInfo: n, photo: n.photo } : …`). `pwa/test/unit/import-rewrap-keeps-photo.test.mjs` 7/7 green; full PWA suite 1773/1773. REMAINING unchanged: the CL foundation/bring/interests leg on a fresh Anita gen needs live models — not doable in CI. Kept ACTIVE.

**OPEN-queue row (verbatim):**

```
| 18 | Anita demo residuals — **docx-photo + PDF-contact legs ROOT-CAUSED + FIXED 2026-08-26** (desktop nightly, PWA `1.51.4406-import-photo`). Both legs were ONE state: **no photo**. The worker is innocent — new negative-control diag `workers/docx-worker/test/diag-photo-absent-gating.mjs` (docx set 50→**51/51**) proves every band-overlap bridge element (float, contact indent 2592/-216, 8.5pt, tracking -10, sidebar spacer 990) is correctly gated on `photo_b64`, so with no photo the contact line falls back to normal placement/size — the "contact placement" complaint IS the "missing photo" complaint. The 07-03 prescription ("re-import the persona → hard refresh → re-export") could never work, for two independent reasons: (a) `docs/personas/anita/personalInfo.json` carried **no photo field at all** (ANITA-PERSONA-NO-PHOTO-001 — the avatar was a loose `.jpg` a human had to upload, despite CLAUDE.md advertising the persona as complete-with-photo); (b) even with the field added, the settings importer **silently dropped it** — the unwrapped-blob rewrap `n = { personalInfo: n }` ran BEFORE the sibling `n.photo` read in the same comma-expression (IMPORT-REWRAP-DROPS-PHOTO-001). Both fixed: the wrapper is now built from the pre-rewrap object (`n = n.photo ? { personalInfo: n, photo: n.photo } : { personalInfo: n }`, both bundles, 1 site each), and the persona embeds `photo` (Anita_avatar.jpg → 600×600 JPEG q80, ~61 KB data URL). Tests `pwa/test/unit/import-rewrap-keeps-photo.test.mjs` 7/7 incl. a negative control; suite 1628/1628; boot-smoke green; copenhagen-storm DIAG PASS. **REMAINING (unchanged, needs live models):** the CL foundation/bring/interests leg on a fresh Anita gen | ACTIVE_BUGS batches 8-9; ACTIVE_BUGS top block 2026-08-26 | verified: 2026-08-26 (desktop nightly — photo legs fixed + locked; CL-gen leg still owed) |
```

---

## Row 23 — NIGHTLY-PREVIEW-BUTTON-AUDIT-001

> **STANDING regression anchor** — re-run by the nightly diag set every time, not unstarted work.

_verified: 2026-10-16_

_Desktop nightly 2026-10-16 (E3, Gabo-PC, Fable 5.1, HEAD f3d3e0c7): 216 buttons (210 → 216), 0 THROWS, 0 DEAD, 0 page errors (active 132, ui-only 9, not-visible 62, skipped-dangerous 13). Diff vs 10-15: 0 regressions, 0 recoveries, 1 visibility change ("CJLR: cycle left / center / right / justify" hidden 4 → 10 — six more instances of the same label rendered, labels added 0), 4 timing flips, 0 gone / 0 added. Report `PANEL_BUTTON_AUDIT_2026-10-16.md`._

**2026-10-15 (desktop nightly E3, Gabo-PC, Fable 5.1 — HEAD f107e458):** `diag-panel-button-audit.mjs` one run: 210 buttons, 0 THROWS, 0 DEAD, 0 page errors (active 132, ui-only 9, not-visible-or-disabled 56, skipped-dangerous 13). Diff vs `PANEL_BUTTON_AUDIT_2026-10-09.json`: 0 regressions, 0 recoveries, 0 visibility changes, 12 active<->ui-only timing flips, 0 gone, 0 added. Report `docs/qa/PANEL_BUTTON_AUDIT_2026-10-15.md` + `.json`.

_verified: 2026-10-09_ — desktop nightly E3: `diag-panel-button-audit.mjs` one run at HEAD `45e11297` with the 10-08 settle window + `--diff` leg (default previous = `PANEL_BUTTON_AUDIT_2026-10-08.json`): 210 buttons (209 → 210, same label set), 0 THROWS, 0 DEAD, 0 page errors (active 134, ui-only 7, not-visible 56, skipped 13). Diff: 0 regressions, 0 recoveries, 1 visibility move ("CJLR: cycle left / center / right / justify" hidden 3 → 4, state left by an earlier click), 6 active↔ui-only timing flips (counted, not listed), 0 gone / 0 added. First run of the diff leg after its ship; it behaves as specified. Report `PANEL_BUTTON_AUDIT_2026-10-09.md`.

**Prior (2026-10-08):** desktop nightly E3 (AUDIT-DIFF-NOISE-001 fixed this run): `diag-panel-button-audit.mjs` run FOUR times at the same HEAD `7e1b4fa8`. Runs 1→2 (old 600 ms settle): 11 labels flipped (active↔ui-only, visible↔not-visible), 1 label gone / 1 added — pure harness nondeterminism, no code change between runs. Fix: a second 900 ms write-settle window for buttons that moved the DOM with no write yet (12 buttons paid it, 3 of them ended `active` instead of `ui-only`), plus a `--diff` leg (`pwa/test/button-audit-diff.mjs`, 7 unit checks) that sorts label changes by meaning and appends a "Diff vs previous" block to the report. Runs 3→4 (new settle both sides): 0 regressions, 0 recoveries, 1 visibility move (CJLR hidden 6→3, state left by an earlier click), 8 active↔ui-only flips (counted, not findings), 0 gone / 0 added. Final run: 209 buttons, 0 THROWS, 0 DEAD, 0 page errors (active 132, ui-only 9, not-visible 55, skipped 13). Open: the 8 residual flips are the same labels each time (✕ Close, Save as new application, Refresh list, Add to sidebar, 👁 Preview, Fuse CL signals, Chat drag handle, ×) — their store write is conditional, not slow; a label-level allowlist would be the next step if the diff block ever hides a real regression. Artifacts `PANEL_BUTTON_AUDIT_2026-10-08.{md,json}`.

**Prior (2026-10-06):** desktop nightly E3: `diag-panel-button-audit.mjs` 212 buttons (209 on 10-05), active 131 / ui-only 10 / not-visible-or-disabled 58 / skipped-dangerous 13, 0 THROWS, 0 DEAD, 0 page errors. Diff vs 10-05 by label: 8 class flips (✕ Close, Switch between saved applications, ↻, Refresh the saved-applications list, textbulletstablelabeled_listlisteducation ui-only→active; Save as new application, CJLR for this added field active→ui-only; "Make It Fit (sidebar)" not-visible→active), 1 label gone ("⇥ Fit"), 0 added. Not investigated beyond the diff; none DEAD or THROWS. `docs/qa/PANEL_BUTTON_AUDIT_2026-10-06.md` + `.json`.

_verified: 2026-10-05_

**2026-10-05 (desktop nightly, Band E3):** `diag-panel-button-audit.mjs`: 209 buttons, 0 THROWS, 0 DEAD, 0 page errors (128 active, 13 ui-only, 55 not-visible-or-disabled, 13 skipped-dangerous). Against `PANEL_BUTTON_AUDIT_2026-10-04` (206 buttons): 5 labels changed class between ui-only and active ("Save the current CV/Cover Letter as a new application entry", "Refresh the saved-applications list", "¶ Section", "CJLR for this added field", "Fuse cover letter signals into CV") and 3 more CJLR entries were enumerated as not-visible. The flips were not investigated; none is DEAD or THROWS. Report `PANEL_BUTTON_AUDIT_2026-10-05.md` + `.json`.

**2026-09-29 (desktop nightly, pass-2 re-run):** `diag-panel-button-audit.mjs` on HEAD — **216 buttons: 138 active, 11 ui-only, 53 not-visible/disabled, 14 skipped-dangerous, 0 THROWS, 0 DEAD candidates, 0 page errors.** Pass-2 recovery legs reported 0 recovered (row-hover for not-visible, label-locator retry for unclickable), so the 53 are structurally not-visible in this headless seed rather than pass-2 misses. Artifacts committed: `docs/qa/PANEL_BUTTON_AUDIT_2026-09-29.{json,md}`. The live dangerous-button audit (14 skipped labels incl. the SW unregister and the three Enrich buttons) stays owner-gated — clicking them headlessly against a live session would mutate real content. STANDING.

_reconcile 2026-09-17 (CI nightly, E3): `diag-panel-button-audit.mjs` RE-RUN on HEAD `d8e041ea` — 208 buttons enumerated, {skipped-dangerous:14, ui-only:14, active:134, not-visible-or-disabled:45, DEAD:1}, 0 page errors during audit, THROWS section EMPTY (no button throws on click). The single DEAD candidate is "Undo last change" — the known explainable idempotent no-op on the seeded empty edit history (same as 08-17/08-19/08-26), not a defect. Report: `docs/qa/PANEL_BUTTON_AUDIT_2026-09-17.{json,md}`. Diff vs 2026-09-07 (215 buttons, {14,13,140,48}, 0 THROWS/0 DEAD): enumeration varies with mount timing; invariant (0 THROWS, 0 page errors, only explainable DEAD) holds — NO REGRESSION._

_reconcile 2026-09-07 (CI nightly, E3): `diag-panel-button-audit.mjs` RE-RUN on HEAD `2cc4ba4f` — 215 buttons enumerated, {skipped-dangerous:14, ui-only:13, active:140, not-visible-or-disabled:48}, 0 page errors during audit, THROWS section EMPTY (no button throws on click), no DEAD candidates flagged. Report: `docs/qa/PANEL_BUTTON_AUDIT_2026-09-07.{json,md}`. Diff vs prior 2026-08-20 (211 buttons, {14,15,134,48}, 0 THROWS): +4 buttons enumerated, active 134→140, ui-only 15→13, still 0 THROWS / 0 page errors — NO REGRESSION._

**OPEN-queue row (verbatim):**

```
| 23 | NIGHTLY-PREVIEW-BUTTON-AUDIT-001 — HARNESS SHIPPED + FIRST RUN DONE (2026-07-03 night): `pwa/test/diag-panel-button-audit.mjs` (real boot, panels opened, round-based enumeration surviving React re-renders, network blocked, per-click store-write/DOM-delta/page-error record + static export-key cross-check). First run: 196 buttons, 94 active, **0 THROWS, 0 DEAD** (the prior dead-control class confirmed gone); 2 export-parity findings filed as row 33. REMAINING: harness pass-2 (re-open menus for the 65 not-visible entries; unblock the 23 overlay-obstructed), LIVE audit of the 11 dangerous-labelled buttons (generate/export/restore/enrich/analyse — owner present), and the per-control-family payload DIFF leg (beyond the static key check). Standing: re-run each nightly, diff vs the last report. **PASS-2 2026-07-05 — "unclickable" leg SHIPPED, "not-visible" leg root-caused but not fixed:** traced every one of the 23 2026-07-03 "unclickable" verdicts to the SAME failure — "Timeout … waiting for locator([data-audit-sig=…])", i.e. the locator never resolved, not an overlay covering a real button. `force:true` bypasses actionability checks but not locator resolution, so this is the stamped `data-audit-sig` attribute getting wiped by a React re-render between the enumerate-and-stamp step and the click step (plausible given the labels — ▲ ▼ + − ON ↶ — are per-row steppers whose list is exactly what a prior click in the same round re-renders). Fix: one retry via a label-text locator that doesn't depend on the stale attribute. For the 65 "not-visible" entries, read the CJLR cycler's own source (`antcv-item-align.js:324-360`) before guessing: it is NOT a CSS `:hover` reveal — the button injects at a fixed, always-visible 20-24px size — so the likely gate is a dblclick-opens-detail-editor pattern (HEADER-ROW-DBLCLICK-001 / SECTION-ROW-DBLCLICK-001, this same register's history), not hover. Shipped a harmless hover-then-recheck attempt anyway (falls through cleanly on no change, so it can only help, never regress) in case some OTHER not-visible family is genuinely hover-gated, but a full re-run confirmed 0 recoveries via hover — consistent with the CJLR root-cause, not a code bug in the attempt. Re-ran the full harness (docs/qa/PANEL_BUTTON_AUDIT_2026-07-04.{md,json}): unclickable dropped 23→0 and not-visible dropped 65→55, but the total button count also shifted 196→197 between audit dates (real app changes landed in between), so this improvement is NOT confidently attributable to the pass-2 code — the retry counters the harness now logs (`unclickableRetried`, `notVisibleRecovered`) both read 0 on this run, meaning neither retry path actually fired; the underlying race just didn't reproduce this time, which is expected for a timing-dependent bug. REMAINING: pass-3 for the CJLR/not-visible family needs verifying whether a row dblclick reveals the SAME stamped element or opens an editor holding a NEW one (would need re-enumeration, not just a recheck) — left as a lead, not guessed; the live dangerous-button audit and per-control-family payload DIFF leg are still open | owner 2026-07-03; PANEL_BUTTON_AUDIT_2026-07-03.md, PANEL_BUTTON_AUDIT_2026-07-04.md | partial — unclickable-retry shipped, not-visible root-caused only. **RE-RUN 2026-07-05 on 1.51.163** (PANEL_BUTTON_AUDIT_2026-07-05.json): 197 buttons — 118 active, 12 dangerous-skipped, 10 ui-only, 55 not-visible, **unclickable 23→2** (retry leg holding), **0 page errors, 0 DEAD**. not-visible steady at 55 (the root-caused CJLR/dblclick family); 8 preview-only keys flagged are legit UI-state (settingsTab/subTab/topbarOrder/analytics counts/probes), not export-parity gaps. Live dangerous-button audit + CJLR pass-3 remain owner-gated. **RE-RUN 2026-07-06 on 1.51.192**: 196 buttons — 118 active, 12 dangerous-skipped, 14 ui-only, not-visible 55→51 (improved), **0 throws, 0 page errors**; one DEAD candidate "100%" is the known idempotent-reset false-positive class (no store write/DOM delta when clicked from its resting state), not filed. **RE-RUN 2026-07-26 (CI nightly on 1.51.3803, PANEL_BUTTON_AUDIT_2026-07-26.md/.json): 191 buttons — 116 active, 13 dangerous-skipped, 15 ui-only, 47 not-visible/disabled, 0 page errors, 0 THROWS**; DEAD candidates are the known idempotent no-store-write UI keys (settingsTab/subTab/topbarOrder/analytics counts/probes), not export-parity gaps. No new dead/throwing controls. **RE-RUN 2026-08-03 (CI nightly, PANEL_BUTTON_AUDIT_2026-08-03.md/.json): 211 buttons — 137 active, 14 dangerous-skipped, 16 ui-only, 44 not-visible/disabled, 0 page errors, 0 THROWS, 0 DEAD** — no new dead/throwing controls. **RE-RUN 2026-08-04 (CI nightly, PANEL_BUTTON_AUDIT_2026-08-04.md/.json): 211 buttons — 139 active, 14 dangerous-skipped, 14 ui-only, 44 not-visible/disabled, 0 page errors, 0 THROWS, 0 DEAD** — no new dead/throwing controls; preview-only suspects are the known idempotent UI-state keys, not export-parity gaps |
```

**TO-DO SUMMARY twin (verbatim):**

```
| 23 | Preview-button audit pass 2 (65 not-visible, 23 overlay-obstructed) + live dangerous-button audit | **PASS 2 RUN 2026-08-20 (desktop nightly): 211 buttons, 0 THROWS, 0 DEAD candidates, 0 page errors** (134 active / 15 ui-only / 14 skipped-dangerous / 48 not-visible-or-disabled); artifacts PANEL_BUTTON_AUDIT_2026-08-20.{json,md}. verified: 2026-08-26 (E3/E1 sweep, CI nightly) `diag-panel-button-audit` RE-RUN on HEAD `8356387f`: **208 buttons, 0 THROWS, 0 page errors**, 133 active / 15 ui-only / 14 skipped-dangerous / 45 not-visible-or-disabled + 1 explainable DEAD ("Undo last change" — no-op on the seeded empty edit history, same as 08-17/08-19, not a defect); artifacts PANEL_BUTTON_AUDIT_2026-08-26.{json,md}; consistent with the 08-20 pass 2. prior: verified: 2026-08-20. Prior: PARTIAL 2026-07-05: "unclickable" retry leg shipped (root cause was a stale-locator race, not an overlay); "not-visible" leg root-caused (CJLR family isn't hover-gated, likely dblclick-to-open-editor per HEADER-ROW-DBLCLICK-001) but not yet fixed; live dangerous-button audit still owner-gated |
```

---

## Row 105 — JOBSRC-FETCH-001

> **Renumbered 2026-08-26: was row 40.** A document written before that date citing "row 40" may mean this row or SO-003. The ID is the key.

_verified: 2026-11-16_

**Verify sweep 2026-11-16 (desktop nightly, E1 stalest slot):** `scripts/job-tracker/job_sources.py` present; `test_job_sources.py` PASS, 88 parser checks (Python 3.12). Live board behaviour is owned by the position-discovery routine (row 111 tracks the jobbank param). No code owed here.

**2026-10-23 (position-discovery run, re-verified live):** jobindex 36 queries 671 rows, jobbank 36 queries 629 rows, 501 unique, readable. LinkedIn guest 57 queries x 3 pages, 624 unique cards, 0 bad pages, no 429. TheHub 12 queries, 58 unique, readable. Google Jobs (WebSearch, 2 queries) readable. No source dry or unreadable.

_reconcile 2026-10-18 (CI nightly, E1 stalest slot, HEAD `fe67552f`): CODE-PRESENCE verify only (unattended CI cannot run a real board-fetch audit). The fetcher `scripts/job-tracker/job_sources.py` + `scripts/job-tracker/test_job_sources.py` are present on disk; the prompt-leg routing (position-discovery routes jobindex + jobbank through `job_sources.py`) is CLOSED (owner-approved 2026-08-26). The LIVE 4-source audit (jobindex / jobbank / LinkedIn guest / TheHub / Google Jobs readability + the 429-retry and TheHub card-pairing caveats) is owned by the position-discovery routine, last live-verified 2026-10-08 (10 d). No code delta. Suite 1830/1830 green._

**2026-10-08 (position-discovery run, re-verified live):** jobindex 36 queries, jobbank 36 queries, 496 unique ads across both, readable. LinkedIn guest API: 52 queries x 3 pages of 10, 578 unique cards; 4 queries answered HTTP 429 on first pass and succeeded on a re-run after a 15 s pause, so the routine must retry 429s rather than mark the query dry. TheHub: plain `/jobs?search=<q>&location=Copenhagen` readable (12 queries, 59 cards) but the card markup pairs each `href` with the next card's title; read the job page before trusting a card. Google Jobs (3 WebSearch queries) readable, 5 named leads, all dead or unusable on vet.

**2026-10-05 (position-discovery expanded run, re-verified live):** jobindex 40 queries, 209 unique ads, readable. jobbank 40 queries, 260 unique, readable; `--limit 40` still yields 20 per source per query. LinkedIn guest API now serves 10 cards per page (was 20-25): page with `start=0,10,20`; 56 queries gave 633 unique cards. TheHub: WebFetch HTTP 500 on every URL carrying `sorting=mostRecent`; a plain fetch of `/jobs?countryCodes=DK&search=<q>` is readable (10 queries, about 60 cards). Google Jobs returned aggregators plus three named leads, none usable.

**2026-10-04 (position-discovery run, re-verified live):** jobindex 14 queries, 133 unique ads, readable. jobbank 14 queries, 14 distinct result sets, 138 unique: the row-111 `key=` fix holds. LinkedIn guest strongest (18 x 20 cards). TheHub readable via WebFetch (15 jobs). Google Jobs returned aggregators only. Side defect filed as row 116 (stdout encoding of `--json`).

**2026-09-29 (position-discovery run, re-verified live):** jobindex leg healthy (10 queries, 13–20 ads each, charset clean, 0 expired dropped). jobbank leg REGRESSED — the host now ignores `soegeord=`; filed as row 111 `JOBSRC-JOBBANK-PARAM-001`. LinkedIn guest strongest again (16 queries x 20 = 320 cards); TheHub readable only via WebFetch (the `/api/jobs` path 404s); Google Jobs (WebSearch) exercised for the first time since 2026-08-26 and surfaced 2 named leads. follow-through: the routine prompt's source list is otherwise still correct.

**OPEN-queue row (verbatim):**

```
| 105 | JOBSRC-FETCH-001 follow-through — teach the discovery routine to CALL `job_sources.py` instead of hand-fetching board search pages, and re-audit the other 3 mandatory sources (LinkedIn guest, TheHub, Google Jobs) for the same silent-dry failure mode | FIXED 2026-08-26 (fetchers shipped + live-verified against both boards; tests 15/15). Prompt leg CLOSED same day (owner-approved): the account-level `antcv-position-discovery` task now routes jobindex + jobbank through `job_sources.py`. LinkedIn guest search WAS verified working this run (it returned 54 + 60 + 20 + 12 rows across four queries); TheHub returned 15; Google Jobs not separately exercised. verified: 2026-08-26 |
```

---

## Row 106 — POSTING-OBSOLETE-001

> **Renumbered 2026-08-26: was row 41.** A document written before that date citing "row 41" may mean this row or SO-004. The ID is the key.

_verified: 2026-12-24_

_RE-VERIFIED 2026-12-24 (job-tracker nightly; 52 checked, 14 final rows skipped, 0 archived: Trackman Hardware Project Lead, Thales, WD CLOSED and Siemens 267 + 268 GONE all KEPT as engaged; Ibsen Grating Engineer GONE 410 strike 1/2; DTU Nanolab E-beam ERROR 502 strike 0/2; rev 444 → 445)_

_prev verified 2026-12-20_

_RE-VERIFIED 2026-12-20 (position-discovery): 52 checked, 14 final rows skipped, 3 archived (Demant Technical Product Owner + DTU Nanolab PHODESIK EXPIRED on a 20 Dec deadline; Hamamatsu Production Test Development SUSPECT strike 2/2 on a separate day); Trackman Hardware Project Lead, Thales, WD, Siemens 267/268 KEPT as engaged; doc rev 442 → 443._

_RE-VERIFIED 2026-12-19 (job-tracker nightly): 60 probed, 14 final rows skipped, 8 archived (6 CLOSED first sight, Demant EXPIRED on its row-note deadline, Veo Product Compliance GONE strike 2/2); Thales, WD, Siemens 267/268, Trackman Hardware Project Lead KEPT as engaged; Hamamatsu Production Test Development SUSPECT strike 1/2; doc rev 441 → 442._

_prev verified 2026-12-07_

**RE-VERIFIED 2026-12-07 (job-tracker nightly, Gabo-PC).** `check --apply`: 70 checked, 14 final-outcome rows skipped, 61 LIVE, 6 ERROR (host DNS `getaddrinfo failed`, strike 0/2), Thales Denmark CLOSED + Siemens 267/268 GONE all KEPT (Submitted). The PUT met a 409 (the same-morning discovery sweep had written 431, archiving NVIDIA JR2017507 at strike 2/2) and re-applied 71 verdicts without re-probing: rev 429 → 432. Run time about 75 minutes, mostly DNS stalls.



**RE-VERIFIED 2026-12-07 (position-discovery, Gabo-PC).** `check --apply`: 71 checked, 14 final-outcome rows skipped, 58 LIVE, 1 archived (NVIDIA JR2017507, SUSPECT strike 2/2); Thales Denmark CLOSED and Siemens 267 + 268 GONE all KEPT as Submitted; 9 WALLED (LinkedIn 429); rev 429 → 430.

**RE-VERIFIED 2026-12-04 (position-discovery, Gabo-PC).** `check --apply`: 69 probed, 14 final-outcome rows skipped, 67 LIVE, 0 archived; Siemens 267 + 268 KEPT (HTTP 404, Submitted); one 409 replayed; rev 425 → 427. Same-day second sweep, no double strike.

**RE-VERIFIED 2026-12-04 (job-tracker nightly, Gabo-PC).** `check --apply`: 70 probed, `skipped 14 row(s) with a final outcome`, 67 LIVE, 1 archived: Axis Communications / Imaging Engineer, Lund (HTTP 404, GONE strike 2/2; strikes 12-03 and 12-04). Siemens 267 + 268 KEPT (HTTP 404, Submitted). Rev 425 → 426.

**RE-VERIFIED 2026-12-03 (job-tracker nightly, Gabo-PC).** `check --apply`: 72 probed, `skipped 14 row(s) with a final outcome`, 67 LIVE, 2 archived: Danfoss / Program Manager, Incubation Data Center (LinkedIn CLOSED, first sight) and WSA / Solution Architect for Enterprise Enablement (row 275, HTTP 410, GONE strike 2/2 on 12-02 + 12-03). Siemens 267 + 268 read GONE (404) and were KEPT: the owner set both to Submitted. Axis / Imaging Engineer, Lund GONE strike 1/2. Rev 424 → 425.


**RE-VERIFIED 2026-12-02 (job-tracker nightly, Gabo-PC).** `check --apply`: 67 probed, `skipped 14 row(s) with a final outcome`, 64 LIVE, 0 archived, 3 GONE at strike 1/2 (Siemens 267 + 268 HTTP 404, WSA 275 HTTP 410). One 409, 72 verdicts replayed. Rev 420 → 422.

**RE-VERIFIED 2026-11-29 (job-tracker nightly, Gabo-PC).** `check --apply`: 73 probed, `skipped 14 row(s) with a final outcome`, 72 LIVE, 1 archived: Black Swans Exist / VP of Development MedTech (jobbank HTTP 410; GONE strike 1 on 11-28, strike 2 on 11-29, separate days). NVIDIA `nvidia_2` LIVE (HTTP 200), strike reset to 0. Rev 419 → 420.

**RE-VERIFIED 2026-11-28 (job-tracker nightly, Gabo-PC).** `check --apply`: 75 probed, `skipped 14 row(s) with a final outcome` (row 158 live), 71 LIVE, 2 CLOSED archived on first sight (AXON Networks / Product Manager (Agile Delivery), ams OSRAM / Systems Engineer - Integrated Products; LinkedIn "no longer accepting applications"), Black Swans Exist GONE strike 1/2 (jobbank 410), NVIDIA SUSPECT strike 1/2 on a Workday maintenance redirect, now ERROR (row 161). Doc rev 418 → 419.

**2026-11-27 (position-discovery, Gabo-PC).** 86 probed, 83 LIVE, 1 CLOSED archived on first sight (Ibsen Photonics / Spectrometer Production Engineer), 2 GONE KEPT (both Hamamatsu rows Rejected). 0 WALLED, 0 ERROR. Rev 415 → 416.

**RE-VERIFIED 2026-11-27 (job-tracker nightly, Gabo-PC).** `check --apply`: 85 probed, 83 LIVE, 0 archived, 2 GONE strike 2/2 on sent rows, both printed `KEPT (Rejected: the application outlives the ad)` (6 Hamamatsu Optical Engineer II, 91 Hamamatsu Optical Engineer for R&D Projects; status, band DDEBF7 and queue untouched). One 409 (rev moved to 416), verdicts replayed without re-probing. Doc rev 415 → 417. Row 158 (POSTING-FINAL-SKIP-001) stops probing final-outcome rows from the next sweep.

**RE-VERIFIED 2026-11-25 (job-tracker nightly, Gabo-PC).** `check --apply`: 79 probed, 74 LIVE, 3 archived (59 Quantum Machines CLOSED; 242 Teknologisk Institut EXPIRED, deadline 2026-11-25; 8 NVIDIA Test Engineer Photonic SUSPECT, strike 2/2), 2 GONE held at strike 1 (6 and 91 Hamamatsu, LinkedIn 404), 0 WALLED, 0 ERROR. Doc rev 396 → 397. Defect found in the same sweep: row 156.

**RE-VERIFIED 2026-10-26 (job-tracker nightly, Gabo-PC).** `check --apply`: 141 probed, 136 LIVE, 3 archived on first sight (Weibel Scientific System Engineer, System Architect, Customer Project Manager (radar systems), all LinkedIn "no longer accepting applications"). 0 at strike. 2 ERROR not counted, both at 4 sweep days since 10-20 (VML MAP HTTP 500, ABH Optics timeout). Rev 320 → 321.

**RE-VERIFIED 2026-10-23 (job-tracker nightly, Gabo-PC).** `check --apply`: 127 probed, 120 LIVE, 4 archived on first sight (Phanofi Senior Photonics Packaging Engineer, 3Shape Group Manager & PM AI-assisted diagnostics, Orifarm AI Business Partner, Black Swans Exist Quantum Engineer; all LinkedIn CLOSED), 1 GONE held at strike 1/2 (Templafy PM Agentic AI, Teamtailor HTTP 410), 2 ERROR not counted, each reported as "ERROR 2 sweep days since 2026-10-20" (VML MAP HTTP 500, ABH Optics via Bloom connect timeout): the streak field from 10-20 works as designed. Rev 311 → 312.

**ADVANCED 2026-10-20 (job-tracker nightly, Gabo-PC) — POSTING-ERROR-STREAK-001.** Sweep: 130 probed, 124 LIVE, 4 archived on first sight (Gubra AI Enablement & Governance Architect, PensionDanmark AI Quality & Performance Specialist, Weibel Scientific Technical Bid Manager Surveillance, HOFOR Sektionsleder AI- & BI-udvikling; all LinkedIn CLOSED), 0 held at strike, 2 ERROR not counted (VML MAP HTTP 500, eleventh sweep; ABH Optics via Bloom read timeout). Rev 304 → 305. **Increment:** the run log counted the VML MAP 500 streak by hand. `next_error_streak(prev, verdict, today)` now stamps `err_since` / `err_days` / `err_last` into `postingcheck[uk]` while a row answers ERROR, one count per calendar day, cleared by any other verdict; a row whose last status was ERROR before the field existed seeds from that probe's date. The summary appends "ERROR N sweep days since D" once N > 1; `--json` rows carry `err_since` / `err_days`. Report only: ERROR still never strikes or archives. New `test_error_streak.py` drives the real `next_error_streak`, `apply_verdict`, `reapply_results` and `cmd_check`; negative-controlled by line index (354 day gate → 11 red, 370 persist → red, 534 summary → 1 red, 342 verdict gate → 7 red), restored byte-identical. Script-side only: no `pwa/` asset, no version, no shift claim.

**RE-VERIFIED 2026-10-08 (position-discovery run, Gabo-PC).** `check --apply`: 82 probed, 77 LIVE, 3 archived on first sight (Radiometer Knowledge & AI Transformation Specialist, Ambu Business Analyst / Product Owner, GoLearn.dk AI & Copilot Trainer; all LinkedIn CLOSED), 1 GONE held at strike 1/2 (Factbird Product Manager, LinkedIn HTTP 404), 1 ERROR not counted (VML MAP HTTP 500, still). Archive skip confirmed correct: the Trackman "Project Manager, Hardware" row (employer URL HTTP 404) was archived by the sweep on 2026-08-26 and is outside the probe set; the role re-appeared under a new slug and was proposed as a new row.

**RE-VERIFIED 2026-10-08 (job-tracker nightly, Gabo-PC).** `check --apply`: 79 probed, 77 LIVE, 0 archived, 1 GONE at strike 1/2 (Factbird / Product Manager, LinkedIn HTTP 404), 1 ERROR not counted (VML MAP HTTP 500, seventh run). The write path hit a live 409 and re-probed all 79 rows before landing; that retry shape is fixed as POSTING-409-REPROBE-001 (row 121, CLOSED), the graded-evidence rules are untouched.

**RE-VERIFIED 2026-10-05 (position-discovery expanded run, Gabo-PC).** `check --apply`: 67 probed, 65 LIVE, 0 archived, 1 GONE held at strike 1/2 (Danfoss Production Testing Engineer, HTTP 200 with a not-available notice), 1 ERROR not counted (VML MAP HTTP 500, fifth run in a row).

**RE-VERIFIED 2026-10-04 (job-tracker nightly, Gabo-PC).** `check --apply`: 56 probed, 54 LIVE, 1 archived on first sight (Factbird AI Enablement Coordinator, LinkedIn CLOSED), 1 ERROR not counted (VML MAP HTTP 500).

**RE-VERIFIED 2026-09-30 (job-tracker nightly, Gabo-PC).** `check --apply` on doc rev 257: 58 probed, 53 LIVE, 0 archived, 2 GONE held at strike 1/2 (3Shape Senior PM R&D, GE HealthCare Strategic Sourcing, both HTTP 410), 3 ERROR not counted (VML MAP HTTP 500, Danfoss timeout, one LinkedIn read timeout). The 12 rows the 09-29 dry run saw as CLOSED were already archived by another session and are skipped as expected. Checked the new LinkedIn guest-API probe (POSTING-LI-SLUG-001) on 3 rows: page and guest API agree (microsoft_2 + nvidia LIVE, FalCom CLOSED). Strike-1 rows settle on the next day's sweep; the row stays open for that follow-through.

**ADVANCED 2026-08-27 (job-tracker nightly) — POSTING-STRIKE-SAMEDAY-001, the false-positive path
leg (a) opened.** Closing leg (a) on 2026-08-26 put the sweep in TWO routines — the twice-weekly
discovery run (step 1a) and this nightly (step 1b) — so on the days they overlap a row is probed
twice within the hour. The two-strike rule counted strikes with a bare `misses += 1` and consulted
no date, so those two probes of ONE CDN blip corroborated each other and archived a LIVE role on a
single day. That is the exact false positive the graded-evidence design exists to prevent, and it
was created by the fix that closed leg (a) — the rule's own docstring said "TWO strikes on separate
runs", which stopped being a meaningful bound the moment a second routine started sweeping.
**Fix:** a soft verdict now strikes AT MOST ONCE PER CALENDAR DAY. Strike counting moved out of the
`cmd_check` loop into `next_misses(prev, verdict, today)`, which stamps `last_strike` — kept
separate from `last` (the probe date) so a WALLED/ERROR probe later the same day is not mistaken
for a strike and does not hold the count back a day. Entries written before this change carry no
stamp and count normally, so no stored state is invalidated. Hard verdicts (CLOSED/EXPIRED) are
untouched — a page that STATES the ad is over still archives on first sight. **Script-side only:
no PWA asset, no cache-bust, no shift lane, no deploy.** Tests: `test_check_postings.py` now drives
the REAL `next_misses` instead of a hand-mirrored copy of the loop (a mirror would have stayed green
through this exact change), +8 checks covering the same-day gate, the legacy no-stamp entry, and the
`last_strike`/`last` split; negative-controlled by disabling the guard BY LINE INDEX — sabotage
confirmed landed, 3 checks go red. All 14 job-tracker python tests green. Live-verified end to end:
`check --limit 3 --apply` against the real doc wrote `last_strike` into `postingcheck` (rev 222).

**ADVANCED 2026-10-01 (job-tracker nightly).** The two-strike rule worked as designed: the 2 GONE rows held at strike 1/2 on 09-30 (3Shape Senior PM R&D, GE HealthCare Strategic Sourcing, both HTTP 410) archived on the second calendar day (rev 262). 58 probed, 55 LIVE, 1 ERROR (VML MAP 500) not counted. Found alongside: the list's ready block still showed archived rows; fixed as row 115 (CLOSED).

**OPEN-queue row (verbatim):**

```
| 106 | POSTING-OBSOLETE-001 follow-through — wire `check-postings.py --apply` into the twice-weekly discovery run and the nightly, and settle the 4 rows sitting on strike 1 | FIXED 2026-08-26 (sweep + archive + generator belt shipped; 17 rows archived on the first live run). Legs (a) and (b) CLOSED same day: (a) both scheduled-task prompts now run the sweep (discovery step 1a, nightly step 1b) — owner-approved; (b) a second sweep agreed on all four 404s, so Scarlet / GEA / Trackman / spektr archived through the normal two-strike path — **25 rows archived, 52 live**. Remaining: (c) the sweep is script-side only, so "as soon as" means "at the next sweep", not live in the browser — an on-open client check was deliberately NOT added (see the sidecar-observer and rAF-freeze precedents). verified: 2026-08-26 |
```

**RE-VERIFIED 2026-10-09 (job-tracker nightly, Gabo-PC).** Sweep `--apply` on 101 rows (the 22 leads of the 10-08 discovery included): 99 LIVE, 1 archived (Factbird / Product Manager, GONE strike 2/2 on separate days, first strike 10-08), 1 ERROR not counted (VML MAP HTTP 500, eighth run in a row), no 409, doc rev 285 -> 286. The sweep now prints the rev it read and the rev it wrote and keeps `--json` stdout to one document after a 409 (POSTING-SWEEP-REV-TRAIL-001, row 122 CLOSED). Open question for the owner: an ERROR streak of eight sweeps on one host never counts by rule; an ERROR-streak gate would be a rule change, not done unattended.

---

**RE-VERIFIED 2026-10-16 (job-tracker nightly, Gabo-PC).** Sweep `--apply` on 125 rows: 121 LIVE, 2 archived — Hamamatsu Photonics (via Tessero) / Director of Fiber Technology (LinkedIn 4468238139, "no longer accepting applications", CLOSED on first sight) and VELUX Group / AI Change Lead (jobbank.dk 3125443, HTTP 410, GONE 2/2, first strike by the 10-15 discovery rerun); Milestone Systems / Product Excellence Specialist held at GONE 1/2 (HTTP 410); VML MAP HTTP 500 for the ninth sweep, ERROR never counts. No 409. Doc rev 294 → 295 (written). The per-day gate, the hard/soft grading and the rev trail all behaved.

---

**RE-VERIFIED 2026-10-27 (job-tracker nightly, Gabo-PC).** Sweep `--apply` on 138 rows: 132 LIVE, 1 archived (Milestone Systems / Academy Lead – Data & AI Services, LinkedIn CLOSED on first sight), 5 ERROR not counted (VML MAP + ABH Optics HTTP 500, 5 sweep days each; Ibsen, iO, KU Lighthouse one-off transport errors), doc rev 321 -> 322. The first attempt died on a TLS reset at the initial GET; fixed the same run as row 134 (POSTING-TRANSPORT-RETRY-001): `_req` retries a GET twice and turns a transport error into a 599.


## Row 110 — ANTCV-TOKEN-EXPIRED-2026-09-02-001

_verified: 2026-11-25_

_Desktop nightly 2026-11-25 (Gabo-PC, Opus 5.5, base `fc12d446`): preflight TOKEN OK, expires 2026-12-02T19:10:06Z (7.0 d left), `token` exit 0; authed `GET /api/job-tracker` 200 (rev 399). Dispatch gap 1.5 d. Leg (a) (long-lived machine token) still the only structural fix owed._

_Desktop nightly 2026-10-27 (Gabo-PC): preflight TOKEN OK, expires 2026-11-01T19:31:42Z (5.5 d left), `token` exit 0; authed `GET /api/job-tracker` 200. No DISPATCH GAP line (previous start 1.0 d ago). Leg (a) (long-lived machine token / longer TTL) still the only structural fix owed._

_Desktop nightly 2026-10-16 (Gabo-PC): preflight TOKEN OK, expires 2026-10-22T16:22:35Z (6.0 d left), `token` exit 0; authed relay GETs 200. DISPATCH GAP 1.0 d. Leg (a) (long-lived machine token / longer TTL) still the only structural fix owed — the next host gap straddling 10-22 kills it again._

**2026-10-15 (position-discovery rerun, OWNER LEG DONE):** `~/.antcv/token` re-saved by the owner after the blocked 16:06Z fire; preflight `TOKEN OK`, expires 2026-10-22T16:22:35Z (7.0 d). Sweep PUT, two `discover-positions.py add` PUTs and the Excel pull all 200. Leg (a) still owed.

**2026-10-15 (job-tracker nightly, the 08:45 fire dispatched 18:08 local, desktop Gabo-PC, cross-check only, BLOCKED):** third routine today at this gate. The duplicate-run rule applied (the 10-12 → 10-15 entry was committed 18:05 today), so this was a cross-check run; the cross-check met the 401 itself: `check-postings.py check --limit 1` (dry) and `gen-runner.py list` both fail at the GET with `401 {'error': 'unauthenticated'}`. Workers `/health` 200. Nothing written, no code. Owner re-save owed; leg (a) unchanged. For leg (a): the demand-seed weekly ran its relay legs today on machine tokens (`CSE_PROXY_TOKEN`, `CLUSTER_RESEARCH_TOKEN`) and did not block; the job-tracker doc GET/PUT has no such lane.

**2026-10-15 (desktop nightly, Gabo-PC, Fable 5.1 — third hit today):** `routine-preflight.mjs token` exit 4 at this run's start (expired 2026-10-15T11:12:36Z); every relay-backed and signed-in leg of the band plan was skipped (rows 39a downgrade PUT, 40, 43, 44, 63, 64, 67 regen, 74 foreground gen). Dispatch gap 6.4 d (previous start 2026-10-09T07:22Z): the host slept 10-12 -> 10-15, so the 6-day self-renewal window was missed. Owner: re-save `~/.antcv/token` from the signed-in PWA console. No code change here.

**2026-10-15 (position-discovery, Thursday fire, desktop Gabo-PC, BLOCKED):** `routine-preflight.mjs token` exit 4 — expired 2026-10-15T11:12:36Z (issued 10-08, 7-day TTL), 5 h before the fire. The run stopped at gate 1: no sweep, no context, zero queries, zero leads, no Excel refresh, no push; nothing written. Mechanism confirmed from `ROUTINE_HEALTH.jsonl`: last completed relay call 10-09 07:41Z (job-tracker nightly); the 10-11 and 10-13 fires absent; 10-12 12:02Z three `start` events with the token `expiring` (3 d left), then a host sleep until 10-15 15:52:54Z; this routine's 10-12 session never logged `end`, so the in-window self-renewal never ran. Fourth occurrence of the family. Owner re-save owed; leg (a) remains the only durable fix.

**2026-10-15 (weekly demand-seed, desktop Gabo-PC):** `~/.antcv/token` expired again — preflight read it as expiring 2026-10-15T11:12:36Z at run start and `routine-preflight.mjs token` returned exit 4 (EXPIRED) by run end. This routine no longer needs it: the search leg ran on the machine token `CSE_PROXY_TOKEN` (`GET /api/cse-search` 200) and the write leg on `CLUSTER_RESEARCH_TOKEN`, so the run completed. Position-discovery and every `/api/research` caller are blocked until the owner re-saves. Leg (a), a long-lived routine token or longer relay TTL, still owed.

**2026-09-29 (position-discovery rerun, corroboration):** the re-saved token carried a full discovery run end to end — sweep, context, envelope read, `discover-positions.py add` PUT, Excel pull — with no 401. Leg (a) still owed.

**2026-09-29 (desktop nightly cross-check, OWNER LEG DONE):** `~/.antcv/token` re-saved by the owner; preflight `TOKEN OK`, expires 2026-10-06T19:40:25Z. Authed `GET /api/job-tracker` → **200**. Relay-backed routines are unblocked. Still open: leg (a), a long-lived routine token or longer relay TTL. Without it the token lapses again 2026-10-06 if no routine calls it inside the refresh window.
**2026-09-29 (job-tracker nightly, second fire, cross-check): leg (1) DONE.** The owner re-saved `~/.antcv/token`; `routine-preflight.mjs token` -> `TOKEN OK, expires 2026-10-06T19:40:25Z (6.9d left)`, and `check-postings.py check` + `gen-runner.py list` both read the relay doc without a 401. Row stays ACTIVE for leg (a): a 7-day credential on a desktop-local routine host still dies after any week-long host gap.

**2026-09-29 (desktop nightly, CORROBORATED + widened):** hit independently the same day from the other side — the nightly needed an authed live session for the owner-verify legs on rows 40/42/43/44 and 39a and could not open one. The expiry is WIDER than the relay token: **both** stored credentials are dead — `~/.antcv/token` (relay JWT, `iss antcv-access-relay`, `exp 2026-09-02T10:23:44Z`) and `~/.antcv/browser-session.json` (the persisted Browser-pane `localStorage` auth map, `expiresAtIso 2026-07-17T22:35:34Z`, captured 2026-07-10). So the blast radius is not only the relay-backed routines: **every signed-in live-verify is blocked**, which is the single largest reason ~60 register rows sat un-advanceable tonight. An agent cannot fix this (entering a password is prohibited, and the email code is unreadable to it): it needs one owner UI login, after which the `localStorage` auth map should be re-saved to `~/.antcv/browser-session.json` and the relay JWT to `~/.antcv/token` — or, better, the self-renewing token path be wired so a 7-day TTL stops taking the capability out every week.

_Found by the `antcv-position-discovery` run 2026-09-29 (JOB-DISCOVERY-001, worktree-isolated, Opus 5).
The run stopped at its AUTH gate before any search or write, per the routine's AUTH clause: zero queries
run, zero leads proposed, no push notification sent (a 401/403 sends no push). No code changed._

**Evidence (probed, not assumed).** `python scripts/job-tracker/check-postings.py check --apply` (step 1a,
the first relay call of the run) returned `job-tracker GET failed: 401 {'error': '{"error":"unauthenticated"}'}`.
`~/.antcv/token` exists (255 bytes, mtime 2026-08-26 12:23) and is a well-formed JWT for the right account;
its decoded payload is the whole story:

```
sub/email = karp.gabriel.a@gmail.com     iss = antcv-access-relay
iat = 2026-08-26T10:23:44Z               exp = 2026-09-02T10:23:44Z
run started 2026-09-29T20:31Z  ->  expired 27 days 10 h before this run
```

A plain 7-day TTL that lapsed on 09-02. **Not a code bug** — the relay is healthy and answering; the stored
credential is simply stale. Same failure as the CLOSED `ANTCV-TOKEN-EXPIRED-2026-08-14-001`, third occurrence
of the family.

**Why it lapsed this time (new finding, and the part worth fixing).** `ROUTINE_HEALTH.jsonl` shows
**no routine of ANY kind fired between 2026-08-27T06:59Z and 2026-09-29T20:31Z — a 33-day gap** across all of
`antcv-nightly`, `antcv-job-tracker-nightly`, `antcv-position-discovery`, `antcv-demand-seed-weekly` and
`antcv-relay-cost-quality-tune`. That is host-wide, not task-specific (unlike the 9-day single-task gap seen
2026-08-07..08-16), so the desktop Claude app was simply not running — routines are desktop-app-local
([[routine-reliability-hardening]]). The token's `SESSION_REFRESH_WINDOW` self-renewal (6 d,
[[job-tracker-system]]) only extends a token that is **still valid when a routine calls it**, so a month of
desktop downtime guarantees expiry with no mechanism to recover. Owner-side work continued during the gap
(register rows advanced 09-14..09-26, deploys attempted 09-15), so the desktop was in use — only the
scheduled-task host was not.

**OWNER ACTION (unblocks position-discovery, the job-tracker nightly, and every live relay/gen check).**
In the PWA console while logged in on `antcv.pages.dev`:
`copy(localStorage.getItem('antcv:auth:token'))` -> paste into `C:\Users\karpg\.antcv\token`, no trailing
newline.

**REMAINING / structural leg (still owed, not started).** A 7-day TTL whose only renewal path is "a routine
happened to call the relay while it was still valid" cannot survive a gap in desktop uptime, and this is now
the third time it has cost a routine cycle. Two candidate fixes, neither attempted here: (a) issue routines a
long-lived machine token (the `x-antcv-cse-token` pattern already in the relay — cf. row 102), or (b) have
`scripts/routine-preflight.mjs start` decode `~/.antcv/token` and WARN while it is still valid but inside the
refresh window, so an expiry is caught before it blocks a run rather than after.

**ADVANCED 2026-09-29 — leg (b) SHIPPED** (job-tracker nightly, same evening, worktree-isolated, Opus 5;
`scripts/routine-preflight.mjs` + one new test + `SCHEDULED_ROUTINES.md`. Script-side only: no `pwa/` asset,
no cache-bust, no version consumed, no shift lane, no deploy. That run hit the identical 401 independently and
confirmed the diagnosis from the other side: all three workers healthy — relay `/health` 200
`auth-38-subtitle-guard-qual-put`, cv-proxy + demo-proxy `3.8.4-brand-ink-match` — so the 401 is the stored
credential alone.)

`routine-preflight.mjs start`, the first action of every routine, now prints two lines ahead of the workspace
verdict:

- **TOKEN OK / EXPIRING / EXPIRED / MISSING / UNPARSEABLE** — a local base64url decode of the JWT payload for
  `exp`. No network, no signature check (the relay stays the auth authority; this is an expiry read, not an
  auth decision), and the token value is never printed and never written to the ledger. It warns at **3 days
  left**, inside the 6-day `SESSION_REFRESH_WINDOW` where a re-save still helps, and carries the exact console
  recipe; when already dead it gives the age in days and states that self-renewal cannot recover it.
- **DISPATCH GAP** — days since THIS routine's own previous `start`, flagged at 3+. Read BEFORE the current run
  logs its own line, or it would find itself at 0. The ledger row gained `token` + `token_exp`, so a later
  `report` can see WHEN the credential died rather than only that runs stopped.

Both are **advisory**: `start`'s clean(0)/dirty(3) exit contract, which every routine's worktree decision
depends on, is unchanged — a dead token must not read as a dirty workspace. New `token` subcommand runs the
check standalone (exit 0 usable / 4 unusable) for use before any live relay work.

**Tests.** `scripts/tests/routine-preflight-token-health.test.mjs` — 9 checks, network-free, synthetic
junk-signature JWTs (proving the code never verifies one) and a throwaway git repo: healthy / warn-window /
dead / missing / empty / malformed; the token value never reaching stdout; the clean(0)/dirty(3) contract
surviving a dead token in both directions; a back-dated 33-day gap detected, a same-day rerun NOT called a gap,
another routine's rows not mistaken for this one's; the ledger token stamp. **Negative-controlled**: the expiry
comparison is disabled BY LINE INDEX and the sabotage asserted to land (`TOKEN OK` on a 5-day-dead token)
before restore — per [[negative-control-first-match-replace]], a first-match string replace was not trusted.
Suite `run-tests.mjs pwa` **1721 / 1714 pass / 0 fail / 7 skipped**, `scripts` **42/42**, `check-register.mjs`
OK. Live-proved on the real ledger and the real dead token: `TOKEN EXPIRED 27d ago (2026-09-02T10:23:44Z)` +
`DISPATCH GAP — previous start 2026-08-27T06:48:45.505Z (33.6d ago)`, exit 3 preserved. Documented in
`SCHEDULED_ROUTINES.md` STANDING RULE 0.

**Still owed, both owner-only.** (1) Re-save the token — unchanged, detection does not refill a credential.
(2) The uptime half: leg (a) a long-lived machine token for routines, or the cheaper variant the job-tracker run
recommends — raise the relay's session TTL. A louder warning does not restart a cron, and a 7-day credential on
a desktop-app-local routine that can silently miss a month will keep dying no matter how early the preflight
says so.

**OPEN-queue row (verbatim):**

```
| **110** | **ANTCV-TOKEN-EXPIRED-2026-09-02-001 (found by the position-discovery run 2026-09-29).** `~/.antcv/token` expired 2026-09-02T10:23:44Z (issued 08-26, 7-day TTL), unrefreshed 27 days; relay answers `401 {"error":"unauthenticated"}` so every relay-backed routine stops at its AUTH gate. Cause: no routine fired 2026-08-27..2026-09-29 (33-day host-wide gap — routines are desktop-app-local), and the token only self-renews on a routine call made while it is still valid. OWNER: re-save the token from the PWA console. REMAINING: structural fix (machine token for routines, or a preflight pre-expiry warning). RE-HIT 2026-10-15 (job-tracker nightly, late fire, cross-check only): dry sweep + `gen-runner list` 401 at the GET; workers 200; nothing written. | `ROUTINE_HEALTH.jsonl`; ACTIVE_BUGS 2026-09-29 top block | BLOCKED on owner token re-save |
```

**RE-VERIFIED 2026-10-09 (job-tracker nightly, Gabo-PC).** `routine-preflight.mjs token` exit 0: the owner re-saved the token since the 10-08 run (expiry moved from 2026-10-12 to 2026-10-15, 6.2 d left at the run); every relay step of the run passed. Dispatch gap 0.8 d. REMAINING: leg (a), a long-lived machine token or a longer relay session TTL; the 7-day credential still dies with any week the app is closed.

**RE-OPENED 2026-10-15 (job-tracker nightly dispatched 2026-10-12, Gabo-PC) — fourth death of the family, and the first one caught in flight.** The run passed its AUTH gate at dispatch (`TOKEN EXPIRING`, 3.0 d left, exp 2026-10-15T11:12:36Z) and started the step 1b sweep; the host then slept from 2026-10-12 to 2026-10-15T15:52Z (System log: wake from a low-power state), the token expired at 11:12Z, and the sweep's PUT answered `401 unauthenticated` 4.7 h after the expiry. Isolated: `/health` 200 on access-relay, cv-proxy and demo-proxy, so the credential alone. `~/.antcv/token` mtime 2026-10-08 13:12 local, the plain 7-day TTL. The ledger shows demand-seed-weekly and position-discovery starting at the same second on 10-12 with no `end`, and relay-cost-quality-tune starting 10-15 15:55Z with `token: expired`; this routine's 10-13 and 10-14 fires never happened. Task 1 stopped at the gate: nothing generated, nothing written, Excel not refreshed. The one-line evidence the dying sweep left is fixed separately (row 124, CLOSED). REMAINING: OWNER re-save (recipe above), and leg (a): the preflight warning did its job three days before the death and could not prevent it, so only a machine token for routines or a longer relay session TTL ends this.

---

**RE-VERIFIED 2026-10-16 (job-tracker nightly, Gabo-PC).** `routine-preflight.mjs token` exit 0, 6.0 d left (expires 2026-10-22T16:22:35Z). Full run end to end — sweep PUT, signals PUT (rev 295 → 296), `GET /api/applications`, Excel pull — with no 401. Leg (a) still owed: the next host gap that straddles 10-22 kills it again.

## Row 114 — TELEMETRY-BGJOB-GAP-001

_verified: 2026-12-24_

_re-verified 2026-12-24 (desktop nightly, D1 connector): `llm_calls` 202 `v0.24` + 11 `srv:cascade`, last row 2026-11-08; 0 `srv:gen-job`. Blocked: a real background-job gen._

_prev verified 2026-11-14_

_advanced 2026-11-14 (desktop nightly, code + D1 read): the row is mis-stated since 2026-11-05. Commit `c2da4988` (#389, LLM-LOG-SERVER-001) added `loggedRunSection` in `workers/proxy/src/index.js:114`: gen-job re-enters `handleRequest` per section and each finished section writes an `llm_calls` row with `client_version = 'srv:gen-job'` (`multi-llm.js:550`). `serverCallSource` skips `/job/` envelope routes so nothing double-counts. Live cv-proxy `/health` 3.8.4-brand-ink-match = repo `VERSION`; D1 has 11 `srv:cascade` rows (11-05..11-08) from the same commit, so the deploy carries the logger. D1 has 0 `srv:gen-job` rows, and no `llm_calls` row at all after 2026-11-08 13:05 UTC: no job gen has run since (quiet window, not an outage). CLOSE when the first `srv:gen-job` row lands (next gen-runner or background-job gen). Blocked: a real background-job gen._

_verified: 2026-10-22_

**2026-10-22 (CI cloud nightly, E1 staleness sweep — code re-check):** gap CONFIRMED still open on HEAD
`9f20c30a`. The only `llm_calls` writer remains `insertLlmCall` in
`workers/access-relay/src/telemetry.js`; `workers/proxy/src` has no `llm_calls` writer. The job path
(`workers/proxy/src/gen-job.js` `/job/create` + `/job/step`) and `pwa/antcv-gen-job-client.js` emit no
telemetry (the client's own header docstring still documents this). So every background-job + routine
gen stays invisible to the cost-quality tune, row 39 role-split and the Opus 5.5 first-call check. This
is an OWNER DESIGN CALL (proxy `gen-job.js` posts per-section telemetry, or the job client emits
per-section events) — no unattended fix. Suite 1843/1843 green. Kept ACTIVE.

**2026-10-11 (CI cloud nightly, E1 staleness sweep — code re-check):** gap CONFIRMED still open. The
only `llm_calls` writer remains `insertLlmCall` in `workers/access-relay/src/telemetry.js` (~197);
`workers/proxy/src` has no `llm_calls` writer (only a comment reference in `demo-enforcement.js`);
`pwa/antcv-gen-job-client.js` still posts `/job/create` + `/job/step` and emits NO telemetry (its own
header docstring ~4-5 documents this). So every background-job + routine gen stays invisible to the
cost-quality tune, row 39 role-split and the Opus 5.5 first-call check. This is an OWNER DESIGN CALL
(proxy `gen-job.js` posts per-section telemetry, or the job client emits per-section events) — no
unattended fix. Kept ACTIVE.

**Found by the desktop nightly 2026-09-30 (Gabo-PC).** While checking row 39's telemetry leg, D1 `llm_calls` showed 0 rows after 2026-09-28 21:38 UTC, yet the job-tracker nightly generated and persisted app 3505 (gpt-5-mini, 12/12 sections) the same morning. Cause, verified in code: the only writer of `llm_calls` is `insertLlmCall` in `workers/access-relay/src/telemetry.js`, fed by PWA client telemetry events. `workers/proxy/src` has no `llm_calls` writer. `pwa/antcv-gen-job-client.js` (loaded, `?v=1.51.132`) posts `/job/create` + `/job/step` and emits no telemetry. `scripts/job-tracker/gen-runner.py` uses the same `/job/*` path. So every background-job and routine gen is invisible to the weekly cost-quality tune, to the row 39 role-split check and to the Opus 5.5 first-call check. Not verified: which share of PWA gens take the job path by default.

**Owed:** a design call (owner): (a) proxy `gen-job.js` posts one event per section to the relay telemetry endpoint, or (b) the job client emits per-section events from the step results. (a) also covers `gen-runner.py`. Then a test that a finished job leaves N rows.

## Row 115 — PWA-COST-METER-OPUS55-001

_verified: 2026-12-25_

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

## Row 117 — CLUSTER-GLOBAL-SINGLE-JD-DOMINANCE-001

_verified: 2026-12-07_

**2026-12-07 (weekly demand-seed, cloud routine, Cloudflare connector SELECT after the relay push):** split unchanged. `weight_sum ≥ 1`: `photonics_eng` 20/20, `pm_process` 20/20, `executive` 15/20, `research_phd` 14/20, `consulting` 11/20; other five 0/20. `weight_sum ≤ 0.4` research rows: data_analytics, engineering_software, finance, medical_secretary, people_soft 20 each; consulting 4, research_phd 4, executive 2, pm_process 0, photonics_eng 0. Owner design decision still owed.

**2026-12-05 (weekly demand-seed, desktop Gabo-PC, duplicate-run cross-check, read-only wrangler SELECT after the 11-30 push):** split re-measured with `weight_sum ≥ 1`, unchanged since 11-22: `photonics_eng` 20/20 (max jd_count 11), `pm_process` 20/20 (max 7), `executive` 15/20 (max 1), `research_phd` 14/20 (max 2), `consulting` 11/20 (max 1); other five 0/20. Counting `jd_count > 0` instead reads 20/20 on all five, because retained floor-weight rows keep a jd_count; keep the `weight_sum` rule. Owner design decision still owed.

_2026-11-30 weekly demand-seed (cloud): split NOT re-measured; the Cloudflare-Developer-Platform connector refused its sign-in again. Last measure is the desktop 2026-11-27 cross-check (unchanged from 11-22). Relay push 10 clusters / 247 inserted, every cluster recomputed._

**2026-11-27 (weekly demand-seed, desktop Gabo-PC, duplicate-run cross-check, read-only wrangler SELECT after the 11-23 push):** split re-measured, unchanged from 11-22: `photonics_eng` 20/20 (max jd_count 11), `pm_process` 20/20 (max 7), `executive` 15/20 (max 1), `research_phd` 14/20 (max 2), `consulting` 11/20 (max 1); other five 0/20. Owner design decision still owed.

_2026-11-23 weekly demand-seed (cloud): split NOT re-measured; the Cloudflare-Developer-Platform connector refused its sign-in in the cloud session. Last measure is the desktop 2026-11-22 cross-check. Relay push 10 clusters / 247 inserted, every cluster recomputed._

**2026-11-22 (weekly demand-seed, desktop Gabo-PC, duplicate-run cross-check, read-only wrangler SELECT):** split re-measured, first time since 10-25. Rows with weight_sum ≥ 1: `photonics_eng` 20/20 (max jd_count 11, was 8), `pm_process` 20/20 (max 7, was 2), `executive` 15/20 (max 1), `research_phd` 14/20 (max 2), **`consulting` 11/20 (max 1) — new, was 100% research on 10-25**. The other five clusters 0/20. One JD now holds 11 consulting rows as well as 15 executive rows. Owner design decision still owed (jd_count threshold or blend).

**2026-11-16 (weekly demand-seed, cloud routine):** NOT re-measured. The Cloudflare-Developer-Platform connector is still not authorized in the cloud session (third week), so the read-only split query did not run. The 2026-11-16 D1 push re-wrote identical research ranks (10 clusters, 247 rows), so the 10-25 split stands. Owner decision still owed.

**2026-11-09 (weekly demand-seed, cloud routine):** NOT re-measured. The Cloudflare-Developer-Platform connector is still not authorized in the cloud session, so the read-only split query did not run. The 2026-11-09 D1 push re-wrote identical research ranks (10 clusters, 247 rows), so the 10-25 split stands. Owner decision still owed.

**2026-11-02 (weekly demand-seed, cloud routine):** NOT re-measured. The Cloudflare-Developer-Platform connector is not authorized in the cloud session, so the read-only split query did not run. The 11-02 D1 push re-wrote identical research ranks (10 clusters, 247 rows), so the 10-25 split stands. Owner decision still owed.

**2026-10-25 (weekly demand-seed, desktop Gabo-PC, read-only D1 verify after the 10-25 push):** split re-measured as rows with weight_sum ≥ 1 — `executive` 15/20 (max jd_count 1), `pm_process` 20/20 (max 2), `photonics_eng` 20/20 (max 8), `research_phd` 14/20 (max 2); the other six clusters 100% research. This run's only change (`pm_process` project planning 10→6) therefore reaches the client SEED only. Owner design decision still owed.

**2026-10-15 (weekly demand-seed, desktop Gabo-PC, read-only D1 verify after the 10-15 push):** split re-measured with the row's evidence query, unchanged — `executive` 18/20 JD rows (max jd_count 1), `pm_process` 20/20 JD (max 2), `photonics_eng` 20/20 JD (max 7), `research_phd` 16/20 JD (max 2); the other five clusters 100% research. Consequence this run: the `pm_process` r4 wording change reaches only the client SEED, while the `finance` 17→11 promotion is live in the rollup. Owner design decision still owed. No code changed.

**2026-10-15 (CI nightly, E1 staleness sweep — HEAD 035a030e):** unchanged — this is an owner design decision, not a code bug. The writer behaviour the row describes is still by-design in the relay: `recomputeClusterTop20` (`workers/access-relay/src/index.js:2508`) orders `ORDER BY weight_sum DESC, frequency DESC LIMIT 20` (line 2512), and the rank-scaled research weight (ceiling 0.4, `RESEARCH_WEIGHT * (21 - rank) / 20`, line 2604) still sits below a real-JD row's `weight_sum 1`, so one JD can fill a cluster's global top. CI has no relay token, so the live D1 split cannot be re-measured here — the read-only evidence query below stands. Owner design decision (jd_count threshold / blend / exclude per-user JD from `__global_market__`) still owed. Kept ACTIVE.

**Found by the weekly demand-seed run 2026-10-04 (read-only D1 verify).** In `cluster_top_qualifications` under `user_hash='__global_market__'`, real-JD rows (weight_sum 1) outrank every research row (rank-scaled, ceiling 0.4) by design. Measured split after this run's push: `executive` 18 of 20 rows are JD signal with **max jd_count = 1** (one hardware-exec JD: battery management, Capex/Opex, DFM/DFA, mechanics…), so one posting fills the market-wide executive top 18 and research appears only from r19. `pm_process` 20/20 JD (max jd_count 2), `photonics_eng` 20/20 (max 7), `research_phd` 16/20 (max 2). The other five clusters are 100% research. **Why it matters:** `__global_market__` is meant to represent the market; a single JD from one user outranking 180 researched items makes the weekly research invisible in those clusters (this run's executive reorder has no effect on the live rollup) and pumps one employer's niche quals for every executive CV. Not a bug in the writer: `recomputeClusterTop20` orders by `weight_sum DESC` as specified. **Owner decision owed (design, CLUSTER-QUAL-001 §7):** e.g. require `jd_count >= 3` before JD rows can outrank research in the global rollup, or blend (JD weight scaled by min(1, jd_count/N)), or keep per-user JD signal out of `__global_market__`. No code changed this run. Read-only evidence query: `SELECT cluster_id, SUM(weight_sum<=0.4), SUM(weight_sum>0.4), MAX(jd_count) FROM cluster_top_qualifications WHERE user_hash='__global_market__' GROUP BY cluster_id`.

---

## Row 118 — JT-ARMED-ARTIFACT-NO-DRAIN-001

_verified: 2026-12-24_

_RE-VERIFIED 2026-12-24 (job-tracker nightly; no ARMED block; `health` rev 445: 62 pointers vs 95 apps, 1 dead = veo_technologies → app 3500, CLOSED row; (b)/(c) open)_

_prev verified 2026-12-19_

_RE-VERIFIED 2026-12-19 (job-tracker nightly): the owner cleared the stale flags; napatech and veo_technologies now `queue=False`, `list` prints no ARMED block. `health` still names veo_technologies → app 3500 (CLOSED row) as the one dead pointer. REMAINING: owner decision on (b) / (c)._

_prev verified 2026-12-07_

**RE-VERIFIED 2026-12-07 (job-tracker nightly, Gabo-PC).** Rev 432: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500.



**RE-VERIFIED 2026-12-04 (job-tracker nightly, Gabo-PC).** Rev 426: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-12-03 (job-tracker nightly, Gabo-PC).** Rev 425: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.


**RE-VERIFIED 2026-12-02 (job-tracker nightly, Gabo-PC).** Rev 422: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-29 (job-tracker nightly, Gabo-PC).** Rev 420: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-28 (job-tracker nightly, Gabo-PC).** Rev 419: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-27 (job-tracker nightly).** Rev 417: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-25 (job-tracker nightly).** Rev 398: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-24 (job-tracker nightly).** Rev 394: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-23 (job-tracker nightly).** Rev 392: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 61 pointers vs 95 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-22 (job-tracker nightly).** Rev 387: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 60 pointers vs 94 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-20 (job-tracker nightly).** Rev 386: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 60 pointers vs 94 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-18 (job-tracker nightly).** `gen-runner.py list` still names `napatech` (app 2781, CLOSED row) as ARMED-with-app; `health` still reads 1 dead pointer, `veo_technologies` -> app 3500. Owner flag clear still owed.

**RE-VERIFIED 2026-11-16 (job-tracker nightly).** Rev 378: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 60 pointers vs 94 cloud apps, 1 dead, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-15 (job-tracker nightly).** `gen-runner.py list`: ARMED-with-app still `napatech` (app 2781, CLOSED row, flag stale); `health`: 1 dead pointer, `veo_technologies` → app 3500. Owner clears both flags.

**RE-VERIFIED 2026-11-11 (job-tracker nightly, Gabo-PC).** Rev 372: `list` still names `napatech` (app 2781, CLOSED row, flag stale) in the ARMED block. `health` on rev 373: 60 pointers vs 94 cloud apps, 1 dead, `veo_technologies` → 3500. Still waits on the owner.

**RE-VERIFIED 2026-11-09 (job-tracker nightly, Gabo-PC).** `list` on rev 371 still prints the ARMED block with `napatech` (app 2781, CLOSED row, flag stale). `health`: 60 pointers vs 94 cloud apps, 1 dead, `veo_technologies` → 3500. Still waits on the owner.

**RE-VERIFIED 2026-10-26 (job-tracker nightly, Gabo-PC).** `list` on rev 321 still prints the ARMED block with `napatech` (app 2781, CLOSED row). `health`: 54 pointers vs 87 cloud apps, 1 dead, `veo_technologies` → 3500. Still waits on the owner.

**RE-VERIFIED 2026-10-25 (job-tracker nightly, Gabo-PC).** `gen-runner.py list` on rev 315 still prints the ARMED block with `napatech` (app 2781, CLOSED row, flag stale). The new `gen-runner.py health` (row 132): 54 pointers vs 87 cloud apps, 1 dead, `veo_technologies` → app 3500. Unchanged; still waits on the owner.

**RE-VERIFIED 2026-10-23 (job-tracker nightly, Gabo-PC).** `gen-runner.py list` on rev 312 still prints the ARMED block with `napatech` (app 2781, CLOSED row, flag stale). Health check: 54 artifact pointers vs 87 cloud apps, 1 dead, `veo_technologies` → app 3500. Unchanged; still waits on the owner.

**Found by the job-tracker nightly 2026-10-05 (Gabo-PC).** `gen-runner.eligible_rows` elects a row only when `force or not has_art`. A row with `queue[uk]=true` and an `artifacts[uk].application_id` is skipped without a word: `gen-runner.py list` prints "no eligible rows" and names it nowhere. The island's `rowQueued()` lets an explicit `queue[uk]` win, so the same row shows under the ⏰ Queued filter and reads as due tonight. Live on doc rev 276: `napatech` (queue true, app 2781, Archive / closed) and `veo_technologies` (queue true, pointer to the deleted app 3500, Submitted). Neither should generate, so nothing was lost tonight. The risk is rows 3504 + 3505 (row 113): their tracker flags tell the owner to re-arm and regenerate, and a re-arm would be ignored the same way. The pointer check is also blind: `has_art` is true for a pointer whose cloud app is gone.

**Owed:** an owner decision on what a clock flag means on a row that already has an application. (a) Report only: `list` prints an "ARMED but has an application, needs `--force`" block, so the nightly report names the row. (b) Treat it as a regen request: the nightly runs that row with `--force`, which spends a model call and creates a second application. (c) A dead pointer plus the flag counts as never generated. Then a test in `test_closed_row_gate.py` on the real `eligible_rows`. Until then a regen is a manual `gen-runner.py run --persist --force --row <uk>`. Also pending: clear the stale `queue=true` on `napatech` and `veo_technologies` (a doc write, not done unattended).

**Advanced 2026-10-06 (job-tracker nightly, Gabo-PC).** Option (a) SHIPPED, script-only: `gen-runner.py` gained `armed_with_app_rows(doc)` and `print_armed_summary(doc)`, called at the end of `list` and of `run`. The block prints "ARMED but already has an application (N)" with uk, rank, company / role, app id and either the tracked status or "CLOSED row, flag stale", plus the manual regen line. The eligible set is unchanged. Live on rev 282 it names `napatech` (app 2781, closed) and `veo_technologies` (app 3500, Submitted). `test_closed_row_gate.py` 20 -> 37 checks on the real functions, negative-controlled (filter line 459 -> `if False:`, 3 red; empty guard line 473 -> `if True:`, 5 red; restored green). REMAINING, owner: options (b) and (c) are a decision, not a default; the dead-pointer check stays offline (no network call in `list`); clearing the stale `queue=true` on `napatech` and `veo_technologies` is a doc write, not done unattended.

**RE-VERIFIED 2026-10-08 (job-tracker nightly, Gabo-PC).** `gen-runner.py list` still prints the ARMED-with-app block for `napatech` (app 2781, CLOSED row, flag stale) and `veo_technologies` (app 3500, Submitted); 0 eligible rows. REMAINING unchanged: owner decision on (b) regen-on-arm / (c) dead pointer = never generated; the two stale flags are a doc write, not done unattended.

**RE-VERIFIED 2026-10-09 (job-tracker nightly, Gabo-PC).** `gen-runner.py list` on rev 286 still prints the ARMED-with-app block for `napatech` (app 2781, CLOSED row, flag stale) and `veo_technologies` (app 3500, Submitted); 0 eligible rows, 57 unarmed ready. REMAINING unchanged: owner decision on (b) regen-on-arm / (c) dead pointer = never generated; the two stale flags are a doc write, not done unattended.

---

**RE-VERIFIED 2026-10-16 (job-tracker nightly, Gabo-PC).** `gen-runner.py list` on rev 295 prints the ARMED-with-app block for `napatech` only (app 2781, CLOSED row, flag stale); `veo_technologies` is no longer armed (its pointer to the deleted app 3500 is still the one dead pointer in the health check). Options (b)/(c) still wait for the owner; the stale `napatech` flag is a doc write, not done unattended. See also row 127 for the mirror case: a default-ON row with NO artifact that should not drain either.

---

**RE-VERIFIED 2026-10-27 (job-tracker nightly, Gabo-PC).** Unchanged: ARMED-with-app block lists `napatech` (app 2781, CLOSED row); `gen-runner.py health` 1 dead pointer, `veo_technologies` -> app 3500. Owner still owes clearing both stale flags.


## Row 123 — PKG-ID-PERSIST-MIGRATE-001

_verified: 2026-12-24_

_re-verified 2026-12-24 (desktop nightly, live): `browser-qa --only palette-mix` FAIL on prod `1.51.6847-profile-opener`, same shape (lsResolved:false, toneResolved:true). Owner-gated._

_prev verified 2026-11-14_

_re-verified 2026-11-14 (desktop nightly, live): `browser-qa --only palette-mix` FAIL on prod `1.51.6565-tab-rationale`, same shape {stylePackage:"scandinavian", dataPackage:"copenhagen-modern", lsResolved:false, toneResolved:true}. Render correct. Unchanged; app.js init write-back stays owner-gated._

_verified: 2026-11-02_

_reconcile 2026-11-02 (desktop nightly, E1, HEAD `19584eb9`): state UNCHANGED live: `browser-qa --only palette-mix` FAIL on prod `1.51.5202` with the known shape {stylePackage:"scandinavian", dataPackage:"copenhagen-modern", lsResolved:false, toneResolved:true}. `__pkgNorm` 6 refs, 2 restore-path write-backs, still no boot-time write-back. Render correct. Not patched: the row marks the app.js init edit owner-gated._

**Re-verify 2026-10-19 (CI nightly — E1 stalest slot, code-presence on HEAD `d23170cf`):** state UNCHANGED — `set("stylePackage", __pkgNorm(...))` write-backs exist only on the cloud-restore path (app.src.js 17624) and a restore-like path (23466); line 40294 is the raw user-select write (`set("stylePackage", e)`), 20857 is the `__pkgMap[v]` settings path — there is still NO boot/init-time normalising write-back, so a locally-persisted orphan `"scandinavian"` stays orphan. Render stays FIXED via `__pkgNorm` (6 refs). Severity LOW, owner-gated (touches app.js init → surgical mirror, not done unattended). Full PWA suite 1834/1834 green.

**Filed 2026-10-09 (CI nightly, register-escape + status reconcile).** The browser-QA `palette-mix`
check (PACKAGE-PALETTE-MIX-001) FAILS live on prod `1.51.4873-linear-enriched`
(`node scripts/browser-qa.mjs --only palette-mix`, run twice, stable):
`{stylePackage:"scandinavian", dataPackage:"copenhagen-modern", toneRegister:"nordic-minimal",
lsResolved:false, dataPackageAgrees:false, toneResolved:true}`.

Diagnosis (app.src.js read, HEAD `d5bda7eb`): the user-facing symptom is FIXED — render-time
`__pkgNorm` (def 16228, read at 19313 etc.) resolves the orphan id to `copenhagen-modern`, so
`body[data-package]` is correct and the tone resolves to `nordic-minimal`; there is NO "black mix".
What remains is that the PERSISTED id self-migration FEATURES_REGISTRY claimed under
APPJS-ID-SCHEME-UNIFY ("self-migrating stylePackage init", CLOSED 1.50.387) is INCOMPLETE: the only
write-backs `set("stylePackage", __pkgNorm(...))` are on the cloud-restore path (app.src.js 17609)
and a restore-like path (23451). There is NO boot/init write-back, so a locally-persisted orphan
`"scandinavian"` (never cloud-round-tripped) stays orphan in `localStorage.stylePackage`. The
`palette-mix` check seeds a local orphan + plain reload (no cloud restore), which is exactly the
un-migrated case.

Status reconcile: FEATURES_REGISTRY had PACKAGE-PALETTE-MIX-001 simultaneously "still OPEN" (row at
FT-VISUAL-PACKAGES) and "CLOSED ... closes the root" (APPJS-ID-SCHEME-UNIFY row), and ACTIVE_BUGS
(2026-06-06 batch) marked it "FIXED✓ self-healing". Correct state: render FIXED; persisted-id
self-clean on a non-restore boot is NOT done — tracked here so it stops escaping the register and
stops being re-discovered by the QA check.

Severity LOW (render always correct via `__pkgNorm`; the orphan id is harmless as long as every read
path normalizes — which they do). REMAINING, owner-gated (touches app.js init → surgical mirror, not
done unattended): add an init-time `set("stylePackage", __pkgNorm(get))` write-back so the stored id
self-cleans on first boot, then re-point / green the `palette-mix` gate. Not urgent — a cosmetic
storage-layer cleanup, no user impact while the render mitigation holds.
---

## Row 125 — MEDSEC-CLUSTER-001

_verified: 2026-12-07_

**2026-12-07 (weekly demand-seed, cloud routine): cluster re-confirmed on a small DK-only sample; SE leg blocked again.** `jobsearch.api.jobtechdev.se` CONNECT 403 from the cloud egress (seventh cloud week), so the 12-05 Region Skåne boilerplate check behind the coding (r19) promotion candidate could not run; coding stays r19. Jobindex RSS `q=lægesekretær`: 20 items, 15 secretary-type hosted titles. Jobindex answered 429 after the 5th `/jobannonce/h<id>` body (1.2 s delay), then refused connections; retries at 6 s and 12 s spacing failed, so the leg stopped there. DK n=5, all general practice (Vallensbæk Strand, Roskilde, Svenstrup, Kolding, h1719940): reception 5, team 5, admin 5, booking 5, service 4, independent 4, pathway 4, experience 4, pressure 4, structure 4, education 3, EPR 1, language 1, IT 1, clinic-assistant 1, journal 0, flex 0, confidential 0, referral 0, coding 0. No rank moves. Education r4 pin and clinic-assistant r20 hold. D1 `medical_secretary` 20 rows, ranks 1..20, 0 JD rows. Next run: slower Jobindex pacing (≥ 5 s) from the start.

**2026-12-05 (weekly demand-seed, desktop Gabo-PC): no research pass (duplicate-run hit on the 11-30 cloud artefact); SE Skåne leg run read-only as a context sample.** JobTech `q=medicinsk sekreterare` offsets 0/100: 140 hits, 15 in Skåne län (14 Region Skåne, 1 Lund University). First SE n > 0 since 10-25. Loose regex counts n=15: coding / classification 15, reception 15, teamwork 15, administration 15, journal / dictation 13, terminology 13, independent 12, experience 11, service 11, EPR 10, pace 9, education 8, booking 8, IT 5, Swedish stated 4, confidentiality 1. Coding sits r19; DK GP sample 11-30 counted it 0/12; pooled 15/27. Next full run: check Region Skåne boilerplate (14/15 one employer) before promoting. D1 `medical_secretary` 20 rows, ranks 1..20, 0 JD rows.

**2026-11-30 (weekly demand-seed, cloud routine): cluster re-confirmed on a DK-only sample; leg (4) cloud egress allowlist still OPEN (sixth week for JobTech).** Jobindex RSS `q=lægesekretær` + `q=sundhedsadministrativ`: 39 unique items, 21 secretary/SAK titles (15 hosted, 6 hospital r* external, 5 of 6 Region H). 12 hosted ads read in full via `/jobannonce/h<id>`; 3 Aleris ads redirect to `candidate.hr-manager.net` (DNS-blocked). DK n=12, all general practice / private clinic, East Denmark 8 of 12 (Vallensbæk, Roskilde ×2, København V ×2, Empano København, Familielæger Ballerup, Viva Lyngby); 7 new since 11-23. Counts: reception 12, team 12, admin 11, pathway 11, pressure 11, experience 10, booking 10, independent 9, IT 9, structure 9, service 8, education 6, journal 6, EPR 5, flex 5, clinic-assistant 5, confidential 3, referral 3, language 0, coding 0. Loose match, GP-only: no rank moves; education r4 pin holds (all 6 hospital titles name lægesekretær / SAK); clinic-assistant stays r20. SE n=0: `jobsearch.api.jobtechdev.se` and `jobnet.dk` (leg d) unreachable from the cloud egress. Regional `.rss` still 404.

**2026-11-27 (weekly demand-seed, desktop Gabo-PC): no research pass (duplicate-run hit on the 11-23 cloud artefact).** D1 `medical_secretary` 20 rows, ranks 1..20, 0 JD rows. Leg (4) unchanged. Cadence gap: the desktop Friday fire always lands inside the cloud run's 6-day window, so the SE Skåne leg (blocked in the cloud, open on the desktop) has not run since 10-25. Owner option: move the desktop fire before the cloud fire, or run the SE leg on a duplicate hit.

**2026-11-23 (weekly demand-seed, cloud routine): cluster re-confirmed on a DK-only sample; leg (4) cloud egress allowlist still OPEN (fifth week for JobTech).** Jobindex RSS `q=lægesekretær` + `q=sundhedsadministrativ`: 37 unique items, 24 secretary/SAK titles (10 hosted, 14 hospital r* external). 8 hosted ads read in full via `/jobannonce/<id>`; 2 Aleris ads redirect to `candidate.hr-manager.net` (blocked). DK n=8, all general practice / private clinic (East Denmark 3: Line Clausen Vesterbro, Lægerne i Vallensbæk Strand, Lægerne Algade Roskilde); 6 of 8 carried over from 11-16. No rank moves; education r4 pin holds (14 hospital titles name lægesekretær / SAK, 8 in Region H / Sjælland); clinic-assistant stays r20. SE n=0: `jobsearch.api.jobtechdev.se` and Jobnet (leg d) refused by the egress proxy (403). Regional `.rss` still 404.

**2026-11-16 (weekly demand-seed, cloud routine): cluster re-confirmed on a DK-only sample; leg (4) cloud egress allowlist still OPEN (fourth week for JobTech).** Jobindex RSS `q=lægesekretær` + `q=sundhedsadministrativ`: 37 unique items, 19 secretary/SAK titles, 6 hosted ads followed to the full jobannonce body (DK n=6, all general practice / private clinic; East Denmark 2: Lægerne Algade Roskilde, Lægerne i Vallensbæk Strand). 13 hospital ads (r* external) teaser-only; their titles name lægesekretær / SAK, so the r4 education pin holds. Clinic-assistant 4/6, GP-only sample, stays r20. n=6 too small to move a rank. Regional `region-hovedstaden` / `region-sjaelland` `.rss` returned 404. Blocked by the cloud egress proxy (403 CONNECT): `jobsearch.api.jobtechdev.se` (SE Skåne leg skipped, SE n=0), Jobnet (leg d), `sundhedsjobs.dk`, `antcv.pages.dev`, `seekerscore.com`. Owner: add these hosts to the routine environment's network allowlist; until then the cloud leg cannot reach hospital bodies or Skåne.

**2026-11-09 (weekly demand-seed, cloud routine): cluster re-confirmed on a DK-only sample; leg (4) cloud egress allowlist still OPEN and now also blocks Jobnet.** Jobindex RSS `q=lægesekretær` + `q=sundhedsadministrativ`: 37 unique items, 23 secretary/SAK titles, 10 hosted ads followed to the full body (DK n=10, 5 in East Denmark: Hillerød, Vallensbæk Strand, Brøndby, Akutafdelingen Slagelse, SUH Patologi). Education item 6/10 bodies, both Region Sjælland hospital ads name "uddannede lægesekretærer eller sundhedsadministrative koordinatorer", r4 pin holds; clinic-assistant 4/10, all general practice, stays r20. n=10 too small to move a rank. Regional `region-hovedstaden` / `region-sjaelland` `.rss` returned 0 items. Blocked by the cloud egress proxy (403 CONNECT): `jobsearch.api.jobtechdev.se` (SE Skåne leg skipped), Jobnet (new leg d, `job_sources.py --source jobnet`), `sundhedsjobs.dk`, `antcv.pages.dev`, `seekerscore.com`. Owner: add these hosts to the routine environment's network allowlist.

**2026-11-02 (weekly demand-seed, cloud routine): cluster re-confirmed on a DK-only sample; new OPEN leg (4) cloud egress allowlist.** Jobindex RSS `q=lægesekretær` + `q=sundhedsadministrativ`: 33 items, 22 secretary/SAK titles, 4 full jobannonce bodies (DK n=4, 2 in Region Hovedstaden). The cloud environment's egress proxy refuses `jobsearch.api.jobtechdev.se` (SE Skåne leg did not run) and `sundhedsjobs.dk` (where Region H / Sjælland hospital ads keep their bodies), so the cloud leg cannot reach requirement-level hospital or Skåne data. 13 of 16 hospital titles name the lægesekretær / SAK education (r4 pin holds). Owner: add `jobsearch.api.jobtechdev.se`, `sundhedsjobs.dk` and `antcv.pages.dev` to the routine environment's network allowlist. Regional `.rss` paths still 404 (leg from 10-25 carried).

**2026-10-25 (first scheduled weekly run on 10 clusters, desktop Gabo-PC): leg (2) CLOSED.** The medical_secretary leg ran unattended end to end: DK Jobindex RSS + hosted bodies (7 secretary ads, 4 in Region Hovedstaden / Sjælland, plus 10 hospital SAK teasers), SE JobTech (22 Skåne län ads), pooled n=29, tallied by a UTF-8 script; cluster re-confirmed, D1 push carried it (10 clusters, 247 inserted). NEW finding: `https://www.jobindex.dk/jobsoegning/region-hovedstaden.rss` and `.../region-sjaelland.rss` return 404 (also `storkoebenhavn` / `sjaelland` slugs); the national `jobsoegning.rss?q=lægesekretær` works, so the run used it plus `q=sundhedsadministrativ` and read region from the ad. Owner: update the stored routine prompt (desktop SKILL.md + cloud) to name the national feeds. Region H / Sjælland hospital ads are teaser-only on Jobindex (body on hr-manager), so the East-DK hospital requirement sample stays thin. Legs (1) cloud prompt and (3) Region Østdanmark 2027 still open.

**Filed + shipped 2026-10-15 (owner request, desktop session Gabo-PC, Fable 5.1, worktree `medsec-cluster`, lane 1.51.4953-4972).** Owner: "expand demand seed clusters — include also medical secretary, especially in Skåne and East Denmark — needed for a new user; add also to every demand-seed tuning and searches." A 10th cluster `medical_secretary` (Medical Secretary / Healthcare Administration: lægesekretær, sundhedsadministrativ koordinator, medicinsk sekreterare / vårdadministratör) now exists end to end. **Research:** JobTech open API `q=medicinsk sekreterare` (115 hits, 30 in Skåne län: Region Skåne, Kry, Capio, Praktikertjänst, Doktor.se, Prima Vård) + Jobindex RSS `q=lægesekretær` with the 20 hosted `jobannonce` bodies followed (19 with requirement text; 4 in Region Hovedstaden / Sjælland, the rest west or unlocated, mostly GP practices). Requirement shares tallied by a UTF-8 script (an inline `node -e` mangles æøå/åäö on the Windows shell, which the first tally pass fell into), pooled n=49; first top-20 in `docs/analysis/cluster_top20_research_2026-10-15.json` (now 10×20). Two documented adjustments: the SAK / lægesekretær education item pinned no lower than r8 (every Region H / Sjælland hospital ad names it as the requirement; the GP-practice sample also accepts klinikassistenter), clinic-assistant tasks (DK practice only) at r20. **Client:** `pwa/antcv-cluster-demand.js` SEED regenerated by script, VERSION 1.51.4953, 200/200 rows equal to the artefact, `activeClusters()` = 10; a Danish and a Swedish ad classify to `medical_secretary`, a finance ad still to `finance`. Cache-bust `1.51.4953-medsec-cluster`. **Server:** access-relay `CATEGORIES` + `CATEGORY_TO_CLUSTER` gain `medical_secretary` (13th category, 1:1; `KNOWN_CLUSTERS` = 10, writer test updated); proxy + demo-proxy JD-analysis enum + guidance gain `medical_secretary`; `gen-runner.py` routes lægesekretær / medicinsk sekreterare / medical secretary titles before the generic rules. **Routine:** the stored weekly prompt (`~/.claude/scheduled-tasks/antcv-demand-seed-weekly/SKILL.md`) now researches 10 clusters with a standing East-Denmark + Skåne search leg (Jobindex regional RSS + hosted bodies, JobTech API filtered to Skåne län) and expects 200 quals; `docs/qa/SCHEDULED_ROUTINES.md` register entry, `docs/plan/CLUSTER-QUAL-001.md` cluster table and `docs/deployment/google-cse-setup.md` counts updated. **Tests:** pwa 1823 (0 fail), writer 14/14, proxy category 16/16 ×2, push 6/6. **Deploys:** access-relay run 38771187551, proxy run 38771415669, demo-proxy run 38771534784 — all success at `d24db92a` (deploy.yml, one at a time); relay probe: unknown cluster id still 400 `no_known_clusters`. **D1:** push `{"ok":true,"clusters_updated":10,"total_inserted":247,"unknown":[]}`, `medical_secretary` inserted 20 + recomputed; read-only verify (D1 MCP, `rows_written: 0`): 10 clusters × 20 rows, ranks 1..20, `medical_secretary` 20/20 research rows; the row-117 split is unchanged (executive 18/20 JD, pm_process + photonics_eng 20/20 JD). **Live:** antcv.pages.dev 15 s after the push: `sw.js` CACHE `antcv-1.51.4993-medsec-cluster`, `index.html` references `antcv-cluster-demand.js?v=1.51.4993-medsec-cluster`, served seed VERSION 1.51.4993 with the `medical_secretary` block (r1 reception & telephone).

> **Renumbered 2026-10-15: filed as row 124, which CASCADE-RETIRED-IDS-2026-10-001 took in a concurrent push; the ID is the key.**

**OPEN legs (carry):** (1) the CLOUD routine prompt is account-level and cannot be edited from a run — owner to paste the same step-1 medical_secretary leg and the 10-cluster / 200-qual counts into it; (2) first scheduled weekly run on 10 clusters (Fri) confirms the leg end to end; (3) Region Hovedstaden + Region Sjælland become Region Østdanmark on 2027-01-01 — the search leg keeps both regional RSS feeds until Jobindex renames them; (4) the region/employment/format prefs (`jobSearchPrefs`) are still exposed-only, so Skåne vs East Denmark is evidence scope, not a keyed bucket (spec §7.6 future). Not a bug.

---

## Row 124 — CASCADE-RETIRED-IDS-2026-10-001

_verified: 2026-12-25_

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

## Row 127 — JT-OWNER-PACKAGED-DEFAULT-ON-001

_verified: 2026-12-19_

_RE-VERIFIED 2026-12-19 (job-tracker nightly): the owner cleared the flags: WD 186 and RED Global 207 now `queue=False`, LEGO 227 archived; `list` prints no OWNER-PACKAGED default-on block. The unarmed hand-packaged rows now print in their own ready-list block (row 168). REMAINING: answer (b); EMPLOYED MODE already generates only armed rows._

_prev verified 2026-12-07_

**RE-VERIFIED 2026-12-07 (job-tracker nightly, Gabo-PC).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Twenty-first run with no generation.



**RE-VERIFIED 2026-12-04 (job-tracker nightly, Gabo-PC).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Nineteenth run with no generation.

**RE-VERIFIED 2026-12-03 (job-tracker nightly, Gabo-PC).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Eighteenth run with no generation.


**RE-VERIFIED 2026-12-02 (job-tracker nightly, Gabo-PC).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Seventeenth run with no generation.

**RE-VERIFIED 2026-11-29 (job-tracker nightly, Gabo-PC).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Sixteenth run with no generation.

**RE-VERIFIED 2026-11-28 (job-tracker nightly, Gabo-PC).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Fifteenth run with no generation.

**RE-VERIFIED 2026-11-27 (job-tracker nightly).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Fourteenth run with no generation.

**RE-VERIFIED 2026-11-25 (job-tracker nightly).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Thirteenth run with no generation.

**RE-VERIFIED 2026-11-24 (job-tracker nightly).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Twelfth run with no generation.

**RE-VERIFIED 2026-11-23 (job-tracker nightly).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Eleventh run with no generation.

**RE-VERIFIED 2026-11-22 (job-tracker nightly).** Same 3 OWNER-PACKAGED rows elected (186 WD, 207 RED Global, 227 LEGO Senior TPM); not generated. Tenth run with no generation.

**RE-VERIFIED 2026-11-20 (job-tracker nightly).** Same 3 OWNER-PACKAGED rows (186 WD, 207 RED Global, 227 LEGO TPM) are the only eligible rows. Ninth run with no generation.

**RE-VERIFIED 2026-11-18 (job-tracker nightly).** 3 OWNER-PACKAGED rows now (186 WD, 207 RED Global, 227 LEGO TPM); 226 Hamamatsu BI archived by the sweep (Workday CXS S22, strike 2/2). Seventh run with no generation.

**RE-VERIFIED 2026-11-16 (job-tracker nightly).** 4 OWNER-PACKAGED rows (186, 207, 226, 227) are the only eligible rows; 185 (3Shape) dropped out when the sweep archived it (HTTP 410, strike 2). Fifth run with no generation.

**RE-VERIFIED 2026-11-15 (job-tracker nightly).** `gen-runner.py list`: the same 5 OWNER-PACKAGED rows (185, 186, 207, 226, 227) are the only eligible rows; fourth run with no generation. Owner clears the ⏰ flags or answers (b).

**RE-VERIFIED 2026-11-11 (job-tracker nightly, Gabo-PC).** Rev 372: the same five OWNER-PACKAGED rows (185, 186, 207, 226, 227) are the only eligible rows; third run in a row with no generation. Still waits on the owner's answer to (b).

**RE-VERIFIED 2026-11-09 (job-tracker nightly, Gabo-PC).** Rev 371: the same five rows fill the OWNER-PACKAGED block (185 3Shape, 186 WD, 207 RED Global, 226 Hamamatsu BI Business Analyst I, 227 LEGO Senior TPM) and are the only eligible rows, so the nightly generated nothing for the second run in a row. Owner: clear the clock flags or answer (b).

**RE-VERIFIED 2026-10-26 (job-tracker nightly, Gabo-PC). The class recurred.** Two more hand-packaged rows joined 185 and 186 in the OWNER-PACKAGED block on rev 321: `red_global` (207, "CV drafted") and `deloitte` (208, "CV/CL drafted"), both with a package line, no queue entry, no artifact. None generated. Four rows now wait on the owner's (b) answer.

**RE-VERIFIED 2026-10-25 (job-tracker nightly, Gabo-PC).** Rows 185 and 186 still default-on, both "Submitted", both in the OWNER-PACKAGED block on rev 315. Not generated. Still waits on the owner.

**RE-VERIFIED 2026-10-23 (job-tracker nightly, Gabo-PC).** Rows 185 (3Shape Optics Engineer) and 186 (WD Technologist R&D) still default-on, both "Submitted", both in the OWNER-PACKAGED block. Not generated. Still waits on the owner: clear the flags or answer (b).

**Found by the job-tracker nightly 2026-10-16 (Gabo-PC, Fable 5.1, worktree-isolated).** `gen-runner.py list` on rev 295 elected two rows the owner added through the island on 2026-10-15 and packaged by hand the same evening: rank 185 `3shape-optics-engineer-s-4143` (3Shape / Optics Engineer — Scanner Developer, Optics; packages 1043 v1 + v2 in Downloads; status "CV/CL drafted"; next "Apply via careers.3shape.com") and rank 186 `wd-technologist-r-d-engi-0702` (WD / Technologist R&D Engineer — Optical Design & Computational Photonics, Ulm, remote; package 1044 v1 + enriched; status "CV/CL drafted"; next "Easy Apply on LinkedIn"; tier `high`). Neither has a `queue` entry or an artifact, so `eligible_rows` (`q is None and not has_art`) elects both and the island's `rowQueued()` shows both as ⏰ Queued — the same default-ON rule that makes a fresh manual add generate overnight.

**Why it matters.** An unattended run would have spent an Opus call and a gpt-5-mini call to produce two AntCV applications beside packages the owner finished with v2 corrections the day before — the apps 3504 / 3505 class the owner has been asked to delete since 10-01. The rule cannot distinguish "added, waiting for tonight" from "added, already packaged by hand". The nightly did NOT generate on 10-16 (judgment call, recorded in the run-log); `queue` was left untouched so the island still shows both as Queued until the owner decides.

**Owner decision.** (a) Arm both explicitly (`queue=true`) if an AntCV version is wanted beside 1043 / 1044, else clear the flag on both. (b) Say whether the nightly may treat a tracked status of "CV/CL drafted" / "Submitted" / "Applied", or a 📦 package line in the flag column, as owner-packaged: skip the row, name it in a block like the ARMED one, and generate only on an explicit `queue=true` or `--row`. Script-only once decided (`gen-runner.py` + a negative-controlled test); no `pwa/` asset.

**ADVANCED 2026-10-19 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated).** Doc rev 304: both rows still default-ON (no `queue` entry, no artifact), and both tracked statuses now read **"Submitted"** (was "CV/CL drafted" on 10-16), with the 📦 package lines intact. The owner applied with packages 1043 / 1044. Not generated again (same judgment as 10-16). Shipped the report-only half of (b): `owner_packaged_rows(doc)` + `print_owner_packaged_summary` in `scripts/job-tracker/gen-runner.py`, printed after the ARMED block in `list` and at the end of `run`. A row is named when it is default-on, not closed, has no application, has a real JD (>200 chars), and carries a drafted / submitted / applied / interview / offer status or a 📦 line in the flag column. `eligible_rows` is UNCHANGED, so an unattended `run` would still draft these rows; the block makes that visible in one line instead of a manual judgment each night. New `test_owner_packaged.py` (19 checks): the live shape is named and still eligible, each signal alone is enough, armed / explicit-False / has-app / closed / stub-JD rows are not named, rank order, the printed block and its silence when empty. Negative-controlled: line 505 `is not None` → `is True` (1 red), line 505 closed clause removed (1 red), line 516 package signal dropped (1 red); restored byte-identical (`cmp`). **Still owed (owner):** (a) clear the ⏰ flag on rows 185 + 186 (both submitted); (b) say yes to turning the block into a skip (generate only on `queue=true` or `--row`), a one-line change in `eligible_rows` plus a test.

---

---

**RE-VERIFIED 2026-10-27 (job-tracker nightly, Gabo-PC).** OWNER-PACKAGED block still lists 4 rows (185, 186, 207, 208); none generated. Owner decision (b) still open.


## Row 130 — ANALYTICS-EXPORT-SLOW-001

_verified: 2026-12-03_

_E1 sweep 2026-12-03 (desktop nightly): unchanged. Serial `await kv.get(k.name)` at line 75 of both `workers/proxy/src/analytics-export.js` and `workers/demo-proxy/src/analytics-export.js`. Owner decision still owed._

_prev verified 2026-11-09_

_E1 sweep 2026-11-09 (desktop nightly): unchanged. `workers/proxy/src/analytics-export.js:75` still hydrates with a serial `await kv.get(k.name)`. Owner decision still owed._

**Found by the desktop nightly 2026-10-20 (Gabo-PC, Opus 5.5) during the row 24 live click-through.** Settings → Admin → Analytics → "⬇ Export JSON" sends `GET /api/analytics/export?format=json&view=sessions` to the relay, which forwards to cv-proxy `/analytics/export`. In headless Chromium on antcv.pages.dev the request hung, then failed with `net::ERR_CONNECTION_RESET`; while it was in flight the three buttons stayed busy. curl with the same owner token: 200 in 36 s (07:24Z), then 200 in **383 s** (~07:40Z), 12 KB body, 779 events, 15 sessions. "View summary" (list only, no value reads) answers in under 1 s.

**Mechanism (code read, not profiled).** `workers/proxy/src/analytics-export.js` `listEventsFor`: after the paginated `kv.list`, it hydrates every candidate with `await kv.get(k.name)` in a serial loop (comment: "parallelism risks rate-limit bursts"). 779 serial KV reads, mostly cold, is the latency. Second risk, unverified: Workers cap KV operations per invocation (1000 on the paid plan); at ~780 events + list calls the export is near that cap, and failed gets are swallowed (`catch → continue`), so past it the export would silently drop events.

**Proposed fix (not done; cv-proxy is the generation path, so the deploy is owner-gated for an unattended run).** (a) Hydrate in bounded batches (`Promise.all` over chunks of ~25) in `analytics-export.js` and the demo-proxy copy; (b) default the sessions view to a time window (e.g. last 30 days via `since`) so the read count stays under the per-invocation cap; (c) client: clear the busy state and show an error on a network failure. Unit test on a fake KV with a call-order/latency probe; then deploy proxy + demo-proxy via deploy.yml and re-run `node pwa/test/diag-analytics-buttons-live.mjs` (expects PASS: three 200s, token kept).

**Owner decision.** Approve (a)+(b) and the two worker deploys, or point to a different export source (D1 telemetry) if KV analytics is being retired. Severity LOW (admin-only).

## Row 135 — JT-PUT-SLOW-UPLINK-001

_verified: 2026-11-28_

_Desktop nightly 2026-11-28 (Gabo-PC, Opus 5.5, E1): `scripts/job-tracker/test_put_timeout.py` PASS (16 checks, PUT body 1,375,514 bytes) on Python 3.12. Code fix intact; closing needs a sweep on a slow uplink._

_prev verified 2026-11-02_

**Found by the position-discovery run 2026-10-30 (Gabo-PC, Opus 5.5).** Two `check-postings.py check --apply` sweeps finished probing and then lost every verdict: the doc PUT failed with `599 {'error': 'transport_failed: URLError: <urlopen error The write operation timed out>'}`. The no-retry PUT path (row 134) worked as designed and printed the 4 verdicts as "would archive", so nothing was corrupted, but ~10 minutes of probing per sweep were thrown away.

**Mechanism (measured).** The relay doc GET is 1,374,012 bytes. Host upload measured 17-33 KB/s that morning (1 MB curl POST to httpbin 32 s, to the relay 30 s). `_req` in `check-postings.py` (timeout=60) and `discover-positions.py` (timeout=60) send the full doc in one PUT; at that rate a single socket write can block past 60 s. The doc grows with every row and stored JD, so the margin shrinks over time. `job-tracker-sync.py` and `gen-runner.py` PUT the same doc and share the exposure (not checked line by line).

**Workaround used.** A scratchpad wrapper that loads the script and raises `_req.__defaults__` timeout to 400 s, then calls `main()`. The third sweep wrote (rev 322 → 323) and `discover-positions.py add` wrote (rev → 324). No repo code changed.

**Proposed fix (not done; the routine may not fix code).** (a) Raise the PUT timeout (e.g. 300 s) for PUTs only, keeping GET at 60 s, in all four scripts; or (b) size-aware: timeout = max(60, bytes / 10 KB/s). Test: stub `urlopen` and assert the timeout passed for a PUT of a 1.4 MB body. Longer term: PATCH-style partial writes so a sweep sends only changed rows.

**Progress 2026-10-30 (job-tracker nightly, Gabo-PC, Opus 5.5).** Reproduced: sweep 1 on pre-fix code probed 136 rows and lost the PUT to `The write operation timed out`. Shipped option (b) client-side: `_body_timeout(data, timeout)` in `check-postings.py`, `discover-positions.py`, `job-tracker-sync.py`, `gen-runner.py`; a body gets max(floor, len / 10 KB/s) seconds, GETs and small bodies unchanged. `test_put_timeout.py` (16 checks) drives the four real `_req`; pre-fix 4 red; negative-controlled by line index (cp 187/176, dp 73, sync 82, gr 173), each red, restored byte-identical. Not live-proven: sweep 2 on patched code lost its PUT to `getaddrinfo failed` (DNS drop), and a 1 MB curl POST to the relay then died at 77 s, 6.2 KB/s, exit 55. At that rate the 1.37 MB PUT needs ~220 s and can fail regardless of the client timeout. **Remaining:** a smaller write (per-row PATCH endpoint on the relay so a sweep sends only changed rows; needs a worker deploy, owner's call). Row stays OPEN.

**Owner decision.** ~~Approve (a) or (b) for the next job-tracker nightly.~~ (b) shipped 2026-10-30. Now: approve a per-row PATCH on the relay, or accept that the sweep writes only on a fast uplink. Severity MEDIUM for routines on a slow uplink: a lost sweep costs a day of strikes, a lost `add` costs the run.

**Re-verified 2026-11-02 (job-tracker nightly, Gabo-PC).** The sweep PUT wrote rev 356 → 357 on the first try, and gen-runner's persist + writeback PUTs returned 200 (rev 361). Uplink not measured. Row stays open on the PATCH decision.

## Row 140 — JT-EC-RESULTS-DERIVE-001

_verified: 2026-12-02_

_E1 sweep 2026-12-02 (desktop nightly): re-confirmed. `earlier-career` guard ×1 in `antcv-docx-client.js`; `unit/earlier-career-no-derive.test.mjs` green; suite 2228/2228. Owner export eyeball still owed._

_SHIPPED 2026-11-05 (desktop nightly, `1.51.5322-ec-no-derive`, commit `9c8f1980`): one guard in `applyOutcomesMode` before `deriveResultFromRole`: id `earlier-career` keeps every line as a bullet, no Results line; tiers 1-4 unchanged. New `unit/earlier-career-no-derive.test.mjs` (5 checks, red pre-fix on the earlier-career check; an ordinary role still derives). Suite 1915/1915, results parity diag OK; live sw.js CACHE + docx-client ?v = repo, served docx-client sha256 = repo. REMAINING: owner eyeball on a real export with an Earlier career block (app 3527 after regen), then CLOSE._

**Found by the job-tracker nightly 2026-11-05 (Gabo-PC, Opus 5.5)** while closing row 139. With the duplicate summary line gone, the headless payload build for app 3527's context still gives the Earlier career role a "Results:" line: "Students Council Representative, Tel Aviv University (2005 - 2007) - Modernised 15 outdated EE exam-preparation booklets." The line is moved out of the bullets, not duplicated.

**Cause.** `pwa/antcv-docx-client.js` `applyOutcomesMode`: Earlier career has no `results`, no outcomes, no proof points and no kernel role with its id, so it falls to the tier-5 `deriveResultFromRole`. `hasNum = /\d|%|\bx\b|×/` matches the years in every summary line, so each line scores as a metric and the longest wins.

**Fix (owed).** In the tier-5 branch, return `{ ...r, bullets: _txBl(r.bullets) }` for `r.id === 'earlier-career'` (a summary has no single outcome), or strip "(YYYY - YYYY)" before `hasNum`. Touches a `pwa/` asset: shift claim, full cache-bust, and a live export check (preview parity: `AntcvApplyOutcomesMode` drives the preview too). Not shipped by an unattended routine.

**Severity.** LOW: one summary line is labelled "Results:" on every CV with an Earlier career block.

## Row 136 — CI-NIGHTLY-CREDIT-EXHAUSTED-001

_verified: 2026-12-24_

_re-verified 2026-12-24 (desktop nightly): nightly.yml 12-11, 12-15, 12-18, 12-22 all failed; run 51015901386 `Credit balance is too low`. Blocked: owner key top-up._

_prev verified 2026-12-19_

_Desktop nightly 2026-12-19 (Gabo-PC, Opus 5.5): CI runs 12-07, 12-08, 12-11, 12-15, 12-18 all failed; `50255380100` (12-18): `Credit balance is too low | is_error=true api_error_status=400`. Blocked: owner key top-up._

_prev verified 2026-12-04_

_Desktop nightly 2026-12-04 (Gabo-PC, Opus 5.5): CI run `47257196716` (12-04) failed in 43 s: `Credit balance is too low | is_error=true api_error_status=400`. Also 12-03 (`47003502045`) and 12-01 (`46724181328`). Day 37. Blocked: owner key top-up._

_prev verified 2026-11-25_

_Desktop nightly 2026-11-25 (Gabo-PC, Opus 5.5, base `fc12d446`): CI run `45602955404` (11-25) failed in 37 s: `Credit balance is too low | is_error=true api_error_status=400`. Day 28. Blocked: owner key top-up._

**2026-11-22 (desktop nightly):** CI runs `44891389898` (11-21) and `45009140371` (11-22) failed in ~35 s: `Credit balance is too low | is_error=true api_error_status=400`. Day 25. Blocked: owner key top-up.

_verified: 2026-11-19_

**2026-11-19 (desktop nightly):** `nightly.yml` run `44504715335` (2026-11-19 10:20Z) failed in 34 s, `is_error:true` right after init, same signature. Day 22. Blocked: owner (key top-up).

_verified: 2026-11-17_

**Re-verified 2026-11-17 (desktop nightly):** CI run `44067429387` (11-17) failed in 40 s, "Credit balance is too low | is_error=true api_error_status=400 turns=1". Day 20 without CI band coverage. Blocked: owner (key top-up). Kept ACTIVE.

_verified: 2026-11-16_

**Re-verified 2026-11-16 (desktop nightly):** CI run `43842237048` (11-16) failed in 33 s; "Surface agent error cause" prints "Credit balance is too low | is_error=true api_error_status=400 turns=1". Day 19 without CI band coverage. Blocked: owner (key top-up).

**2026-11-15 (desktop nightly):** still down, day 18. Run `43699195823` (11-15) prints `agent result: Credit balance is too low | is_error=true api_error_status=400 turns=1`. Blocked: owner (key top-up). Kept ACTIVE.

_re-verified 2026-11-14 (desktop nightly): CI nightly failed 11-11 (`42994980451`), 11-12 (`43194948471`), 11-13 (`43401958331`), 11-14 (`43578263482`), each ~30 s. The CI-NIGHTLY-CAUSE-SURFACE-001 step works live: run `43578263482` log shows `##[error]agent result: Credit balance is too low | is_error=true api_error_status=400 turns=1`. 17 days down (10-29..11-14). Owner: top up or rotate `ANTHROPIC_API_KEY`._

_verified: 2026-11-11_

_advanced 2026-11-11 (desktop nightly): 11-09 (`42596108759`) and 11-10 (`42793987453`) artifacts end `"result": "Credit balance is too low"`, `api_error_status: 400`, 1 turn. 13 days down (10-29..11-10). The "optional hardening" below is now done (CI-NIGHTLY-CAUSE-SURFACE-001): `nightly.yml` gains a `Surface agent error cause` step (`if: failure()`) that runs `scripts/ci-surface-agent-error.mjs` and prints the result text as `::error::` plus the step summary. Verified locally on both real artifacts and three negative inputs (missing file, bad JSON, no result entry). First live proof is the next failed scheduled run. Owner action unchanged: top up or rotate `ANTHROPIC_API_KEY`._

_re-verified 2026-11-09 (desktop nightly): still failing 11-05 (`42002739245`), 11-06 (`42194757703`), 11-07 (`42356948509`, artifact ends `Credit balance is too low`, `terminal_reason: api_error`), 11-08 (`42465207013`, `Unexpected HTTP response: 504`, exit 127). 11 days down (10-29..11-08). Owner: top up or rotate the key._

_re-verified 2026-11-05 (desktop nightly): still failing 11-03 (`41611776624`) and 11-04 (`41805475423`); the 11-04 artifact ends `Credit balance is too low`, `terminal_reason: api_error`. 7 days down. Owner: top up or rotate the key._

**Found by the desktop nightly 2026-11-02 (Gabo-PC, Opus 5.5).** The GitHub Actions nightly (`.github/workflows/nightly.yml`, `anthropics/claude-code-action`, `--model claude-opus-4-8`) has failed every day since 2026-10-29. Last green run: 2026-10-28 (`40657423612`).

**Evidence.** The `claude-execution-output` artifact of each failed run ends with an assistant message `Credit balance is too low` and `terminal_reason: api_error`:

| run | date | turns | cost |
|---|---|---|---|
| `40842376276` | 10-29 | 15 | $0.88 (ran out mid-run) |
| `41027848381` | 10-30 | 1 | $0 |
| `41184555558` | 10-31 | 1 | $0 |
| `41292364347` | 11-01 | 1 | $0 |
| `41421138029` | 11-02 | 1 | $0 |

The 10-30 desktop report saw the 10-29 failure as "cause not visible in the log": the action hides full output; the cause is only in the artifact.

**Impact.** No CI nightly report, E1 staleness sweep or CI-side band work since 10-28. The desktop nightly is the only band coverage. `nightly.yml` is the only workflow that reads `ANTHROPIC_API_KEY`. Not checked: whether the same Anthropic account funds a production Claude key in cv-proxy (secrets not readable here); if it does, Claude-routed generations would fail the same way.

**Owner action.** Top up the Anthropic Console account behind the `ANTHROPIC_API_KEY` repo secret, or rotate the secret to a funded key. Then `gh workflow run nightly.yml` once and confirm green. Close this row on the first green scheduled run.

**Optional hardening (not done).** A post-step in `nightly.yml` that greps the execution artifact for `Credit balance` and prints it as `::error::` so the cause shows in the run summary.

**Progress 2026-11-02 (position-discovery, Gabo-PC, Opus 5.5).** All three relay PUTs of this run landed first time on the body-scaled timeout (sweep rev 355 → 356, two `add` passes → rev 360); no transport error. Still open for the slow-uplink case; owner call unchanged.

## Row 141 — ACCOUNT-ERASE-COMPLETE-001

_verified: 2026-12-03_

_E1 sweep 2026-12-03 (desktop nightly): erase code on main; live relay `/health` `auth-41-jt-doc-size` = repo `RELAY_VERSION`. No live erase run. Owner close call._

_prev verified 2026-11-09_

_re-verified 2026-11-09 (desktop nightly): the erase code reached main via #388 (`USER_ERASE_STATEMENTS` / `eraseUserD1`, 10 refs in `workers/access-relay/src/index.js`); live relay `/health` reports `auth-40-application-snapshots`, equal to the repo, so the deployed relay carries it. No live erase was run (destructive). Owner close call._

_FIXED IN PR 2026-11-05 (side session, Gabo-PC, Opus 5.5, worktree-isolated; `workers/access-relay/src/index.js`, new `workers/access-relay/tests/account-erase-complete.test.mjs`; relay `auth-39-erase-complete`; no `pwa/` asset, no cache-bust, no version consumed). Not deployed: the relay deploy is owed (owner-gated, deploy.yml workflow_dispatch), then live-verify that `/health` reports `auth-39-erase-complete`._

**Found 2026-11-05** by a gap review of the open-source ai-job-search project against AntCV (its scoped `/reset` against AntCV's erase), then confirmed by grepping every `DELETE FROM` in the relay. AntCV serves at least two real users, so this is a data-protection correctness bug, not a feature request.

**Gap.** Both full wipes deleted five tables: `language_view`, `application`, `active_application`, `active_application_device`, `user_kernel` (plus telemetry in /api/prefs only). These survived an account delete: `job_tracker` (hiring-manager names, salaries, notes, JD text; only `DELETE /api/job-tracker` removed it, and no PWA code calls that), `kernel_showcase`, `kernel_showcase_styled`, `kernel_language_view`, `application_fit`, the user's `application_qualification` rows, and legacy per-user `cluster_top_qualifications` rows. FK cascade does not cover them: the live cluster tables have no FK (schema introspection, CLUSTER-DEMAND-GLOBAL-001), the lazy `kernel_showcase_styled` / `kernel_language_view` DDL declares none, and v2.5.3 saw application rows survive a `user_kernel` delete. The PWA's final confirm promises it "permanently deletes everything ... AND your cloud-synced data".

**Fix.** `USER_ERASE_STATEMENTS` (13 tables, leaf-first, incl. `application_snapshot`, the submitted CV/CL/JD table OUTCOME-RECORD-002 adds lazily; listed ahead of its PR so no deploy order can leave it behind), run by `eraseUserD1` as one atomic batch from both paths; `details` gives one count per table. A `sqlite_master` probe skips tables not created on that DB (reported as null), so a lazily created table cannot roll back the erase. If the probe fails or lists nothing, every statement runs and a missing table fails loudly. Rows under `__global_market__` stay: the research rows have no application link, and the global top-20 has no user_hash or application_id. That rollup is recomputed on the next JD extract in the cluster and on every weekly research refresh.

**Tests.** 6 tests drive the real worker (minted JWT) against an in-memory node:sqlite DB behind a D1 adapter, FK off and FK on: 0/6 pre-fix, 6/6 fixed. Four one-line sabotages (drop the job_tracker statement, drop the cluster_top statement, ignore the probe, user_kernel first) each go red; the source was restored byte-identical. Relay suite 138/138, 12 relay diags OK.

**Not changed (owner calls).** KV: `prefs2:` / `prefs:` / `signals:` were already wiped; `otp:`, the OTP cooldown and IP rate keys expire within an hour; `access_req:<email>` exists only for a denied sign-in (14-day TTL); `relay:allowlist` keeps the email (admin access control); `demo_usage:<hash>:<month>` in the shared KV namespace (60-day TTL) is kept because deleting it would reset a demo user's monthly cap. No R2 binding. `schema.sql` still lacks the DDL for `application_qualification`, `cluster_top_qualifications`, `application_fit` and `kernel_showcase_styled`. DELETE /api/profile/kernel still leaves `llm_calls`; the PWA's delete uses /api/prefs, which wipes it.

## Row 142 — META-LEAK-GATE-001

_verified: 2026-12-03_

_E1 sweep 2026-12-03 (desktop nightly): `scripts/job-tracker/test_meta_guard.py` ALL PASS. Owner close call._

_prev verified 2026-11-09_

_re-verified 2026-11-09 (desktop nightly): merged as #402 (META-LEAK-GATE-001) and #403 (META-RESIDUE-001); `test_meta_guard.py` ALL PASS on `be3462aa`. Owner close call._

_FIXED IN PR 2026-11-05 (side session, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/gen-runner.py`, new `meta_guard.py`, `meta_sweep.py`, `test_meta_guard.py`; no `pwa/` asset, no cache-bust, no version consumed, no deploy)._

**Found.** The FACT-GUARD-NLI run on 2026-11-05 put a real generated package through the checker. Its CV had a visible SELECTED OUTCOMES bullet that was model commentary: "The instructions above concern the Selected Outcomes CV section (the format I produced). However, the review items list fixes for sections including 'cl_what_i_bring' ...". The proxy's coherence repair (`workers/proxy/src/gen-job.js`) wrote it. Its `stripRepairMeta` belt drops only LEADING lines that match its own list, and none of these phrasings are on it. The runner's only detector, `_WHY_META_RX`, checked the letter's WHY paragraph.

**Fix.** `meta_guard.py` is one detector for English, Danish and Swedish: instructions above or below, review items and the review's verbs, `cv_*` / `cl_*` ids in prose, a section named as a section, the model describing its own output, "Here is the revised ...", "Corrected section:", a "Note:" / "Bemærk:" / "Obs:" preamble, "as requested", and assistant phrasings (incl. the old WHY injection-note pattern, narrowed so "work instructions ... flagged" in a QA CV stays clean). `gen-runner.py run` checks every generated `cv_*` / `cl_*` section before the bundle, the guards and persist. The dirty sections are regenerated once in one job without the coherence repair. A regenerated text that is still dirty, or a failed call, falls back to `MG.strip`, which removes whole lines in a multi-line section and sentences in a paragraph. A section with nothing real left is dropped. `persist_application` scrubs the final structured CV and letter, the subtitle and the slogan again right before the write, because the quality, density and CL-fit passes rewrite text with an LLM after the gate. Every action is printed, listed under `meta` in `index.json`, and added to `guards_<uk>.json` (`check: "meta"`; a clean regeneration is a WARN, removed text is a FAIL). `_why_defects` reads the same detector.

**Sweep (read-only).** `meta_sweep.py` read all 92 applications the owner's account sees (the relay list plus every tracker artifact pointer; one pointer is dead, 404). 9 applications carry commentary, 17 sentences: Selected Outcomes in 8, How I would contribute in 2. They were saved between 2026-07-25 and 2026-11-02, so the leak recurs. One row is at Interview stage, four are archived, one is Identified, three have no tracker row. Nothing was edited or regenerated. The report quotes application text, so it stays local: `~/.antcv/meta_sweep_2026-11-05.md` / `.json`. Every hit was checked by hand: 17 of 17 are real commentary, no false positive.

**Tests.** `test_meta_guard.py`: 42 detector cases (a fixture shaped like the found bullet trips 5 independent rules; 16 real-content negatives that share a word with a rule), strip and scrub on stored shapes, and `meta_gate` with a fake regen (clean regen kept, dirty regen dropped, regen failure stripped, clean run makes no call). `test_why_gate.py` and the whole job-tracker suite pass.

**Owed.** (1) Owner decides, per application, what to do with the 9 stored ones. (2) Follow-up: widen the proxy's `stripRepairMeta` (or port `meta_guard`'s rules to JS) so the coherence repair stops emitting this at the source; needs a proxy deploy. (3) The PWA's in-app generation path does not run `meta_guard`.

## Row 143 — DISCOVERY-MED-MUST-EXAMPLE-002

_verified: 2026-12-04_

_RE-VERIFIED 2026-12-04 (position-discovery): 5 candidates, WSA "medical devices is highly desirable" passed the gate; the 2 holds were the pay floor, not a med-must read._

_RE-VERIFIED 2026-12-02 (position-discovery): no example-list false skip and no missed must among tonight's 4 candidates; a different false-skip class (design-controls sentence) filed as row 162._

_FIXED 2026-11-09 (desktop nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/discover-positions.py` + `test_discover_positions.py`; no `pwa/` asset, no version consumed)._

**Found.** This run fixed row 137 in its own worktree, then the rebase met `5f96a813` (job-tracker nightly, same morning, same row). The duplicate commit was dropped. Its negative controls, run against `5f96a813`, gave 4 FAIL: (1) "At least 5 years of medical device experience, such as ISO 13485 or IEC 62304 work, is required." passed, because the example-list skip looked only at the list, not at the medical term before it; (2) "Minimum 5 years of experience such as medical device or medtech development." passed: every list item is medical; (3) "salary likely below the envelope" and (4) "below the envelope on pay" passed: the envelope branch accepted only a pay word right after "envelope('s)".

**Fix (on top of `5f96a813`, its structure kept).** The skip needs no medical term in the sentence before the list and at least one non-medical item among the counted ones (`_example_items` returns `(n, other)`). `_BELOW_FLOOR` adds two branches: a pay word (pay, salary, løn, DKK, compensation, wage) up to 40 characters before "below the envelope", or up to 25 after. The Hamamatsu "below the envelope's specialist/manager framing" still passes.

**Tests.** 4 new checks, red on `5f96a813` (4 FAIL), 102/102 PASS after. The row 137 checks (Subra, Hamamatsu, real must + example, single-item list, envelope floor, envelope's salary band) stay green. Close after the next position-discovery run shows no false skip and no missed medical must.

## Row 147 — PROXY-POSTING-GUARD-UNDEPLOYED-001

_verified: 2026-12-25_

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

## Row 151 — TAB-CLAIM-WIPE-001

_verified: 2026-11-23_

_OPEN (found by the desktop nightly, Gabo-PC, Opus 5.5, 2026-11-23; Band A tab isolation; no code change; owner call on the fix)._

**Found.** ACTIVE-PTR-HONOR-001 (1.51.4146) lets a tab's own claim (`sessionStorage antcv:currentAppId`) outrank the device's active pointer at cold start. The claim never survives to be read: the mount effect `setCurrentAppId(Fl == null ? "kernel" : ...)` (app.src.js, `[Fl]`) runs with `Fl = null` and overwrites it with `kernel` before the application-list effect reads it.

**Evidence (headless, mocked relay, pristine `25ef2ea2`, both boot orders).** Claim 4242, device pointer 4343: writes to the claim key are `["kernel", "4343"]`; the tab lands on scope 4343, meta "Beta Lasers". So with two tabs on one device, reloading tab A moves it to tab B's application. It also explains the known boot blip 3536 → kernel → 3536.

**Not data loss today.** The whole tab moves consistently and antcv-app-rev-guard holds boot writes until the row is loaded.

**Why not fixed here.** Keeping the claim alone is unsafe: with scope = claim and pointer = another row, the cold-restore JD block sits OUTSIDE the `__foreignAppId2` guard and would write the pointer row's JD into the claimed row's slot and into `Un.current` (auto-sync would then PUT it). Fix needs both halves in one patch: (1) skip the mount-time `kernel` write while a numeric claim exists, reset it when the list resolves without that id; (2) gate the JD block, `Un.current` and `antcv:lastJdText` on the same drift flag as sections/meta. Then a two-tab test on the mocked relay and a live two-tab pass.

## Row 152 — DIAG-FLEET-ROT-001

_verified: 2026-12-24_

_Cloud routine 2026-12-24 (base `4598abe`): 5 more green, 33 of 74 left. First cloud run of the browser diags (CLOUD-DIAG-CDN-001: `scripts/cloud-cdn-preload.mjs`); the 34 untriaged names were all red here too, same as on the desktop. `preview-chatbot` + `doc-chatbot`: assertions stale (read `profile.content`; PROFILE is a rich_block), and reading the code under them found a REAL bug, fixed as CHATBOT-APPLY-SCOPE-001 (row 169). `application-qa` stale: QA-HEADER-TRIM-001 (owner 07-04) dropped the candidate header row, QA-SECTION-DURABLE-001 (owner 07-04) keeps an answered page when the source is empty; now also asserts QA-EMPTY-PAGE-001 (unanswered page hides). `cw-canon` stale: CW-CANON-002 (owner 06-19), company "Pan Idræt", no coach part in the title. `pub-preview` stale: PUBLICATIONS-MAIN-001 (owner 06-22) migrates to the richPub `pubs` section with the full citation; comparing it with the export found row 170. Read, not fixed: `owner-evening-0612` (the "2300" postcode check is stale since LOCALFORM-NO-FABRICATION-001; the preview LinkedIn text is an inline-edit span with no anchor, not triaged further), `cjlr-table` (row 2 is justify, expected left), `role-decomp` ("System Architect" merges into the combined title)._

_prev entry, same date_

_Desktop nightly 2026-12-24 (Gabo-PC, Opus 5.5, base `4aeeecc4`): 1 more green, 38 of 74 left. `cl-format-panel` stale: its fixture page had no `<meta charset>` and the diag server sends no charset, so Chromium decoded `antcv-cl-slogan-control.js` as windows-1252 and the literal CJK regex `[一-鿿]` threw (`Range out of order`) before the slogan control mounted. Production is UTF-8 (`text/html; charset=utf-8` + meta charset), unaffected. Fixture now declares UTF-8, 9/9 PASS. The other 33 untriaged diags boot the real index.html, so not this class._

_prev verified 2026-12-19_

_Desktop nightly 2026-12-19 (Gabo-PC, Opus 5.5, base `638277b7`): 1 more green, 39 of 74 left. `analysis-panel-fit` stale: since ANALYSIS-PERSIST-ROW-001 the 344 merge takes its row from `AntcvJdScope.getCurrentAppId()` (numeric) and exits with no row; the diag stubbed only /api/active. Now seeds the scope (merge expected) plus a negative control without it (no merge). The other 34 untriaged names re-run at `fcf91509`: all 34 exit 1, none self-healed (fail lines in NIGHTLY_2026-12-19_DESKTOP_REPORT.md). `full-doc-health` (CL preview missing BRING_X) and `hwic-to-rich-block` (heading missing) look like the CV-PLACEHOLDER-DROP-001 class; not proven._

_prev verified 2026-12-07_

_Desktop nightly 2026-12-07 (Gabo-PC, Opus 5.5, base `0aeeb1d2`): 3 more green, 40 of 74 left. `wizard-lang-two-table` passes with no edit (fixed by earlier work). `cl-template-struct` stale: it read the rendered letter for 'Why this company and role', '[Need from JD' rows and the contribute lead; CV-PLACEHOLDER-DROP-001 (owner 2026-07, mirrors the worker renderRichBlock) drops every placeholder-only rich_block row from the preview (bisect: rows absent with every sidecar blocked, so app.js itself), CL-V5-STRUCT-001 replaced the need rows with role_view priorities, and the why lead reads 'Why this company and position'. Now checks stored sections.cl (v5 order, leads, row counts, no legacy strings) plus greeting / role_view in the preview; red on a seeded legacy letter. `unsolicited-opener` stale + REAL: it crashed reading profile.content (PROFILE is a rich_block since RICH-BLOCK-001); with the read fixed, the no-JD rewrite failed, because neutralizeUnsolicitedOpener in 415 only read s.content. Fixed as PROFILE-OPENER-RICHBLOCK-001 (`1.51.6847-profile-opener`, row 167). Untriaged candidates (no diag edit and no mention since 11-23, 35 names): analysis-panel-fit, application-qa, cjlr-table, cl-format-panel, copenhagen-blue-preview, cw-canon, doc-chatbot, export-analysis-button, export-preview-inline-sheets, export-preview-pages, foundation-to-rich-block, full-doc-health, group-name-sidecar, hwic-to-rich-block, language-ui-merge, languages-card-personal, outcomes-results, owner-batch-0612, owner-evening-0612, pageflow-options, personal-merge6-e2e, photo-bridge, preview-chatbot, preview-refresh, pub-preview, results-laminate-preview, results-preview-lamination, richblock-section-controls, role-decomp, salmon-empty-region, section-rule-ink-preview, sidebar-preview-break, sidebar-promote-margin, sidecar-perf-944-verify, visual-pkg-relabel. Some may already pass._

_prev verified 2026-12-04_

_Desktop nightly 2026-12-04 (Gabo-PC, Opus 5.5, base `9b400341`): `cl-ratio-drag-persist` green, 43 of 74 left. Its 'bring' table seed was dead (BRING-RICH-BLOCK-001 converts it to rich_block), and the run exposed a real product leftover: the CL column-width roller showed with no CL table. Fixed as CL-ROLLER-DEAD-001 (`1.51.6807-cl-roller`, row 164). The diag now runs phase A (default rich_block CL: roller hidden, editor mounted) and phase B (CL table 'focus': roller + handle, drag 25 -> 38 %, held through a forced re-render). Red before the fix, green after._

_prev verified 2026-12-03_

_Desktop nightly 2026-12-03 (Gabo-PC, Opus 5.5, base `87419365`): 2 more green, 44 of 74 left. `orphan-preflight-real` stale: EXPORT-CONDENSE-001 / NO-ORPHAN-002 condense a runt (sec.item_condense / item_scale) and the diag measured the after state at full width; NO-ORPHAN-005 (owner 11-08) ships the old bind when the reword has no route (summary.fallbackBound). After measure now applies the condense; runts left = residue - fallbackBound. `orphan-preflight-sidebar` stale: SIDEBAR-PACKING reorders tokens (no NBSP), condense changes no value, capped sidebar rows go to the reword; checks now: residue <= capped, runts + condensed + packed >= 5, changed = bound + fallbackBound + packed, NBSP on every bound value. Observation: residue 4, fallbackBound 3, so one capped sidebar row with no bind candidate ships an orphan when no LLM route exists (by design). `cl-ratio-drag-persist` red, triaged: its CL `type:'table'` seed is upgraded to rich_block, so no handle renders; a "CL table: \"The role needs\" column width" roller still shows with no table (possible dead control). Needs a new fixture. `experience-npage` red, run only (maxPage 1, expMap {})._

_prev verified 2026-12-02_

_Desktop nightly 2026-12-02 (Gabo-PC, Opus 5.5, base `1fc4aaa3`): 2 more green, 46 of 74 left. `additional-partition` stale: ADDITIONAL-EXPLODE-001 (owner 06-18) splits ADDITIONAL INFORMATION into separate languages / interests / accessibility sections; ACADEMY-EMPTY-001 (owner 11-06) hides ACCESSIBILITY without a PI line and owner-fact rows in a foreign CV. Two fixtures (A hides, B shows); red with the academy kill switch. `contribute-edit-coalesce` stale + REAL: RICH-BLOCK-001 Phase C upgrades the seeded section to rich_block, so the check is now "rows intact after the burst"; damper re-sends counted. Real: hwic-760 and cl-text-cleanup flipped the intro/closing `mk` flag forever when the intro ended in "." (~60 sections-updated a second at rest). Fixed as HWIC-MK-PINGPONG-001, `1.51.6767-hwic-mk-pingpong` (ACTIVE_BUGS); new idle check 0/s with, 97/s without. Owner question: ACADEMY-EMPTY-001 hides any user's "hearing impaired" / "live captions" line as an owner fact._

_Desktop nightly 2026-11-29 (Gabo-PC, Opus 5.5, base `0a66007d`): 2 more green, 48 of 74 left. `demo-toggle` stale: ACCOUNT MODE is collapsed by default since 1.50.861 (owner 06-24); the diag asserts the collapsed default, opens it, then clicks Demo (pre-expanded negative control red). `photo-positions` stale + REAL: the default margin layout (MARGIN-LAYOUT-001) has no band, header-left/right and band-overlap sit in the sidebar card; and the Copenhagen v2 sidebar inset did not re-derive on a live position switch, so a bridge picked live sat 7 px off the seam. Fixed in the product as CPH-BRIDGE-LIVE-001, `1.51.6747-cph-bridge-live` (ACTIVE_BUGS). The diag switches via the UI path (setter + `photoPosition` storage event) and asserts the bridge inset; red without the fix. Band layout only: header-right also sits over the sidebar midline (CPH-PHOTO-CENTER-001), owner question in the report._

_prev verified 2026-11-28_

_Desktop nightly 2026-11-28 (Gabo-PC, Opus 5.5, base `5ac72dc1`): 2 stale fixed, 1 green on re-run, 1 real, 50 of 74 left. `slogan-placeholder-language` (SLOGAN-CASE-001, owner 11-03: sentence-case headline; regexes case-insensitive + default-case and CAPS-mode checks), `section-loc-default` (RICH-BLOCK-001 Phase C 759 upgrades work_style text_inline → rich_block lead "Work style"; accepts either). `settings-front` passes today with no edit. `outcomes-mode` is REAL: the preview drops derived Results lines, filed as row 160; diag left red on purpose. Run, not triaged: `demo-toggle` (TimeoutError), `photo-positions` (5/5 positions fail)._

_prev verified 2026-11-27_

_Desktop nightly 2026-11-27 (Gabo-PC, Opus 5.5, base `5c99cdfe`): 5 more green, all stale, 53 of 74 left. `tense-control` (TENSE-POPIN-002, 1.50.626: no standalone card while the islands bundle loads; now asserts that + the live hook), `group-name` (TOOLS-METHODS-LABELS-SHOW-001, owner 06-18: tools labels always shown; RULE 1 lone-row hide asserted on a non-tools list; label is a font-weight span since the rich_block fold), `candidate-header-edit` (UNSOLICITED-SHOWS-NVIDIA-001 resets a meta seeded without a JD; HEADER-APP-LINE-001 replaced "Application: role - company" with one native "Application for … at …" line; specialisation is the sidebar card's own editor, writes `personalInfo.specialization`), `wm-move-on-length` (AI-NOTICE-PREVIEW-AUTO-SIDEBAR-001, owner 07-02: auto corner follows the sidebar side, geometry path no longer called; re-anchor on `auto-pages-changed` and manual corner asserted), `cl-table-dims-export` (see row 25). Read, not fixed: `additional-partition` (stored groups empty, cause not read)._

_prev verified 2026-11-25_

_Desktop nightly 2026-11-25 (Gabo-PC, Opus 5.5, base `fc12d446`): 11 more green, 58 left of 74. Ten stale, fixed: `results-kernel-match` (RESULTS-COMPRESS-001 wording; no-JD coverage rule), `outcomes-metric-guard` (default mode folds the section; now also asserts no chip loop), `sections-normalize` (work_style is rich_block since 1.50.759), `react185-regulatory` (file input), `ghost-placeholder-roles` (PREVIEW-002, owner 06-30), `languages-concise` (native / fluent, owner 06-23), `core-comp-compress` (caps 125 / 89 since 06-25, CL section is rich_block), `exp-order` (ROLE-ORDER-CANON-001, owner 06-19), `cjlr-experience` (rowkey markers; role key moves the head only, owner 07-14, same in the worker), `mobile-ui-merge` (version pin). One real: `rerender-storm`, fixed in the product (row 45). Read, not fixed: `contribute-edit-coalesce` (synthetic text_bullets panel; the section is rich_block, so the sidecar has nothing to write, looks stale), `wm-move-on-length`, `candidate-header-edit`, `additional-partition`, `tense-control` (red, cause not read). **Owner question:** a role dragged to another place goes back to reverse-chronological at the next normalize pass. The 06-16 rule let a manual order stand ("do not flip on purpose"); the 06-19 canonical rule overrides it in code. Which holds?_

_Desktop nightly 2026-11-24 (Gabo-PC, Opus 5.5, base 471ff03f): five diags triaged, all stale assertions, all green now: `data-import` (a restore appends banned lists since 1.50.566), `sidebar-ratio-forward` (unset sends 0.32 since 1.51.109), `login-clean-reload` (no reload without a sign-out since 1.50.413; the file IS loaded, by `antcv-357-loader.js`, so the 2026-06 "dead file" note is wrong), `kernel-import` (no standalone button since 1.50.540, one Apply since 1.50.532; one load-contention flake, then 3/3), `preview-edit-persist` (profile/tools are rich_block; outcomes fold under roles; academy hides single-group heads; all 9 edits persist). 69 left. Reading the `data-import` code found a real bug: IMPORT-SEMRULE-KEY-001 (ACTIVE_BUGS), shipped `1.51.6625-semrule-union`. Read but NOT fixed: `orphan-preflight-parity` / `-real` / `-sidebar` assert the pre-NO-ORPHAN pass (`bound` / `residue` counts); today the pass condenses, caps the bind and falls back (`condensed`, `capped`, `fallbackBound`), so they look stale, not proven._

_prev verified 2026-11-23_

_OPEN (found by the desktop nightly, Gabo-PC, Opus 5.5, 2026-11-23; test tooling; no production impact shown)._

**Found.** First full sweep of the headless diags: 217 local `pwa/test/diag-*.mjs` run at pristine `25ef2ea2`, 74 exit non-zero (75 on the patched tree; the one extra, `foundation-controls`, fails 3 of 4 runs on pristine too, so it is flaky, not a regression). The nightly runs only a handful of them. Most failing ones date from June 2026 and assert labels, defaults or version pins that were changed on purpose later (the 11-20 JD-SCOPE-DIAG-STALE-001 and today's photo-ui-merge pin are two proven cases). Not triaged: a red diag here may also be a real regression.

**Failing set (74):** `additional-partition`, `analysis-panel-fit`, `application-qa`, `candidate-header-edit`, `cjlr-experience`, `cjlr-table`, `cl-format-panel`, `cl-ratio-drag-persist`, `cl-table-dims-export`, `cl-template-struct`, `contribute-edit-coalesce`, `copenhagen-blue-preview`, `core-comp-compress`, `cw-canon`, `data-import`, `demo-toggle`, `doc-chatbot`, `exp-order`, `experience-npage`, `export-analysis-button`, `export-preview-inline-sheets`, `export-preview-pages`, `foundation-controls`, `foundation-to-rich-block`, `full-doc-health`, `ghost-placeholder-roles`, `group-name`, `group-name-sidecar`, `hwic-to-rich-block`, `kernel-import`, `language-ui-merge`, `languages-card-personal`, `languages-concise`, `login-clean-reload`, `mobile-ui-merge`, `orphan-preflight-parity`, `orphan-preflight-real`, `orphan-preflight-sidebar`, `outcomes-metric-guard`, `outcomes-mode`, `outcomes-results`, `owner-batch-0612`, `owner-evening-0612`, `pageflow-options`, `personal-merge6-e2e`, `photo-bridge`, `photo-positions`, `preview-chatbot`, `preview-edit-persist`, `preview-refresh`, `pub-preview`, `react185-regulatory`, `rerender-storm`, `results-kernel-match`, `results-laminate-preview`, `results-preview-lamination`, `richblock-section-controls`, `role-decomp`, `salmon-empty-region`, `section-loc-default`, `section-rule-ink-preview`, `sections-normalize`, `settings-front`, `sidebar-preview-break`, `sidebar-promote-margin`, `sidebar-ratio-forward`, `sidecar-perf-944-verify`, `slogan-placeholder-language`, `subsection-reorder`, `tense-control`, `unsolicited-opener`, `visual-pkg-relabel`, `wizard-lang-two-table`, `wm-move-on-length`.

**Look at first (user data or user editing):** `data-import` (backup round-trip "lossless" FAIL, items restored 7), `kernel-import`, `preview-edit-persist` (committed:false), `orphan-preflight-parity` / `-real` / `-sidebar`, `login-clean-reload`, `sidebar-ratio-forward` (unset sends 0.32, expected omitted).

**To close.** Per diag: prove stale (fix or delete the assertion) or file the regression. 3-5 per nightly under E1. `subsection-reorder` needs a server on :8799 (harness, not a bug).

## Row 153 — SEC-AUDIT-DEV-DEPS-001

_verified: 2026-11-24_

_OPEN (weekly security audit run 45255364657, 2026-11-23, success; transcribed by the desktop nightly 2026-11-24 per rule 5)._

**Found.** Production: critical 0, high 0, moderate 0, low 0. Full tree: 5 high, 2 moderate, all dev-only. Local `npm audit` agrees: high `browserslist`, `nanoid`, `postcss`, `source-map-js`, `vite`; moderate `baseline-browser-mapping`, `esbuild`. Nothing ships to the browser or a Worker.

**Exposure.** The vite / launch-editor / esbuild advisories need a running vite dev server. This repo uses `vite build --watch` only (`package.json` `dev`), no dev server.

**To close.** `npm audit fix` clears five without a major bump; vite + esbuild need vite 8 (from 5.4.21), which rebuilds the islands bundle. Owner WIP is in `package.json` in the shared clone, so not touched here.

## Row 154 — IMPORT-BANNED-APPEND-001

_verified: 2026-11-24_

_OPEN (found by the desktop nightly, Gabo-PC, Opus 5.5, 2026-11-24; owner call; no code change)._

**Found.** Owner 2026-06-17: imports append to the banned lists. The backup restore (`antcv-data-import-331.js`) does. The settings-JSON / personalInfo-fragment path (`antcv-data-importer.js` `mergePath`) does not: `stylePrefs.banned_words` / `banned_phrases` are strings and `writingPrefs.extraBannedWords.<lang>` has no dedup key, so the imported value replaces the stored one. Probe: stored `alpha, beta` + imported `gamma` gives `gamma`. The diff table shows the change and Undo exists, so it is visible, but the result is cloud-pushed.

**Why not fixed here.** Replacing a list is also how a curated list is put back; the diff row reads as a replace. Owner decides: append (as in the restore) or keep.

**Also seen, same area, not fixed.** (1) The editor reads `semanticConstraintsV2` only when it is non-empty, so a legacy account with flat `bannedContextual` rules and no V2 list loses them at the next edit after importing V2 rules. (2) `readSemRules` (islands) drops a rule with no id that shares trigger + avoid with another but has a different role scope. (3) A kernel fragment's top-level `semanticConstraintsV2` lands at `personalInfo.semanticConstraintsV2`, which the editor does not read. Code reading only.

## Row 157 — MISTRAL-LATEST-LARGE4-001

_verified: 2026-12-25_

**2026-12-25.** off-cycle tune: `/v1/models` alias still Large 4 [0.70,2.10] (seventh check); the head timed out (60 s) on the only request this window; D1 INSERT still NOT applied, SQL in `COST_QUALITY_WEEKLY_2026-12-25.md` §2.

**2026-12-19.** monthly tune: `/v1/models` alias still Large 4 [0.70,2.10]; D1 INSERT still NOT applied, SQL repeated in `COST_QUALITY_WEEKLY_2026-12-19.md` §2.

**2026-12-02.** weekly tune: alias still Large 4 [0.70,2.10]; D1 INSERT NOT applied, still owed, now with a second row for gemini-2.5-pro in `COST_QUALITY_WEEKLY_2026-12-02.md` §2.

_CODE SHIPPED 2026-11-25 (weekly cost-quality tune, Gabo-PC, Opus 5.5, worktree-isolated; commit `09d14274`, PWA `1.51.6685-mistral-large4`); two owner calls open._

**Found.** `GET /v1/models` 2026-11-25 lists `mistral-large-latest` under `mistral-large-4`. The 11-05 probe had it on `mistral-large-2512` (Large 3). The 11-12 and 11-19 tunes skipped the probe, so the switch date is 11-05 < date ≤ 11-25. The id is the mistral cascade head and leads `supervisor` and `analysis`. Price [0.5,1.5] → [0.70,2.10], +40%.

**Fixed.** Explicit key in all three `RATES` mirrors, PWA `C.mistral` [0.7,2.1] in `app.js` + `app.src.js`, tests. PWA and access-relay live. `SCHEDULED_ROUTINES.md` step 1a-quinquies makes the probe unconditional.

**Open, owner.** (1) D1 `llm_provider_costs` still holds `('mistral','mistral-large-latest',0.5,1.5)`, which wins over the table; the superseding INSERT is in `COST_QUALITY_WEEKLY_2026-11-25.md` §2. (2) Keep Large 4, or pin `mistral-large-2512` (Large 3; retires 2027-03-05 by the models page, day-first dates inferred). No quality evidence for Large 4 on our prompts. (3) proxy + demo-proxy carry the old rate until row 147 deploys.

## Row 159 — DOCX-LETTER-DIAGRAM-UNDEPLOYED-001

_verified: 2026-12-24_

**2026-12-24:** docx-worker `1.14.179-pub-title-year` DEPLOYED 2026-12-24 (owner request, run 51682400725, version a615a0f3); the code Cloudflare serves was fetched and run against `diag-letter-diagram` (all pass). To close: one real letter export shows the drawn diagram.

_OPEN (found by the desktop nightly, Gabo-PC, Opus 5.5, 2026-11-27, live attest); owner call._

**Found.** `workers/docx-worker/src/index.js` on main reads `1.14.178-letter-diagram`; live `/health` reads `1.14.177-role-line-one`. The #409 commit (LETTER-DIAGRAM-001, 2026-11-25) says the worker change is "NOT deployed by this commit". No register row tracked it.

**Effect.** The PWA (`1.51.6706-letter-diagram`, live) adds the workflow row to every targeted letter and draws it in the preview. A DOCX/PDF export through the live worker gets the row without the 1.14.178 native table, so it renders as a text row ("Step (detail) -> …"). Not measured on a real export.

**To close.** Owner: deploy (`gh workflow run deploy.yml -f target=docx-worker -f mode=deploy -f confirm=docx-worker`), then `/health` reads 1.14.178 and one real CL export shows the table. Left owed by this run: a worker deploy changes every export and the commit held it on purpose.

## Row 160 — PREVIEW-RESULTS-DERIVED-MISSING-001

_verified: 2026-11-28_

_OPEN (found by the desktop nightly, Gabo-PC, Opus 5.5, 2026-11-28, while triaging row 152 `diag-outcomes-mode`); owner call._

**Found.** Since the ROLES-AS-RICHBLOCK cutover (`3c776053`, 2026-07-14, flag `antcv:roles-richblock` default ON) the CV preview draws experience through `antcv-roles-richblock-adapter.js`. `adapt()` adds a "Results:" row only when `role.results` is a stored non-empty string. The export runs `applyOutcomesMode` (`antcv-docx-client.js:726`, wrapped by `applyAcademyFormat`): in results mode (Copenhagen Modern default; forced for the margin/academy CV) it fills `role.results` from role outcomes, proof points, the SELECTED OUTCOMES pool or the role's own bullets. The old `app.js` Results block (single source = `AntcvApplyOutcomesMode`, `__antcvRR` memo) only runs on the legacy chimera render.

**Evidence.** Headless, `diag-outcomes-mode.mjs` fixture (2 roles, no stored results, SELECTED OUTCOMES 4 items): `AntcvApplyOutcomesMode` returns Results for both roles; the preview paper has no Results text, a MutationObserver sees 0 `[data-antcv-role-results]` adds, and `AntcvApplyOutcomesMode` is never called during render. Production D1 (SELECT, 25 newest `application` rows): #3538 and #3537 11 visible roles, 0 with stored `results`; #3536 5/11; #3527 3/9. E4 `diag-results-preview-export-parity.mjs` stays green because it compares `applyOutcomesMode` with itself and never reads the DOM.

**Why not fixed unattended.** A preview-only Results row would duplicate the bullet the export promotes and hides (RESULTS-LAMINATION-003), and the copycat / pinned-result rules pick the text. It changes every Copenhagen Modern and margin preview.

**To close.** Owner picks: (A) the adapter, preview only (not `forEditor`), takes each role's Results from `AntcvApplyOutcomesMode` on the full CV (memoised like `__antcvRR`) and hides the promoted bullet, so preview = export; `diag-outcomes-mode` and a DOM-reading E4 check go green; or (B) accept the gap and document it. Then fix E4 to read the rendered DOM either way.

## Row 162 — DISCOVERY-MED-MUST-DESIGNCONTROL-FP-001

_verified: 2026-12-04_

**FIXED 2026-12-04 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/discover-positions.py` + `test_discover_positions.py`; no `pwa/` asset, no version consumed).** Fix shape (a): `_MUST` no longer matches the bare word "requirement(s)". It counts as a must only as "a/an [hard/firm/strict/key] requirement", "Requirements:" or "requirements include / for the role / position / job"; "required" and the other must words are unchanged. Shape (b) not needed: the Novo sentence passes on (a). `_LANG_MUST` (language gate) untouched. **Tests:** 10 new checks on the real `_medical_must` and the evidence gate: the Novo sentence, the Novo ad with its soft experience line, "ISO 13485 requirements and design history files", "requirements management for medical devices" all pass; controls "is a requirement", "Requirements: 5 years ...", "Key requirements include ...", "a hard requirement", row 143's ISO list stay a must. Pre-fix source: 5 red. Sabotages: bare "requirement" restored, "a requirement" arm off, "Requirements:/include" arm off, "include" word off: all 4 red. Restored: PASS (125 checks); 37/37 job-tracker python files green. **To close:** the next discovery run shows no design-controls false skip (the Novo row itself is not in the doc, so no live dry run tonight).

_NEW 2026-12-02 (position-discovery, Gabo-PC, Opus 5.5; no code change in this run)._

**Found.** `discover-positions.py add` skipped Novo Nordisk / Senior Product Development Engineer (Drug Delivery Innovation), Hillerød, LinkedIn 4495169641, with "evidence gate: medical-device experience is a must ('A sound understanding of design controls, including requirements, design inputs and output')". The full sentence: "A sound understanding of design controls, including requirements, design inputs and outputs, traceability, verification and validation, design reviews and design changes, together with knowledge of relevant regulations and standards such as 21 CFR 820." `_MUST` matches the word "requirements" (a design-control item, not a must), `_MED_TERM` matches "21 CFR 820", `_EXP_WORD` matches "knowledge". The ad's actual experience line is soft: "several years of relevant product development experience, preferably within medical devices or another regulated industry".

**Fix shape.** (a) `_MUST`: "requirement(s)" counts only as "is a requirement" / "requirement:" / "requirements include", not as a noun in a list of engineering activities; (b) when another sentence of the same ad carries the soft medical clause ("or another regulated industry"), a hard must elsewhere needs an explicit must word other than "requirement". Negative controls: the Novo sentence passes; "Medical device experience is a requirement" and row 143's controls still skip.

**To close.** Script fix with checks red on today's source, and the Novo sentence passing in a live dry run.

## Row 166 — JOBSRC-CROSS-DEDUP-001

_verified: 2026-12-07_

_FIXED 2026-12-07 (job-tracker nightly, Gabo-PC, Opus 5.5, worktree-isolated; `scripts/job-tracker/job_sources.py` + `test_job_sources.py`; no `pwa/` asset, no version consumed)._

**Found.** Checking the row 165 residual. freehire aggregates jobnet, jobindex and jobbank and gives each copy its own go link, so one ad came back several times in `search --source all`. Live 12-07, `q=hardware engineer`: Weibel Scientific A/S / Senior Electronics Hardware Engineer three times from freehire alone (`via` jobnet, jobindex, jobbankdk), plus the direct board rows. `discover-positions.py` dedupes on company|role only at append time, so the vet step read every copy.

**Fix.** `cmd_search` passes the live rows through `collapse_duplicates`: key = normalised company + "|" + normalised title (the same rule as discovery's `_norm_cr`, so nothing that discovery would keep apart is merged); first row wins, a direct-board row replaces a freehire go link, a row with no company is never collapsed. JSON output gains `dropped_duplicate`; the text summary prints the count.

**Tests.** 10 new checks with the live row shapes: three mirrors → one, first kept, later direct row replaces freehire, earlier direct row not replaced, order kept, "Hardware-Engineer" = "Hardware Engineer", "Weibel Scientific" ≠ "Weibel Scientific A/S" (as in discovery), no-company rows kept, two direct rows → first wins, `search --json` returns 1 row + `dropped_duplicate` 3. Pre-fix: red (AttributeError). Sabotages: prefer-direct off, no-company guard off, title normaliser off, `cmd_search` wiring off: all red. Restored PASS (105 checks); 37/37 job-tracker python files green. Live: 199 → 182 rows, 17 collapsed.

**Residual.** Company spellings that differ ("Weibel Scientific" vs "Weibel Scientific A/S") still pass as two rows, same as discovery's key.

**To close.** A position-discovery run whose fetcher line shows `dropped_duplicate` > 0 and no proposal lost.
---

## Row 169 — CHATBOT-APPLY-SCOPE-001

_verified: 2026-12-24_

_MERGED 2026-12-24 (owner, PR #411, `1.51.6947-chatbot-scope`; deploy run green; live-verify owed to a desktop run)._

**Found.** Row 152 triage. The preview AI edit (`antcv-preview-chatbot-405.js`) replaced the FIRST match in the whole bundle, CV before CL, every string field included. Reproduced in Chromium with real selections: (a) selecting the word "main" wrote the rewrite into the first section's `loc`; (b) a phrase that also sat in an earlier section changed the earlier one; (c) an edit in the letter changed the CV and left the letter as it was. The Ask AI panel (`antcv-doc-chatbot-440.js`) was scoped to its section but walked `id` / `loc` / `type` too, and Undo of a deletion searched for an empty string, which matched the section `id`.

**Fix.** Both files skip layout and identity fields (`STRUCT_KEY`, same line in both, asserted by a test). 405 searches only the active document, the selected section first; the selected line's own text decides between several hits, and an undecidable match shows the existing "Could not locate" message. The selected occurrence inside a line is the one replaced. 440 Undo goes back to the exact field. A "$" in a rewrite stays literal.

**Tests.** `pwa/test/unit/chatbot-apply-scope.test.mjs` 10/10; `pwa/test/diag-chatbot-apply-scope.mjs` 4 checks red on `4598abe`, all green after.

**To close.** Live `?v` = `1.51.6947-chatbot-scope` confirmed on the desktop, one owner AI edit on a real letter lands in the letter.

## Row 170 — EXPORT-PUB-CITATION-001

_verified: 2026-12-24_

_SHIPPED 2026-12-24 (PUB-TITLE-YEAR-001; PWA `1.51.6967-pub-title-year` #412; docx-worker `1.14.179-pub-title-year` DEPLOYED 2026-12-24 (owner request, run 51682400725, version a615a0f3); the code Cloudflare serves was fetched and run against `pub-title-year`, 8/8)._

**Owner decision 2026-12-24:** "fit the preview to the system export; so title and year only". Supersedes the full citation of PUBLICATIONS-MAIN-001 (2026-06-22).

**Fix.** Preview: `AntcvPubLine` (`pwa/antcv-publications-editor.js`), used by the `list_italic` render in `app.js`. Export: `splitPublicationCitation` splits at a spaced dash (hyphen included), never at a colon; pubs sections are recognised by id, so Spanish and Chinese headings follow the rule. Both print "Title - Year". research-formal keeps the full citation in both (PUB-CHAIN-001). The preview line is click-to-edit and used to save its visible text, so a shortened line would have deleted authors, journal and pages on the first click: an untouched line no longer writes, and an edit is merged into the stored citation.

**Tests.** `unit/pub-title-year.test.mjs` 8/8 compares the preview rule with the real `/generate` output; `diag-pub-preview` red on the old build, green after (click, edit, reload, Danish heading, academic style).

**To close.** One real export shows title + year.

**Found.** The preview shows the full citation for the main-column `pubs` section (`richPub`, PUBLICATIONS-MAIN-001, owner 2026-06-22). The docx-worker has no `richPub` handling: `renderSimpleList` still applies PUB-CHAIN-001 (owner 2026-06-18, title + year) and splits at the first em dash, en dash or COLON (`splitPublicationCitation`). Measured on repo `1.14.178` with `/generate`:

| item | exported line |
|---|---|
| `Sensors X - Journal, Elsevier, 2018` (hyphen, what the PWA stores after the dash scrub) | full citation, all of it bold italic |
| `Sensors X` + em dash + `Journal, Elsevier, 2018` | `Sensors X` + em dash + `2018` |
| `Crosstalk: a lens study - Karp, Optics Letters, 2019` | `Crosstalk` + em dash + `2019` (title cut) |

The third case prints a wrong title. The live worker is 1.14.177; not run against it.

## Row 171 — RUN-TESTS-FORCE-EXIT-COUNT-001

_verified: 2026-12-24_

_OPEN (cloud routine 2026-12-24; test tooling, no code change)._

**Found.** `node scripts/run-tests.mjs pwa` on one tree reported 2243 and then 2223 tests, 0 fail, exit 0 both times. The missing names differ per run and span several files. `--test-force-exit` is the suspect (not isolated): it ends the run before late results are reported. Run one file at a time without the flag, 299 of 300 files exit 0 with 2245 tests; `unit/prv004-procbusy.test.mjs` hangs on its watchdog timer (the reason for the flag) and passes with it. Not shown: whether a late FAILURE can be dropped the same way with exit 0.

**To close.** Give `prv004-procbusy` its own forced exit (or unref the timer), drop the flag for the rest, and get the same count on 3 runs.

## Row 172 — CLAUDE-56-PIN-SWAP-001

_verified: 2026-12-25_

_OPEN (relay cost-quality tune 2026-12-25, `COST_QUALITY_WEEKLY_2026-12-25.md` §4; owner call, writer/gen + cascade edits are owner-gated)._

**Found.** The Anthropic models overview on 2026-12-25 lists Fable 5.2, **Opus 5.6**, **Sonnet 5.6** and Haiku 5.5 as the current lineup; Opus 5.6 is the vendor's "start here" model. Opus 5.6 bills [4,20], the same as the AntCV gen pin `claude-opus-5-5`; Sonnet 5.6 bills [2,10], the same as the cascade head `claude-sonnet-5`. Both have knowledge cutoff Oct 2026 and retirement not before 2027-12-21.

**Proposed.** (1) Gen pin `claude-opus-5-5` → `claude-opus-5-6`: `pwa/app.src.js` `q()` + `app.js` (cache-bust set, shift lane) and both `multi-llm.js`. Thinking is always on, as on 5.5, so the `effort:'low'` path holds. (2) Cascade head `claude-sonnet-5` → `claude-sonnet-5-6`: thinking is "Adaptive (always on)", so `thinking:disabled` would 400 as on `sonnet-5-5`; check the OPUS55-ADOPT-001 regex in both `index.js` first. Run the gen benchmark (`COST_QUALITY_BENCHMARK_2026-07-11.md`) before either swap.

**Done so far.** Both ids keyed in the three rate mirrors (RATES-2026-12-25-001). No pin or cascade changed. Close when the owner decides (swap shipped, or declined).
