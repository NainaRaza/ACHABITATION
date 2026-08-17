# Spécifications fonctionnelles

## 1. Comptes et authentification

### Inscription

Un compte est créé avec une adresse e-mail valide, un nom d'affichage de 2 à 120 caractères et un mot de passe de 8 à 120 caractères. L'adresse e-mail est unique. Le nom d'affichage sert également d'identifiant de connexion lorsqu'il est unique.

En profils local et beta, une session est ouverte immédiatement. En profil prod, la vérification d'e-mail est obligatoire avant l'ouverture normale d'une session.

### Connexion

Le champ de connexion accepte une adresse e-mail ou un nom d'affichage unique. Une connexion réussie crée une session opaque de 30 jours par défaut. Le web reçoit un cookie HttpOnly ; Android conserve le jeton d'accès dans son stockage chiffré.

### Gestion des sessions

L'utilisateur peut consulter ses sessions, révoquer une session précise, révoquer toutes les sessions et se déconnecter. Une session expirée ou révoquée provoque une réponse 401 et doit ramener l'interface à l'écran de connexion.

### Profil personnel

Le profil contient :

- nom d'affichage ;
- RAV simple ou mode moyenne ;
- option de calcul avancé ;
- revenus et postes de charges ;
- végétarisme ;
- absence de consommation d'alcool ;
- contraintes personnalisées ;
- choix de rendre ou non le RAV visible aux autres membres ;
- liste des personnes liées dans les voyages.

Le profil peut être appliqué à tout ou partie des personnes liées.

### Données du compte

L'utilisateur peut exporter ses données sous forme JSON. La suppression de compte est une anonymisation : les informations identifiantes et les personnes liées sont anonymisées, tandis que les dépenses et traces nécessaires à la cohérence comptable restent conservées.

## 2. Voyages

### Création

Un voyage possède :

- un nom ;
- une date de début ;
- une date de fin ;
- une devise de référence ISO 4217 à trois lettres, `EUR` par défaut ;
- un ensemble de contraintes personnalisées ;
- un statut actif.

Le créateur devient propriétaire. La date de début ne peut pas être postérieure à la date de fin.

### Liste

Un utilisateur ne voit que les voyages dont il est membre.

### Contraintes du voyage

Les propriétaires et administrateurs peuvent ajouter ou retirer des contraintes personnalisées. Les doublons sont détectés après normalisation de la casse, des accents et des espaces. Une contrainte utilisée par une personne ou une dépense doit correspondre à une contrainte déclarée sur le voyage.

## 3. Adhésion et invitations

Un propriétaire ou administrateur crée une invitation pour un rôle et une durée de 1 à 30 jours, 7 jours par défaut. Le code est aléatoire, révocable et inutilisable après expiration.

Lorsqu'un utilisateur rejoint un voyage, il peut :

- rejoindre seulement comme membre ;
- lier son compte à un guest existant ;
- appliquer son profil au guest lié.

Une invitation demandant le rôle OWNER est ramenée à PARTICIPANT : la propriété du voyage n'est pas transférable par invitation.

## 4. Personnes du voyage

### Création

Une personne possède un nom unique dans le voyage, un profil financier, des contraintes, un statut actif et une ou plusieurs périodes de présence.

Le nom est comparé de manière normalisée : les différences d'accents, de casse ou d'espaces répétés ne permettent pas de créer un doublon.

### Guest et personne liée

- Un guest n'a pas de compte associé.
- Une personne liée référence un utilisateur.
- Un utilisateur peut créer sa propre personne liée.
- Un administrateur peut lier un guest au compte de l'utilisateur courant.

### Présences

Chaque période doit être incluse dans les dates du voyage. Les périodes doivent être ordonnées et ne pas se chevaucher. Deux périodes se touchant sur la même date sont refusées afin d'éviter un double comptage.

### Désactivation

La suppression fonctionnelle d'une personne la rend inactive. Elle reste dans l'historique et dans les soldes passés mais ne reçoit plus de parts dans les nouvelles dépenses.

### Confidentialité financière

Le propriétaire d'un profil lié peut choisir `livingRestPublic=false`. Les autres membres reçoivent alors un profil financier masqué. L'API indique explicitement `livingRestHidden` et `canEditFinancialProfile`.

## 5. Dépenses

### Données communes

Une dépense contient :

- un titre ;
- une date ;
- un payeur ;
- un montant total strictement positif ;
- une devise et un taux de conversion vers la devise du voyage ;
- un type ;
- des sous-montants viande, alcool et contraintes personnalisées ;
- éventuellement un mode avancé avec participant·es sélectionné·es.

Le payeur doit appartenir au voyage. Le détail contraint ne peut pas dépasser le total.

### Dépense datée (`NORMAL`)

Le coût est réparti entre les personnes actives présentes à la date de la dépense. Usage : courses ou activité consommée un jour précis.

### Dépense globale (`GLOBAL`)

Le coût est réparti entre toutes les personnes actives du voyage, indépendamment de leurs dates de présence. Les contraintes restent appliquées. Usage : frais réellement commun à tout le groupe.

### Dépense de séjour (`STAY`)

Le coût est réparti entre les personnes actives ayant au moins une nuitée. Le poids est le RAV effectif multiplié par le nombre de nuitées. Usage : location du logement ou coût dépendant de la durée du séjour.

### Mode avancé

Le créateur choisit manuellement les personnes constituant le groupe de base. Les sous-montants viande, alcool et contraintes personnalisées continuent ensuite d'exclure les personnes concernées à l'intérieur de ce groupe. Pour une dépense de séjour, les nuitées continuent de pondérer la répartition et les personnes sans nuitée sont exclues.

## 6. Soldes et remboursements

Le résumé calcule, pour chaque personne :

- total payé ;
- total dû ;
- solde `payé - dû`.

Un solde positif signifie que la personne doit recevoir de l'argent. Un solde négatif signifie qu'elle doit rembourser. L'algorithme produit ensuite une liste de virements suggérés entre débiteurs et créanciers.

Les propriétaires et administrateurs voient le résumé complet. Un membre ordinaire ne voit que son propre solde et les règlements dans lesquels sa personne liée intervient.

## 7. Audit

Les actions structurantes sont journalisées : inscription, création de voyage, adhésion, personnes, dépenses, invitations, exports et modifications associées. Seuls les propriétaires et administrateurs peuvent consulter l'audit du voyage.

## 8. Exports

- Export des dépenses CSV.
- Export du résumé CSV.
- Export complet des données personnelles JSON.

Les CSV sont séparés par des points-virgules, encodés en UTF-8, avec décimales françaises et cellules protégées par guillemets.

## 9. Parcours de référence

### Parcours A — création d'un voyage

1. Créer un compte ou se connecter.
2. Compléter le profil.
3. Créer un voyage avec dates et devise.
4. Ajouter les contraintes du voyage.
5. Créer ou inviter les personnes.
6. Définir les présences.
7. Saisir des dépenses.
8. Consulter les soldes et exports.

### Parcours B — personne invitée avec compte

1. Recevoir un code d'invitation.
2. Se connecter.
3. Rejoindre avec le code.
4. Choisir un guest existant ou créer sa personne.
5. Appliquer son profil si souhaité.
6. Accéder au voyage selon le rôle accordé.

### Parcours C — location du logement

1. Créer une dépense « Location ».
2. Choisir « Dépense de séjour ».
3. Saisir le montant, le payeur et la devise.
4. Le système calcule les nuitées de chaque personne.
5. La répartition applique `RAV × nuitées`.
6. Le montant dû total est exactement égal au montant converti.

## 10. Critères d'acceptation transverses

- Aucune dépense ne peut être enregistrée sans personne éligible.
- Une personne exclue par une contrainte ne paie pas le sous-montant correspondant.
- Le total des parts est égal au total converti au centime.
- Un utilisateur ne peut ni lire ni modifier un voyage dont il n'est pas membre.
- Un rôle lecture seule ne peut provoquer aucune mutation.
- Une session révoquée n'authentifie plus aucune requête.
- Le web ne conserve pas le jeton d'accès brut en localStorage.
- Une build Android release n'accepte qu'une URL HTTPS non locale.
