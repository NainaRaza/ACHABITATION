# Référentiel des champs

Ce document centralise la signification des champs exposés par l'API et persistés. Les validations exactes restent définies par les DTO Java, les services et les migrations.

## 1. Compte et authentification

| Champ | Type | Contraintes | Sens |
|---|---|---|---|
| `userId` | UUID | généré | Identifiant stable du compte |
| `email` | chaîne | e-mail, non vide, unique en base | Identifiant principal de connexion |
| `displayName` | chaîne | 2–120 caractères | Nom affiché, connexion possible s'il est unique |
| `password` | chaîne | 8–120 caractères | Secret brut reçu uniquement à l'entrée |
| `passwordHash` | chaîne | BCrypt | Valeur persistée, jamais exposée |
| `emailVerified` | booléen | dérivé | Présence de `email_verified_at` |
| `accessToken` | chaîne | opaque | Token renvoyé aux clients non web ; masqué pour le web |
| `sessionEstablished` | booléen | dérivé | Indique qu'une session a été créée |
| `note` | chaîne | informative | Message de l'opération |
| `deletedAt` | instant | nullable | Date d'anonymisation du compte |

## 2. Profil financier

| Champ API | Type | Règle |
|---|---|---|
| `livingRest` | décimal | positif ou nul, maximum 999 999 999,99 |
| `weightMode` | enum | `LIVING_REST` ou `AVERAGE` |
| `advancedLivingRest` | booléen | indique si le détail avancé est utilisé |
| `netIncomeAfterTax` | décimal | revenu net après impôt |
| `rent` | décimal | loyer/hébergement obligatoire |
| `credits` | décimal | remboursements de crédits |
| `fixedCharges` | décimal | charges fixes |
| `transport` | décimal | dépenses de transport obligatoires |
| `insurance` | décimal | assurances obligatoires |
| `otherMandatoryExpenses` | décimal | autres dépenses contraintes |
| `menstrualProtection` | décimal | protections menstruelles |
| `vegetarian` | booléen | exclut des sous-montants viande |
| `noAlcohol` | booléen | exclut des sous-montants alcool |
| `livingRestPublic` | booléen | autorise l'exposition aux autres membres |
| `customConstraints` | ensemble de chaînes | au plus 50, 120 caractères chacune |
| `knownCustomConstraints` | ensemble | historique de suggestions du compte |
| `linkedPersons` | liste | personnes liées au compte dans les voyages |

Le RAV avancé est calculé depuis les postes ; les clients doivent afficher le résultat avant enregistrement.

## 3. Session

| Champ | Type | Sens |
|---|---|---|
| `sessionId` | UUID | Identifiant révocable |
| `deviceLabel` | chaîne | Libellé déduit du client/appareil |
| `createdAt` | instant | Création |
| `lastUsedAt` | instant | Dernière utilisation |
| `expiresAt` | instant | Expiration absolue |
| `current` | booléen | Session ayant authentifié la requête |
| `revokedAt` | instant base | Révocation, non exposée dans le DTO public |
| `tokenHash` | chaîne base | SHA-256 du token, jamais exposé |
| `userAgent` | chaîne base | Indication tronquée |
| `ipHint` | chaîne base | Indication réseau limitée |

## 4. Voyage

| Champ | Type | Contraintes | Sens |
|---|---|---|---|
| `id` | UUID | généré | Voyage |
| `name` | chaîne | non vide, max 160 | Nom |
| `startDate` | date | obligatoire | Début |
| `endDate` | date | obligatoire, >= début | Fin |
| `referenceCurrency` | chaîne | `[A-Z]{3}`, défaut EUR | Devise de consolidation |
| `customConstraints` | ensemble | max 50 × 120 caractères | Contraintes disponibles |
| `active` | booléen | persisté | Statut fonctionnel |
| `ownerUserId` | UUID requête | facultatif dans DTO | Ne doit pas contourner l'identité authentifiée |

## 5. Membre et rôle

| Champ | Type | Sens |
|---|---|---|
| `tripId` | UUID | Voyage |
| `userId` | UUID | Compte membre |
| `role` | enum | `OWNER`, `ADMIN`, `PARTICIPANT`, `READ_ONLY` |
| `joinedAt` | instant | Date d'adhésion |

Le couple voyage/utilisateur est unique.

## 6. Invitation

| Champ | Type | Contraintes/Sens |
|---|---|---|
| `id` | UUID | Invitation |
| `tripId` | UUID | Voyage ciblé |
| `code` | chaîne | secret aléatoire URL-safe et unique |
| `roleToGrant` | enum | rôle accordé ; OWNER ramené à PARTICIPANT |
| `createdAt` | instant | création |
| `expiresAt` | instant | 1 à 30 jours après création |
| `revoked` | booléen | dérivé de `revokedAt` |
| `usable` | booléen | non révoquée et non expirée |
| `guestPersonId` | UUID requête | guest facultatif à lier |
| `applyProfileToGuest` | booléen | copie du profil du compte |

## 7. Personne

| Champ | Type | Règle |
|---|---|---|
| `id` | UUID | Identifiant comptable |
| `name` | chaîne | non vide, max 120, unique normalisé par voyage |
| `linkedUserId` | UUID | nullable pour un guest |
| `linkedUserEmail` | chaîne | affichage contrôlé |
| `guest` | booléen | vrai si aucun compte lié |
| champs financiers | décimaux | mêmes règles que le profil compte |
| `livingRestHidden` | booléen | réponse masquée pour le demandeur |
| `canEditFinancialProfile` | booléen | permission calculée |
| `vegetarian` | booléen | contrainte intégrée |
| `noAlcohol` | booléen | contrainte intégrée |
| `customConstraints` | ensemble | contraintes déclarées sur le voyage |
| `active` | booléen | éligibilité aux nouvelles dépenses |
| `presencePeriods` | liste non vide | au plus 100 périodes valides |

## 8. Période de présence

| Champ | Type | Règle |
|---|---|---|
| `startDate` | date | dans le voyage |
| `endDate` | date | >= début et dans le voyage |

Les périodes d'une même personne ne se chevauchent pas. La présence à une date inclut les bornes ; les nuitées sont `DAYS.between(startDate,endDate)`.

## 9. Dépense

| Champ | Type | Contraintes | Sens |
|---|---|---|---|
| `id` | UUID | généré | Dépense |
| `title` | chaîne | non vide, max 180 | Libellé |
| `date` | date | obligatoire | date d'historique et filtre NORMAL |
| `payerPersonId` | UUID | personne du voyage | personne ayant avancé |
| `payerName` | chaîne réponse | dérivé | affichage |
| `totalAmount` | décimal | > 0, max 999 999 999,99 | montant dans `currency` |
| `meatAmount` | décimal | >= 0 | sous-montant viande |
| `alcoholAmount` | décimal | >= 0 | sous-montant alcool |
| `customConstraintAmounts` | map chaîne→décimal | max 50 | sous-montants par contrainte |
| `type` | enum | `NORMAL`, `GLOBAL`, `STAY` | mode d'éligibilité |
| `advancedMode` | booléen | | sélection manuelle du groupe de base ; les contraintes restent appliquées |
| `manualParticipantIds` | ensemble UUID | max 200 | personnes avancées |
| `currency` | chaîne | `[A-Z]{3}` | devise de saisie |
| `exchangeRateToTripCurrency` | décimal | > 0, max 999999.99999999 | multiplicateur vers devise voyage |

## 10. Résumé

### Balance

| Champ | Sens |
|---|---|
| `personId`, `personName` | personne |
| `totalPaid` | montants convertis avancés |
| `totalOwed` | parts calculées |
| `balance` | `totalPaid - totalOwed` |

### Settlement

| Champ | Sens |
|---|---|
| `fromPersonId`, `fromPersonName` | débiteur |
| `toPersonId`, `toPersonName` | créancier |
| `amount` | montant à rembourser |

`SummaryResponse` ajoute `referenceCurrency`.

## 11. Audit

| Champ | Sens |
|---|---|
| `id` | trace |
| `action` | enum d'action |
| `entityType` | type d'objet concerné |
| `entityId` | identifiant facultatif |
| `description` | texte de contexte, max 1000 en base |
| `actorUserId` | auteur facultatif |
| `createdAt` | date |

Actions actuelles : `USER_REGISTERED`, `TRIP_CREATED`, `TRIP_UPDATED`, `TRIP_MEMBER_JOINED`, `PERSON_CREATED`, `PERSON_UPDATED`, `PERSON_DISABLED`, `PERSON_LINKED_TO_USER`, `EXPENSE_CREATED`, `EXPENSE_UPDATED`, `EXPENSE_DELETED`, `INVITATION_CREATED`, `INVITATION_REVOKED`, `EXPORT_GENERATED`.

## 12. Tokens temporaires

Les tokens de reset et vérification ont un UUID, un utilisateur, un hash unique, dates de création/expiration et date d'utilisation facultative. Le token brut n'est jamais persisté.
