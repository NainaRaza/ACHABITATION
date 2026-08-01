# Checklist production publique

Cette checklist synthétise les points à valider avant une ouverture publique.

## Backend et API

| Sujet | Exigence |
|---|---|
| Tests backend | `./mvnw clean test` vert. |
| Tests PostgreSQL | Test d’intégration exécuté contre PostgreSQL réel ou Testcontainers. |
| Erreurs API | Pas de détails techniques exposés au client ; `requestId` présent. |
| OpenAPI | Contrat exporté depuis le code compilé pour la version publiée. |
| Migrations | Flyway validé sur base cible. |

## Sécurité

| Sujet | Exigence |
|---|---|
| HTTPS | Obligatoire sur tous les endpoints publics. |
| Sessions web | Cookie `HttpOnly`, `Secure`, `SameSite` adapté au domaine cible. |
| CSRF | Requêtes mutantes web protégées. |
| CORS | Origines autorisées configurées par environnement. |
| Rate limiting | Protection effective sur inscription, login, reset et vérification email. |
| Secrets | Aucun secret en dépôt ; rotation documentée. |
| SMTP | Envoi réel testé. |

## Données et RGPD

| Sujet | Exigence |
|---|---|
| Export compte | Export disponible et testé. |
| Suppression/anonymisation | Comportement validé fonctionnellement et juridiquement. |
| RAV | Affichage et inférences expliqués à l’utilisateur. |
| Logs | Durée de conservation définie. |
| Sauvegardes | Sauvegarde et restauration testées. |

## Clients

| Sujet | Exigence |
|---|---|
| Web | Tests rapides et E2E sur parcours critiques. |
| Android | `testDebugUnitTest`, `assembleDebug` et contrôle URL release verts. |
| Android public | AAB signé, URL HTTPS définitive, politique Play Store validée. |
| Accessibilité | Audit web réalisé sur les parcours principaux. |

## Exploitation

| Sujet | Exigence |
|---|---|
| Logs | Centralisation disponible. |
| Métriques | Prometheus ou équivalent branché. |
| Alerting | Alertes configurées sur disponibilité, erreurs et base. |
| Rollback | Procédure documentée et testée. |
| Incident | Procédure d’incident disponible. |

## Commandes de preuve

```bash
cd backend-api && ./mvnw clean test
ACHABITATION_POSTGRES_IT=true ./mvnw test -Dtest=PostgresIntegrationSmokeTest
cd frontend-web && ./run-tests.sh
cd mobile-android && ./gradlew testDebugUnitTest assembleDebug checkReleaseApiBaseUrl
./scripts/validate-all.sh
```
