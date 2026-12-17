#!/usr/bin/env bash
# Copy the deploy settings from .env into the GitHub repository for the CI/CD workflow: the SSH
# key, the server address, its host key and the GitHub token become Actions secrets; the other
# deploy settings become Actions variables. Any other name in .env is left out.
# Needs the GitHub CLI, signed in (gh auth login).
#
#   bash scripts/deploy/push-secrets.sh [--env-file .env] [--repo owner/name]
set -Eeuo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=scripts/deploy/lib.sh
. "$here/lib.sh"

env_file="$(repo_root)/.env"
repo=()
while [ $# -gt 0 ]; do
  case "$1" in
    --env-file) env_file="${2:?--env-file needs a path}"; shift ;;
    --repo) repo=(--repo "${2:?--repo needs owner/name}"); shift ;;
    -h | --help) sed -n '2,7p' "$0"; exit 0 ;;
    *) die "unknown option: $1" ;;
  esac
  shift
done

command -v gh >/dev/null 2>&1 || die "GitHub CLI not found. Install it (brew install gh), then: gh auth login"
gh auth status >/dev/null 2>&1 || die "the GitHub CLI is not signed in: gh auth login"

load_env_file "$env_file"
require_vars SSH_HOST SSH_USER SSH_PRIVATE_KEY_FILE APP_DIR GIT_PULL_USERNAME GIT_PULL_TOKEN

key_file="$(expand_home "$SSH_PRIVATE_KEY_FILE")"
[ -f "$key_file" ] || die "SSH_PRIVATE_KEY_FILE not found: $key_file"
grep -q "PRIVATE KEY" "$key_file" || die "$key_file is not a private key (use the file without .pub)"

target="$(gh repo view ${repo[@]+"${repo[@]}"} --json nameWithOwner --jq .nameWithOwner)"
info "Writing to github.com/$target (Settings > Secrets and variables > Actions)"

# Values go to gh on stdin, never on its command line.
set_secret() {
  printf '%s' "$2" | gh secret set "$1" ${repo[@]+"${repo[@]}"} >/dev/null
  printf '  secret    %s\n' "$1"
}
set_variable() {
  if [ -n "$2" ]; then
    gh variable set "$1" --body "$2" ${repo[@]+"${repo[@]}"} >/dev/null
    printf '  variable  %s = %s\n' "$1" "$2"
  else
    gh variable delete "$1" ${repo[@]+"${repo[@]}"} >/dev/null 2>&1 || true
    printf '  variable  %s (empty, removed)\n' "$1"
  fi
}

for key in "${ENV_KEYS[@]}"; do
  value="${!key}"
  case "$key" in
    SSH_PRIVATE_KEY_FILE)
      gh secret set SSH_PRIVATE_KEY ${repo[@]+"${repo[@]}"} < "$key_file" >/dev/null
      printf '  secret    SSH_PRIVATE_KEY (from %s)\n' "$SSH_PRIVATE_KEY_FILE"
      ;;
    SSH_HOST | SSH_KNOWN_HOSTS | GIT_PULL_TOKEN | SSH_PRIVATE_KEY) set_secret "$key" "$value" ;;
    SSH_PORT | SSH_USER | APP_DIR | DEPLOY_BRANCH | GIT_PULL_USERNAME | HEALTHCHECK_URL | DOCKER_PRUNE)
      set_variable "$key" "$value" ;;
    *) printf '  skipped   %s (not a deploy setting)\n' "$key" ;;
  esac
done

# Pin the server's host key, read from here, so the workflow refuses a server that changed.
if [ -z "${SSH_KNOWN_HOSTS:-}" ]; then
  known_hosts="$(ssh-keyscan -p "${SSH_PORT:-22}" "$SSH_HOST" 2>/dev/null || true)"
  [ -n "$known_hosts" ] || die "cannot reach $SSH_HOST on port ${SSH_PORT:-22} to read its host key"
  set_secret SSH_KNOWN_HOSTS "$known_hosts"
fi

info "Done. The next push to main runs lint, tests and the build, then deploys."
