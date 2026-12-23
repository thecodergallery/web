var e=`.stack-scroll {
  display: flex;
  flex-direction: column;
  gap: var(--ss-gap);
}

.stack-scroll__item {
  position: sticky;
}

.stack-scroll__card {
  --ss-scale: 1;
  --ss-dim: 1;
  border-radius: 16px;
  overflow: hidden;
  transform: scale(var(--ss-scale));
  transform-origin: 50% 0;
  filter: brightness(var(--ss-dim));
  box-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
  will-change: transform;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='stack-scroll'] {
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
[data-mech='stack-scroll'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='stack-scroll'] [data-m~='plate'] {
  box-shadow: 0 8px 0 rgb(0 0 0 / 0.45);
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