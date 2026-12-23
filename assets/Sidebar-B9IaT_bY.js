var e=`.cgs-root {
  width: 100%;
  min-width: 0;
  display: flex;
  align-items: flex-start;
  font: 500 14px/1.4 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  text-align: left;
}
.cgs-box {
  position: relative;
  box-sizing: border-box;
  max-width: 100%;
  min-height: 578px;
  display: flex;
  flex-direction: column;
  padding: 9px 8px;
  border: 1px solid;
  border-radius: 10px;
  transition:
    width 0.36s cubic-bezier(0.3, 1.5, 0.5, 1),
    transform 0.25s ease;
}
.cgs-row {
  position: relative;
  box-sizing: border-box;
  display: flex;
  gap: 11px;
  align-items: center;
  width: 100%;
  height: 38px;
  border: 0;
  padding: 0 12px;
  border-radius: 10px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  white-space: nowrap;
  text-align: left;
  transition: background-color 0.18s ease;
}
.cgs-menu {
  position: absolute;
  left: 0;
  z-index: 9;
  border: 1px solid;
  border-radius: 10px;
  box-sizing: border-box;
  width: 200px;
  padding: 5px;
}
.cgs-edge {
  position: absolute;
  top: 14px;
  bottom: 14px;
  right: -5px;
  width: 10px;
  cursor: ew-resize;
  touch-action: none;
  border-radius: 6px;
}
.cgs-row:hover,
.cgs-row[aria-current='page'],
.cgs-edge:hover {
  background: var(--cgs-fill);
}
@media (prefers-reduced-motion: reduce) {
  .cgs-box,
  .cgs-row {
    transition: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='sidebar'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='sidebar'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
}
/* Grip: ridges for the thumb. */
[data-mech] [data-m~='grip'] {
  background-image: repeating-linear-gradient(90deg, transparent 0 3px, rgb(0 0 0 / 0.28) 3px 5px);
  background-position: center;
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
[data-mech='sidebar'] [data-m~='row'] {
  border-radius: 10px;
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s;
}
[data-mech='sidebar'] [data-m~='row']:active {
  translate: 0 2px;
}
[data-mech='sidebar'] [data-m~='row'][aria-current='page'],
[data-mech='sidebar'] [data-m~='row'][aria-current='true'] {
  box-shadow: inset 3px 0 0 var(--m-a), inset 0 2px 5px rgb(0 0 0 / 0.3);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};