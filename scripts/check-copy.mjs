#!/usr/bin/env node
/**
 * Public-copy guard.
 *
 * Fails the build when a public surface names a breach or intelligence source,
 * describes internal architecture or hosts, carries agent instructions, or
 * references tracking endpoints.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const roots = ["src"];

const banned = [
  { pattern: /eu-central-1|\bRDS\b|\bPostgreSQL\b|\bPostgres\b/i, label: "internal host detail" },
  { pattern: /systemd|docker-compose|release manifest|service account/i, label: "deployment detail" },
  { pattern: /Qwen|llama\.cpp|GPU host|inference host|bearer token/i, label: "model detail" },
  { pattern: /\bTODO\b|\bFIXME\b/, label: "agent instruction" },
  { pattern: /company secret|internal only|staff only|for internal use|do not publish this/i, label: "company-secrets statement" },
  { pattern: /\bmetrics\.[a-z0-9-]+\.[a-z]/i, label: "tracking endpoint" },
  { pattern: /written by Andrew Aliela|by Andrew Aliela|agentic workflow/i, label: "AI-workflow/provenance public voice" },
];

const skip = /node_modules|\/dist\/|\.git|legacy|legal-copy|zdr-copy|\/server(\/|$)/i;
const exts = /\.(astro|md|mdx|ts|tsx|js|mjs|json)$/;

function walk(dir, files) {
  let entries;
  try { entries = readdirSync(dir); } catch { return; }
  for (const entry of entries) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) { if (!skip.test(path)) walk(path, files); }
    else if (exts.test(path)) files.push(path);
  }
}

const files = [];
for (const root of roots) walk(join(ROOT, root), files);
const readme = join(ROOT, "README.md");
if (statSync(readme).isFile()) files.push(readme);

let failures = 0;
for (const file of files) {
  if (skip.test(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const { pattern, label } of banned) {
    if (pattern.test(text)) {
      console.error(`check-copy: ${label} in ${relative(ROOT, file)}`);
      failures += 1;
    }
  }
}
if (failures) {
  console.error(`check-copy: ${failures} failure(s) across ${files.length} files`);
  process.exit(1);
}
console.log(`check-copy: passed - ${files.length} files`);
