# OpenAPI

Le backend expose un contrat OpenAPI via Springdoc en environnement local ou test.

## Endpoints locaux

```text
GET /v3/api-docs
GET /swagger-ui.html
```

En profil `prod`, Swagger UI et `/v3/api-docs` sont désactivés par défaut. Le contrat API ne doit pas être exposé publiquement sans contrôle d’accès.

## Export du contrat

Lancer le backend en local, puis exporter :

```bash
curl http://localhost:8080/v3/api-docs -o docs/openapi.json
```

Le fichier `openapi.json` peut être publié comme artefact CI ou versionné pour une release stable.

## Endpoints couverts

Authentification et compte :

```text
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
GET    /api/v1/auth/profile
PUT    /api/v1/auth/account
PUT    /api/v1/auth/password
GET    /api/v1/auth/export
DELETE /api/v1/auth/account
GET    /api/v1/auth/sessions
DELETE /api/v1/auth/sessions/{sessionId}
DELETE /api/v1/auth/sessions
POST   /api/v1/auth/password/reset-request
POST   /api/v1/auth/password/reset
```

Voyages, personnes et dépenses :

```text
GET    /api/v1/trips
POST   /api/v1/trips
POST   /api/v1/trips/join-by-code
PUT    /api/v1/trips/{tripId}/constraints
POST   /api/v1/trips/{tripId}/persons
GET    /api/v1/trips/{tripId}/persons
PUT    /api/v1/trips/{tripId}/persons/{personId}
DELETE /api/v1/trips/{tripId}/persons/{personId}
POST   /api/v1/trips/{tripId}/expenses
GET    /api/v1/trips/{tripId}/expenses
PUT    /api/v1/trips/{tripId}/expenses/{expenseId}
DELETE /api/v1/trips/{tripId}/expenses/{expenseId}
GET    /api/v1/trips/{tripId}/summary
```

Invitations, audit et exports :

```text
POST   /api/v1/trips/{tripId}/invitations
GET    /api/v1/trips/{tripId}/invitations
DELETE /api/v1/trips/{tripId}/invitations/{invitationId}
GET    /api/v1/trips/{tripId}/audit-logs
GET    /api/v1/trips/{tripId}/exports/expenses.csv
GET    /api/v1/trips/{tripId}/exports/summary.csv
```

## Règle de publication

Le contrat OpenAPI public doit correspondre à une version stable de l’API et être généré par CI depuis le code compilé.
