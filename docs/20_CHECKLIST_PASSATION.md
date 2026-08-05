# Checklist de passation

## 1. Accès

- [ ] dépôt Git transféré ou droits accordés ;
- [ ] branche principale protégée ;
- [ ] GitHub Actions visible et verte ;
- [ ] propriétaire Supabase et accès de secours définis ;
- [ ] compte ngrok transféré ou recréé ;
- [ ] secrets transmis par canal sécurisé, jamais dans un ticket ou e-mail non chiffré ;
- [ ] anciennes clés exposées révoquées.

## 2. Compréhension fonctionnelle

- [ ] lecture des documents 01, 03 et 04 ;
- [ ] démonstration des trois types de dépense ;
- [ ] démonstration RAV simple, avancé et moyen ;
- [ ] démonstration contraintes et nuitées ;
- [ ] validation des rôles et confidentialité ;
- [ ] compréhension de l'effet rétroactif du recalcul.

## 3. Installation

- [ ] JDK 21 installé ;
- [ ] profil local H2 lancé ;
- [ ] parcours complet local réalisé ;
- [ ] `.env` beta créé depuis le modèle ;
- [ ] connexion Supabase réussie ;
- [ ] migrations Flyway visibles ;
- [ ] ngrok testé hors Wi-Fi ;
- [ ] Android debug compilé et connecté.

## 4. Qualité

- [ ] tests backend verts ;
- [ ] test PostgreSQL vert ;
- [ ] tests frontend et typecheck verts ;
- [ ] E2E Playwright verts ;
- [ ] tests/build Android verts ;
- [ ] scanner sécurité vert ;
- [ ] aucun fichier `.env`, `.log`, base H2 ou `node_modules` suivi.

## 5. Exploitation

- [ ] procédure de démarrage/arrêt connue ;
- [ ] veille Windows désactivée pendant la bêta ;
- [ ] stratégie de redémarrage définie ;
- [ ] logs localisés et rotation définie ;
- [ ] health/readiness surveillés ;
- [ ] procédure d'incident connue ;
- [ ] limites ngrok/Supabase surveillées.

## 6. Données

- [ ] sauvegarde récente disponible ;
- [ ] restauration testée dans une base distincte ;
- [ ] politique de rétention définie ;
- [ ] responsables de traitement et d'accès identifiés ;
- [ ] procédure export/anonymisation testée ;
- [ ] données réelles absentes des environnements de développement non sécurisés.

## 7. Maintenance

- [ ] convention de migration Flyway comprise ;
- [ ] inventaire du code consulté ;
- [ ] règle de mise à jour documentaire adoptée ;
- [ ] backlog des limites accepté ;
- [ ] version/tag de passation créé ;
- [ ] artefacts JAR/APK archivés ;
- [ ] contact de support et délai de transition définis.

## 8. Procès-verbal minimal

```text
Version remise :
Commit/tag :
Date :
Responsable sortant :
Responsable entrant :
Base Supabase :
URL beta :
Dernière sauvegarde/restauration :
CI : verte / réserves
Risques acceptés :
Secrets rotatés : oui/non
Signature ou validation :
```
