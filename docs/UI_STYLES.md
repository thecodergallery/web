# UI styles

Every component is written once, in Mechanical (see DESIGN_SYSTEM.md). A UI style is a second set of rules for the same
parts. The markup, the props, the behaviour and the accessibility stay the same.

| Style | Files | Install link |
|---|---|---|
| Mechanical (default) | `src/registry/components`, `flavors/` | `/r/<slug>.json` |
| Glass | `src/ui-styles/glass` | `/r/<slug>-glass.json`, `-glass-ts`, `-glass-tw`, `-glass-ts-tw` |

## How it works
- `glass/parts.css` holds the tokens (`--g-*`) and one block per part, marked `/* @part key */`.
- `glass/<File>.css` holds the few rules of one component. **When this file exists, the component is offered in Glass.**
- `src/ui-styles/apply.js` takes the Mechanical source, removes the rules of the parts that the style redraws, and adds the
  style's rules. The registry build, the code on the site and the live preview all use it. Nothing is copied by hand.
- In these files write `[data-mech]` for the component's root. It becomes the component's own slug.
- Select parts (`data-m`) and data attributes, never class names: the Tailwind versions have other classes.

## Parts without a Mechanical rule
Some names only tell a style what an element is: `pane` (a panel), `main` (the main button), `field` (an input),
`plain` (a second button), `note`, `glide` (a moving highlight). Add them to `ts-css` and `ts-tw` alike.

## Adding a component to Glass
1. Tag what needs a name in both hand-written versions, then regenerate the other two.
2. Add `src/ui-styles/glass/<File>.css`. Map the component's own colour variables to `--g-*`.
3. Check all four versions, both themes, 390 and 1280px, your own `--cg-*` colours, and text contrast over the backdrop.

## The picture behind Glass
Sections paint their own backdrop. Set `--cg-glass-backdrop: none` to show your own picture instead.
Floating pieces (navbar, dock, modal, toasts, command palette) show whatever is on the page behind them.
With "reduce transparency" switched on, the panels are solid.

`--g-disc` is the size of the round shape and `--g-from` is where the stripes start. Change them for a section whose loose text would touch either one. A button straight on the picture is a pane of its own; inside a pane it is lighter (`--g-key`).
