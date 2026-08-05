# Limites et dette technique

## 1. Disponibilité

La bêta dépend d'un PC personnel, de sa connexion et de ngrok. Aucun SLA, redémarrage automatique garanti ou haute disponibilité. Priorité avant ouverture large : hébergement backend durable.

## 2. Historique recalculable

Les parts ne sont pas persistées. Modifier un RAV, une présence ou une contrainte peut recalculer les anciennes dépenses. Cela est cohérent avec le modèle actuel mais incompatible avec un besoin d'arrêté comptable immuable. Évolution possible : snapshot versionné de la répartition à la création/modification de dépense.

## 3. Rate limiting

Mémoire locale uniquement. Perdu au redémarrage, non partagé et insuffisant en cluster. Migrer vers Redis ou une gateway.

## 4. E-mail

Désactivé en bêta. La production exige SMTP et vérification d'e-mail. Aucun test d'intégration réel avec un fournisseur de mail dans la CI.

## 5. Android

- `MainViewModel` concentre trop de responsabilités ;
- `HttpURLConnection` est fonctionnel mais moins industrialisé qu'un client Retrofit/Ktor ;
- stockage EncryptedSharedPreferences déprécié ;
- pas de tests UI instrumentés ;
- parité compte incomplète ;
- pipeline de signature/release à finaliser.

## 6. Frontend web

Le choix sans framework réduit les dépendances mais exige une discipline modulaire. L'aperçu local du calcul duplique certaines règles backend et peut diverger. Aucun test multi-navigateurs ou audit d'accessibilité automatisé complet dans la CI.

## 7. Base et maintenance

- pas de purge automatisée des sessions/tokens expirés ;
- sauvegarde/restauration non exécutée automatiquement par la CI ;
- rôle PostgreSQL principal parfois utilisé en bêta ; créer un rôle applicatif dédié ;
- H2 ne reproduit pas toutes les contraintes PostgreSQL.

## 8. Sécurité

- URL ngrok publique ;
- absence de WAF dédié ;
- scanner de secrets maison limité ;
- logs locaux à protéger ;
- l'en-tête X-Forwarded-For doit être fiabilisé derrière un proxy connu ;
- CSP minimale, à revoir si de nouvelles ressources externes apparaissent ;
- politiques de conservation, alertes et réponse à incident encore manuelles.

## 9. Fonctionnel

- taux de change saisi manuellement ;
- pas de pièces jointes ou justificatifs ;
- pas de notifications ;
- pas d'archivage explicite d'un voyage ni transfert de propriété ;
- pas d'import massif ;
- pas de gestion de groupes/familles comme unité ;
- pas de verrouillage d'une période comptable ;
- pas d'explication détaillée persistée de chaque part au niveau API.

## 10. Clients secondaires

Le desktop Swing est legacy et peut diverger. iOS est vide. Ne pas annoncer quatre clients fonctionnels.

## 11. Documentation juridique

Les mentions légales, CGU et politique de confidentialité archivées étaient des brouillons. Elles doivent être validées par une personne compétente avant ouverture publique.

## 12. Priorités recommandées

### P0 avant exposition publique large

- hébergement stable ;
- SMTP/vérification e-mail ;
- sauvegarde/restauration éprouvée ;
- rotation et gestion des secrets ;
- monitoring/alerting ;
- politique RGPD et documents juridiques validés ;
- rate limiting distribué ;
- suppression des traces sensibles de l'historique Git.

### P1 industrialisation

- snapshots de répartition ;
- rôle DB dédié ;
- tests UI Android ;
- refactor ViewModel ;
- purge automatisée ;
- observabilité centralisée ;
- gestion de release et rollback.

### P2 produit

- justificatifs, notifications, import, verrouillage, historique explicable, iOS.
