# Corrections CI v3 - 2026-07-07

Cette passe corrige les deux problèmes observés dans les logs `78136314332`.

## Backend - CSRF SPA

Le test `AchabitationApiIntegrationTest.webClientCookieMutationsRequireCsrfToken` échouait avec un `403` alors que le header `X-XSRF-TOKEN` reprenait bien la valeur du cookie `XSRF-TOKEN`.

Cause : Spring Security 6 utilise un gestionnaire CSRF XOR adapté au rendu HTML serveur. Le front web ACHABITATION est une SPA : il lit le token brut depuis le cookie `XSRF-TOKEN` et le renvoie dans le header `X-XSRF-TOKEN`.

Correction : ajout de `SpaCsrfTokenRequestHandler` et branchement dans `SecurityConfig`.

Comportement attendu :

- requête mutante web avec cookie de session mais sans CSRF : `403` ;
- récupération préalable via `GET /api/v1/auth/csrf` ;
- requête mutante web avec cookie `XSRF-TOKEN` et header `X-XSRF-TOKEN` : acceptée ;
- clients natifs/API avec bearer token : non soumis à cette protection CSRF cookie.

## Frontend E2E - installation Playwright

Le job `frontend-e2e-tests` échouait pendant `npx playwright install --with-deps chromium`, avant l'exécution des tests, à cause d'une erreur APT sur des dépôts Microsoft/Azure préinstallés dans l'image GitHub Actions.

Correction : suppression des sources APT Microsoft/Azure instables avant l'installation des dépendances Playwright.
