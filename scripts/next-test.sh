#!/usr/bin/env bash
# A new Next.js project (App Router, Tailwind), then every component from codergallery.com in one style.
set -uo pipefail
LANG_=$1; STYLE=$2; REPO=$PWD; export CI=1 NEXT_TELEMETRY_DISABLED=1
cd "$RUNNER_TEMP"
npx --yes create-next-app@latest app --"$LANG_" --tailwind --app --src-dir --no-eslint --import-alias '@/*' --use-npm --yes || exit 1
cd app; npm i -D --no-audit --no-fund playwright-core >/dev/null
echo "RESULT next $(node -p "require('next/package.json').version") react $(node -p "require('react/package.json').version")"
echo "::group::init"; npx --yes shadcn@latest init --yes --defaults || exit 1; echo "::endgroup::"
echo "RESULT before: $(node -p "JSON.stringify(require('./components.json').registries||{})")"
S=$([ "$STYLE" = mechanical ] && echo '' || echo "-$STYLE"); FAILED=0
for v in "$([ "$LANG_" = ts ] && echo -ts || echo '')" "$([ "$LANG_" = ts ] && echo -ts-tw || echo -tw)"; do
  T="$S$v"; rm -rf src/components src/app/c .next
  URLS=$(node -e "const c=JSON.parse(process.argv[1]).components;console.log(c.filter(x=>x.styles.includes('$STYLE')).map(x=>'@codergallery/'+x.slug+'$T').join(' '))" "$(curl -fsS https://codergallery.com/r/catalog.json)" 2>/dev/null || true)
  if [ -z "$URLS" ]; then curl -fsS https://codergallery.com/r/catalog.json -o /tmp/c.json; URLS=$(node -e "const c=JSON.parse(require('fs').readFileSync('/tmp/c.json')).components;console.log(c.filter(x=>x.styles.includes('$STYLE')).map(x=>'@codergallery/'+x.slug+'$T').join(' '))"); fi
  echo "RESULT asked$T $(echo $URLS | wc -w)"
  echo "::group::add$T"; npx --yes shadcn@latest add $URLS --yes --overwrite && echo "RESULT added$T" || { echo "RESULT ADD FAILED$T"; FAILED=1; }; echo "::endgroup::"
  node "$REPO/scripts/next-test-pages.mjs" "$REPO" "$T"
  if npx next build > build.log 2>&1; then echo "RESULT build ok$T"; else echo "RESULT BUILD FAILED$T"; tail -80 build.log; FAILED=1; continue; fi
  grep -iE "warn|error" build.log | sort | uniq -c | head -20
  npx next start -p 4300 > start.log 2>&1 & PID=$!; sleep 5
  cp "$REPO/scripts/next-test-look.mjs" . ; node next-test-look.mjs "$T" "$RUNNER_TEMP/shots" || FAILED=1
  grep -iE "error" start.log | sort | uniq -c | head; kill $PID; pkill -f next-server; sleep 1
done
echo "RESULT after: $(node -p "JSON.stringify(require('./components.json').registries||{})")"
exit $FAILED
