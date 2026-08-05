# Documentation ACHABITATION

Cette arborescence est la documentation de référence du projet **ACHABITATION**, figée sur l'état fonctionnel du 5 août 2026. Elle a été conçue pour permettre une passation complète : compréhension du besoin, règles de calcul, architecture, installation, exploitation, maintenance et évolution.

## Statut documentaire

Les documents numérotés ci-dessous constituent la documentation normative. En cas de contradiction :

1. les migrations SQL et le code exécuté font foi pour le comportement actuel ;
2. la présente documentation explique l'intention et le fonctionnement attendu ;
3. les anciens documents déplacés dans [`archive/legacy-2026-08-05/`](archive/legacy-2026-08-05/) sont conservés pour l'historique mais ne sont plus normatifs.

Toute évolution fonctionnelle doit modifier, dans le même commit, le code, les tests et les documents concernés.

## Parcours de lecture conseillé

### Pour reprendre le projet comme responsable fonctionnel

1. [`01_VISION_PERIMETRE.md`](01_VISION_PERIMETRE.md)
2. [`03_SPECIFICATIONS_FONCTIONNELLES.md`](03_SPECIFICATIONS_FONCTIONNELLES.md)
3. [`04_REGLES_METIER_ET_CALCULS.md`](04_REGLES_METIER_ET_CALCULS.md)
4. [`17_GLOSSAIRE.md`](17_GLOSSAIRE.md)
5. [`18_LIMITES_DETTE_TECHNIQUE.md`](18_LIMITES_DETTE_TECHNIQUE.md)

### Pour installer et exploiter la bêta

1. [`02_DEMARRAGE_RAPIDE.md`](02_DEMARRAGE_RAPIDE.md)
2. [`12_CONFIGURATION_ENVIRONNEMENTS.md`](12_CONFIGURATION_ENVIRONNEMENTS.md)
3. [`14_DEPLOIEMENT_EXPLOITATION.md`](14_DEPLOIEMENT_EXPLOITATION.md)
4. [`22_RUNBOOK_INCIDENTS.md`](22_RUNBOOK_INCIDENTS.md)

### Pour reprendre le développement

1. [`05_ARCHITECTURE_TECHNIQUE.md`](05_ARCHITECTURE_TECHNIQUE.md)
2. [`06_MODELE_DE_DONNEES.md`](06_MODELE_DE_DONNEES.md)
3. [`07_API_REST.md`](07_API_REST.md)
4. [`08_BACKEND_SPRING_BOOT.md`](08_BACKEND_SPRING_BOOT.md)
5. [`09_FRONTEND_WEB.md`](09_FRONTEND_WEB.md)
6. [`10_APPLICATION_ANDROID.md`](10_APPLICATION_ANDROID.md)
7. [`13_TESTS_CI_QUALITE.md`](13_TESTS_CI_QUALITE.md)
8. [`15_MAINTENANCE_EVOLUTIONS.md`](15_MAINTENANCE_EVOLUTIONS.md)
9. [`16_INVENTAIRE_CODE.md`](16_INVENTAIRE_CODE.md)
10. [`23_REFERENTIEL_CHAMPS.md`](23_REFERENTIEL_CHAMPS.md)
11. [`24_SCENARIOS_RECETTE.md`](24_SCENARIOS_RECETTE.md)

### Pour auditer la sécurité et la conformité

1. [`11_SECURITE_AUTH_PERMISSIONS.md`](11_SECURITE_AUTH_PERMISSIONS.md)
2. [`21_DONNEES_PERSONNELLES_RGPD.md`](21_DONNEES_PERSONNELLES_RGPD.md)
3. [`18_LIMITES_DETTE_TECHNIQUE.md`](18_LIMITES_DETTE_TECHNIQUE.md)
4. [`20_CHECKLIST_PASSATION.md`](20_CHECKLIST_PASSATION.md)

## Index complet

| Document | Objet |
|---|---|
| [`MANUEL_PROJET_COMPLET.md`](MANUEL_PROJET_COMPLET.md) | Synthèse de passation et carte générale du système |
| [`01_VISION_PERIMETRE.md`](01_VISION_PERIMETRE.md) | Finalité, acteurs, périmètre et hors-périmètre |
| [`02_DEMARRAGE_RAPIDE.md`](02_DEMARRAGE_RAPIDE.md) | Installation et premier lancement vérifiable |
| [`03_SPECIFICATIONS_FONCTIONNELLES.md`](03_SPECIFICATIONS_FONCTIONNELLES.md) | Fonctionnalités, parcours et critères d'acceptation |
| [`04_REGLES_METIER_ET_CALCULS.md`](04_REGLES_METIER_ET_CALCULS.md) | Répartition RAV, nuitées, contraintes, arrondis et soldes |
| [`05_ARCHITECTURE_TECHNIQUE.md`](05_ARCHITECTURE_TECHNIQUE.md) | Composants, flux, couches et décisions structurantes |
| [`06_MODELE_DE_DONNEES.md`](06_MODELE_DE_DONNEES.md) | Schéma relationnel, tables, contraintes et migrations |
| [`07_API_REST.md`](07_API_REST.md) | Contrat des 43 routes REST, authentification et erreurs |
| [`08_BACKEND_SPRING_BOOT.md`](08_BACKEND_SPRING_BOOT.md) | Organisation Java, services et points d'extension |
| [`09_FRONTEND_WEB.md`](09_FRONTEND_WEB.md) | Architecture modulaire, état, appels API et UX web |
| [`10_APPLICATION_ANDROID.md`](10_APPLICATION_ANDROID.md) | Architecture Kotlin/Compose, stockage et écrans |
| [`11_SECURITE_AUTH_PERMISSIONS.md`](11_SECURITE_AUTH_PERMISSIONS.md) | Sessions, CSRF, CORS, rôles, secrets et menaces |
| [`12_CONFIGURATION_ENVIRONNEMENTS.md`](12_CONFIGURATION_ENVIRONNEMENTS.md) | Profils Spring, `.env`, Supabase, ngrok et variables |
| [`13_TESTS_CI_QUALITE.md`](13_TESTS_CI_QUALITE.md) | Stratégie de tests, GitHub Actions et contrôles qualité |
| [`14_DEPLOIEMENT_EXPLOITATION.md`](14_DEPLOIEMENT_EXPLOITATION.md) | Bêta PC/ngrok, Docker, sauvegardes et supervision |
| [`15_MAINTENANCE_EVOLUTIONS.md`](15_MAINTENANCE_EVOLUTIONS.md) | Méthode de modification sûre et recettes d'évolution |
| [`16_INVENTAIRE_CODE.md`](16_INVENTAIRE_CODE.md) | Inventaire commenté des fichiers et classes |
| [`17_GLOSSAIRE.md`](17_GLOSSAIRE.md) | Vocabulaire fonctionnel et technique |
| [`18_LIMITES_DETTE_TECHNIQUE.md`](18_LIMITES_DETTE_TECHNIQUE.md) | Limites connues et risques résiduels |
| [`19_DESKTOP_LEGACY_IOS.md`](19_DESKTOP_LEGACY_IOS.md) | Statut du client Swing et du dossier iOS |
| [`20_CHECKLIST_PASSATION.md`](20_CHECKLIST_PASSATION.md) | Vérifications de remise du projet |
| [`21_DONNEES_PERSONNELLES_RGPD.md`](21_DONNEES_PERSONNELLES_RGPD.md) | Données traitées, export, anonymisation et obligations |
| [`22_RUNBOOK_INCIDENTS.md`](22_RUNBOOK_INCIDENTS.md) | Diagnostic et procédures d'incident |
| [`23_REFERENTIEL_CHAMPS.md`](23_REFERENTIEL_CHAMPS.md) | Dictionnaire exhaustif des champs API et métier |
| [`24_SCENARIOS_RECETTE.md`](24_SCENARIOS_RECETTE.md) | Recette manuelle de référence et résultats attendus |

## Conventions documentaires

- Les chemins sont relatifs à la racine du dépôt.
- Les commandes Unix sont indiquées avec `./script.sh`; leurs équivalents Windows utilisent `.bat` ou PowerShell.
- Les exemples de secrets utilisent des placeholders et ne doivent jamais être copiés tels quels en production.
- « Backend » désigne `backend-api/`; « web » désigne `frontend-web/`; « Android » désigne `mobile-android/`.
