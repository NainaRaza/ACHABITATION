// @ts-check
/** @typedef {import("../types.js").Person} Person */
/** @typedef {import("../types.js").Expense} Expense */
/** @typedef {import("../types.js").AppState} AppState */
import { badge, button, element, emptyTableRow, option, paragraph, replaceChildren, text } from "../dom.js";
import { buildAllocationPreview, concernedPersonsForExpense, splitExpenseAmounts, stayNightCount } from "./allocation.js";

function chip(person, suffix = "") {
    const label = person?.name || "—";
    return element("span", { className: "person-chip", text: suffix ? `${label} · ${suffix}` : label });
}

function participantChips(persons, showNights = false) {
    if (!persons.length) return badge("Aucune", "badge warning");
    const wrapper = element("span", { className: "participant-list" });
    persons.forEach(person => {
        const nights = showNights ? stayNightCount(person) : 0;
        wrapper.appendChild(chip(person, showNights ? `${nights} nuitée${nights > 1 ? "s" : ""}` : ""));
    });
    return wrapper;
}

function excludedLine(persons) {
    if (!persons.length) return null;
    return element("span", { className: "small", text: `Exclu·es : ${persons.map(person => person.name).join(", ")}` });
}

export function renderPayerOptions(select, persons) {
    replaceChildren(select, persons.filter(person => person.active).map(person => option(person.id, person.name)));
}

export function renderCustomAmountRows(container, names, currentValues, constraintKey) {
    if (!names.length) {
        replaceChildren(container, paragraph("Aucune contrainte personnalisée."));
        return;
    }

    const rows = names.map(name => {
        const matchingKey = Object.keys(currentValues || {}).find(key => constraintKey(key) === constraintKey(name));
        const value = matchingKey ? currentValues[matchingKey] : 0;
        return element("label", {}, [
            text(name),
            element("input", {
                className: "expense-custom-amount",
                type: "number",
                value: value || 0,
                attrs: { min: "0", step: "0.01" },
                dataset: { constraintName: name }
            })
        ]);
    });
    replaceChildren(container, rows);
}

export function renderManualParticipants(container, activePersons, selectedIds) {
    if (!activePersons.length) {
        replaceChildren(container, paragraph("Aucune personne active."));
        return;
    }

    const rows = activePersons.map(person => element("label", { className: "checkbox" }, [
        element("input", {
            type: "checkbox",
            value: person.id,
            checked: selectedIds.has(person.id)
        }),
        text(` ${person.name}`)
    ]));
    replaceChildren(container, rows);
}

export function renderAllocationPreview(container, expense, persons, helpers) {
    if (!helpers.selectedTrip) {
        replaceChildren(container, paragraph("Sélectionne un voyage."));
        return;
    }

    const eligible = persons.filter(helpers.canParticipateInAllocation);
    if (!eligible.length) {
        replaceChildren(container, paragraph("Aucune personne éligible."));
        return;
    }

    const preview = buildAllocationPreview(expense, persons, { hasCustomConstraint: helpers.hasCustomConstraint });
    const children = [
        element("div", { className: "field-header" }, [element("span", { className: "field-label", text: "Prévisualisation de la répartition" })]),
        paragraph(preview.helpText)
    ];
    preview.warnings.forEach(message => children.push(paragraph(message, "small warning-text")));

    if (preview.rows.length) {
        children.push(element("ul", { className: "allocation-preview-list" }, preview.rows.map(row => {
            const rowChildren = [
                element("strong", { text: `${row.label} ${helpers.money(row.amount, expense.currency)}` }),
                element("br"),
                participantChips(row.included, expense.type === "STAY")
            ];
            if (row.excluded.length) {
                rowChildren.push(element("br"), excludedLine(row.excluded));
            }
            return element("li", {}, rowChildren);
        })));
    } else {
        children.push(paragraph("Aucun montant à répartir."));
    }
    replaceChildren(container, children);
}

export function expenseDetails(expense, money) {
    const { meat, alcohol, customEntries } = splitExpenseAmounts(expense);
    return [
        `Viande ${money(meat, expense.currency)}`,
        `Alcool ${money(alcohol, expense.currency)}`,
        ...customEntries.map(([name, amount]) => `${name} ${money(amount, expense.currency)}`)
    ].join(" · ");
}

export function expenseTypeLabel(type) {
    if (type === "GLOBAL") return "Globale";
    if (type === "STAY") return "Séjour";
    return "Datée";
}

export function renderConcernedPersons(expense, persons, helpers) {
    const concerned = concernedPersonsForExpense(expense, persons, { hasCustomConstraint: helpers.hasCustomConstraint });
    if (!concerned.length) {
        return element("span", {}, [
            badge("Aucune", "badge warning"),
            element("br"),
            element("span", { className: "small", text: "Dépense invalide ou données incomplètes" })
        ]);
    }

    const label = expense.type === "STAY"
        ? expense.advancedMode
            ? "Séjour · sélection manuelle · RAV × nuitées · contraintes appliquées"
            : "Séjour · RAV × nuitées · contraintes appliquées"
        : expense.advancedMode
            ? "Sélection manuelle · contraintes appliquées"
            : expense.type === "GLOBAL"
                ? "Globale · contraintes appliquées"
                : "Datée · présence / végé / alcool / contraintes";
    const names = concerned.map(person => person.name).join(", ");
    const wrapper = element("span", {});
    wrapper.appendChild(element("div", { className: "participant-list", title: names }, concerned.map(person => chip(person))));
    wrapper.appendChild(element("span", { className: "small", text: `${concerned.length} personne${concerned.length > 1 ? "s" : ""} · ${label}` }));
    return wrapper;
}

export function renderExpensesTable(tbody, state, helpers) {
    if (!state.selectedTrip) {
        replaceChildren(tbody, emptyTableRow(7, "Sélectionne un voyage."));
        return;
    }
    if (!state.expenses.length) {
        replaceChildren(tbody, emptyTableRow(7, "Aucune dépense."));
        return;
    }

    const rows = state.expenses.map(expense => {
        const actions = element("div", { className: "row-actions" }, [
            button("Modifier", { className: "secondary small-button", on: { click: () => helpers.onEdit(expense.id) } }),
            button("Supprimer", { className: "danger small-button", on: { click: () => helpers.onDelete(expense.id) } })
        ]);
        return element("tr", {}, [
            element("td", {}, [
                element("strong", { text: expense.title }),
                element("br"),
                element("span", { className: "small", text: expenseDetails(expense, helpers.money) })
            ]),
            element("td", { text: helpers.dateFr(expense.date) }),
            element("td", { text: expense.payerName || "—" }),
            element("td", {}, [
                text(helpers.money(expense.totalAmount, expense.currency)),
                element("br"),
                element("span", { className: "small", text: `Taux ${expense.exchangeRateToTripCurrency || 1}` })
            ]),
            element("td", {}, [
                badge(expenseTypeLabel(expense.type)),
                expense.advancedMode ? badge("Manuel") : null
            ]),
            element("td", {}, [renderConcernedPersons(expense, state.persons, { hasCustomConstraint: helpers.hasCustomConstraint })]),
            element("td", {}, [actions])
        ]);
    });
    replaceChildren(tbody, rows);
}
