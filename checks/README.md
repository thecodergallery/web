# Component checks

The scripts used to check the 30 components added on Dec 17, 2026, and the resulting report (REPORT.md).
They are not part of the site build and nothing here is deployed.

- gates.mjs: per component and flavour, in headless Chromium against a Next 16 test app: console errors,
  overflow at 320/390/768/1440 px, axe, mount/unmount, live reduced motion, forced colours, screenshots,
  and the component's own keyboard and behaviour script from kb/<slug>.mjs.
- run-gates.sh: runs gates.mjs for a list of slugs and writes /tmp/gates-<slug>.json; sum.mjs summarises them.
- gen-matrix.mjs, gen-extra.mjs: build the test app's pages from the registry.
- docs.mjs: loads each docs page with and without JavaScript.
- strip.mjs: makes the JS+CSS flavour from the TS+CSS one. integrate.py: adds registry entries.

Paths inside the scripts point at the machine they were written on (/home/claude/...); adjust before reuse.
Canvas components need Chromium started with --disable-accelerated-2d-canvas --disable-gpu (already set in gates.mjs),
because the emulated graphics chip in headless Chromium stalls canvas pages for 15 to 20 seconds.
