# Préparation production

Cette page synthétise les exigences à satisfaire avant une exposition publique.

## Critères bloquants

| Sujet | Exigence |
|---|---|
| HTTPS | Toutes les routes publiques passent par HTTPS. |
| Cookies web | `Secure`, `HttpOnly`, `SameSite` adaptés au domaine cible. |
| CORS | Origines autorisées définies par environnement. |
| Secrets | Aucun secret en dépôt ; rotation documentée. |
| SMTP | Envoi réel testé pour reset mot de passe et vérification email. |
| Base PostgreSQL | Migrations Flyway validées sur base réelle. |
| Backup | Sauvegarde et restauration testées. |
| Monitoring | Alerting sur erreurs 5xx, indisponibilité, base inaccessible et saturation. |
| Rate limiting | Protection effective sur inscription, connexion, reset et vérification email. |
| RGPD | Politique de confidentialité, suppression/anonymisation, export et conservation validés. |

## Android public

Si Android est publié publiquement :

- URL API production HTTPS définitive ;
- signature release hors dépôt ;
- AAB installé et testé ;
- politique de confidentialité Play Store validée ;
- parcours compte disponibles nativement ou via lien web sécurisé.

## Commandes de validation

```bash
cd backend-api && ./mvnw clean test
ACHABITATION_POSTGRES_IT=true ./mvnw test -Dtest=PostgresIntegrationSmokeTest
cd frontend-web && ./run-tests.sh
cd mobile-android && ./gradlew testDebugUnitTest assembleDebug checkReleaseApiBaseUrl
./scripts/validate-all.sh
```

Tests complémentaires à exécuter sur infrastructure cible :

- restauration PostgreSQL ;
- envoi SMTP réel ;
- scan headers HTTPS ;
- test reverse proxy ;
- test AAB signé si Android public ;
- audit accessibilité web.
