# CoderGallery Mechanical

The one design system for every component. Full-page templates keep their own looks.

**The idea:** components behave like well-made hardware. Things press, roll, latch, flip and snap into place.
The system is fixed; the mechanism is what makes each component its own.

Reference build: `odometer-pricing`. Start a conversion by copying its token block.

## Parts
| Part | Use it for | How it behaves |
|---|---|---|
| Key | Buttons, links that act, selectable cards | Solid edge underneath. Pressing lowers it and shrinks the edge. A selected key stays down |
| Drum | Numbers that change | Digits roll in dark windows. Always include a 9 above the 0 and a 0 below the 9 |
| Lever and latch | On/off, two choices, open/closed | A block slides in a recess and overshoots slightly |
| Lamp | Status and selection | Small round light. Always paired with another sign, never colour alone |
| Rail | Navigation, sliders, progress | A marker rides evenly spaced notches |
| Well | Inputs, tracks, windows | Sunken, with an inner shadow |

A component needs at least one part doing real work. Do not add parts as decoration.

## Palettes
A page uses one. The default is orange.
| Name | Accent | Text on it |
|---|---|---|
| Orange | `#FF5A1F` | black |
| Blue | `#2F54FF` | white |
| Yellow | `#FFC400` | black |
| Green | `#1FC46B` | black |

- Everything else is neutral. The accent marks what is on, selected or the main action.
- Never use the accent as text or as the only sign of a state: orange, yellow and green are too light on a light page.
- Text on the accent picks black or white by itself through `--m-on`. `--cg-on-accent` overrides it.
- A colour the user passes as a prop wins over the page tokens. Leave the default `undefined`, then use the token, then the built-in colour. (`accent` stays the exception: the page accent wins.)
- Content that moves by itself for more than five seconds has a pause button (`showPause`, `[data-cg-pause]`), hidden under reduced motion.
- When a button or form is replaced by a message, focus moves to the message instead of falling back to the page.

## Tokens
Each component is self-contained, so the `--m-*` block at the top of `OdometerPricing.css` is copied in unchanged.
It reads the shared `--cg-*` variables first, so a buyer's palette still wins.

- **Radii, three only:** `--m-r1` 6px (small parts), `--m-r2` 10px (keys, wells), `--m-r3` 16px (cards, panels). Lamps are round; list bullets are 2px.
- **Shadows, two ideas only:** a solid edge below keys, an inner shadow in wells and drums. No blurred drop shadows, glows or decorative gradients.
- **Motion, three curves:** snap `(0.3, 1.5, 0.5, 1)` for keys, levers and latches, roll `(0.2, 1.12, 0.3, 1)` for drums, glide `(0.2, 0.8, 0.2, 1)` for things that travel without clicking. Exits may ease in. Colour fades are 0.15 to 0.2s.
- **Type:** Geist, with Geist Mono for numbers. Body 16px, small text 15px, nothing under 13px.

## Section layout
Sections stacked on a page must line up. Use these exact values and do not invent new ones.
| Variable | Default | Use |
|---|---|---|
| `--cg-section-max` | `1240px` | Width of the content, side padding included |
| `--cg-section-x` | `clamp(20px, 5cqi, 56px)` | Side padding |
| `--cg-section-y` | `clamp(64px, 9cqi, 120px)` | Space above and below |
| `--cg-title-size` | `clamp(2.2rem, 5.2cqi, 3.75rem)` | Section `h2`, weight 600 |

- Headings start 76px from the left at 1280px wide and 20px at 390px.
- A full-bleed root without an inner wrapper uses `max(x, calc((100% - max) / 2 + x))` for its side padding.
- Mechanical panels add this spacing only when they span the page. In a column or grid it is 0, so the parent sets the gaps. Setting `--cg-section-x` or `--cg-section-y` always wins.
- Mechanical panels are 860px wide and centred. Narrow ones (quiz, weather) and the year heatmap keep their own width. Their title is an `h2` at 26px.
- Heroes set their own headline size. Centred sections stay centred.
- Every section has an `id` prop on its root.

## Always
- Defaults: `theme="dark"`, `accent="#FF5A1F"`. Use `mechanicalCommon` for the controls so the four palettes show.
- Real form controls underneath: radio, switch, button. Keyboard and focus ring (`--cg-focus`) work.
- Clicks land anywhere on a key, including on its drums.
- Reduced motion: parts go straight to their final state.
- Existing prop names keep working.

## Converting a component
1. Write `flavors/ts-css/Foo.tsx` and `src/registry/components/Foo.css`.
2. `node scripts/sync-component.mjs Foo foo`, then `node scripts/gen-flavors.mjs`.
3. Set the defaults and controls in `src/registry/index.tsx` and update the tagline in `meta.json`.
4. Check all four flavours, both themes, all four palettes, 320 to 1440px, keyboard and reduced motion.

## How parts are wired
- The root element carries `data-mech="<slug>"`. Elements carry `data-m` with one or more part names: `key`, `slab`, `well`, `lever`, `knob`, `hatch`, `flap`, `seam`, `drop`, `gauge`, `fader`, `socket`, `cap`, `wheel`, `rail`, `lamp`, `grip`.
- The same CSS works in all four flavours, because it reads `data-m` and real states (`aria-selected`, `aria-pressed`, `:checked`) instead of class names.
- **New components:** leave `data-mech` off the root and nest every part rule under the component's own class, as `RelayBoard.css` does. The older rules match `[data-mech] [data-m]` anywhere on the page and would override yours.
- `docs/mechanical-parts.css` is the reference copy of every part. A component contains only the parts it uses.
- Changing numbers use the small `MechDrum` function that sits in the component file. It gives screen readers the plain text.

## Status
All 130 components have the shared look, and all interactive ones have working parts.

Kept as ambient motion on purpose, because stepping them looked broken: aurora, liquid-gradient, silk-current, light-rays, flow-field, particle-field, wave-lines, contour-map, signal-map, kinetic-knot, and the effects elastic-letters, scramble-text, scroll-highlight, mask-reveal-text, proximity-type, magnet, click-spark, follow-cursor, tile-trail, zoom-reveal, card-stack, terminal.

`booking-widget` and `horizontal-showcase` predate the nested root class. Edit their TS + CSS file and stylesheet, then run `node scripts/sync-component.mjs <File> <slug> --embed`.
