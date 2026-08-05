# Configuration des environnements

ACHABITATION utilise une convention unique : **un seul fichier local `.env` à la racine**, créé à partir de `.env.example`.

Aucun autre fichier `.env.beta`, `.env.prod` ou fichier d'environnement dans `backend-api/` n'est nécessaire.

## 1. Développement local

Le lancement local par défaut utilise H2 et ne nécessite aucune variable d'environnement :

```bash
cd backend-api
./mvnw spring-boot:run
```

Sous Windows :

```bat
cd backend-api
mvnw.cmd spring-boot:run
```

Configuration utilisée :

```text
Profil Spring : default
Base          : H2 locale dans backend-api/data/
Frontend      : http://localhost:5173 ou servi par Spring Boot sur le port 8080
```

Ne crée pas de `.env` pour ce mode.

## 2. Bêta privée avec Supabase et ngrok

À la racine du dépôt :

```bash
cp .env.example .env
```

Sous PowerShell :

```powershell
Copy-Item .env.example .env
```

Dans `.env`, renseigner au minimum :

```env
DATABASE_URL=jdbc:postgresql://HOST_POOLER_SUPABASE:5432/postgres?sslmode=require
DATABASE_USER=postgres.REFERENCE_PROJET
DATABASE_PASSWORD=MOT_DE_PASSE_POSTGRESQL
PORT=8080
AUTH_COOKIE_SECURE=true
AUTH_COOKIE_SAME_SITE=Strict
AUTH_COOKIE_MAX_AGE_DAYS=30
```

L'URL JDBC ne doit contenir ni utilisateur ni mot de passe. Ces valeurs restent séparées dans `DATABASE_USER` et `DATABASE_PASSWORD`.

Lancer ensuite :

```bash
cd backend-api
./run-beta.sh
```

Sous Windows :

```bat
cd backend-api
run-beta.bat
```

Les scripts :

- chargent uniquement le fichier racine `.env` ;
- imposent le profil Spring `beta` ;
- neutralisent les anciennes variables Spring/Supabase héritées du PC ;
- refusent une URL JDBC contenant des identifiants ;
- n'affichent jamais le mot de passe.

## 3. Production Docker

Le même fichier `.env` est utilisé, avec toutes les variables de production renseignées :

```env
DATABASE_URL=jdbc:postgresql://postgres:5432/achabitation
DATABASE_USER=achabitation
DATABASE_PASSWORD=MOT_DE_PASSE_FORT
PORT=8080
CORS_ALLOWED_ORIGINS=https://app.example.com
APP_PUBLIC_URL=https://app.example.com
AUTH_COOKIE_SECURE=true
AUTH_COOKIE_SAME_SITE=Strict
AUTH_COOKIE_MAX_AGE_DAYS=30
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USERNAME=UTILISATEUR_SMTP
SMTP_PASSWORD=MOT_DE_PASSE_SMTP
MAIL_FROM=no-reply@example.com
```

Commande explicite :

```bash
docker compose --env-file .env -f infra/docker-compose.yml up --build
```

Le fichier Compose impose lui-même le profil Spring `prod`. Il ne dépend donc pas d'une variable `SPRING_PROFILES_ACTIVE` présente sur le PC.

## 4. Variables qui ne doivent pas être utilisées

Pour l'architecture actuelle, ne configure pas :

```text
SUPABASE_URL
SUPABASE_PUBLISHABLE_KEY
SUPABASE_SECRET_KEY
SUPABASE_JWKS_URL
NEXT_PUBLIC_SUPABASE_*
```

ACHABITATION n'utilise pas Supabase Auth ni le client JavaScript Supabase. Supabase sert uniquement de PostgreSQL managé.

Évite également de définir manuellement les variables suivantes dans Windows :

```text
SPRING_DATASOURCE_URL
SPRING_DATASOURCE_USERNAME
SPRING_DATASOURCE_PASSWORD
SPRING_PROFILES_ACTIVE
```

Le script bêta les neutralise, mais conserver des variables globales rend les autres lancements difficiles à comprendre.

## 5. Règles de sécurité

- `.env` ne doit jamais être commité ni envoyé avec une archive du projet.
- Les journaux `*.log`, bases H2 locales, dossiers `target/`, `build/`, `node_modules/` et `local.properties` ne doivent pas être archivés.
- Une clé ou un mot de passe exposé dans un log doit être renouvelé.
- Ne lance pas Maven avec `-X` lorsque des secrets sont présents dans l'environnement : Maven peut afficher toutes les variables.
- Exécute `scripts/security-scan.sh` ou `scripts/security-scan.ps1` avant chaque publication.
