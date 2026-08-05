# Configuration et environnements

## 1. Convention unique

Le dépôt ne versionne qu'un modèle : `.env.example`. Le fichier réel `.env` se trouve à la racine, est ignoré par Git et sert aux scripts beta ou Docker.

Ne pas créer : `.env.beta`, `.env.prod`, `backend-api/.env`, `infra/.env` ou variantes similaires.

Les fichiers `application*.yml` ne contiennent pas de secrets : ils définissent les profils Spring et restent versionnés.

## 2. Profils

| Profil | Base | Flyway | Hibernate | Mail | Swagger | Usage |
|---|---|---:|---|---:|---:|---|
| défaut | H2 fichier | non | update | non | oui | développement local |
| `beta` | PostgreSQL | oui | validate | non | non | Supabase + ngrok |
| `prod` | PostgreSQL | oui | validate | oui | non | hébergement durable |

## 3. Variables

| Variable | Beta | Prod | Description |
|---|---:|---:|---|
| `DATABASE_URL` | obligatoire | obligatoire | URL JDBC sans user/password |
| `DATABASE_USER` | obligatoire | obligatoire | utilisateur PostgreSQL |
| `DATABASE_PASSWORD` | obligatoire | obligatoire | mot de passe PostgreSQL |
| `PORT` | facultative | facultative | port HTTP, défaut 8080 |
| `AUTH_COOKIE_SECURE` | défaut true | défaut true | cookie HTTPS uniquement |
| `AUTH_COOKIE_SAME_SITE` | défaut Strict | défaut Strict | Strict, Lax ou None |
| `AUTH_COOKIE_MAX_AGE_DAYS` | défaut 30 | défaut 30 | durée session cookie |
| `CORS_ALLOWED_ORIGINS` | facultative | obligatoire | origines séparées par virgule |
| `APP_PUBLIC_URL` | facultative | obligatoire | URL HTTPS publique |
| `SMTP_HOST` | non utilisée | obligatoire | serveur SMTP |
| `SMTP_PORT` | non utilisée | défaut 587 | port SMTP |
| `SMTP_USERNAME` | non utilisée | obligatoire | compte SMTP |
| `SMTP_PASSWORD` | non utilisée | obligatoire | secret SMTP |
| `MAIL_FROM` | non utilisée | obligatoire | expéditeur valide |
| `ACHABITATION_API_BASE_URL` | build Android | build Android | URL publique de l'API |

## 4. Exemple Supabase Session pooler

```env
DATABASE_URL=jdbc:postgresql://aws-0-eu-west-1.pooler.supabase.com:5432/postgres?sslmode=require
DATABASE_USER=postgres.abcdefghijklmnopqrst
DATABASE_PASSWORD=secret
PORT=8080
AUTH_COOKIE_SECURE=true
AUTH_COOKIE_SAME_SITE=Strict
AUTH_COOKIE_MAX_AGE_DAYS=30
```

La référence projet est la partie visible dans `https://REFERENCE.supabase.co`. L'hôte doit être copié depuis **Connect → Session pooler**. La base standard est `postgres`.

Incorrect :

```env
DATABASE_URL=jdbc:postgresql://postgres:secret@db.reference.supabase.co:5432/postgres
```

Correct : URL, utilisateur et mot de passe séparés.

## 5. Scripts beta

`run-beta.ps1` et `run-beta.sh` :

- recherchent `../.env` depuis `backend-api` ;
- effacent dans le processus enfant les anciennes variables connues ;
- n'importent que la liste blanche beta ;
- vérifient les placeholders ;
- forcent `SPRING_PROFILES_ACTIVE=beta` ;
- lancent Maven Wrapper.

Ils ne suppriment pas les variables persistantes du compte Windows : ils garantissent seulement qu'elles ne contaminent pas ce lancement.

## 6. Docker Compose

`infra/docker-compose.yml` attend un `.env` et lance PostgreSQL 16 et le backend en profil prod. Pour Docker local, adapter :

```env
DATABASE_URL=jdbc:postgresql://postgres:5432/achabitation
DATABASE_USER=achabitation
DATABASE_PASSWORD=mot-de-passe-local
```

Le profil prod exige également les variables CORS, URL publique et SMTP, même pour un essai local conteneurisé. Cela est volontaire pour éviter un faux environnement de production incomplet.

## 7. Priorité Spring

Les variables d'environnement peuvent surcharger `application.yml`. Les plus dangereuses sont :

```text
SPRING_PROFILES_ACTIVE
SPRING_DATASOURCE_URL
SPRING_DATASOURCE_USERNAME
SPRING_DATASOURCE_PASSWORD
SPRING_APPLICATION_JSON
SPRING_CONFIG_LOCATION
```

Utiliser les scripts fournis plutôt que définir manuellement une multitude de variables persistantes.

## 8. Cookies selon l'architecture

### Frontend et API sur la même URL ngrok

```env
AUTH_COOKIE_SECURE=true
AUTH_COOKIE_SAME_SITE=Strict
```

### Frontend et API sur domaines réellement différents

Il faudrait généralement `SameSite=None` avec `Secure=true`, CORS explicite et une stratégie CSRF adaptée. Cette architecture n'est pas recommandée pour la bêta actuelle.

## 9. ProductionConfigurationGuard

En profil prod, le backend refuse de démarrer si :

- une variable obligatoire manque ;
- l'origine CORS contient `*` ;
- l'URL publique n'est pas HTTPS ;
- l'adresse d'expéditeur est invalide ;
- la configuration mail n'est pas complète.

Ce comportement doit être conservé : une erreur au démarrage est préférable à une production silencieusement vulnérable.
