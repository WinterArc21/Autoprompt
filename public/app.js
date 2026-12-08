// AutoPrompt frontend — 100% live TypeSafe Jev backend via POST /api/suggest (zero local keyword matching).

const state = {
  view: "workbench",
  configured: false,
  model: "jev-latest",
  concepts: [],
  examples: [],
  prompt: "",
  threshold: 0.5,
  loading: false,
  error: null,
  lastResponse: null,
  rawResults: [],
  lexiconDomain: "All",
  lexiconQuery: ""
};

let workbenchAbort = null;
const MAX_PROMPT_CHARS = 500;
let toastTimer = null;

const $ = (id) => document.getElementById(id);

const ICONS = {
  plus: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.5V12.5M3.5 8H12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  check: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  copy: `<svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" stroke-width="1.4"/><path d="M3 10.5V3.5C3 2.95 3.45 2.5 4 2.5H11" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`
};

// =========================================================================
// UTILITIES
// =========================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(message) {
  const toast = $("toast");
  $("toast-text").textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 1900);
}

function copyText(text, label) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(label || `Copied "${text}"`),
      () => fallbackCopy(text, label)
    );
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(label || `Copied "${text}"`);
  } catch {
    showToast("Copy: " + text);
  }
  document.body.removeChild(ta);
}

// Brief confirmation on the element that triggered a copy.
function flashCopied(el, ms = 900) {
  if (!el) return;
  el.classList.add("is-copied");
  setTimeout(() => el.classList.remove("is-copied"), ms);
}

// Slide a segmented control's indicator under its active button.
function syncSegmented(container) {
  const active = container?.querySelector(".seg-btn.is-active");
  const indicator = container?.querySelector(".segmented-indicator");
  if (!active || !indicator || active.offsetWidth === 0) return;
  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  container.classList.add("is-ready");
}

// =========================================================================
// LIVE JEV API CALLS
// =========================================================================
async function fetchHealthAndLexicon() {
  const [healthRes, conceptsRes] = await Promise.all([
    fetch("/api/health"),
    fetch("/api/concepts")
  ]);
  const health = await healthRes.json();
  const catalog = await conceptsRes.json();

  state.configured = Boolean(health.configured);
  state.model = health.model || "jev-latest";
  state.concepts = catalog.concepts || [];
  state.examples = catalog.examples || [];

  $("lexicon-count-badge").textContent = state.concepts.length;
  $("footer-count").textContent = state.concepts.length;
  syncSegmented($("primary-nav"));

  renderStatusPill();
  renderExamplePills();
}

function renderStatusPill() {
  const dot = $("jev-status-dot");
  const text = $("jev-status-text");
  dot.classList.remove("is-live", "is-warn");

  if (state.configured) {
    dot.classList.add("is-live");
    text.textContent = `Jev live · ${state.model}`;
  } else {
    dot.classList.add("is-warn");
    text.textContent = "API key needed";
  }
}

// The server returns every match above 20%. The cutoff slider filters them here.
function applyThreshold() {
  if (!state.lastResponse) return;
  state.lastResponse.results = state.rawResults.filter((r) => r.score >= state.threshold).slice(0, 10);
}

async function queryWorkbenchJev() {
  const trimmed = state.prompt.trim();

  if (workbenchAbort) {
    workbenchAbort.abort();
    workbenchAbort = null;
  }

  if (trimmed.length < 3) {
    state.loading = false;
    state.error = null;
    state.lastResponse = null;
    renderWorkbench();
    return;
  }

  state.loading = true;
  state.error = null;
  renderWorkbench();

  const controller = new AbortController();
  workbenchAbort = controller;

  try {
    const res = await fetch("/api/suggest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: trimmed, threshold: 0.2, limit: 12 }),
      signal: controller.signal
    });

    const data = await res.json();
    if (!res.ok) {
      const err = new Error(data.error || `Request failed (${res.status})`);
      err.code = data.code;
      throw err;
    }

    if (controller.signal.aborted) return;

    state.rawResults = data.results;
    state.lastResponse = data;
    applyThreshold();
    state.model = data.model || state.model;
    state.configured = true;
    state.error = null;

  } catch (err) {
    if (err.name === "AbortError") return;
    state.error = { code: err.code || "JEV_ERROR", message: err.message };
    state.lastResponse = null;
  } finally {
    if (workbenchAbort === controller) {
      state.loading = false;
      renderStatusPill();
      renderWorkbench();
    }
  }
}

// =========================================================================
// RENDER: WORKBENCH
// =========================================================================
function renderWorkbench() {
  renderAlert();
  renderComposerMeta();
  renderExamplePills();

  const results = state.lastResponse?.results || [];
  const hasResults = results.length > 0 && !state.loading;

  $("composer-shell").classList.toggle("is-loading", state.loading);
  $("loading-state").classList.toggle("hidden", !state.loading);
  $("results-block").classList.toggle("hidden", !hasResults);
  $("empty-state").classList.toggle("hidden", state.loading || hasResults);
  $("example-wrap").classList.toggle("hidden", Boolean(state.error));

  if (!state.loading && !hasResults) {
    const title = $("empty-title");
    const desc = $("empty-desc");
    if (state.error) {
      title.textContent = state.error.code === "RATE_LIMITED" ? "Take a short break" : "Can't reach Jev";
      desc.textContent = state.error.code === "MISSING_API_KEY"
        ? "Set TYPESAFE_API_KEY on the server, then reload."
        : state.error.message;
    } else if (state.lastResponse) {
      title.textContent = "No terms matched";
      desc.textContent = `Nothing crossed ${Math.round(state.threshold * 100)}% confidence. Add more detail, or lower the cutoff under How it works.`;
    } else {
      title.textContent = "Describe it, then search";
      desc.textContent = "Relevant terms show up here, ranked by confidence.";
    }
  }

  if (hasResults) {
    $("results-title").textContent = `${results.length} ${results.length === 1 ? "term" : "terms"}`;
    renderTermList(results);
  }
  renderPipeline();
}

function renderAlert() {
  const banner = $("api-alert");
  if (!state.error) {
    banner.classList.add("hidden");
    return;
  }
  banner.classList.remove("hidden");
  banner.classList.toggle("is-error", state.error.code !== "MISSING_API_KEY");

  if (state.error.code === "RATE_LIMITED") {
    $("api-alert-title").textContent = "Too many searches";
    $("api-alert-body").textContent = state.error.message;
  } else if (state.error.code === "MISSING_API_KEY") {
    $("api-alert-title").textContent = "No Jev API key";
    $("api-alert-body").textContent = "Start the server with TYPESAFE_API_KEY set. All terms come from Jev.";
  } else {
    $("api-alert-title").textContent = "Jev request failed";
    $("api-alert-body").textContent = state.error.message;
  }
}

function renderComposerMeta() {
  const len = state.prompt.length;
  $("clear-prompt-btn").classList.toggle("hidden", state.prompt.trim().length === 0);
  $("search-btn").disabled = state.loading || state.prompt.trim().length < 3;
  const count = $("char-count");
  count.classList.toggle("hidden", len < MAX_PROMPT_CHARS - 100);
  count.classList.toggle("is-full", len >= MAX_PROMPT_CHARS);
  count.textContent = `${len} / ${MAX_PROMPT_CHARS}`;

  const tel = $("match-telemetry");
  if (state.loading) {
    tel.textContent = "Finding terms…";
  } else if (state.error) {
    tel.textContent = { MISSING_API_KEY: "API key required", RATE_LIMITED: "Search limit reached", PROMPT_TOO_LONG: "Prompt too long" }[state.error.code] || "Request failed";
  } else if (state.prompt.trim().length < 3) {
    tel.textContent = "Press Enter to search";
  } else if (state.lastResponse) {
    const n = state.lastResponse.results.length;
    tel.textContent = `${n} ${n === 1 ? "term" : "terms"} · ${state.lastResponse.latencyMs}ms${state.lastResponse.cached ? " · cached" : ""}`;
  } else {
    tel.textContent = "Press Enter to search · Shift+Enter for a new line";
  }
}

function renderExamplePills() {
  const container = $("example-pills");
  if (container.children.length !== state.examples.length) {
    container.innerHTML = "";
    state.examples.forEach((ex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "example-pill";
      btn.textContent = ex.label;
      btn.title = ex.prompt;
      btn.addEventListener("click", () => {
        state.prompt = ex.prompt;
        const input = $("prompt-input");
        input.value = ex.prompt;
        input.focus();
        queryWorkbenchJev();
      });
      container.appendChild(btn);
    });
  }
}

function renderTermList(results) {
  const list = $("term-list");
  list.innerHTML = "";

  results.forEach((item, i) => {
    const pct = Math.round(item.score * 100);
    const strong = item.score >= 0.75;
    const li = document.createElement("li");
    li.className = "result";
    li.style.setProperty("--i", i);
    li.innerHTML = `
      <div class="result-head">
        <h3 class="result-term">${escapeHtml(item.term)}</h3>
        <span class="confidence ${strong ? "is-strong" : ""}" title="Jev confidence (Noul probability ${item.score.toFixed(2)})">
          <span class="confidence-bar"><span style="width: ${pct}%;"></span></span>
          <span class="confidence-val">${pct}%</span>
        </span>
        <button type="button" class="copy-btn" title="Copy term" aria-label="Copy ${escapeHtml(item.term)}">${ICONS.copy}</button>
      </div>
      ${item.aliases?.length ? `<p class="aliases">Also called ${item.aliases.map(escapeHtml).join(", ")}</p>` : ""}
      <p class="result-def">${escapeHtml(item.definition)}</p>
      <span class="result-domain">${escapeHtml(item.domain)}</span>
    `;
    const btn = li.querySelector(".copy-btn");
    btn.addEventListener("click", () => {
      copyText(item.term, `Copied "${item.term}"`);
      btn.innerHTML = ICONS.check;
      flashCopied(btn);
      setTimeout(() => { btn.innerHTML = ICONS.copy; }, 900);
    });
    list.appendChild(li);
  });
}

function renderPipeline() {
  const stepsEl = $("pipeline-steps");
  const jsonEl = $("jev-json-preview");
  const badge = $("pipeline-badge");
  const r = state.lastResponse;

  if (!r) {
    badge.textContent = "Speculative fan-out";
    stepsEl.innerHTML = `
      <li><span class="step-k">01 · Endpoint</span><span class="step-v">POST /v1/systemone</span></li>
      <li><span class="step-k">02 · Fan-out</span><span class="step-v">${state.concepts.length} parallel Noul questions</span></li>
      <li><span class="step-k">03 · Model</span><span class="step-v">${escapeHtml(state.model)}</span></li>
    `;
    jsonEl.textContent = state.error
      ? JSON.stringify({ error: state.error.message }, null, 2)
      : "// Type a prompt to inspect live Jev System One judgments";
    return;
  }

  const inputTok = r.usage?.input_tokens || 0;
  const estCost = ((inputTok / 1_000_000) * 0.042).toFixed(6);
  badge.textContent = `${r.model} · ${r.latencyMs}ms`;

  stepsEl.innerHTML = `
    <li><span class="step-k">01 · Model</span><span class="step-v">${escapeHtml(r.model)}</span></li>
    <li><span class="step-k">02 · Parallel Nouls</span><span class="step-v">${r.evaluatedCount} concepts in 1 call</span></li>
    <li><span class="step-k">03 · Round-trip</span><span class="step-v">${r.latencyMs}ms${r.cached ? " (cache hit)" : ""}</span></li>
    <li><span class="step-k">04 · Usage</span><span class="step-v">${inputTok.toLocaleString()} in · $${estCost}</span></li>
  `;

  jsonEl.textContent = r.sampleRawAnswer
    ? JSON.stringify(r.sampleRawAnswer, null, 2)
    : JSON.stringify({ model: r.model, matched: 0, threshold: state.threshold }, null, 2);
}

// =========================================================================
// RENDER: LEXICON EXPLORER
// =========================================================================
function renderLexicon() {
  const domains = ["All", ...new Set(state.concepts.map((c) => c.domain))];
  const domWrap = $("lexicon-domains");
  domWrap.innerHTML = "";

  domains.forEach((dom) => {
    const count = dom === "All" ? state.concepts.length : state.concepts.filter((c) => c.domain === dom).length;
    const btn = document.createElement("button");
    btn.type = "button";
    const active = state.lexiconDomain === dom;
    btn.className = `filter-pill ${active ? "is-active" : ""}`;
    btn.setAttribute("aria-pressed", String(active));
    btn.innerHTML = `<span>${escapeHtml(dom)}</span><span class="pill-count">${count}</span>`;
    btn.addEventListener("click", () => {
      state.lexiconDomain = dom;
      renderLexicon();
    });
    domWrap.appendChild(btn);
  });

  const q = state.lexiconQuery.trim().toLowerCase();
  // Plain substring filter over the reference list — this is browsing, not suggestion.
  const filtered = state.concepts.filter((c) => {
    if (state.lexiconDomain !== "All" && c.domain !== state.lexiconDomain) return false;
    if (!q) return true;
    return (
      c.term.toLowerCase().includes(q) ||
      (c.aliases || []).some((al) => al.toLowerCase().includes(q)) ||
      c.definition.toLowerCase().includes(q) ||
      c.when.toLowerCase().includes(q) ||
      c.domain.toLowerCase().includes(q)
    );
  });

  $("lexicon-result-count").textContent =
    filtered.length === state.concepts.length
      ? `${filtered.length} concepts`
      : `${filtered.length} of ${state.concepts.length} concepts`;

  const grid = $("lexicon-grid");
  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="lexicon-empty">No concepts match “${escapeHtml(state.lexiconQuery)}”.</div>`;
    return;
  }

  filtered.forEach((c, i) => {
    const card = document.createElement("article");
    card.className = "lex-card";
    card.style.setProperty("--i", i);
    card.innerHTML = `
      <div class="lex-card-body">
        <span class="lex-card-domain">${escapeHtml(c.domain)}</span>
        <h3 class="lex-card-title">${escapeHtml(c.term)}</h3>
        ${c.aliases?.length ? `<p class="aliases">Also called ${c.aliases.map(escapeHtml).join(", ")}</p>` : ""}
        <p class="lex-card-def">${escapeHtml(c.definition)}</p>
      </div>
      <div class="lex-card-foot">
        <span class="lex-card-when" title="${escapeHtml(c.when)}">${escapeHtml(c.when)}</span>
        <button type="button" data-copy class="text-btn" aria-label="Copy ${escapeHtml(c.term)}">${ICONS.copy}<span>Copy</span></button>
      </div>
    `;
    card.querySelector("[data-copy]").addEventListener("click", () => copyText(c.term, `Copied "${c.term}"`));
    grid.appendChild(card);
  });
}

// =========================================================================
// VIEW & THEME CONTROLS
// =========================================================================
function switchView(viewName) {
  if (state.view === viewName) return;
  state.view = viewName;
  ["workbench", "lexicon"].forEach((v) => {
    $(`view-${v}`).classList.toggle("hidden", v !== viewName);
  });
  document.querySelectorAll("#primary-nav .seg-btn").forEach((btn) => {
    const active = btn.dataset.view === viewName;
    btn.classList.toggle("is-active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  syncSegmented($("primary-nav"));
  window.scrollTo({ top: 0 });
  if (viewName === "lexicon") renderLexicon();
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("autoprompt-theme", theme);
}

// =========================================================================
// BOOT
// =========================================================================
async function init() {
  if (!document.documentElement.dataset.theme) {
    applyTheme(matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }

  $("theme-toggle-btn").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  document.querySelectorAll("#primary-nav .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  $("brand-home-btn").addEventListener("click", () => switchView("workbench"));

  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 4);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  window.addEventListener("resize", () => syncSegmented($("primary-nav")));
  document.fonts?.ready.then(() => syncSegmented($("primary-nav")));
  syncSegmented($("primary-nav"));

  // "/" focuses the active view's main input, like a search field.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    const target = { workbench: "prompt-input", lexicon: "lexicon-search" }[state.view];
    e.preventDefault();
    $(target).focus();
  });

  const promptInput = $("prompt-input");
  promptInput.addEventListener("input", (e) => {
    state.prompt = e.target.value;
    renderComposerMeta();
  });

  // Search only on Enter or the Search button: one search is one Jev call.
  promptInput.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.shiftKey || e.isComposing) return;
    e.preventDefault();
    if (!$("search-btn").disabled) queryWorkbenchJev();
  });
  $("search-btn").addEventListener("click", () => {
    queryWorkbenchJev();
    promptInput.focus();
  });

  $("clear-prompt-btn").addEventListener("click", () => {
    state.prompt = "";
    promptInput.value = "";
    promptInput.focus();
    queryWorkbenchJev();
  });

  $("retry-btn").addEventListener("click", () => queryWorkbenchJev());

  $("copy-all-btn").addEventListener("click", (e) => {
    const terms = (state.lastResponse?.results || []).map((r) => r.term).join(", ");
    if (terms) {
      copyText(terms, `Copied ${state.lastResponse.results.length} terms`);
      flashCopied(e.currentTarget);
    }
  });

  $("threshold-slider").addEventListener("input", (e) => {
    state.threshold = Number(e.target.value);
    $("threshold-val").textContent = `${Math.round(state.threshold * 100)}%`;
    applyThreshold();
    renderWorkbench();
  });

  $("lexicon-search").addEventListener("input", (e) => {
    state.lexiconQuery = e.target.value;
    renderLexicon();
  });

  await fetchHealthAndLexicon();

  // Start empty: the user types, then searches.
  if (!state.configured) {
    state.error = { code: "MISSING_API_KEY", message: "Set TYPESAFE_API_KEY in the environment and reload." };
  }
  renderWorkbench();
  promptInput.focus();
}

init();
