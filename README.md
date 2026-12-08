# AutoPrompt — Autocomplete for Expertise

Type plain English, get the exact technical terms experts use. Powered purely by **TypeSafe Jev** (`POST https://api.typesafe.ai/v1/systemone`) using **Speculative Noul Fan-Out**—zero local keyword matching and zero generative prompt rewriting.

## Run Locally

Requires Node.js 22+ and a TypeSafe API key from [console.typesafe.ai](https://console.typesafe.ai).

```bash
export TYPESAFE_API_KEY="your-key"
npm start
```

Open `http://localhost:3000`.

Each search is one paid Jev call that checks every concept, so the server limits it:

| Variable | Default | Meaning |
| --- | --- | --- |
| `RATE_LIMIT_PER_MINUTE` | `6` | Searches per IP per minute |
| `RATE_LIMIT_PER_DAY` | `100` | Searches per IP per day |
| `TRUST_PROXY` | unset | Set to `1` behind a reverse proxy, so the limit uses the client IP from `X-Forwarded-For` |

Prompts are capped at 500 characters.

## Architecture

- [`concepts.mjs`](./concepts.mjs) — 481 curated technical concepts across 25 domains (deeper core domains live in [`concepts-core-deep.mjs`](./concepts-core-deep.mjs), game development in [`concepts-gamedev.mjs`](./concepts-gamedev.mjs)); each concept has one main term plus optional `aliases` with semantic Noul `true`/`false` criteria (no keyword triggers).
- [`jev.mjs`](./jev.mjs) — Sends every `Noul` questions in **one parallel** `POST /v1/systemone` request against `jev-latest`, then filters and ranks by calibrated probability.
- [`server.mjs`](./server.mjs) — Zero-dependency Node.js HTTP server exposing `/api/health`, `/api/concepts`, and `/api/suggest`.
- [`public/`](./public/) — Vanilla HTML, CSS, and ES Modules frontend with Workbench and Lexicon Explorer. Light and dark themes; press `/` to focus the active view's input.
