// Module fonctionnel extrait de app.js.
// Les fonctions sont installées dans un contexte partagé pour éviter les dépendances circulaires entre modules.

export function install(ctx) {
    const { state, writeJson, asArray, api, fetchBlob, $, showMessage, showApiError, money, dateFr, selectedCurrency, canonicalConstraintName, constraintKey } = ctx;

const auditActionLabel = action => ({
    TRIP_CREATED: "Voyage créé",
    TRIP_UPDATED: "Voyage modifié",
    TRIP_MEMBER_JOINED: "Membre ajouté",
    PERSON_CREATED: "Personne ajoutée",
    PERSON_UPDATED: "Personne modifiée",
    PERSON_DISABLED: "Personne désactivée",
    PERSON_LINKED_TO_USER: "Compte rattaché",
    EXPENSE_CREATED: "Dépense ajoutée",
    EXPENSE_UPDATED: "Dépense modifiée",
    EXPENSE_DELETED: "Dépense supprimée",
    INVITATION_CREATED: "Invitation créée",
    INVITATION_REVOKED: "Invitation révoquée",
    EXPORT_GENERATED: "Export généré"
}[action] || "Modification");

ctx.loadAuditLogs = async function (render = true) {
    if (!state.selectedTrip?.id) return;
    try {
        state.auditLogs = await api(`/trips/${state.selectedTrip.id}/audit-logs`);
        if (render) ctx.renderAuditLogs();
    } catch (error) {
        showMessage(`Historique indisponible : ${error.message}`, "error");
    }
};

ctx.renderAuditLogs = function () {
    const list = $("auditList");
    if (!state.selectedTrip) {
        list.innerHTML = `<div class="audit-item">Sélectionne un voyage.</div>`;
        return;
    }
    if (!state.auditLogs.length) {
        list.innerHTML = `<div class="audit-item">Aucune modification historisée.</div>`;
        return;
    }
    list.innerHTML = state.auditLogs.map(log => `
        <div class="audit-item">
            <strong>${ctx.escapeHtml(log.description || auditActionLabel(log.action))}</strong>
            <p class="small">${ctx.escapeHtml(auditActionLabel(log.action))} · ${new Date(log.createdAt).toLocaleString("fr-FR")}</p>
        </div>
    `).join("");
};
}
