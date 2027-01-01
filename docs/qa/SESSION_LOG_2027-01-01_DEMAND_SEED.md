# Session Log — 2027-01-01 (CLUSTER-QUAL-001 demand-seed, desktop)

Scope: `antcv-demand-seed-weekly` on Gabo-PC (Opus 5.6), monthly slot 01-01 22:00, started 22:27.
Preflight exit 3 (owner WIP in the shared clone) → worktree `routine-antcv-demand-seed-weekly-mydi76fg`.

**Duplicate-run check: HIT.** The artefact of 2026-12-26 is 6 days old (the limit is 6). No second
refresh: no research, no artefact, no seed change, no D1 write, no version number, no shift claim.

## CLOSED this run

- **Cross-check of the 12-26 run: PASS.**
  - Live: `index.html` references `antcv-cluster-demand.js?v=1.51.7228-demand-seed-refresh`; the served
    file has VERSION `1.51.7228` and equals the repo file (SHA-1, line endings normalised).
    `sw.js` CACHE is `antcv-1.51.7528-partial-overlap` = repo (a later release).
  - D1 (read-only SELECT): 10 clusters, 20 rows each, ranks 1..20 distinct, all written
    2026-12-26 17:44 UTC. The five clusters without JD signal (`data_analytics`, `engineering_software`,
    `finance`, `medical_secretary`, `people_soft`) hold the artefact's items in the artefact's order.
  - No open demand-seed PR.
- **Write token:** empty probe → 400 `no_known_clusters` (accepted). Search leg not probed, not needed.

## OPEN (carry forward)

- **Row 117:** `weight_sum ≥ 1` split unchanged since 12-26. Owner decision still owed.
- **Row 173:** AI r2 in `pm_process` and r1 in `consulting` have no posting-share basis.
- **Row 178 TEST-CRLF-SLICE-001 (new):** the pwa suite has 1 failure on this desktop, from PR #431: a test slices source with LF
  and breaks on a CRLF checkout. It passes 4/4 on LF. Not caused by this run, not fixed here.
- **Row 125:** the next full run should use Jobnet as the primary Danish source.
- **Stored prompt (owner):** row 102 is closed; the Danish leg should name Jobnet.
- **Next slot:** 2027-02-01 22:00, a full run unless another refresh lands after 2027-01-25.
