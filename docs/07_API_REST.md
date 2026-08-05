# API REST

## 1. Généralités

Base locale : `http://localhost:8080/api/v1`.

Formats : JSON UTF-8, dates ISO `YYYY-MM-DD`, instants ISO-8601, UUID standard, montants décimaux JSON. Les routes d'export renvoient du CSV.

## 2. Authentification

Trois transports sont reconnus :

```http
Authorization: Bearer <token>
X-Session-Token: <token>
Cookie: ACHABITATION_SESSION=<token>
```

Le web envoie aussi :

```http
X-Achabitation-Client: web
X-XSRF-TOKEN: <valeur du cookie XSRF-TOKEN>
```

Les requêtes mutantes authentifiées par cookie exigent le token CSRF. Les clients Bearer/header ne sont pas soumis à ce contrôle.

## 3. Erreurs

Les erreurs applicatives utilisent un objet homogène contenant au minimum :

```json
{
  "timestamp": "2026-08-05T12:00:00Z",
  "status": 400,
  "error": "Message lisible",
  "details": [],
  "requestId": "identifiant-de-correlation"
}
```

Codes courants : 400 validation/métier, 401 non authentifié, 403 non autorisé, 404 ressource absente, 409 conflit d'unicité/état, 429 limitation de tentatives, 500 erreur interne.

## 4. Authentification et compte — `/api/v1/auth`

| Méthode | Route | Auth | Fonction |
|---|---|---|---|
| POST | `/register` | non | Créer un compte |
| POST | `/login` | non | Créer une session |
| POST | `/email/verification-request` | non | Demander un e-mail de validation |
| POST | `/email/verify` | non | Valider un token d'e-mail |
| POST | `/password/reset-request` | non | Demander un reset |
| POST | `/password/reset` | non | Appliquer un nouveau mot de passe |
| POST | `/logout` | oui | Révoquer la session courante |
| GET | `/sessions` | oui | Lister les sessions |
| DELETE | `/sessions/{sessionId}` | oui | Révoquer une session |
| DELETE | `/sessions` | oui | Révoquer toutes les sessions |
| GET | `/profile` | oui | Lire le profil |
| PUT | `/profile` | oui | Modifier le profil |
| POST | `/profile/apply-to-linked-persons` | oui | Propager le profil |
| PUT | `/account` | oui | Modifier e-mail/nom |
| PUT | `/password` | oui | Changer le mot de passe |
| GET | `/export` | oui | Export JSON du compte |
| DELETE | `/account` | oui | Anonymiser le compte |
| GET | `/csrf` | facultative | Initialiser/retourner le token CSRF |

### Inscription

```json
{
  "email": "alice@example.org",
  "displayName": "Alice",
  "password": "mot-de-passe-solide"
}
```

Réponse `AuthResponse` : `userId`, `email`, `displayName`, `emailVerified`, `accessToken`, `sessionEstablished`, `note`. Pour le client web, le token de la réponse est masqué et la session est établie par cookie.

### Connexion

```json
{
  "email": "alice@example.org",
  "password": "mot-de-passe-solide"
}
```

Le champ `email` accepte aussi un nom d'affichage unique.

### Profil

`UserProfileRequest` contient les champs financiers, `weightMode` (`LIVING_REST` ou `AVERAGE`), indicateurs de contraintes et jusqu'à 50 contraintes personnalisées de 120 caractères.

### Application du profil

```json
{
  "personIds": ["uuid-personne-1", "uuid-personne-2"]
}
```

Une collection absente ou vide suit le comportement défini par le service ; le client doit envoyer explicitement les personnes ciblées pour éviter toute ambiguïté.

## 5. Voyages — `/api/v1/trips`

| Méthode | Route | Permission | Fonction |
|---|---|---|---|
| POST | `/` | authentifié | Créer un voyage |
| GET | `/` | authentifié | Lister ses voyages |
| POST | `/join-by-code` | authentifié | Rejoindre par code sans tripId préalable |
| PUT | `/{tripId}/constraints` | admin | Remplacer les contraintes du voyage |
| POST | `/{tripId}/join` | invitation | Rejoindre le voyage indiqué |
| POST | `/{tripId}/invitations` | admin | Créer une invitation |
| GET | `/{tripId}/invitations` | admin | Lister les invitations |
| DELETE | `/{tripId}/invitations/{invitationId}` | admin | Révoquer une invitation |

Création :

```json
{
  "name": "Vacances Ardèche",
  "startDate": "2026-08-10",
  "endDate": "2026-08-20",
  "referenceCurrency": "EUR",
  "customConstraints": ["Sans lactose", "PMR"]
}
```

`ownerUserId` existe dans le DTO mais l'identité authentifiée demeure l'autorité de création ; un client ordinaire ne doit pas chercher à choisir arbitrairement le propriétaire.

Invitation :

```json
{
  "roleToGrant": "PARTICIPANT",
  "expiresInDays": 7
}
```

Rôles : `OWNER`, `ADMIN`, `PARTICIPANT`, `READ_ONLY`.

Adhésion :

```json
{
  "invitationCode": "code",
  "guestPersonId": "uuid-facultatif",
  "applyProfileToGuest": true
}
```

## 6. Personnes — `/api/v1/trips/{tripId}/persons`

| Méthode | Route | Permission | Fonction |
|---|---|---|---|
| POST | `/` | admin | Créer un guest |
| POST | `/current-user` | écriture | Créer sa personne liée |
| GET | `/` | lecture | Lister les personnes |
| PUT | `/{personId}` | admin ou propriétaire du profil | Modifier |
| POST | `/{personId}/link-current-user` | admin | Lier le guest au compte courant |
| DELETE | `/{personId}` | admin | Désactiver/supprimer fonctionnellement |

Exemple de personne :

```json
{
  "name": "Alice",
  "livingRest": 1500.00,
  "weightMode": "LIVING_REST",
  "advancedLivingRest": false,
  "netIncomeAfterTax": 0,
  "rent": 0,
  "credits": 0,
  "fixedCharges": 0,
  "transport": 0,
  "insurance": 0,
  "otherMandatoryExpenses": 0,
  "menstrualProtection": 0,
  "vegetarian": true,
  "noAlcohol": false,
  "livingRestPublic": false,
  "customConstraints": ["Sans lactose"],
  "presencePeriods": [
    {"startDate": "2026-08-10", "endDate": "2026-08-15"}
  ]
}
```

Une mise à jour ajoute `active`. `PersonResponse` peut masquer les champs financiers et expose `livingRestHidden` ainsi que `canEditFinancialProfile`.

## 7. Dépenses — `/api/v1/trips/{tripId}/expenses`

| Méthode | Route | Permission | Fonction |
|---|---|---|---|
| POST | `/` | écriture | Créer |
| GET | `/` | lecture | Lister |
| PUT | `/{expenseId}` | écriture | Modifier |
| DELETE | `/{expenseId}` | écriture | Supprimer |

Exemple :

```json
{
  "title": "Location du logement",
  "date": "2026-08-10",
  "payerPersonId": "uuid",
  "totalAmount": 1200.00,
  "meatAmount": 0,
  "alcoholAmount": 0,
  "customConstraintAmounts": {},
  "type": "STAY",
  "advancedMode": false,
  "manualParticipantIds": [],
  "currency": "EUR",
  "exchangeRateToTripCurrency": 1
}
```

Types : `NORMAL` (datée), `GLOBAL` (globale), `STAY` (séjour). Le montant total est strictement positif, les sous-montants sont positifs ou nuls, le taux est positif.

## 8. Résumé

```text
GET /api/v1/trips/{tripId}/summary
```

Réponse : devise de référence, liste des balances et liste des règlements. La réponse est filtrée pour les non-administrateurs.

## 9. Audit

```text
GET /api/v1/trips/{tripId}/audit-logs
```

Permission administrateur. Renvoie action, entité, description, auteur et date.

## 10. Exports

```text
GET /api/v1/trips/{tripId}/exports/expenses.csv
GET /api/v1/trips/{tripId}/exports/summary.csv
```

Permission de lecture. Réponses en téléchargement CSV.

## 11. Santé

| Route | Sens |
|---|---|
| `GET /api/v1/health` | santé applicative générale |
| `GET /api/v1/health/liveness` | processus vivant |
| `GET /api/v1/health/readiness` | application prête, notamment base accessible |

Des endpoints Actuator `/actuator/health` et `/actuator/info` sont aussi exposés en beta/prod ; métriques et Prometheus sont exposés en local.

## 12. En-tête de corrélation

Le client peut fournir `X-Request-ID`. Sinon le backend en génère un. Il est renvoyé dans la réponse et inclus dans les logs. Toute remontée d'incident doit contenir cet identifiant.
