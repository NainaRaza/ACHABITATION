import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);

assert.equal(new Set(ids).size, ids.length, "Chaque id HTML doit être unique");
assert.doesNotMatch(html, /dashboardAddExpenseBtn|dashboardAddPersonBtn|dashboardSummaryBtn/);
assert.doesNotMatch(html, /topSelectedTripName|backendStatus/);
assert.doesNotMatch(html, /addCustomConstraintBtn|newCustomConstraintName/);
assert.match(html, /data-tab="summary"[^>]*>Soldes</);
assert.match(html, /<option value="STAY">Séjour — RAV × nuitées<\/option>/);

console.log("Frontend UI structure tests OK");
