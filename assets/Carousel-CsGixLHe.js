var e=`.cg-carousel {
  position: relative;
  width: 100%;
  max-width: 36rem;
  user-select: none;
}

.cg-carousel__viewport {
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  aspect-ratio: 16 / 9;
  touch-action: pan-y;
}

.cg-carousel__viewport:focus-visible {
  outline: 2px solid var(--cg-focus, var(--cg-fg, currentColor));
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .cg-carousel__viewport * {
    transition: none !important;
  }
}

.cg-carousel__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* row */
.cg-carousel__track {
  display: flex;
  height: 100%;
}

.cg-carousel__slide {
  flex: none;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}

/* centered */
.cg-carousel__centered-track {
  display: flex;
  align-items: center;
  height: 100%;
}

.cg-carousel__centered-slide {
  flex: none;
  height: 100%;
  border-radius: 10px;
  overflow: hidden;
  display: grid;
  place-items: center;
}

/* stacked */
.cg-carousel__card {
  position: absolute;
  inset: 0 0 32px; /* room for the cards behind to show below the top one */
  transform-origin: bottom;
  display: grid;
  place-items: center;
  border-radius: 16px;
  overflow: hidden;
}

/* controls */
.cg-carousel__controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
}

.cg-carousel__nav {
  border: 0;
  color: inherit;
  background: none;
  padding: 8px;
  border-radius: 10px;
  cursor: pointer;
  font: inherit;
}

.cg-carousel__nav:hover:not(:disabled) {
  background: color-mix(in oklab, currentColor 10%, transparent);
}

.cg-carousel__nav:disabled {
  opacity: 0.35;
  cursor: default;
}

.cg-carousel__play {
  border: 0;
  color: inherit;
  background: none;
  padding: 8px;
  cursor: pointer;
  font: inherit;
  font-size: 13px;
}

.cg-carousel__status {
  font-size: 14px;
}

.cg-carousel__dots {
  display: flex;
  align-items: center;
  gap: 6px;
}

.cg-carousel__dot::after {
  content: '';
  position: absolute;
  inset: -14px -3px;
}

.cg-carousel__dot {
  position: relative;
  height: 8px;
  border: 0;
  border-radius: 10px;
  cursor: pointer;
  transition: width 0.3s ease, background-color 0.3s ease;
}

@media (prefers-reduced-motion: reduce) {
  .cg-carousel__dot {
    transition: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='carousel'] {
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
[data-mech='carousel'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
[data-mech='carousel'] [data-m~='pip'] {
  border-radius: 3px;
  box-shadow: 0 2px 0 rgb(0 0 0 / 0.4);
}
[data-mech='carousel'] [data-m~='pip'][aria-selected='true'] {
  box-shadow: none;
  translate: 0 2px;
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