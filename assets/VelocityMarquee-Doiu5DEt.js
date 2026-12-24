var e=`.velocity-marquee {
  position: relative;
  width: 100%;
}

.velocity-marquee__window {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}

.velocity-marquee__track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.velocity-marquee__group {
  display: flex;
  align-items: center;
  flex: none;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='velocity-marquee'] {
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
[data-mech='velocity-marquee'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* A toothed belt under the words. */
[data-mech='velocity-marquee'] [data-m~='belt'] {
  padding-bottom: 14px;
  background: repeating-linear-gradient(90deg, currentColor 0 10px, transparent 10px 24px) left bottom / 100% 7px repeat-x;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}

/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
/* Without motion every item stays on screen: the belt wraps instead of running off the side. */
@media (prefers-reduced-motion: reduce) {
  [data-vm-window] {
    -webkit-mask-image: none !important;
    mask-image: none !important;
  }
  [data-vm-window] > div {
    width: auto !important;
  }
  [data-vm-window] > div > div {
    flex: 1 1 auto !important;
    flex-wrap: wrap;
    justify-content: center;
    min-width: 0;
    padding-right: 0 !important;
  }
  [data-vm-window] > div > div[aria-hidden='true'] {
    display: none;
  }
}
`;export{e as default};