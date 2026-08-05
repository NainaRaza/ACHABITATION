# Manuel complet de passation

## 1. Résumé exécutif

ACHABITATION est une application de partage de dépenses pour des voyages ou séjours collectifs. Sa spécificité est de ne pas se limiter à une division égale : elle répartit les dépenses selon le **reste à vivre** des participant·es, leurs périodes de présence, leurs contraintes de consommation et, pour les dépenses de séjour, leur nombre de nuitées.

Le produit comprend :

- une API REST Spring Boot qui porte l'authentification, les autorisations, la persistance et le calcul métier ;
- un frontend web statique en JavaScript natif, également embarqué dans le JAR Spring Boot ;
- une application Android Kotlin/Jetpack Compose ;
- un client Swing historique conservé comme référence, sans vocation à devenir le client principal ;
- PostgreSQL en bêta/production, H2 pour le développement local ;
- Flyway pour les migrations PostgreSQL ;
- GitHub Actions pour les tests backend, frontend, Android et sécurité.

## 2. Architecture opérationnelle actuelle

Pour la bêta privée, l'architecture cible est :

```mermaid
flowchart LR
    U[Environ 20 bêta-testeur·euses] -->|HTTPS| N[Adresse ngrok]
    N -->|Tunnel| B[PC personnel - Spring Boot :8080]
    B --> W[Frontend web embarqué]
    B --> A[API /api/v1]
    A --> S[(PostgreSQL Supabase)]
    M[Application Android] -->|HTTPS/Bearer| N
    G[GitHub] --> CI[GitHub Actions]
    G --> P[GitHub Pages facultatif]
```

Supabase est utilisé **uniquement comme PostgreSQL managé**. Supabase Auth, PostgREST et les Edge Functions ne font pas partie de l'architecture retenue.

## 3. Sources d'autorité

- Calcul métier : `backend-api/src/main/java/fr/achabitation/domain/BalanceCalculator.java`.
- Orchestration des dépenses : `backend-api/src/main/java/fr/achabitation/application/ExpenseService.java`.
- Schéma PostgreSQL : `backend-api/src/main/resources/db/migration/`.
- Contrat HTTP : contrôleurs dans `backend-api/src/main/java/fr/achabitation/api/controller/` et DTO dans `api/dto/`.
- Rôles et autorisations : `AuthorizationService`, `SecurityConfig` et services applicatifs.
- Interface web : `frontend-web/`.
- Interface Android : `mobile-android/app/src/main/java/fr/achabitation/mobile/`.

## 4. Capacités fonctionnelles livrées

- création, connexion, déconnexion et gestion de plusieurs sessions ;
- profil financier et contraintes personnelles ;
- création de plusieurs voyages ;
- rôles propriétaire, administrateur, participant et lecture seule ;
- invitations révocables et expirables ;
- personnes invitées ou liées à un compte ;
- périodes de présence multiples ;
- dépenses datées, globales et de séjour ;
- répartition au RAV, RAV moyen et RAV avancé ;
- exclusions viande, alcool et contraintes personnalisées ;
- mode avancé avec sélection manuelle des participant·es ;
- conversion monétaire vers la devise de référence du voyage ;
- soldes et remboursements suggérés ;
- exports CSV ;
- audit des actions importantes ;
- export des données du compte et anonymisation du compte ;
- health checks et identifiant de corrélation des requêtes.

## 5. Démarrage minimal

Développement local sans PostgreSQL :

```bash
cd backend-api
./mvnw spring-boot:run
```

Bêta Supabase :

```bash
cp .env.example .env
# renseigner DATABASE_URL, DATABASE_USER, DATABASE_PASSWORD
cd backend-api
./run-beta.sh
```

Sous Windows : copier `.env.example` vers `.env`, puis lancer `backend-api\run-beta.bat`.

Publication temporaire :

```bash
ngrok http 8080
```

La procédure complète se trouve dans [`02_DEMARRAGE_RAPIDE.md`](02_DEMARRAGE_RAPIDE.md) et [`14_DEPLOIEMENT_EXPLOITATION.md`](14_DEPLOIEMENT_EXPLOITATION.md). Le dictionnaire de données d’interface est dans [`23_REFERENTIEL_CHAMPS.md`](23_REFERENTIEL_CHAMPS.md) et la recette de référence dans [`24_SCENARIOS_RECETTE.md`](24_SCENARIOS_RECETTE.md).

## 6. Règle métier centrale

Chaque dépense est transformée en parts dues. Pour une part donnée, le poids d'une personne est normalement son RAV effectif. Pour une dépense de séjour, ce poids est multiplié par son nombre de nuitées :

```text
poids_financier = RAV personnel positif
                 ou RAV moyen des participant·es éligibles

poids_séjour = poids_financier × nombre_de_nuitées

part_personne = montant_de_la_part × poids_personne / somme_des_poids
```

Les parts sont calculées au centime par méthode des plus forts restes. Les contraintes s'appliquent séparément aux sous-montants viande, alcool et contraintes personnalisées. Le détail complet figure dans [`04_REGLES_METIER_ET_CALCULS.md`](04_REGLES_METIER_ET_CALCULS.md).

## 7. Précautions critiques

- Ne jamais committer `.env`, une clé `sb_secret_...`, un mot de passe PostgreSQL ou un authtoken ngrok.
- Ne pas lancer Maven avec `-X` puis partager le journal sans le nettoyer : Maven peut afficher l'environnement complet.
- Le tunnel ngrok est une URL publique, même pour une bêta entre personnes de confiance.
- Le rate limiting est en mémoire et n'est pas adapté à plusieurs instances.
- Le profil local utilise H2 et `ddl-auto=update`; les profils beta/prod utilisent PostgreSQL, Flyway et `ddl-auto=validate`.
- Une évolution du modèle PostgreSQL doit toujours passer par une nouvelle migration Flyway, jamais par la modification d'une migration déjà appliquée.

## 8. Procédure de prise en main recommandée

1. Cloner le dépôt et exécuter tous les tests.
2. Lancer le profil local H2 et réaliser un parcours complet.
3. Lire les spécifications fonctionnelles et les règles de calcul.
4. Inspecter les contrôleurs, services, entités et migrations avec l'inventaire du code.
5. Configurer un projet Supabase de test et le profil beta.
6. Tester la publication ngrok depuis un téléphone hors Wi-Fi.
7. Examiner les limites et les risques avant toute exposition publique.
8. Signer la checklist de passation.

## 9. Ce que le projet n'est pas encore

Il ne s'agit pas encore d'un service public fortement disponible. Le backend de bêta dépend d'un PC personnel et d'un tunnel. L'envoi d'e-mails est désactivé en bêta. Le client Android n'expose pas encore toutes les fonctions de gestion de compte du web. Le dossier iOS ne contient pas d'application. La liste complète des limites se trouve dans [`18_LIMITES_DETTE_TECHNIQUE.md`](18_LIMITES_DETTE_TECHNIQUE.md).
