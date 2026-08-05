# Vision, périmètre et acteurs

## 1. Problème traité

Les outils de type Tricount supposent généralement qu'une dépense commune doit être divisée à parts égales ou selon des coefficients manuels. Cette hypothèse est insuffisante pour un séjour collectif lorsque :

- les participant·es n'ont pas la même capacité contributive ;
- les dates de présence diffèrent ;
- certaines consommations ne concernent pas tout le monde ;
- une location doit être répartie selon les nuitées ;
- certaines personnes utilisent un compte et d'autres restent de simples invité·es.

ACHABITATION vise une répartition reproductible, explicable et équitable selon des règles définies par le groupe.

## 2. Objectifs produit

1. Centraliser les dépenses d'un ou plusieurs voyages.
2. Calculer automatiquement les contributions selon le reste à vivre.
3. Respecter les périodes de présence et les contraintes de consommation.
4. Produire des soldes exacts et des remboursements simples.
5. Permettre une utilisation web et Android sur une API commune.
6. Protéger la confidentialité du profil financier d'un compte.
7. Conserver une trace d'audit des actions structurantes.
8. Rendre les données exportables et le compte anonymisable.

## 3. Acteurs

### Utilisateur ou utilisatrice avec compte

Dispose d'une identité de connexion, d'un profil personnel, de sessions et éventuellement d'une personne liée dans plusieurs voyages.

### Personne de voyage

Unité comptable utilisée dans les dépenses et soldes. Elle peut être :

- un **guest**, créé uniquement dans le voyage ;
- une personne liée à un compte utilisateur.

Un compte n'est donc pas directement le débiteur ou créancier : les calculs portent sur les personnes du voyage.

### Propriétaire du voyage

Créateur du voyage et rôle le plus élevé. Il peut administrer le voyage, les personnes, contraintes, invitations et audit.

### Administrateur ou administratrice

Peut administrer le voyage sans en être propriétaire.

### Participant ou participante

Peut consulter et modifier les dépenses, ainsi que créer sa propre personne liée. Ne peut pas administrer les autres guests ou les invitations.

### Lecture seule

Peut consulter les données autorisées sans les modifier.

### Exploitant technique

Maintient Spring Boot, PostgreSQL, le tunnel ou l'hébergement, les sauvegardes et les secrets.

## 4. Périmètre fonctionnel

### Inclus

- comptes et profils ;
- voyages multiples ;
- personnes et présences multiples ;
- RAV simple, avancé et moyen ;
- contraintes intégrées et personnalisées ;
- trois types de dépenses ;
- devises et taux de conversion ;
- résumés, remboursements et exports ;
- invitations ;
- audit ;
- web et Android ;
- bêta privée via ngrok et Supabase.

### Hors périmètre actuel

- paiement bancaire ou virement automatique ;
- synchronisation bancaire ;
- facturation commerciale ;
- comptabilité légale ;
- calcul fiscal ;
- support hors ligne avec synchronisation ;
- notifications push ;
- application iOS fonctionnelle ;
- authentification sociale ;
- multi-tenant d'entreprise ;
- administration globale de la plateforme ;
- disponibilité garantie 24/7 dans l'architecture PC/ngrok.

## 5. Principes fonctionnels

- Le backend est l'autorité de calcul et de permission.
- Toute personne comptable appartient à un voyage.
- Une dépense a un payeur unique mais plusieurs personnes redevables.
- Les sous-montants contraints ne peuvent pas dépasser le total.
- Une personne inactive reste dans l'historique mais ne reçoit plus de nouvelles parts.
- Les données financières d'un compte peuvent être masquées aux autres membres.
- La suppression d'un compte conserve les écritures comptables en les anonymisant.

## 6. Critères de réussite de la bêta

- environ 20 utilisateurs de confiance peuvent créer et rejoindre des voyages ;
- le calcul des trois types de dépenses correspond aux règles métier documentées ;
- les contraintes sont correctement appliquées ;
- le backend reste connecté à Supabase ;
- l'URL ngrok donne accès au web et à l'API ;
- aucun secret n'est exposé dans Git ;
- la CI reste verte ;
- une restauration de sauvegarde a été testée avant usage réel prolongé.
