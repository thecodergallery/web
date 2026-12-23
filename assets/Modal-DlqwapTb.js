var e=`.cg-modal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  font-size: 20px;
}
.cg-modal {
  margin: auto;
  width: min(90vw, 28rem);
  max-height: 85dvh;
  overflow: auto;
  border-radius: 16px;
  border: 1px solid;
  padding: 24px;
  box-sizing: border-box;
}
.cg-trigger {
  border: 0;
  border-radius: 10px;
  padding: 12px 20px;
  color: black;
  cursor: pointer;
}
.cg-trigger:active {
  translate: 0 2px;
}
.cg-modal::backdrop {
  background: rgb(0 0 0 / 0.6);
}
.cg-modal-head > button {
  border: 0;
  color: inherit;
  background: none;
  padding: 8px;
  cursor: pointer;
  font: inherit;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='modal'] {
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
[data-mech='modal'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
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