# Scénarios de recette

Ces scénarios complètent les tests automatisés. Ils servent à valider une version avant remise à des utilisateurs.

## Préparation

Créer un voyage du 1er au 11 août, devise EUR, contraintes `Sans lactose` et `PMR`.

Personnes :

| Personne | RAV | Mode | Présence | Nuitées | Contraintes |
|---|---:|---|---|---:|---|
| Alice | 2 000 | personnel | 1→11 | 10 | végétarienne |
| Bob | 1 000 | personnel | 1→6 | 5 | sans alcool |
| Chloé | 0 | moyenne | 6→11 | 5 | Sans lactose |

La moyenne non-moyenne est `(2000 + 1000) / 2 = 1500` pour Chloé lorsqu'elle est éligible avec Alice et Bob.

## R1 — Inscription web

1. Créer un compte valide.
2. Vérifier que le web ne montre pas le token brut.
3. Recharger la page.

Attendu : session conservée par cookie, profil accessible.

## R2 — Validation inscription

Tester e-mail invalide, nom trop court et mot de passe de moins de 8 caractères.

Attendu : 400 et messages de validation ; aucun compte partiel.

## R3 — Multi-session

Se connecter depuis deux navigateurs, lister les sessions, révoquer l'une.

Attendu : la session révoquée reçoit 401, l'autre reste active.

## R4 — Création voyage et permissions

Créer le voyage, inviter un READ_ONLY, puis tenter une création de dépense avec ce compte.

Attendu : lecture autorisée, mutation 403.

## R5 — Noms normalisés

Créer `Élodie`, puis tenter `  elodie  `.

Attendu : conflit de nom dans le même voyage.

## R6 — Présences invalides

Créer deux périodes 1→5 et 5→7.

Attendu : refus car elles se touchent/se chevauchent. 1→5 et 6→7 est valide.

## R7 — Dépense datée

Le 2 août, saisir 300 € sans sous-montant.

Éligibles : Alice et Bob. Poids 2000/1000. Attendu : Alice 200 €, Bob 100 €, Chloé 0 €.

## R8 — Dépense datée après arrivée

Le 7 août, saisir 350 €.

Éligibles : Alice et Chloé. RAV moyen de Chloé calculé depuis Alice seule = 2000. Attendu : 175 € chacune.

## R9 — Dépense globale

Saisir 450 € globale.

Éligibles : les trois. Chloé a un poids moyen de 1500. Somme 4500. Attendu : Alice 200 €, Bob 100 €, Chloé 150 €.

## R10 — Dépense de séjour

Saisir une location de 700 € en STAY.

Poids : Alice 2000×10=20000 ; Bob 1000×5=5000 ; Chloé 1500×5=7500. Somme 32500.

Parts théoriques : Alice 430,769... ; Bob 107,692... ; Chloé 161,538.... Attendu après plus forts restes : total exactement 700 €, avec centimes distribués selon les restes et UUID en cas d'égalité.

## R11 — Viande

Saisir 300 € dont 90 € de viande le 2 août.

Général 210 € réparti Alice/Bob au RAV : 140/70. Viande uniquement Bob : 90. Attendu : Alice 140 €, Bob 160 €.

## R12 — Alcool

Saisir 300 € dont 60 € d'alcool le 2 août.

Général 240 € : Alice 160, Bob 80. Alcool uniquement Alice : 60. Attendu : Alice 220 €, Bob 80 €.

## R13 — Contrainte personnalisée

Le 7 août, saisir 200 € dont 50 € `Sans lactose`.

Alice et Chloé sont présentes ; Chloé porte la contrainte. Général 150 € partagé à poids égaux : 75/75. Sous-montant 50 € uniquement Alice. Attendu : Alice 125 €, Chloé 75 €.

## R14 — Détails supérieurs au total

Saisir total 100, viande 60, alcool 50.

Attendu : refus, aucune dépense persistée.

## R15 — Mode avancé GLOBAL

Sélectionner uniquement Alice et Chloé pour 350 €, avec au moins un sous-montant viande, alcool ou contrainte personnalisée.

Attendu : seules Alice et Chloé constituent le groupe de base. Les sous-montants restent découpés normalement et excluent, dans ce groupe, les personnes végétariennes, sans alcool ou portant la contrainte correspondante. La somme finale des parts reste exactement 350 €.

## R16 — Mode avancé STAY avec zéro nuitée

Ajouter une personne présente un seul jour (0 nuitée) et la sélectionner avec Alice.

Attendu : personne à zéro nuitée exclue ; Alice reçoit le total ou erreur si aucune autre personne éligible.

## R17 — Devise

Saisir 100 USD avec taux 0,90 vers EUR.

Attendu : paiement et dû agrégés sur 90 EUR.

## R18 — Confidentialité

Avec `livingRestPublic=false`, consulter Alice depuis un autre compte membre.

Attendu : champs financiers masqués, `livingRestHidden=true`, tout en conservant un résumé autorisé.

## R19 — Invitation

Créer une invitation 1 jour, rejoindre, révoquer une autre invitation et tester son code.

Attendu : première adhésion réussie ; code révoqué refusé ; code expiré refusé.

## R20 — Suppression/anonymisation

Exporter le compte, supprimer/anonymiser, puis vérifier les anciennes dépenses et personnes.

Attendu : identité anonymisée, cohérence des soldes conservée, sessions inutilisables.

## R21 — Exports

Télécharger dépenses et résumé.

Attendu : UTF-8, séparateur `;`, décimales françaises, types `Datée`, `Globale`, `Séjour`, somme cohérente.

## R22 — Audit

Réaliser création/modification/suppression de dépense et invitation.

Attendu : traces correspondantes visibles uniquement par OWNER/ADMIN.

## R23 — Session expirée Android

Révoquer la session Android depuis le web, puis actualiser Android.

Attendu : état session expirée, token local nettoyé, retour vers authentification.

## R24 — Publication ngrok

Démarrer beta et ngrok, tester depuis téléphone sans Wi-Fi.

Attendu : page, inscription, API et cookie fonctionnent sous l'URL HTTPS ; aucun appel à localhost côté téléphone.

## R25 — Redémarrage

Redémarrer le backend sans changer Supabase.

Attendu : migrations déjà appliquées, données conservées, sessions non révoquées encore utilisables, readiness UP.

## Procès-verbal de recette

```text
Version/commit :
Date :
Environnement : local / beta / prod-like
Navigateurs/appareils :
Scénarios réussis :
Scénarios échoués :
Anomalies ouvertes :
Décision : GO / GO avec réserves / NO GO
Validé par :
```
