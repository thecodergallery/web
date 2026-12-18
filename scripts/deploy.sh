#!/bin/sh
# Build the site and add the output as a new commit on the 'deploy' branch.
# Staging (Hostinger) pulls that branch into the /web folder of the site.
set -e
# CI sets DEPLOY_REMOTE to a URL that carries a token; locally it falls back to the public URL (uses your git credentials).
REMOTE="${DEPLOY_REMOTE:-https://github.com/thecodergallery/web}"
ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"
npm run build >/dev/null
npm run build:theme >/dev/null
rm -rf /tmp/cg-deploy
git clone -q --depth 1 --branch deploy "$REMOTE" /tmp/cg-deploy
cd /tmp/cg-deploy
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r "$ROOT/dist/." .
# WordPress theme, pulled by the blog's cg-theme-sync mu-plugin (wordpress/migrate/cg-theme-sync.php)
mkdir -p wp-theme && cp "$ROOT/dist-theme/codergallery.zip" wp-theme/
git add -A
if git diff --cached --quiet; then echo "no changes"; exit 0; fi
git -c user.name="CoderGallery" -c user.email="hello@codergallery.com" commit -qm "Build from main $(git -C "$ROOT" rev-parse --short HEAD)"
git push -q origin deploy
echo "deploy branch updated: $(git rev-parse --short HEAD)"
