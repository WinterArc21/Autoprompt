import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CONCEPTS, EXAMPLE_PROMPTS } from "./concepts.mjs";
import { getJevConfig, suggestTermsWithJev } from "./jev.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "public");
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";

// Every search sends all concepts to Jev in one paid call, so limit how often
// one visitor can search and how long a prompt can be.
const MAX_PROMPT_CHARS = 500;
const RATE_LIMITS = [
  { windowMs: 60_000, max: Number(process.env.RATE_LIMIT_PER_MINUTE || 6) },
  { windowMs: 86_400_000, max: Number(process.env.RATE_LIMIT_PER_DAY || 100) }
];
const hits = new Map(); // ip -> timestamps of recent searches

// Behind a reverse proxy, set TRUST_PROXY=1. The proxy appends the real client
// IP as the last X-Forwarded-For entry; earlier entries come from the client
// and can be faked.
function clientIp(req) {
  if (process.env.TRUST_PROXY === "1") {
    const forwarded = String(req.headers["x-forwarded-for"] || "").split(",").map((s) => s.trim()).filter(Boolean);
    if (forwarded.length) return forwarded[forwarded.length - 1];
  }
  return req.socket.remoteAddress || "unknown";
}

// Returns seconds until the next allowed search, or 0 when the search may run.
function rateLimit(ip, now = Date.now()) {
  const longest = Math.max(...RATE_LIMITS.map((l) => l.windowMs));
  const recent = (hits.get(ip) || []).filter((t) => now - t < longest);
  for (const { windowMs, max } of RATE_LIMITS) {
    const inWindow = recent.filter((t) => now - t < windowMs);
    if (inWindow.length >= max) {
      hits.set(ip, recent);
      return Math.ceil((inWindow[0] + windowMs - now) / 1000);
    }
  }
  recent.push(now);
  hits.set(ip, recent);
  return 0;
}

// Drop visitors with no searches in the last day, so the map does not grow forever.
setInterval(() => {
  const now = Date.now();
  for (const [ip, times] of hits) {
    if (!times.length || now - times[times.length - 1] >= 86_400_000) hits.delete(ip);
  }
}, 600_000).unref();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

async function readJsonBody(req) {
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    totalBytes += chunk.length;
    if (totalBytes > 64 * 1024) {
      const err = new Error("Request body too large");
      err.status = 413;
      throw err;
    }
    chunks.push(chunk);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    const err = new Error("Invalid JSON body");
    err.status = 400;
    throw err;
  }
}

async function serveStatic(res, pathname) {
  const relPath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const normalized = path.normalize(relPath);
  if (normalized.startsWith("..") || path.isAbsolute(normalized)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  const fullPath = path.join(PUBLIC_DIR, normalized);
  try {
    const data = await fs.readFile(fullPath);
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=300"
    });
    res.end(data);
  } catch (err) {
    if (err.code === "ENOENT") {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not Found");
      return;
    }
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Internal Server Error");
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const { pathname } = url;

  try {
    if (req.method === "GET" && pathname === "/api/health") {
      return sendJson(res, 200, { ok: true, maxPromptChars: MAX_PROMPT_CHARS, ...getJevConfig() });
    }

    if (req.method === "GET" && pathname === "/api/concepts") {
      return sendJson(res, 200, {
        count: CONCEPTS.length,
        concepts: CONCEPTS.map(({ id, term, aliases = [], domain, definition, when, related }) => ({
          id,
          term,
          aliases,
          domain,
          definition,
          when,
          related
        })),
        examples: EXAMPLE_PROMPTS
      });
    }

    if (req.method === "POST" && pathname === "/api/suggest") {
      const body = await readJsonBody(req);
      const prompt = typeof body.prompt === "string" ? body.prompt : "";
      const threshold = typeof body.threshold === "number" ? Math.min(0.95, Math.max(0.2, body.threshold)) : 0.5;
      const limit = typeof body.limit === "number" ? Math.min(12, Math.max(1, Math.round(body.limit))) : 6;

      if (prompt.length > MAX_PROMPT_CHARS) {
        return sendJson(res, 400, {
          error: `Keep it under ${MAX_PROMPT_CHARS} characters.`,
          code: "PROMPT_TOO_LONG"
        });
      }

      // Prompts under 3 characters never reach Jev, so they do not count.
      if (prompt.trim().length >= 3) {
        const retryAfter = rateLimit(clientIp(req));
        if (retryAfter > 0) {
          res.setHeader("Retry-After", String(retryAfter));
          return sendJson(res, 429, {
            error: `Try again in ${retryAfter < 120 ? `${retryAfter} seconds` : `${Math.ceil(retryAfter / 60)} minutes`}.`,
            code: "RATE_LIMITED",
            retryAfter
          });
        }
      }

      const controller = new AbortController();
      req.on("close", () => {
        if (!res.writableEnded) controller.abort();
      });

      const suggestion = await suggestTermsWithJev(prompt, {
        threshold,
        limit,
        signal: controller.signal
      });
      return sendJson(res, 200, suggestion);
    }

    if (req.method === "GET" || req.method === "HEAD") {
      return await serveStatic(res, pathname);
    }

    return sendJson(res, 405, { error: "Method not allowed" });
  } catch (err) {
    if (err.name === "AbortError") {
      if (!res.writableEnded) res.end();
      return;
    }
    const status = err.status && Number.isInteger(err.status) ? err.status : 500;
    return sendJson(res, status, {
      error: err.message || "Unexpected server error",
      code: err.code || "INTERNAL_ERROR"
    });
  }
});

server.listen(PORT, HOST, () => {
  const cfg = getJevConfig();
  console.log(`AutoPrompt listening on http://localhost:${PORT}`);
  console.log(
    `Engine: TypeSafe Jev (${cfg.model}) | Concepts: ${cfg.conceptCount} | Key configured: ${cfg.configured ? "yes" : "NO (set TYPESAFE_API_KEY)"}`
  );
});
