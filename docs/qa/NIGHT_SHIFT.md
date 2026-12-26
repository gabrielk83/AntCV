# NIGHT SHIFT — live coordination ledger for parallel AntCV sessions

Two or more sessions (this desktop clone + the claude.ai cloud Routine + a second local
session) push to `origin/main`. Without coordination they collide: same version number,
uncommitted `app.js` WIP bleeding across sessions in a shared working tree, two sessions
fixing the same thing. This ledger is the shift board — **claim before you work, release
when you finish.** It is committed to `main`, so `git pull` shows you everyone else's
active claim.

There is no dispatcher and no manager process. The rule set IS the coordination:

1. **SYNC FIRST** — `git fetch origin && git pull --rebase origin main`.
2. **CLAIM** — `node scripts/shift.mjs claim --task "<what>"` reserves a **version-number
   range** for you (so nobody else takes your `1.51.x`) and records it here. It prints your
   range + a ready-to-run `git worktree add` line.
3. **WORK IN A WORKTREE** — run the printed `git worktree add` so your edits live in your
   OWN working tree, never the shared clone. This is what kills the "other session's
   uncommitted `app.js` under my commits" class.
   **One claim per checkout.** The session id is stored in the gitdir of the checkout you
   ran `claim` from (`.git/shift-session-id`, or `.git/worktrees/<name>/shift-session-id`), so
   `claim` refuses when that checkout already holds a live row. If the shared main clone is
   already claimed by another session, create your worktree FIRST and run `claim` from inside
   it; it gets its own id file. `beat`/`release` must run from the checkout whose id file made
   the claim (or copy that file into your worktree's gitdir). SHIFT-SHARED-ID-001, 2026-09-06:
   two claims from one clone shared one id, the second silently replaced the first row, and
   the first session's release deleted the second's claim.
4. **HEARTBEAT** — `node scripts/shift.mjs beat` every so often (optional; marks you alive
   so a crashed claim can be reaped).
5. **RELEASE** — `node scripts/shift.mjs release` when done (or when you abandon the range).

Use only version numbers **inside your claimed range**. Never reuse another active claim's
range. A claim older than its heartbeat + 6h with no activity may be reaped by any session
(`node scripts/shift.mjs reap`).

`node scripts/shift.mjs status` prints the table below from the machine-readable block.

## ACTIVE CLAIMS

<!-- SHIFT:BEGIN — one JSON object per line; managed by scripts/shift.mjs, safe to hand-edit a line if a session died without releasing -->
{"id":"sh_mupev15f_bqmz","started":"2026-10-01T10:48:17.049Z","host":"vm","worktree":null,"branch":"claude/project-thread-cub2nb","range":"1.51.4786-1.51.4790","task":"impact types in result bullets (thread cub2nb)","beat":"2026-10-01T10:48:17.054Z"}
{"id":"sh_mw3hijam_7jnk","started":"2026-11-05T11:51:01.722Z","host":"Gabo-PC","worktree":"ecstatic-heisenberg-9cfa6d","branch":"claude/ecstatic-heisenberg-9cfa6d","range":"1.51.5665-1.51.5684","task":"MARGIN-LAYOUT-001: header card inside the sidebar (house margin format), no band","beat":"2026-11-05T11:51:01.779Z"}
{"id":"sh_mwj5osyd_cd5f","started":"2026-11-16T11:04:17.591Z","host":"Gabo-PC","worktree":"amazing-montalcini-00f35e","branch":"claude/amazing-montalcini-00f35e","range":"1.51.6585-1.51.6604","task":"ASKAI-INSIGHT-001","beat":"2026-11-16T11:04:17.632Z"}
{"id":"sh_mxa7qitk_g64t","started":"2026-12-05T09:31:23.773Z","host":"Gabo-PC","worktree":"routine-antcv-nightly-mxa7pxk7","branch":"HEAD","range":"1.51.6827-1.51.6846","task":"antcv-nightly 2026-12-05","beat":"2026-12-05T09:31:23.827Z"}
{"id":"sh_my3pqo7k_7287","started":"2026-12-26T01:00:42.939Z","host":"Gabo-PC","worktree":"diagrams-default","branch":"shift-tmp","range":"1.51.6988-1.51.7007","task":"DIAGRAMS-DEFAULT-001 (re-claim, overtaken): letter diagram + CV cycle diagram default-on (gen-runner + PWA)","beat":"2026-12-26T01:00:42.987Z"}
{"id":"sh_my4or6ql_7u2","started":"2026-12-26T17:20:53.511Z","host":"Gabo-PC","worktree":"preview-sidebar","branch":"HEAD","range":"1.51.7068-1.51.7087","task":"PREVIEW-PAGE2-JUMP-001 re-land: #415 closed unmerged, quartet re-bump above 1.51.7028","beat":"2026-12-26T17:20:53.564Z"}
{"id":"sh_my4p6sgg_3we6","started":"2026-12-26T17:33:01.495Z","host":"Gabo-PC","worktree":"charming-montalcini-9c15a7","branch":"shift-tmp","range":"1.51.7148-1.51.7167","task":"SKYLAB-MARGIN-DEFAULT-001 (re-claim, 7028 overtaken): margin CV photo centred, accent bar + full-height last page, Tools + Personal main blocks","beat":"2026-12-26T17:33:01.541Z"}
{"id":"sh_my4p76nq_460","started":"2026-12-26T17:33:19.898Z","host":"Gabo-PC","worktree":"danish-cv-lang","branch":"shift-ops","range":"1.51.7168-1.51.7187","task":"DANISH-AD-CV-001 (re-claim, 7088 overtaken): Danish ad gives a Danish CV; tab language one value","beat":"2026-12-26T17:33:19.947Z"}
{"id":"sh_my4paiqz_52dt","started":"2026-12-26T17:35:55.544Z","host":"Gabo-PC","worktree":"admiring-ritchie-92144f","branch":"claude/mystifying-khayyam-b871bc","range":"1.51.7188-1.51.7207","task":"PWA-COST-METER-OPUS55-001 (row 115) meter by model id + SONNET-56: sonnet-5-6 everywhere","beat":"2026-12-26T17:35:55.599Z"}
{"id":"sh_my4pak4h_5s23","started":"2026-12-26T17:35:57.345Z","host":"Gabo-PC","worktree":"routine-antcv-nightly-my4pa1el","branch":"HEAD","range":"1.51.7188-1.51.7207","task":"antcv-nightly 2026-12-26","beat":"2026-12-26T17:35:57.391Z"}
{"id":"sh_my4pje0w_1kts","started":"2026-12-26T17:42:49.317Z","host":"Gabo-PC","worktree":"routine-antcv-demand-seed-weekly-my4padyw","branch":"HEAD","range":"1.51.7228-1.51.7247","task":"demand-seed weekly 2026-12-26","beat":"2026-12-26T17:42:49.357Z"}
{"id":"sh_my4pnx3b_exy0","started":"2026-12-26T17:46:20.653Z","host":"Gabo-PC","worktree":"adoring-diffie-f90334","branch":"shift-panel","range":"1.51.7248-1.51.7267","task":"PANEL-CHURN-001 (re-claim, 7208 overtaken): idle section-panel churn, PR #420","beat":"2026-12-26T17:46:20.697Z"}
<!-- SHIFT:END -->

_No active claims when the block above is empty. Each line is
`{"id","started","host","worktree","branch","range","task","beat"}` (UTC ISO times)._

## Why this shape

- **JSONL, one claim per line** — line-oriented so two sessions claiming at once merge
  cleanly instead of conflicting; trivially machine-parseable; still human-readable.
- **Committed to `main`** — the ledger travels the same channel as the code, so a `pull`
  that gets you the latest code also gets you the latest claims. No side database.
- **Version-range reservation, not a global lock** — sessions run fully in parallel; they
  only agree not to step on each other's version numbers + to work in separate worktrees.
- **Reads are origin-authoritative** — `status`/`next-version`/`claim` read the ledger from
  `origin/main` (fetch + `git show`), NOT the local working copy, so a session with uncommitted
  WIP (which can't `pull --rebase`) still sees every active claim and can't double-claim a range.
- **Writes are re-applied on conflict** — every command rewrites the whole block, so when a
  push is rejected because `origin/main` moved, the `pull --rebase` conflicts on the block. The tool
  rebuilds the block from origin's CURRENT rows plus its own change and continues the rebase
  (a row another session pushed meanwhile survives). A conflict anywhere else aborts the rebase
  and prints `NOT PUSHED`: your change is then committed locally only — fix before continuing.
- **Released ranges are not reused** — the high-water mark advances past every claimed range
  (release/claim commit subjects carry the range end), so numbers are burned rather than recycled.
  This is deliberate: a never-reused number can never collide with an in-flight deploy of the old one.

All scheduled/recurring routines are bound by this too — see `docs/qa/SCHEDULED_ROUTINES.md`.
