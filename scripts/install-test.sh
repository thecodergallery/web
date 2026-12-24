#!/usr/bin/env bash
# A new Vite + Tailwind project, set up the way the shadcn docs say, then the install commands from codergallery.com.
set -euo pipefail
LANG_=$1; REPO=$PWD; export CI=1
cd "$RUNNER_TEMP"
npm create vite@latest app -- --template "$([ "$LANG_" = ts ] && echo react-ts || echo react)" --no-interactive
cd app
npm i --no-audit --no-fund
npm i --no-audit --no-fund tailwindcss @tailwindcss/vite playwright-core
[ "$LANG_" = ts ] && npm i -D --no-audit --no-fund @types/node
EXT=$([ "$LANG_" = ts ] && echo ts || echo js)
cat > vite.config.$EXT <<'V'
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ plugins: [react(), tailwindcss()], resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } } });
V
echo '@import "tailwindcss";' > src/index.css
if [ "$LANG_" = ts ]; then
  sed -i '0,/"compilerOptions": {/s##"compilerOptions": {\n    "paths": { "@/*": ["./src/*"] },#' tsconfig.app.json
  sed -i '0,/{/s##{\n  "compilerOptions": { "paths": { "@/*": ["./src/*"] } },#' tsconfig.json
else
  echo '{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }' > jsconfig.json
fi
echo "::group::shadcn init"; npx --yes shadcn@latest init --yes --defaults; echo "::endgroup::"
cat components.json
if [ "$LANG_" = ts ]; then ONE="usage-pricing-soft-ts kanban-board-soft-ts-tw booking-widget-glass-ts modal-ts"; CSS=-ts; TW=-ts-tw
else ONE="usage-pricing-soft kanban-board-soft-tw booking-widget-glass modal"; CSS=''; TW=-tw; fi
for s in $ONE; do echo "::group::add $s"; npx --yes shadcn@latest add "https://codergallery.com/r/$s.json" --yes; echo "::endgroup::"; echo "RESULT added $s"; done
find src -path '*UsagePricing*' -o -path '*KanbanBoard*' -o -path '*BookingWidget*' -o -path '*Modal*'
node "$REPO/scripts/install-test-app.mjs" UsagePricing KanbanBoard BookingWidget
[ "$LANG_" = ts ] && npx tsc -p tsconfig.app.json --noEmit && echo "RESULT types ok"
npx vite build && echo "RESULT build ok"
(npx vite preview --port 4199 &) ; sleep 3
cp "$REPO/scripts/install-test-look.mjs" . && node install-test-look.mjs
# Then all 110 Soft components, once with CSS and once with Tailwind.
for v in "$CSS" "$TW"; do
  rm -rf src/components
  URLS=$(node -e "const m=require('$REPO/src/registry/meta.json').items,fs=require('fs');console.log(m.filter(x=>fs.existsSync('$REPO/src/ui-styles/soft/'+x.file+'.css')).map(x=>'https://codergallery.com/r/'+x.slug+'-soft$v.json').join(' '))")
  echo "::group::add all soft$v"; npx --yes shadcn@latest add $URLS --yes --overwrite; echo "::endgroup::"
  echo "RESULT soft$v folders: $(find src/components -mindepth 1 -maxdepth 1 -type d ! -name ui | wc -l)"
  node "$REPO/scripts/install-test-app.mjs" --all
  if [ "$LANG_" = ts ]; then npx tsc -p tsconfig.app.json --noEmit && echo "RESULT all types ok"; fi
  npx vite build | tail -3 && echo "RESULT all soft$v build ok"
done
