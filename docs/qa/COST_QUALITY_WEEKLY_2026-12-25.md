# RELAY-COST-QUALITY-TUNE — owner-requested full run 2026-12-25 (desktop, off-cycle)

Owner 2026-12-25: "continue with all including the monthly cost tune - many new agents were released". Off-cycle
full run (next slot 2027-01-15). Spawned session on Gabo-PC, Opus 5.5, worktree
`.claude/worktrees/admiring-ritchie-92144f` off `origin/main` `ae3d0597`. Scoring window = since the previous run
(2026-12-19T00:00Z). Owner overrides: DUPLICATE-RUN CHECK skipped (12-19 report exists); focus on model freshness.

No `pwa/` asset changed, no version consumed, no shift claim. Worker rate tables + tests only.

**`MODEL_ROLES` unchanged. Rollback value unchanged:**
`'{"writer":"anthropic","supervisor":"mistral","coherence":"openai","analysis":"mistral"}'`

**Headline:** four new ids keyed (RATES-2026-12-25-001): Claude Opus 5.6 and GPT-6.2 Cyber were mispriced, Claude
Sonnet 5.6 and GLM-5.4 were right by accident. Two owner-gated pin swaps proposed (Opus 5.6, Sonnet 5.6, same price).
Telemetry: one analysis request on 12-24, no flip.

## 0. Data path + preflight

Preflight `start` exit 0 (worktree clean). Dispatch gap 5.1 d. Token OK, expires 2026-12-31T08:52Z (6.4 d).
No `ANTCV_ADMIN_TOKEN` / `ANTCV_RELAY_URL`; D1 read with wrangler from the shared clone's `workers/access-relay`
(`SELECT` only). Vendor pages fetched raw with `curl`: Anthropic pricing `.md` + models overview `.md`, OpenAI
pricing `.md`, Gemini pricing `.md.txt`, Mistral `docs.mistral.ai/inference/pricing` HTML stripped. Mistral
`GET /v1/models` probed (read-only, owner key).

## 1. Step 1a — freshness audit: four new ids, keyed

Mechanical diff: 103 token-priced text rows (Anthropic 23, OpenAI 43, Gemini 17, Mistral live ids 20) through
`rateForStrict()` (relay) and `rateFor()` (proxy, demo-proxy). 101 matched before the fix, 2 missed.

| id | before (relay / proxy) | vendor 2026-12-25 | error before |
|---|---|---|---|
| `claude-opus-5-6` | [5,25] / [5,25] (via `claude-opus-5`) | [4,20] | 1.25x OVER |
| `gpt-6.2-cyber` | null / [3,15] | [40,200] (>272k [80,300]) | 13x UNDER |
| `claude-sonnet-5-6` | [2,10] (via `claude-sonnet-5`) | [2,10] | right by accident; keyed so a split cannot drift |
| `zai-glm-5-4` | [1.4,4.4] (via `zai-glm`) | [1.40,4.40] | right by accident; keyed |

All four keyed in the three mirrors with a dated comment. The two `demo-enforcement.js` copies stay byte-identical.
None is a pin or in a default cascade: `PROVIDER_MODELS` untouched. PWA `C` map unaffected (provider-level).

**New ids already right, now pinned by test:** `gpt-6.3-astra-law` [8,40], `gpt-6-astra-law` [10,50],
`gpt-6.1-terra-healthcare` [1,5], `gpt-6-luna-healthcare` [0.10,0.50], `gpt-5.5-cyber-preview` [12.50,75],
`gemini-omni-1.2-flash` [1.50,9]. Each resolves through its base key.

**Anthropic lineup (models overview 2026-12-25):** Fable 5.2 [8,40], **Opus 5.6** [4,20], **Sonnet 5.6** [2,10],
Haiku 5.5 [0.10,0.50] (prompts >100k [0.50,2.50]). Mythos 5.2 / 5.1 / 5 (limited) [8,40] / [10,50] / [10,50]. Opus 5.6 is
the vendor's "start here" model. The routine brief listed Opus 5.5 / Sonnet 5.5 as current; the page has moved on.

**Pins verify:** `claude-sonnet-5` [2,10], `claude-opus-4-8` / `claude-opus-5` [5,25], `claude-opus-5-5` [4,20] (gen pin),
`claude-sonnet-5-5` [2,10], `claude-fable-5` / `-5-1` [10,50], `-5-2` [8,40], `claude-haiku-4-5` [1,5], `claude-haiku-5-5`
[0.10,0.50]; `gpt-5.4-mini` [0.75,4.5], `gpt-5.5` [5,30]; `mistral-large-latest` [0.70,2.10] (alias still Large 4,
seventh check); `gemini-2.5-flash` [0.30,2.50].

**Tests:** freshness **58/58** each (was 56; `VENDOR_CATALOGUE_2026_12_25` added); relay mirror **20/20** (was 19);
`run-tests.mjs` ALL PASS.

**Excluded by rule:** Gemini `genie-4` (**new**; real-time world/video generation on the Interactions API), live-1 /
live-duplex-1 / 4-live / live-translate / transcribe-1 / transcribe-live-1 / 3.5-transcribe(-live), TTS, image (Nano Banana
3 / 2.1 / 2 / 2 Lite / Pro / 1), Lyria, Decision 1 / 2, embeddings, robotics ER 2; Gemma 4 (no API price). OpenAI realtime,
audio, transcribe, image, embedding, moderation, fine-tuned snapshots. Mistral voxtral, OCR, embed, moderation, Timestral
(self-hosted).

**Page notes, no key change:**
- Mistral page lists Magistral Small [0.50,1.50] and Magistral Medium [2,5], but `/v1/models` still serves
  `magistral-small-latest` / `magistral-medium-latest` as aliases of `mistral-small-2603` / `mistral-medium-latest`. The
  keys follow the live alias target ([0.15,0.60] / [1.50,7.50]). Medium 3.5 is not on the page; its key stays for the live id.
- Mistral 7B [0.25,0.25] is on the page with no live id in `/v1/models`. Not keyed.
- Gemini 3.5 Flash, 3.7 Flash, 3 Flash and 4 Argon are off the page. Keys kept for explicit-id calls.
- Mistral: `voxtral-mini-*-2602` and `voxtral-mini-tts-2603` deprecate 2027-02-28. Not used by AntCV.

**Dated vendor changes ahead:**
- **2026-12-31:** OpenAI promo ends "at least" here for GPT-6 Astra for Law, GPT-6.2 Astra for Law, GPT-6 Rosalind and
  the -healthcare configurations. GPT-6.3 Astra for Law promo runs to 2027-03-31.
- **2027-01-01:** Gemini 3.x rises (3.8 Flash [0.75,3.75] → [1.50,7.50]; 3.6 Flash the same; more rows). `gemini-2.5-pro`
  bills at 3.8 Flash, so it moves too. The next monthly tune is 2027-01-15.
- **2027-01-12:** Gemini 4 cache writes bill 1.25x base input. Caching is not modelled in the tables.
- **2027-03-01:** OpenAI Ultrafast for GPT-6.2 Astra / Sol goes to 6x Standard. Ultrafast is not modelled.

## 2. Step 1b — cost-source audit

(i) `llm_provider_costs`: 34 rows, unchanged since 11-25. The two owed INSERTs are still **not applied**:

```sql
INSERT INTO llm_provider_costs (provider, model, prompt_cost_per_1m_tokens, completion_cost_per_1m_tokens, effective_from) VALUES
  ('mistral', 'mistral-large-latest', 0.70, 2.10, 1795564800), -- 2026-11-25T00:00Z, MISTRAL-LATEST-LARGE4-001 (owed since 11-25)
  ('gemini',  'gemini-2.5-pro',       0.75, 3.75, 1796083200); -- 2026-12-01T00:00Z, RATES-2026-12-02-001 (owed since 12-02)
```

Not applied by this run (owner-gated). No row needed for the four new ids (no traffic). The window's only priced model,
`mistral-medium-latest`, has a D1 row at [1.50,7.50] = audited rate.

(ii) PWA `C` map: claude [2,10], openai [0.75,4.5], mistral [0.7,2.1], gemini [0.3,2.5] = audited mirrors at provider
level (`llm-cost-provider-rates.test.mjs` green). Row 115 stands.

(iii) Recompute from raw tokens: 1 priced row. `mistral-medium-latest` 7,115 in + 2,728 out at [1.50,7.50] = $0.031133;
stored `estimated_cost_usd` 0.031133. Reconciles to the cent.

## 3. Traffic + scoring — no flip

D1 `llm_calls` since 2026-12-19: **4 rows, one request**, 2026-12-24 15:56-15:58Z, task `analysis`, provider mistral:

| model | ok | retry | latency | tokens |
|---|---|---|---|---|
| `mistral-large-latest` (head) | 0 | 0 | 60,000 ms (timeout) | — |
| `mistral-large-2411` (retired, row 124) | 0 | 1 | 159 ms | — |
| `mistral-large-2407` (retired, row 124) | 0 | 1 | 60,000 ms (timeout) | — |
| `mistral-medium-latest` | 1 | 1 | 14,597 ms | 7,115 / 2,728 |

The request took about 135 s end to end; 60 s of that went to a retired tail id. First in-app cascade traffic since 11-08.

`relay-cost-quality-tune.mjs --data` (snapshot recomputed at audited rates): analysis mistral n=4, ok 25%, below the
0.90 floor and the n≥20 sample floor → keep. Other roles: no telemetry → keep.

| role | head | evidence | decision |
|---|---|---|---|
| writer | anthropic | none | keep |
| supervisor | mistral | none | keep |
| coherence | openai | none | keep |
| analysis | mistral | n=4, 1 request, ok 25% | keep (thin; no eligible challenger) |
| kernel | anthropic default | none | keep |

One request is not evidence for a flip. It does sharpen row 124: the retired tail ids cost a full timeout.

## 4. Head changes — proposed, owner-gated, not applied

1. **Gen pin `claude-opus-5-5` → `claude-opus-5-6`.** Same [4,20]. Newer (knowledge cutoff Oct 2026 vs Jun), the vendor's
   default pick, retirement not before 2027-12-21. Thinking is always on, same as 5.5, so the `effort:'low'` path holds.
   A writer/gen change: owner call. Touches `pwa/app.src.js` `q()` + `app.js` (cache-bust set, shift lane) and both
   `multi-llm.js`. Suggest a gen benchmark run (`COST_QUALITY_BENCHMARK_2026-07-11.md` method) before the swap.
2. **Anthropic cascade head `claude-sonnet-5` → `claude-sonnet-5-6`.** Same [2,10]. Thinking is "Adaptive (always on)":
   `thinking:disabled` would 400, as on `sonnet-5-5` (OPUS55-ADOPT-001 regex in both `index.js`). Needs that path checked
   before the swap. Owner call (cascade edit = adoption, 1a-bis(ii)).
3. **No other candidate.** GPT-6.2 Cyber is trusted-access at [40,200]; GLM-5.4 has no price or quality edge over the
   current mistral head. `claude-haiku-5-5` [0.10,0.50] remains the cheapest Anthropic option for supervisor/analysis; no
   telemetry to score it.

## 5. Deploy

- **PWA:** no change.
- **access-relay: DEPLOYED.** This run's `model-rates.js` change (`6e98f8dc`) was the only commit on `workers/access-relay`
  since the 12-19 deploy `b00f3c02`. `deploy.yml target=access-relay mode=deploy confirm=access-relay` run **51765304168**
  success (lint, unit-tests, deploy-worker); new version `0860beb9` 2026-12-25T09:46Z; `/health` 200 `auth-41-jt-doc-size`
  (VERSION string not bumped, as on 12-19).
- **proxy + demo-proxy: OWED, owner call (row 147).** cv-proxy 2026-11-05T10:07Z, antcv-demo-proxy 2026-11-05T08:38Z.
  A deploy also ships POSTING-GUARD-001. The demo cap now runs six rate tables behind (11-12 … 12-25).

## 6. Owed / owner calls

1. **D1 INSERTs** in §2 (mistral owed since 11-25; gemini-2.5-pro since 12-02).
2. **Pin swaps** in §4 (Opus 5.6 gen pin; Sonnet 5.6 cascade head).
3. **Row 124:** retired mistral tail ids cost a 60 s timeout on 12-24. Replace with `mistral-large-2512` /
   `mistral-medium-2604` or drop.
4. **Row 157:** keep Large 4 or pin `mistral-large-2512`. The head timed out on the only request this window.
5. **proxy + demo-proxy deploy** (row 147).
6. **2027-01-01 Gemini rise** lands before the 01-15 tune. A one-off run on 2027-01-02 would re-key it.
7. **Scheduled prompt text** still stale (`gpt-5.5 [30,60]`, `mistral-large [0.5,1.5]` as live pin, no Claude 5.6 ids).
   The repo tables win.
