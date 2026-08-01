# Politique de confidentialité — brouillon technique

Ce document est un support de rédaction. Il doit être validé juridiquement avant publication.

ACHABITATION peut traiter des données personnelles classiques et des données à forte sensibilité contextuelle : email, nom affiché, voyages, participants, dépenses, contraintes personnelles, reste à vivre, revenus et charges si le profil avancé est utilisé.

## Données collectées

- compte : email, nom affiché, mot de passe hashé ;
- session : jeton hashé, date de création, dernière utilisation, expiration, révocation ;
- profil financier : RAV simple ou champs de calcul avancé ;
- voyages : nom, dates, devise, membres, rôles ;
- personnes/guests : nom, lien éventuel avec un compte, présence, contraintes ;
- dépenses : titre, montant, payeur, participants, règles de répartition ;
- invitations : code, date de création, expiration, révocation ;
- audit : action, entité, acteur anonymisable, date.

## Finalités

Les données servent à gérer les comptes, les voyages, la répartition des dépenses, les soldes, les remboursements, les invitations, les exports et la sécurité du service.

## RAV et inférences

Le RAV peut permettre d’inférer une situation financière. Si `livingRestPublic=false`, le montant exact n’est pas affiché aux autres membres. Les soldes et répartitions peuvent toutefois créer une inférence indirecte.

## Export

L’utilisateur connecté peut exporter ses données depuis :

```text
GET /api/v1/auth/export
```

L’export inclut le profil, les voyages liés, les personnes liées, les invitations créées, les logs d’audit où l’utilisateur est acteur et les dépenses payées par une personne liée au compte.

## Suppression de compte

La suppression anonymise l’identité du compte, retire les liens entre compte et personnes, neutralise les données financières et contraintes associées, révoque les sessions et conserve les éléments collectifs nécessaires à la cohérence des voyages partagés.

## Conservation indicative

- sessions actives : jusqu’à expiration ou révocation ;
- jetons de reset : 30 minutes, usage unique ;
- voyages et dépenses : tant que le voyage existe ;
- audit logs : durée à définir juridiquement ;
- backups : durée à définir selon l’hébergeur et la politique de rétention.

## Points à contractualiser

- base légale détaillée ;
- identité de l’éditeur et contact ;
- durée exacte de conservation des audit logs et backups ;
- procédure d’exercice des droits ;
- sous-traitants d’hébergement, SMTP, monitoring et sauvegarde ;
- règles de journalisation des événements sécurité.
