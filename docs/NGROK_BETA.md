# Bêta privée avec ngrok

Cette configuration expose une seule origine publique :

```text
https://<domaine-ngrok>/
├── frontend web servi par Spring Boot
└── API sous /api/v1
```

La base PostgreSQL reste hébergée sur Supabase.

## 1. Préparer les variables locales

À la racine du dépôt :

```powershell
Copy-Item .env.beta.example .env.beta
```

Modifier `.env.beta` et renseigner les valeurs du Session pooler Supabase :

```env
DATABASE_URL=jdbc:postgresql://HOST_POOLER:5432/postgres?sslmode=require
DATABASE_USER=postgres.REFERENCE_PROJET
DATABASE_PASSWORD=MOT_DE_PASSE
```

Ne jamais ajouter `.env.beta` à Git.

## 2. Lancer la bêta

Sous Windows :

```powershell
cd backend-api
.\run-beta.bat
```

Le frontend et le backend sont disponibles ensemble sur :

```text
http://localhost:8080/
```

Le contrôle de disponibilité est :

```text
http://localhost:8080/api/v1/health/readiness
```

## 3. Installer et authentifier ngrok

Après installation de ngrok :

```powershell
ngrok config add-authtoken "TON_AUTHTOKEN"
```

Le jeton ngrok ne doit jamais être versionné.

## 4. Ouvrir le tunnel

Dans un second terminal :

```powershell
ngrok http 8080
```

Partager l'adresse HTTPS `*.ngrok-free.app` affichée par ngrok.

## 5. Ordre de démarrage quotidien

1. Démarrer le PC et vérifier qu'il ne se met pas en veille.
2. Lancer `backend-api/run-beta.bat`.
3. Attendre le message `Started AchabitationApplication`.
4. Lancer `ngrok http 8080`.
5. Tester l'URL HTTPS ngrok avant de la transmettre.

## 6. Arrêt

Arrêter ngrok et Spring Boot avec `Ctrl+C` dans leurs terminaux respectifs.
