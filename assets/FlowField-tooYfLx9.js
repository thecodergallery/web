var e=`.cg-ffield {
  --ff-accent: var(--cg-accent, var(--ff-accent-prop, #ff5a1f));
  --ff-focus: var(--cg-focus, var(--ff-accent));
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  isolation: isolate;
  color: var(--ff-fg);
  background:
    radial-gradient(80% 70% at 12% 8%, var(--ff-glow-1), transparent 70%),
    radial-gradient(70% 80% at 92% 100%, var(--ff-glow-2), transparent 70%),
    var(--ff-bg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: center;
}
.cg-ffield[data-theme='dark'] {
  --ff-bg: var(--cg-bg, #0b0b0c);
  --ff-fg: var(--cg-fg, #f4f4f5);
  --ff-muted: var(--cg-muted, #a3a3ab);
  --ff-eyebrow: color-mix(in oklab, var(--ff-accent) 80%, #fff);
  --ff-glow-1: color-mix(in oklab, var(--ff-accent) 16%, transparent);
  --ff-glow-2: rgb(16 128 120 / 0.24);
}
.cg-ffield[data-theme='light'] {
  --ff-bg: var(--cg-bg, #f0f0ef);
  --ff-fg: var(--cg-fg, #101011);
  --ff-muted: var(--cg-muted, #57575c);
  --ff-eyebrow: color-mix(in oklab, var(--ff-accent) 30%, #0c1d19);
  --ff-glow-1: color-mix(in oklab, var(--ff-accent) 14%, transparent);
  --ff-glow-2: rgb(30 80 120 / 0.1);
}
.cg-ffield[data-decoration='none'] {
  background: var(--ff-bg);
}

.cg-ffield__canvas {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.cg-ffield__content {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  min-width: 0;
  padding: clamp(40px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(72px, 9vw, 104px);
}
.cg-ffield__content::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(
    max(64%, 360px) max(60%, 280px) at 50% 50%,
    color-mix(in srgb, var(--ff-bg) 90%, transparent) 0%,
    color-mix(in srgb, var(--ff-bg) 82%, transparent) 45%,
    color-mix(in srgb, var(--ff-bg) 45%, transparent) 75%,
    transparent 100%
  );
  pointer-events: none;
}
.cg-ffield[data-scrim='off'] .cg-ffield__content::before {
  display: none;
}

.cg-ffield__copy {
  max-width: 680px;
  min-width: 0;
  text-shadow: 0 1px 16px var(--ff-bg);
}
.cg-ffield__eyebrow {
  margin: 0 0 14px;
  color: var(--ff-eyebrow);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}
.cg-ffield__title {
  margin: 0;
  color: var(--ff-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(30px, 5.2vw, 60px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.06;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-ffield__text {
  max-width: 56ch;
  margin: 18px auto 0;
  color: var(--ff-muted);
  font-size: clamp(15px, 1.7vw, 18px);
  line-height: 1.6;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}

.cg-ffield__pause {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid color-mix(in oklab, var(--ff-fg) 55%, var(--ff-bg));
  border-radius: 50%;
  background: color-mix(in srgb, var(--ff-bg) 80%, transparent);
  color: var(--ff-fg);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.cg-ffield__pause:hover {
  border-color: var(--ff-accent);
}
.cg-ffield__pause[aria-pressed='true'] {
  border-color: var(--ff-eyebrow);
  color: var(--ff-eyebrow);
}
.cg-ffield__pause:focus-visible {
  outline: 2px solid var(--ff-focus);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .cg-ffield__pause {
    display: none;
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-ffield {
    background: Canvas;
    color: CanvasText;
  }
  .cg-ffield__canvas,
  .cg-ffield__content::before {
    display: none;
  }
  .cg-ffield__eyebrow,
  .cg-ffield__title,
  .cg-ffield__text {
    color: CanvasText;
  }
  .cg-ffield__pause,
  .cg-ffield__pause[aria-pressed='true'] {
    border-color: ButtonText;
    background: ButtonFace;
    color: ButtonText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='flow-field'] {
  --m-a: var(--ff-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='flow-field'][data-theme='light'] {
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