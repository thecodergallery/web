var e=`.orbit-hero {
  --oh-bg: var(--cg-bg, #0b0b0c);
  --oh-fg: var(--cg-fg, #f4f4f5);
  --oh-muted: var(--cg-muted, #a3a3ab);
  --oh-line: var(--cg-border, #2f2f35);
  --oh-tile: var(--cg-card, #232328);
  container-type: inline-size;
  position: relative;
  display: flex;
  align-items: center;
  min-height: var(--oh-h, 100svh);
  overflow: hidden;
  background: var(--oh-bg);
  color: var(--oh-fg);
}

.orbit-hero[data-theme='light'] {
  --oh-bg: var(--cg-bg, #f0f0ef);
  --oh-fg: var(--cg-fg, #101011);
  --oh-muted: var(--cg-muted, #57575c);
  --oh-line: var(--cg-border, #d2d2d1);
  --oh-tile: var(--cg-card, #ffffff);
}

/* the rings, centred on the section */
.orbit-hero__stage {
  --oh-r0: max(250px, 28cqi);
  --oh-gap: max(86px, 11cqi);
  --oh-tile-size: clamp(42px, 4.4cqi, 56px);
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.orbit-hero__ring {
  --oh-r: var(--oh-r0);
  --oh-spin: var(--oh-turn);
  position: absolute;
  top: 50%;
  left: 50%;
  width: calc(var(--oh-r) * 2);
  height: calc(var(--oh-r) * 2);
  margin: calc(var(--oh-r) * -1) 0 0 calc(var(--oh-r) * -1);
  border: 1px solid var(--oh-line);
  border-radius: 50%;
  animation: orbit-hero-spin var(--oh-spin) linear infinite;
}

.orbit-hero__ring[data-ring='1'] {
  --oh-r: calc(var(--oh-r0) + var(--oh-gap));
  --oh-spin: calc(var(--oh-turn) * 1.5);
  animation-direction: reverse;
}

.orbit-hero__ring[data-ring='2'] {
  --oh-r: calc(var(--oh-r0) + var(--oh-gap) * 2);
  --oh-spin: calc(var(--oh-turn) * 2.2);
}

/* each icon sits on the ring, upright */
.orbit-hero__slot {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  transform: rotate(var(--oh-a)) translateY(calc(var(--oh-r) * -1)) rotate(calc(var(--oh-a) * -1));
}

.orbit-hero__item {
  position: absolute;
  top: calc(var(--oh-tile-size) / -2);
  left: calc(var(--oh-tile-size) / -2);
  display: grid;
  place-items: center;
  width: var(--oh-tile-size);
  height: var(--oh-tile-size);
  border: 1px solid var(--oh-line);
  border-radius: calc(var(--oh-tile-size) * 0.28);
  background: var(--oh-tile);
  color: var(--oh-fg);
  pointer-events: auto;
  cursor: default;
  animation: orbit-hero-spin var(--oh-spin) linear infinite reverse;
  transition:
    background-color 0.25s,
    color 0.25s,
    border-color 0.25s;
}

.orbit-hero__ring[data-ring='1'] .orbit-hero__item {
  animation-direction: normal;
}

.orbit-hero__item svg {
  width: 44%;
  height: 44%;
}

.orbit-hero__item b {
  font-size: calc(var(--oh-tile-size) * 0.36);
  font-weight: 600;
}

.orbit-hero__item:hover {
  border-color: var(--oh-accent);
  background: var(--oh-accent);
  color: var(--cg-on-accent, oklch(from var(--oh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.orbit-hero__label {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  padding: 5px 10px;
  border-radius: 10px;
  background: var(--oh-fg);
  color: var(--oh-bg);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  transform: translate(-50%, -4px);
  transition:
    opacity 0.2s,
    transform 0.2s;
}

.orbit-hero__item:hover .orbit-hero__label {
  opacity: 1;
  transform: translate(-50%, 0);
}

/* point at any icon and the whole system stops */
.orbit-hero__stage:has(.orbit-hero__item:hover) :is(.orbit-hero__ring, .orbit-hero__item) {
  animation-play-state: paused;
}

@keyframes orbit-hero-spin {
  to {
    transform: rotate(360deg);
  }
}

/* the copy */
.orbit-hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) 24px;
  text-align: center;
  pointer-events: none;
}

.orbit-hero__inner > * {
  pointer-events: auto;
}

.orbit-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--oh-line);
  border-radius: 10px;
  background: var(--oh-bg);
  color: var(--oh-muted);
  font-size: 13px;
  line-height: 1.4;
}

.orbit-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--oh-accent);
}

.orbit-hero__title {
  max-width: 13em;
  margin: 26px 0 0;
  font-size: clamp(2.4rem, 6.4cqi, 4.6rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.orbit-hero__text {
  max-width: 32em;
  margin: 22px 0 0;
  color: var(--oh-muted);
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);
  line-height: 1.55;
  text-wrap: balance;
}

.orbit-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 34px;
}

.orbit-hero__btn {
  display: inline-flex;
  align-items: center;
  height: 50px;
  padding: 0 24px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: inherit;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.orbit-hero__btn--primary {
  background: var(--oh-accent);
  color: var(--cg-on-accent, oklch(from var(--oh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.orbit-hero__btn--primary:hover {
  background: var(--oh-accent);
  color: var(--cg-on-accent, oklch(from var(--oh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.orbit-hero__btn--ghost {
  border-color: var(--oh-line);
  background: var(--oh-bg);
}

.orbit-hero__btn--ghost:hover {
  border-color: var(--oh-fg);
}

.orbit-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--oh-fg));
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .orbit-hero__ring,
  .orbit-hero__item {
    animation: none;
  }
}

.orbit-hero[data-theme='dark'] {--oh-tile: var(--cg-card, #232328); --oh-line: var(--cg-border, #2f2f35); background-image: var(--cg-decoration, radial-gradient(ellipse at 50% 80%,#492ba3,transparent 67%)),var(--cg-decoration, radial-gradient(#bbafff55 1px,transparent 1.4px)); background-size: 100% 100%,39px 39px;}
.orbit-hero .orbit-hero__item {box-shadow: none;}

/* Key: a solid edge that presses down. */
.orbit-hero__btn--primary,
.orbit-hero__btn--primary:hover {
  border-color: transparent;
  background: var(--oh-accent);
  color: var(--cg-on-accent, oklch(from var(--oh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--oh-accent), #000 48%);
}
.orbit-hero__btn--primary:hover {
  background: color-mix(in oklab, var(--oh-accent), #fff 10%);
}
.orbit-hero__btn--primary:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--oh-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='orbit-hero'] {
  --m-a: var(--oh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='orbit-hero'][data-theme='light'] {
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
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
[data-mech='orbit-hero'][data-held] * {
  animation-play-state: paused !important;
}
`;export{e as default};