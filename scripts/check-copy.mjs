#!/usr/bin/env node
/**
 * Public-copy guard (vendored copy; the canonical file is
 * tooling/check-public-copy.mjs in the workspace).
 *
 * Fails the build when a public surface names a breach or intelligence source,
 * describes internal architecture or hosts, or carries agent instructions.
 * Legal processors are excluded: the law requires them to name processors.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const roots = ["src"];

const banned = [
  { pattern: /XposedOrNot/i, label: "breach source name" },
  { pattern: /Have I Been Pwned|HIBP/i, label: "breach source name" },
  { pattern: /ransomware\.live|CISA KEV|\bNVD\b/i, label: "intelligence source name" },
  { pattern: /VirusTotal|Shodan|DeHashed|SpiderFoot|Maigret|Holehe/i, label: "source name" },
  { pattern: /one engine owns|four interfaces|sources that answered/i, label: "internal architecture" },
  { pattern: /language model|chat model|inference service|deterministic/i, label: "internal architecture" },
  { pattern: /\bprovenance\b|feed states/i, label: "internal architecture" },
  { pattern: /eu-central-1|Traefik|\bRDS\b|\bPostgreSQL\b|\bPostgres\b/i, label: "internal host detail" },
  { pattern: /\biyrin-core\b|iyrin-ai|iyrin-mcp|iyrin-telegram|raven-core|systemd|docker-compose/i, label: "internal host detail" },
  { pattern: /Qwen|llama\.cpp|GPU host|inference host|bearer token/i, label: "model detail" },
  { pattern: /\bTODO\b|\bFIXME\b|deploy agent|release manifest|service account/, label: "agent instruction" },
  { pattern: /company secret|internal only|staff only|for internal use|do not publish this/i, label: "company-secrets statement" },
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
