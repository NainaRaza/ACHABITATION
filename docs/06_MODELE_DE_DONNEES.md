# Modèle de données

## 1. Schéma relationnel

```mermaid
erDiagram
    APP_USER ||--o{ TRIP_MEMBER : adhère
    TRIP ||--o{ TRIP_MEMBER : contient
    APP_USER ||--o{ USER_SESSION : ouvre
    APP_USER ||--o{ PERSON : peut_lier
    TRIP ||--o{ PERSON : contient
    PERSON ||--o{ PRESENCE_PERIOD : possède
    TRIP ||--o{ EXPENSE : contient
    PERSON ||--o{ EXPENSE : paie
    EXPENSE ||--o{ EXPENSE_MANUAL_PARTICIPANT : sélectionne
    PERSON ||--o{ EXPENSE_MANUAL_PARTICIPANT : participe
    TRIP ||--o{ TRIP_INVITATION : émet
    APP_USER ||--o{ TRIP_INVITATION : crée
    TRIP ||--o{ AUDIT_LOG : journalise
    APP_USER ||--o{ AUDIT_LOG : agit
    APP_USER ||--o{ PASSWORD_RESET_TOKEN : reçoit
    APP_USER ||--o{ EMAIL_VERIFICATION_TOKEN : reçoit
```

Les collections de contraintes personnalisées et montants associés sont matérialisées par des tables secondaires sans entité JPA propre.

## 2. Dictionnaire des tables

### `app_user`

Identité, mot de passe BCrypt, profil financier et préférences. Colonnes de vérification d'e-mail et d'anonymisation. Les anciennes colonnes `session_token_hash` et `session_token_issued_at` restent dans V1 mais le mécanisme courant utilise `user_session`.

### `trip`

Voyage, dates, devise de référence, statut actif et date de création.

### `trip_member`

Association unique utilisateur/voyage, rôle et date d'adhésion.

### `trip_invitation`

Code unique, auteur, rôle accordé, dates de création/expiration/révocation.

### `trip_custom_constraint`

Liste des contraintes déclarées par voyage.

### `user_known_custom_constraint`

Historique des contraintes connues par l'utilisateur pour faciliter la saisie.

### `user_custom_constraint`

Contraintes actuellement actives dans le profil utilisateur.

### `person`

Entité comptable du voyage : nom normalisé, compte lié facultatif, profil financier, confidentialité, contraintes intégrées et statut actif.

### `presence_period`

Périodes de présence d'une personne. Suppression en cascade lorsque la personne est supprimée physiquement.

### `person_custom_constraint`

Contraintes personnalisées d'une personne.

### `expense`

Titre, date, payeur, montants, type, mode avancé, devise et taux. Le type est une chaîne de 30 caractères et accepte actuellement `NORMAL`, `GLOBAL`, `STAY`.

### `expense_custom_constraint_amount`

Sous-montants d'une dépense associés à une contrainte personnalisée.

### `expense_manual_participant`

Personnes sélectionnées en mode avancé, unicité par couple dépense/personne.

### `audit_log`

Action, type et identifiant d'entité, description, auteur et date.

### `user_session`

Hash du token opaque, appareil, dates de création/activité/expiration/révocation, user-agent et indication IP.

### `password_reset_token`

Hash d'un token de réinitialisation, durée de vie et date d'utilisation.

### `email_verification_token`

Hash du token de validation d'e-mail, adresse visée, durée de vie et utilisation.

## 3. Contraintes importantes

- `app_user.email` unique.
- `trip_member(trip_id,user_id)` unique.
- `person(trip_id,normalized_name)` unique.
- `expense_manual_participant(expense_id,person_id)` unique.
- montants financiers non négatifs ; total de dépense strictement positif ;
- devises sur trois lettres majuscules ;
- dates de voyage et présence ordonnées ;
- taux de change strictement positif ;
- viande + alcool inférieur ou égal au total au niveau SQL ; la somme avec contraintes personnalisées est contrôlée dans le service.

## 4. Index

- membres par utilisateur ;
- personnes par voyage et utilisateur lié ;
- dépenses par voyage ;
- audit par voyage ;
- sessions par utilisateur, statut et hash ;
- tokens de reset/vérification par hash et utilisateur.

## 5. Migrations Flyway

| Migration | Contenu |
|---|---|
| `V1__initial_schema.sql` | utilisateurs, voyages, membres, personnes, présences, dépenses, invitations, audit |
| `V2__sessions_and_password_reset.sql` | multi-session et reset de mot de passe |
| `V3__email_verification_and_account_retention.sql` | vérification d'e-mail et anonymisation |
| `V4__production_validation_constraints.sql` | contraintes SQL de cohérence |

Le type `STAY` n'a pas nécessité de migration : `expense.type` est déjà un `VARCHAR(30)`. Toute nouvelle colonne ou table doit faire l'objet d'une nouvelle migration `V5__...sql` ; ne jamais modifier une migration déjà appliquée sur une base partagée.

## 6. Cycle de vie des données

- Les personnes sont désactivées fonctionnellement plutôt que supprimées lors d'un usage normal.
- Les dépenses supprimées sont supprimées physiquement avec leurs tables secondaires ; une trace d'audit est créée avant ou autour de l'opération selon le service.
- La suppression de compte anonymise `app_user` et les personnes liées afin de conserver les comptes de voyage.
- Les sessions et tokens peuvent être révoqués ou marqués utilisés ; une politique de purge périodique n'est pas encore automatisée.

## 7. Compatibilité H2/PostgreSQL

Le mode H2 émule PostgreSQL mais n'applique pas Flyway. Il ne doit pas être utilisé pour valider une migration SQL. La CI possède un test PostgreSQL via Testcontainers, activé par `ACHABITATION_POSTGRES_IT=true`.

## 8. Données dérivées non persistées

Les éléments suivants sont recalculés :

- parts dues par personne ;
- soldes ;
- remboursements ;
- nombre total de nuitées ;
- RAV moyen des personnes éligibles.

Cette absence de snapshot doit être prise en compte avant d'autoriser des modifications rétroactives de profils dans un contexte comptable figé.
