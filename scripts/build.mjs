import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const filesToCopy = [
  "index.html",
  "home.html",
  "login.html",
  "theme.css",
  "home.css",
  "style.css",
  "log.css",
  "logo.png",
  "src",
];

await rm(distDir, { recursive: true, force: true });
await mkdir(distDir, { recursive: true });

await Promise.all(
  filesToCopy.map((file) =>
    cp(path.join(root, file), path.join(distDir, file), { recursive: true }),
  ),
);

console.log("Build complete: dist/");
