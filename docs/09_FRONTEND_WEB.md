# Frontend web

## 1. Principes

Le frontend est une application HTML/CSS/JavaScript sans framework. Les modules ES natifs fournissent une structure maintenable sans imposer npm au lancement. npm reste utilisé pour le typecheck JSDoc et Playwright.

Fichiers d'entrée :

- `index.html` : structure et formulaires ;
- `styles.css` : présentation responsive ;
- `app.js` : assemblage et démarrage ;
- `src/` : modules fonctionnels.

## 2. Modes d'exécution

### Séparé

`run-web.*` démarre un serveur statique sur 5173. L'API par défaut est `http://localhost:8080/api/v1`.

### Embarqué

Maven copie le frontend dans le JAR. Sur `http://localhost:8080/` ou une URL ngrok, l'API est relative `/api/v1`. C'est le mode recommandé pour la bêta.

## 3. Résolution de l'URL API

Ordre de priorité :

1. `window.ACHABITATION_API_BASE_URL` ;
2. localStorage `achabitation.apiBaseUrl` ;
3. port différent de 8080 en local → `http://localhost:8080/api/v1` ;
4. sinon `/api/v1`.

Une URL de base ne doit jamais contenir un secret.

## 4. Modules

- `api.js` : fetch, credentials, CSRF, gestion des erreurs/session expirée.
- `state.js` : état en mémoire et persistance locale minimale.
- `ui.js` : messages, chargements, panneaux et onglets.
- `dom.js` : références DOM centralisées.
- `utils.js` : formats, dates, nombres et aides générales.
- `form-helpers.js` : lecture/validation des formulaires.
- `constraints.js` : contraintes de voyage et profil.
- `profile.js` : compte et profil.
- `auth.js` : inscription, connexion, logout et session.
- `trips.js` : voyages, sélection et adhésion.
- `invitations.js` : création/révocation et codes.
- `persons.js` : personnes, présences, liaison et édition.
- `expenses.js` : orchestration du domaine dépenses.
- `expenses/form.js` : état et saisie du formulaire.
- `expenses/allocation.js` : aperçu local de répartition.
- `expenses/render.js` : rendu des dépenses et aperçus.
- `summary.js` : soldes, remboursements et exports.
- `audit.js` : historique d'audit.
- `render.js` : rendu global selon l'état.
- `types.js` et `globals.d.ts` : contrats JSDoc/TypeScript.

## 5. État local

Clés localStorage :

```text
achabitation.user
achabitation.selectedTrip
achabitation.profile
achabitation.pendingClaimTripId
achabitation.apiBaseUrl
```

Le jeton d'accès brut n'est pas conservé par le web. La session repose sur le cookie HttpOnly.

## 6. Navigation

Onglets principaux : voyages/tableau de bord, participant·es, dépenses, soldes, paramètres/contraintes et historique. Le panneau compte/profil est séparé de la navigation du voyage.

Le rendu doit toujours gérer :

- absence de session ;
- chargement ;
- erreur réseau ;
- session expirée ;
- aucun voyage ;
- voyage sans personnes ;
- absence de permission ;
- listes vides.

## 7. Dépenses

L'interface propose :

- type datée, globale ou séjour ;
- payeur, date, montant et devise ;
- sous-montants viande, alcool, contraintes ;
- mode avancé et sélection manuelle ;
- aperçu de répartition.

L'aperçu local doit refléter `BalanceCalculator`, mais il n'est pas une preuve comptable. Le résumé retourné par le backend est autoritaire.

## 8. CSRF et cookies

Toutes les requêtes utilisent `credentials: "include"`. `api.js` initialise le cookie CSRF puis ajoute `X-XSRF-TOKEN` aux méthodes mutantes. L'en-tête `X-Achabitation-Client: web` indique au backend de ne pas exposer le token brut dans la réponse d'authentification.

## 9. Scripts npm

```bash
npm ci
npm run check:syntax
npm run test:unit
npm run typecheck
npm run ci
npm run test:e2e
```

`package-lock.json` doit pointer uniquement vers `https://registry.npmjs.org/`. Toute URL de registre interne rend la CI non portable.

## 10. Tests web

- scripts Node sans dépendance pour la syntaxe, structure et parcours simulés ;
- typecheck TypeScript sur les fichiers JavaScript/JSDoc ;
- Playwright Chromium pour les parcours navigateur.

Les E2E doivent ouvrir explicitement les panneaux nécessaires et ne pas dépendre d'un état implicite de l'interface.

## 11. Modification sûre

1. modifier le module fonctionnel plutôt que grossir `app.js` ;
2. maintenir les types JSDoc ;
3. ne pas dupliquer les règles de permission côté client comme seule protection ;
4. ajouter un état vide/erreur/loading ;
5. mettre à jour les tests de structure et E2E ;
6. tester le mode séparé et le mode embarqué Spring Boot ;
7. vérifier mobile responsive et clavier.
