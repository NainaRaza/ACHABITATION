package fr.achabitation.domain.model;

public enum ExpenseType {
    NORMAL("Datée"),
    GLOBAL("Globale"),
    STAY("Séjour");

    private final String label;

    ExpenseType(String label) {
        this.label = label;
    }

    public String label() {
        return label;
    }
}
