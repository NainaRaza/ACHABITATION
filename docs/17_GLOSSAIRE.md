# Glossaire

| Terme | Définition |
|---|---|
| ACHABITATION | Application de partage de dépenses au reste à vivre |
| RAV | Reste à vivre utilisé comme poids contributif |
| RAV avancé | RAV calculé à partir des revenus et charges détaillées |
| Mode moyenne | Utilisation de la moyenne des RAV éligibles plutôt qu'une valeur personnelle |
| Voyage | Conteneur fonctionnel des membres, personnes, dépenses et contraintes |
| Membre | Compte utilisateur ayant un rôle dans un voyage |
| Personne | Entité comptable participant aux dépenses |
| Guest | Personne non liée à un compte |
| Personne liée | Personne associée à un compte utilisateur |
| Présence | Période pendant laquelle une personne participe au voyage |
| Nuitée | Nombre de jours entre les bornes d'une présence |
| Dépense datée | Dépense répartie entre les personnes présentes à sa date (`NORMAL`) |
| Dépense globale | Dépense répartie entre toutes les personnes actives (`GLOBAL`) |
| Dépense de séjour | Dépense pondérée par RAV et nuitées (`STAY`) |
| Mode avancé | Sélection manuelle des personnes concernées par une dépense |
| Contrainte intégrée | Végétarien ou sans alcool |
| Contrainte personnalisée | Exclusion nommée définie pour un voyage |
| Sous-montant | Partie du total affectée à viande, alcool ou contrainte |
| Payeur | Personne ayant avancé la dépense |
| Total dû | Somme des parts attribuées à une personne |
| Solde | Total payé moins total dû |
| Règlement | Virement suggéré d'un débiteur vers un créancier |
| Devise de référence | Devise dans laquelle le voyage est consolidé |
| Taux de conversion | Multiplicateur de la devise de dépense vers la devise du voyage |
| OWNER | Propriétaire du voyage |
| ADMIN | Administrateur du voyage |
| PARTICIPANT | Membre autorisé à gérer les dépenses |
| READ_ONLY | Membre en lecture seule |
| Session opaque | Jeton aléatoire révocable, dont seul le hash est stocké |
| CSRF | Attaque utilisant automatiquement les cookies d'un navigateur ; contrée par un token |
| CORS | Politique navigateur contrôlant les requêtes entre origines |
| Flyway | Outil de versionnement du schéma PostgreSQL |
| H2 | Base embarquée utilisée en développement local |
| Supabase | Fournisseur PostgreSQL utilisé pour la bêta, sans Supabase Auth |
| ngrok | Tunnel HTTPS public vers le port local du backend |
| Readiness | Capacité du service à traiter des requêtes, base comprise |
| Liveness | Indication que le processus est vivant |
| Audit | Journal fonctionnel des actions structurantes |
| Anonymisation | Remplacement des données identifiantes sans supprimer les écritures comptables |
| DTO | Objet du contrat HTTP d'entrée ou sortie |
| Entity | Objet JPA persisté en base |
| Domaine | Modèles et calculs métier indépendants de l'infrastructure |
