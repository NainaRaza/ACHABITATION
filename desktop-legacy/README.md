# ACHABITATION Desktop Legacy

Ce dossier contient le client Java Swing legacy. Il sert de référence fonctionnelle locale et ne constitue pas l’architecture cible.

Architecture active :

```text
frontend-web      → backend-api → base de données
mobile-android    → backend-api → base de données
mobile-ios        → backend-api → base de données
```

## Lancement

Sous Windows :

```bat
run.bat
```

Sous Linux/macOS :

```bash
./run.sh
```

Lancement manuel :

```bash
javac -encoding UTF-8 -d out src/com/vacances/ravtricount/*.java
java -cp out com.vacances.ravtricount.Main
```

## Fonctionnalités couvertes

- gestion locale des personnes ;
- saisie du RAV simple ou avancé ;
- poids moyen ;
- contraintes végétarien et sans alcool ;
- dates de présence ;
- dépenses normales, globales et avancées ;
- résumé des soldes et remboursements ;
- sauvegarde locale dans `rav-tricount-data.ser`.

## Limites

Ce client ne couvre pas les fonctionnalités de l’architecture actuelle : comptes, authentification serveur, voyages multiples côté serveur, invitations, rôles, profil utilisateur central, contraintes personnalisées déclarées au niveau du voyage, confidentialité du RAV, audit logs, exports CSV backend et clients web/Android.

Les règles métier à jour sont dans `backend-api/src/main/java/fr/achabitation/domain` et dans `docs/SPECIFICATION_FONCTIONNELLE_TECHNIQUE.md`.
