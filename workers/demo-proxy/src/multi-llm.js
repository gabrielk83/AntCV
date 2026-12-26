// =================================================================
//  multi-llm.js
//
//  Provider-cascade caller for structured-JSON tasks like JD
//  analysis. Tries providers in a configured order until one
//  returns a valid JSON body. Each provider gets the same system
//  prompt + user prompt; the call layer adapts formatting per
//  provider (Anthropic native, OpenAI chat-completions, Mistral
//  chat-completions, Gemini generateContent).
//
//  Background. The original JD analysis handler hardcoded a
//  single fetch to Anthropic. When Anthropic returned a 400 (model
//  overload, key throttling, rare server-side schema rejection),
//  the user got a hard failure with no fallback — even though the
//  Worker had keys for OpenAI, Mistral, and Gemini sitting right
//  there.
//
//  Cascade order. Defaults are
//    anthropic → openai → mistral → gemini
//  chosen so that the strongest JSON-mode adherence is tried
//  first (Anthropic), then the next-best fallbacks. Caller can
//  override.
//
//  Return shape (success):
//    { ok: true, provider, model, text, usage, duration_ms, attempts }
//
//  Return shape (all failed):
//    { ok: false, attempts }     // each attempt has { provider, status, error, duration_ms }
//
//  Implementation notes:
//  - JSON mode is enabled wherever the provider supports it. We DON'T
//    parse the JSON here — `text` is returned as-is so the caller
//    can apply its own extraction/normalisation (the JD analyser has
//    extractJSON that handles preambles, code fences, etc.).
//  - The Gemini path uses systemInstruction (1.5+); older models
//    that ignore it just get the system prompt as a no-op header
//    in the user message instead.
//  - Timeouts: per-call AbortController with a 60s budget. The PWA
//    can wait longer for a result if cascading happens.
// =================================================================

import { rateFor } from './demo-enforcement.js';

const DEFAULT_ORDER = ['anthropic', 'openai', 'mistral', 'gemini'];
const PER_CALL_TIMEOUT_MS = 60_000;

// LLM-IMAGE-ROUTING-001 (register row 30): providers with NO vision support. When a
// request carries image content blocks (JD screenshot / PDF-page images) a
// vision-blind provider can't read them and returns a short non-answer that still
// parses as success. Filter these OUT of the ladder up front. mistral is text-only;
// anthropic/openai/gemini are multimodal.
const VISION_BLIND = new Set(['mistral']);
// Detect image content blocks in a messages array (Anthropic {type:'image'},
// OpenAI/Mistral {type:'image_url'}). Text-only callers pass no array -> false.
export function messagesHaveImages(messages) {
  if (!Array.isArray(messages)) return false;
  for (const m of messages) {
    const content = m && m.content;
    if (!Array.isArray(content)) continue;
    for (const block of content) {
      if (!block || typeof block !== 'object') continue;
      if (block.type === 'image') return true;
      if (block.type === 'image_url' && block.image_url) return true;
    }
  }
  return false;
}
// Drop vision-blind providers from a ladder when images are present; never empties.
export function filterVisionBlind(order, hasImages) {
  if (!hasImages) return order;
  const v = order.filter((p) => !VISION_BLIND.has(p));
  return v.length ? v : order;
}

// v3.4.0 round-robin coverage expansion: per-provider model fallback chains.
//
// Why this exists
// ---------------
// The cascade USED to try each provider with a single hardcoded model
// (claude-sonnet-4-20250514, gpt-4o, mistral-large-latest, gemini-1.5-pro).
// If that one model was rate-limited or returned malformed output, the
// cascade moved to the NEXT provider. That's correct for cross-provider
// resilience but misses cheaper or newer alternatives a provider may
// offer — for example, Anthropic's Mythos Preview channel, OpenAI's
// preview tags, or Gemini 3 Pro Preview. Users who would happily accept
// a slightly-less-stable preview model for low-stakes tasks like JSON
// repair or compress_section never got a chance to.
//
// What changed
// ------------
// Each provider now lists an ordered array of models to try. The cascade
// tries each model in turn before falling through to the next provider.
// `opts.models[provider]` accepts either:
//   - string  → single model (backward-compat with pre-3.4.0 callers)
//   - array   → explicit per-provider chain, overrides the default below
// Omitting `opts.models[provider]` uses the PROVIDER_MODELS default.
//
// Order within each provider chain
// --------------------------------
// 1. Latest stable production model (best behaviour, full pricing)
// 2. Same-tier preview / early-access variant if one exists at this date
// 3. One-generation-back stable fallback (still production-grade, lower cost)
// 4. Legacy/older stable as last-resort (compatibility for old keys)
//
// v3.4.0 extension — coverage now reaches deeper into legacy. The motivation
// is real-world BYOK + older-tier accounts: a user might have an Anthropic
// key with only Claude 2.x access (old enterprise contract), or an OpenAI
// key on a project still gated to gpt-4-turbo/gpt-3.5. Without legacy
// entries the cascade declares failure on `model_not_found` even though
// SOME model on that key would work. The model-not-found path now falls
// through to the NEXT model on the same provider (see cascade loop below)
// instead of skipping the provider entirely.
//
// Verified against public model lists 2026-05-18.
//
// MODEL FRESHNESS — CANONICAL LIST. This object is the single source of truth
// for which provider models the cascade tries (current first, older as
// fallback). When a provider ships a new generation or retires one, update it
// HERE. Keep this copy in sync with the demo-proxy copy, and with the
// main-generation default in index.js (the gemini `gemini-2.5-flash` default +
// its `deprecated` remap list). The scheduled freshness check (cron) flags when
// a listed default is no longer returned by the provider's models endpoint.
const PROVIDER_MODELS = {
  anthropic: [
    // CLAUDE-56-PIN-SWAP-001 (owner 2026-12-26: "move to opus 5.6 sonnet 5.5"). Was [sonnet-5, sonnet-4-20250514, opus-5-5,
    // opus-4-8, opus-4-7, sonnet-4-6, haiku-4-5, 3.x x5, 2.x x3]. sonnet-4-20250514 and every 3.x / 2.x id are absent from
    // GET /v1/models 2026-12-26 (retired), so a fall past the head burned a failed call on each. Live ids only now.
    'claude-sonnet-5-6',         // SONNET-56-001 (owner 2026-12-26 "use 5.6"): head [2,10]. Thinking ALWAYS on (disabled = 400 probe 2026-12-26); effort:'low'
    'claude-sonnet-5-5',         // head 2026-12-26 for a few hours, now first fallback [2,10]. Thinking ALWAYS on (disabled = 400): callAnthropic sends effort:'low' (probe 2026-12-26: 78 out-tokens, 1.1 s on a 3-line rewrite; no effort = 1,130 out-tokens, 6.9 s)
    'claude-sonnet-5',           // previous head (2026-07 .. 2026-12-26) [2,10]; thinking:disabled
    'claude-opus-5-6',           // 2026-12-26 flagship [4,20] (gen pin since 1.51.7048). Thinking ALWAYS on; effort:'low' here
    'claude-opus-5-5',           // previous gen pin (1.51.4666 .. 1.51.7048) [4,20]
    'claude-opus-4-8',           // [5,25]
    'claude-opus-4-7',           // [5,25]
    'claude-sonnet-4-6',         // [3,15]
    'claude-haiku-4-5',          // [1,5] last resort
  ],
  openai: [
    // GPT-5 family (2025+ flagship)
    'gpt-5.4',                   // current flagship as of 2026-04
    'gpt-5.4-mini',
    'gpt-5',                     // earlier GPT-5
    'gpt-5-mini',
    // GPT-4 family (still widely available)
    'gpt-4o',                    // stable
    'gpt-4o-2024-11-20',         // dated stable variant (explicit pin, sometimes more reliable)
    'gpt-4o-mini',               // cheaper fallback
    'gpt-4.1',                   // alternative stable
    'gpt-4.1-mini',
    'gpt-4-turbo',               // legacy production
    'gpt-4-turbo-2024-04-09',    // dated pin
    'gpt-4',                     // original GPT-4
    // Last-resort legacy (old accounts may only see these)
    'gpt-3.5-turbo',
    'gpt-3.5-turbo-0125',
  ],
  mistral: [
    // MISTRAL-CHAIN-2026-12-001 (owner 2026-12-26: "replace mistral models with new mistral models"). Was
    // [large-latest, large-2411, large-2407, medium-latest, medium-2312, small-latest, open-mistral-7b]: 2411, 2407,
    // medium-2312 and open-mistral-7b are retired (absent from GET /v1/models 2026-12-25). On 2026-12-24 an analysis
    // request burned a failed call on 2411 and a 60 s timeout on 2407 before medium-latest answered (row 124).
    // Every id below is live in /v1/models 2026-12-25. No same-model retry after the head: a timeout on Large 4
    // goes straight to a different model.
    'mistral-large-latest',      // rolling tag -> Mistral Large 4 [0.70,2.10] since 2026-11 (MISTRAL-LATEST-LARGE4-001); owner keeps Large 4
    'mistral-medium-latest',     // Medium 3.5 (mistral-medium-2604) [1.50,7.50]; answered when the head timed out 2026-12-24
    'mistral-5-flash',           // Mistral 5 Flash [0.21,0.60], new 2026-12 (RATES-2026-12-19-001)
    'mistral-small-latest',      // Small 4 (mistral-small-2603) [0.15,0.60], last resort
  ],
  gemini: [
    // GEMINI-CHAIN-2026-12-001 (owner 2026-12-26). Was [2.5-pro, 2.5-flash, 2.0-flash, 1.5-pro, 1.5-pro-002, 1.5-flash,
    // 1.5-flash-002, 1.0-pro, gemini-pro]; every id after 2.5-flash is absent from GET v1beta/models 2026-12-26 (shut down).
    'gemini-2.5-pro',            // served by gemini-3.8-flash since 2026-12-01: [0.75,3.75], [1.50,7.50] from 2027-01-01
    'gemini-2.5-flash',          // served by gemini-3.5-flash-lite since 2026-12-01: [0.30,2.50]
    'gemini-3.6-flash',          // [0.75,3.75], [1.50,7.50] from 2027-01-01
    'gemini-3.1-flash-lite',     // [0.25,1.50] last resort
  ],
};

function withTimeout(promise, ms, label) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(new Error(`${label} timeout after ${ms}ms`)), ms);
  return { signal: ctrl.signal, cleanup: () => clearTimeout(timer) };
}

async function getKeyForProvider(env, provider) {
  // Mirror the env-var precedence used elsewhere in cv-proxy. Kept
  // local to avoid coupling this module to index.js's internals.
  const candidatesByProvider = {
    anthropic: ['ANTHROPIC_API_KEY', 'Anthropic_API_Key', 'Claude_API_Key', 'CLAUDE_API_KEY'],
    openai:    ['OPENAI_API_KEY', 'OpenAI_API_Key', 'OpenAI_APIKEY', 'ChatGPT_API_Key', 'CHATGPT_API_KEY'],
    mistral:   ['Mistral_API_Key', 'MISTRAL_API_KEY', 'MISTRAL_KEY'],
    gemini:    ['Gemini_API_Key', 'GEMINI_API_KEY', 'GOOGLE_API_KEY'],
  };
  const candidates = candidatesByProvider[provider] || [];
  if (!env || !candidates.length) return '';
  for (const name of candidates) {
    const v = env[name];
    if (typeof v === 'string' && v.length > 0) return v;
  }
  return '';
}


// ─── Provider-specific call functions ────────────────────────────
//
// All four return the same shape:
//   { ok: true, text, model, usage, status }                 on success
//   { ok: false, status, error, body? }                       on failure
//
// They don't catch network errors — those bubble up so the
// caller can record them with the same error shape.

// OPUS55-ADOPT-001 (2026-09-29). Sonnet 5.0 only: NOT followed by a version suffix (-5, .1, …).
export const SONNET5_THINK_OFF = /claude-sonnet-5(?![-.]?\d)/;
// Thinking cannot be disabled on these; sampling params 400 on them too.
export const ALWAYS_THINKING = /claude-(opus-5-[56]|sonnet-5-[56]|fable-5|mythos-5)/; // CLAUDE-56-PIN-SWAP-001: opus-5-6 / sonnet-5-6 400 on thinking:disabled (probe 2026-12-26)
export function anthropicText(data) {
  const c = Array.isArray(data?.content) ? data.content : [];
  return c.filter((b) => b && b.type === 'text').map((b) => b.text || '').join('');
}

async function callAnthropic(key, system, userPrompt, model) {
  const m = model || 'claude-sonnet-5-6'; // SONNET-56-001 (owner 2026-12-26 "use 5.6")
  const { signal, cleanup } = withTimeout(null, PER_CALL_TIMEOUT_MS, 'anthropic');
  // SONNET-5-DROP-IN-001 (2026-07): claude-sonnet-5 turns ADAPTIVE THINKING ON BY DEFAULT, and
  // max_tokens is a HARD cap on thinking+response COMBINED — so a fixed 8000 budget could starve
  // the JSON response these cascade tasks depend on. Send thinking:{type:"disabled"} to preserve
  // the 4.6-era behaviour (full budget for the response). ONLY for sonnet-5: older fallback models
  // (3.x/2.x) reject an unknown `thinking` field. sonnet-5 also 400s on non-default sampling params
  // (temperature/top_p/top_k) — AntCV sends none, so nothing to strip.
  const __body = {
    model: m,
    max_tokens: 8000,
    system,
    messages: [{ role: 'user', content: userPrompt }],
  };
  // OPUS55-ADOPT-001 (2026-09-29): the regex used to be /claude-sonnet-5/, which ALSO matched
  // claude-sonnet-5-5 — and sonnet-5-5 returns 400 on thinking:disabled. Opus 5.5, Sonnet 5.5, Fable 5.x
  // and Mythos 5.x keep thinking ON (disabled / budget_tokens = 400) and reject sampling params, so for
  // them lower the effort instead: 'low' keeps thinking short enough that the 8000 cap covers the JSON.
  if (SONNET5_THINK_OFF.test(m)) __body.thinking = { type: 'disabled' };
  else if (ALWAYS_THINKING.test(m)) __body.output_config = { effort: 'low' };
  let res;
  try {
    res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(__body),
      signal,
    });
  } finally { cleanup(); }
  const status = res.status;
  let data;
  try { data = await res.json(); }
  catch { return { ok: false, status, error: 'non-JSON response' }; }
  if (status !== 200) {
    return { ok: false, status, error: data?.error?.message || JSON.stringify(data).slice(0, 300) };
  }
  // Thinking models put a `thinking` block FIRST (empty text by default), so content[0] is not the
  // answer on Opus 5.5 / Fable / Sonnet 5.5 — join the text blocks (OPUS55-ADOPT-001).
  const text = anthropicText(data);
  if (!text) return { ok: false, status, error: 'empty content' };
  return { ok: true, text, model: data.model || m, usage: data.usage || null, status };
}

async function callOpenAI(key, system, userPrompt, model) {
  const m = model || 'gpt-4o';
  const { signal, cleanup } = withTimeout(null, PER_CALL_TIMEOUT_MS, 'openai');
  let res;
  try {
    res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: m,
        max_tokens: 8000,
        // JSON mode forces a parseable JSON object response. Trusted
        // by every gpt-4*/o* model since 2023-11.
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal,
    });
  } finally { cleanup(); }
  const status = res.status;
  let data;
  try { data = await res.json(); }
  catch { return { ok: false, status, error: 'non-JSON response' }; }
  if (status !== 200) {
    return { ok: false, status, error: data?.error?.message || JSON.stringify(data).slice(0, 300) };
  }
  const text = data.choices?.[0]?.message?.content || '';
  if (!text) return { ok: false, status, error: 'empty content' };
  return { ok: true, text, model: data.model || m, usage: data.usage || null, status };
}

async function callMistral(key, system, userPrompt, model) {
  const m = model || 'mistral-large-latest';
  const { signal, cleanup } = withTimeout(null, PER_CALL_TIMEOUT_MS, 'mistral');
  let res;
  try {
    res = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`,
      },
      body: JSON.stringify({
        model: m,
        max_tokens: 8000,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: userPrompt },
        ],
      }),
      signal,
    });
  } finally { cleanup(); }
  const status = res.status;
  let data;
  try { data = await res.json(); }
  catch { return { ok: false, status, error: 'non-JSON response' }; }
  if (status !== 200) {
    return { ok: false, status, error: data?.error?.message || JSON.stringify(data).slice(0, 300) };
  }
  const text = data.choices?.[0]?.message?.content || '';
  if (!text) return { ok: false, status, error: 'empty content' };
  return { ok: true, text, model: data.model || m, usage: data.usage || null, status };
}

async function callGemini(key, system, userPrompt, model) {
  // Gemini's REST endpoint pattern: /v1beta/models/<model>:generateContent
  // The 1.5+ generation accepts systemInstruction as a separate field;
  // older models would ignore it (no harm).
  const m = model || 'gemini-1.5-pro';
  const { signal, cleanup } = withTimeout(null, PER_CALL_TIMEOUT_MS, 'gemini');
  let res;
  try {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [
          { role: 'user', parts: [{ text: userPrompt }] },
        ],
        generationConfig: {
          // Gemini's JSON-mode flag. Forces a structured JSON response.
          responseMimeType: 'application/json',
          maxOutputTokens: 8000,
        },
      }),
      signal,
    });
  } finally { cleanup(); }
  const status = res.status;
  let data;
  try { data = await res.json(); }
  catch { return { ok: false, status, error: 'non-JSON response' }; }
  if (status !== 200) {
    return { ok: false, status, error: data?.error?.message || JSON.stringify(data).slice(0, 300) };
  }
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  if (!text) return { ok: false, status, error: 'empty content' };
  return { ok: true, text, model: m, usage: data.usageMetadata || null, status };
}


const PROVIDER_FNS = {
  anthropic: callAnthropic,
  openai:    callOpenAI,
  mistral:   callMistral,
  gemini:    callGemini,
};

// ------------------------------------------------------------------
// GEN-MODELROLE-001 v1 (2026-06-12, fail-soft).
// env.MODEL_ROLES is an OPTIONAL JSON map of role -> provider id:
//   {"writer":"anthropic","supervisor":"mistral","coherence":"anthropic"}
// When a caller passes opts.role and the map names a known provider
// for that role, the provider moves to the HEAD of the cascade order;
// the rest of the failover ladder follows unchanged (the map REORDERS,
// it never removes). Absent / malformed map, unknown role, or unknown
// provider -> the order is returned untouched, so deployments without
// the var behave byte-identically to before this change.
// Design: docs/plan/GEN-MODELROLE-001_design.md
// ------------------------------------------------------------------
// RELAY-TUNE-COVERAGE-GAP-001 (2026-07-13): the roles MODEL_ROLES may pin a head
// for. The 3 original internal-cascade roles — writer (auto-repair rewrite),
// supervisor (grounding check), coherence (cross-section review) — PLUS the two
// PROXY-SIDE cascade endpoints: analysis (jd-analysis.js) and kernel
// (kernel-extraction.js), which run callAnyLLMForJSON but previously passed no
// role, so the weekly cost-quality tune could not steer their head. NOTE: the
// raw generation passthrough (compress / long_context / generate) is deliberately
// NOT a role here — it forwards the client's x-provider + model id verbatim, so
// reordering it would 404 (see model-roles.test.mjs "raw-passthrough" lock). An
// unknown key (typo, or a client-side task label) is ignored — fail-soft.
export const ROLE_KEYS = ['writer', 'supervisor', 'coherence', 'analysis', 'kernel'];

export function parseModelRoles(env) {
  try {
    const raw = env && env.MODEL_ROLES;
    if (!raw) return null;
    const map = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!map || typeof map !== 'object' || Array.isArray(map)) return null;
    const out = {};
    for (const role of ROLE_KEYS) {
      const p = String(map[role] || '').toLowerCase().trim();
      if (PROVIDER_FNS[p]) out[role] = p;
    }
    return Object.keys(out).length ? out : null;
  } catch (_) { return null; }
}

export function roleHeadOrder(env, role, baseOrder) {
  const order = Array.isArray(baseOrder) && baseOrder.length ? baseOrder : DEFAULT_ORDER;
  try {
    const roles = parseModelRoles(env);
    const head = roles && role ? roles[role] : null;
    if (!head || order[0] === head) return order;
    return [head].concat(order.filter((p) => p !== head));
  } catch (_) { return order; }
}


/**
 * Try each provider in order until one returns ok. Skips providers
 * whose API keys aren't configured (records them in attempts with
 * status 'no-key' so the caller can hint to the user). Returns the
 * first successful result plus the per-attempt log.
 *
 * @param {object} env              Worker env binding
 * @param {string} system           System prompt
 * @param {string} userPrompt       User-message content
 * @param {object} [opts]
 * @param {string[]} [opts.order]   Provider order (default anthropic→openai→mistral→gemini)
 * @param {object}   [opts.models]  Per-provider model overrides {anthropic: 'claude-...', openai: 'gpt-4o', ...}
 * @param {function} [opts.validate]  Optional async (text) => true|false. If provided
 *                                    and returns falsy, the attempt is logged as
 *                                    `validation-failed` and the cascade continues
 *                                    to the next provider. Use this so a single
 *                                    provider's malformed JSON doesn't terminate
 *                                    the cascade — added v1.40.47 / cv-proxy v2.2
 *                                    after the kernel-extraction endpoint surfaced
 *                                    truncated JSON from Anthropic and never tried
 *                                    OpenAI/Mistral/Gemini.
 * @returns {Promise<object>}
 */
// =================================================================
//  LLM-LOG-SERVER-001 (2026-11-03) — server-side llm_calls rows.
//
//  D1 llm_calls used to be fed ONLY by the PWA's in-app cascade
//  (callLLM -> POST /analytics -> relay tee). Every LLM call made
//  on the Worker itself — JD analysis, supervisor, coherence,
//  kernel extraction, gen-job sections, script-driven /v1/messages —
//  left no row, so the table read "silent" for weeks of real use
//  and the weekly cost-quality tune had nothing to judge. This logs
//  those calls from where they happen. Needs a D1 binding named DB
//  (workers/proxy/wrangler.toml); without one it is a no-op, so the
//  demo-proxy copy of this file is inert. Tagged client_version
//  "srv:<source>" so PWA rows (client_version v0.24) stay separable
//  and nothing the PWA already logs is logged twice (the PWA's own
//  /v1/messages calls carry no x-antcv-source and are not logged here).
// =================================================================
const LOG_PROVIDER = { anthropic: 'claude', claude: 'claude', openai: 'openai', mistral: 'mistral', gemini: 'gemini' };
// rateFor() hands back this very array for a model it does not know.
const LOG_UNKNOWN_RATE = rateFor('');
const LOG_WAIT_MS = 1500;   // never hold an LLM response longer than this for a log write

export function providerFromModel(model, fallback) {
  const m = String(model || '').toLowerCase();
  if (/^(claude|anthropic)/.test(m)) return 'claude';
  if (/^(gpt|o\d|chatgpt|openai)/.test(m)) return 'openai';
  if (/^(mistral|magistral|ministral|codestral|pixtral)/.test(m)) return 'mistral';
  if (/^gemini/.test(m)) return 'gemini';
  return LOG_PROVIDER[String(fallback || '').toLowerCase()] || null;
}

// Anthropic {input_tokens,output_tokens} · OpenAI/Mistral {prompt_tokens,completion_tokens}
// · Gemini {promptTokenCount,candidatesTokenCount}.
export function tokensFromUsage(u) {
  if (!u || typeof u !== 'object') return { input: null, output: null };
  const pick = (...keys) => {
    for (const k of keys) { const n = Number(u[k]); if (u[k] != null && Number.isFinite(n) && n >= 0) return Math.round(n); }
    return null;
  };
  return { input: pick('input_tokens', 'prompt_tokens', 'promptTokenCount'),
           output: pick('output_tokens', 'completion_tokens', 'candidatesTokenCount') };
}

export function errorClassFor(rec) {
  if (rec.ok) return null;
  if (rec.kind === 'parse') return 'parse';
  if (rec.kind === 'exception') return /timeout|abort/i.test(String(rec.error || '')) ? 'timeout' : 'network';
  const st = Number(rec.status);
  if (st === 429) return 'rate_limit';
  if (st === 401 || st === 403) return 'auth';
  if (st === 400 || st === 404 || st === 422) return 'validation';
  return 'other';
}

// rec: { provider, model, task, source, ok, status, durationMs, usage | input+output,
//        attempt, kind: 'parse'|'exception'|undefined, error }
export async function logServerLlmCall(env, rec) {
  try {
    if (!env || !env.DB || typeof env.DB.prepare !== 'function' || !rec) return null;
    const provider = LOG_PROVIDER[String(rec.provider || '').toLowerCase()];
    if (!provider) return null;
    const tok = rec.input !== undefined || rec.output !== undefined
      ? { input: rec.input ?? null, output: rec.output ?? null }
      : tokensFromUsage(rec.usage);
    const model = rec.model ? String(rec.model).slice(0, 100) : null;
    const rate = model ? rateFor(model) : null;
    const cost = rate && rate !== LOG_UNKNOWN_RATE && (tok.input != null || tok.output != null)
      ? Number((((tok.input || 0) / 1e6) * rate[0] + ((tok.output || 0) / 1e6) * rate[1]).toFixed(6))
      : null;            // an unknown model stays NULL: a guessed price must not read as measured
    const total = tok.input != null && tok.output != null ? tok.input + tok.output : null;
    const attempt = Math.max(1, Number(rec.attempt) || 1);
    const status = rec.status != null && Number.isFinite(Number(rec.status)) ? Math.round(Number(rec.status)) : null;
    const res = await env.DB.prepare(
      'INSERT INTO llm_calls (ts, user_hash, provider, model, task, success, http_status, error_class, error_message, ' +
      'latency_ms, prompt_tokens, completion_tokens, total_tokens, was_retry, retry_attempt, estimated_cost_usd, client_version) ' +
      'VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
    ).bind(
      Math.floor(Date.now() / 1000), provider, model, String(rec.task || 'server').slice(0, 40),
      rec.ok ? 1 : 0, status,
      errorClassFor(rec), rec.ok ? null : (String(rec.error || '').slice(0, 200) || null),
      Number.isFinite(Number(rec.durationMs)) ? Math.round(Number(rec.durationMs)) : null,
      tok.input, tok.output, total, attempt > 1 ? 1 : 0, attempt, cost,
      ('srv:' + String(rec.source || 'cascade')).slice(0, 32),
    ).run();
    return res && res.meta && res.meta.last_row_id != null ? res.meta.last_row_id : null;
  } catch (e) {
    console.warn('[llm-log] insert failed:', e && e.message ? e.message : e);
    return null;
  }
}

// Awaited, but bounded: a slow D1 write must never stall the LLM answer behind it.
export async function logServerLlmCallBounded(env, rec) {
  if (!env || !env.DB) return null;
  let timer;
  try {
    return await Promise.race([
      logServerLlmCall(env, rec),
      new Promise((resolve) => { timer = setTimeout(() => resolve(null), LOG_WAIT_MS); }),
    ]);
  } finally { clearTimeout(timer); }
}

export async function callAnyLLMForJSON(env, system, userPrompt, opts = {}) {
  // GEN-MODELROLE-001: opts.role ('writer' | 'supervisor' | 'coherence')
  // reorders the cascade head via env.MODEL_ROLES. No role / no map ->
  // the order is exactly what it was before.
  const role = typeof opts.role === 'string' && opts.role ? opts.role : null;
  let order = Array.isArray(opts.order) && opts.order.length ? opts.order : DEFAULT_ORDER;
  if (role) order = roleHeadOrder(env, role, order);
  // LLM-IMAGE-ROUTING-001: image-bearing messages drop vision-blind providers.
  order = filterVisionBlind(order, messagesHaveImages(opts.messages));
  const models = opts.models || {};
  const validate = typeof opts.validate === 'function' ? opts.validate : null;
  const attempts = [];
  const logTask = role || (typeof opts.task === 'string' && opts.task) || 'server';
  let logN = 0;
  const logAttempt = (rec) => logServerLlmCallBounded(env, { task: logTask, source: 'cascade', attempt: ++logN, ...rec });
  for (const provider of order) {
    const fn = PROVIDER_FNS[provider];
    if (!fn) {
      attempts.push({ provider, status: 'unknown-provider', error: `no handler for ${provider}` });
      continue;
    }
    const key = await getKeyForProvider(env, provider);
    if (!key) {
      attempts.push({ provider, status: 'no-key', error: 'no API key configured' });
      continue;
    }
    // v3.4.0 round-robin coverage: per-provider model fallback chain.
    // - String value → single-model behaviour (pre-3.4.0 compatibility)
    // - Array value  → caller-supplied chain
    // - undefined    → use PROVIDER_MODELS default chain
    const override = models[provider];
    let modelChain;
    if (Array.isArray(override) && override.length) modelChain = override.slice();
    else if (typeof override === 'string' && override) modelChain = [override];
    else modelChain = (PROVIDER_MODELS[provider] || []).slice();
    if (!modelChain.length) modelChain = [undefined];  // let callX use its own default

    let providerSettled = false;
    for (const model of modelChain) {
      const t0 = Date.now();
      let result;
      try {
        result = await fn(key, system, userPrompt, model);
      } catch (e) {
        attempts.push({
          provider,
          model: model || '(default)',
          status: 'exception',
          error: String(e && e.message || e),
          duration_ms: Date.now() - t0,
        });
        await logAttempt({ provider, model, ok: false, kind: 'exception', error: String(e && e.message || e), durationMs: Date.now() - t0 });
        // Exceptions are usually network/timeout — try the next model
        // in this provider's chain before giving up on the provider.
        continue;
      }
      const duration_ms = Date.now() - t0;
      if (result.ok) {
        if (validate) {
          let validated;
          try { validated = await validate(result.text); }
          catch (e) { validated = false; }
          if (!validated) {
            attempts.push({
              provider,
              model: model || '(default)',
              status: 'validation-failed',
              error: 'response failed caller-supplied validator (e.g. unparseable JSON)',
              raw_preview: String(result.text || '').slice(0, 200),
              duration_ms,
            });
            await logAttempt({ provider, model: result.model || model, ok: false, kind: 'parse', status: result.status, usage: result.usage, durationMs: duration_ms, error: 'response failed caller-supplied validator' });
            // Validation failed — try next model in chain, then next provider.
            continue;
          }
        }
        attempts.push({
          provider,
          model: result.model || model || '(default)',
          status: result.status,
          ok: true,
          duration_ms,
        });
        await logAttempt({ provider, model: result.model || model, ok: true, status: result.status, usage: result.usage, durationMs: duration_ms });
        return {
          ok: true,
          provider,
          model: result.model || model,
          role,
          text: result.text,
          usage: result.usage,
          duration_ms,
          attempts,
        };
      }
      attempts.push({
        provider,
        model: model || '(default)',
        status: result.status,
        error: result.error,
        duration_ms,
      });
      await logAttempt({ provider, model, ok: false, status: result.status, durationMs: duration_ms, error: result.error });
      // 401 / 403 are credential problems — no point trying more models
      // with the same key. Skip to the next provider immediately.
      if (result.status === 401 || result.status === 403) {
        providerSettled = true;
        break;
      }
      // 404 needs a closer look. Providers return 404 in two distinct ways:
      //   • Endpoint-level — the URL itself is wrong (provider-wide;
      //     skipping models won't help). The error text usually mentions
      //     "endpoint" or contains no model context.
      //   • Model-level — the credential is valid but this specific model
      //     isn't available on the key (legacy account, deprecated SKU,
      //     wrong region). Anthropic/OpenAI/Mistral surface this with
      //     "model" or "not_found_error" or "does not exist" in the
      //     error message. In that case, the NEXT model in our chain may
      //     still work — DON'T skip the provider.
      if (result.status === 404) {
        const errMsg = String(result.error || '').toLowerCase();
        const looksLikeModelNotFound =
          errMsg.includes('model') ||
          errMsg.includes('not_found_error') ||
          errMsg.includes('does not exist') ||
          errMsg.includes('does not have access') ||
          errMsg.includes('not available');
        if (!looksLikeModelNotFound) {
          providerSettled = true;
          break;
        }
        // Otherwise fall through and try the next model in the chain.
      }
      // 400 / 429 / 5xx — try next model in this provider's chain
      // before falling through to the next provider.
    }
    if (providerSettled) continue;
  }
  return { ok: false, attempts };
}

// Exports for unit testing.
export { callAnthropic, callOpenAI, callMistral, callGemini, getKeyForProvider, DEFAULT_ORDER, PROVIDER_MODELS, VISION_BLIND };

// v3.3.0: explicit text-mode alias. callAnyLLMForJSON's name implies
// it's only for JSON tasks, but the function itself never parses JSON
// — it just returns the model's text. Many callers (supervisor's
// grounding + repair passes, for instance) want the cascade for plain
// text. Aliasing avoids the confusing name when round-robin coverage
// is the only thing needed.
export const callAnyLLMForText = callAnyLLMForJSON;
