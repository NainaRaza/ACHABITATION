# Tests, CI et qualité

## 1. Principes

- Le calcul financier doit être testé en priorité au niveau domaine.
- Les permissions et flux auth doivent être testés en intégration HTTP.
- PostgreSQL doit être testé séparément de H2.
- Les interfaces doivent avoir des tests de structure, logique et parcours.
- Une évolution ne doit pas être fusionnée si la CI est rouge.

## 2. Backend

Le code source contient 55 méthodes annotées `@Test` au moment de cette documentation.

### Domaine

`BalanceCalculatorTest` couvre notamment : répartition RAV, moyenne, contraintes, présence, modes avancés, devises, arrondis, personnes inactives et type STAY.

`PresencePeriodTest` couvre présence et nuitées.

### Services et mapping

Tests d'authentification, mapping et masquage financier.

### Intégration API

Parcours couverts :

- cookie web et CSRF ;
- création complète d'une bêta ;
- dépense globale et de séjour avec contraintes ;
- permissions et appartenance ;
- expiration/logout ;
- invitation et confidentialité du RAV ;
- mot de passe et rotation de token ;
- vérification e-mail ;
- reset ;
- multi-session ;
- export et anonymisation ;
- validations.

### PostgreSQL

Un smoke test Testcontainers est activé avec `ACHABITATION_POSTGRES_IT=true` pour vérifier Flyway et le dialecte réel.

Commandes :

```bash
cd backend-api
./mvnw clean test
ACHABITATION_POSTGRES_IT=true ./mvnw test
```

## 3. Frontend

### Sans dépendances

`run-tests.*` exécute les scripts de syntaxe, logique de dépenses, structure UI et parcours simulés.

### Typecheck

```bash
npm ci
npm run ci
```

Le typecheck utilise TypeScript sur les annotations JSDoc sans transformer le code.

### Playwright

Trois scénarios navigateur de référence couvrent les parcours majeurs de compte/voyage/dépense/logout. Le navigateur installé en CI est Chromium.

```bash
npx playwright install chromium
npm run test:e2e
```

## 4. Android

Les tests unitaires couvrent le ViewModel, le parsing, les payloads et la session. Commande :

```bash
cd mobile-android
./gradlew testDebugUnitTest assembleDebug
```

La CI vérifie aussi que la configuration release n'utilise pas une URL locale ou HTTP.

## 5. Workflow GitHub Actions

Jobs :

1. `backend-tests` ;
2. `backend-postgres-tests` ;
3. `security-hygiene` et audit npm critique ;
4. `frontend-smoke` ;
5. `frontend-js-typecheck` ;
6. `frontend-e2e-tests` ;
7. tests et build Android.

Node 22 doit être utilisé. `package-lock.json` doit référencer le registre npm public.

## 6. Validation globale locale

```bash
./scripts/validate-all.sh
```

Le script orchestre backend, frontend et Android. La variante PowerShell se trouve dans `scripts/validate-all.ps1`.

## 7. Sécurité et hygiène

```bash
./scripts/security-scan.sh
```

Contrôles : secrets connus, fichiers `.env` suivis, logs, bases locales, URL internes, erreurs JDBC et artefacts accidentels. Ajouter un scanner historique spécialisé avant une publication publique, car un secret supprimé du dernier commit peut rester dans l'historique.

## 8. Couverture non garantie

- pas de mesure chiffrée de couverture imposée ;
- pas de tests Android instrumentés Compose dans la CI ;
- pas de matrice multi-navigateurs ;
- pas de charge ou endurance ;
- pas de chaos/résilience ;
- pas de test SMTP réel en CI ;
- pas de restauration automatique testée à chaque build ;
- pas de client iOS.

## 9. Definition of Done

Une évolution est terminée lorsque :

- règles et critères d'acceptation sont écrits ;
- backend et clients concernés sont modifiés ;
- migrations ajoutées si nécessaire ;
- tests unitaires et intégration ajoutés ;
- CI verte ;
- scanner de sécurité vert ;
- documentation fonctionnelle, API, inventaire et changelog mis à jour ;
- test manuel du parcours réalisé sur web et Android si concernés.
