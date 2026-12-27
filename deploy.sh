#!/usr/bin/env bash
# Pull the latest code from GitHub, build, and publish to public_html.
# Usage on the server:  bash ~/nexolioit/deploy.sh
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
git pull --ff-only origin main

echo "→ Installing dependencies"
# fresh install so Linux build tools (rollup/esbuild native binaries) always match this server
rm -rf node_modules
npm ci --no-audit --no-fund --include=optional

echo "→ Building"
npm run build

echo "→ Publishing to $WEB_DIR"
mkdir -p "$WEB_DIR"
# Replace the site, but never touch SSL validation or cPanel folders (no rsync needed)
find "$WEB_DIR" -mindepth 1 -maxdepth 1 ! -name '.well-known' ! -name 'cgi-bin' -exec rm -rf {} +
cp -a dist/. "$WEB_DIR/"

echo "✓ Deployed $(git log -1 --format='%h %s')"

# Tell Bing, Yandex and other IndexNow engines about every URL (Bing also feeds ChatGPT search). Never fails the deploy.
KEY_FILE=$(ls dist/ | grep -E '^[0-9a-f]{32}\.txt$' | head -1 || true)
if [ -n "$KEY_FILE" ] && [ -f dist/urls.txt ] && command -v curl >/dev/null; then
  KEY="${KEY_FILE%.txt}"
  URLS=$(sed 's/.*/"&"/' dist/urls.txt | paste -sd, -)
  CODE=$(curl -s -o /dev/null -w '%{http_code}' -X POST 'https://api.indexnow.org/indexnow' \
    -H 'Content-Type: application/json; charset=utf-8' \
    -d "{\"host\":\"nexolioit.com\",\"key\":\"$KEY\",\"keyLocation\":\"https://nexolioit.com/$KEY_FILE\",\"urlList\":[$URLS]}" || true)
  echo "→ IndexNow notified ($(wc -l < dist/urls.txt) URLs, HTTP $CODE)"
fi
