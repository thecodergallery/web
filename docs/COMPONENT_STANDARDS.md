# Component standards

The source of truth for building CoderGallery components. Follow it whether you are a person, Claude, Codex or Cursor.
Verified against the repo scripts on 2026-12-18 (`scripts/build-registry.mjs`, `scripts/gen-flavors.mjs`, `scripts/deploy.sh`).

## 1. Goal and quality bar
Components should feel like our seven full-page templates: rich, specific, premium. Not basic effects, not "AI slop".
- Prefer big, major components (heroes, CTA banners, pricing, feature sections) over tiny effects.
- Every component follows one design system, CoderGallery Mechanical. Read `docs/DESIGN_SYSTEM.md` first. Colours, type, shapes and motion are shared; what makes a component special is its mechanism. Never default-looking cards, lorem or stock-template feel.
- Full-page templates are the exception: each keeps its own look.
- Converted components use no decorative gradients or glows. Components not converted yet that use decorative gradients must expose the `decoration` control (add the slug to the `decorated` set in `src/registry/index.tsx`).
- Full-page templates never reuse a section from another template. Each has its own navbar, footer and sections.
- Light and dark mode both work.
- Settings like React Bits: expose real controls (colours, speed, intensity, size, variants), not just one fixed demo.

## 2. Building from a reference link
1. Look at the reference's live demo (screenshots, behaviour). Do NOT read, fetch or copy its source, CSS or assets. Many are paid Pro components.
2. Write a short brief in your own words: the idea, motion, interaction and which settings it exposes.
3. Make ours different on purpose: own name, own mechanism, own extra features, own implementation. Never reuse their name, copy text or assets.
4. Build it with the checklist below. Prefer the bigger, richer version of the idea.

## 3. The four flavours (all required)
For a component named `Foo` (slug `foo`):
| Flavour | File | How it is made |
|---|---|---|
| JavaScript + CSS | `src/registry/components/Foo.jsx` + `Foo.css` | Mechanical: `Foo.css` hand-written, `Foo.jsx` made by `node scripts/sync-component.mjs Foo foo`. Older: hand-written |
| TypeScript + CSS | `flavors/ts-css/Foo.tsx` (uses the same `Foo.css`) | hand-written |
| TypeScript + Tailwind | `flavors/ts-tw/Foo.tsx` | Mechanical: made by the same `sync-component.mjs` command. Older: hand-written |
| JavaScript + Tailwind | `flavors/js-tw/Foo.jsx` | GENERATED from `ts-tw` by `node scripts/gen-flavors.mjs` (also run by `npm run build`). Never hand-edit. Commit the output. |

All four must behave identically. Install commands: `foo` (JS+CSS), `foo-ts`, `foo-tw`, `foo-ts-tw`.
Rules enforced by `scripts/build-registry.mjs`: a component may import only `react` and relative files (anything else throws, so list real dependencies explicitly or avoid them). Page templates import their sections as `./SectionName` and each section must be in `meta.json`. `'use client'` is added automatically. `public/r` is generated and not committed.

## 4. Registering a component
1. `src/registry/meta.json`, add to `items`: `{ "slug", "name", "file", "category", "isNew", "tagline" }`. The category must exist in `categories`.
2. `src/registry/index.tsx`: import the JS+CSS component, then add `defs['<slug>']` with `defaults`, `controls` (colour, range, select, etc.), `props` table rows (name, type, default, description), `preview(v)` and `usage(v)`. Use an existing entry such as `aurora` as the model. Add a custom demo in `src/registry/Demos.tsx` only if the preview needs scroll containers or other setup.
3. Do NOT add the slug to `src/registry/published.json` until the owner approves. Unpublished components are hidden from the gallery, search and registry listing. `VITE_SHOW_ALL=1 npm run dev` shows them locally.
4. Add the slug to the `decorated` set if it has decorative gradients.
5. Run `npm run build`. It must pass, and `git status` must be clean afterwards except for your intended changes (CI checks this).

## 5. Engineering rules
1. React 19, strict TypeScript, builds and server-renders with no hydration mismatch. Components work in Next.js 16 (App Router) and plain Vite.
2. Accessibility: full keyboard support; visible focus with `--cg-focus`; correct ARIA and roles; `prefers-reduced-motion` respected (animation stops or simplifies); text on accent fills uses `--cg-accent-text`; contrast checked (`node checks/contrast.mjs <fg> <bg>`).
3. Performance: clean up listeners, requestAnimationFrame, observers and timers on unmount; animate `transform` and `opacity` where possible; no layout thrash; avoid heavy work on every render; canvas/WebGL pauses off-screen.
4. No glitches: fast resize, mount/unmount, route changes, React StrictMode double-mount, hidden tab, touch, 320px to 1440px width with no horizontal overflow.
5. Theming: read `--cg-bg`, `--cg-fg`, `--cg-muted`, `--cg-card`, `--cg-card-fg`, `--cg-border`, `--cg-accent`, `--cg-ink`, `--cg-paper`, `--cg-font-display`, `--cg-font-body`, `--cg-font-mono` with sensible fallbacks, so the palette demo works (see README, "One palette across a page").
6. Props are typed (TS flavours), documented in the props table, and have sensible defaults.
7. Do not put real personal data, real brand logos or third-party copyrighted images in demos.

## 6. Definition of done
- [ ] Follows `docs/DESIGN_SYSTEM.md`, looks premium in light and dark, and has a mechanism no other component has
- [ ] Checked in all four palettes (orange, blue, yellow, green)
- [ ] Rich live controls and a complete props table
- [ ] All 4 flavours present; `js-tw` regenerated and committed
- [ ] `npm run typecheck`, `typecheck:flavors`, `lint`, `check:props` and `build` pass; working tree clean after build
- [ ] Keyboard, focus, ARIA, reduced motion done; contrast OK
- [ ] No console errors or warnings, no leaks on unmount
- [ ] Docs page and install command work; registry JSON valid
- [ ] Still hidden until the owner approves; then slug added to `published.json`
- [ ] PR says what was verified, what was NOT verified, and how to roll back

## 7. What CI does and does not cover
CI (`.github/workflows/ci.yml`) runs: typecheck (site + flavours), lint, the props tables against the code, the full build (generation, registry, SSR, prerender), and a clean-tree check for generated files. It runs `scripts/check-gallery.mjs` as a non-blocking step because two search-ranking assertions in it are out of date.
CI does NOT run a real browser, so these remain manual or local: axe accessibility, keyboard behaviour, hydration in Next.js 16, overflow at 320/390/768/1440, reduced-motion and forced-colours, screenshots. The scripts for this are in `checks/` (see `checks/README.md`, paths inside need adjusting). Do not claim a component passed these unless you ran them.

## 8. Release
See `AGENTS.md`, "Release flow". Pushing `deploy` is not the same as the site updating: confirm Hostinger pulled it and check the live URL. Never change DNS.
