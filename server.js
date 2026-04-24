const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
};

const WATCHED_EXTENSIONS = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".pdf",
  ".png",
  ".jpg",
  ".jpeg",
  ".svg",
  ".txt",
  ".webp",
]);

function safeJoin(root, requestPath) {
  const resolvedPath = path.normalize(path.join(root, requestPath));
  if (!resolvedPath.startsWith(root)) {
    return null;
  }
  return resolvedPath;
}

function sendFile(filePath, res) {
  const ext = path.extname(filePath).toLowerCase();
  const type = MIME_TYPES[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal server error");
      return;
    }

    res.writeHead(200, { "Content-Type": type });
    res.end(data);
  });
}

function getLatestChangeTime(dirPath) {
  let latest = 0;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") {
      continue;
    }

    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      latest = Math.max(latest, getLatestChangeTime(fullPath));
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!WATCHED_EXTENSIONS.has(ext)) {
      continue;
    }

    const stats = fs.statSync(fullPath);
    latest = Math.max(latest, stats.mtimeMs);
  }

  return latest;
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);

  if (urlPath === "/__reload") {
    const updatedAt = getLatestChangeTime(ROOT);
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ updatedAt }));
    return;
  }

  const requested = urlPath === "/" ? "/index.html" : urlPath;
  const filePath = safeJoin(ROOT, requested);

  if (!filePath) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      sendFile(filePath, res);
      return;
    }

    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  });
});

server.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
