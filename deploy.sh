#!/usr/bin/env bash
# Pull the latest code from GitHub, build, and publish to public_html.
# Usage on the server:  bash ~/nexolioit/deploy.sh
set -euo pipefail

APP_DIR="$HOME/nexolioit"
WEB_DIR="$HOME/public_html"

# Load Node if it was installed with nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

cd "$APP_DIR"
echo "→ Pulling latest code"
git pull --ff-only origin main

echo "→ Installing dependencies"
npm ci --no-audit --no-fund

echo "→ Building"
npm run build

echo "→ Publishing to $WEB_DIR"
mkdir -p "$WEB_DIR"
# Replace the site, but never touch SSL validation or cPanel folders (no rsync needed)
find "$WEB_DIR" -mindepth 1 -maxdepth 1 ! -name '.well-known' ! -name 'cgi-bin' -exec rm -rf {} +
cp -a dist/. "$WEB_DIR/"

echo "✓ Deployed $(git log -1 --format='%h %s')"
