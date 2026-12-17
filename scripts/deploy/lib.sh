# Helpers shared by the deploy scripts. Source this file; do not run it.

die() { printf 'error: %s\n' "$*" >&2; exit 1; }
info() { printf '==> %s\n' "$*"; }

# The repository root (this file lives in scripts/deploy).
repo_root() { (cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd); }

# Names read by load_env_file, in file order.
ENV_KEYS=()

# Read KEY=VALUE lines from a dotenv file into the environment without running it as shell code.
# Blank lines and lines starting with # are skipped, "export " in front of a line is allowed, and
# one pair of quotes around a value is removed. Comments go on their own line.
load_env_file() {
  local file="$1" line key value
  [ -f "$file" ] || die "$file not found. Copy .env.example to .env and fill it in."
  while IFS= read -r line || [ -n "$line" ]; do
    line="${line%$'\r'}"
    case "$(printf '%s' "$line" | sed 's/^[[:space:]]*//')" in '' | '#'*) continue ;; esac
    line="${line#export }"
    key="${line%%=*}"
    [ "$key" != "$line" ] || die "$file: expected KEY=VALUE, got: $line"
    key="$(printf '%s' "$key" | tr -d '[:space:]')"
    printf '%s' "$key" | grep -Eq '^[A-Za-z_][A-Za-z0-9_]*$' || die "$file: not a valid name: $key"
    value="${line#*=}"
    case "$value" in
      \"*\") value="${value#\"}"; value="${value%\"}" ;;
      \'*\') value="${value#\'}"; value="${value%\'}" ;;
    esac
    export "$key=$value"
    ENV_KEYS+=("$key")
  done < "$file"
}

# Stop with one message naming every variable in the list that is empty.
require_vars() {
  local name missing=()
  for name in "$@"; do
    [ -n "${!name:-}" ] || missing+=("$name")
  done
  [ ${#missing[@]} -eq 0 ] && return 0
  if [ -n "${GITHUB_ACTIONS:-}" ]; then
    die "not set: ${missing[*]}. Fill them in .env, then run npm run deploy:secrets (they go to Settings > Secrets and variables > Actions)"
  fi
  die "not set: ${missing[*]} (fill them in .env)"
}

# ~/path -> $HOME/path
expand_home() {
  case "$1" in
    "~/"*) printf '%s/%s' "$HOME" "${1#\~/}" ;;
    *) printf '%s' "$1" ;;
  esac
}
