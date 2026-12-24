# UI styles

Every component is written once, in Mechanical (see DESIGN_SYSTEM.md). A UI style is a second set of rules for the same
parts. The markup, the props, the behaviour and the accessibility stay the same.

| Style | Files | Install link |
|---|---|---|
| Mechanical (default) | `src/registry/components`, `flavors/` | `/r/<slug>.json` |
| Glass | `src/ui-styles/glass` | `/r/<slug>-glass.json`, `-glass-ts`, `-glass-tw`, `-glass-ts-tw` |
| Soft | `src/ui-styles/soft` | `/r/<slug>-soft.json`, `-soft-ts`, `-soft-tw`, `-soft-ts-tw` |

## How it works
- `<style>/parts.css` holds the tokens (`--g-*` for Glass, `--s-*` for Soft) and one block per part, marked `/* @part key */`.
- `<style>/<File>.css` holds the few rules of one component. **When this file exists, the component is offered in that style.**
- `src/ui-styles/apply.js` takes the Mechanical source, removes the rules of the parts that the style redraws, and adds the
  style's rules. The registry build, the code on the site and the live preview all use it. Nothing is copied by hand.
- In these files write `[data-mech]` for the component's root. It becomes the component's own slug.
- Select parts (`data-m`) and data attributes, never class names: the Tailwind versions have other classes. The exception is
  the components that draw their own parts in one nested stylesheet (Quiz Deck, Patch Bay, Odometer Pricing and others): there
  the inner class names are the same in all versions.

## Parts without a Mechanical rule
Some names only tell a style what an element is: `pane` (a panel), `main` (the main button), `field` (an input),
`plain` (a second button), `note`, `glide` (a moving highlight),
`tile` (one of many cards), `tag` (a small label), `pill` (a loose line on the picture), `scene` (the pinned part of a tall section). Add them to `ts-css` and `ts-tw` alike.

## Adding a component to a style
1. Tag what needs a name in both hand-written versions, then regenerate the other two.
2. Add `src/ui-styles/<style>/<File>.css`. Map the component's own colour variables to the style's tokens.
3. Check all four versions, both themes, 390 and 1280px, your own `--cg-*` colours, and text contrast.

## The picture behind Glass
Sections paint their own backdrop: a round shape and two stripes. Without a `--cg-accent` on the page they are orange, blue and sky.
With one they are quiet tones of it (`--g-tone-a`, `-b`, `-c`): dark ones in the dark theme, pale ones in the light theme, so text stays readable on them.
Only set `--cg-glass-backdrop: none` when the page has a picture of its own there. On a plain page glass has nothing to show and looks flat.
Floating pieces (navbar, dock, modal, toasts, command palette) show whatever is on the page behind them.
With "reduce transparency" switched on, the panels are solid.

`--g-disc` is the size of the round shape and `--g-from` is where the stripes start. `--g-band` is how wide the first one is. Change them for a section whose loose text would touch either one. A button straight on the picture is a pane of its own; inside a pane it is lighter (`--g-key`).

## Soft
- One calm surface. A panel (`pane`) rises out of it, a field or a tray is pressed into it, and a card inside a panel is a
  shallow hollow: never a cushion on a cushion.
- Shadows give the shape, but never carry the meaning alone. Buttons have a thin line, and something you type in or switch
  has an edge of at least 3:1 (`--s-edge`).
- Buttons squash while you press them. What is on has an accent line and a light wash of the accent; many can be on at once.
- `--s-raise` (panel), `--s-lift` (button) and `--s-sink` (hollow) are the three shadows. Change `--s-dark` to make all of
  them softer or deeper.

## A new style
Add the folder, then the name in: `LOOKS` in `scripts/build-registry.mjs`, `UiStyle` in `src/registry/index.tsx`, `STYLES` in
`UiStyleMenu.tsx`, `read()` in `src/lib/uiStyle.ts`, and the stage background in `src/gallery.css`.

## What is not in the styles
- Twenty effects have no panel, button or drawn part of their own (backgrounds, text effects, cursor effects). They look the
  same in every style: see `STYLE_FREE` in `src/registry/index.tsx`.
- The templates keep their own design.
