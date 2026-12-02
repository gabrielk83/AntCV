# RELAY-COST-QUALITY-TUNE — weekly run 2026-12-02 (desktop, scheduled)

Scheduled desktop trigger (Gabo-PC), Opus 5.5. Shared clone DIRTY (owner WIP in `package.json`,
`workers/access-relay/`, an untracked DAMC doc). All work ran in the worktree
`~/antcv-worktrees/routine-antcv-relay-cost-quality-tune-mx6mav2h` off `origin/main` `77b14ba7`.
Duplicate-run check: no `COST_QUALITY_WEEKLY` file in the last 6 days (newest 11-25), so a full run.

No `pwa/` asset changed, no version consumed, no shift claim. Worker rate tables + tests only.

**`MODEL_ROLES` unchanged. Rollback value unchanged:**
`'{"writer":"anthropic","supervisor":"mistral","coherence":"openai","analysis":"mistral"}'`

**Headline:** the dated vendor changes listed on 11-25 landed. Four rates were stale. Fixed in all three mirrors
(RATES-2026-12-02-001). Telemetry stays blind: no `llm_calls` row since 2026-11-08 (24 days).

## 0. Data path + preflight

Preflight: token OK (expires 2026-12-09T13:47Z, 6.7 d left). Dispatch gap 7.0 d: weekly cadence, no fire missed.

No `ANTCV_ADMIN_TOKEN` / `ANTCV_RELAY_URL`, no D1 MCP connector. D1 read with wrangler from the shared clone's
`workers/access-relay` (`SELECT` only): raw `llm_calls` 30 d (188 rows) and `llm_provider_costs` (34 rows).
Snapshot per (provider, task) with costs recomputed from tokens, wrapped as `{rows:[...]}`, then
`relay-cost-quality-tune.mjs --data`. Vendor pages fetched raw with `curl`; Mistral `GET /v1/models` probed.

## 1. Step 1a — freshness audit: four stale rates, fixed

Mechanical diff: 95 token-priced rows parsed from the Anthropic, OpenAI and Gemini pages, each run through
`rateForStrict()` (relay) and `rateFor()` (proxy, demo-proxy). Mistral: 63 `/v1/models` ids, none resolves to `null`.

| id | before | vendor 2026-12-02 | error before | why |
|---|---|---|---|---|
| `gpt-5.6-sol` | [4,20] | [5,30] | 1.25x / 1.5x UNDER | promo ended 2026-11-30 |
| `gemini-4-carbon` | [2,10] | [4,20] | 2x UNDER | introductory price ended 2026-12-01 |
| `gemini-4-argon` | [2,10] | [4,20] | 2x UNDER | same; deprecated, routes to Carbon from 2026-12-15 |
| `gemini-2.5-pro` | [1.25,10] | [0.75,3.75] | 1.7x / 2.7x OVER | routes to `gemini-3.8-flash` since 2026-12-01 |

`gemini-2.5-flash` (our gemini pin) routes to `gemini-3.5-flash-lite` since 2026-12-01 at the same [0.30,2.50].
Comment updated, rate unchanged. Both Gemini 2.5 Flash and Pro sections are gone from the page.

None of the four is a pin or in a default cascade. PWA `C` map unaffected (provider-level: openai [0.75,4.5],
gemini [0.3,2.5]). The two `demo-enforcement.js` copies stay byte-identical.

**Pins verify:** `claude-sonnet-5` [2,10], `claude-opus-4-8` / `claude-opus-5` [5,25], `claude-opus-5-5` [4,20],
`claude-fable-5` / `-5-1` [10,50], `-5-2` [8,40], `claude-haiku-4-5` [1,5], `claude-haiku-5-5` [0.10,0.50];
`gpt-5.4-mini` [0.75,4.5], `gpt-5.5` [5,30]; `mistral-large-latest` [0.70,2.10] (alias still Large 4, fifth week);
`gemini-2.5-flash` [0.30,2.50]. No new Anthropic model id. `gemini-4-neon` [3,15] and `gemini-4-hydrogen` [1.5,7.5]
were already right; now pinned by test.

**Tests:** freshness **54/54** each (was 52; `VENDOR_CATALOGUE_2026_12_02` added; older rows for the four ids moved to
the new vendor rate, a vendor change, not a trim); relay mirror **18/18** (was 17); `run-tests.mjs` ALL PASS.

**Left unkeyed by rule (17 non-token rows):** Gemini live, live-translate, transcribe, TTS, image (incl. Nano Banana 2.1,
2.5 Flash Image), Genie 4, robotics; plus the OpenAI and Mistral exclusions listed 11-25.

**Dated vendor changes ahead:**
- **2026-12-15:** `gemini-4-argon` routes to `gemini-4-carbon` (same [4,20]).
- **2026-12-31:** GPT-6 Rosalind, the -law and -healthcare configurations: promo "at least through" this date.
- **2027-01-01:** Gemini 3.6 / 3.8 Flash double to [1.50,7.50]. That moves `gemini-2.5-pro` (routed) too. Re-key at the
  first tune after.
- **2027-02-28 / 03-01:** GPT-6.2 Astra / Sol Ultrafast multiplier 3x → 6x (not keyed; Ultrafast is not used).

## 2. Step 1b — cost-source audit: two D1 rows wrong, owner-gated

(i) `llm_provider_costs` (34 rows, unchanged since 11-25). The 11-25 mistral INSERT was **not applied**.
Now two rows win over the corrected table:

```sql
INSERT INTO llm_provider_costs (provider, model, prompt_cost_per_1m_tokens, completion_cost_per_1m_tokens, effective_from) VALUES
  ('mistral', 'mistral-large-latest', 0.70, 2.10, 1795564800), -- 2026-11-25T00:00Z, MISTRAL-LATEST-LARGE4-001 (owed since 11-25)
  ('gemini',  'gemini-2.5-pro',       0.75, 3.75, 1796083200); -- 2026-12-01T00:00Z, RATES-2026-12-02-001 (routes to gemini-3.8-flash)
```

Not applied by this run. `gemini-2.5-pro` has no traffic; the mistral row affects every mistral call.
`gpt-5.4-mini` and `gemini-2.5-flash` rows match the audited rate.

(ii) PWA `C` map: anthropic/claude [2,10], openai [0.75,4.5], mistral [0.7,2.1], gemini [0.3,2.5] = audited mirrors at
provider level. Row 115 stands.

(iii) Recompute from raw tokens (30 d, 2026-11-02 → 12-02; same 188 rows as 11-19 and 11-25):

| task | provider | n | stored $ | at Large 4 $ |
|---|---|---|---|---|
| long_context | openai | 165 | 1.457829 | 1.457824 |
| analysis | mistral | 11 | 0.085481 | 0.119672 |
| parse_jd | mistral | 2 | 0.050782 | 0.071096 |
| consensus_reinforce | openai | 2 | 0.016571 | 0.016571 |
| compress | openai | 2 | 0.013590 | 0.013590 |
| consensus_poll | openai | 2 | 0.008646 | 0.008646 |
| consensus_poll | mistral | 2 | 0.005766 | 0.008072 |
| consensus_poll | gemini | 2 | 0.001819 | 0.001819 |
| **TOTAL** | | **188** | **1.640484** | **1.697290** |

Stored reconciles at the Large 3 rate (1.640479). None of this week's four re-priced ids appears in the data.

## 3. Traffic + scoring — blind week, no flip

**7 d (2026-11-25 → 12-02): 0 `llm_calls`.** D1 `MAX(ts)` = 2026-11-08T13:05Z, 241 rows all-time. Not an outage by itself:
gen-runner, gen-job and Claude-built packages do not log. The 30 d window still holds all 188 rows; they age out
after 2026-12-08, so next week's tune will be blind on both windows unless the in-app cascade runs.

`relay-cost-quality-tune.mjs --data`: 7 d → **BLIND**; 30 d → **no change** at both Mistral rates.

| role | head | evidence (30 d, recomputed) | decision |
|---|---|---|---|
| writer | anthropic | no telemetry | keep |
| supervisor | mistral | no telemetry | keep |
| coherence | openai | no telemetry | keep |
| analysis | mistral | cq=68.1 n=13 $0.01467/call (95.4 / $0.01048 at Large 3), 100% ok, 0 retries | keep (n<20, sole provider) |
| kernel | anthropic default | no telemetry | keep |

All 188 calls: 100% success, 0 retries, 0 malformed / placeholder / fabrication / banned-word flags. They ran on Large 3.

Client-dispatch levers (owner-gated `ee()` change, unchanged): `long_context` openai $0.0088/call (86% of 30 d spend);
compress $0.0068/call; consensus_poll $0.0043/call; consensus_reinforce $0.0083/call.

## 4. Deploy

- **PWA:** no change.
- **access-relay: DEPLOYED.** Only `bbbe40da` sits on `workers/access-relay` since the 11-25 deploy of `09d14274`.
  `deploy.yml target=access-relay mode=deploy` run **46972445457** from `bbbe40da` success (lint, unit-tests,
  deploy-worker); new version `8059e300` 21:16Z; `/health` 200 `auth-41-jt-doc-size`.
- **proxy + demo-proxy: OWED, owner call (row 147).** Last deployments 2026-11-05. A deploy also ships POSTING-GUARD-001.
  The undeployed demo cap now runs four rate tables behind (11-12, 11-19, 11-25, 12-02).

## 5. Owed / owner calls

1. **D1 INSERTs** in §2 (mistral owed since 11-25; gemini-2.5-pro new).
2. **Mistral pin** (row 157): keep Large 4 or pin `mistral-large-2512`. Unchanged.
3. **proxy + demo-proxy deploy** (row 147).
4. **Telemetry ageing out:** the last 188 rows leave the 30 d window on 2026-12-08. A short in-app session before the
   12-09 tune gives it something to score.
5. **Row 124:** `PROVIDER_MODELS` tails unchanged. The gemini head `gemini-2.5-flash` is now served by 3.5 Flash-Lite.
   Owner call whether to name `gemini-3.5-flash-lite` explicitly.
6. **Row 115:** unchanged, no claude call in 30 d.
7. **Scheduled prompt text** still stale: `gpt-5.5 [30,60]` (vendor [5,30], fifth week) and `mistral-large [0.5,1.5]` as the
   live pin (now `mistral-large-latest` [0.70,2.10]).
