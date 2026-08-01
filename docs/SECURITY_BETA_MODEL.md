# Modèle de sécurité

Cette page décrit le modèle de sécurité applicatif. Les exigences d’exploitation publique sont listées dans `docs/PRODUCTION_READINESS.md`.

## Authentification

L’authentification utilise une session opaque. Le backend stocke uniquement le hash du token de session.

Flux web :

1. l’utilisateur crée un compte ou se connecte ;
2. le backend génère un token brut aléatoire ;
3. le backend écrit `ACHABITATION_SESSION` en cookie `HttpOnly` ;
4. si le client envoie `X-Achabitation-Client: web`, le champ `accessToken` est masqué dans la réponse JSON ;
5. les requêtes mutantes utilisent le cookie de session et le jeton CSRF `XSRF-TOKEN` / `X-XSRF-TOKEN`.

Flux Android, scripts et clients non navigateur :

```http
Authorization: Bearer <accessToken>
```

Le filtre accepte également `X-Session-Token` pour compatibilité, mais les nouveaux clients doivent utiliser le cookie web ou le header Bearer selon leur contexte.

## Stockage du token

Côté backend :

```text
app_user.session_token_hash
app_user.session_token_issued_at
```

Côté web : le token brut n’est pas stocké dans `localStorage`.

Côté Android : le token et les informations de session sont stockés via `EncryptedSharedPreferences`.

## Durée de validité

Une session est valide pendant 30 jours à partir de `session_token_issued_at`. Cette valeur doit être externalisée par configuration pour une production publique.

## Routes publiques

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
GET  /api/v1/health/**
GET  /h2-console/** en développement local
```

Toutes les autres routes `/api/v1/**` exigent une authentification.

## Logout

```http
POST /api/v1/auth/logout
```

Le logout supprime le hash de session côté serveur. Les clients doivent appeler cet endpoint avant de nettoyer leur état local.

## Rate limiting

`LoginRateLimiter` protège `register` et `login` :

```text
12 tentatives par IP et par action sur 10 minutes
```

Cette protection est en mémoire. Une production multi-instance doit utiliser une protection distribuée ou edge.

## Autorisations métier

Rôles de voyage :

```text
OWNER
ADMIN
PARTICIPANT
READ_ONLY
```

Règles :

- lecture pour les membres ;
- écriture pour `OWNER`, `ADMIN` et `PARTICIPANT` ;
- administration pour `OWNER` et `ADMIN` ;
- lecture seule pour `READ_ONLY`.

Le backend vérifie l’appartenance au voyage, l’appartenance des personnes et dépenses au voyage, l’unicité des liaisons compte/personne et l’interdiction de reprendre une personne liée à un autre compte.

## Confidentialité du RAV

Si `livingRestPublic=false`, les autres membres reçoivent :

```text
livingRest = null
livingRestHidden = true
```

Le backend conserve le RAV réel pour les calculs. L’interface doit préciser que le montant n’est pas affiché directement, mais peut parfois être inféré indirectement via les soldes.

## CORS

Origines autorisées en développement :

```text
http://localhost:5173
http://127.0.0.1:5173
```

Le header `Content-Disposition` est exposé pour permettre les exports CSV côté web.

## Android

La variante debug autorise le HTTP local pour `10.0.2.2`, `localhost` et `127.0.0.1`.

La variante release définit `usesCleartextTraffic=false` et refuse les URL `http://`.

## Limites connues

- Pas de refresh token.
- Rotation avancée de session limitée.
- Rate limiting non distribué.
- CORS à externaliser par environnement.
- Durée de session à externaliser.
- Logs de sécurité à structurer pour une exploitation publique.
