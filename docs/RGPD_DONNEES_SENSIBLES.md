# Données sensibles, RAV et confidentialité

ACHABITATION manipule des données personnelles et financières : revenus, charges, reste à vivre, dates de présence, dépenses, contraintes alimentaires, exclusions d’alcool et contraintes personnalisées.

## Principes

- Le RAV est traité comme une donnée sensible dans le contexte d’usage.
- L’utilisateur doit comprendre si son RAV exact est visible, masqué ou seulement utilisé dans les calculs.
- Une personne extérieure au voyage ne doit pas accéder aux participants, dépenses, exports, audit logs ou invitations.
- Les exports CSV sont sensibles, car ils regroupent dépenses, personnes, soldes et inférences financières.

## Fonctions disponibles

```text
GET    /api/v1/auth/export
DELETE /api/v1/auth/account
PUT    /api/v1/auth/password
```

L’export compte inclut le profil, les voyages liés, les personnes liées, les invitations créées, les audit logs de l’utilisateur et les dépenses payées par une personne liée au compte.

La suppression de compte anonymise l’identité, détache les personnes liées, neutralise les données financières associées et révoque les sessions. Les dépenses et voyages partagés restent conservés pour préserver la cohérence collective.

## Confidentialité du RAV

Le résumé complet est réservé aux rôles `OWNER` et `ADMIN`. Un participant non administrateur reçoit uniquement sa propre balance et les règlements qui le concernent.

Quand `livingRestPublic=false`, le montant exact n’est pas exposé aux autres membres. Le calcul peut toutefois produire des soldes permettant une inférence indirecte.

## Exigences avant production publique

- Valider juridiquement la stratégie suppression physique vs anonymisation.
- Définir la politique de conservation des données et logs.
- Expliquer clairement l’usage du RAV dans l’interface.
- Documenter les destinataires des données et les mesures de sécurité.
- Tester l’export et la suppression sur un environnement représentatif.
