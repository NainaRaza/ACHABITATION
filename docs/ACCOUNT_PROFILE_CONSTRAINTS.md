# Comptes, profils et contraintes

Cette page décrit les règles liées aux comptes utilisateur, aux profils financiers, aux personnes de voyage et aux contraintes.

## Comptes utilisateur

Un compte contient les informations nécessaires à l’authentification, à la session et au profil utilisateur.

Fonctions principales :

```text
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
GET  /api/v1/auth/profile
PUT  /api/v1/auth/account
PUT  /api/v1/auth/password
GET  /api/v1/auth/export
DELETE /api/v1/auth/account
```

## Profil utilisateur

Le profil utilisateur peut contenir :

- nom d’affichage ;
- revenus ;
- charges ;
- reste à vivre calculé ou saisi ;
- visibilité du RAV ;
- contraintes alimentaires ou personnalisées.

Le profil sert de modèle pour créer ou mettre à jour les personnes de voyage liées au compte.

## Personnes de voyage

Une personne de voyage représente un participant dans un voyage. Elle peut être :

- indépendante d’un compte ;
- liée au compte connecté ;
- rattachée ultérieurement à un compte.

Endpoints principaux :

```text
POST   /api/v1/trips/{tripId}/persons
POST   /api/v1/trips/{tripId}/persons/current-user
PUT    /api/v1/trips/{tripId}/persons/{personId}
POST   /api/v1/trips/{tripId}/persons/{personId}/link-current-user
DELETE /api/v1/trips/{tripId}/persons/{personId}
```

## Contraintes de voyage

Les contraintes personnalisées sont déclarées au niveau du voyage. Elles peuvent ensuite être utilisées dans les profils, les personnes et les dépenses.

Endpoint :

```text
PUT /api/v1/trips/{tripId}/constraints
```

Règles :

- une contrainte personnalisée doit être déclarée sur le voyage avant d’être utilisée ;
- les contraintes intégrées `vegetarian` et `noAlcohol` restent disponibles sans déclaration personnalisée ;
- une dépense peut contenir des montants dédiés aux contraintes personnalisées ;
- les personnes concernées par une contrainte ne paient pas la part associée à cette contrainte.

## Confidentialité du RAV

Quand `livingRestPublic=false`, les autres membres ne reçoivent pas le montant exact du RAV.

Le backend conserve le RAV réel pour les calculs. L’interface doit donc indiquer que le montant n’est pas affiché directement, mais que certains soldes peuvent permettre une inférence indirecte.

## Propagation du profil

Endpoint :

```text
POST /api/v1/auth/profile/apply-to-linked-persons
```

Cette action applique explicitement le profil du compte aux personnes liées. Elle ne doit pas être déclenchée implicitement après chaque modification du profil.
