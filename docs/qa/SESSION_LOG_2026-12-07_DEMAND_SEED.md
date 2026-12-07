# Session Log — 2026-12-07 (CLUSTER-QUAL-001 weekly demand-seed, cloud)

Scope: the weekly demand-seed routine (spec §7.6), claude.ai cloud routine, fresh clone, branch
`claude/weekly-demand-tuning-2026-12-07`. Touched: `docs/analysis/cluster_top20_research_2026-12-07.json`,
`docs/qa/*`, and D1 through the relay writer. No `pwa/` asset, no version consumed, no shift claim.

**Duplicate-run check.** Newest artefact 2026-11-30 (7 days, outside the 6-day window). Last
`feat(demand-seed)` commit on `origin/main` 2026-11-30. The desktop 2026-12-05 fire was a
duplicate-run cross-check (`docs(demand-seed)`, `413041ac`), not a refresh. No open demand-seed PR.
Full run.

## CLOSED this run

- **Gate 1, write token: PASS.** `CLUSTER_RESEARCH_TOKEN` (routine env). Empty-body probe → `400` = accepted.
- **Gate 2, search leg: PASS.** `CSE_PROXY_TOKEN` 64 chars, not AIza shape.
  `GET /api/cse-search?q=test` → `{"ok":true,"source":"brave"}`.
- **Research: 10 clusters. 0 changed, 10 re-confirmed. No adds, no drops.**
  - `pm_process`: Lumira, 37% of project-manager posts (112 of 300) ask for PMP / PgMP. Supports r1.
    Original-3 conservatism, order kept.
  - `engineering_software`: dev.to analysis of 360,000 postings: AI 19.8% (top hard skill),
    Python 18.6%, SQL 11.7%, AWS 11.3%. Consistent with r1 / r2. No reorder.
  - `data_analytics`: oaki.io remote analyst roles n=72: SQL 27, Python 11, Looker 7, dbt 7,
    Tableau 5, R 5. Skillenai 3,713 postings / 90 d: SQL most named. SQL r1 confirmed. Python vs
    BI still split across sources, order kept.
  - `finance`: Vena, advanced spreadsheet skills in 82% of FP&A-manager JDs; Aleph, Excel in 52%
    of finance postings. Supports r1.
  - `consulting`: CACM, AI skill in 62% of client-facing AI postings (AI-role subset). Consistent with r1.
  - `people_soft`: Sumble, HRIS share of posts flat to 2026-08. No cross-item ranking.
  - `photonics_eng`, `research_phd`, `executive`: role listings (DTU / UCPH / SDU PhD and postdoc
    posts, a Region H nano-optics role, Ibsen openings) and market commentary. No per-skill share.
  - `medical_secretary`, DK leg only. Jobindex RSS `q=lægesekretær`, one page, named UA: 20 items,
    15 secretary-type hosted titles. Jobindex answered `429` after the 5th `/jobannonce/h<id>` body
    and then refused connections; retries at 6 s and 12 s spacing failed, so the leg stopped
    (respecting the throttle). DK n=5, all general practice (Vallensbæk Strand, Roskilde,
    Svenstrup, Kolding, h1719940): reception 5, team 5, admin 5, booking 5, service 4,
    independent 4, pathway 4, experience 4, pressure 4, structure 4, education 3, EPR 1,
    language 1, IT 1, clinic-assistant 1, journal 0, flex 0, confidential 0, referral 0, coding 0.
    No rank moves. Education r4 pin and clinic-assistant r20 hold. SE n=0 (JobTech blocked).
- **Artefact** `docs/analysis/cluster_top20_research_2026-12-07.json`, compiled by script from
  the 11-30 file. Validated: 10 clusters, 20 items each, ranks 1..20, no duplicates, valid tiers,
  top-20s identical to 11-30, `generated` = 2026-12-07, `supersedes` = 11-30.
- **Client SEED: skipped** (no cluster changed). VERSION stays `1.51.5139`. Sandbox load:
  row-equal 200/200, `activeClusters()` = 10; `classifyJD()` routes a Danish lægesekretær ad and a
  Swedish medicinsk sekreterare ad to `medical_secretary`, an FP&A ad to `finance`; `score()`
  102.6 on a promoted finance item, 0 on a nonsense line. No cache-bust.
- **D1 write (relay writer):** dry run 10 clusters / 200 quals. Live:
  `{"ok":true,"clusters_updated":10,"total_inserted":247,"unknown":[]}`, every cluster `recomputed:true`.
- **D1 verify (connector worked this week):** `__global_market__` 10 clusters × 20 rows, ranks
  1..20, `updated_at` 2026-12-07 for every cluster.
- **Row 117 split re-measured, unchanged.** `weight_sum ≥ 1`: photonics_eng 20/20, pm_process
  20/20, executive 15/20, research_phd 14/20, consulting 11/20; other five 0/20.
- **Tests:** `run-tests.mjs pwa` 2229/2229 pass. `check-register.mjs` OK.

## OPEN (carry forward)

- **Row 125, coding r19 promotion candidate.** The desktop 12-05 SE sample (n=15, 14 of 15
  Region Skåne) counted coding 15/15. The boilerplate check could not run from the cloud
  (JobTech CONNECT 403, seventh cloud week). The desktop reaches JobTech; the next desktop
  full run should do it.
- **Cloud egress allowlist.** Unreachable: `jobsearch.api.jobtechdev.se`, `antcv.pages.dev`,
  `candidate.hr-manager.net`. Jobindex throttles after ~5 bodies at 1.2 s spacing; next run
  should pace ≥ 5 s from the start.
- **Row 117** owner design decision still owed.

## Live verify

Not applicable: no `pwa/` asset changed. antcv.pages.dev unreachable from the cloud egress.
