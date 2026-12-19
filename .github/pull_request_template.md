## What changed
<!-- one component per PR; name it, and say which reference idea it came from (idea only, no copied code) -->

## Checklist (see docs/COMPONENT_STANDARDS.md)
- [ ] All 4 flavours present: JS+CSS, TS+CSS, TS+Tailwind (hand-written), JS+Tailwind (generated, committed)
- [ ] Registered in meta.json, defs in src/registry/index.tsx (controls + props table), demo works
- [ ] Hidden (not in published.json) unless the owner approved publishing
- [ ] Keyboard, focus (`--cg-focus`), ARIA, reduced motion; contrast uses `--cg-accent-text`
- [ ] Light and dark mode, 320px to 1440px, no console errors
- [ ] CI is green

## Verified / not verified

## Roll back
<!-- usually: revert this PR's merge commit on main; the deploy workflow rebuilds `deploy` -->
