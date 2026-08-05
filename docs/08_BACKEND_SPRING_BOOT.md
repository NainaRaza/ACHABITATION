# Backend Spring Boot

## 1. Stack et build

- Java 21 ;
- Maven Wrapper ;
- Spring Boot 3.5.15 ;
- JPA/Hibernate ;
- Spring Security ;
- Flyway ;
- H2 et PostgreSQL ;
- Springdoc OpenAPI ;
- Actuator/Micrometer ;
- Logback structuré.

Commandes :

```bash
cd backend-api
./mvnw clean test
./mvnw spring-boot:run
./mvnw clean package
```

Le build Maven copie les ressources du frontend dans `target/classes/static`, puis produit un JAR exécutable.

## 2. Point d'entrée

`AchabitationApplication` démarre Spring Boot. Le scan de composants couvre `fr.achabitation`.

## 3. Contrôleurs

- `AuthController` : compte, profil, sessions, CSRF, export/anonymisation.
- `TripController` : voyages, contraintes, adhésion et invitations.
- `PersonController` : personnes, liaison et désactivation.
- `ExpenseController` : CRUD des dépenses.
- `SummaryController` : soldes et remboursements.
- `AuditController` : consultation de l'audit.
- `ExportController` : CSV.
- `HealthController` : health/liveness/readiness.
- `ApiExceptionHandler` : conversion des exceptions en réponses homogènes.

Les contrôleurs doivent rester fins : validation HTTP, récupération de l'utilisateur, délégation et choix du statut.

## 4. Services applicatifs

### `AuthService`

Inscription et connexion, BCrypt, limitation de tentatives, vérification d'e-mail et création de session.

### `AccountSessionService`

Liste et révocation des sessions, logout courant ou global.

### `AccountIdentityService`

Modification de l'e-mail, du nom et du mot de passe.

### `AccountEmailService`

Création et validation des tokens d'e-mail et de réinitialisation, envoi éventuel par SMTP.

### `AccountDataService`

Export complet et anonymisation du compte.

### `UserProfileService`

Lecture/modification du profil et propagation aux personnes liées.

### `TripService`

Création, liste, contraintes, invitations et adhésion.

### `PersonService`

Validation des noms et présences, création/mise à jour, liaison compte/guest, confidentialité.

### `ExpenseService`

Validation des montants, devises, payeur, contraintes et participant·es, puis persistance et audit.

### `SummaryService`

Charge les entités, les transforme en modèles de domaine, appelle `BalanceCalculator` et filtre le résultat selon les permissions.

### `ExportService`

Génère les CSV en français et enregistre l'action d'export.

### `AuthorizationService`

Centralise les vérifications d'appartenance et de rôle. Tout nouveau cas d'usage doit passer par ce service ou une règle équivalente explicitement testée.

### `EntityMapper`

Transforme entités, DTO et modèles de domaine. Applique notamment le masquage du profil financier.

### Services de sécurité

- `SessionTokenService` : génération et hash des tokens ;
- `SessionCookieService` : création/suppression du cookie ;
- `AuthContextService` : accès à l'utilisateur courant ;
- `LoginRateLimiter` : fenêtre de limitation en mémoire ;
- `SecurityEventService` : journalisation d'événements de sécurité.

## 5. Domaine

### `BalanceCalculator`

Classe centrale. Responsabilités :

- déterminer les personnes éligibles ;
- calculer RAV moyen et poids de séjour ;
- ventiler les sous-montants ;
- répartir au centime ;
- agréger payé/dû ;
- générer les règlements.

Elle ne doit pas dépendre de Spring, JPA ou HTTP.

### Modèles

- `DomainPerson` : profil, présence, contraintes, activité ;
- `DomainExpense` : dépense prête au calcul ;
- `PresencePeriod` : inclusion à une date et nombre de nuitées ;
- `Balance`, `Settlement` : résultats ;
- `ExpenseType`, `WeightMode` : enums métier.

## 6. Transactions et persistance

Les services de mutation sont transactionnels. Les repositories sont des interfaces Spring Data JPA. Les collections `@ElementCollection` représentent les contraintes et montants secondaires.

Le calcul du résumé est réalisé à la lecture. Il n'existe pas de table de parts calculées.

## 7. Validation

Deux niveaux :

1. Jakarta Validation sur les DTO : format, taille, positivité ;
2. validation métier dans les services et modèles : appartenance, chevauchement, somme des montants, contraintes déclarées, personnes éligibles.

Les contraintes SQL forment un troisième filet en PostgreSQL.

## 8. Configuration et profils

- `application.yml` : local H2.
- `application-beta.yml` : PostgreSQL, Flyway, mail désactivé.
- `application-prod.yml` : PostgreSQL, Flyway, SMTP et garde-fous.

`ProductionConfigurationGuard` refuse un démarrage prod incomplet ou dangereux.

## 9. Logs

Le format inclut niveau, application, requestId, thread, logger et message. `CorrelationIdFilter` lit ou génère `X-Request-ID` et l'insère dans MDC.

Ne jamais journaliser les mots de passe, tokens bruts ou contenu complet de `.env`. Éviter Maven `-X` avec des secrets chargés.

## 10. Ajout d'une fonctionnalité backend

1. définir le cas d'usage et permission ;
2. ajouter/modifier DTO ;
3. ajouter la règle dans le domaine si elle est calculatoire ;
4. orchestrer dans un service transactionnel ;
5. exposer dans un contrôleur ;
6. modifier le schéma via une nouvelle migration si nécessaire ;
7. ajouter audit si l'action est structurante ;
8. ajouter tests unitaires et intégration ;
9. mettre à jour l'API et la documentation fonctionnelle.
