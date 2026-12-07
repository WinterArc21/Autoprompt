// Pure TypeSafe Jev System One API client — Speculative Fan-Out (zero local keyword matching).
// Docs: https://docs.typesafe.ai/api/system-one

import { CONCEPTS } from "./concepts.mjs";

const TYPESAFE_API_URL = process.env.TYPESAFE_API_URL || "https://api.typesafe.ai/v1/systemone";
const DEFAULT_MODEL = process.env.JEV_MODEL || "jev-latest";

// Short-lived in-memory cache for identical prompts so repeated clicks / hovers are instant
const CACHE_TTL_MS = 5 * 60 * 1000;
const responseCache = new Map();

// Pre-build the Noul questions map once at startup (90 parallel Noul judgments in 1 API call)
const NOUL_QUESTIONS = Object.fromEntries(
  CONCEPTS.map((c) => [
    c.id,
    {
      type: "noul",
      instructions: `Would the technical concept "${c.term}"${c.aliases?.length ? ` (also called ${c.aliases.join(", ")})` : ""} (${c.definition}) directly help an engineer or AI fulfill what the user is asking for?`,
      criteria: {
        true: c.trueCriteria,
        false: c.falseCriteria
      }
    }
  ])
);

const CONCEPT_BY_ID = new Map(CONCEPTS.map((c) => [c.id, c]));

export function getJevConfig() {
  return {
    configured: Boolean(process.env.TYPESAFE_API_KEY),
    model: DEFAULT_MODEL,
    endpoint: TYPESAFE_API_URL,
    conceptCount: CONCEPTS.length
  };
}

/**
 * Evaluates a user's plain-English prompt against the entire lexicon in one
 * parallel TypeSafe Jev System One request (Speculative Fan-Out).
 *
 * @param {string} prompt
 * @param {{ threshold?: number, limit?: number, signal?: AbortSignal }} [options]
 */
export async function suggestTermsWithJev(prompt, options = {}) {
  const apiKey = process.env.TYPESAFE_API_KEY;
  if (!apiKey) {
    const err = new Error("TYPESAFE_API_KEY is not set in the server environment.");
    err.code = "MISSING_API_KEY";
    err.status = 503;
    throw err;
  }

  const trimmed = String(prompt || "").trim();
  const threshold = typeof options.threshold === "number" ? options.threshold : 0.5;
  const limit = typeof options.limit === "number" ? options.limit : 6;

  if (trimmed.length < 3) {
    return {
      model: DEFAULT_MODEL,
      cached: false,
      latencyMs: 0,
      evaluatedCount: CONCEPTS.length,
      usage: { input_tokens: 0, output_tokens: 0 },
      domains: [],
      results: [],
      sampleRawAnswer: null
    };
  }

  const cacheKey = `${DEFAULT_MODEL}::${trimmed.toLowerCase()}`;
  const cachedEntry = responseCache.get(cacheKey);
  if (cachedEntry && Date.now() - cachedEntry.savedAt < CACHE_TTL_MS) {
    return formatSuggestions(cachedEntry.raw, {
      threshold,
      limit,
      latencyMs: 1,
      cached: true
    });
  }

  const startedAt = performance.now();
  const res = await fetch(TYPESAFE_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: DEFAULT_MODEL,
      state: trimmed,
      questions: NOUL_QUESTIONS
    }),
    signal: options.signal
  });

  const latencyMs = Math.round(performance.now() - startedAt);

  if (!res.ok) {
    let detail = "";
    try {
      const errBody = await res.json();
      detail = errBody?.detail || errBody?.error?.message || errBody?.message || JSON.stringify(errBody);
    } catch {
      detail = await res.text().catch(() => "");
    }
    const err = new Error(`TypeSafe Jev API returned HTTP ${res.status}${detail ? `: ${detail}` : ""}`);
    err.code = res.status === 401 ? "INVALID_API_KEY" : res.status === 429 ? "RATE_LIMITED" : "JEV_API_ERROR";
    err.status = res.status;
    throw err;
  }

  const raw = await res.json();

  // Keep cache bounded
  if (responseCache.size > 200) {
    const oldestKey = responseCache.keys().next().value;
    responseCache.delete(oldestKey);
  }
  responseCache.set(cacheKey, { raw, savedAt: Date.now() });

  return formatSuggestions(raw, { threshold, limit, latencyMs, cached: false });
}

function formatSuggestions(raw, { threshold, limit, latencyMs, cached }) {
  const answers = raw?.answers || {};
  const scored = [];

  for (const [id, answer] of Object.entries(answers)) {
    const concept = CONCEPT_BY_ID.get(id);
    if (!concept) continue;
    const prob = typeof answer?.noul === "number" ? answer.noul : 0;
    if (prob >= threshold) {
      scored.push({
        id,
        term: concept.term,
        domain: concept.domain,
        definition: concept.definition,
        when: concept.when,
        aliases: concept.aliases || [],
        related: concept.related,
        score: Number(prob.toFixed(4)),
        tier: prob >= 0.75 ? "strong" : "moderate"
      });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, limit);

  const domainCounts = new Map();
  for (const item of top) {
    domainCounts.set(item.domain, (domainCounts.get(item.domain) || 0) + 1);
  }
  const domains = [...domainCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([d]) => d)
    .slice(0, 3);

  const topId = top[0]?.id;
  const sampleRawAnswer = topId
    ? {
        model: raw.model || DEFAULT_MODEL,
        questionId: topId,
        answer: answers[topId],
        usage: raw.usage || null
      }
    : null;

  return {
    model: raw.model || DEFAULT_MODEL,
    cached,
    latencyMs,
    evaluatedCount: CONCEPTS.length,
    usage: raw.usage || { input_tokens: 0, output_tokens: 0 },
    domains,
    results: top,
    sampleRawAnswer
  };
}
