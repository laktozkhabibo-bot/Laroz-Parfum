// Serves ./out like GitHub Pages does (under the basePath) for local checks.
//   NEXT_PUBLIC_BASE_PATH=/Laroz-Parfum node scripts/serve-out.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const root = path.resolve("out");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".json": "application/json", ".txt": "text/plain", ".xml": "application/xml", ".woff2": "font/woff2", ".ico": "image/x-icon" };
http
  .createServer((req, res) => {
    let u = decodeURIComponent(req.url.split("?")[0]);
    if (base && !u.startsWith(base)) { res.writeHead(404); return res.end("outside base"); }
    u = u.slice(base.length) || "/";
    let f = path.join(root, u);
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!fs.existsSync(f)) { res.writeHead(404, { "content-type": "text/html" }); return res.end(fs.readFileSync(path.join(root, "404.html"))); }
    res.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  })
  .listen(process.env.PORT || 4000, () => console.log("serving on", process.env.PORT || 4000, base));
