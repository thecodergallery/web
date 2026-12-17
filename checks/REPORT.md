# CoderGallery: 30 new components, check report (Dec 17, 2026)

Every row covers all four versions (TS+CSS, JS+CSS, TS+Tailwind, JS+Tailwind); results were the same in each.
Checks per version, in headless Chromium against a Next 16.5 test app: console errors, sideways scroll at 320/390/768/1440 px,
axe accessibility scan, mount/unmount clean-up, reduced motion switched on live, keyboard and behaviour script, screenshots in both themes.
Site checks for all 30: typecheck, flavour typecheck, lint and build (278 of 278 pages prerendered) passed. Docs pages load with and
without JavaScript, and the AI search (MCP) finds each one.

Automated checks are not proof of full WCAG conformance.

## The 20 (live since 17:44 UTC)

| Component | Errors | Overflow | Axe | Unmount | Reduced motion | Keyboard script | Note |
|---|---|---|---|---|---|---|---|
| Step Form | 0 | 0 | clean | ok | ok | ran | |
| Chart Reveal | 0 | 0 | clean | ok | ok | ran | |
| Proximity Type | 0 | 0 | clean | ok | ok | ran | |
| Mask Reveal Text | 0 | 0 | clean | ok | ok | ran | |
| Lens Reveal | 0 | 0 | clean | ok | ok | ran | |
| Hover Preview List | 0 | 0 | clean | ok | ok | ran | |
| Prompt Hero | 0 | 0 | clean | ok | ok | ran | |
| Horizontal Showcase | 0 | 0 | clean | ok | ok | ran | |
| Waitlist Hero | 0 | 0 | clean | ok | ok | ran | |
| Code Tabs | 0 | 0 | landmark-unique (1)* | ok | ok | ran | |
| Toast Stack | 0 | 0 | landmark-unique (1)* | ok | ok | ran | |
| Status Board | 0 | 0 | landmark-unique (1)* | ok | ok | ran | |
| Usage Pricing | 0 | 0 | landmark-unique (1)* | ok | ok | ran | price test passed |
| Kanban Board | 0 | 0 | landmark-unique (4)* | ok | ok | ran | |
| Video Testimonials | 2** | 0 | clean | ok | ok | ran | label fixed Dec 17 |
| Globe Reach | 0 | 0 | clean | ok | ok | ran | rechecked Dec 17 |
| Flow Field | 0 | 0 | clean | ok | ok | ran | rechecked Dec 17 |
| Light Rays | 0 | 0 | clean | ok | ok | ran | rechecked Dec 17: pause freezes it, live reduced motion stops it |
| Upload Dropzone | 1*** | 0 | clean | ok | ok | ran | rerun Dec 17: keyboard script ran in all 4 |
| Command Palette | 0 | 0 | scrollable-region-focusable (4)**** | ok | ok | ran | rerun Dec 17: open, search, sub-page, Esc, Ctrl K, focus return all work |

## The 10 (live since about 18:03 UTC)

| Component | Errors | Overflow | Axe | Unmount | Reduced motion | Keyboard script | Note |
|---|---|---|---|---|---|---|---|
| Event Schedule | 0 | 0 | clean | ok | ok | ran | |
| Careers Board | 0 | 0 | clean | ok | ok | ran | rerun Dec 17: a mouse click toggles Remote only on and off (test fixed to click the visible label) |
| Podcast Player | 7** | 0 | clean | ok | ok | ran | |
| Product Configurator | 0 | 0 | clean | ok | ok | ran | price test passed |
| Reading Progress TOC | 0 | 0 | clean | ok | ok | ran | |
| Moodboard Canvas | 0 | 0 | clean | ok | ok | ran | rerun Dec 17: zoom stops at 250% and the button keeps focus (test fixed to stop at the limit) |
| Onboarding Checklist | 0 | 0 | clean | ok | ok | ran | |
| Code Diff | 0 | 0 | landmark-unique (1)* | ok | ok | ran | diff test 14/14 |
| Product Tour | 0 | 0 | clean | ok | ok | ran | |
| Poll Card | 0 | 0 | landmark-unique (1)* | ok | ok | ran | rerun Dec 17: full keyboard script ran; percent test 13/13 |

\* Comes from two identical copies on the test page; each landmark label is a prop.
\** Only the intended broken-media test case (a missing file), checked request by request.
\*** The test's own fetch of a revoked file address.
\**** Inline mode's list scroller: options are reached with the arrow keys from the search box (active-descendant pattern).

Test change: the test browser's emulated graphics chip froze canvas pages for 15 to 20 s, so the gates now run with plain canvas drawing.
Globe Reach then ran at 60 fps (longest frame 19 ms).

## Dec 17 reruns of the six skipped steps
All six now pass. No component bug was found: the two failures were test-script mistakes (clicking a visually hidden box, and clicking a zoom button past its limit), and the others were timeouts while the machine was busy. Nothing on the live site changed.

## Not tested
- A real `shadcn add` into a fresh Next 16 project for each flavour (the test app used the same registry files)
- 200% browser zoom
- Real phones and tablets, and real pen input
- A screen reader
- Forced-colours mode by eye (styles exist; not screenshotted)

Screenshots: components-20/screens/<slug>/ (sheet.jpg in each).
