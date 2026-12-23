var e=`.border-beam {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: var(--bb-width);
  border-radius: var(--bb-radius);
  background: var(--m-rim);
}

/* a big rotating conic gradient, clipped to the border by the content box */
.border-beam__spin {
  position: absolute;
  z-index: -1;
  top: 50%;
  left: 50%;
  width: 200%;
  aspect-ratio: 1;
  translate: -50% -50%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg 250deg,
    var(--bb-c1) 300deg,
    var(--bb-c2) 345deg,
    transparent 360deg
  );
  animation: border-beam-spin var(--bb-duration) linear infinite;
}

.border-beam__content {
  position: relative;
  height: 100%;
  border-radius: calc(var(--bb-radius) - var(--bb-width));
  background: var(--m-face);
  color: var(--m-ink);
}

@keyframes border-beam-spin {
  to {
    rotate: 360deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .border-beam__spin {
    animation: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='border-beam'] {
  --m-a: var(--bb-c1);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='border-beam'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* The beam advances one notch at a time. */
[data-mech='border-beam'] [data-m~='step'] {
  animation-timing-function: steps(72);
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