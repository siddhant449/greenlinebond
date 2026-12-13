#!/usr/bin/env node
/**
 * serve.mjs: a tiny static server for the product render page.
 *
 *   node scripts/products/serve.mjs [port]      (default 3471; never 3000)
 *
 * Serves the repo root (so the page can import three from node_modules and the
 * logo SVG from docs/live-audit/assets) and the system Noto Sans files under
 * /sysfonts/ (the label's condensed face; see docs/reference/products/README.md).
 * render.mjs starts it itself; run it alone only to look at the stage in a browser:
 * http://localhost:3471/scripts/products/stage.html?product=g6
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const FONTS = "/usr/share/fonts/truetype/noto";
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ttf": "font/ttf",
  ".json": "application/json",
};

export function startServer(port = 3471) {
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent((req.url || "/").split("?")[0]);
    const file = url.startsWith("/sysfonts/")
      ? path.join(FONTS, path.basename(url))
      : path.join(ROOT, path.normalize(url).replace(/^([/\\])+/, ""));
    if (!file.startsWith(ROOT) && !file.startsWith(FONTS)) {
      res.writeHead(403).end();
      return;
    }
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404).end("not found");
        return;
      }
      res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
      res.end(data);
    });
  });
  return new Promise((resolve) => server.listen(port, "127.0.0.1", () => resolve(server)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.argv[2] || 3471);
  if (port === 3000) throw new Error("port 3000 belongs to the dev server");
  await startServer(port);
  console.log(`http://localhost:${port}/scripts/products/stage.html?product=g6`);
}
