// @ts-check
/** @typedef {import("../types.js").Person} Person */
/** @typedef {import("../types.js").Expense} Expense */
/** @typedef {import("../types.js").AllocationPreview} AllocationPreview */
/** @param {unknown} value */
export function toMoneyNumber(value) {
    const number = Number(value ?? 0);
    return Number.isFinite(number) ? number : 0;
}

/** @param {Person} person */
export function canParticipateInAllocation(person) {
    if (!person?.active) return false;
    if (person.livingRestHidden) return true;
    if (person.weightMode === "AVERAGE") return true;
    return toMoneyNumber(person.livingRest) > 0;
}

/** @param {Person} person @param {string} date */
export function isPersonPresentOn(person, date) {
    if (!person || !date) return false;
    return (person.presencePeriods || []).some(period =>
        period.startDate && period.endDate
        && period.startDate <= date
        && period.endDate >= date
    );
}

/**
 * Calcule le nombre de nuitées d'une personne à partir de ses périodes de présence.
 * Une période du 1er au 2 août compte pour une nuitée.
 * @param {Person} person
 */
export function stayNightCount(person) {
    return (person?.presencePeriods || []).reduce((total, period) => {
        if (!period?.startDate || !period?.endDate) return total;
        const start = Date.parse(`${period.startDate}T00:00:00Z`);
        const end = Date.parse(`${period.endDate}T00:00:00Z`);
        if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return total;
        return total + Math.floor((end - start) / 86_400_000);
    }, 0);
}

/** @param {Person[]} persons @returns {Person[]} */
export function uniquePersons(persons) {
    const seen = new Set();
    return (persons || []).filter(person => {
        if (!person?.id || seen.has(person.id)) return false;
        seen.add(person.id);
        return true;
    });
}

/**
 * @param {Record<string, unknown>} [customConstraintAmounts]
 * @returns {[string, number][]}
 */
export function customAmountEntries(customConstraintAmounts = {}) {
    return Object.entries(customConstraintAmounts || {})
        .map(([constraintName, amount]) => /** @type {[string, number]} */ ([constraintName, toMoneyNumber(amount)]))
        .filter(([constraintName, amount]) => String(constraintName || "").trim() && amount > 0);
}

/**
 * @param {Partial<Expense>} [expense]
 */
export function splitExpenseAmounts(expense = {}) {
    const total = toMoneyNumber(expense.totalAmount);
    const meat = toMoneyNumber(expense.meatAmount);
    const alcohol = toMoneyNumber(expense.alcoholAmount);
    const customEntries = customAmountEntries(expense.customConstraintAmounts);
    const customTotal = customEntries.reduce((sum, [, amount]) => sum + amount, 0);
    const specialisedTotal = meat + alcohol + customTotal;
    const general = Math.max(0, total - specialisedTotal);
    return { total, meat, alcohol, customEntries, customTotal, specialisedTotal, general };
}

/** @param {Person[]} [persons] */
export function eligiblePersons(persons = []) {
    return persons.filter(canParticipateInAllocation);
}

/**
 * @param {Partial<Expense>} expense
 * @param {Person[]} [persons]
 * @returns {Person[]}
 */
export function baseParticipantsForExpense(expense, persons = []) {
    const eligible = eligiblePersons(persons);
    if (expense?.advancedMode) {
        const selectedIds = new Set(expense.manualParticipantIds || []);
        return eligible
            .filter(person => selectedIds.has(person.id))
            .filter(person => expense?.type !== "STAY" || stayNightCount(person) > 0);
    }
    if (expense?.type === "GLOBAL") return eligible;
    if (expense?.type === "STAY") return eligible.filter(person => stayNightCount(person) > 0);
    return eligible.filter(person => isPersonPresentOn(person, expense?.date));
}

/** @param {Person} person @param {string} constraintName @param {undefined | ((person: Person, constraintName: string) => boolean)} hasCustomConstraint */
export function isExcludedByCustomConstraint(person, constraintName, hasCustomConstraint) {
    return typeof hasCustomConstraint === "function" && hasCustomConstraint(person, constraintName);
}

/**
 * @param {Partial<Expense>} expense
 * @param {Person[]} [persons]
 * @param {{hasCustomConstraint?: (person: Person, constraintName: string) => boolean}} [helpers]
 */
export function buildAllocationPreview(expense, persons = [], helpers = {}) {
    const baseParticipants = baseParticipantsForExpense(expense, persons);
    const { total, meat, alcohol, customEntries, specialisedTotal, general } = splitExpenseAmounts(expense);
    const rows = [];

    let selectedWithoutNights = [];
    if (expense?.advancedMode) {
        const selectedIds = new Set(expense.manualParticipantIds || []);
        if (expense?.type === "STAY") {
            selectedWithoutNights = eligiblePersons(persons)
                .filter(person => selectedIds.has(person.id))
                .filter(person => stayNightCount(person) <= 0);
        }
        if (total > 0) {
            rows.push({
                kind: "manual",
                label: "Répartition manuelle",
                amount: total,
                included: baseParticipants,
                excluded: selectedWithoutNights
            });
        }
    } else {
        if (general > 0) rows.push({ kind: "general", label: "Part commune", amount: general, included: baseParticipants, excluded: [] });
        if (meat > 0) {
            rows.push({
                kind: "meat",
                label: "Part viande",
                amount: meat,
                included: baseParticipants.filter(person => !person.vegetarian),
                excluded: baseParticipants.filter(person => person.vegetarian)
            });
        }
        if (alcohol > 0) {
            rows.push({
                kind: "alcohol",
                label: "Part alcool",
                amount: alcohol,
                included: baseParticipants.filter(person => !person.noAlcohol),
                excluded: baseParticipants.filter(person => person.noAlcohol)
            });
        }
        customEntries.forEach(([constraintName, amount]) => {
            rows.push({
                kind: "custom",
                label: constraintName,
                amount,
                included: baseParticipants.filter(person => !isExcludedByCustomConstraint(person, constraintName, helpers.hasCustomConstraint)),
                excluded: baseParticipants.filter(person => isExcludedByCustomConstraint(person, constraintName, helpers.hasCustomConstraint))
            });
        });
    }

    const warnings = [];
    if (expense?.advancedMode && !baseParticipants.length) {
        warnings.push(expense?.type === "STAY"
            ? "Mode avancé actif : aucune personne cochée avec au moins une nuitée."
            : "Mode avancé actif : aucune personne cochée.");
    }
    if (selectedWithoutNights.length) {
        warnings.push(`${selectedWithoutNights.length} personne${selectedWithoutNights.length > 1 ? "s" : ""} sélectionnée${selectedWithoutNights.length > 1 ? "s" : ""} sans nuitée ne participe${selectedWithoutNights.length > 1 ? "nt" : ""} pas à la dépense de séjour.`);
    }
    if (!expense?.advancedMode && expense?.type === "NORMAL" && !baseParticipants.length) warnings.push("Aucune personne présente à cette date avec un RAV exploitable.");
    if (!expense?.advancedMode && expense?.type === "STAY" && !baseParticipants.length) warnings.push("Aucune personne avec au moins une nuitée et un RAV exploitable.");
    if (!expense?.advancedMode && specialisedTotal > total) warnings.push("Les montants viande, alcool et contraintes dépassent le total saisi.");

    const helpText = expense?.type === "STAY"
        ? expense?.advancedMode
            ? "Dépense de séjour en mode avancé : le total est réparti entre les personnes cochées selon RAV × nuitées, sans appliquer automatiquement les exclusions."
            : "Dépense de séjour : les personnes ayant au moins une nuitée sont pondérées selon RAV × nuitées, puis les exclusions sont appliquées."
        : expense?.advancedMode
            ? "Mode avancé : le total est réparti entre les personnes cochées, sans appliquer automatiquement les exclusions viande, alcool ou contraintes."
            : expense?.type === "GLOBAL"
                ? "Dépense globale : toutes les personnes éligibles sont prises en compte, puis les exclusions sont appliquées."
                : "Datée : seules les personnes présentes à la date choisie sont prises en compte, puis les exclusions sont appliquées.";

    return { baseParticipants, rows, warnings, helpText };
}

/**
 * @param {Partial<Expense>} expense
 * @param {Person[]} [persons]
 * @param {{hasCustomConstraint?: (person: Person, constraintName: string) => boolean}} [helpers]
 * @returns {Person[]}
 */
export function concernedPersonsForExpense(expense, persons = [], helpers = {}) {
    const baseParticipants = baseParticipantsForExpense(expense, persons);
    if (expense?.advancedMode) return baseParticipants;

    const { meat, alcohol, customEntries, general } = splitExpenseAmounts(expense);
    const concerned = [];
    if (general > 0) concerned.push(...baseParticipants);
    if (meat > 0) concerned.push(...baseParticipants.filter(person => !person.vegetarian));
    if (alcohol > 0) concerned.push(...baseParticipants.filter(person => !person.noAlcohol));
    customEntries.forEach(([constraintName]) => {
        concerned.push(...baseParticipants.filter(person => !isExcludedByCustomConstraint(person, constraintName, helpers.hasCustomConstraint)));
    });
    return uniquePersons(concerned);
}
