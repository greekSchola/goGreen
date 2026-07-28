import { rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

await rm(path.join(root, "dist"), { recursive: true, force: true });
await rm(path.join(root, "coverage"), { recursive: true, force: true });

console.log("Clean complete.");
