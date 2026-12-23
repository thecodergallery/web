var e=`.grid-beams {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
}

.grid-beams__grid {
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(to right, var(--gb-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--gb-line) 1px, transparent 1px);
  background-size: var(--gb-cell) var(--gb-cell);
  -webkit-mask-image: radial-gradient(ellipse at center, #000 45%, transparent 95%);
  mask-image: radial-gradient(ellipse at center, #000 45%, transparent 95%);
}

.grid-beams__beam {
  position: absolute;
  opacity: 0;
  animation-name: grid-beam-x;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  animation-iteration-count: infinite;
}

.grid-beams__beam--x {
  left: 0;
  width: 160px;
  height: 1.5px;
  background: linear-gradient(90deg, transparent, var(--gb-color));
  box-shadow: none;
}

.grid-beams__beam--y {
  top: 0;
  width: 1.5px;
  height: 160px;
  background: linear-gradient(180deg, transparent, var(--gb-color));
  box-shadow: none;
  animation-name: grid-beam-y;
}

.grid-beams__beam--x.is-reverse {
  background: linear-gradient(270deg, transparent, var(--gb-color));
  animation-direction: reverse;
}

.grid-beams__beam--y.is-reverse {
  background: linear-gradient(0deg, transparent, var(--gb-color));
  animation-direction: reverse;
}

.grid-beams__content {
  position: relative;
  height: 100%;
}

@keyframes grid-beam-x {
  0% { transform: translateX(-160px); opacity: 0; }
  10% { opacity: 1; }
  70% { opacity: 1; }
  100% { transform: translateX(var(--gb-w, 1600px)); opacity: 0; }
}

@keyframes grid-beam-y {
  0% { transform: translateY(-160px); opacity: 0; }
  10% { opacity: 1; }
  70% { opacity: 1; }
  100% { transform: translateY(var(--gb-h, 1000px)); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .grid-beams__beam {
    display: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='grid-beams'] {
  --m-a: var(--gb-color);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='grid-beams'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Carriages index along the grid. */
[data-mech='grid-beams'] [data-m~='step'] {
  animation-timing-function: steps(40);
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