// @ts-check
/** @typedef {import("../types.js").Trip} Trip */
/** @typedef {import("../types.js").Expense} Expense */
/** @param {Trip | null} selectedTrip @param {() => string} todayIso */
export function defaultExpenseDate(selectedTrip, todayIso) {
    const today = todayIso();
    if (selectedTrip?.startDate && today < selectedTrip.startDate) return selectedTrip.startDate;
    if (selectedTrip?.endDate && today > selectedTrip.endDate) return selectedTrip.endDate;
    return today;
}

/**
 * @param {ParentNode} [root]
 * @returns {Record<string, number>}
 */
export function collectCustomAmounts(root = document) {
    /** @type {Record<string, number>} */
    const result = {};
    root.querySelectorAll(".expense-custom-amount").forEach(element => {
        const input = /** @type {HTMLInputElement} */ (element);
        const name = input.dataset.constraintName;
        const amount = Number(input.value || 0);
        if (name && Number.isFinite(amount) && amount > 0) result[name] = amount;
    });
    return result;
}

/**
 * @param {ParentNode} [root]
 * @returns {string[]}
 */
export function collectManualParticipantIds(root = document) {
    return Array.from(root.querySelectorAll("#manualParticipants input:checked"))
        .map(element => /** @type {HTMLInputElement} */ (element).value);
}

/**
 * @param {(id: string) => HTMLInputElement | HTMLSelectElement | null} $
 * @param {() => string} selectedCurrency
 * @param {(id: string) => number} asNumber
 * @param {ParentNode} [root]
 * @returns {Expense}
 */
export function readExpenseForm($, selectedCurrency, asNumber, root = document) {
    return {
        title: $("expenseTitle")?.value?.trim() || "",
        date: $("expenseDate")?.value || "",
        payerPersonId: $("expensePayer")?.value || "",
        totalAmount: asNumber("expenseTotal"),
        meatAmount: asNumber("expenseMeat") || 0,
        alcoholAmount: asNumber("expenseAlcohol") || 0,
        customConstraintAmounts: collectCustomAmounts(root),
        type: /** @type {import("../types.js").ExpenseType} */ ($("expenseType")?.value || "NORMAL"),
        advancedMode: Boolean((/** @type {HTMLInputElement | null} */ ($("expenseAdvancedMode")))?.checked),
        manualParticipantIds: collectManualParticipantIds(root),
        currency: $("expenseCurrency")?.value?.trim()?.toUpperCase() || selectedCurrency(),
        exchangeRateToTripCurrency: asNumber("expenseExchangeRate") || 1
    };
}

/** @param {Expense} payload */
export function validateExpensePayload(payload) {
    if (!payload.title) throw new Error("Le titre de la dépense est obligatoire.");
    if (!payload.date) throw new Error("La date de dépense est obligatoire.");
    if (!payload.payerPersonId) throw new Error("Choisis la personne qui a payé.");
    if (!(Number(payload.totalAmount) > 0)) throw new Error("Le total de la dépense doit être positif.");
    if (!(Number(payload.exchangeRateToTripCurrency) > 0)) throw new Error("Le taux de change doit être strictement positif.");
    if (payload.advancedMode && !payload.manualParticipantIds?.length) {
        throw new Error("En répartition manuelle, coche au moins une personne participante.");
    }
}
