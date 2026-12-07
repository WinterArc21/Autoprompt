// Semantic definitions and Noul criteria only. No keyword trigger lists.
import { GAMEDEV_CONCEPTS } from "./concepts-gamedev.mjs";
import { CORE_DEEP_CONCEPTS } from "./concepts-core-deep.mjs";

const CORE_CONCEPTS = [
  {
    id: "sticky_positioning", term: "Sticky positioning", domain: "UI/UX & Design",
    definition: "Keep an element in normal document flow until scroll reaches a threshold (e.g. top: 0), then pin it in place within its container.",
    when: "A navbar, table header, or sidebar should stay visible while scrolling down without overlapping initial content.",
    trueCriteria: "User wants a navbar, header, sidebar, or element to stay visible or pinned as they scroll.",
    falseCriteria: "User is asking about scroll performance, long lists, or unrelated styling.",
    related: ["Fixed positioning", "Stacking context (z-index)", "Overflow clipping"]
  },
  {
    id: "fixed_positioning", term: "Fixed positioning", domain: "UI/UX & Design",
    definition: "Anchor an element permanently relative to the browser viewport so it stays in the exact same screen spot regardless of scrolling.",
    when: "Floating navbars, action buttons, chat launchers, or banners must remain pinned to the screen across all scroll depths.",
    trueCriteria: "User wants a navbar, floating button, bar, or overlay pinned to the viewport while scrolling.",
    falseCriteria: "User is asking about scroll performance or unrelated layout behavior.",
    related: ["Sticky positioning", "Stacking context (z-index)", "Safe area insets"]
  },
  {
    id: "stacking_context", term: "Stacking context (z-index)", domain: "UI/UX & Design",
    definition: "Control which layered UI elements paint on top of others and avoid accidental z-index traps created by opacity, transforms, or filters.",
    when: "A sticky navbar, dropdown menu, tooltip, or modal slips behind cards or other page sections.",
    trueCriteria: "User wants a pinned header, modal, dropdown, or overlay to stay layered above other page elements, or elements are overlapping wrongly.",
    falseCriteria: "User is not dealing with overlapping layers, pinned headers, or modals.",
    related: ["Sticky positioning", "Fixed positioning", "Overflow clipping"]
  },
  {
    id: "overflow_clipping", term: "Overflow clipping", domain: "UI/UX & Design",
    definition: "Manage horizontal/vertical overflow cleanly—especially using overflow: clip instead of overflow: hidden so position: sticky doesn't break.",
    when: "A sticky navbar refuses to stick because an ancestor has overflow: hidden, or content leaks outside its container.",
    trueCriteria: "User wants to fix sticky positioning breaking, unwanted scrollbars, or content overflowing its container.",
    falseCriteria: "User is not dealing with container overflow or sticky-header bugs.",
    related: ["Sticky positioning", "Responsive breakpoints", "Overscroll behavior"]
  },
  {
    id: "scroll_snapping", term: "Scroll snapping", domain: "UI/UX & Design",
    definition: "Lock scroll positions cleanly onto defined slide, card, or section boundaries using CSS scroll-snap-type and scroll-snap-align.",
    when: "Carousels, horizontal galleries, or full-page sections stop awkwardly halfway between items after a swipe.",
    trueCriteria: "User wants carousels, sliders, galleries, or full-screen sections to snap cleanly to each item when scrolling or swiping.",
    falseCriteria: "User is asking about sticky headers or list performance.",
    related: ["Overscroll behavior", "Easing curves", "Spring physics"]
  },
  {
    id: "overscroll_behavior", term: "Overscroll behavior", domain: "UI/UX & Design",
    definition: "Prevent scroll chaining from an inner scrollable drawer or modal into the background page (overscroll-behavior: contain).",
    when: "Scrolling to the end of a modal, chat panel, or sidebar accidentally scrolls the main page behind it.",
    trueCriteria: "User wants to stop background page scrolling when scrolling inside a modal, drawer, or nested panel, or control rubber-band bounce.",
    falseCriteria: "User is not dealing with nested scroll containers or scroll chaining.",
    related: ["Scroll snapping", "Focus management", "Overflow clipping"]
  },
  {
    id: "flexbox_css_grid", term: "CSS Grid / Flexbox", domain: "UI/UX & Design",
    definition: "Use two-dimensional Grid tracks and one-dimensional Flexbox alignment instead of brittle floats, margins, or absolute pixel offsets.",
    when: "Cards won't align evenly, elements wrap awkwardly, or centering and spacing break across screen widths.",
    trueCriteria: "User wants to center elements, align cards in rows/columns, build a clean page layout, or fix broken alignment.",
    falseCriteria: "User is not asking about element arrangement or layout alignment.",
    related: ["Responsive breakpoints", "Optical alignment", "Visual hierarchy"]
  },
  {
    id: "list_virtualization", term: "List virtualization", domain: "Performance",
    definition: "Render only the items currently visible inside the viewport (plus a small buffer), recycling DOM nodes as the user scrolls.",
    when: "Lists, feeds, or tables contain hundreds or thousands of rows and scrolling lags or stalls initial render.",
    trueCriteria: "User describes lag, jank, or slowness when rendering or scrolling through many items, long lists, feeds, or large tables.",
    falseCriteria: "User is asking about sticky navbars, layout styling, or short lists without performance issues.",
    related: ["Lazy loading", "Memoization", "Cursor-based pagination"]
  },
  {
    id: "lazy_loading", term: "Lazy loading", domain: "Performance",
    definition: "Defer loading non-critical images, components, or data until they are actually needed or about to enter the viewport.",
    when: "Pages load slowly because off-screen images, heavy widgets, or secondary views are fetched upfront.",
    trueCriteria: "User wants faster page loads by deferring heavy images, components, or off-screen content until needed.",
    falseCriteria: "User is not asking about load speed, media weight, or deferred loading.",
    related: ["Code splitting", "List virtualization", "Prefetching"]
  },
  {
    id: "memoization", term: "Memoization",
    aliases: ["Memoize", "useMemo / React.memo"], domain: "Performance",
    definition: "Cache the output of an expensive computation or component render so it only recalculates when its inputs genuinely change.",
    when: "UI feels sluggish during typing, filtering, or scrolling due to repeated redundant recalculations or unnecessary re-renders.",
    trueCriteria: "User describes sluggish UI, laggy typing/filtering, laggy scrolling, or unnecessary re-renders and recalculations.",
    falseCriteria: "User is not asking about client-side rendering or computation performance.",
    related: ["List virtualization", "Debouncing", "Web Workers"]
  },
  {
    id: "code_splitting", term: "Code splitting", domain: "Performance",
    definition: "Break a JavaScript bundle into smaller chunks loaded on demand per route or feature rather than downloading the entire app upfront.",
    when: "First page load is slow because users download code for pages and features they haven't opened yet.",
    trueCriteria: "User wants faster initial app startup, smaller JavaScript downloads, or faster page load times.",
    falseCriteria: "User is not asking about initial load speed or bundle size.",
    related: ["Lazy loading", "Tree shaking", "Prefetching"]
  },
  {
    id: "debouncing", term: "Debouncing",
    aliases: ["Debounce"], domain: "Performance",
    definition: "Delay running a handler until a burst of rapid events (like typing or resizing) pauses for a short interval.",
    when: "Search inputs, autosave, or window resize listeners fire on every single keystroke and flood the API or UI.",
    trueCriteria: "User wants to avoid firing API calls or heavy work on every keystroke, resize, or rapid user input.",
    falseCriteria: "User is not dealing with rapid repeated UI input events.",
    related: ["Throttling", "AbortController", "Memoization"]
  },
  {
    id: "optimistic_ui", term: "Optimistic UI", domain: "Performance",
    definition: "Update the interface immediately as if a server action succeeded, rolling back cleanly only if the request fails.",
    when: "Likes, toggles, comments, or drag-and-drop feel sluggish while waiting for a server round-trip.",
    trueCriteria: "User wants clicks, toggles, likes, or edits to feel instant instead of waiting for server confirmation.",
    falseCriteria: "User is not asking about perceived responsiveness of user mutations.",
    related: ["Skeleton screens", "Local-first storage", "Stale-while-revalidate"]
  },
  {
    id: "prefetching", term: "Prefetching", domain: "Performance",
    definition: "Fetch the next likely page or dataset in the background (for instance, on link hover) before the user clicks.",
    when: "Navigating between pages or tabs feels delayed despite reasonably fast APIs.",
    trueCriteria: "User wants page navigation, tab switching, or next-screen loading to feel instantaneous.",
    falseCriteria: "User is not asking about navigation or load speed.",
    related: ["Lazy loading", "Caching", "Stale-while-revalidate"]
  },
  {
    id: "stale_while_revalidate", term: "Stale-while-revalidate", domain: "Performance",
    definition: "Serve cached data immediately for instant display while silently fetching a fresh copy in the background to update the view.",
    when: "Screens flash loading spinners every time a user returns to a view even though recent data was already loaded.",
    trueCriteria: "User wants screens to show previously loaded data instantly while refreshing updates in the background.",
    falseCriteria: "User is not dealing with repeated loading spinners or cached data freshness.",
    related: ["Caching", "Optimistic UI", "Cache invalidation"]
  },
  {
    id: "tree_shaking", term: "Tree shaking", domain: "Performance",
    definition: "Statically eliminate unused exports and dead library code during bundling so they never ship to the browser.",
    when: "Importing one helper from a large dependency bloats the frontend bundle and slows initial loads.",
    trueCriteria: "User wants to shrink frontend bundle size, remove unused code, or speed up initial web app loading.",
    falseCriteria: "User is not asking about JavaScript bundle size or startup speed.",
    related: ["Code splitting", "Lazy loading"]
  },
  {
    id: "web_workers", term: "Web Workers", domain: "Performance",
    definition: "Offload CPU-heavy work (parsing large files, sorting, image/audio processing) to a background thread so the UI never freezes.",
    when: "Heavy client-side processing locks up clicks, typing, and animations.",
    trueCriteria: "User describes the browser tab freezing or locking up during heavy computation, file parsing, or data processing.",
    falseCriteria: "User is not running heavy client-side CPU work.",
    related: ["Frame pacing", "Streaming responses", "Memoization"]
  },
  {
    id: "abort_controller", term: "AbortController", domain: "Performance",
    definition: "Cancel in-flight HTTP requests automatically when inputs change or a component unmounts, preventing stale responses from overwriting newer ones.",
    when: "Fast typing in search or rapid tab switches cause older slow API responses to arrive late and show wrong results.",
    trueCriteria: "User describes search or filter race conditions where older requests overwrite newer results, or wants to cancel in-flight fetches.",
    falseCriteria: "User is not dealing with overlapping or stale network requests.",
    related: ["Debouncing", "Explicit state machines"]
  },
  {
    id: "idempotency", term: "Idempotency", domain: "AI Agents",
    definition: "Design operations so executing the same action or tool call multiple times produces the exact same outcome without duplicate side effects.",
    when: "Retries, crashes, or confused agents risk sending duplicate emails, repeating tasks, or writing duplicate records.",
    trueCriteria: "User wants to stop an AI agent, job, or action from repeating the same work or causing duplicate side effects on retry.",
    falseCriteria: "User is not dealing with repeated actions, retries, or duplicate side effects.",
    related: ["Deduplication", "Checkpointing", "Idempotency keys"]
  },
  {
    id: "checkpointing", term: "Checkpointing", domain: "AI Agents",
    definition: "Persist snapshots of an agent or workflow's state after each completed step so execution can resume from the last safe boundary.",
    when: "Multi-step AI agent runs crash, time out, or get interrupted and would otherwise restart from step one.",
    trueCriteria: "User wants an AI agent or multi-step workflow to remember where it left off and resume after crashing or pausing.",
    falseCriteria: "User is not asking about resuming interrupted workflows or multi-step progress.",
    related: ["State persistence", "Durable execution", "Idempotency"]
  },
  {
    id: "deduplication", term: "Deduplication", domain: "AI Agents",
    definition: "Detect and skip duplicate tasks, events, or records using deterministic keys before processing them again.",
    when: "An AI agent, webhook handler, or background queue processes the same item more than once.",
    trueCriteria: "User wants to prevent duplicate tasks, duplicate items, or repeated processing of the same event or job.",
    falseCriteria: "User is not dealing with duplicate tasks, entries, or repeated processing.",
    related: ["Idempotency", "Checkpointing", "Idempotency keys"]
  },
  {
    id: "state_persistence", term: "State persistence", domain: "AI Agents",
    definition: "Store execution context, progress, and agent memory in durable storage outside volatile RAM so it survives crashes and restarts.",
    when: "An agent or workflow loses track of completed steps, conversation state, or progress after crashing or restarting.",
    trueCriteria: "User wants an AI agent or process to keep its state, progress, or memory across crashes or restarts.",
    falseCriteria: "User is not asking about preserving execution state across restarts or crashes.",
    related: ["Checkpointing", "Persistence", "Durable execution"]
  },
  {
    id: "structured_outputs", term: "Structured outputs", domain: "AI Agents",
    definition: "Constrain model responses to a strict JSON schema or typed contract so downstream code never breaks on unpredictable prose.",
    when: "Parsing AI answers breaks randomly because the LLM wraps JSON in markdown, adds extra text, or omits fields.",
    trueCriteria: "User wants an LLM or AI to return reliable, parseable JSON or fixed fields instead of messy free-form text.",
    falseCriteria: "User is not asking about formatting or parsing AI model output.",
    related: ["Schema validation", "Evaluation harness (Evals)", "Type-driven design"]
  },
  {
    id: "grounding_rag", term: "Grounding / RAG", domain: "AI Agents",
    definition: "Retrieve verified passages from your own documents and supply them as evidence so an AI answers from facts rather than hallucinating.",
    when: "A chatbot invents fake answers or needs to answer accurately over private docs, PDFs, or product data.",
    trueCriteria: "User wants an AI or chatbot to stop hallucinating/making things up or to answer accurately from custom docs or data.",
    falseCriteria: "User is not asking about AI factual accuracy, hallucinations, or querying documents.",
    related: ["Hybrid search (BM25 + Vector)", "Reranking", "Evaluation harness (Evals)"]
  },
  {
    id: "context_window_management", term: "Context window management", domain: "AI Agents",
    definition: "Prune, summarize, or selectively retrieve history so long AI sessions stay focused, accurate, and within token limits.",
    when: "Long AI chats degrade in quality, forget earlier rules, or crash when hitting context limits.",
    trueCriteria: "User says an AI/chatbot forgets earlier instructions, gets confused in long chats, or hits token/context limits.",
    falseCriteria: "User is not asking about long AI conversations or token limits.",
    related: ["Checkpointing", "Grounding / RAG", "State persistence"]
  },
  {
    id: "durable_execution", term: "Durable execution", domain: "AI Agents",
    definition: "Run long multi-step workflows on a replayable execution engine that automatically recovers from crashes, timeouts, and outages.",
    when: "Background agent jobs run for minutes or hours and must survive server restarts reliably.",
    trueCriteria: "User wants long-running workflows or AI agents to recover reliably from crashes, timeouts, or server restarts.",
    falseCriteria: "User is not building long-running workflows or crash-recoverable jobs.",
    related: ["Checkpointing", "Message queues", "Idempotency"]
  },
  {
    id: "human_in_the_loop", term: "Human-in-the-loop", domain: "AI Agents",
    definition: "Pause automated agent execution at high-risk actions to require explicit human approval before committing side effects.",
    when: "An AI agent can delete records, send external emails, or spend money and needs a confirmation gate.",
    trueCriteria: "User wants safety confirmation or manual approval before an AI agent executes risky or irreversible actions.",
    falseCriteria: "User is not asking about human approval gates for AI actions.",
    related: ["Idempotency", "Observability (Logging & tracing)", "RBAC (Role-Based Access Control)"]
  },
  {
    id: "evaluation_harness", term: "Evaluation harness (Evals)", domain: "AI Agents",
    definition: "An automated suite of test inputs and grading checks used to measure whether prompt or model changes truly improve quality.",
    when: "Tweaking prompts fixes one edge case while silently breaking others and you need objective regression testing.",
    trueCriteria: "User wants to systematically test, benchmark, or prove whether their AI prompts or models are improving without regressions.",
    falseCriteria: "User is not asking about testing or benchmarking AI outputs.",
    related: ["Structured outputs", "Grounding / RAG", "Feature flags"]
  },
  {
    id: "hybrid_search", term: "Hybrid search (BM25 + Vector)", domain: "AI Agents",
    definition: "Combine exact keyword matching (BM25) with semantic vector similarity so search catches both exact names/codes and conceptual intent.",
    when: "Search misses exact IDs/terms when using vectors alone, or misses synonyms when using keyword search alone.",
    trueCriteria: "User wants better search relevance across documents, products, or RAG where pure keyword or pure semantic search falls short.",
    falseCriteria: "User is not asking about search quality or document retrieval.",
    related: ["Grounding / RAG", "Reranking", "Database indexing"]
  },
  {
    id: "reranking", term: "Reranking", domain: "AI Agents",
    definition: "Score initial search candidates with a higher-precision relevance model to push the truly best results to the top.",
    when: "Search finds relevant items somewhere in the top 20, but the best answer is buried below weaker matches.",
    trueCriteria: "User wants search or RAG results ordered more accurately so the best matches appear at the very top.",
    falseCriteria: "User is not asking about ordering or ranking search results.",
    related: ["Hybrid search (BM25 + Vector)", "Grounding / RAG"]
  },
  {
    id: "persistence", term: "Persistence", domain: "Data & State",
    definition: "Save application data to durable storage (database, IndexedDB, localStorage) so it survives refreshes, restarts, and sessions.",
    when: "User input, preferences, or app state vanish whenever the browser refreshes or closes.",
    trueCriteria: "User wants their app to remember data, settings, forms, or progress across page refreshes or sessions.",
    falseCriteria: "User is not asking about saving or remembering data.",
    related: ["Caching", "State hydration", "Local-first storage"]
  },
  {
    id: "caching", term: "Caching", domain: "Data & State",
    definition: "Store frequently accessed results in a fast intermediate layer (memory, Redis, browser) to avoid repeating slow database or API work.",
    when: "The app repeatedly fetches identical unchanged data, causing slow responses or high API/database bills.",
    trueCriteria: "User wants the app to remember previously fetched results, avoid redundant slow lookups, or speed up repeated data access.",
    falseCriteria: "User is not asking about remembering results or speeding up repeated lookups.",
    related: ["Stale-while-revalidate", "Cache invalidation", "Edge caching / CDN"]
  },
  {
    id: "state_hydration", term: "State hydration", domain: "Data & State",
    definition: "Reconstruct live client application state cleanly from saved storage or server-rendered payloads on initial load.",
    when: "Saved data exists, but the UI flashes empty defaults on refresh before restoring the user's real state.",
    trueCriteria: "User wants an app to restore saved state smoothly on startup/refresh without flashing blank or losing client state.",
    falseCriteria: "User is not asking about restoring or remembering client state.",
    related: ["Persistence", "Caching", "Local-first storage"]
  },
  {
    id: "local_first_storage", term: "Local-first storage", domain: "Data & State",
    definition: "Write changes to on-device storage (IndexedDB/SQLite) first for instant offline speed, then sync to the cloud in the background.",
    when: "Users expect zero-latency editing that keeps working offline or on flaky connections without losing work.",
    trueCriteria: "User wants the app to work offline, save drafts locally immediately, or feel instant without waiting for internet sync.",
    falseCriteria: "User is not asking about offline support or local-device storage.",
    related: ["Persistence", "Optimistic UI", "CRDTs / Operational Transform"]
  },
  {
    id: "database_indexing", term: "Database indexing", domain: "Data & State",
    definition: "Add structured lookup indices on queried columns so the database locates rows in milliseconds instead of full-table scans.",
    when: "Database queries start fast in development but crawl once tables grow to tens of thousands or millions of rows.",
    trueCriteria: "User reports slow database queries, slow search on tables, or database scaling issues with large row counts.",
    falseCriteria: "User is not asking about database query performance or large tables.",
    related: ["Connection pooling", "Read replicas", "Cursor-based pagination"]
  },
  {
    id: "cursor_pagination", term: "Cursor-based pagination", domain: "Data & State",
    definition: "Page through large feeds using a stable pointer to the last seen record instead of fragile page offsets that skip or duplicate items.",
    when: "Infinite scroll or paginated feeds show duplicate entries or slow down dramatically on deeper pages.",
    trueCriteria: "User is building infinite scroll, load-more feeds, or paging through large lists and wants stable, fast pagination.",
    falseCriteria: "User is not dealing with paginated lists or infinite scrolling feeds.",
    related: ["List virtualization", "Database indexing"]
  },
  {
    id: "schema_validation", term: "Schema validation", domain: "Data & State",
    definition: "Validate incoming form, API, or JSON payloads against explicit runtime rules at system boundaries before bad data corrupts state.",
    when: "Unexpected nulls, wrong field types, or bad user inputs cause cryptic runtime crashes.",
    trueCriteria: "User wants to reject invalid inputs, validate forms/API payloads cleanly, or stop crashes from malformed data.",
    falseCriteria: "User is not asking about validating input shapes or data integrity.",
    related: ["Structured outputs", "Type-driven design", "Input sanitization"]
  },
  {
    id: "cache_invalidation", term: "Cache invalidation", domain: "Data & State",
    definition: "Explicitly expire or refresh cached entries whenever underlying data mutates so users never see stale records.",
    when: "Users save an edit and keep seeing the old version until they manually hard-refresh the browser.",
    trueCriteria: "User says updated data doesn't show up until refresh, or users keep seeing old/stale cached content after editing.",
    falseCriteria: "User is not dealing with stale cached data after mutations.",
    related: ["Caching", "Stale-while-revalidate", "Optimistic UI"]
  },
  {
    id: "rate_limiting", term: "Rate limiting", domain: "Security & APIs",
    definition: "Cap how many requests a user, IP, or API key can send within a time window to stop abuse and protect availability.",
    when: "Bots, scripts, or aggressive users spam endpoints, inflate bills, or overload the server.",
    trueCriteria: "User wants to stop API spamming, bot abuse, scraping, or excessive requests per user/IP.",
    falseCriteria: "User is not asking about limiting request volume or preventing API abuse.",
    related: ["Throttling", "Exponential backoff", "Token bucket"]
  },
  {
    id: "throttling", term: "Throttling",
    aliases: ["Throttle"], domain: "Security & APIs",
    definition: "Pace operations or requests to a steady maximum frequency rather than allowing uncontrolled spikes.",
    when: "Bursts of client clicks, scroll handlers, or API calls overwhelm backend or UI capacity.",
    trueCriteria: "User wants to slow down or pace rapid requests, spam bursts, or high-frequency events to a steady limit.",
    falseCriteria: "User is not dealing with controlling request or event frequency.",
    related: ["Rate limiting", "Debouncing", "Backpressure"]
  },
  {
    id: "exponential_backoff", term: "Exponential backoff", domain: "Security & APIs",
    definition: "Wait progressively longer (with random jitter) between failed retries so clients don't hammer a struggling or rate-limited API.",
    when: "Flaky network calls or rate-limited endpoints retry immediately in tight loops and worsen outages.",
    trueCriteria: "User wants safe retry handling for flaky APIs, timeouts, rate limits, or stopping clients from hammering failing endpoints.",
    falseCriteria: "User is not dealing with retries, flaky APIs, or request storms.",
    related: ["Rate limiting", "Circuit breaker", "Idempotency"]
  },
  {
    id: "token_bucket", term: "Token bucket", domain: "Security & APIs",
    definition: "A rate-limiting algorithm that refills allowance steadily over time while still permitting brief, legitimate bursts.",
    when: "Naive request caps unfairly block normal users making a quick cluster of valid actions while trying to stop spammers.",
    trueCriteria: "User wants fair API rate limiting or spam protection that still allows short normal bursts of activity.",
    falseCriteria: "User is not asking about API rate limiting or quota design.",
    related: ["Rate limiting", "Throttling"]
  },
  {
    id: "circuit_breaker", term: "Circuit breaker", domain: "Security & APIs",
    definition: "Temporarily stop calling a failing downstream dependency and return a clean fallback until the dependency recovers.",
    when: "One slow or broken third-party API hangs your whole app and causes cascading timeouts.",
    trueCriteria: "User wants to protect their app when a third-party API or microservice goes down or hangs.",
    falseCriteria: "User is not asking about isolating failing external dependencies.",
    related: ["Exponential backoff", "Graceful degradation", "Observability (Logging & tracing)"]
  },
  {
    id: "rbac", term: "RBAC (Role-Based Access Control)", domain: "Security & APIs",
    definition: "Enforce permissions by assigning users roles (admin, editor, viewer) checked server-side on every protected endpoint.",
    when: "Different users or team members should have distinct view, edit, or admin privileges.",
    trueCriteria: "User wants user roles, admin/editor permissions, or controlling who is allowed to perform actions.",
    falseCriteria: "User is not asking about user roles or authorization permissions.",
    related: ["Row-level security (RLS)", "Refresh token rotation"]
  },
  {
    id: "row_level_security", term: "Row-level security (RLS)", domain: "Security & APIs",
    definition: "Enforce per-user ownership policies inside the database engine so queries can never accidentally leak another tenant's rows.",
    when: "Multi-user SaaS apps need airtight isolation guaranteeing users only access their own private records.",
    trueCriteria: "User wants to ensure users can only view/edit their own private database rows and never leak other users' data.",
    falseCriteria: "User is not asking about per-user data isolation or database access security.",
    related: ["RBAC (Role-Based Access Control)", "Input sanitization"]
  },
  {
    id: "refresh_token_rotation", term: "Refresh token rotation", domain: "Security & APIs",
    definition: "Pair short-lived access tokens with single-use rotating refresh tokens so sessions stay logged in smoothly and securely.",
    when: "Users keep getting unexpectedly logged out or long-lived auth tokens create security exposure.",
    trueCriteria: "User wants users to stay logged in reliably without constant re-login while keeping authentication secure.",
    falseCriteria: "User is not asking about login sessions, auth expiration, or tokens.",
    related: ["HttpOnly cookies", "RBAC (Role-Based Access Control)"]
  },
  {
    id: "http_only_cookies", term: "HttpOnly cookies", domain: "Security & APIs",
    definition: "Store session credentials in cookies unreadable by client-side JavaScript so XSS vulnerabilities cannot steal user accounts.",
    when: "Auth tokens stored in localStorage risk theft if any script injection occurs.",
    trueCriteria: "User wants secure login/session token storage in the browser instead of exposing tokens to JavaScript.",
    falseCriteria: "User is not asking about auth token storage or browser session security.",
    related: ["Refresh token rotation", "Content Security Policy (CSP)"]
  },
  {
    id: "input_sanitization", term: "Input sanitization", domain: "Security & APIs",
    definition: "Strip or escape untrusted HTML, scripts, and special characters before rendering or querying to block XSS and injection attacks.",
    when: "Users submit rich text, comments, markdown, or URLs that are displayed to other users.",
    trueCriteria: "User wants to protect against XSS, script injection, SQL injection, or unsafe user-submitted content.",
    falseCriteria: "User is not asking about sanitizing untrusted input or blocking injection attacks.",
    related: ["Schema validation", "Content Security Policy (CSP)"]
  },
  {
    id: "csp", term: "Content Security Policy (CSP)", domain: "Security & APIs",
    definition: "Declare an HTTP allowlist of trusted script, style, and image origins so injected malicious scripts cannot execute.",
    when: "Hardening a production web app against XSS and unauthorized third-party script execution.",
    trueCriteria: "User wants browser-level security headers to block unauthorized scripts, XSS, or data exfiltration.",
    falseCriteria: "User is not asking about web security hardening or blocking unauthorized scripts.",
    related: ["Input sanitization", "HttpOnly cookies"]
  },
  {
    id: "idempotency_keys", term: "Idempotency keys", domain: "Security & APIs",
    definition: "Attach a unique client-generated key to mutating requests (like checkout) so double-clicks or retries safely return the original result.",
    when: "Clicking Pay or Submit twice risks double-charging a customer or creating duplicate orders.",
    trueCriteria: "User wants to prevent double charges, duplicate form submissions, or duplicate orders from double-clicks or retries.",
    falseCriteria: "User is not dealing with duplicate payments, checkout retries, or duplicate submissions.",
    related: ["Idempotency", "Deduplication", "Exponential backoff"]
  },
  {
    id: "easing_curves", term: "Easing curves", domain: "Motion",
    definition: "Non-linear acceleration profiles (such as cubic-bezier ease-out) that give UI transitions natural momentum instead of robotic linear motion.",
    when: "Animations feel stiff, mechanical, or abrupt because elements move at constant speed.",
    trueCriteria: "User wants animations or transitions to look smoother, more natural, less stiff, or more polished.",
    falseCriteria: "User is not asking about animations or visual transitions.",
    related: ["Interpolation", "Frame pacing", "Spring physics"]
  },
  {
    id: "interpolation", term: "Interpolation", domain: "Motion",
    definition: "Smoothly calculate intermediate values between start and end states (position, scale, opacity, color) across each rendered frame.",
    when: "Elements jump abruptly between states or feel choppy during continuous drag or scroll motion.",
    trueCriteria: "User wants smoother transitions, continuous motion between states, or fluid animated movement.",
    falseCriteria: "User is not asking about animation smoothness or state transitions.",
    related: ["Easing curves", "Frame pacing", "Spring physics"]
  },
  {
    id: "frame_pacing", term: "Frame pacing", domain: "Motion",
    definition: "Synchronize visual updates to the display refresh cadence (16.6ms for 60Hz, 8.3ms for 120Hz) via requestAnimationFrame to eliminate jitter.",
    when: "Animations feel stuttery or uneven despite appearing lightweight.",
    trueCriteria: "User wants to eliminate animation stutter, choppiness, or jank and make motion silky smooth at 60/120fps.",
    falseCriteria: "User is not asking about animation smoothness or frame stutter.",
    related: ["GPU compositing", "Easing curves", "Interpolation"]
  },
  {
    id: "gpu_compositing", term: "GPU compositing", domain: "Motion",
    definition: "Animate only compositor-friendly properties (transform and opacity) instead of layout-triggering ones (top, left, width) to avoid reflows.",
    when: "CSS animations drop frames or spike CPU usage on laptops and mobile devices.",
    trueCriteria: "User wants smoother, lag-free animations without janky layout reflows.",
    falseCriteria: "User is not asking about animation smoothness or performance.",
    related: ["Frame pacing", "FLIP animation", "Easing curves"]
  },
  {
    id: "spring_physics", term: "Spring physics", domain: "Motion",
    definition: "Drive UI motion with mass, stiffness, and damping so interactive animations stay interruptible and preserve gesture velocity.",
    when: "Modals, drawers, or draggable cards feel lifeless or snap awkwardly when interrupted mid-motion.",
    trueCriteria: "User wants natural, tactile, Apple-like, bouncy, or gesture-driven smooth animations.",
    falseCriteria: "User is not asking about interactive motion or animations.",
    related: ["Easing curves", "Interpolation", "Micro-interactions"]
  },
  {
    id: "flip_animation", term: "FLIP animation", domain: "Motion",
    definition: "Measure First and Last positions, Invert via transform, then Play—enabling silky 60fps layout reordering and expansion.",
    when: "Sorting lists, filtering grids, or expanding cards causes elements to teleport abruptly instead of gliding into place.",
    trueCriteria: "User wants cards, list items, or grid layouts to animate smoothly when reordered, filtered, or resized.",
    falseCriteria: "User is not asking about animating layout changes or reordering elements.",
    related: ["GPU compositing", "Spring physics"]
  },
  {
    id: "visual_hierarchy", term: "Visual hierarchy", domain: "UI/UX & Design",
    definition: "Guide the user's eye intentionally through size, weight, contrast, and spacing so primary actions stand out immediately.",
    when: "A page feels cluttered, amateurish, or flat because every element competes for equal attention.",
    trueCriteria: "User wants a website or UI to look more professional, cleaner, less cluttered, or better designed.",
    falseCriteria: "User is asking a purely backend, database, or non-visual question.",
    related: ["Typography scale", "Design tokens", "Progressive disclosure"]
  },
  {
    id: "typography_scale", term: "Typography scale", domain: "UI/UX & Design",
    definition: "A deliberate progression of font sizes, line heights, and letter-spacing that gives headings, metadata, and body text editorial clarity.",
    when: "Text looks generic or disjointed because font sizes and spacing were guessed ad-hoc.",
    trueCriteria: "User wants their website or app to look more professional, modern, readable, or polished visually.",
    falseCriteria: "User is not asking about visual design, readability, or polish.",
    related: ["Visual hierarchy", "Design tokens", "Optical alignment"]
  },
  {
    id: "design_tokens", term: "Design tokens", domain: "UI/UX & Design",
    definition: "Named semantic variables for colors, spacing, radii, and elevation that keep every screen visually cohesive and themeable.",
    when: "Colors and spacing drift inconsistently across screens or adding dark mode feels messy.",
    trueCriteria: "User wants consistent styling, dark mode theming, or a professional cohesive look across a website or app.",
    falseCriteria: "User is not asking about visual consistency, theming, or UI styling.",
    related: ["Visual hierarchy", "Typography scale", "Accessibility (WCAG / ARIA)"]
  },
  {
    id: "optical_alignment", term: "Optical alignment", domain: "UI/UX & Design",
    definition: "Nudge icons, badges, and curved shapes visually rather than purely mathematically so controls feel genuinely balanced.",
    when: "Buttons or icons are centered in CSS yet still look subtly crooked or unpolished.",
    trueCriteria: "User wants pixel-level visual polish, cleaner alignment, or a more refined professional UI feel.",
    falseCriteria: "User is not asking about visual polish or alignment.",
    related: ["Visual hierarchy", "Typography scale", "Micro-interactions"]
  },
  {
    id: "responsive_breakpoints", term: "Responsive breakpoints", domain: "UI/UX & Design",
    definition: "Adapt layout grids, navigation chrome, and touch targets deliberately across mobile, tablet, and desktop viewport widths.",
    when: "A site looks fine on desktop but breaks, overflows, or squishes on phones.",
    trueCriteria: "User wants their app or website to work cleanly on phones, mobile screens, tablets, or varying screen sizes.",
    falseCriteria: "User is not asking about mobile layout or screen-size adaptation.",
    related: ["CSS Grid / Flexbox", "Overflow clipping", "Accessibility (WCAG / ARIA)"]
  },
  {
    id: "skeleton_screens", term: "Skeleton screens", domain: "UI/UX & Design",
    definition: "Display low-contrast layout placeholders matching real content shapes while data loads, eliminating jarring layout shifts.",
    when: "Blank screens or bouncing spinners make the app feel slow or jump around when content arrives.",
    trueCriteria: "User wants nicer loading states, fewer jarring layout jumps while loading, or faster-feeling page loads.",
    falseCriteria: "User is not asking about loading states or perceived load experience.",
    related: ["Optimistic UI", "Lazy loading", "Empty states"]
  },
  {
    id: "progressive_disclosure", term: "Progressive disclosure", domain: "UI/UX & Design",
    definition: "Show only essential controls upfront and reveal advanced options on demand so users aren't overwhelmed.",
    when: "A screen feels crowded with too many filters, settings, or buttons shown all at once.",
    trueCriteria: "User says their UI feels cluttered, overwhelming, or too complex and wants it simpler and easier to use.",
    falseCriteria: "User is not asking about reducing UI clutter or simplifying controls.",
    related: ["Visual hierarchy", "Empty states"]
  },
  {
    id: "accessibility_wcag", term: "Accessibility (WCAG / ARIA)",
    aliases: ["a11y", "Screen reader support"], domain: "UI/UX & Design",
    definition: "Ensure proper contrast ratios, keyboard navigation, focus rings, and semantic ARIA roles so everyone can operate the interface.",
    when: "Text is hard to read, interactive controls aren't reachable via Tab, or screen readers fail on custom components.",
    trueCriteria: "User wants better readability/contrast, keyboard support, screen-reader accessibility, or WCAG compliance.",
    falseCriteria: "User is not asking about accessibility, contrast, or keyboard usability.",
    related: ["Focus management", "Visual hierarchy", "Design tokens"]
  },
  {
    id: "micro_interactions", term: "Micro-interactions", domain: "UI/UX & Design",
    definition: "Subtle, purposeful visual responses to hover, focus, press, and completion that confirm every user action immediately.",
    when: "Buttons and inputs feel lifeless or leave users unsure whether their click registered.",
    trueCriteria: "User wants their UI to feel alive, tactile, responsive to clicks/hovers, or more polished.",
    falseCriteria: "User is not asking about interactive UI feel or hover/click feedback.",
    related: ["Easing curves", "Spring physics", "Optimistic UI"]
  },
  {
    id: "focus_management", term: "Focus management", domain: "UI/UX & Design",
    definition: "Move keyboard focus predictably into opened dialogs, trap it while open, and restore it to the trigger when closed.",
    when: "Modals, popovers, or command palettes feel clumsy or lose cursor focus when navigating by keyboard.",
    trueCriteria: "User is building modals, dialogs, dropdowns, or command palettes and wants clean keyboard/Escape focus behavior.",
    falseCriteria: "User is not dealing with dialogs, modals, or keyboard focus.",
    related: ["Accessibility (WCAG / ARIA)", "Overscroll behavior"]
  },
  {
    id: "empty_states", term: "Empty states", domain: "UI/UX & Design",
    definition: "Design intentional first-run and zero-result views that explain what belongs there and guide the user's next action.",
    when: "New users land on an awkward blank screen or empty table with no hint on how to start.",
    trueCriteria: "User wants better onboarding, first-time user experience, or cleaner zero-result/blank views.",
    falseCriteria: "User is not asking about empty views or first-run UX.",
    related: ["Progressive disclosure", "Skeleton screens"]
  },
  {
    id: "explicit_state_machines", term: "Explicit state machines",
    aliases: ["Finite state machines", "Statecharts", "XState"], domain: "Architecture",
    definition: "Model every valid state and transition explicitly instead of juggling fragile boolean flags (isLoading, isError, isOpen).",
    when: "Code accumulates impossible UI states, race conditions, or tangled conditionals that confuse humans and AI.",
    trueCriteria: "User wants cleaner state logic, fewer tangled flags/bugs, or code that is much clearer for AI and developers to reason about.",
    falseCriteria: "User is not asking about code structure, state bugs, or maintainability.",
    related: ["Separation of concerns", "Type-driven design", "Modularity"]
  },
  {
    id: "separation_of_concerns", term: "Separation of concerns", domain: "Architecture",
    definition: "Split code into focused layers (UI, business rules, data access) so each file has one clear responsibility.",
    when: "Giant files mix UI markup, validation, and API logic together so small edits keep breaking unrelated features.",
    trueCriteria: "User wants to untangle messy files, organize code better, stop small edits from breaking other things, or make code easier for AI to understand.",
    falseCriteria: "User is not asking about code organization or refactoring.",
    related: ["Modularity", "Explicit state machines", "Dependency injection"]
  },
  {
    id: "modularity", term: "Modularity", domain: "Architecture",
    definition: "Compose software from small, self-contained units with clear interfaces so pieces can be read, tested, or replaced independently.",
    when: "Huge monolithic files overwhelm AI context windows or make changes scary and repetitive.",
    trueCriteria: "User wants cleaner, smaller, reusable code modules or code that AI tools can navigate and edit reliably.",
    falseCriteria: "User is not asking about code organization, modularity, or AI readability.",
    related: ["Separation of concerns", "Pure functions", "Type-driven design"]
  },
  {
    id: "type_driven_design", term: "Type-driven design", domain: "Architecture",
    definition: "Encode domain rules directly in strict static types (discriminated unions, branded IDs) so illegal states fail at compile time.",
    when: "AI assistants or developers pass mismatched object shapes or mix up IDs across functions.",
    trueCriteria: "User wants fewer runtime type bugs, safer refactoring, or code contracts that keep AI edits accurate.",
    falseCriteria: "User is not asking about code safety, TypeScript, or maintainability.",
    related: ["Explicit state machines", "Schema validation", "Modularity"]
  },
  {
    id: "dependency_injection", term: "Dependency injection", domain: "Architecture",
    definition: "Pass external services (database, clock, HTTP client) as parameters instead of hardcoding globals, making logic trivial to test and swap.",
    when: "Functions can't be unit-tested without hitting real databases or live third-party APIs.",
    trueCriteria: "User wants code to be easier to unit test, mock dependencies, or swap services without rewriting logic.",
    falseCriteria: "User is not asking about testability or decoupling dependencies.",
    related: ["Separation of concerns", "Pure functions", "Modularity"]
  },
  {
    id: "event_driven_architecture", term: "Event-driven architecture", domain: "Architecture",
    definition: "Decouple features by emitting domain events (e.g. OrderPlaced) that independent handlers process asynchronously.",
    when: "A single action triggers emails, webhooks, billing, and analytics synchronously and becomes brittle and slow.",
    trueCriteria: "User wants one user action to trigger multiple independent follow-up tasks (emails, notifications, webhooks) cleanly without slowing down the main flow.",
    falseCriteria: "User is not orchestrating decoupled side effects or async workflows.",
    related: ["Message queues", "Idempotency", "Separation of concerns"]
  },
  {
    id: "pure_functions", term: "Pure functions", domain: "Architecture",
    definition: "Write deterministic functions with no hidden side effects whose output depends solely on their inputs.",
    when: "Logic behaves unpredictably because functions silently mutate shared state.",
    trueCriteria: "User wants more predictable, bug-free, testable, or AI-understandable business logic without hidden side effects.",
    falseCriteria: "User is not asking about code clarity, predictability, or testability.",
    related: ["Modularity", "Type-driven design", "Explicit state machines"]
  },
  {
    id: "error_boundaries", term: "Error boundaries", domain: "Architecture",
    definition: "Isolate UI component crashes so one broken widget renders a recovery fallback instead of white-screening the entire page.",
    when: "A small runtime error in one card or chart causes the whole frontend app to crash to a blank screen.",
    trueCriteria: "User wants to stop a single component bug from white-screening or crashing their entire web app.",
    falseCriteria: "User is not asking about isolating frontend crashes or error fallbacks.",
    related: ["Graceful degradation", "Observability (Logging & tracing)"]
  },
  {
    id: "graceful_degradation", term: "Graceful degradation", domain: "Architecture",
    definition: "Keep core functionality working smoothly when a secondary API, feature, or network connection fails.",
    when: "Non-essential widgets or spotty connectivity shouldn't block users from finishing their primary task.",
    trueCriteria: "User wants the app to keep functioning cleanly with fallbacks even when something fails or connectivity drops.",
    falseCriteria: "User is not asking about fault tolerance or fallback behavior.",
    related: ["Circuit breaker", "Error boundaries", "Local-first storage"]
  },
  {
    id: "horizontal_scaling", term: "Horizontal scaling", domain: "Infrastructure",
    definition: "Handle massive traffic by running multiple stateless server instances in parallel rather than relying on one giant machine.",
    when: "User growth or viral spikes threaten to overwhelm a single server.",
    trueCriteria: "User wants their app or backend to scale to huge traffic or millions of users.",
    falseCriteria: "User is not asking about handling high traffic or scaling users.",
    related: ["Load balancing", "Connection pooling", "Edge caching / CDN"]
  },
  {
    id: "load_balancing", term: "Load balancing", domain: "Infrastructure",
    definition: "Distribute incoming requests across multiple healthy backend instances while routing around failed servers automatically.",
    when: "Traffic needs spreading across servers or a single server crash shouldn't cause downtime.",
    trueCriteria: "User wants to handle high traffic/millions of users reliably or prevent single-server outages.",
    falseCriteria: "User is not asking about high traffic distribution or server availability.",
    related: ["Horizontal scaling", "Zero-downtime deployment", "Edge caching / CDN"]
  },
  {
    id: "connection_pooling", term: "Connection pooling", domain: "Infrastructure",
    definition: "Reuse a managed pool of open database connections across requests instead of opening a costly new connection per user.",
    when: "High concurrency or serverless functions exhaust database connection limits.",
    trueCriteria: "User wants their database to handle lots of concurrent users, millions of users, or serverless traffic without connection errors.",
    falseCriteria: "User is not asking about database concurrency or scaling.",
    related: ["Horizontal scaling", "Read replicas", "Database indexing"]
  },
  {
    id: "read_replicas", term: "Read replicas", domain: "Infrastructure",
    definition: "Route read-heavy queries to synchronized database copies so heavy browsing doesn't starve critical writes.",
    when: "High read traffic or analytics dashboards slow down the main database for users saving data.",
    trueCriteria: "User wants a database to handle massive read traffic or scale to millions of users smoothly.",
    falseCriteria: "User is not asking about scaling database reads.",
    related: ["Connection pooling", "Caching", "Database indexing"]
  },
  {
    id: "message_queues", term: "Message queues",
    aliases: ["Job queues", "Background jobs"], domain: "Infrastructure",
    definition: "Buffer slow or spiky background work (video processing, emails, AI jobs) in a durable queue handled asynchronously by workers.",
    when: "HTTP requests time out because heavy work runs synchronously during the user's request.",
    trueCriteria: "User wants to offload slow tasks, handle traffic spikes asynchronously, or run reliable background jobs.",
    falseCriteria: "User is not asking about background jobs, async processing, or traffic spikes.",
    related: ["Durable execution", "Event-driven architecture", "Backpressure"]
  },
  {
    id: "edge_caching_cdn", term: "Edge caching / CDN", domain: "Infrastructure",
    definition: "Serve static assets and cacheable responses from edge locations geographically close to each user to cut global latency.",
    when: "Users far from your main server region experience sluggish page and image loads.",
    trueCriteria: "User wants faster global load times, lower latency worldwide, or faster delivery of assets at scale.",
    falseCriteria: "User is not asking about global speed, CDN delivery, or asset caching.",
    related: ["Caching", "Load balancing", "Lazy loading"]
  },
  {
    id: "observability", term: "Observability (Logging & tracing)",
    aliases: ["Distributed tracing", "Structured logging", "OpenTelemetry"], domain: "Infrastructure",
    definition: "Emit structured logs, correlated request IDs, and latency traces so production failures can be diagnosed in seconds.",
    when: "Bugs or slowdowns happen for real users in production and you can't see what failed or why.",
    trueCriteria: "User wants to debug production errors, monitor reliability, or see why requests are failing or slow in production.",
    falseCriteria: "User is not asking about production monitoring, logging, or debugging live failures.",
    related: ["Error boundaries", "Circuit breaker", "Zero-downtime deployment"]
  },
  {
    id: "zero_downtime_deployment", term: "Zero-downtime deployment",
    aliases: ["Blue-green deployment", "Rolling deployment"], domain: "Infrastructure",
    definition: "Ship new versions via rolling or blue-green cutovers with backward-compatible migrations so active users aren't interrupted.",
    when: "Deploying updates kicks users off, causes brief 502 errors, or breaks production mid-release.",
    trueCriteria: "User wants to deploy updates safely without downtime or breaking active users.",
    falseCriteria: "User is not asking about deployment safety or release downtime.",
    related: ["Feature flags", "Load balancing", "Observability (Logging & tracing)"]
  },
  {
    id: "feature_flags", term: "Feature flags",
    aliases: ["Feature toggles", "Kill switches", "Gradual rollouts"], domain: "Infrastructure",
    definition: "Decouple code deployment from feature launch so you can roll out gradually to a subset of users or kill-switch instantly.",
    when: "You want to test a new capability with 5% of users first or disable a broken feature without redeploying.",
    trueCriteria: "User wants gradual rollouts, beta testing for selected users, instant kill switches, or safe releases.",
    falseCriteria: "User is not asking about staged rollouts or feature toggles.",
    related: ["Zero-downtime deployment", "Evaluation harness (Evals)"]
  },
  {
    id: "websockets_sse", term: "WebSockets / Server-Sent Events (SSE)", domain: "Realtime",
    definition: "Push live server updates over a persistent connection instead of repeatedly polling endpoints on a timer.",
    when: "Chat, live notifications, dashboards, or AI streams need instant updates without refreshing.",
    trueCriteria: "User wants live real-time updates, chat, notifications, or live feeds without refreshing the page.",
    falseCriteria: "User is not asking about real-time data pushing or live updates.",
    related: ["Streaming responses", "Presence", "Backpressure"]
  },
  {
    id: "streaming_responses", term: "Streaming responses", domain: "Realtime",
    definition: "Transmit output incrementally chunk-by-chunk as it is generated so users read immediately instead of waiting on a spinner.",
    when: "AI answers or large exports leave users staring at a blank loading state for many seconds.",
    trueCriteria: "User wants AI text or large responses to appear progressively word-by-word instead of waiting for full completion.",
    falseCriteria: "User is not asking about incremental streaming output.",
    related: ["WebSockets / Server-Sent Events (SSE)", "AbortController", "Skeleton screens"]
  },
  {
    id: "crdts_ot", term: "CRDTs / Operational Transform", domain: "Realtime",
    definition: "Conflict-free data structures that merge simultaneous edits from multiple users cleanly without overwriting each other's work.",
    when: "Building Google Docs / Figma-style collaborative editing where people edit the same item at once.",
    trueCriteria: "User wants multiplayer or collaborative editing where multiple users edit the same document or canvas simultaneously without conflicts.",
    falseCriteria: "User is not building simultaneous multi-user editing.",
    related: ["Presence", "Local-first storage", "Optimistic UI"]
  },
  {
    id: "presence", term: "Presence", domain: "Realtime",
    definition: "Broadcast lightweight ephemeral state (who's online, live cursors, typing indicators) with automatic cleanup on disconnect.",
    when: "A collaborative app wants to show active viewers, multiplayer cursors, or typing indicators.",
    trueCriteria: "User wants online indicators, live multiplayer cursors, active viewer avatars, or typing indicators.",
    falseCriteria: "User is not asking about showing live user presence.",
    related: ["WebSockets / Server-Sent Events (SSE)", "CRDTs / Operational Transform"]
  },
  {
    id: "backpressure", term: "Backpressure", domain: "Realtime",
    definition: "Signal a fast data producer to slow down or drop/batch safely when a slower consumer cannot keep pace.",
    when: "High-frequency live streams, logs, or telemetry feeds flood browser memory and crash the client.",
    trueCriteria: "User has fast live data streams or queues overwhelming a slower UI or worker and causing memory spikes or crashes.",
    falseCriteria: "User is not dealing with high-volume data streams overwhelming a consumer.",
    related: ["Throttling", "Message queues", "WebSockets / Server-Sent Events (SSE)"]
  }
];

export const CONCEPTS = [...CORE_CONCEPTS, ...CORE_DEEP_CONCEPTS, ...GAMEDEV_CONCEPTS];

export const EXAMPLE_PROMPTS = [
  { label: "Sticky navbar on scroll", prompt: "I want the navbar to stay when I scroll down." },
  { label: "AI agent crashes & repeats", prompt: "I want my AI agent to stop repeating tasks and remember where it left off after crashing." },
  { label: "Scrolling lag & slow load", prompt: "I want my app to load faster and not lag when scrolling through lots of items." },
  { label: "Stop API spamming", prompt: "Stop users from spamming my API." },
  { label: "Smoother animations", prompt: "Make this animation smoother." },
  { label: "Make app remember things", prompt: "Make my app remember things." },
  { label: "Look more professional", prompt: "Make my website look professional." },
  { label: "Scale to millions", prompt: "Make my app handle millions of users." },
  { label: "AI-friendly code", prompt: "Make my code easier for AI to understand." },
  { label: "Game feels laggy online", prompt: "My multiplayer game feels laggy and enemies walk through walls." }
];
