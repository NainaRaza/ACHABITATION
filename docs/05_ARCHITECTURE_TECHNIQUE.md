# Architecture technique

## 1. Vue d'ensemble

```mermaid
flowchart TB
    WEB[Frontend web ES modules] -->|Cookie HttpOnly + CSRF| API[API Spring Boot]
    AND[Android Compose] -->|Bearer opaque| API
    LEG[Desktop Swing legacy] -. référence historique .-> API
    API --> APP[Services applicatifs]
    APP --> DOM[Domaine et BalanceCalculator]
    APP --> JPA[Repositories Spring Data JPA]
    JPA --> DB[(H2 local / PostgreSQL)]
    API --> MAIL[SMTP en production]
```

Le backend est monolithique, modulaire par packages et sans microservices. Ce choix est adapté à la taille du produit et garantit une transaction locale pour les opérations métier.

## 2. Dépôt

```text
backend-api/       application Java et frontend embarqué au build
frontend-web/      interface web indépendante et ressources copiées dans le JAR
mobile-android/    client Android natif
mobile-ios/        placeholder
 desktop-legacy/   client Swing historique
infra/             Docker Compose et exemple nginx
scripts/           tests, sécurité, sauvegarde et restauration
docs/              documentation normative
```

## 3. Couches backend

### API

`api/controller` reçoit HTTP, valide les DTO, récupère l'identité courante et délègue. Les contrôleurs ne doivent pas contenir de calcul métier.

`api/dto` définit les contrats d'entrée et de sortie avec records Java et contraintes Jakarta Validation.

### Application

Les services orchestrent les transactions, autorisations, repositories, audit et mapping. Ils constituent la couche d'usage du système.

### Domaine

`domain` contient les modèles de calcul indépendants de JPA et `BalanceCalculator`. Cette couche est la source principale des règles financières et doit rester testable sans Spring.

### Infrastructure

`infrastructure/entity` contient les entités JPA. `infrastructure/repository` contient les interfaces Spring Data.

### Configuration

`config` porte Spring Security, CSRF, CORS, OpenAPI, corrélation des requêtes et garde-fous de production.

## 4. Frontend web

Le frontend n'utilise ni framework ni bundler obligatoire. `app.js` compose un contexte partagé et installe des modules ES natifs. Les fichiers sont servis :

- séparément par le serveur local du dossier web sur le port 5173 ;
- ou copiés dans `target/classes/static` par Maven et servis par Spring Boot sur le port 8080.

Le second mode est celui de la bêta ngrok afin d'avoir une origine unique.

## 5. Android

L'application Android utilise Jetpack Compose, un `MainViewModel` central, Kotlin Serialization et une implémentation réseau `HttpURLConnection`. Les jetons sont conservés avec `EncryptedSharedPreferences`. Android utilise l'en-tête Bearer et n'est pas soumis au mécanisme CSRF des cookies web.

## 6. Persistance

### Local

H2 fichier en mode de compatibilité PostgreSQL, Hibernate `ddl-auto=update`, Flyway désactivé. Ce mode optimise la prise en main, pas la fidélité parfaite avec PostgreSQL.

### Beta et production

PostgreSQL, Hibernate `ddl-auto=validate`, Flyway activé. Le schéma doit être créé et modifié uniquement par les migrations.

## 7. Flux d'une création de dépense

```mermaid
sequenceDiagram
    participant C as Client
    participant EC as ExpenseController
    participant ES as ExpenseService
    participant AS as AuthorizationService
    participant R as Repositories
    participant A as AuditService

    C->>EC: POST /trips/{id}/expenses
    EC->>ES: createExpense(user, trip, request)
    ES->>AS: requireWritableMember
    ES->>R: charger voyage, personnes, payeur
    ES->>ES: valider montants, contraintes, participants
    ES->>R: enregistrer ExpenseEntity
    ES->>A: EXPENSE_CREATED
    ES-->>EC: ExpenseResponse
    EC-->>C: 201 Created
```

Le calcul des parts n'est pas persisté. Il est recalculé depuis les dépenses et profils lors de la consultation du résumé. Cela évite les incohérences de données dérivées, mais signifie qu'une modification rétroactive de profil peut modifier les soldes historiques.

## 8. Authentification multi-client

- Web : cookie `ACHABITATION_SESSION`, CSRF `XSRF-TOKEN` → `X-XSRF-TOKEN`.
- Android/API : `Authorization: Bearer <token>` ou `X-Session-Token`.
- Base : seul le SHA-256 du token est stocké.
- Spring Security est stateless ; l'état de session est applicatif dans `user_session`.

## 9. Décisions structurantes

### Backend autoritaire

Le frontend reproduit un aperçu du calcul pour l'UX, mais le backend reste l'autorité. Toute divergence doit être corrigée côté client pour refléter le backend, jamais l'inverse sans décision métier.

### Une personne comptable distincte du compte

Cette séparation permet les guests, la liaison tardive d'un compte et la conservation de l'historique après anonymisation.

### Une origine unique en bêta

Le frontend est embarqué dans Spring Boot et ngrok expose le port 8080. Cela évite les cookies tiers, CORS inter-domaines et complications CSRF.

### Sessions opaques plutôt que JWT

La révocation immédiate, la gestion multi-session et l'anonymisation sont simples. Le coût est une lecture en base à chaque authentification.

### Calcul à la lecture

Les parts ne sont pas stockées. Avantage : absence de données dérivées obsolètes. Risque : la modification d'une personne peut recalculer l'historique ; il faudra envisager un snapshot si le produit exige une immutabilité comptable.

## 10. Dépendances principales

- Spring Boot 3.5.15 ;
- Java 21 ;
- Spring Web, Data JPA, Security, Validation, Mail, Actuator ;
- Hibernate 6.6 ;
- PostgreSQL JDBC ;
- H2 ;
- Flyway 11 ;
- Springdoc OpenAPI ;
- Micrometer Prometheus ;
- Kotlin/Compose côté Android ;
- TypeScript uniquement pour le typecheck JSDoc et Playwright pour les E2E web.
