var e=`.cg-lrays {
  --lr-accent: var(--cg-accent, var(--lr-accent-prop, #ff5a1f));
  --lr-focus: var(--cg-focus, var(--lr-accent));
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  isolation: isolate;
  container-type: inline-size;
  color: var(--lr-fg);
  background: linear-gradient(180deg, var(--lr-sky-top) 0%, var(--lr-bg) 62%, var(--lr-sky-low) 100%);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: center;
}
.cg-lrays[data-theme='dark'] {
  --lr-bg: var(--cg-bg, #0b0b0c);
  --lr-fg: var(--cg-fg, #f4f4f5);
  --lr-muted: var(--cg-muted, #a3a3ab);
  --lr-sky-top: color-mix(in oklab, var(--lr-bg) 70%, #3b3f8e);
  --lr-sky-low: color-mix(in oklab, var(--lr-bg) 80%, #000);
  --lr-ray: color-mix(in oklab, var(--lr-accent) 88%, #fff);
  --lr-ray-soft: color-mix(in oklab, var(--lr-accent) 55%, #ffb3c4);
  --lr-eyebrow: color-mix(in oklab, var(--lr-accent) 82%, #fff);
  --lr-grain: 0.045;
}
.cg-lrays[data-theme='light'] {
  --lr-bg: var(--cg-bg, #f0f0ef);
  --lr-fg: var(--cg-fg, #101011);
  --lr-muted: var(--cg-muted, #57575c);
  --lr-sky-top: color-mix(in oklab, var(--lr-bg) 68%, #7b8dc4);
  --lr-sky-low: var(--lr-bg);
  --lr-ray: color-mix(in oklab, var(--lr-accent) 45%, #fff);
  --lr-ray-soft: color-mix(in oklab, var(--lr-accent) 22%, #fff);
  --lr-eyebrow: color-mix(in oklab, var(--lr-accent) 32%, #1a1030);
  --lr-grain: 0.05;
}
.cg-lrays[data-decoration='none'] {
  background: var(--lr-bg);
}

/* Rays: conic gradients, already soft, faded with distance by a static mask. */
.cg-lrays__rays {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(farthest-corner at var(--lr-ox) var(--lr-oy), #000 0%, rgb(0 0 0 / 0.55) 38%, transparent 84%);
  mask-image: radial-gradient(farthest-corner at var(--lr-ox) var(--lr-oy), #000 0%, rgb(0 0 0 / 0.55) 38%, transparent 84%);
}
.cg-lrays[data-source='heading'] .cg-lrays__rays {
  -webkit-mask-image: radial-gradient(farthest-corner at var(--lr-ox) var(--lr-oy), rgb(0 0 0 / 0.3) 0%, #000 20%, rgb(0 0 0 / 0.5) 52%, transparent 88%);
  mask-image: radial-gradient(farthest-corner at var(--lr-ox) var(--lr-oy), rgb(0 0 0 / 0.3) 0%, #000 20%, rgb(0 0 0 / 0.5) 52%, transparent 88%);
}
.cg-lrays__layer {
  position: absolute;
  inset: -15%;
  background-repeat: no-repeat;
  will-change: transform, opacity;
}
@container (width < 640px) {
  .cg-lrays__layer[data-extra] {
    display: none;
  }
}

.cg-lrays__glow {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: radial-gradient(
    circle at var(--lr-ox) var(--lr-oy),
    color-mix(in srgb, var(--lr-ray) 50%, transparent) 0%,
    color-mix(in srgb, var(--lr-ray) 16%, transparent) 16%,
    transparent 46%
  );
  pointer-events: none;
}
.cg-lrays[data-decoration='none'] .cg-lrays__glow {
  display: none;
}

.cg-lrays__motes {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

/* Grain: a still noise layer that dithers the soft gradients so they never band. */
.cg-lrays__grain {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  opacity: var(--lr-grain);
  pointer-events: none;
}

.cg-lrays__content {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  min-width: 0;
  padding: clamp(40px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(72px, 9vw, 104px);
}
.cg-lrays__content::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(
    max(60%, 340px) max(55%, 260px) at 50% 52%,
    color-mix(in srgb, var(--lr-bg) 84%, transparent) 0%,
    color-mix(in srgb, var(--lr-bg) 74%, transparent) 45%,
    color-mix(in srgb, var(--lr-bg) 38%, transparent) 75%,
    transparent 100%
  );
  pointer-events: none;
}
.cg-lrays[data-scrim='off'] .cg-lrays__content::before {
  display: none;
}

.cg-lrays__copy {
  max-width: 680px;
  min-width: 0;
  text-shadow: 0 1px 16px var(--lr-bg);
}
.cg-lrays__eyebrow {
  margin: 0 0 14px;
  color: var(--lr-eyebrow);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}
.cg-lrays__title {
  margin: 0;
  color: var(--lr-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(30px, 5.2vw, 60px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.06;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-lrays__text {
  max-width: 56ch;
  margin: 18px auto 0;
  color: var(--lr-muted);
  font-size: clamp(15px, 1.7vw, 18px);
  line-height: 1.6;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}

.cg-lrays__pause {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid color-mix(in oklab, var(--lr-fg) 55%, var(--lr-bg));
  border-radius: 50%;
  background: color-mix(in srgb, var(--lr-bg) 80%, transparent);
  color: var(--lr-fg);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.cg-lrays__pause:hover {
  border-color: var(--lr-accent);
}
.cg-lrays__pause[aria-pressed='true'] {
  border-color: var(--lr-eyebrow);
  color: var(--lr-eyebrow);
}
.cg-lrays__pause:focus-visible {
  outline: 2px solid var(--lr-focus);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .cg-lrays__pause {
    display: none;
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-lrays {
    background: Canvas;
    color: CanvasText;
  }
  .cg-lrays__rays,
  .cg-lrays__glow,
  .cg-lrays__motes,
  .cg-lrays__grain,
  .cg-lrays__content::before {
    display: none;
  }
  .cg-lrays__eyebrow,
  .cg-lrays__title,
  .cg-lrays__text {
    color: CanvasText;
  }
  .cg-lrays__pause,
  .cg-lrays__pause[aria-pressed='true'] {
    border-color: ButtonText;
    background: ButtonFace;
    color: ButtonText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='light-rays'] {
  --m-a: var(--lr-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='light-rays'][data-theme='light'] {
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};