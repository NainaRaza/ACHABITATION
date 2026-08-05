# Maintenance et évolutions

## 1. Règle générale

Toute évolution traverse les couches concernées : règle métier, backend, API, web, Android, tests et documentation. Ne jamais ajouter une option uniquement dans une interface sans support serveur.

## 2. Ajouter un nouveau type de dépense

Exemple suivi par `STAY` :

1. ajouter la valeur dans `domain/model/ExpenseType.java` ;
2. définir l'éligibilité et la pondération dans `BalanceCalculator` ;
3. vérifier la validation/persistance dans `ExpenseService` et `ExpenseEntity` ;
4. si la colonne texte suffit, pas de migration ; sinon créer une migration ;
5. ajouter le libellé CSV dans `ExportService` ;
6. ajouter le type et son aide dans le web (`expenses/form`, rendu, allocation) ;
7. ajouter modèles, enum et formulaire Android ;
8. mettre à jour le client desktop legacy seulement s'il doit rester cohérent ;
9. ajouter des tests de calcul, API, web et Android ;
10. mettre à jour les documents 03, 04, 07, 09, 10 et le changelog.

## 3. Modifier une règle de calcul

- écrire d'abord des exemples chiffrés et cas limites ;
- ajouter des tests qui échouent avec l'ancienne règle ;
- modifier `BalanceCalculator` ;
- aligner l'aperçu web et Android ;
- vérifier que la somme des parts reste exacte ;
- décider explicitement de l'effet rétroactif sur les dépenses existantes ;
- documenter la date d'entrée en vigueur.

## 4. Modifier le schéma

1. créer `Vn__description.sql` ;
2. ne pas modifier V1–V4 déjà appliquées ;
3. mettre à jour entité JPA ;
4. ajouter index/contraintes ;
5. tester H2 local sans conclure sur la migration ;
6. lancer le test PostgreSQL Testcontainers ;
7. tester sur une copie de base Supabase ;
8. prévoir sauvegarde et rollback opérationnel.

## 5. Ajouter une route API

- DTO d'entrée/sortie ;
- validation ;
- autorisation métier ;
- service transactionnel ;
- contrôleur ;
- traitement d'erreur ;
- audit si nécessaire ;
- test HTTP succès, validation, 401, 403 et conflit ;
- client web/Android ;
- documentation API.

## 6. Ajouter une contrainte personnalisée

Les contraintes sont dynamiques. Il n'est pas nécessaire d'ajouter une colonne par contrainte. Il faut :

- déclarer le nom sur le voyage ;
- l'affecter aux personnes ;
- saisir un sous-montant dans la dépense ;
- laisser le calculateur exclure les personnes portant cette contrainte.

Une nouvelle contrainte « intégrée » avec logique spéciale exige en revanche une évolution de modèle, DTO, DB éventuelle et interfaces.

## 7. Permissions

Toute nouvelle action doit être classée : lecture, écriture participant, administration ou propriétaire du profil. Ajouter un test négatif est obligatoire ; masquer un bouton dans l'interface ne constitue jamais une autorisation.

## 8. Compatibilité clients

Le backend doit tolérer les champs inconnus côté Android et préserver les valeurs par défaut lorsque possible. Pour une rupture d'API, préférer une nouvelle version `/api/v2` ou une migration progressive plutôt qu'une modification silencieuse.

## 9. Versionnement et release

Avant release :

- mettre à jour version backend, version Android, changelog ;
- vérifier migrations ;
- lancer validation globale ;
- créer un tag Git ;
- conserver l'artefact JAR/APK ;
- sauvegarder la base ;
- documenter le rollback.

## 10. Dépendances

Mettre à jour séparément Spring Boot, Java, Gradle/AGP/Kotlin et dépendances frontend. Une mise à jour majeure doit être isolée d'une évolution métier pour faciliter le diagnostic.

## 11. Documentation vivante

Chaque PR doit répondre :

- quelle règle ou quel contrat change ?
- quels documents sont concernés ?
- quels tests prouvent le comportement ?
- faut-il modifier le modèle de données ?
- faut-il prévenir les utilisateurs d'un recalcul rétroactif ?

## 12. Zones à refactorer avant croissance

- découper `MainViewModel` Android en ViewModels par domaine ;
- formaliser une couche client API générée ou typée ;
- remplacer le rate limiter mémoire ;
- décider d'un snapshot des parts si l'historique doit être immuable ;
- migrer le stockage Android déprécié ;
- automatiser purge de tokens/sessions et sauvegardes ;
- ajouter monitoring externe et tests de restauration.
