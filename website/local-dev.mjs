import fs from "node:fs";
import fsp from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import waitlistHandler from "./api/waitlist.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".mp4": "video/mp4"
};

function loadEnvFile(filename) {
  const full = path.join(__dirname, filename);
  if (!fs.existsSync(full)) return;
  for (const line of fs.readFileSync(full, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^(['"])(.*)\1$/, "$2");
    if (key && process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(".env");
loadEnvFile(".env.local");

export function createWebsiteServer() {
  return http.createServer(async (req, res) => {
    const urlPath = (req.url || "/").split("?")[0];

    if (urlPath === "/api/waitlist" || urlPath === "/api/waitlist/") {
      await waitlistHandler(req, res);
      return;
    }

    let rel = (urlPath === "/" ? "index.html" : urlPath).replace(/^\/+/, "");
    if (!path.extname(rel) && fs.existsSync(path.join(__dirname, `${rel}.html`))) {
      rel = `${rel}.html`;
    }

    const safeTarget = path.resolve(__dirname, rel);
    const segments = path.relative(__dirname, safeTarget).split(path.sep);
    if (
      !safeTarget.startsWith(__dirname + path.sep) ||
      segments[0] === "api" ||
      segments.some((s) => s.startsWith(".")) ||
      segments[0] === "local-dev.mjs" ||
      segments[0] === "package.json"
    ) {
      res.statusCode = 403;
      res.end("Forbidden");
      return;
    }

    try {
      const stat = await fsp.stat(safeTarget);
      if (!stat.isFile()) throw new Error("Not a file");
      const ext = path.extname(safeTarget).toLowerCase();
      res.statusCode = 200;
      res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
      fs.createReadStream(safeTarget).pipe(res);
    } catch {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end("Not found");
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number.parseInt(process.env.PORT || "3000", 10);
  const server = createWebsiteServer();
  server.listen(port, "127.0.0.1", () => {
    console.log(`NoGyaan website + /api/waitlist running at http://127.0.0.1:${port}`);
  });
}
