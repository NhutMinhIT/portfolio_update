#!/usr/bin/env bash
# Connect to the server over SSH and run scripts/deploy/remote-deploy.sh there:
# git pull in APP_DIR, then docker compose up -d --build.
#
#   In GitHub Actions  settings come from the repository's secrets and variables.
#   By hand            bash scripts/deploy/ssh-deploy.sh [--check] [--env-file .env]
#
# --check connects and checks the server (folder, git access, docker) without changing anything.
set -Eeuo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=scripts/deploy/lib.sh
. "$here/lib.sh"

mode=deploy
env_file=""
while [ $# -gt 0 ]; do
  case "$1" in
    --check) mode=check ;;
    --env-file) env_file="${2:?--env-file needs a path}"; shift ;;
    -h | --help) sed -n '2,8p' "$0"; exit 0 ;;
    *) die "unknown option: $1" ;;
  esac
  shift
done

# Run by hand, the settings come from .env; in GitHub Actions the workflow sets them.
if [ -z "$env_file" ] && [ -z "${GITHUB_ACTIONS:-}" ]; then
  env_file="$(repo_root)/.env"
fi
[ -z "$env_file" ] || load_env_file "$env_file"

require_vars SSH_HOST SSH_USER APP_DIR
SSH_PORT="${SSH_PORT:-22}"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

# The private key: a file on this machine (by hand) or the key itself (the GitHub secret).
if [ -n "${SSH_PRIVATE_KEY_FILE:-}" ]; then
  key_file="$(expand_home "$SSH_PRIVATE_KEY_FILE")"
  [ -f "$key_file" ] || die "SSH_PRIVATE_KEY_FILE not found: $key_file"
elif [ -n "${SSH_PRIVATE_KEY:-}" ]; then
  key_file="$tmp/deploy_key"
  printf '%s\n' "$SSH_PRIVATE_KEY" > "$key_file"
  chmod 600 "$key_file"
else
  die "no SSH key: set SSH_PRIVATE_KEY_FILE in .env, or the SSH_PRIVATE_KEY secret"
fi

ssh_opts=(
  -i "$key_file" -p "$SSH_PORT"
  -o BatchMode=yes -o IdentitiesOnly=yes -o ConnectTimeout=20
  # A docker build can print nothing for minutes; keep the connection alive meanwhile.
  -o ServerAliveInterval=30 -o ServerAliveCountMax=10
)
# The server's host key: pinned when SSH_KNOWN_HOSTS is set (deploy:secrets sets it).
if [ -n "${SSH_KNOWN_HOSTS:-}" ]; then
  printf '%s\n' "$SSH_KNOWN_HOSTS" > "$tmp/known_hosts"
  ssh_opts+=(-o StrictHostKeyChecking=yes -o "UserKnownHostsFile=$tmp/known_hosts")
elif [ -n "${GITHUB_ACTIONS:-}" ]; then
  echo "::warning::SSH_KNOWN_HOSTS is not set, so the server's key is trusted as offered. Run npm run deploy:secrets to pin it."
  ssh-keyscan -p "$SSH_PORT" "$SSH_HOST" > "$tmp/known_hosts" 2>/dev/null || true
  [ -s "$tmp/known_hosts" ] || die "cannot reach $SSH_HOST on port $SSH_PORT"
  ssh_opts+=(-o StrictHostKeyChecking=yes -o "UserKnownHostsFile=$tmp/known_hosts")
else
  # By hand: your own ~/.ssh/known_hosts, adding the server the first time.
  ssh_opts+=(-o StrictHostKeyChecking=accept-new)
fi

info "$mode: $SSH_USER@$SSH_HOST:$SSH_PORT, $APP_DIR"

# The settings travel in front of the script on stdin, so the token is never part of a command
# line (where ps could show it) and is never written to a file on the server.
{
  for name in APP_DIR DEPLOY_BRANCH GIT_PULL_USERNAME GIT_PULL_TOKEN HEALTHCHECK_URL DOCKER_PRUNE; do
    if [ -n "${!name:-}" ]; then printf 'export %s=%q\n' "$name" "${!name}"; fi
  done
  printf 'export DEPLOY_MODE=%q\n' "$mode"
  if [ -n "${GITHUB_SHA:-}" ]; then printf 'export DEPLOY_SHA=%q\n' "$GITHUB_SHA"; fi
  cat "$here/remote-deploy.sh"
} | ssh "${ssh_opts[@]}" "$SSH_USER@$SSH_HOST" 'bash -s'
