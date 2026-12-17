#!/usr/bin/env bash
# Runs on the server: ssh-deploy.sh streams it over SSH with these settings exported in front.
#
#   APP_DIR            the clone of this repository on the server (required)
#   DEPLOY_BRANCH      branch to pull (default main)
#   GIT_PULL_USERNAME  GitHub username for git pull over HTTPS
#   GIT_PULL_TOKEN     GitHub personal access token with read access to the repository
#   HEALTHCHECK_URL    URL that has to answer after the restart (optional)
#   DOCKER_PRUNE       true (default) deletes dangling images left by older builds
#   DEPLOY_MODE        deploy (default), or check to test everything and change nothing
#   DEPLOY_SHA         the commit that passed CI; the pulled code has to contain it (optional)
set -Eeuo pipefail

main() {
  log() { printf '\n==> %s\n' "$*"; }
  fail() { printf '\nerror: %s\n' "$*" >&2; exit 1; }
  trap 'printf "\nerror: the deploy stopped at line %s of remote-deploy.sh\n" "$LINENO" >&2' ERR

  local branch="${DEPLOY_BRANCH:-main}" mode="${DEPLOY_MODE:-deploy}"
  [ -n "${APP_DIR:-}" ] || fail "APP_DIR is not set"

  command -v git >/dev/null 2>&1 || fail "git is not installed on the server"
  cd "$APP_DIR" 2>/dev/null || fail "folder not found on the server: $APP_DIR"
  git rev-parse --is-inside-work-tree >/dev/null 2>&1 || fail "$APP_DIR is not a git clone"

  local compose=()
  if docker compose version >/dev/null 2>&1; then
    compose=(docker compose)
  elif command -v docker-compose >/dev/null 2>&1; then
    compose=(docker-compose)
  else
    fail "docker compose is not installed on the server"
  fi
  docker info >/dev/null 2>&1 ||
    fail "$(whoami) cannot use Docker. Run once on the server: sudo usermod -aG docker $(whoami), then log in again"

  # git never asks for a password here: a missing or wrong token fails the deploy instead of
  # leaving it waiting for input. The helper reads the token from the environment, so it is
  # not stored in .git/config or in a credentials file.
  export GIT_TERMINAL_PROMPT=0
  local git_auth=()
  if [ -n "${GIT_PULL_TOKEN:-}" ]; then
    export GIT_PULL_USERNAME="${GIT_PULL_USERNAME:-x-access-token}" GIT_PULL_TOKEN
    git_auth=(-c credential.helper= -c 'credential.helper=!f() { test "$1" = get || return 0; echo "username=$GIT_PULL_USERNAME"; echo "password=$GIT_PULL_TOKEN"; }; f')
  fi
  git_remote() { git ${git_auth[@]+"${git_auth[@]}"} "$@"; }

  log "Repository $(git remote get-url origin | sed -E 's#(://)[^@/]+@#\1#'), branch $branch"

  if [ "$mode" = check ]; then
    git_remote ls-remote --exit-code origin "refs/heads/$branch" >/dev/null ||
      fail "cannot read origin/$branch from GitHub: check GIT_PULL_USERNAME and GIT_PULL_TOKEN"
    echo "git: can read origin/$branch"
    "${compose[@]}" config --quiet || fail "docker-compose.yml in $APP_DIR is not valid"
    echo "docker: $("${compose[@]}" version --short 2>/dev/null || echo ok), compose file valid"
    if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
      echo "warning: files changed on the server; git pull --ff-only stops on them:"
      git status --short --untracked-files=no
    fi
    log "Server ready: $(whoami)@$(hostname), $APP_DIR, on $(git rev-parse --abbrev-ref HEAD) at $(git rev-parse --short HEAD)"
    return 0
  fi

  if [ "$(git rev-parse --abbrev-ref HEAD)" != "$branch" ]; then
    log "Switching to $branch"
    git_remote fetch origin "$branch"
    git checkout "$branch"
  fi

  local before after
  before="$(git rev-parse --short HEAD)"
  log "git pull origin $branch"
  git_remote pull --ff-only origin "$branch"
  after="$(git rev-parse --short HEAD)"
  echo "$before -> $after: $(git log -1 --format=%s)"

  if [ -n "${DEPLOY_SHA:-}" ] && ! git merge-base --is-ancestor "$DEPLOY_SHA" HEAD 2>/dev/null; then
    fail "the code on the server does not contain $DEPLOY_SHA, the commit that passed the checks"
  fi

  log "docker compose up -d --build"
  "${compose[@]}" up -d --build
  "${compose[@]}" ps

  if [ -n "${HEALTHCHECK_URL:-}" ]; then
    log "Waiting for $HEALTHCHECK_URL"
    command -v curl >/dev/null 2>&1 || fail "curl is not installed on the server; install it or leave HEALTHCHECK_URL empty"
    local try=1
    until curl -fsS -o /dev/null --max-time 5 "$HEALTHCHECK_URL"; do
      if [ "$try" -ge 30 ]; then
        "${compose[@]}" logs --tail 80 || true
        fail "$HEALTHCHECK_URL did not answer within 60 s"
      fi
      try=$((try + 1))
      sleep 2
    done
    echo "answering"
  fi

  if [ "${DOCKER_PRUNE:-true}" = true ]; then
    log "Deleting dangling images"
    docker image prune -f
  fi

  log "Deployed $after"
}

# stdin is the rest of this script, so nothing inside may read it.
main "$@" </dev/null
