# Architecture ACHABITATION

ACHABITATION est organisée autour d’un backend commun consommé par plusieurs clients.

```text
frontend-web      ┐
mobile-android    ├──> backend-api ──> base de données
mobile-ios        ┘
```

Le backend concentre les données, les droits et les calculs. Les clients affichent l’interface, collectent les saisies et appellent l’API REST.

## Modules du dépôt

```text
backend-api/       API Spring Boot, sécurité, persistance, calculs, exports, audit
frontend-web/      client web HTML/CSS/JavaScript
mobile-android/    client Android Kotlin / Jetpack Compose
mobile-ios/        emplacement réservé au client iOS
desktop-legacy/    client Java Swing legacy
docs/              documentation technique et fonctionnelle
infra/             docker-compose PostgreSQL + backend-api
scripts/           smoke tests et validations transverses
```

## Backend

Le backend est organisé en couches :

```text
fr/achabitation/api             contrôleurs REST et DTO
fr/achabitation/application     services applicatifs
fr/achabitation/config          sécurité, CORS, filtres HTTP
fr/achabitation/domain          modèle métier et calculs
fr/achabitation/infrastructure  entités JPA et repositories
```

### Domaine

La couche domaine ne dépend pas de Spring. Elle porte les règles de calcul : personnes actives, dates de présence, dépenses datées, dépenses globales, dépenses de séjour pondérées par nuitées, dépenses avancées, exclusions viande/alcool/contraintes, RAV classique, poids moyen, devises, soldes et remboursements.

### Application

Les services applicatifs orchestrent les cas d’usage :

- `AuthService` : comptes, login, logout, profil utilisateur ;
- `TripService` : voyages, contraintes, invitations, adhésion ;
- `PersonService` : guests, personnes liées, présences, confidentialité RAV ;
- `ExpenseService` : création, modification, validation et suppression des dépenses ;
- `SummaryService` : construction du résumé ;
- `ExportService` : exports CSV ;
- `AuditService` et `AuditQueryService` : écriture et lecture des événements d’audit ;
- `AuthorizationService` : contrôles d’accès ;
- `SessionTokenService` : génération et hash des tokens opaques ;
- `LoginRateLimiter` : limitation mémoire des tentatives de login/register.

### API

Les contrôleurs exposent les endpoints REST sous `/api/v1`. Les DTO dans `fr/achabitation/api/dto` constituent le contrat consommé par le web et Android.

### Persistance

La persistance utilise Spring Data JPA. En local, la base par défaut est H2 fichier. En profil `prod`, le backend utilise PostgreSQL avec Flyway.

## Sécurité

- Web : cookie `ACHABITATION_SESSION` `HttpOnly` et CSRF sur requêtes mutantes.
- Android et scripts : `Authorization: Bearer <accessToken>`.
- Token brut non stocké en base.
- Validité actuelle de session : 30 jours.
- Logout serveur.
- Rate limiting mémoire sur login/register.
- Rôles de voyage : `OWNER`, `ADMIN`, `PARTICIPANT`, `READ_ONLY`.

Le détail est dans `docs/SECURITY_BETA_MODEL.md`.

## Frontend web

Le frontend web est situé dans `frontend-web/`. Il utilise des modules ES natifs, du JSDoc typé et des tests automatisés. Le lancement statique local ne nécessite pas d’installation npm.

## Android

`mobile-android/` contient un client Kotlin / Jetpack Compose. Le token Bearer natif est stocké via `EncryptedSharedPreferences`. Le HTTP cleartext est autorisé en debug pour le backend local et refusé en release.

## iOS et desktop legacy

`mobile-ios/` est un emplacement réservé pour un client consommant la même API REST.

`desktop-legacy/` contient un client Java Swing legacy. Il ne constitue pas l’architecture cible.

## Flux principal

1. Création de compte ou connexion.
2. Création ou adhésion à un voyage.
3. Création de personnes, liaison de compte ou ajout du compte courant comme personne.
4. Saisie des RAV, contraintes et périodes de présence.
5. Saisie des dépenses.
6. Calcul backend des soldes et remboursements.
7. Affichage du résumé, des exports et de l’audit par les clients.
