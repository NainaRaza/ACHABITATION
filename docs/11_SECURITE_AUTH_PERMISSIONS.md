# Sécurité, authentification et permissions

## 1. Modèle d'authentification

Le système utilise des jetons opaques aléatoires : 32 octets générés avec un générateur cryptographiquement sûr, encodés en Base64 URL sans padding. La base ne stocke que leur hash SHA-256.

Une session contient l'utilisateur, l'appareil, les dates d'activité et d'expiration, une révocation éventuelle, un user-agent tronqué et une indication IP.

## 2. Transport selon le client

### Web

- cookie `ACHABITATION_SESSION` ;
- `HttpOnly` ;
- `Secure` en beta/prod ;
- `SameSite` configurable, `Strict` pour la bêta même origine ;
- token CSRF dans `XSRF-TOKEN`, renvoyé en `X-XSRF-TOKEN`.

### Android et API

- `Authorization: Bearer` prioritaire ;
- ou `X-Session-Token` ;
- pas de CSRF car le navigateur ne joint pas automatiquement ce jeton.

## 3. Chaîne Spring Security

- politique stateless ;
- filtre d'authentification par token avant les contrôles d'accès ;
- endpoints d'authentification et santé publics ;
- autres routes authentifiées ;
- autorisation métier complétée dans les services ;
- gestion structurée des 401/403.

## 4. CSRF

`CookieAuthenticatedCsrfMatcher` exige le CSRF uniquement pour les méthodes non sûres lorsque l'authentification provient du cookie. Les endpoints register/login/reset/vérification sont exclus. Le handler SPA garantit que le token est lisible par le JavaScript, tandis que la session reste HttpOnly.

## 5. CORS

Les origines sont explicites. Avec `allowCredentials=true`, le joker `*` est interdit. Méthodes autorisées : GET, POST, PUT, PATCH, DELETE, OPTIONS. En-têtes prévus : Authorization, X-Session-Token, Content-Type, X-Request-ID, X-XSRF-TOKEN et X-Achabitation-Client.

En bêta ngrok même origine, CORS n'intervient normalement pas pour le web embarqué.

## 6. Rôles

| Action | OWNER | ADMIN | PARTICIPANT | READ_ONLY |
|---|---:|---:|---:|---:|
| Lire le voyage | oui | oui | oui | oui |
| Créer/modifier une dépense | oui | oui | oui | non |
| Supprimer une dépense | oui | oui | oui | non |
| Créer sa personne liée | oui | oui | oui | non |
| Créer/modifier un guest | oui | oui | non | non |
| Désactiver un guest | oui | oui | non | non |
| Modifier les contraintes voyage | oui | oui | non | non |
| Gérer invitations | oui | oui | non | non |
| Lire audit complet | oui | oui | non | non |
| Voir tous les soldes | oui | oui | non | non |

Le propriétaire d'une personne liée peut modifier son propre profil financier même sans rôle admin. Un guest non lié ne peut être modifié que par un administrateur.

## 7. Confidentialité du RAV

`livingRestPublic=false` masque le RAV et les postes avancés aux autres utilisateurs. Le contrôle est réalisé au mapping de réponse, pas seulement dans l'interface. Les permissions d'administration ne donnent pas automatiquement le droit de lire un profil lié privé.

## 8. Mots de passe et tokens temporaires

- mot de passe : BCrypt, minimum 8 caractères ;
- vérification d'e-mail : token expirant après 24 heures ;
- reset de mot de passe : token expirant après 30 minutes ;
- un token utilisé ne peut pas être réutilisé ;
- une modification de mot de passe doit invalider ou faire tourner les sessions selon le service et les tests associés.

## 9. Limitation de tentatives

`LoginRateLimiter` autorise au maximum 12 tentatives par fenêtre de 10 minutes, par action et adresse IP. Il utilise la première valeur de `X-Forwarded-For` lorsque présente.

Limites : stockage mémoire, réinitialisation au redémarrage, absence de partage entre instances et confiance dans l'en-tête du proxy. Une production multi-instance doit migrer vers Redis ou un composant de passerelle.

## 10. En-têtes de sécurité

- HSTS en contexte sécurisé ;
- CSP : `default-src 'self'; frame-ancestors 'none'; object-src 'none'` ;
- politique de referrer ;
- protection contre l'encadrement, avec exception contrôlée pour la console H2 locale.

## 11. Secrets

Secrets possibles : mot de passe PostgreSQL, SMTP, authtoken ngrok, clés de signature Android, variables d'hébergement. Règles :

- uniquement dans `.env` local ou gestionnaire de secrets ;
- `.env` ignoré par Git ;
- aucune clé Supabase API requise pour l'architecture actuelle ;
- aucune valeur secrète dans le frontend ou l'APK ;
- rotation immédiate après exposition ;
- ne jamais envoyer un log Maven `-X` brut.

Le scanner `scripts/security-scan.*` recherche notamment `.env`, journaux suivis, clés `sb_secret_`, URL npm internes et identifiants intégrés dans JDBC. Il complète mais ne remplace pas un scanner de secrets historique.

## 12. Menaces résiduelles de la bêta

- URL ngrok publiquement accessible ;
- PC personnel comme serveur ;
- risque d'indisponibilité et de compromission locale ;
- rate limiting non distribué ;
- absence de WAF dédié ;
- utilisateurs de confiance mais navigateur et réseau non fiables ;
- données financières sensibles en base.

Mesures minimales : mises à jour du PC, compte Windows non administrateur pour le service, pare-feu actif, aucun port box ouvert, disque chiffré, mot de passe Supabase fort, sauvegardes, authentification obligatoire et surveillance des logs.
