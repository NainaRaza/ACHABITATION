# Frontend web ACHABITATION

Le frontend web utilise JavaScript moderne en modules ES natifs, JSDoc typé et tests automatisés. Le lancement local ne nécessite pas `npm install`.

## Lancement local sans dépendances npm

Windows :

```powershell
.\run-web.bat
```

Linux/macOS :

```bash
./run-web.sh
```

Le serveur local écoute par défaut sur `http://127.0.0.1:5173`.

## Tests rapides sans npm install

Windows :

```powershell
.\run-tests.bat
```

Linux/macOS :

```bash
./run-tests.sh
```

Ces tests vérifient la syntaxe des modules, les smoke tests, les tests de dépenses et les tests de flux frontend.

## Validation CI optionnelle

Pour lancer aussi le contrôle JSDoc/TypeScript et les tests via npm :

```bash
npm ci
npm run ci
```

Pour les E2E Playwright :

```bash
npm ci
npx playwright install --with-deps chromium
npm run test:e2e
```

## Architecture

- `app.js` : composition de l'application et installation des modules.
- `src/api.js` : client API web avec cookie `HttpOnly` + CSRF.
- `src/state.js` : état applicatif.
- `src/types.js` : contrats JSDoc partagés.
- `src/expenses/` : logique dépenses découpée en formulaire, prévisualisation/répartition et rendu.
- `scripts/static-server.mjs` : serveur statique local sans dépendance npm.

