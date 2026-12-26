# Session Log — 2026-12-26 (CLUSTER-QUAL-001 demand-seed, desktop)

Scope: `antcv-demand-seed-weekly` on Gabo-PC (Opus 5.6), started by the owner by hand. Preflight
exit 3 (owner WIP in the shared clone) → worktree `routine-antcv-demand-seed-weekly-my4padyw`.
Previous start on this machine 2026-12-05 (21.7 d; cadence is monthly since 2026-12-07).
Lane 1.51.7228-1.51.7247.

**Duplicate-run check: none.** Newest artefact 2026-12-07 (19 days). No open demand-seed PR.

## CLOSED this run

- **Gates: both PASS.** Write token: empty probe → 400 `no_known_clusters`. Search: `/api/cse-search`
  → 200, `source: brave`. Row 102 has been closed since 2026-10-05; the stored prompt still calls it open.
- **Research: 10 clusters, 4 changed (order only), 6 re-confirmed. No adds, no drops.** First run with
  full ad text for most clusters: JobTech open API (Sweden), deduplicated, script tally with match checks.

| cluster | change | evidence |
|---|---|---|
| `data_analytics` | BI 3→2, Excel 2→3 | HiResume n=798 US: viz 53, Excel 26%. JobTech n=46: BI + viz 61, Excel 9%. BI above Excel in 6 of 9 samples |
| `finance` | budgeting & variance 9→7 | JobTech n=279, 177 employers: budget 58, ERP 42, BI 27% |
| `people_soft` | AI literacy 4→7 | JobTech n=87 HR generalist / HRBP: labour law 85, recruiting 82, analytical 24, AI 15% |
| `medical_secretary` | re-ranked, see below | Jobnet 24 East DK + JobTech 19 Skåne, pooled with October n=49 |

- **`medical_secretary`:** admin 6→3, experience 14→7, pressure 16→11, booking 15→13, coding 19→16,
  EPR 7→6; service 3→5, journal 5→10, IT 11→14, language 10→15, confidentiality 13→19.
  Ranks 10-17 sit within 8 points, so their order is weak.
- **Two false counts corrected.** (a) October's SE confidentiality share (83%) was the Region Skåne
  footer on public records; without it 0 of 19 Skåne ads and 6 of 127 Swedish ads name it. (b) The
  12-05 SE coding count (15/15) came from the pattern `KVÅ` matching inside "sjukvård". Explicit
  coding is 5 of 19; "registrering" 13 of 19. The coding check owed on row 125 is done.
- **Re-confirmed:** `pm_process`, `photonics_eng`, `research_phd`, `engineering_software`,
  `consulting`, `executive`. Shares are in each cluster's `changes_summary`.
- **Artefact** `docs/analysis/cluster_top20_research_2026-12-26.json`: script-built, 10 × 20, ranks 1..20,
  no duplicates, valid tiers, same item set as 12-07.
- **Client SEED** VERSION `1.51.7228`, row-equal 200/200, `activeClusters()` 10, promoted items score
  above 0, a nonsense line 0; DA and SV secretary ads and an FP&A ad classify correctly.
- **D1 push:** `{"ok":true,"clusters_updated":10,"total_inserted":247,"unknown":[]}`.
  Read-only verify: 10 clusters, 20 rows each, ranks 1..20, 0 rows written.
- **Tests:** pwa 2284 (2277 pass, 0 fail, 7 skipped); push + writer 20/20; cache-bust set and range OK.

## OPEN (carry forward)

- **Row 173 CLUSTER-AI-RANK-BASIS-001 (new):** AI r2 in `pm_process` and r1 in `consulting` rest on
  growth and wage-premium reports, not posting share.
- **Row 117:** rows with `weight_sum ≥ 1`: `consulting` now 18/20 (11/20 on 12-07); `photonics_eng` and
  `pm_process` 20/20, `executive` 15/20, `research_phd` 14/20, other five 0/20. The live lists of
  the first five mostly ignore this research. Owner decision still owed.
- **Row 125:** Jobindex answered 502 on all feeds (4 probes in one session, the regional feeds
  included). Jobnet gave a better Danish sample (62 ads with full bodies, mostly hospitals); make it
  the primary Danish source.
- **Stored prompt (owner):** row 102 is closed; the Danish leg should name Jobnet.

## Live verify

PASS. Deploy run 51984647367 success. antcv.pages.dev: `sw.js` CACHE `antcv-1.51.7228-demand-seed-refresh`,
`index.html` references `antcv-cluster-demand.js?v=1.51.7228-demand-seed-refresh`, the served file has
VERSION `1.51.7228` and equals the repo file. No item was added this run, so the new order is the check.
