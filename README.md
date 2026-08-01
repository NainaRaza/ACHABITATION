# ACHABITATION — partage de dépenses au reste à vivre

ACHABITATION est une application de partage de dépenses fondée sur le reste à vivre, abrégé RAV. Elle permet de répartir les frais d’un voyage ou d’un séjour en tenant compte de la capacité contributive des participant·es, de leurs dates de présence et de contraintes comme végétarien, sans alcool ou contraintes personnalisées.

Le backend Spring Boot expose une API REST commune. Le frontend web et l’application Android consomment la même API. Les calculs métier restent côté backend.

## Statut

Le dépôt contient une bêta avancée :

- backend Spring Boot avec authentification, persistance, règles métier, exports CSV, audit et tests ;
- frontend web HTML/CSS/JavaScript modulaire avec lancement local sans dépendance obligatoire ;
- application Android Kotlin / Jetpack Compose ;
- emplacement iOS préparatoire ;
- client Swing legacy conservé comme référence fonctionnelle.

Les exigences pour une exposition publique sont listées dans `docs/PRODUCTION_READINESS.md` et `docs/PROD_READY_CHECKLIST.md`.

## Structure du dépôt

```text
achabitation-refonte/
├── backend-api/       API Spring Boot, sécurité, persistance, calculs, exports, tests
├── frontend-web/      interface web HTML/CSS/JavaScript consommant l'API
├── mobile-android/    client Android natif Kotlin / Jetpack Compose
├── mobile-ios/        emplacement réservé au futur client iOS
├── desktop-legacy/    ancienne application Java Swing
├── docs/              documentation fonctionnelle, technique, sécurité et API
├── infra/             docker-compose PostgreSQL + backend-api
└── scripts/           smoke tests et validations transverses
```

## Prérequis

- Java 21 pour le backend.
- Node.js pour les contrôles frontend optionnels et Playwright.
- Android Studio pour le client Android.
- Docker pour PostgreSQL et le lancement conteneurisé.

## Lancer le backend

```bash
cd backend-api
./mvnw spring-boot:run
```

Sous Windows :

```bat
cd backend-api
mvnw.cmd spring-boot:run
```

URLs locales :

```text
API        : http://localhost:8080/api/v1
Health     : http://localhost:8080/api/v1/health
Readiness  : http://localhost:8080/api/v1/health/readiness
OpenAPI    : http://localhost:8080/v3/api-docs
Swagger UI : http://localhost:8080/swagger-ui.html
H2 console : http://localhost:8080/h2-console
```

## Lancer le frontend web

Backend lancé sur `localhost:8080`, puis :

```bash
cd frontend-web
./run-web.sh
```

Sous Windows :

```bat
cd frontend-web
run-web.bat
```

URL locale :

```text
http://localhost:5173
```

Le frontend appelle par défaut :

```text
http://localhost:8080/api/v1
```

## Lancer Android

Ouvrir le dossier suivant dans Android Studio :

```text
mobile-android/
```

Sur émulateur Android, l’URL API par défaut est :

```text
http://10.0.2.2:8080/api/v1
```

Sur téléphone physique, utiliser l’adresse IP locale du PC qui exécute le backend.

Commandes Gradle :

```bash
cd mobile-android
./gradlew clean assembleDebug
```

Sous Windows :

```bat
cd mobile-android
gradlew.bat clean assembleDebug
```

## Docker / PostgreSQL

Depuis la racine du dépôt :

```bash
docker compose -f infra/docker-compose.yml up --build
```

Ce mode lance PostgreSQL 16 et `backend-api` avec le profil Spring `prod`. Il nécessite un fichier `.env` local basé sur `.env.example`.

## Tests

Backend :

```bash
cd backend-api
./mvnw clean test
```

Frontend :

```bash
cd frontend-web
./run-tests.sh
```

Playwright :

```bash
cd frontend-web
npm ci
npx playwright install chromium
npm run test:e2e
```

Android :

```bash
cd mobile-android
./gradlew testDebugUnitTest assembleDebug
```

Validation globale :

```bash
./scripts/validate-all.sh
```

Sous PowerShell :

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\validate-all.ps1
```

## Documentation principale

```text
docs/SPECIFICATION_FONCTIONNELLE_TECHNIQUE.md
docs/ARCHITECTURE.md
docs/DOSSIER_TECHNIQUE_JAVA.md
docs/API_EXEMPLES.md
docs/API_OPENAPI.md
docs/SECURITY_BETA_MODEL.md
docs/ACCOUNT_PROFILE_CONSTRAINTS.md
docs/FRONTEND_WEB.md
docs/INTERFACE_WEB_LOCALE.md
docs/MATRICE_PERMISSIONS.md
docs/RGPD_DONNEES_SENSIBLES.md
docs/BACKUP_RESTORE.md
docs/OBSERVABILITE.md
docs/PRODUCTION_READINESS.md
docs/PROD_READY_CHECKLIST.md
docs/ROADMAP.md
```

## Intégration continue

Le workflow GitHub Actions `.github/workflows/ci.yml` exécute les tests backend, les tests frontend, les E2E Playwright, les tests Android et les contrôles de sécurité.

## Bêta privée via ngrok

Pour une bêta privée, Spring Boot peut servir simultanément le frontend et l'API sur le port 8080. Le profil `beta` utilise PostgreSQL Supabase et désactive l'envoi d'emails.

Procédure détaillée : `docs/NGROK_BETA.md`.
