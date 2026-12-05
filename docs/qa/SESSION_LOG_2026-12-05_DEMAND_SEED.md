# Session Log — 2026-12-05 (CLUSTER-QUAL-001 weekly demand-seed, desktop)

Scope: desktop Friday 22:00 fire of `antcv-demand-seed-weekly` on Gabo-PC (Opus 5.5). Preflight
`start` exit 3 (owner WIP in `package.json`, `workers/access-relay`, untracked DAMC doc) → worktree
`~/antcv-worktrees/routine-antcv-demand-seed-weekly-mx9oacv6` on `origin/main` `ccc100ed`.
Token OK (expires 2026-12-11T13:11:11Z, 6.5 d). Dispatch gap 7.1 d (previous desktop start 11-27).
Touched: `docs/qa/*` only. No `pwa/` asset, no version consumed, no shift claim, no D1 write.

**Duplicate-run check: HIT.** Newest artefact `cluster_top20_research_2026-11-30.json` (cloud
routine, commit `1fc4aaa3`), 5 days old, inside the 6-day window. No open demand-seed PR.
No second refresh. Gates 1-2 and steps 1-4 not run.

## CLOSED this run

- **Cross-check of the 2026-11-30 cloud run: PASS.**
  - Push applied: `1fc4aaa3` on `origin/main`; its log reports
    `{"ok":true,"clusters_updated":10,"total_inserted":247,"unknown":[]}`.
  - Seed live: antcv.pages.dev serves `antcv-cluster-demand.js?v=1.51.5139-demand-seed-refresh`,
    served file `VERSION = '1.51.5139'` (= repo; 11-30 changed no cluster, so no bump was due).
    `sw.js` CACHE `antcv-1.51.6807-cl-roller` = repo.
  - **D1 verify (the leg the cloud run skipped):** read-only wrangler SELECT on `ant_memory`,
    `__global_market__`: 10 clusters, 20 rows each, ranks 1..20, 200 rows read, 0 written.
    `updated_at` max 2026-11-30T06:16:51Z = the 11-30 push.
- **Row 117 split re-measured (cloud run skipped it).** Rows with `weight_sum ≥ 1`:
  `photonics_eng` 20/20 (max jd_count 11), `pm_process` 20/20 (max 7), `executive` 15/20 (max 1),
  `research_phd` 14/20 (max 2), `consulting` 11/20 (max 1). Other five 0/20. Identical to 11-22
  and 11-27. Note: counting `jd_count > 0` instead gives 20/20 for all five JD clusters, because
  retained floor-weight rows keep a jd_count; use `weight_sum ≥ 1` for this row.
- **SE Skåne leg run as a context sample (row 125 cadence gap; no artefact change).** JobTech open
  API `q=medicinsk sekreterare`, offsets 0/100, 1.2 s delay, named UA: 140 hits, **15 in Skåne
  län** (14 Region Skåne: Lund 4, Malmö 4, Ystad 2, Kristianstad 2, Helsingborg, Ängelholm; 1 Lund
  University admin post). First SE n > 0 since 10-25. Loose regex on headline + description,
  n=15: coding / classification 15, reception / patient contact 15, teamwork 15, administration
  15, journal / dictation 13, medical terminology 13, independent / structured 12, experience 11,
  service 11, EPR system 10, pace / flexibility 9, education 8, booking 8, IT 5, Swedish stated 4,
  confidentiality 1. The DK sample of 11-30 (n=12, GP only) counted coding 0. Pooled DK+SE
  (n=27) puts coding at 15/27; it ranks r19 today. Candidate move for the next full run, not
  applied here (duplicate-run rule; one week, one employer, loose match).

## OPEN (carry forward)

- **Row 117** owner design decision (jd_count threshold or blend). Split stable since 11-22.
- **Row 125** coding r19 vs SE 15/15: the next full run should check whether Region Skåne
  boilerplate drives the match (14 of 15 one employer) before promoting. Cloud egress allowlist
  (JobTech, Jobnet, sundhedsjobs.dk) still owner-owed; the desktop reaches JobTech.
- **Cadence overlap** unchanged: the desktop Friday fire lands inside the cloud run's window
  every week. This run used the duplicate hit to run the SE leg read-only; owner may make that
  the standing rule.

## Live verify

Done as part of the cross-check above. No asset changed this run.
