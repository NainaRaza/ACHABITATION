# Bêta privée avec ngrok

La bêta utilise une seule origine publique :

```text
https://<adresse-ngrok>/
├── frontend web servi par Spring Boot
└── API sous /api/v1
```

La base PostgreSQL est hébergée sur Supabase. Supabase Auth et les clés API Supabase ne sont pas utilisés.

## 1. Préparer le fichier local unique

À la racine du dépôt :

```powershell
Copy-Item .env.example .env
```

Dans `.env`, renseigner les paramètres du **Session pooler** Supabase :

```env
DATABASE_URL=jdbc:postgresql://HOST_POOLER_SUPABASE:5432/postgres?sslmode=require
DATABASE_USER=postgres.REFERENCE_PROJET
DATABASE_PASSWORD=MOT_DE_PASSE_POSTGRESQL
PORT=8080
AUTH_COOKIE_SECURE=true
AUTH_COOKIE_SAME_SITE=Strict
AUTH_COOKIE_MAX_AGE_DAYS=30
```

Ne mets jamais `postgres:mot-de-passe@` dans `DATABASE_URL`. Le nom d'utilisateur et le mot de passe restent dans leurs variables séparées.

Le fichier `.env` est ignoré par Git et ne doit pas être inclus dans une archive.

## 2. Lancer la bêta

Sous Windows :

```powershell
cd backend-api
.\run-beta.bat
```

Sous Linux, macOS ou Git Bash :

```bash
cd backend-api
./run-beta.sh
```

Le script charge uniquement `.env`, impose le profil `beta` et neutralise les anciennes variables de configuration héritées du PC.

Le frontend et le backend sont alors disponibles ensemble sur :

```text
http://localhost:8080/
```

Contrôle de disponibilité :

```text
http://localhost:8080/api/v1/health/readiness
```

## 3. Installer et authentifier ngrok

Après installation de ngrok :

```bash
ngrok config add-authtoken "TON_AUTHTOKEN"
```

Le jeton ngrok ne doit jamais être versionné.

## 4. Ouvrir le tunnel

Dans un second terminal :

```bash
ngrok http 8080
```

Partager l'adresse HTTPS `*.ngrok-free.app` affichée par ngrok.

## 5. Ordre de démarrage quotidien

1. Démarrer le PC et désactiver la mise en veille.
2. Lancer `backend-api/run-beta.bat` ou `backend-api/run-beta.sh`.
3. Attendre `Started AchabitationApplication`.
4. Lancer `ngrok http 8080`.
5. Vérifier l'URL HTTPS ngrok et le endpoint `/api/v1/health/readiness`.

## 6. Arrêt

Arrêter ngrok et Spring Boot avec `Ctrl+C` dans leurs terminaux respectifs.

La configuration complète est décrite dans `docs/CONFIGURATION.md`.
