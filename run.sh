#!/usr/bin/env bash
# Robust launcher for the X-Zone site.
# Works around lazy-nvm shells that can choke on `npm`/`node`.
#
#   ./run.sh          -> dev server (hot reload)   http://localhost:3000
#   ./run.sh build    -> production build
#   ./run.sh start    -> serve the production build
set -e
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  export NVM_DIR="$HOME/.nvm"
  # shellcheck disable=SC1090
  [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
fi

CMD="${1:-dev}"
echo "▸ x-zone :: npm run $CMD"
exec npm run "$CMD"
