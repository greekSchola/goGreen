import http from "node:http";
import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const port = Number(process.env.PORT || 4173);

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
};

function resolvePath(urlPath) {
  const cleaned = urlPath === "/" ? "/index.html" : urlPath;
  const fullPath = path.join(root, decodeURIComponent(cleaned));
  const normalizedRoot = `${root}${path.sep}`;

  if (!fullPath.startsWith(normalizedRoot)) {
    return null;
  }

  return fullPath;
}

const server = http.createServer(async (req, res) => {
  const fullPath = resolvePath(req.url || "/");
  if (!fullPath) {
    res.writeHead(400);
    res.end("Bad request");
    return;
  }

  try {
    const fileStats = await stat(fullPath);
    if (!fileStats.isFile()) {
      throw new Error("Not a file");
    }

    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": CONTENT_TYPES[ext] || "application/octet-stream",
    });
    createReadStream(fullPath).pipe(res);
  } catch {
    const fallback = path.join(root, "index.html");
    if (existsSync(fallback)) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      createReadStream(fallback).pipe(res);
      return;
    }
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
