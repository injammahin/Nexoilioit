#!/usr/bin/env bash
# Pull the latest code from GitHub, build, and publish to public_html.
# Usage on the server:  bash ~/nexolioit/deploy.sh
# Daily cron (publishes queued articles):  0 6 * * * bash $HOME/nexolioit/deploy.sh >> $HOME/deploy.log 2>&1
set -euo pipefail
trap 'echo "✗ Deploy failed on line $LINENO: $BASH_COMMAND" >&2' ERR

APP_DIR="$HOME/nexolioit"
WEB_DIR="$HOME/public_html"

# Load Node if it was installed with nvm (nvm is not strict-mode safe, so relax while loading it)
export NVM_DIR="$HOME/.nvm"
if [ -s "$NVM_DIR/nvm.sh" ]; then
  set +eu
  . "$NVM_DIR/nvm.sh"
  set -eu
fi
echo "→ Using Node $(node -v)"

cd "$APP_DIR"
echo "→ Pulling latest code"
# files the build regenerates (blog index, publishing queue) must not block the pull
git checkout -- src/data/blog-long.json src/data/publish-schedule.json 2>/dev/null || true
git pull --ff-only origin main

# fresh install only when dependencies changed (rollup/esbuild native binaries must match this server)
LOCK_SUM=$(md5sum package-lock.json | cut -d' ' -f1)
if [ ! -d node_modules ] || [ "$(cat .deps-installed 2>/dev/null)" != "$LOCK_SUM" ]; then
  echo "→ Installing dependencies"
  rm -rf node_modules
  npm ci --no-audit --no-fund --include=optional
  echo "$LOCK_SUM" > .deps-installed
else
  echo "→ Dependencies unchanged"
fi

echo "→ Building"
npm run build

echo "→ Publishing to $WEB_DIR"
mkdir -p "$WEB_DIR"
# Replace the site, but never touch SSL validation or cPanel folders (no rsync needed)
find "$WEB_DIR" -mindepth 1 -maxdepth 1 ! -name '.well-known' ! -name 'cgi-bin' -exec rm -rf {} +
cp -a dist/. "$WEB_DIR/"

echo "✓ Deployed $(git log -1 --format='%h %s')"

# Follow-up emails for checklist subscribers (days 2, 5 and 9). Never fails the deploy.
command -v php >/dev/null && php "$WEB_DIR/api/drip.php" || true

# Tell Bing, Yandex and other IndexNow engines about new URLs (Bing also feeds ChatGPT search). Never fails the deploy.
# The first run sends every URL; later runs send only pages not sent before (e.g. today's queued articles).
KEY_FILE=$(ls dist/ | grep -E '^[0-9a-f]{32}\.txt$' | head -1 || true)
SENT="$APP_DIR/.indexnow-sent"
if [ -n "$KEY_FILE" ] && [ -f dist/urls.txt ] && command -v curl >/dev/null; then
  KEY="${KEY_FILE%.txt}"
  touch "$SENT"
  NEW=$(grep -vxF -f "$SENT" dist/urls.txt || true)
  if [ -z "$NEW" ]; then
    echo "→ IndexNow: no new URLs"
  else
    URLS=$(printf '%s\n' "$NEW" | sed 's/.*/"&"/' | paste -sd, -)
    CODE=$(curl -s -o /dev/null -w '%{http_code}' -X POST 'https://api.indexnow.org/indexnow' \
      -H 'Content-Type: application/json; charset=utf-8' \
      -d "{\"host\":\"nexolioit.com\",\"key\":\"$KEY\",\"keyLocation\":\"https://nexolioit.com/$KEY_FILE\",\"urlList\":[$URLS]}" || true)
    echo "→ IndexNow notified ($(printf '%s\n' "$NEW" | wc -l) new URLs, HTTP $CODE)"
    case "$CODE" in 200|202) printf '%s\n' "$NEW" >> "$SENT" ;; esac
  fi
fi
