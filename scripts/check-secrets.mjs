// No credential-shaped values in tracked source. The showcase is static.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const skip = new Set(["node_modules", "dist", ".git", ".astro"]);
const roots = ["src", "public", "scripts", "deploy", "Dockerfile", "nginx.conf", "astro.config.mjs", "package.json"];
const patterns = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key block"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key id"],
  [/\bgh[pousr]_[A-Za-z0-9]{20,}\b/, "GitHub token"],
];

const files = [];
function walk(path) {
  let stat;
  try { stat = statSync(path); } catch { return; }
  if (stat.isDirectory()) {
    for (const entry of readdirSync(path)) {
      if (skip.has(entry)) continue;
      walk(join(path, entry));
    }
    return;
  }
  files.push(path);
}
for (const root of roots) walk(root);

let failures = 0;
for (const file of files) {
  const text = readFileSync(file, "utf8");
  for (const [pattern, label] of patterns) {
    if (pattern.test(text)) { console.error(`check-secrets: ${label} in ${file}`); failures++; }
  }
}
if (failures) process.exit(1);
console.log(`check-secrets: passed — ${files.length} files`);
