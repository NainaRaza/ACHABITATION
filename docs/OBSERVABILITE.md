# Observabilité

Cette page décrit les mécanismes d’observabilité applicative et les exigences de production.

## Corrélation des requêtes

Chaque requête HTTP reçoit un identifiant `X-Request-ID` :

- si le client fournit `X-Request-ID`, il est repris ;
- sinon, le backend génère un UUID ;
- la réponse expose le même en-tête ;
- l’identifiant est placé dans le MDC sous la clé `requestId`.

## Logs applicatifs

Le fichier `backend-api/src/main/resources/logback-spring.xml` produit un format homogène incluant :

```text
timestamp, level, app, requestId, thread, logger, message
```

Les logs ne doivent pas contenir de token, mot de passe, RAV détaillé ou donnée financière sensible.

## Health checks applicatifs

```text
GET /api/v1/health
GET /api/v1/health/liveness
GET /api/v1/health/readiness
```

`readiness` vérifie l’accès base de données.

## Actuator

Endpoints techniques attendus :

```text
GET /actuator/health
GET /actuator/prometheus
GET /actuator/metrics
```

En production, ces endpoints doivent être protégés par le réseau, le reverse proxy ou une authentification dédiée.

## Métriques à superviser

- taux de réponses 4xx et 5xx ;
- latence par endpoint ;
- erreurs d’authentification ;
- reset mot de passe ;
- erreurs SMTP ;
- indisponibilité base de données ;
- consommation mémoire et CPU ;
- saturation du pool de connexions.

## Alerting minimum

- backend indisponible ;
- readiness base KO ;
- hausse anormale des erreurs 5xx ;
- échecs SMTP répétés ;
- sauvegarde ou restauration échouée ;
- activité d’authentification anormale.
