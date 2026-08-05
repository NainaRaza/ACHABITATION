#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

fail() {
  echo "[SECURITY] $*" >&2
  exit 1
}

tracked_files="$(git ls-files)"

printf '[SECURITY] Vérification du fichier d’environnement unique...\n'
env_files="$(printf '%s\n' "$tracked_files" | grep -E '(^|/)\.env($|\.)' || true)"
invalid_env_files="$(printf '%s\n' "$env_files" | grep -vE '^\.env\.example$' || true)"
if [[ -n "$invalid_env_files" ]]; then
  printf '%s\n' "$invalid_env_files" >&2
  fail "Seul .env.example peut être versionné. Les fichiers .env réels restent locaux."
fi

printf '[SECURITY] Vérification des artefacts locaux suivis par Git...\n'
forbidden_files="$(printf '%s\n' "$tracked_files" | grep -E '(^|/)(target|build|\.gradle|\.kotlin|node_modules|\.idea|data|playwright-report|test-results)/|(^|/)local\.properties$|\.log$|\.mv\.db$|\.trace\.db$|\.lock\.db$|(^|/)tatus$|(^|/)winget$' || true)"
if [[ -n "$forbidden_files" ]]; then
  printf '%s\n' "$forbidden_files" >&2
  fail "Des fichiers générés, locaux ou sensibles sont suivis par Git."
fi

printf '[SECURITY] Vérification des traces d’infrastructure et secrets connus...\n'
known_leaks="$(git grep -naE 'sb_secret_[A-Za-z0-9_-]+|packages\.applied-caas|internal\.api\.openai\.org|jdbc:postgresql://[^/[:space:]]+:[^@[:space:]]+@' -- . ':(exclude)**/*.md' 2>/dev/null || true)"
if [[ -n "$known_leaks" ]]; then
  printf '%s\n' "$known_leaks" >&2
  fail "Une clé, une URL interne ou des identifiants intégrés à une URL ont été détectés."
fi

printf '[SECURITY] Vérification des affectations de secrets évidentes...\n'
suspected_secrets="$({
  git grep -naE '(password|passwd|secret|api[_-]?key|private[_-]?key)[[:space:]]*[:=][[:space:]]*[A-Za-z0-9_./+=-]{24,}' -- . \
    ':(exclude)**/*.md' \
    ':(exclude)**/*.patch' \
    ':(exclude)frontend-web/package-lock.json' 2>/dev/null || true
} | grep -viE 'CHANGE_ME|REMPLACER|example|placeholder|must be set|\$\{|passwordEncoder|password-reset|reset-token' || true)"
if [[ -n "$suspected_secrets" ]]; then
  printf '%s\n' "$suspected_secrets" >&2
  fail "Une valeur ressemblant à un secret est présente dans un fichier suivi."
fi

printf '[SECURITY] OK\n'
