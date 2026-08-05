# ACHABITATION

Application de partage de dépenses de voyage selon le reste à vivre, les présences, les nuitées et les contraintes de consommation.

## Fonctionnement essentiel

ACHABITATION gère trois types de dépenses :

- **datée** : personnes présentes à la date ;
- **globale** : toutes les personnes actives ;
- **de séjour** : pondération par `RAV × nombre de nuitées`.

Le backend Spring Boot est l'autorité de calcul. Le web et Android utilisent la même API.

## Documentation de passation

La documentation exhaustive commence ici :

**[`docs/README.md`](docs/README.md)**

Pour une vue synthétique : [`docs/MANUEL_PROJET_COMPLET.md`](docs/MANUEL_PROJET_COMPLET.md).

## Structure

```text
backend-api/       Spring Boot, API, sécurité, persistance et calcul
frontend-web/      interface web ES modules
mobile-android/    application Kotlin/Jetpack Compose
mobile-ios/        placeholder du futur client iOS
desktop-legacy/    client Swing historique
infra/             Docker Compose et reverse proxy d'exemple
scripts/           validation, sécurité, sauvegarde et restauration
docs/              documentation normative et archive historique
```

## Démarrage local

Prérequis : JDK 21.

```bash
cd backend-api
./mvnw spring-boot:run
```

Sous Windows :

```bat
cd backend-api
mvnw.cmd spring-boot:run
```

Ouvrir `http://localhost:8080/`.

## Bêta Supabase/ngrok

```bash
cp .env.example .env
# renseigner la connexion PostgreSQL Supabase
cd backend-api
./run-beta.sh
```

Sous Windows : `backend-api\run-beta.bat`. Puis, dans un second terminal :

```bash
ngrok http 8080
```

Guide complet : [`docs/02_DEMARRAGE_RAPIDE.md`](docs/02_DEMARRAGE_RAPIDE.md).

## Tests

```bash
./scripts/validate-all.sh
```

Sous PowerShell :

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\validate-all.ps1
```

CI : `.github/workflows/ci.yml`.

## Configuration

Un seul modèle versionné : `.env.example`. Le fichier réel `.env` est local et ignoré. Ne jamais committer de mot de passe, clé Supabase, authtoken ngrok ou journal de debug contenant l'environnement.

Détails : [`docs/12_CONFIGURATION_ENVIRONNEMENTS.md`](docs/12_CONFIGURATION_ENVIRONNEMENTS.md).
