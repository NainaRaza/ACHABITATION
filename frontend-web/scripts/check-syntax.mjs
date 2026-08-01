#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const roots = ["app.js", "playwright.config.mjs", "src", "tests"];
const files = [];

function walk(entry) {
  if (!fs.existsSync(entry)) return;
  const stat = fs.statSync(entry);
  if (stat.isDirectory()) {
    for (const child of fs.readdirSync(entry)) walk(path.join(entry, child));
    return;
  }
  if (/\.(js|mjs)$/.test(entry)) files.push(entry);
}

roots.forEach(walk);
let failed = false;
for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], { stdio: "inherit" });
  if (result.status !== 0) failed = true;
}
if (failed) process.exit(1);
console.log(`Syntax check OK (${files.length} fichiers)`);
