// =================================================================
//  demo-enforcement.js
//
//  Per-user spending cap enforcement for AntCV demo deployments.
//  Designed to live alongside the existing cv-proxy LLM proxy code:
//  when DEMO_MODE='true' is set on the Worker, every POST / and
//  /api/jd-analysis / /api/supervisor/check call is gated by a
//  per-user monthly USD cap (default $0.50) stored in KV.
//
//  Architecture:
//
//    - Pre-flight  : check current user's monthly usage. If at/over
//                    cap → reject with 429.
//    - Post-flight : parse provider's usage field from the response
//                    body, estimate USD cost, and bump the counter.
//    - All demo    : every response gets `X-AntCV-Demo: true` plus
//      responses     `X-AntCV-Demo-Used-Usd` and `X-AntCV-Demo-Cap-Usd`
//                    headers so the PWA can show a live indicator.
//
//  KV namespace : reuses ANALYTICS or KV_BINDING (whichever is bound).
//  KV key       : demo_usage:<sha256(email)[:32]>:<YYYY-MM>
//                 Value: JSON { usd_used, requests, last_at }
//                 TTL: 60 days (auto-cleanup of old months)
//
//  Cost model   : provider's `usage.input_tokens` + `output_tokens`
//                 multiplied by per-model rates in USD per 1M tokens.
//                 Rates are conservative — when in doubt, lean high
//                 so the cap kicks in faster on unknown models.
// =================================================================


// USD per 1 million tokens — [input_rate, output_rate]
//
// === Rates as of 2026-05-17 ===
// Verified against public pricing for the four supported providers.
// Re-audit quarterly; the next review window is 2026-08-17.
//
// AntCV LLM cost-tracking audit (v1.40.167) found that the previous
// table mispriced Claude Opus 4.5/4.6/4.7 by 3x — they all fell
// through to the legacy `claude-opus-4` substring at [15, 75], which
// is OLD Opus 4 / 4.1 pricing. From Opus 4.5 onward Anthropic dropped
// the flagship to $5/$25, so the demo cap was burning 3x too fast on
// every Opus 4.7 call. Specific entries below override the legacy
// substring match because the matcher sorts by key length, longest
// first (see rateFor below).
//
// Keys are CASE-INSENSITIVE substring matches against the response's
// `model` field (Anthropic/OpenAI/Mistral return the model name; we
// match the most specific key first).
//
// Rates verified against public pricing pages 2026-05-18:
//   • Anthropic platform.claude.com/docs/en/about-claude/pricing
//   • OpenAI    platform.openai.com/docs/pricing
//   • Mistral   mistral.ai/products/la-plateforme#pricing
//   • Gemini    ai.google.dev/pricing
// Any value updated below carries an inline date comment; values
// without one are unchanged from the last audit.
const RATES = {
  // Anthropic — current generation. Verified 2026-09-06 against platform.claude.com/docs/en/about-claude/pricing
  // (ANTHROPIC-RATES-2026-09-001). Three ids were missing and each fell through to a WRONG neighbour:
  //   'claude-opus-5'     matched no key   -> FALLBACK_RATE [3,15]  => 1.67x UNDER-price (and rateForStrict -> null)
  //   'claude-fable-5-1'  matched no key   -> FALLBACK_RATE [3,15]  => 3.3x UNDER-price
  // Longest-key-wins: 'claude-fable-5-1' MUST stay longer than 'claude-fable-5' (same rate today, but the
  // 5.1 cache-read rate differs and a future price split would silently land on the shorter key).
  // MYTHOS-RATES-2026-09-001 (2026-09-10): Claude Mythos 5 + 5.1 are on the pricing page at the Fable tier
  // [10,50] (limited availability, anthropic.com/glasswing). Neither had a key and neither shares a prefix
  // with an existing entry, so both fell to FALLBACK_RATE [3,15] = 3.3x UNDER-price (rateForStrict -> null).
  // Same longest-key-wins rule as the Fable pair: 'claude-mythos-5-1' MUST stay longer than 'claude-mythos-5'.
  // ANTHROPIC-55-RATES-2026-09-001 (2026-09-29): Opus 5.5 + Sonnet 5.5 are on the pricing page. Neither had a key,
  // and both sit on a 5.0 sibling's prefix, so longest-key-wins handed them the SIBLING's rate:
  //   'claude-opus-5-5'    matched 'claude-opus-5'    -> [5,25]  => 1.25x OVER-price (real [4,20])
  //   'claude-sonnet-5-5'  matched 'claude-sonnet-5'  -> [2,10]  => right by accident; explicit so a price split cannot drift
  // Both MUST stay longer than 'claude-opus-5' / 'claude-sonnet-5'.
  'claude-opus-5-5':     [4.00, 20.00],   // 2026-09-29 not an AntCV pin — priced so a BYOK/override call meters correctly
  'claude-sonnet-5-5':   [2.00, 10.00],   // 2026-09-29 not an AntCV pin
  // RATES-2026-12-25-001 (2026-12-25): Claude Opus 5.6 + Sonnet 5.6 are new on platform.claude.com pricing + models overview.
  //   'claude-opus-5-6'    matched 'claude-opus-5'    -> [5,25]  => 1.25x OVER in and out (real [4,20])
  //   'claude-sonnet-5-6'  matched 'claude-sonnet-5'  -> [2,10]  => right by accident; explicit so a price split cannot drift
  // Both MUST stay longer than 'claude-opus-5' / 'claude-sonnet-5'. Neither is an AntCV pin (gen pin stays claude-opus-5-5; swap is an owner call).
  'claude-opus-5-6':     [4.00, 20.00],   // 2026-12-25 vendor 'start here' model; same price as opus-5-5
  'claude-sonnet-5-6':   [2.00, 10.00],   // 2026-12-25 not an AntCV pin
  // ANTHROPIC-52-RATES-2026-11-001 (2026-11-12): Fable 5.2 + Mythos 5.2 are new on platform.claude.com pricing at [8,40].
  // Both matched the shorter 'claude-fable-5' / 'claude-mythos-5' keys -> [10,50] = 1.25x OVER in and out. Both MUST stay
  // longer than those keys. Not AntCV pins; priced so a BYOK/override call meters correctly.
  'claude-mythos-5-2':   [8.00, 40.00],   // 2026-11-12 limited availability
  'claude-fable-5-2':    [8.00, 40.00],   // 2026-11-12 newest Fable release
  'claude-mythos-5-1':   [10.00, 50.00],  // 2026-09-10 limited availability; not an AntCV pin — priced so a BYOK/override call meters correctly
  'claude-mythos-5':     [10.00, 50.00],  // 2026-09-10 limited availability
  'claude-fable-5-1':    [10.00, 50.00],  // 2026-09-06 most capable widely released tier; not an AntCV pin — priced so a BYOK/override call meters correctly
  'claude-fable-5':      [10.00, 50.00],  // 2026-09-06 previous Fable release, still served
  'claude-opus-5':       [5.00, 25.00],   // 2026-09-06 drop-in successor to opus-4-8 at the same price; the natural next flagship/thorough gen pin (owner-gated swap)
  'claude-sonnet-5':     [2.00, 10.00],   // 2026-09-06 the launch $2/$10 is now the STANDARD price — Anthropic cancelled the scheduled 2026-09-01 rise to $3/$15 (pricing page note 'claude-sonnet-5-introductory-pricing'). Was [3,15] here = 1.5x OVER-price on every sonnet-5 call and on the demo cap.
  'claude-opus-4-8':     [5.00, 25.00],   // 2026-07 flagship (AntCV gen pin since 1.51.332). Explicit entry: without it the string "claude-opus-4-8" falls through to the legacy `claude-opus-4` key at [15,75] and over-prices the cap 3x — the exact v1.40.167 bug this comment block documents.
  'claude-opus-4-7':     [5.00, 25.00],   // released 2026-04-16
  'claude-opus-4-6':     [5.00, 25.00],
  'claude-opus-4-5':     [5.00, 25.00],
  'claude-sonnet-4-6':   [3.00, 15.00],
  'claude-sonnet-4-5':   [3.00, 15.00],
  // ANTHROPIC-HAIKU55-RATES-2026-10-001 (2026-10-08): Claude Haiku 5.5 is on platform.claude.com/docs/en/about-claude/pricing,
  // priced by prompt length: [0.10,0.50] for prompts up to 100k tokens, [0.50,2.50] above. The id contains no existing key
  // ('claude-haiku-4-5' / 'claude-haiku-4' are not substrings of it), so it fell to FALLBACK_RATE [3,15] = 30x OVER on input
  // and rateForStrict() answered null. Pinned at the <=100k tier: the largest AntCV prompt in llm_calls is ~55k tokens.
  // Not an AntCV pin. Haiku 3.5 is now listed as retired (first-party); its key stays for older deployed models.
  'claude-haiku-5-5':    [0.10,  0.50],   // 2026-10-08 <=100k-token tier (>100k-token prompts bill [0.50,2.50])
  'claude-haiku-4-5':    [1.00,  5.00],
  // Anthropic — legacy (kept for older deployed models)
  'claude-3-haiku':      [0.25,  1.25],
  'claude-3-5-haiku':    [0.80,  4.00],
  'claude-haiku-4':      [1.00,  5.00],
  'claude-3-5-sonnet':   [3.00, 15.00],
  'claude-3-7-sonnet':   [3.00, 15.00],
  'claude-sonnet-4':     [3.00, 15.00],
  'claude-opus-4-1':     [15.00, 75.00],
  'claude-opus-4':       [15.00, 75.00],   // legacy Opus 4 base — superseded by 4.5+
  // OpenAI — GPT-5 family (added 2026-05-18 audit; launched 2025)
  // OpenAI — GPT-6 / GPT-5.6 generation. Verified 2026-09-10 against developers.openai.com/api/docs/pricing
  // (GPT56-ASTRA-RATES-2026-09-001). Four ids shipped since the last audit; none had a key:
  //   'gpt-6-astra'   matched no key   -> FALLBACK_RATE [3,15]  => 3.3x UNDER-price (real [10,50])
  //   'gpt-5.6-sol'   matched 'gpt-5'  -> [1.25,10]             => 3.2x UNDER on input (real [4,20])
  //   'gpt-5.6-luna'  matched 'gpt-5'  -> [1.25,10]             => 6.25x OVER on input (real [0.20,1.20])
  // Longest-key-wins is what lifts each of these off the shorter 'gpt-5' key — keep them explicit.
  // Pricing a model is not adopting it (1a-bis(ii)): PROVIDER_MODELS stays as is; these are priced so a
  // BYOK / explicit opts.models override meters correctly.
  // GPT6-SOL-LUNA-RATES-2026-09-001 (2026-09-29): three more GPT-6 ids, plus the two -pro tiers that sit on a
  // PINNED model's prefix. Verified against developers.openai.com/api/docs/pricing:
  //   'gpt-6-sol' / 'gpt-6.1-sol'  matched no key      -> FALLBACK_RATE [3,15] => 1.5x OVER (real [2,10])
  //   'gpt-6-luna'                 matched no key      -> FALLBACK_RATE [3,15] => 30x OVER (real [0.10,0.50])
  //   'gpt-5.5-pro'                matched 'gpt-5.5'   -> [5,30]               => 6x UNDER (real [30,180])
  //   'gpt-5.4-pro'                matched 'gpt-5.4'   -> [2.5,15]             => 12x UNDER (real [30,180])
  'gpt-6.1-sol':         [2.00, 10.00],  // 2026-09-29
  'gpt-6-sol':           [2.00, 10.00],  // 2026-09-29
  'gpt-6-luna':          [0.10, 0.50],   // 2026-09-29 cheapest OpenAI text model on the page
  'gpt-5.5-pro':         [30.00, 180.00], // 2026-09-29 MUST stay longer than 'gpt-5.5' (the thorough-tier pin)
  // GPT-CYBER-RATES-2026-10-001 (2026-10-08): the two Cyber tiers are on developers.openai.com/api/docs/pricing at [12.50,75].
  // 'gpt-5.5-cyber' sits on the PINNED 'gpt-5.5' key -> [5,30] = 2.5x UNDER; 'gpt-5.6-cyber' matched 'gpt-5' -> [1.25,10] = 10x UNDER
  // on input, 7.5x on output. Priced for the same reason as the -pro tiers: an id carrying a pin's string must not bill at the pin's rate.
  'gpt-5.6-cyber':       [12.50, 75.00], // 2026-10-08 restricted-access tier; not an AntCV pin
  'gpt-5.5-cyber':       [12.50, 75.00], // 2026-10-08 MUST stay longer than 'gpt-5.5'
  'gpt-5.4-pro':         [30.00, 180.00], // 2026-09-29 MUST stay longer than 'gpt-5.4'
  'gpt-6-astra':         [10.00, 50.00],  // 2026-09-10 OpenAI flagship; not an AntCV pin
  'gpt-5.6-sol':         [5.00, 30.00],  // RATES-2026-12-02-001: promo ended 2026-11-30; page 2026-12-02 standard [5,30] (promo was [4,20] from 2026-09-10)
  'gpt-5.6-terra':       [2.00, 12.00],  // 2026-09-10
  'gpt-5.6-luna':        [0.20, 1.20],  // 2026-09-10 cheapest of the 5.6 line; the 'gpt-5' fallback OVER-priced it 6.25x
  // GPT55-RATE-2026-09-001 (2026-09-10): gpt-5.5 is [5,30], NOT [30,60]. The [30,60] entry has been in the
  // table since 2026-07 and survived every freshness pass because the test pinned the table's own number
  // instead of the vendor's (1a-bis(iii)). developers.openai.com/api/docs/pricing lists gpt-5.5 (<272K
  // context) at $5.00 in / $30.00 out standard. The old value over-priced the demo cap 6x on input.
  // Still not in the openai cascade — reached only via an explicit opts.models override.
  'gpt-5.5':             [5.00, 30.00],  // 2026-09-10 thorough/max gen tier (default openai gen is gpt-5.4-mini — LLM_ROUTER_PROPOSAL_2026-07-11). Explicit entry: without it "gpt-5.5" falls through to the shorter `gpt-5` key at [1.25,10].
  'gpt-5.4-nano':        [0.20,  1.25],
  'gpt-5.4-mini':        [0.75,  4.50],
  'gpt-5.4':             [2.50, 15.00],   // current flagship as of 2026-04
  'gpt-5-mini':          [0.25,  2.00],
  'gpt-5':               [1.25, 10.00],
  // OpenAI — GPT-4 family
  'gpt-4o-mini':         [0.15,  0.60],
  'gpt-4o':              [2.50, 10.00],
  'gpt-4.1-mini':        [0.40,  1.60],
  'gpt-4.1-nano':        [0.10,  0.40],
  'gpt-4.1':             [2.00,  8.00],
  // MODEL-TABLE-SWEEP-2026-10-001 (2026-10-15, owner: 'multiple new models have been released'): every text id on
  // developers.openai.com/api/docs/pricing is now keyed. Earlier passes deferred these as 'not a pin'; each one either
  // resolved to the shorter 'gpt-5' [1.25,10] (gpt-5.2 1.4x UNDER, gpt-5.2-pro 17x UNDER, gpt-5-pro 12x UNDER,
  // gpt-5-nano 25x OVER, gpt-5.3-codex 1.4x UNDER) or to FALLBACK [3,15] (chat-latest, every o-series id, the
  // 3.5/4-era snapshots). None is an AntCV pin or in a default cascade; priced so a BYOK/override call meters correctly.
  'gpt-5.3-codex':       [1.75, 14.00],  // 2026-10-15 Codex tier; MUST stay longer than 'gpt-5'
  'gpt-5-search-api':    [1.25, 10.00],  // 2026-10-15 same rate as gpt-5 today; explicit so a split cannot drift
  'gpt-5.2-pro':         [21.00, 168.00], // 2026-10-15 MUST stay longer than 'gpt-5.2'
  'gpt-5.2':             [1.75, 14.00],  // 2026-10-15 was gpt-5 [1.25,10] = 1.4x UNDER
  'gpt-5.1':             [1.25, 10.00],  // 2026-10-15 same rate as gpt-5 today; explicit so a split cannot drift
  'gpt-5-nano':          [0.05,  0.40],  // 2026-10-15 was gpt-5 [1.25,10] = 25x OVER
  'gpt-5-pro':           [15.00, 120.00], // 2026-10-15 was gpt-5 [1.25,10] = 12x UNDER
  'chat-latest':         [5.00, 30.00],  // 2026-10-15 the ChatGPT-tuned alias; was FALLBACK
  'o1-pro':              [150.00, 600.00], // 2026-10-15 MUST stay longer than 'o1'
  'o3-pro':              [20.00, 80.00], // 2026-10-15 MUST stay longer than 'o3'
  'o3-mini':             [1.10,  4.40],  // 2026-10-15 MUST stay longer than 'o3'
  'o4-mini':             [1.10,  4.40],  // 2026-10-15
  'o1':                  [15.00, 60.00], // 2026-10-15 short key: the catalogue test asserts no other vendor id contains it
  'o3':                  [2.00,  8.00],  // 2026-10-15 short key: the catalogue test asserts no other vendor id contains it
  'gpt-4o-2024-05-13':   [5.00, 15.00],  // 2026-10-15 the one dated 4o snapshot priced above gpt-4o; MUST stay longer than 'gpt-4o'
  'gpt-4-turbo':         [10.00, 30.00], // 2026-10-15 covers gpt-4-turbo-2024-04-09
  'gpt-4-0613':          [30.00, 60.00], // 2026-10-15 legacy GPT-4 snapshot
  'gpt-3.5-turbo-instruct': [1.50, 2.00], // 2026-10-15 MUST stay longer than 'gpt-3.5-turbo'
  'gpt-3.5-turbo-1106':  [1.00,  2.00],  // 2026-10-15 MUST stay longer than 'gpt-3.5-turbo'
  'gpt-3.5-turbo':       [0.50,  1.50],  // 2026-10-15 covers gpt-3.5-turbo-0125
  'davinci-002':         [2.00,  2.00],  // 2026-10-15 base completion model
  'babbage-002':         [0.40,  0.40],  // 2026-10-15 base completion model
  // GPT-ROSALIND-RATES-2026-10-001 (2026-10-23): the life-sciences pair gpt-rosalind-research / gpt-rosalind-discovery
  // (billing from 2026-10-05, trusted-access only). No key matched, so both fell to FALLBACK [3,15] = 1.67x UNDER and
  // rateForStrict() answered null. The realtime / audio family (gpt-realtime-*, gpt-audio-*) and per-minute gpt-live-1
  // stay unkeyed by rule: audio-first models, AntCV sends them no text traffic. Owner call if that should change.
  'gpt-rosalind':        [5.00, 25.00],  // 2026-10-23 covers -research and -discovery
  // OPENAI-GPT6-TERRA-ROSALIND-RATES-2026-11-001 (2026-11-05): two ids new on developers.openai.com/api/docs/pricing.
  // 'gpt-6.1-terra' contains no key ('gpt-6.1-sol' / 'gpt-6-sol' are siblings, not substrings) and 'gpt-6-rosalind' does
  // not contain 'gpt-rosalind', so both fell to FALLBACK [3,15] (3x OVER / 5x UNDER) and rateForStrict() answered null.
  'gpt-6.1-terra':       [1.00,  5.00],  // 2026-11-05
  // OPENAI-RATES-2026-11-19-001 (2026-11-19): the page now bills gpt-6-rosalind [10,50] (prompts >272k [20,75]) under the
  // 'promotional pricing ... at least through December 31, 2026' note; the 11-05 key [15,75] was 1.5x OVER. Re-verify in January.
  'gpt-6-rosalind':      [10.00, 50.00], // 2026-11-19 PROMO price (was [15,75] on 11-05); prompts >272k bill [20,75]
  // OPENAI-GPT6-CYBER-RATES-2026-11-001 (2026-11-12): 'gpt-6-cyber' contains no key -> FALLBACK [3,15] = 6.7x UNDER, strict null.
  'gpt-6-cyber':         [20.00, 100.00], // 2026-11-12 restricted (trusted-access); prompts >272k bill [40,150]
  // RATES-2026-12-25-001 (2026-12-25): 'gpt-6.2-cyber' is new; it contains no key ('gpt-6-cyber' is not a substring) -> FALLBACK [3,15],
  // strict null = 13x UNDER in and out.
  'gpt-6.2-cyber':       [40.00, 200.00], // 2026-12-25 restricted (trusted-access); prompts >272k bill [80,300]
  // OPENAI-RATES-2026-11-19-001 (2026-11-19): GPT-6.2 Astra / Sol are new. 'gpt-6.2-astra' contains no key ('gpt-6-astra' is not a
  // substring) and 'gpt-6.2-sol' neither -> FALLBACK [3,15], strict null (2.7x UNDER on Astra, 1.5x OVER on Sol). 'gpt-6.2-astra-law'
  // bills the same [8,40] and resolves through the 'gpt-6.2-astra' key (longest-key-wins).
  'gpt-6.2-astra':       [8.00, 40.00],  // 2026-11-19 prompts >272k bill [16,60]; also covers gpt-6.2-astra-law
  'gpt-6.2-sol':         [2.00, 10.00],  // 2026-11-19 prompts >272k bill [4,15]
  // RATES-2026-12-19-001 (2026-12-19): GPT-6.3 Astra is new. 'gpt-6.3-astra' contains no key ('gpt-6-astra' and 'gpt-6.2-astra'
  // are not substrings) -> FALLBACK [3,15], strict null = 2.7x UNDER in and out. 'gpt-6.3-astra-healthcare' bills the same [8,40]
  // and resolves through this key (longest-key-wins).
  'gpt-6.3-astra':       [8.00, 40.00],  // 2026-12-19 prompts >272k bill [16,60]; also covers gpt-6.3-astra-healthcare
  // 2026-11-25: the four -healthcare configurations (gpt-6.2-astra / gpt-6.2-sol / gpt-6-astra / gpt-6.1-sol) bill their base
  // model's rate and resolve through its key; no key of their own. Promo "at least through December 31, 2026".
  // Mistral
  'mistral-small':       [0.15,  0.60],   // Mistral Small 4, verified 2026-08-20 mistral.ai/pricing/api
  'mistral-medium':      [1.50,  7.50],   // Mistral Medium 3.5, verified 2026-08-20 mistral.ai/pricing/api
  // MISTRAL-LARGE4-RATES-2026-10-001 (2026-10-08): Mistral Large 4 (API ids 'mistral-large-4' / 'mistral-large-4-0', released
  // 2026-10-06) is on docs.mistral.ai/inference/pricing at a SALE price [0.68,2.09] (list [1.36,4.18]; no end date given).
  // Both ids contain 'mistral-large', so longest-key-wins handed them Large 3's [0.5,1.5] = 1.36x UNDER on input and 1.39x
  // UNDER on output (2.7x / 2.8x at list). The live pin is SAFE today: GET /v1/models on 2026-10-08 says 'mistral-large-latest'
  // aliases 'mistral-large-2512' (Large 3), so the 'mistral-large' key below still prices every AntCV mistral call correctly.
  // Re-verify BOTH at every tune: the '-latest' alias will move to Large 4 one day (then add an explicit 'mistral-large-latest'
  // key at the Large 4 rate), and the sale will end.
  // MISTRAL-LARGE4-SALE-END-2026-10-001 (2026-10-23): the sale is over. docs.mistral.ai/inference/pricing now shows Large 4 at
  // list [1.36,4.18]; the [0.68,2.09] sale key was 2x UNDER in and out. /v1/models 2026-10-23: 'mistral-large-latest' still
  // aliases 'mistral-large-2512' (Large 3), so the live AntCV pin is unaffected.
  // MISTRAL-LARGE4-RATE-2026-11-001 (2026-11-05): docs.mistral.ai/inference/pricing now lists Large 4 at [0.70,2.10] with no
  // sale or promo note; the 10-23 list key [1.36,4.18] was 1.94x / 1.99x OVER. Third price in four weeks — re-verify every tune.
  // /v1/models 2026-11-05: 'mistral-large-latest' still aliases 'mistral-large-2512' (Large 3); the live pin is unaffected.
  'mistral-large-4':     [0.70,  2.10],   // 2026-11-05 vendor page (10-23 [1.36,4.18], 10-08 sale [0.68,2.09]). MUST stay longer than 'mistral-large'. Not an AntCV pin.
  // MISTRAL-LATEST-LARGE4-001 (2026-11-25): the alias moved. GET /v1/models 2026-11-25 lists 'mistral-large-latest' under
  // 'mistral-large-4' (11-05 it was still 'mistral-large-2512'; not probed 11-12 or 11-19). It is the AntCV mistral pin, and
  // the 'mistral-large' key handed it Large 3's [0.5,1.5] = 1.4x UNDER in and out. MUST stay longer than 'mistral-large'.
  'mistral-large-latest': [0.70, 2.10],   // 2026-11-25 alias of Mistral Large 4. LIVE PIN: re-probe /v1/models every tune.
  // RATES-2026-12-19-001 (2026-12-19): Mistral 5 Nano / Flash are new on docs.mistral.ai/inference/pricing and in GET /v1/models
  // (ids 'mistral-5-nano' / 'mistral-5-flash', aliases '-5-0-'). No key matched -> FALLBACK [3,15], strict null = 29x / 14x OVER
  // on Nano and Flash input. The '-5-0-' forms are not substrings of the short ids, so both forms are keyed.
  'mistral-5-nano':      [0.105, 0.30],  // 2026-12-19
  'mistral-5-0-nano':    [0.105, 0.30],  // 2026-12-19 alias form
  'mistral-5-flash':     [0.21,  0.60],  // 2026-12-19
  'mistral-5-0-flash':   [0.21,  0.60],  // 2026-12-19 alias form
  'mistral-large':       [0.50,  1.50],   // Mistral Large 3, verified 2026-08-20 mistral.ai/pricing/api. Was [2,6] (Large 2 era) - 4x over. Still prices mistral-large-2512; the live `mistral-large-latest` has its own key since 2026-11-25. LLM-COST-MISTRAL-RATE-001.
  // MODEL-TABLE-SWEEP-2026-10-001 (2026-10-15): the rest of docs.mistral.ai/inference/pricing, with the id forms taken from
  // a read-only GET /v1/models on 2026-10-15 (54 ids). Findings: 'ministral-*' contains no 'mistral' key (FALLBACK, 20-30x OVER);
  // 'magistral-medium-latest' / 'magistral-small-latest' are now aliases of mistral-medium / mistral-small but contain
  // neither key (FALLBACK, 2x OVER / 20x OVER); the 'mistral-vibe-cli-*' and 'mistral-code-*' aliases likewise. The page
  // lists only GLM 5.3; 'zai-glm-5-2' (retires 2026-10-31) is priced at the 5.3 rate for lack of a published number.
  // Alias check 2026-10-15: mistral-large-latest -> mistral-large-2512 (Large 3) — the [0.5,1.5] pin still holds.
  'ministral-14b':       [0.20,  0.20],  // 2026-10-15 Ministral 3 14B (ministral-14b-2512 / -latest)
  'ministral-8b':        [0.15,  0.15],  // 2026-10-15 Ministral 3 8B (ministral-8b-2512 / -latest); the retired ministral-8b-2410 lands here too
  'ministral-3b':        [0.10,  0.10],  // 2026-10-15 Ministral 3 3B (ministral-3b-2512 / -latest)
  'magistral-medium':    [1.50,  7.50],  // 2026-10-15 alias of mistral-medium (Medium 3.5) per /v1/models; retired magistral-medium-25xx land here
  'magistral-small':     [0.15,  0.60],  // 2026-10-15 alias of mistral-small (Small 4) per /v1/models
  'mistral-vibe-cli-fast': [0.15, 0.60], // 2026-10-15 alias of mistral-small; MUST stay longer than 'mistral-vibe-cli'
  'mistral-vibe-cli':    [1.50,  7.50],  // 2026-10-15 alias of mistral-medium (-latest, -with-tools)
  'codestral-embed':     [0.15,  0.00],  // 2026-10-15 embedding model, no output price; MUST stay longer than 'codestral'
  'codestral':           [0.30,  0.90],  // 2026-10-15 Codestral 25.08 (codestral-2508 / -latest)
  'mistral-code':        [0.30,  0.90],  // 2026-10-15 mistral-code-latest / mistral-code-fim-latest alias codestral-2508
  'zai-glm-5-4':         [1.40,  4.40],  // RATES-2026-12-25-001 (2026-12-25) GLM-5.4, new in /v1/models + on the page; matched 'zai-glm' at the same rate by accident; explicit so a split cannot drift
  'zai-glm-5-3-flash':   [0.15,  0.50],  // 2026-10-23 Z.ai GLM 5.3 Flash (ZAI-GLM53-FLASH-RATES-2026-10-001); matched 'zai-glm' [1.4,4.4] = 9x OVER. MUST stay longer than 'zai-glm'.
  'zai-glm':             [1.40,  4.40],  // 2026-10-15 Z.ai GLM 5.3 hosted by Mistral (zai-glm-5-3 / zai-glm-5 / zai-glm-latest; 5-2 at the same rate, see above)
  'glm-5-2':             [1.40,  4.40],  // 2026-10-15 the bare 'glm-5-2' id /v1/models also lists
  'glm-5-latest':        [1.40,  4.40],  // GLM5-LATEST-RATE-2026-11-001 (2026-11-25) /v1/models alias of zai-glm-5-3; contains no key -> FALLBACK [3,15], strict null
  // DEEPSEEK-V41-FLASH-RATES-2026-11-001 (2026-11-05): DeepSeek V4.1 Flash hosted by Mistral. Pricing-page slug
  // 'deepseek-v4-flash-1017'; /v1/models id 'deepseek-v4-1-flash-1017'. Neither form matched a key -> FALLBACK [3,15]
  // (10x OVER in, 12.5x OVER out) and strict null. Both forms keyed.
  'deepseek-v4-1-flash': [0.30,  1.20],  // 2026-11-05 live id form
  'deepseek-v4-flash':   [0.30,  1.20],  // 2026-11-05 pricing-page slug form
  // Gemini
  'gemini-1.5-flash':    [0.075, 0.30],
  'gemini-1.5-pro':      [1.25,  5.00],
  'gemini-2.0-flash':    [0.10,  0.40],
  // GEMINI4-ARGON-RATES-2026-10-001 (2026-10-15): Gemini 4 Argon is the new flagship on ai.google.dev/gemini-api/docs/pricing.
  // The id contains no existing key, so it fell to FALLBACK_RATE [3,15] = 1.5x OVER in and out (real [2,10]) and
  // rateForStrict() answered null. Not an AntCV pin; priced so a BYOK/override call meters correctly (1a-bis(iv)).
  // GEMINI4-CARBON-RATES-2026-11-001 (2026-11-12): 'gemini-4-carbon' is new, same rates as Argon; no key -> FALLBACK [3,15] = 1.5x OVER, strict null.
  'gemini-4-carbon':     [4.00, 20.00],  // RATES-2026-12-02-001: introductory [2,10] (2026-11-12) ended 2026-12-01; page 2026-12-02 [4,20]
  'gemini-4-argon':      [4.00, 20.00],  // RATES-2026-12-02-001: [4,20] since 2026-12-01 (was introductory [2,10]); deprecated, routes to gemini-4-carbon from 2026-12-15
  // GEMINI4-NEON-HYDROGEN-RATES-2026-11-001 (2026-11-19): two new Gemini 4 ids, no key -> FALLBACK [3,15], strict null
  // (Neon matched the fallback by coincidence; Hydrogen 2x OVER). No dated change on the page for either.
  'gemini-4-neon':       [3.00, 15.00],  // 2026-11-19
  'gemini-4-hydrogen':   [1.50,  7.50],  // 2026-11-19
  // RATES-2026-12-19-001 (2026-12-19): 'gemini-helium' is new; no key -> FALLBACK [3,15], strict null = 2x OVER. Gemini Decision 1/2
  // (Decisions API, input-only, zero output tokens) and Nano Banana 3 (image) are excluded by rule, like the other non-chat models.
  'gemini-helium':       [1.50,  7.50],  // 2026-12-19
  // GEMINI3-RATES-2026-09-001 (2026-09-10): the Gemini 3 line is on ai.google.dev/gemini-api/docs/pricing and
  // had no keys — neither id contains an existing key, so both fell to FALLBACK_RATE [3,15]: 4x OVER-price on
  // 3.8-flash and 2x OVER on 3.5-flash. An OVER-price demotes the provider in the weekly tune, so a missing
  // key here steers the router just as a wrong one does (1a-bis(iv)).
  // GEMINI31-RATES-2026-09-001 (2026-09-29): three more Gemini 3 ids. The page says ALL Gemini 3.x prices are
  // promotional through 2026-12-31 with rises from 2027-01-01 — re-verify the whole 3.x block at the first tune of 2027.
  //   'gemini-3.5-flash-lite'  matched 'gemini-3.5-flash' -> [1.5,9]   => 5x OVER in, 3.6x OVER out (real [0.30,2.50])
  //   'gemini-3.1-flash-lite'  matched no key             -> FALLBACK [3,15] => 12x OVER in (real [0.25,1.50])
  //   'gemini-3.1-pro'         matched no key             -> FALLBACK [3,15] (real [2,12] for prompts <=200k; [4,18] above)
  'gemini-3.5-flash-lite': [0.30, 2.50], // 2026-09-29 promotional through 2026-12-31. MUST stay longer than 'gemini-3.5-flash'.
  'gemini-3.1-flash-lite': [0.25, 1.50], // 2026-09-29 promotional through 2026-12-31
  'gemini-3.1-pro':      [2.00, 12.00],  // 2026-09-29 preview; <=200k-token tier (>200k is [4,18]); promotional through 2026-12-31
  // GEMINI36-37-RATES-2026-10-001 (2026-10-01): two more Gemini 3 Flash ids on ai.google.dev/gemini-api/docs/pricing,
  // same promotional price as 3.8-flash. Neither contains an existing key, so both fell to FALLBACK_RATE [3,15]
  // (4x OVER in and out) and rateForStrict() answered null.
  'gemini-3.7-flash':    [0.75, 3.75],  // 2026-10-01 promotional through 2026-12-31; RISES with 3.8-flash on 2027-01-01
  'gemini-3.6-flash':    [0.75, 3.75],  // 2026-10-01 promotional through 2026-12-31; RISES with 3.8-flash on 2027-01-01
  'gemini-3.8-flash':    [0.75, 3.75],  // 2026-09-10 promotional through 2026-12-31; RISES to [1.50, 7.50] on 2027-01-01 — re-verify at the first tune of 2027
  'gemini-3.5-flash':    [1.50, 9.00],  // 2026-09-10
  // GEMINI-25-ROUTING-2026-12-001 (read 2026-11-05): from 2026-12-01 Google routes gemini-2.5-flash -> gemini-3.5-flash-lite
  // (same [0.30,2.50], no rate change) and gemini-2.5-pro -> gemini-3.8-flash (billed [0.75,3.75]). Re-key 2.5-pro at the
  // first tune after 2026-12-01. The AntCV gemini pin changes MODEL, not price, on that date — owner call on quality.
  'gemini-2.5-flash-lite': [0.10, 0.40], // verified 2026-08-20 ai.google.dev/gemini-api/docs/pricing. MUST stay longer than the 2.5-flash key below - longest-key-wins is what keeps Flash-Lite off the Flash rate.
  'gemini-2.5-flash':    [0.30,  2.50],   // verified 2026-08-20; routes to gemini-3.5-flash-lite [0.30,2.50] since 2026-12-01 (same rate, re-verified 2026-12-02) ai.google.dev/gemini-api/docs/pricing. Was [0.10,0.40], which is Flash-LITE's rate - 3x under in, 6.25x under out. LLM-COST-GEMINI-RECONCILE-001.
  'gemini-2.5-pro':      [0.75,  3.75],   // RATES-2026-12-02-001: routes to gemini-3.8-flash since 2026-12-01 (page 2026-11-25); billed at 3.8 Flash. Was [1.25,10]. 3.8 Flash doubles to [1.50,7.50] on 2027-01-01
  // MODEL-TABLE-SWEEP-2026-10-001 (2026-10-15): the remaining token-priced text/multimodal ids on
  // ai.google.dev/gemini-api/docs/pricing. All fell to FALLBACK [3,15]. Image, TTS, embedding, Veo/Lyria and the
  // robotics ER models are not keyed: they are priced per image / per character / per second, not per text token.
  'gemini-3-flash':      [0.50,  3.00],  // 2026-10-15 gemini-3-flash-preview (still 'Preview' on the models page); 'gemini-3-flash' is not a substring of any 3.x id
  'gemini-omni':         [1.50,  9.00],  // 2026-10-15 gemini-omni-1.1-flash + gemini-omni-flash-preview (video output [—,17.50] not modelled)
  'gemini-3.8-live':     [0.75,  4.50],  // 2026-10-15 text rate of the live models (+ -extended-thinking); audio is [3,12]
  'gemini-3.1-flash-live': [0.75, 4.50], // 2026-10-15 gemini-3.1-flash-live-preview; NOT a substring match of 'gemini-3.1-flash-lite'
  // GEMINI-NATIVE-AUDIO-RATES-2026-11-001 (2026-11-05): 'gemini-2.5-flash-native-audio-preview-12-2025' contains
  // 'gemini-2.5-flash', so it metered at Flash [0.30,2.50] (1.67x UNDER in, 1.25x OVER out on text). Keyed at its text
  // rate, same precedent as the live models above; audio [3,12] is not modelled.
  'gemini-2.5-flash-native-audio': [0.50, 2.00], // 2026-11-05 text rate. MUST stay longer than 'gemini-2.5-flash'.
  // xAI Grok — added 2026-07-05 (BYOK-COST-AUDIT-001, owner: the byok-qualify
  // audit never priced a BYOK provider whose model id fell through to
  // FALLBACK_RATE, e.g. any grok-* model — cost silently went untracked).
  // Web-search-sourced (xAI's own pricing page returned 403 to automated
  // fetch); re-verify directly against docs.x.ai before relying on this for
  // a high-volume production decision. Re-audit alongside the quarterly pass.
  'grok-4-fast':         [0.20,  0.50],   // 2026-07 web-sourced, unverified against docs.x.ai
  'grok-4':              [3.00, 15.00],   // 2026-07 web-sourced, unverified against docs.x.ai
  'grok-3-mini':         [0.30,  0.50],   // 2026-07 web-sourced, unverified against docs.x.ai
  'grok-3':              [2.00, 10.00],   // 2026-07 web-sourced, unverified against docs.x.ai
};

// Fallback when no model match — assume Sonnet pricing so the cap
// burns faster on unknown models (safer for the demo budget).
const FALLBACK_RATE = [3.00, 15.00];

// Exported (BYOK-COST-AUDIT-001, 2026-07-05) so byok-qualify.js's custom-
// provider audit can price a BYOK endpoint's model against this SAME table
// instead of duplicating a second, driftable pricing list.
export function rateFor(modelString) {
  const m = String(modelString || '').toLowerCase();
  if (!m) return FALLBACK_RATE;
  // Match longest key first so "claude-3-5-sonnet" beats "claude-3"
  const keys = Object.keys(RATES).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    if (m.includes(key)) return RATES[key];
  }
  return FALLBACK_RATE;
}

export function estimateCostUsd(modelString, inputTokens, outputTokens) {
  const [inRate, outRate] = rateFor(modelString);
  const cost = (Number(inputTokens) || 0) * inRate / 1e6
             + (Number(outputTokens) || 0) * outRate / 1e6;
  return Math.max(0, cost);
}

// Parse usage from a JSON response body (string). Returns
// { model, inputTokens, outputTokens } or null if unparseable.
function extractTokenUsage(provider, responseBody) {
  let parsed;
  try { parsed = JSON.parse(responseBody); }
  catch (_) { return null; }
  if (!parsed || typeof parsed !== 'object') return null;

  if (provider === 'anthropic') {
    // { model, usage: { input_tokens, output_tokens, cache_creation_input_tokens, ... } }
    const u = parsed.usage || {};
    return {
      model: parsed.model || '',
      inputTokens: (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0),
      outputTokens: u.output_tokens || 0,
    };
  }
  if (provider === 'openai' || provider === 'mistral') {
    // { model, usage: { prompt_tokens, completion_tokens, total_tokens } }
    const u = parsed.usage || {};
    return {
      model: parsed.model || '',
      inputTokens: u.prompt_tokens || 0,
      outputTokens: u.completion_tokens || 0,
    };
  }
  if (provider === 'gemini') {
    // { usageMetadata: { promptTokenCount, candidatesTokenCount, totalTokenCount } }
    const u = parsed.usageMetadata || {};
    // Gemini doesn't echo the model in the body; we may pass it via the caller.
    return {
      model: parsed.modelVersion || '',
      inputTokens: u.promptTokenCount || 0,
      outputTokens: u.candidatesTokenCount || 0,
    };
  }
  return null;
}


// SHA-256 hash of lowercased email, base64url-encoded, first 32 chars.
// MUST match relay-auth's userScopedKeyHashed so the same user gets the
// same key across services. (Avoids leaking raw emails in the KV browser.)
export async function hashEmail(email) {
  const norm = String(email || '').trim().toLowerCase();
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(norm));
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '').slice(0, 32);
}

// Get the current calendar month key in UTC: "2026-05".
function currentMonthKey() {
  const d = new Date();
  return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0');
}

// Get UTC ISO timestamp for the first day of next month.
// Returned in responses so the PWA can show "resets on YYYY-MM-01".
function nextMonthResetIso() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + 1; // 1-12 (next month)
  const nyear = m === 12 ? y + 1 : y;
  const nmonth = m === 12 ? 1 : m + 1;
  return new Date(Date.UTC(nyear, nmonth - 1, 1, 0, 0, 0)).toISOString();
}


// Read current month's usage for the user. Returns { usd_used, requests, last_at }.
// Empty (zero) record if KV has no entry yet.
export async function getDemoUsage(env, email) {
  const kv = (env && (env.KV_BINDING || env.ANALYTICS)) || null;
  if (!kv) return { usd_used: 0, requests: 0, last_at: null, _kv_bound: false };
  try {
    const hash = await hashEmail(email);
    const key = `demo_usage:${hash}:${currentMonthKey()}`;
    const raw = await kv.get(key);
    if (!raw) return { usd_used: 0, requests: 0, last_at: null, _kv_bound: true };
    const parsed = JSON.parse(raw);
    return {
      usd_used: Number(parsed.usd_used) || 0,
      requests: Number(parsed.requests) || 0,
      last_at: parsed.last_at || null,
      _kv_bound: true,
    };
  } catch (e) {
    console.warn('[demo] getDemoUsage failed:', e && e.message);
    return { usd_used: 0, requests: 0, last_at: null, _kv_bound: true, _error: String(e && e.message || e) };
  }
}


// Increment the user's monthly usage. Atomic-ish: read-modify-write.
// Concurrent calls from the same user MAY race; we accept eventual
// consistency since the cap is approximate ($0.50 ± a few cents is fine).
export async function bumpDemoUsage(env, email, usdDelta) {
  const kv = (env && (env.KV_BINDING || env.ANALYTICS)) || null;
  if (!kv) return false;
  try {
    const hash = await hashEmail(email);
    const key = `demo_usage:${hash}:${currentMonthKey()}`;
    const raw = await kv.get(key);
    const current = raw ? JSON.parse(raw) : { usd_used: 0, requests: 0 };
    current.usd_used = (Number(current.usd_used) || 0) + (Number(usdDelta) || 0);
    current.requests = (Number(current.requests) || 0) + 1;
    current.last_at = new Date().toISOString();
    // 60-day TTL: old months auto-evict
    await kv.put(key, JSON.stringify(current), { expirationTtl: 60 * 24 * 3600 });
    return true;
  } catch (e) {
    console.warn('[demo] bumpDemoUsage failed:', e && e.message);
    return false;
  }
}


// Build the standard demo-mode response headers. Always-included
// when DEMO_MODE='true'; the PWA reads them to show the live
// 🟡 Demo mode pill with the user's current consumption.
export function demoHeaders(usage, cap) {
  const used = Number(usage.usd_used) || 0;
  return {
    'X-AntCV-Demo': 'true',
    'X-AntCV-Demo-Used-Usd': used.toFixed(4),
    'X-AntCV-Demo-Cap-Usd':  (Number(cap) || 0).toFixed(2),
    'X-AntCV-Demo-Reset':    nextMonthResetIso(),
  };
}


// Helper: parse the cap from env var (defaults to $0.50).
export function getCapUsd(env) {
  const raw = env && env.MAX_USD_PER_USER;
  const n = parseFloat(raw);
  return (Number.isFinite(n) && n > 0) ? n : 0.5;
}


// v2.1: tier-aware cap lookup. Reads the admin demo record from KV, walks
// `demoTiers[]`, returns first matching tier's capUsd. Falls back to
// `demoCapUsd` from the same record, then to `MAX_USD_PER_USER` env var,
// then to $0.50. The lookup is cached for 30s to avoid hammering KV on
// every single LLM call.
let _capCache = { ts: 0, data: null };
async function loadAdminDemoForCap(env) {
  const now = Date.now();
  if (_capCache.data && (now - _capCache.ts < 30000)) return _capCache.data;
  const kv = (env && (env.KV_BINDING || env.ANALYTICS)) || null;
  if (!kv) return null;
  try {
    const raw = await kv.get('prefs:__admin_demo__');
    const parsed = raw ? JSON.parse(raw) : null;
    _capCache = { ts: now, data: parsed };
    return parsed;
  } catch (_) { return null; }
}

export async function getCapForUser(env, email) {
  const admin = await loadAdminDemoForCap(env);
  if (admin && Array.isArray(admin.demoTiers)) {
    const e = String(email || '').toLowerCase();
    for (const tier of admin.demoTiers) {
      if (!tier || !tier.matchEmail) continue;
      try {
        // Treat matchEmail as a case-insensitive regex; .test() returns
        // true for partial matches, which is the intuitive UX (admin
        // can write "@trusted-domain.com" and have it match).
        if (new RegExp(tier.matchEmail, 'i').test(e)) {
          const c = Number(tier.capUsd);
          if (c > 0) return c;
        }
      } catch (_) { /* invalid regex — skip */ }
    }
    if (Number(admin.demoCapUsd) > 0) return Number(admin.demoCapUsd);
  }
  return getCapUsd(env);
}


// =================================================================
//  Public guard helpers used by index.js
// =================================================================

// Returns true if demo mode is enabled on this Worker deployment.
export function isDemoMode(env) {
  const v = env && env.DEMO_MODE;
  return v === 'true' || v === true || v === '1';
}


// Pre-flight check. Returns { ok: true, email, cap, usage } when the
// request is allowed, or { ok: false, status, error } when blocked.
// Callers should reject with the returned status if !ok.
export async function preflight(request, env, identityFromRequestAsync) {
  if (!isDemoMode(env)) return { ok: true, demo: false };
  const id = await identityFromRequestAsync(request, env);
  if (!id || !id.email) {
    return { ok: false, status: 401, error: 'demo_requires_sign_in', message: 'Demo deployment requires sign-in. Sign in via the relay before calling this endpoint.' };
  }
  const usage = await getDemoUsage(env, id.email);
  // v2.1: tier-aware cap resolves per-user from admin record (if present)
  const cap = await getCapForUser(env, id.email);
  if (usage.usd_used >= cap) {
    return {
      ok: false, status: 429,
      error: 'demo_cap_reached',
      email: id.email,
      cap, usage,
      headers: demoHeaders(usage, cap),
      message: `Demo cap reached: $${usage.usd_used.toFixed(3)} of $${cap.toFixed(2)} used this month. Resets on ${nextMonthResetIso().slice(0,10)}.`,
    };
  }
  return { ok: true, demo: true, email: id.email, cap, usage, headers: demoHeaders(usage, cap) };
}


// Post-flight tracking. Call AFTER you've read the upstream response
// body. Parses provider usage, estimates cost, increments counter.
// Returns the updated usage object (with new usd_used) for header
// injection on the response back to the client.
export async function trackUsage(env, email, provider, responseBody, modelHint) {
  if (!isDemoMode(env) || !email) return null;
  const u = extractTokenUsage(provider, responseBody);
  if (!u) return null;
  const modelStr = u.model || modelHint || '';
  const usd = estimateCostUsd(modelStr, u.inputTokens, u.outputTokens);
  if (!(usd > 0)) return null;
  await bumpDemoUsage(env, email, usd);
  // Return the new total for header replacement
  return await getDemoUsage(env, email);
}
