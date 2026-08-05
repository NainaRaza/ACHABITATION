# Démarrage rapide

## 1. Prérequis

| Composant | Version ou exigence |
|---|---|
| Java | JDK 21 |
| Git | Version récente |
| Node.js | 22 recommandé pour les contrôles frontend |
| Android Studio | Pour le client Android |
| Docker | Facultatif, nécessaire au mode conteneurisé |
| ngrok | Facultatif, nécessaire à la bêta publique depuis le PC |
| PostgreSQL Supabase | Nécessaire au profil `beta` |

Vérifications :

```bash
java -version
git --version
node --version
npm --version
```

## 2. Premier lancement local avec H2

Ce mode ne nécessite ni `.env`, ni Supabase.

```bash
git clone URL_DU_DEPOT
cd ACHABITATION/backend-api
./mvnw spring-boot:run
```

Sous Windows :

```bat
cd ACHABITATION\backend-api
mvnw.cmd spring-boot:run
```

Contrôles :

- application web intégrée : `http://localhost:8080/` ;
- API : `http://localhost:8080/api/v1` ;
- santé : `http://localhost:8080/api/v1/health` ;
- readiness : `http://localhost:8080/api/v1/health/readiness` ;
- Swagger local : `http://localhost:8080/swagger-ui.html` ;
- console H2 : `http://localhost:8080/h2-console`.

Connexion H2 :

```text
JDBC URL : jdbc:h2:file:./data/achabitation;AUTO_SERVER=TRUE;MODE=PostgreSQL
User     : sa
Password : vide
```

## 3. Lancer le web séparément

Utile pour développer le frontend avec rechargement manuel :

```bash
cd frontend-web
./run-web.sh
```

Sous Windows :

```bat
cd frontend-web
run-web.bat
```

Ouvrir `http://localhost:5173`. Lorsque le web tourne sur le port 5173, il appelle automatiquement `http://localhost:8080/api/v1`.

## 4. Lancer la bêta avec Supabase

Depuis la racine :

```bash
cp .env.example .env
```

Sous Windows, copier `.env.example` et renommer la copie `.env`.

Dans Supabase, ouvrir **Connect**, sélectionner **Session pooler**, puis reporter séparément l'hôte, l'utilisateur et le mot de passe :

```env
DATABASE_URL=jdbc:postgresql://aws-0-REGION.pooler.supabase.com:5432/postgres?sslmode=require
DATABASE_USER=postgres.REFERENCE_PROJET
DATABASE_PASSWORD=MOT_DE_PASSE_REEL
PORT=8080
AUTH_COOKIE_SECURE=true
AUTH_COOKIE_SAME_SITE=Strict
AUTH_COOKIE_MAX_AGE_DAYS=30
```

Ne pas placer `postgres:motdepasse@` dans `DATABASE_URL`.

Lancer :

```bash
cd backend-api
./run-beta.sh
```

Sous Windows :

```bat
cd backend-api
run-beta.bat
```

Le script :

- charge uniquement le `.env` de la racine ;
- neutralise les anciennes variables Spring/Supabase héritées pour ce processus ;
- refuse les placeholders et les URL JDBC mal formées ;
- active le profil `beta` ;
- masque le mot de passe à l'écran.

Le lancement réussi contient notamment :

```text
The following 1 profile is active: "beta"
HikariPool-1 - Start completed
Successfully applied ... migrations
Started AchabitationApplication
```

## 5. Exposer la bêta avec ngrok

Dans un autre terminal :

```bash
ngrok config add-authtoken VOTRE_TOKEN
ngrok http 8080
```

Transmettre l'URL HTTPS affichée, par exemple `https://xxxxx.ngrok-free.app`. Le frontend et l'API sont servis sous la même origine, ce qui permet de conserver `SameSite=Strict`.

## 6. Lancer Android

Ouvrir `mobile-android/` dans Android Studio ou exécuter :

```bash
cd mobile-android
./gradlew testDebugUnitTest assembleDebug
```

Sous Windows :

```bat
cd mobile-android
gradlew.bat testDebugUnitTest assembleDebug
```

Sur émulateur, le debug utilise `http://10.0.2.2:8080/api/v1`. Pour tester via ngrok ou sur téléphone, modifier l'URL dans l'écran de configuration. Une build release refuse une URL non HTTPS ou locale.

## 7. Lancer tous les contrôles

```bash
./scripts/validate-all.sh
```

Sous PowerShell :

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\validate-all.ps1
```

## 8. Erreurs initiales fréquentes

| Erreur | Cause | Correction |
|---|---|---|
| `UnknownHostException: HOST...` | Placeholder non remplacé | Copier le host réel du Session pooler |
| `database "DATABASE" does not exist` | Nom de base placeholder | Utiliser `/postgres` |
| `password authentication failed` | Mot de passe ou utilisateur incorrect | Réinitialiser le mot de passe et recopier `postgres.REFERENCE` |
| `Connection timed out` avec host `db....supabase.co` | Connexion directe IPv6 non accessible | Utiliser le Session pooler IPv4 |
| Port 8080 occupé | Ancien backend encore actif | Arrêter le processus ou changer `PORT` |
| Cookie de session absent via HTTP | `AUTH_COOKIE_SECURE=true` | En local H2 utiliser le profil par défaut ; en bêta utiliser HTTPS ngrok |
| Page ngrok indisponible | backend ou tunnel arrêté | Garder les deux processus actifs |
