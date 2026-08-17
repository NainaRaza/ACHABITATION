# Règles métier et calculs

## 1. Définitions

- **RAV** : reste à vivre mensuel utilisé comme poids de capacité contributive.
- **RAV effectif** : poids financier retenu après application du mode personnel ou moyen.
- **Personne éligible** : personne active respectant les critères du type de dépense et du mode de sélection.
- **Part générale** : montant non affecté à une contrainte.
- **Nuitée** : différence en jours entre le début et la fin d'une période de présence.

## 2. Calcul du RAV

### Mode simple

La valeur `livingRest` saisie est utilisée. Pour participer à une allocation pondérée, elle doit être strictement positive.

### Mode avancé

```text
RAV = revenu_net_après_impôt
      - loyer
      - crédits
      - charges_fixes
      - transport
      - assurance
      - autres_dépenses_obligatoires
      - protections_menstruelles
```

Tous les postes sont positifs ou nuls. La valeur calculée ne peut pas être négative pour être utilisée comme poids.

### Mode moyenne (`AVERAGE`)

Une personne en mode moyenne reçoit comme poids la moyenne arithmétique des RAV strictement positifs des personnes éligibles qui ne sont pas en mode moyenne :

```text
RAV_moyen = somme(RAV_non_moyens_positifs) / nombre(RAV_non_moyens_positifs)
```

Si toutes les personnes éligibles sont en mode moyenne, le poids financier de chacune vaut 1. Cela produit une répartition égale pour NORMAL/GLOBAL et une répartition uniquement proportionnelle aux nuitées pour STAY.

## 3. Présence et nuitées

### Présence à une date

Une personne est présente si la date de dépense appartient à au moins une période, bornes incluses :

```text
startDate <= dateDépense <= endDate
```

### Nombre de nuitées

Pour chaque période :

```text
nuitées = nombre de jours entre startDate et endDate
```

Exemples :

| Période | Nuitées |
|---|---:|
| 1 août → 1 août | 0 |
| 1 août → 2 août | 1 |
| 1 août → 8 août | 7 |

Les nuitées de toutes les périodes valides sont additionnées.

## 4. Sélection de base par type

| Type | Code | Personnes éligibles en mode normal |
|---|---|---|
| Dépense datée | `NORMAL` | actives et présentes à la date |
| Dépense globale | `GLOBAL` | toutes les personnes actives |
| Dépense de séjour | `STAY` | actives avec au moins une nuitée |

En mode avancé, la sélection manuelle remplace la sélection normale. Pour `STAY`, la contrainte « au moins une nuitée » reste obligatoire.

## 5. Conversion monétaire

Chaque dépense est convertie dans la devise de référence du voyage :

```text
montant_converti = montant_saisi × taux_de_change_vers_devise_voyage
```

Le taux doit être strictement positif. Les codes de devises sont trois lettres majuscules. Le backend ne récupère pas automatiquement les taux : ils sont fournis par l'utilisateur ou le client.

## 6. Découpage d'une dépense en sous-montants

En mode normal :

```text
part_générale = total
                - montant_viande
                - montant_alcool
                - somme(montants_contraintes_personnalisées)
```

Les sous-montants doivent être positifs ou nuls et leur somme ne peut pas dépasser le total.

Les ensembles de destinataires sont :

- générale : toutes les personnes de base ;
- viande : personnes de base qui ne sont pas végétariennes ;
- alcool : personnes de base qui ne sont pas `noAlcohol` ;
- contrainte X : personnes de base qui ne possèdent pas la contrainte X.

Une personne qui porte une contrainte est donc **exclue du coût associé à cette contrainte**, et non exclue de toute la dépense.

## 7. Pondération

### NORMAL et GLOBAL

```text
poids_personne = RAV_effectif
```

### STAY

```text
poids_personne = RAV_effectif × nuitées_personne
```

Exemple :

| Personne | RAV effectif | Nuitées | Poids STAY |
|---|---:|---:|---:|
| A | 2 000 | 10 | 20 000 |
| B | 1 000 | 5 | 5 000 |

Pour 500 € de location : A doit 400 €, B doit 100 €.

La date saisie sur une dépense de séjour est conservée pour l'historique mais n'influence pas la sélection ni les nuitées.

## 8. Mode avancé

Le mode avancé correspond à une **sélection manuelle du groupe de base**. Il remplace uniquement la sélection automatique des participant·es ; il ne désactive pas les règles de contraintes.

Une fois le groupe manuel constitué, la dépense est toujours découpée en part générale, viande, alcool et contraintes personnalisées. Chaque sous-montant est ensuite réparti uniquement entre les personnes sélectionnées qui restent éligibles à ce sous-montant.

- NORMAL/GLOBAL avancé : sélection manuelle des personnes actives, puis exclusions viande/alcool/contraintes et pondération au RAV.
- STAY avancé : sélection manuelle, exclusion des personnes à zéro nuitée, puis exclusions viande/alcool/contraintes et pondération `RAV × nuitées`.

Une liste manuelle vide ou ne contenant aucune personne éligible provoque une erreur métier. Un sous-montant positif sans personne éligible dans la sélection manuelle provoque également une erreur.

## 9. Répartition au centime

Pour éviter les écarts d'arrondi :

1. convertir le montant en centimes ;
2. calculer la part exacte de chaque personne ;
3. attribuer la partie entière inférieure ;
4. calculer le nombre de centimes restant ;
5. distribuer ces centimes selon les plus grands restes décimaux ;
6. départager les égalités de manière stable par UUID de personne.

Ainsi :

```text
somme(parts_attribuées) = montant_total_en_centimes
```

Cette propriété doit rester couverte par les tests à chaque modification du calculateur.

## 10. Payé, dû et solde

Pour chaque personne :

```text
total_payé = somme des montants convertis dont elle est le payeur
total_dû   = somme de ses parts calculées
solde      = total_payé - total_dû
```

- solde > 0 : créancier ;
- solde < 0 : débiteur ;
- solde = 0 : équilibré.

Une personne inactive peut rester payeur d'une ancienne dépense : son paiement reste comptabilisé.

## 11. Génération des remboursements

Les débiteurs et créanciers sont triés par montant absolu décroissant. À chaque étape :

```text
virement = min(dette_du_débiteur, créance_du_créancier)
```

Le virement réduit les deux positions jusqu'à épuisement. Cette méthode produit une liste courte et déterministe de règlements, sans prétendre résoudre une optimisation combinatoire globale.

## 12. Règles de validation

- Au moins une personne éligible pour chaque montant non nul.
- Aucun poids négatif ou nul lorsque le montant doit être réparti, sauf mécanisme de moyenne de secours.
- Payeur appartenant au voyage.
- Personne manuelle appartenant au voyage et active.
- Contraintes personnalisées existant sur le voyage.
- Montants de détail inférieurs ou égaux au total.
- Présences incluses dans le voyage, ordonnées et non chevauchantes.
- Noms de personnes uniques après normalisation.

## 13. Cas limites de référence

| Cas | Résultat attendu |
|---|---|
| Personne végétarienne, sous-montant viande | aucune part de viande |
| Personne sans alcool, sous-montant alcool | aucune part d'alcool |
| Personne avec contrainte « PMR », montant PMR | exclue de ce montant |
| Personne absente à la date NORMAL | exclue |
| Personne à 0 nuitée sur STAY | exclue |
| Toutes les personnes en mode AVERAGE | poids financier 1 chacune |
| Une seule personne éligible | reçoit 100 % de la part |
| Reste d'arrondi de 1 centime | attribué au plus grand reste |
| Personne inactive payeuse historique | paiement conservé, aucune nouvelle part |
