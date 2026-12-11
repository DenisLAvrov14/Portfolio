#!/usr/bin/env bash
# Build the site and publish it to denisnesterov.com.
# Usage (Git Bash, from the repo root):  bash deploy/deploy.sh
# Needs: `ssh vzakone` working (key loaded in ssh-agent).
set -euo pipefail

HOST=${DEPLOY_HOST:-vzakone}
WEBROOT=/var/www/denisnesterov.com
STAGE='~/denisnesterov-release'

echo "→ build"
pnpm build

echo "→ upload"
ssh "$HOST" "rm -rf $STAGE && mkdir -p $STAGE"
tar -C dist -czf - . | ssh "$HOST" "tar -xzf - -C $STAGE"

echo "→ publish"
# rsync on the server: replaces changed files and removes deleted ones.
ssh "$HOST" "rsync -a --delete $STAGE/ $WEBROOT/ && rm -rf $STAGE"

echo "✓ https://denisnesterov.com"
