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
      return sendJson(res, 200, { ok: true, ...getJevConfig() });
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
