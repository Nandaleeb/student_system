#!/usr/bin/env bash
set -euo pipefail

# Build + prepare an upload folder for studentwebsite.free.nf (InfinityFree style hosting).

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Installing dependencies (if needed)"
if [ ! -d node_modules ]; then
  npm install
fi

echo "==> Building Vite app"
npm run build

echo "==> Preparing deploy/htdocs"
rm -rf deploy
mkdir -p deploy/htdocs

# Copy static React build output
cp -R dist/* deploy/htdocs/

# Copy PHP API + config
cp -R api deploy/htdocs/
mkdir -p deploy/htdocs/config
cp config/db.php deploy/htdocs/config/db.php

# Copy .htaccess for SPA routing
cp hosting/.htaccess deploy/htdocs/.htaccess

echo "\nDone! Upload everything inside deploy/htdocs to your hosting folder: htdocs"
