# Session Log — 2026-11-30 (CLUSTER-QUAL-001 weekly demand-seed, cloud)

Scope: the weekly demand-seed routine (spec §7.6), claude.ai cloud routine, fresh clone, branch
`claude/weekly-demand-tuning-2026-11-30`. Touched: `docs/analysis/cluster_top20_research_2026-11-30.json`,
`docs/qa/*`, and D1 through the relay writer. No `pwa/` asset, no version consumed, no shift claim.

**Duplicate-run check.** Newest artefact 2026-11-23 (7 days, outside the 6-day window). Last
`feat(demand-seed)` commit on `origin/main` 2026-11-23 06:25 UTC. The desktop 2026-11-27 fire was a
duplicate-run cross-check (`docs(demand-seed)`), not a refresh. No open demand-seed PR. Full run.

## CLOSED this run

- **Gate 1, write token: PASS.** `CLUSTER_RESEARCH_TOKEN` (routine env). Empty-body probe → `400` = accepted.
- **Gate 2, search leg: PASS.** `CSE_PROXY_TOKEN` 64 chars, not AIza shape.
  `GET /api/cse-search?q=test` → `{"ok":true,"source":"brave"}`.
- **Research: 10 clusters. 0 changed, 10 re-confirmed. No adds, no drops.**
  - `engineering_software`: Rezifi count, 102,679 live careers-site postings on 2026-11-08:
    34% of engineering jobs name at least one AI skill (19% overall). Supports r2. No reorder.
  - `data_analytics`: dataelevateengineer substack top-25: SQL 71 / Excel 68 / Python 57 /
    Power BI 46% (n not stated). Skillenai 90 d to 11-15: SQL, Python, Power BI, Tableau (rank
    only). SQL r1 and Excel r2 confirmed. Python vs BI disagrees across sources → order kept.
  - `finance`: Aleph: Excel in 52% of all finance postings. Supports r1. No other share.
  - `pm_process`: owlapply cites Excel ~22%, Office ~20%, MS Project ~7% of PM postings (n not
    stated). Below baseline evidence. Original-3 conservatism → kept.
  - `photonics_eng`, `research_phd`, `consulting`, `executive`, `people_soft`: relay search
    returned baseline sources, sector AI-demand reports (Lightcast/BPC, PwC, ManpowerGroup) or
    job-board listings. No per-skill posting share that overturns an order.
  - `medical_secretary`, DK leg only. Jobindex RSS `q=lægesekretær` + `q=sundhedsadministrativ`,
    one page each, 1.2 s delay, named UA: 39 unique items, 21 secretary/SAK titles (15 hosted,
    6 hospital r* external, 5 of 6 Region H). 12 hosted ads read in full via `/jobannonce/h<id>`;
    3 Aleris ads redirect to `candidate.hr-manager.net` (DNS-blocked). All 12 general practice /
    private clinic; East Denmark 8 of 12; 7 new since 11-23. DK n=12 counts: reception 12,
    team 12, admin 11, pathway 11, pressure 11, experience 10, booking 10, independent 9, IT 9,
    structure 9, service 8, education 6, journal 6, EPR 5, flex 5, clinic-assistant 5,
    confidential 3, referral 3, language 0, coding 0. Loose match, GP-only: no rank moves.
    Education r4 pin holds (all 6 hospital titles name lægesekretær / SAK). Clinic-assistant
    stays r20. SE n=0. Regional `.rss` returned 404.
- **Artefact** `docs/analysis/cluster_top20_research_2026-11-30.json`, compiled by script from
  the 11-23 file. Validated: 10 clusters, 20 items each, ranks 1..20, no duplicates, valid tiers,
  top-20s identical to 11-23, `generated` = 2026-11-30, `supersedes` = 11-23.
- **Client SEED: skipped** (no cluster changed). VERSION stays `1.51.5139`. Sandbox load:
  row-equal 200/200, `activeClusters()` = 10; `classifyJD()` routes a Danish lægesekretær ad and a
  Swedish medicinsk sekreterare ad to `medical_secretary`, an FP&A ad to `finance`; `score()`
  102.6 on a promoted finance item, 0 on a nonsense line. No cache-bust.
- **D1 write (relay writer):** dry run 10 clusters / 200 quals. Live:
  `{"ok":true,"clusters_updated":10,"total_inserted":247,"unknown":[]}`, every cluster `recomputed:true`.
- **Tests:** `run-tests.mjs pwa` 2224/2224 pass. `check-register.mjs` OK.

## OPEN (carry forward)

- **D1 verify skipped.** The Cloudflare-Developer-Platform connector refused its sign-in again.
  Row 117 split not re-measured (desktop measured it 2026-11-27, unchanged).
- **Cloud egress allowlist (row 125).** Unreachable: `jobsearch.api.jobtechdev.se` (SE Skåne
  leg, sixth week), `jobnet.dk` (leg d), `candidate.hr-manager.net`, `antcv.pages.dev`.
  Owner: add these hosts to the routine environment and re-authorize the Cloudflare connector.
- **Row 117** owner decision still owed.

## Live verify

Not applicable: no `pwa/` asset changed. antcv.pages.dev unreachable from the cloud egress.
