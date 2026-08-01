# Application iOS ACHABITATION

Ce dossier est réservé au client iOS.

Le client iOS doit consommer l’API REST exposée par `backend-api`. Les calculs RAV et soldes restent côté backend.

## Principes techniques

- DTO alignés sur `backend-api/src/main/java/fr/achabitation/api/dto`.
- Token stocké dans le Keychain.
- HTTP refusé hors environnement de développement.
- Aucun recalcul métier côté iOS.

## Parcours à couvrir

- authentification ;
- voyages ;
- personnes ;
- dépenses ;
- résumé ;
- invitations ;
- exports ;
- audit.

## Tests attendus

- tests unitaires des modèles et clients API ;
- tests UI des parcours critiques ;
- tests de session expirée ;
- tests de refus HTTP en release.
