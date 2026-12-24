# AGENTS.md: CoderGallery (thecodergallery/web)

Read this first, then `docs/DESIGN_SYSTEM.md` and `docs/COMPONENT_STANDARDS.md` before building or changing any component.
This file is for any AI coding tool (Claude, Codex, Cursor) and for humans.

## What this repo is
codergallery.com: a free, MIT-licensed React component gallery and shadcn-style registry (`@codergallery`).
React 19 + Vite 8 + TypeScript, static prerendering. Tailwind 3 is used by the site; components ship in four flavours.
`main` = source. `deploy` = built files (never edit by hand). Hostinger serves `deploy` at `public_html/web`.
The WordPress blog (`/blog`) is separate: never touch or overwrite it.

## Commands
- `npm ci` then `npm run typecheck`, `npm run typecheck:flavors`, `npm run lint`, `npm run check:props`
- `npm run build` runs everything: sandbox runtime, flavour generation, registry JSON (`public/r`), Vite client + SSR, prerender
- `npm run dev` to work locally. `VITE_SHOW_ALL=1 npm run dev` also shows hidden (unpublished) components
- `sh scripts/deploy.sh` builds and pushes to `deploy` (CI does this for you on merge to `main`)

## Hard rules
1. One component per branch and PR. Branch `component/<name>`. Never push straight to `main` or `deploy`.
2. Every component has 4 flavours (see standards). `flavors/js-tw/*` is GENERATED: edit `flavors/ts-tw/*.tsx`, then run `node scripts/gen-flavors.mjs` (or `npm run build`) and commit the result. CI fails if it is out of date.
3. A component may import only `react` and its own relative files. The registry build throws on anything else.
4. New components stay hidden: do not add the slug to `src/registry/published.json` until the owner approves publishing.
5. A reference component (React Bits or any site) is inspiration for the IDEA only. Never copy or fetch their code, CSS, assets, names or copy.
6. Never change DNS, delete Hostinger sites/files/databases, or touch `wordpress/` and the blog without explicit owner approval.
7. Say "not verified" for anything you did not actually run. Passing automated checks is not WCAG conformance, so never claim it.

## Release flow
PR -> CI green (`.github/workflows/ci.yml`) -> merge to `main` -> `deploy.yml` runs the same checks and updates the `deploy` branch -> Hostinger pulls `deploy` into `public_html/web` -> verify the live URL.
Add `[skip deploy]` to a merge commit message to skip. Roll back by reverting the merge on `main` (the workflow rebuilds `deploy`).
Whether Hostinger pulls `deploy` automatically is not set up in this repo. Check, and if the live site did not change, trigger "Deploy website Git repository" (branch `deploy`, directory `web`) in hPanel or through the Hostinger MCP. See `hosting/README.md`.

## Where things are
- `src/registry/components/` JS + CSS flavour (hand-written) and the shared `.css`
- `flavors/ts-css`, `flavors/ts-tw` hand-written TypeScript flavours; `flavors/js-tw` generated
- `src/registry/meta.json` list, names, categories, taglines
- `src/registry/index.tsx` docs definitions: defaults, live controls, props table, preview, usage
- `src/registry/published.json` which components are visible on the site
- `checks/` one-off test scripts (browser gates, contrast); paths inside are machine-specific, see `checks/README.md`
- `hosting/`, `wordpress/` server files and blog theme
- `src/ui-styles/` other looks for the same components (Glass, Soft), see `docs/UI_STYLES.md`
- `mcp/` the CoderGallery MCP server
