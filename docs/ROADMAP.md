# Roadmap technique

Cette roadmap liste les améliorations non bloquantes pour la bêta privée et les prérequis avant exposition publique.

## Priorité haute

| Sujet | Objectif |
|---|---|
| Rate limiting distribué | Remplacer le rate limiting mémoire par une solution compatible multi-instance ou edge contrôlé. |
| Reverse proxy et IP client | Ne faire confiance aux headers `X-Forwarded-*` que derrière un proxy maîtrisé. |
| SMTP réel | Configurer et tester le reset mot de passe et la vérification email avec le fournisseur cible. |
| Backup restauré | Exécuter une restauration PostgreSQL complète sur un environnement de test. |
| Secrets | Externaliser les secrets via l’environnement ou un gestionnaire dédié. |
| Monitoring | Brancher métriques, logs centralisés et alerting. |

## Priorité moyenne

| Sujet | Objectif |
|---|---|
| Services backend | Découper progressivement `TripService`, `PersonService` et `ExpenseService`. |
| Tests métier | Ajouter des cas limites sur contraintes personnalisées, présence partielle, devises, arrondis et RAV. |
| Android | Ajouter des tests ViewModel et tests UI Compose sur les parcours critiques. |
| Accessibilité web | Réaliser un audit clavier/contrastes/labels sur les parcours principaux. |
| Documentation API | Exporter un contrat OpenAPI versionné lors des releases stables. |

## Priorité basse

| Sujet | Objectif |
|---|---|
| iOS | Créer un client natif ou documenter explicitement l’absence de client iOS. |
| Exports enrichis | Ajouter filtres, formats supplémentaires ou métadonnées selon besoin produit. |
| Mode hors ligne Android | Prévoir cache local et synchronisation si l’usage mobile le justifie. |
