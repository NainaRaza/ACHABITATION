# Frontend web

Le frontend web ACHABITATION est une application HTML/CSS/JavaScript modulaire consommant l’API REST du backend.

Le lancement local ne nécessite pas d’installation npm. Les dépendances npm sont réservées aux validations optionnelles : typage JSDoc, tests unitaires via Node et tests navigateur Playwright.

## Lancement

Depuis `frontend-web/` :

```bash
./run-web.sh
```

Sous Windows :

```bat
run-web.bat
```

URL locale par défaut :

```text
http://127.0.0.1:5173
```

## Architecture

```text
frontend-web/
├── index.html
├── styles.css
├── app.js
├── src/
│   ├── api.js
│   ├── auth.js
│   ├── state.js
│   ├── types.js
│   ├── trips.js
│   ├── persons.js
│   ├── expenses.js
│   ├── expenses/
│   │   ├── allocation.js
│   │   ├── form.js
│   │   └── render.js
│   ├── summary.js
│   ├── invitations.js
│   ├── audit.js
│   ├── render.js
│   └── dom.js
├── tests/
└── scripts/
```

## Responsabilités

| Module | Responsabilité |
|---|---|
| `app.js` | composition de l’application et installation des modules |
| `src/api.js` | appels HTTP, cookie de session web, CSRF, erreurs API |
| `src/state.js` | état applicatif partagé |
| `src/types.js` | contrats JSDoc communs |
| `src/auth.js` | inscription, connexion, logout, compte, session |
| `src/trips.js` | voyages et contraintes de voyage |
| `src/persons.js` | personnes, profils financiers, présence, rattachement compte |
| `src/expenses.js` | orchestration dépenses |
| `src/expenses/allocation.js` | fonctions pures de prévisualisation et allocation |
| `src/expenses/form.js` | lecture et validation du formulaire dépense |
| `src/expenses/render.js` | rendu DOM des dépenses et du formulaire |
| `src/summary.js` | résumé, soldes, remboursements, exports |
| `src/invitations.js` | invitations et codes de partage |
| `src/audit.js` | consultation des logs d’audit voyage |

## Modèle d’authentification web

Le web utilise le cookie `ACHABITATION_SESSION` en `HttpOnly`. Le token brut n’est pas stocké dans `localStorage`.

Les requêtes mutantes authentifiées en cookie utilisent un jeton CSRF :

```text
Cookie : XSRF-TOKEN
Header : X-XSRF-TOKEN
```

Les clients natifs et scripts utilisent `Authorization: Bearer <accessToken>`.

## Configuration API

Par défaut, le front appelle :

```text
http://localhost:8080/api/v1
```

Surcharge possible :

```js
window.ACHABITATION_API_BASE_URL = "https://api.example.tld/api/v1";
```

ou via `localStorage` pour les tests locaux.

## Tests

Tests rapides sans installation npm :

```bash
./run-tests.sh
```

Sous Windows :

```bat
run-tests.bat
```

Validation optionnelle avec dépendances npm :

```bash
npm ci
npm run ci
```

Tests E2E :

```bash
npm ci
npx playwright install --with-deps chromium
npm run test:e2e
```

## Règles de maintenance

- Garder le backend comme source de vérité des calculs.
- Limiter le front à la saisie, la validation de surface et la prévisualisation indicative.
- Éviter les concaténations HTML pour les données utilisateur.
- Tester les fonctions pures de `src/expenses/` avant toute évolution des règles de dépense.
- Garder le lancement statique sans dépendance obligatoire pour les usages locaux simples.
