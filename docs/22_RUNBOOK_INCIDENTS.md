# Runbook incidents

## 1. Informations à collecter

- heure et fuseau ;
- URL et action ;
- compte/voyage concernés sans mot de passe ;
- statut HTTP ;
- `X-Request-ID` ;
- 50 lignes de logs autour de l'erreur ;
- état de `/health/liveness` et `/health/readiness` ;
- état ngrok et Supabase ;
- dernier déploiement/migration.

Ne jamais transmettre `.env`, token, cookie ou log Maven `-X` non nettoyé.

## 2. Le site ngrok ne répond pas

1. vérifier que le PC est allumé et non en veille ;
2. vérifier le terminal ngrok ;
3. vérifier `http://localhost:8080/` ;
4. vérifier le processus Java et le port 8080 ;
5. relancer backend puis ngrok ;
6. tester en 4G ;
7. communiquer la nouvelle URL si elle a changé.

## 3. Le backend ne démarre pas

Chercher la cause racine la plus basse dans la stacktrace.

- `UnknownHostException: HOST` : placeholder ;
- `database "DATABASE" does not exist` : utiliser `/postgres` ;
- `password authentication failed` : user/password ;
- `Connection timed out` : host direct IPv6, utiliser pooler ;
- Flyway checksum : migration existante modifiée ; restaurer le fichier original et créer une migration corrective ;
- validation Hibernate : schéma et entités divergents ;
- port occupé : arrêter l'ancien processus.

## 4. Readiness DOWN

1. liveness UP mais readiness DOWN indique souvent la base ;
2. vérifier Supabase ;
3. tester DNS/réseau ;
4. contrôler pool de connexions et mot de passe ;
5. rechercher les erreurs Hikari/Flyway/PostgreSQL ;
6. ne pas redémarrer en boucle si une migration est partiellement appliquée.

## 5. Connexion web impossible

- vérifier HTTPS et cookie Secure ;
- vérifier que frontend et API ont la même origine en bêta ;
- inspecter 401/403 et CSRF ;
- initialiser `/api/v1/auth/csrf` ;
- supprimer les anciens cookies du domaine ngrok ;
- vérifier session révoquée/expirée ;
- contrôler la limite de tentatives.

## 6. Android ne se connecte pas

- émulateur local : `10.0.2.2`, pas `localhost` ;
- ngrok : ajouter `/api/v1` ;
- release : HTTPS obligatoire ;
- vérifier token effacé après logout ;
- contrôler l'heure de l'appareil et le certificat ;
- tester le health endpoint dans le navigateur du téléphone.

## 7. Solde contesté

1. exporter les dépenses ;
2. relever profils, présences et contraintes à l'instant du calcul ;
3. vérifier type NORMAL/GLOBAL/STAY ;
4. vérifier mode avancé ;
5. vérifier taux de change ;
6. recalculer les poids selon le document 04 ;
7. vérifier arrondis au centime ;
8. rechercher une modification rétroactive de profil ;
9. conserver un cas de reproduction et ajouter un test avant correction.

## 8. Secret exposé

1. révoquer/rotater immédiatement ;
2. arrêter le service si le risque l'exige ;
3. vérifier logs, historique Git et CI ;
4. supprimer du dernier commit puis nettoyer l'historique avec un outil adapté ;
5. invalider sessions si token de session concerné ;
6. examiner les accès Supabase/ngrok ;
7. documenter l'incident et notifier selon les obligations applicables.

## 9. Migration échouée

- ne pas modifier manuellement `flyway_schema_history` sans diagnostic ;
- sauvegarder l'état actuel ;
- identifier les instructions exécutées ;
- tester une migration corrective sur copie ;
- restaurer si l'état n'est pas récupérable ;
- documenter le rollback.

## 10. Restauration

1. arrêter les écritures ;
2. créer une sauvegarde de l'état incident ;
3. restaurer dans une base distincte d'abord ;
4. contrôler `flyway_schema_history`, comptes de lignes et parcours ;
5. basculer la configuration ;
6. relancer et vérifier readiness ;
7. informer les utilisateurs de la fenêtre de perte éventuelle.
