import {
    baseParticipantsForExpense,
    buildAllocationPreview,
    canParticipateInAllocation,
    concernedPersonsForExpense,
    isPersonPresentOn,
    uniquePersons
} from "./expenses/allocation.js";
import {
    collectCustomAmounts,
    collectManualParticipantIds,
    defaultExpenseDate,
    readExpenseForm,
    validateExpensePayload
} from "./expenses/form.js";
import {
    expenseDetails,
    expenseTypeLabel,
    renderAllocationPreview,
    renderCustomAmountRows,
    renderExpensesTable,
    renderManualParticipants,
    renderPayerOptions
} from "./expenses/render.js";

export function install(ctx) {
    const { state, api, $, showMessage, money, dateFr, selectedCurrency, constraintKey } = ctx;

    function activePersons() {
        return state.persons.filter(person => person.active);
    }

    function selectedManualParticipantIds() {
        return new Set(collectManualParticipantIds(document));
    }

    ctx.openExpenseForm = function () {
        if (!ctx.ensureTripSelected()) return;
        ctx.resetExpenseForm();
        ctx.activateTab("expenses");
        ctx.showPanel("expenseFormPanel");
        setTimeout(() => $("expenseTitle")?.focus(), 0);
    };

    ctx.loadExpenses = async function (render = true) {
        if (!state.selectedTrip?.id) return;
        state.expenses = await api(`/trips/${state.selectedTrip.id}/expenses`);
        if (render) ctx.renderExpenses();
    };

    ctx.resetExpenseForm = function () {
        $("expenseForm")?.reset();
        $("expenseId").value = "";
        $("expenseFormTitle").textContent = "Ajouter une dépense";
        $("expenseDate").value = defaultExpenseDate(state.selectedTrip, ctx.todayIso);
        $("expenseType").value = "NORMAL";
        $("expenseCurrency").value = selectedCurrency();
        $("expenseExchangeRate").value = "1";
        $("expenseAdvancedMode").checked = false;
        ctx.renderExpensePersonOptions();
        ctx.renderExpenseCustomAmountRows({});
        ctx.updateExpenseFieldState();
        ctx.renderExpenseAllocationPreview();
    };

    ctx.renderExpensePersonOptions = function () {
        renderPayerOptions($("expensePayer"), state.persons);
        ctx.renderManualParticipants();
        ctx.renderExpenseCustomAmountRows();
        ctx.renderExpenseAllocationPreview();
    };

    ctx.collectExpenseCustomAmounts = function () {
        return collectCustomAmounts(document);
    };

    ctx.renderExpenseCustomAmountRows = function (values = null) {
        const container = $("expenseCustomAmountRows");
        if (!container) return;
        const currentValues = values ?? ctx.collectExpenseCustomAmounts();
        renderCustomAmountRows(container, ctx.selectedTripConstraintNames(), currentValues, constraintKey);
    };

    ctx.renderManualParticipants = function () {
        const block = $("manualParticipantsBlock");
        const container = $("manualParticipants");
        if (!block || !container) return;
        const checked = Boolean($("expenseAdvancedMode")?.checked);
        block.classList.toggle("hidden", !checked);
        renderManualParticipants(container, activePersons(), selectedManualParticipantIds());
    };

    ctx.updateExpenseFieldState = function () {
        ctx.renderManualParticipants();
        ctx.renderExpenseAllocationPreview();
    };

    ctx.expenseDraftForPreview = function () {
        const draft = readExpenseForm($, selectedCurrency, ctx.asNumber, document);
        return {
            ...draft,
            title: draft.title || "Dépense en cours",
            date: draft.date || ctx.todayIso(),
            totalAmount: draft.totalAmount || 0
        };
    };

    ctx.renderExpenseAllocationPreview = function () {
        const container = $("expenseAllocationPreview");
        if (!container) return;
        renderAllocationPreview(container, ctx.expenseDraftForPreview(), state.persons, {
            selectedTrip: state.selectedTrip,
            canParticipateInAllocation: ctx.canParticipateInAllocation,
            hasCustomConstraint: ctx.personHasCustomConstraint,
            money
        });
    };

    ctx.expensePayload = function () {
        return readExpenseForm($, selectedCurrency, ctx.asNumber, document);
    };

    ctx.saveExpense = async function (event) {
        event.preventDefault();
        if (!ctx.ensureTripSelected()) return;
        if (!activePersons().length) {
            showMessage("Ajoute au moins une personne active avant une dépense.", "error");
            return;
        }
        try {
            const payload = ctx.expensePayload();
            validateExpensePayload(payload);
            ctx.validateDateInsideSelectedTrip(payload.date, "La date de dépense");
            const id = $("expenseId").value;
            const path = id
                ? `/trips/${state.selectedTrip.id}/expenses/${id}`
                : `/trips/${state.selectedTrip.id}/expenses`;
            await api(path, {
                method: id ? "PUT" : "POST",
                body: JSON.stringify(payload)
            });
            showMessage(id ? "Dépense modifiée." : "Dépense ajoutée.");
            ctx.resetExpenseForm();
            ctx.hidePanel("expenseFormPanel");
            await ctx.loadTripData();
        } catch (error) {
            showMessage(`Enregistrement refusé : ${error.message}`, "error");
        }
    };

    ctx.editExpense = function (id) {
        const expense = state.expenses.find(candidate => candidate.id === id);
        if (!expense) return;
        $("expenseId").value = expense.id;
        $("expenseFormTitle").textContent = `Modifier ${expense.title}`;
        $("expenseTitle").value = expense.title;
        $("expenseDate").value = expense.date;
        $("expensePayer").value = expense.payerPersonId;
        ctx.setNumber("expenseTotal", expense.totalAmount);
        ctx.setNumber("expenseMeat", expense.meatAmount || 0);
        ctx.setNumber("expenseAlcohol", expense.alcoholAmount || 0);
        ctx.renderExpenseCustomAmountRows(expense.customConstraintAmounts || {});
        $("expenseType").value = expense.type || "NORMAL";
        $("expenseAdvancedMode").checked = Boolean(expense.advancedMode);
        $("expenseCurrency").value = expense.currency || selectedCurrency();
        ctx.setNumber("expenseExchangeRate", expense.exchangeRateToTripCurrency || 1);
        ctx.renderManualParticipants();
        const manualIds = new Set(expense.manualParticipantIds || []);
        document.querySelectorAll("#manualParticipants input").forEach(input => {
            input.checked = manualIds.has(input.value);
        });
        ctx.updateExpenseFieldState();
        ctx.activateTab("expenses");
        ctx.showPanel("expenseFormPanel");
        $("expenseFormPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    ctx.deleteExpense = async function (id) {
        if (!confirm("Supprimer cette dépense ?")) return;
        try {
            await api(`/trips/${state.selectedTrip.id}/expenses/${id}`, { method: "DELETE" });
            await ctx.loadTripData();
            showMessage("Dépense supprimée.");
        } catch (error) {
            showMessage(`Suppression refusée : ${error.message}`, "error");
        }
    };

    ctx.canParticipateInAllocation = canParticipateInAllocation;
    ctx.isPersonPresentOn = isPersonPresentOn;
    ctx.uniquePersons = uniquePersons;
    ctx.baseParticipantsForExpense = expense => baseParticipantsForExpense(expense, state.persons);
    ctx.allocationPreviewForExpense = expense => buildAllocationPreview(expense, state.persons, { hasCustomConstraint: ctx.personHasCustomConstraint });
    ctx.concernedPersonsForExpense = expense => concernedPersonsForExpense(expense, state.persons, { hasCustomConstraint: ctx.personHasCustomConstraint });
    ctx.expenseTypeLabel = expenseTypeLabel;
    ctx.renderExpenseDetails = expense => expenseDetails(expense, money);

    ctx.renderExpenses = function () {
        renderExpensesTable($("expensesTable"), state, {
            money,
            dateFr,
            hasCustomConstraint: ctx.personHasCustomConstraint,
            onEdit: ctx.editExpense,
            onDelete: ctx.deleteExpense
        });
    };
}
