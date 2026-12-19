# RELAY-COST-QUALITY-TUNE — monthly run 2026-12-19 (desktop, scheduled, late)

Scheduled desktop trigger (Gabo-PC), Opus 5.5. Slot was 2026-12-15 22:00; it fired 2026-12-19 21:27 (app closed in
between). First run on the monthly cadence (lowered 2026-12-07). Scoring window = since the previous run (2026-12-02).
Shared clone DIRTY (owner WIP in `package.json`, `workers/access-relay/`, an untracked DAMC doc). All work ran in the
worktree `~/antcv-worktrees/routine-antcv-relay-cost-quality-tune-mxuvbqbq` off `origin/main` `638277b7`.
Duplicate-run check: no `COST_QUALITY_WEEKLY` file in the last 6 days (newest 12-02), so a full run.

No `pwa/` asset changed, no version consumed, no shift claim. Worker rate tables + tests only.

**`MODEL_ROLES` unchanged. Rollback value unchanged:**
`'{"writer":"anthropic","supervisor":"mistral","coherence":"openai","analysis":"mistral"}'`

**Headline:** telemetry fully blind (no `llm_calls` row since 2026-11-08; 7 d, 30 d and since-12-02 windows all empty).
Seven new token-priced ids keyed in all three mirrors (RATES-2026-12-19-001). No pin moved.

## 0. Data path + preflight

Preflight: dispatch gap 17.0 d (previous start 12-02; the 12-15 slot was missed while the app was closed).
**Token expires 2026-12-20T21:13Z (1.0 d).** Owner: re-save `~/.antcv/token` from a signed-in antcv.pages.dev tab.

No `ANTCV_ADMIN_TOKEN` / `ANTCV_RELAY_URL`, no D1 MCP connector. D1 read with wrangler from the shared clone's
`workers/access-relay` (`SELECT` only). Vendor pages fetched raw with `curl` (Anthropic `.md`, OpenAI `.md`, Gemini `.md.txt`,
Mistral `docs.mistral.ai/inference/pricing` HTML stripped); Mistral `GET /v1/models` probed.

## 1. Step 1a — freshness audit: seven new ids, keyed

Mechanical diff: 106 rows parsed from the Anthropic, OpenAI (Standard + specialized) and Gemini pages, each through
`rateForStrict()` (relay) and `rateFor()` (proxy, demo-proxy). 78 matched before the fix. Of the 28 misses, 3 were new
token-priced text ids; 25 are excluded by rule (below). Mistral: 67 `/v1/models` ids (was 63); 4 new text ids resolved `null`.

| id | before (relay / proxy) | vendor 2026-12-19 | error before |
|---|---|---|---|
| `gpt-6.3-astra` | null / [3,15] | [8,40] | 2.7x UNDER |
| `gpt-6.3-astra-healthcare` | null / [3,15] | [8,40] (via the astra key) | 2.7x UNDER |
| `gemini-helium` | null / [3,15] | [1.50,7.50] | 2x OVER |
| `mistral-5-nano` + `mistral-5-0-nano` | null / [3,15] | [0.105,0.30] | 29x / 50x OVER |
| `mistral-5-flash` + `mistral-5-0-flash` | null / [3,15] | [0.21,0.60] | 14x / 25x OVER |

None is a pin or in a default cascade. Pricing is not adoption: `PROVIDER_MODELS` untouched. PWA `C` map unaffected
(provider-level). The two `demo-enforcement.js` copies stay byte-identical.

**Pins verify:** `claude-sonnet-5` [2,10], `claude-opus-4-8` / `claude-opus-5` [5,25], `claude-opus-5-5` [4,20],
`claude-sonnet-5-5` [2,10], `claude-fable-5` / `-5-1` [10,50], `-5-2` [8,40], `claude-haiku-4-5` [1,5], `claude-haiku-5-5`
[0.10,0.50]; `gpt-5.4-mini` [0.75,4.5], `gpt-5.5` [5,30]; `mistral-large-latest` [0.70,2.10] (alias still Large 4, sixth
check); `gemini-2.5-flash` [0.30,2.50]. No new Anthropic model id.

**Tests:** freshness **56/56** each (was 54; `VENDOR_CATALOGUE_2026_12_19` added); relay mirror **19/19** (was 18);
`run-tests.mjs` ALL PASS.

**Excluded by rule (25 rows):** Gemini live / live-duplex / 4-live / live-translate / transcribe / 3.5-transcribe(-live),
TTS (3.8 Flash TTS, 3.8 Flash-Lite TTS, 3.1 Flash TTS, 2.5 Flash / Pro TTS), image (Nano Banana 3 **new**, 2.1, 3.1 Flash
Image, 3 Pro Image, 2.5 Flash Image), robotics ER 2, embeddings, **Gemini Decision 1 / 2** (Decisions API, input-only,
zero output tokens; new to this list). Mistral voxtral / OCR / embed / moderation. Note: the TTS ids contain a Flash key
and resolve to it (e.g. `gemini-3.8-flash-tts` → [0.75,3.75]); unchanged, AntCV never calls them.

`gemini-4-argon` is off the page (routes to Carbon since 12-15); key kept at [4,20].

**Dated vendor changes ahead:**
- **2026-12-31:** OpenAI promo on GPT-6 Rosalind, the -law and -healthcare configurations "at least through" this date.
- **2027-01-01:** Gemini 3.x prices rise (3.8 Flash [0.75,3.75] → [1.50,7.50]; more rows on the page). `gemini-2.5-pro`
  routes to 3.8 Flash, so it moves too. The next monthly tune is 2027-01-15: the tables will under-price these ids for two
  weeks. No AntCV traffic on them today.
- **2027-01-12:** Gemini 4 cache writes bill 1.25x base input. Caching is not modelled in the tables.

## 2. Step 1b — cost-source audit: two D1 rows still wrong, owner-gated

(i) `llm_provider_costs`: 34 rows, unchanged since 11-25. The 11-25 and 12-02 INSERTs were **not applied**:

```sql
INSERT INTO llm_provider_costs (provider, model, prompt_cost_per_1m_tokens, completion_cost_per_1m_tokens, effective_from) VALUES
  ('mistral', 'mistral-large-latest', 0.70, 2.10, 1795564800), -- 2026-11-25T00:00Z, MISTRAL-LATEST-LARGE4-001 (owed since 11-25)
  ('gemini',  'gemini-2.5-pro',       0.75, 3.75, 1796083200); -- 2026-12-01T00:00Z, RATES-2026-12-02-001 (owed since 12-02)
```

Not applied by this run. No new row needed for the seven new ids (no D1 row = the PWA-reported cost is used; no traffic).

(ii) PWA `C` map: anthropic/claude [2,10], openai [0.75,4.5], mistral [0.7,2.1], gemini [0.3,2.5] = audited mirrors at
provider level. Row 115 stands.

(iii) Recompute from raw tokens: nothing to recompute. 0 rows since 12-02.

## 3. Traffic + scoring — blind, no flip

D1 `llm_calls`: 213 rows all-time (retention trimmed it from 241), `MIN(ts)` 2026-09-28, `MAX(ts)` 2026-11-08T13:05Z.
**7 d, 30 d and since-12-02 windows: 0 rows.** The 30 d fallback was tried and is empty too.
`relay-cost-quality-tune.mjs --data` on the empty snapshot → **BLIND**, no change proposed.

| role | head | evidence | decision |
|---|---|---|---|
| writer | anthropic | none | keep |
| supervisor | mistral | none | keep |
| coherence | openai | none | keep |
| analysis | mistral | none | keep |
| kernel | anthropic default | none | keep |

Not an outage by itself: gen-runner, gen-job and Claude-built packages do not log. The owner is employed since 12-09 and
routines run at lower settings, so an idle in-app cascade is expected. The tune scores nothing until the cascade runs.

## 4. Deploy

- **PWA:** no change.
- **access-relay: DEPLOYED.** Only `5ff6182e` (this run) sits on `workers/access-relay` since the 12-02 deploy of `bbbe40da`.
  `deploy.yml target=access-relay mode=deploy confirm=access-relay` run **50536781442** success; new version `b00f3c02`
  2026-12-19T20:37Z; `/health` 200 `auth-41-jt-doc-size`. (A first dispatch, run 50536655831, omitted `confirm` and was refused by the gate.)
- **proxy + demo-proxy: OWED, owner call (row 147).** cv-proxy 2026-11-05T10:07Z, antcv-demo-proxy 2026-11-05T08:38Z.
  A deploy also ships POSTING-GUARD-001. The undeployed demo cap now runs five rate tables behind (11-12, 11-19, 11-25,
  12-02, 12-19).

## 5. Owed / owner calls

1. **Token** expires 2026-12-20T21:13Z. Re-save it, or every desktop routine loses relay access.
2. **D1 INSERTs** in §2 (mistral owed since 11-25; gemini-2.5-pro since 12-02).
3. **Mistral pin** (row 157): keep Large 4 or pin `mistral-large-2512`. Unchanged.
4. **proxy + demo-proxy deploy** (row 147).
5. **Row 124:** `PROVIDER_MODELS` tails unchanged; owner call on naming `gemini-3.5-flash-lite` stands.
6. **Row 115:** unchanged, no claude call since 11-08.
7. **Scheduled prompt text** still stale: `gpt-5.5 [30,60]` (vendor [5,30]) and `mistral-large [0.5,1.5]` as the live pin
   (now `mistral-large-latest` [0.70,2.10]). The repo tables win.
8. **Monthly cadence vs dated vendor changes:** with one run a month, the 2027-01-01 Gemini rise lands two weeks before the
   next tune. Owner call whether a one-off run on 2027-01-02 is wanted.
