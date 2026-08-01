# Sauvegarde et restauration PostgreSQL

Cette procédure concerne les environnements PostgreSQL utilisés par ACHABITATION.

## Préconditions

- Les variables `DATABASE_USER`, `DATABASE_PASSWORD` et `DATABASE_URL` sont fournies par l’environnement ou un fichier `.env` local non versionné.
- Les sauvegardes sont stockées hors dépôt Git.
- Toute sauvegarde contenant des données réelles est traitée comme sensible.

## Sauvegarde locale

Depuis la racine du dépôt :

```bash
mkdir -p backups
source .env

docker compose -f infra/docker-compose.yml exec -T postgres \
  pg_dump -U "$DATABASE_USER" -d achabitation --format=custom --no-owner --no-acl \
  > "backups/achabitation-$(date +%Y%m%d-%H%M%S).dump"
```

Script fourni :

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/achabitation \
  ./scripts/backup-postgres.sh
```

## Restauration locale

La restauration remplace le contenu de la base cible. Elle doit être exécutée uniquement sur un environnement contrôlé.

```bash
source .env
BACKUP_FILE="backups/achabitation-YYYYMMDD-HHMMSS.dump"

docker compose -f infra/docker-compose.yml exec -T postgres \
  psql -U "$DATABASE_USER" -d achabitation -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"

docker compose -f infra/docker-compose.yml exec -T postgres \
  pg_restore -U "$DATABASE_USER" -d achabitation --clean --if-exists --no-owner --no-acl \
  < "$BACKUP_FILE"
```

Script fourni :

```bash
DATABASE_URL=postgresql://user:password@localhost:5432/achabitation \
  ./scripts/restore-postgres.sh backups/achabitation-YYYYMMDDTHHMMSSZ.dump
```

## Sécurité

- Ne pas commiter `.env`, `*.dump`, `*.sql`, `*.backup` ou archives de sauvegarde.
- Chiffrer les sauvegardes exportées hors de l’environnement local.
- Tester régulièrement la restauration.
- Définir une durée de conservation compatible avec la politique de suppression des données.

## Exigences production

- Sauvegardes automatiques planifiées.
- Chiffrement au repos.
- Journal des restaurations.
- Test de restauration documenté.
- Procédure de purge des sauvegardes contenant des données supprimées par un utilisateur.
