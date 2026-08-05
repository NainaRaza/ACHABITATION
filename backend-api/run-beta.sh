#!/usr/bin/env bash
set -euo pipefail

BACKEND_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$BACKEND_DIR/.." && pwd)"
ENV_FILE="$ROOT_DIR/.env"
cd "$BACKEND_DIR"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Fichier .env introuvable à la racine. Copie .env.example vers .env puis renseigne la connexion PostgreSQL Supabase." >&2
  exit 1
fi

managed_variables=(
  SPRING_PROFILES_ACTIVE SPRING_CONFIG_LOCATION SPRING_CONFIG_ADDITIONAL_LOCATION
  SPRING_APPLICATION_JSON SPRING_DATASOURCE_URL SPRING_DATASOURCE_USERNAME
  SPRING_DATASOURCE_PASSWORD SPRING_DATASOURCE_DRIVER_CLASS_NAME
  SPRING_DATASOURCE_HIKARI_MAXIMUM_POOL_SIZE SPRING_DATASOURCE_HIKARI_MINIMUM_IDLE
  SPRING_FLYWAY_ENABLED SPRING_JPA_HIBERNATE_DDL_AUTO SPRING_H2_CONSOLE_ENABLED
  SERVER_PORT DATABASE_URL DATABASE_USER DATABASE_PASSWORD PORT
  CORS_ALLOWED_ORIGINS APP_PUBLIC_URL AUTH_COOKIE_SECURE AUTH_COOKIE_SAME_SITE
  AUTH_COOKIE_MAX_AGE_DAYS SMTP_HOST SMTP_PORT SMTP_USERNAME SMTP_PASSWORD
  MAIL_FROM SUPABASE_URL SUPABASE_PUBLISHABLE_KEY SUPABASE_SECRET_KEY SUPABASE_JWKS_URL
)
unset "${managed_variables[@]}" 2>/dev/null || true

is_allowed_variable() {
  case "$1" in
    DATABASE_URL|DATABASE_USER|DATABASE_PASSWORD|PORT|CORS_ALLOWED_ORIGINS|APP_PUBLIC_URL|\
    AUTH_COOKIE_SECURE|AUTH_COOKIE_SAME_SITE|AUTH_COOKIE_MAX_AGE_DAYS|SMTP_HOST|SMTP_PORT|\
    SMTP_USERNAME|SMTP_PASSWORD|MAIL_FROM|ACHABITATION_API_BASE_URL) return 0 ;;
    *) return 1 ;;
  esac
}

is_beta_variable() {
  case "$1" in
    DATABASE_URL|DATABASE_USER|DATABASE_PASSWORD|PORT|AUTH_COOKIE_SECURE|AUTH_COOKIE_SAME_SITE|AUTH_COOKIE_MAX_AGE_DAYS) return 0 ;;
    *) return 1 ;;
  esac
}

line_number=0
while IFS= read -r raw_line || [[ -n "$raw_line" ]]; do
  line_number=$((line_number + 1))
  line="${raw_line%$'\r'}"
  [[ -z "${line//[[:space:]]/}" ]] && continue
  [[ "$line" =~ ^[[:space:]]*# ]] && continue

  if [[ "$line" != *=* ]]; then
    echo "Ligne $line_number invalide dans .env : format attendu NOM=VALEUR." >&2
    exit 1
  fi

  name="${line%%=*}"
  value="${line#*=}"
  name="$(printf '%s' "$name" | xargs)"
  value="$(printf '%s' "$value" | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')"

  if ! is_allowed_variable "$name"; then
    echo "Variable inconnue '$name' dans .env (ligne $line_number)." >&2
    exit 1
  fi

  if [[ ${#value} -ge 2 ]]; then
    first="${value:0:1}"
    last="${value: -1}"
    if [[ ( "$first" == '"' && "$last" == '"' ) || ( "$first" == "'" && "$last" == "'" ) ]]; then
      value="${value:1:${#value}-2}"
    fi
  fi

  if is_beta_variable "$name"; then
    export "$name=$value"
  fi
done < "$ENV_FILE"

for required in DATABASE_URL DATABASE_USER DATABASE_PASSWORD; do
  value="${!required:-}"
  if [[ -z "$value" || "$value" =~ REMPLACER|HOST_POOLER|REFERENCE_PROJET|^HOST$|/DATABASE([?;]|$) ]]; then
    echo "La variable $required doit être renseignée avec une vraie valeur dans .env." >&2
    exit 1
  fi
done

if [[ "$DATABASE_URL" != jdbc:postgresql://* ]]; then
  echo "DATABASE_URL doit commencer par jdbc:postgresql://" >&2
  exit 1
fi
if [[ "$DATABASE_URL" =~ ^jdbc:postgresql://[^/]+@ ]]; then
  echo "DATABASE_URL ne doit contenir ni utilisateur ni mot de passe." >&2
  exit 1
fi

case "${AUTH_COOKIE_SAME_SITE:-Strict}" in
  Strict|Lax|None) ;;
  *) echo "AUTH_COOKIE_SAME_SITE doit valoir Strict, Lax ou None." >&2; exit 1 ;;
esac
if [[ "${AUTH_COOKIE_SAME_SITE:-Strict}" == "None" && "${AUTH_COOKIE_SECURE:-true}" != "true" ]]; then
  echo "AUTH_COOKIE_SECURE doit valoir true lorsque AUTH_COOKIE_SAME_SITE=None." >&2
  exit 1
fi

export SPRING_PROFILES_ACTIVE=beta
database_host="${DATABASE_URL#jdbc:postgresql://}"
database_host="${database_host%%[:/]*}"
printf '[BETA] Configuration chargée depuis .env\n'
printf '[BETA] Profil Spring : beta\n'
printf '[BETA] PostgreSQL : %s (mot de passe masqué)\n' "$database_host"
printf '[BETA] Port : %s\n' "${PORT:-8080}"

exec ./mvnw spring-boot:run
