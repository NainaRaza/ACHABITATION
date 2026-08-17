import assert from "node:assert/strict";

const allocation = await import("../src/expenses/allocation.js");
const form = await import("../src/expenses/form.js");

const persons = [
  { id: "alice", name: "Alice", active: true, weightMode: "AVERAGE", livingRest: 0, vegetarian: false, noAlcohol: false, customConstraints: [], presencePeriods: [{ startDate: "2026-08-01", endDate: "2026-08-15" }] },
  { id: "bob", name: "Bob", active: true, weightMode: "AVERAGE", livingRest: 0, vegetarian: true, noAlcohol: true, customConstraints: ["Sans porc"], presencePeriods: [{ startDate: "2026-08-01", endDate: "2026-08-05" }] },
  { id: "claire", name: "Claire", active: true, weightMode: "LIVING_REST", livingRest: 0, vegetarian: false, noAlcohol: false, customConstraints: [], presencePeriods: [{ startDate: "2026-08-10", endDate: "2026-08-15" }] },
  { id: "dan", name: "Dan", active: false, weightMode: "AVERAGE", livingRest: 0, vegetarian: false, noAlcohol: false, customConstraints: [], presencePeriods: [{ startDate: "2026-08-01", endDate: "2026-08-15" }] }
];

const hasCustomConstraint = (person, name) => (person.customConstraints || []).includes(name);

const normalExpense = {
  date: "2026-08-03",
  totalAmount: 100,
  meatAmount: 20,
  alcoholAmount: 10,
  customConstraintAmounts: { "Sans porc": 15 },
  type: "NORMAL",
  advancedMode: false,
  manualParticipantIds: []
};

const preview = allocation.buildAllocationPreview(normalExpense, persons, { hasCustomConstraint });
assert.equal(preview.rows.length, 4);
assert.deepEqual(preview.rows.find(row => row.kind === "general").included.map(p => p.id), ["alice", "bob"]);
assert.deepEqual(preview.rows.find(row => row.kind === "meat").included.map(p => p.id), ["alice"]);
assert.deepEqual(preview.rows.find(row => row.kind === "alcohol").included.map(p => p.id), ["alice"]);
assert.deepEqual(preview.rows.find(row => row.kind === "custom").included.map(p => p.id), ["alice"]);

const globalExpense = { ...normalExpense, type: "GLOBAL", date: "2026-08-20" };
assert.deepEqual(allocation.baseParticipantsForExpense(globalExpense, persons).map(p => p.id), ["alice", "bob"]);

assert.equal(allocation.stayNightCount(persons[0]), 14);
assert.equal(allocation.stayNightCount(persons[1]), 4);
const stayExpense = { ...normalExpense, type: "STAY", date: "2026-08-20" };
const stayPreview = allocation.buildAllocationPreview(stayExpense, persons, { hasCustomConstraint });
assert.deepEqual(stayPreview.baseParticipants.map(p => p.id), ["alice", "bob"]);
assert.match(stayPreview.helpText, /RAV × nuitées/);

const sameDayPerson = { id: "eve", name: "Eve", active: true, weightMode: "AVERAGE", livingRest: 0, presencePeriods: [{ startDate: "2026-08-03", endDate: "2026-08-03" }] };
assert.equal(allocation.stayNightCount(sameDayPerson), 0);
assert.deepEqual(allocation.baseParticipantsForExpense(stayExpense, [...persons, sameDayPerson]).map(p => p.id), ["alice", "bob"]);
const advancedStayPreview = allocation.buildAllocationPreview(
  { ...stayExpense, advancedMode: true, manualParticipantIds: ["alice", "eve"] },
  [...persons, sameDayPerson],
  { hasCustomConstraint }
);
assert.deepEqual(advancedStayPreview.baseParticipants.map(p => p.id), ["alice"]);
assert.deepEqual(advancedStayPreview.rows.find(row => row.kind === "general").included.map(p => p.id), ["alice"]);
assert.match(advancedStayPreview.warnings.join(" "), /sans nuitée/);
assert.match(advancedStayPreview.helpText, /exclusions/i);

const advancedExpense = { ...normalExpense, advancedMode: true, manualParticipantIds: ["bob"] };
const advancedPreview = allocation.buildAllocationPreview(advancedExpense, persons, { hasCustomConstraint });
assert.equal(advancedPreview.rows.length, 4);
assert.deepEqual(advancedPreview.rows.find(row => row.kind === "general").included.map(p => p.id), ["bob"]);
assert.deepEqual(advancedPreview.rows.find(row => row.kind === "meat").included.map(p => p.id), []);
assert.deepEqual(advancedPreview.rows.find(row => row.kind === "meat").excluded.map(p => p.id), ["bob"]);
assert.deepEqual(advancedPreview.rows.find(row => row.kind === "alcohol").included.map(p => p.id), []);
assert.deepEqual(advancedPreview.rows.find(row => row.kind === "custom").included.map(p => p.id), []);
assert.match(advancedPreview.helpText, /restent appliquées/i);
assert.deepEqual(allocation.concernedPersonsForExpense(advancedExpense, persons, { hasCustomConstraint }).map(p => p.id), ["bob"]);

assert.equal(form.defaultExpenseDate({ startDate: "2026-08-10", endDate: "2026-08-20" }, () => "2026-08-01"), "2026-08-10");
assert.equal(form.defaultExpenseDate({ startDate: "2026-08-10", endDate: "2026-08-20" }, () => "2026-08-25"), "2026-08-20");
assert.equal(form.defaultExpenseDate({ startDate: "2026-08-10", endDate: "2026-08-20" }, () => "2026-08-12"), "2026-08-12");

assert.throws(() => form.validateExpensePayload({ title: "", date: "2026-08-01", payerPersonId: "p", totalAmount: 10, exchangeRateToTripCurrency: 1 }), /titre/i);
assert.throws(() => form.validateExpensePayload({ title: "A", date: "2026-08-01", payerPersonId: "p", totalAmount: 10, exchangeRateToTripCurrency: 1, advancedMode: true, manualParticipantIds: [] }), /répartition manuelle/i);

console.log("Frontend expense domain tests OK");
