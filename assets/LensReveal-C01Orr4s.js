var e=`.cg-lens {
  --lr-accent: var(--cg-accent, var(--lr-accent-prop, #ff5a1f));
  --lr-focus: var(--cg-focus, var(--lr-ui));
  --lr-glow: 0 22px 48px -12px rgba(6, 4, 18, 0.7), 0 0 46px 6px color-mix(in oklab, var(--lr-accent) 42%, transparent);
  position: relative;
  box-sizing: border-box;
  display: grid;
  gap: 12px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: clamp(10px, 2.4vw, 18px);
  border: 1px solid var(--lr-line);
  border-radius: 16px;
  background: var(--lr-bg);
  color: var(--lr-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
}
.cg-lens[data-decoration='none'] {
  --lr-glow: 0 0 #0000;
}
.cg-lens[data-theme='dark'] {
  --lr-bg: var(--cg-bg, #0b0b0c);
  --lr-fg: var(--cg-fg, #f4f4f5);
  --lr-muted: var(--cg-muted, #a3a3ab);
  --lr-line: var(--cg-border, #2f2f35);
  --lr-control: #7d76a3;
  --lr-ui: var(--lr-accent);
}
.cg-lens[data-theme='light'] {
  --lr-bg: var(--cg-bg, #f0f0ef);
  --lr-fg: var(--cg-fg, #101011);
  --lr-muted: var(--cg-muted, #57575c);
  --lr-line: var(--cg-border, #d2d2d1);
  --lr-control: #827c9c;
  --lr-ui: color-mix(in oklab, var(--lr-accent) 45%, #140c2c);
}

.cg-lens__stage {
  --lr-r: min(calc(var(--lr-d) / 2), 30cqi);
  --lr-ring: 0 0 0 2px rgba(255, 255, 255, 0.92), 0 0 0 3.5px rgba(12, 8, 28, 0.6);
  position: relative;
  container-type: inline-size;
  aspect-ratio: var(--lr-ratio, 3 / 2);
  width: 100%;
  overflow: hidden;
  overflow: clip;
  border-radius: 16px;
  background: #1c1830;
  cursor: crosshair;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: pan-y pinch-zoom;
  outline: none;
}
.cg-lens__stage:focus-visible {
  outline: 3px solid var(--lr-focus);
  outline-offset: 3px;
}
/* Focused or held: the lens rim turns to the accent. */
.cg-lens__stage:focus-visible,
.cg-lens__stage[data-dragging] {
  --lr-ring: 0 0 0 2px rgba(255, 255, 255, 0.95), 0 0 0 5px var(--lr-accent);
}

.cg-lens__layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.cg-lens__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  -webkit-user-drag: none;
}
/* The lens: the second picture, cut to a circle around the lens centre. */
.cg-lens__reveal {
  clip-path: circle(var(--lr-r) at var(--lr-x, 50%) var(--lr-y, 50%));
}
.cg-lens__zoom {
  position: absolute;
  inset: 0;
  transform: scale(var(--lr-m, 1));
  transform-origin: var(--lr-x, 50%) var(--lr-y, 50%);
}

/* A full-size track moved by the lens position (translate % = % of the picture). */
.cg-lens__track {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transform: translate(var(--lr-x, 50%), var(--lr-y, 50%));
}
.cg-lens__rim {
  position: absolute;
  top: 0;
  left: 0;
  width: calc(var(--lr-r) * 2);
  height: calc(var(--lr-r) * 2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: auto;
  touch-action: none;
  cursor: inherit;
  box-shadow: var(--lr-ring), var(--lr-glow);
}
.cg-lens__rim::before,
.cg-lens__rim::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
}
/* Glass: a soft glare at the top left and a darker edge inside. */
.cg-lens__rim::before {
  background: radial-gradient(60% 45% at 32% 22%, rgba(255, 255, 255, 0.3), transparent 70%);
}
.cg-lens__rim::after {
  box-shadow:
    inset 0 0 0 1px color-mix(in oklab, var(--lr-accent) 70%, transparent),
    inset 0 0 26px rgba(8, 6, 22, 0.45);
}
.cg-lens[data-decoration='none'] .cg-lens__rim::before,
.cg-lens[data-decoration='none'] .cg-lens__rim::after {
  display: none;
}

.cg-lens__badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 5px 10px;
  border-radius: 10px;
  background: rgba(14, 11, 28, 0.78);
  color: #f1eeff;
  font: 600 13px/1.2 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  pointer-events: none;
}

.cg-lens__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  min-width: 0;
  padding: 0 4px;
}
.cg-lens__legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  min-width: 0;
  font-size: 14px;
  font-weight: 500;
}
.cg-lens__key {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  overflow-wrap: anywhere;
}
.cg-lens__dot {
  flex: none;
  width: 12px;
  height: 12px;
  border: 2px solid var(--lr-control);
  border-radius: 50%;
}
.cg-lens__dot[data-reveal] {
  border-color: var(--lr-ui);
  background: var(--lr-ui);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--lr-ui) 25%, transparent);
}
.cg-lens__size {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
}
.cg-lens__value {
  min-width: 5ch;
  color: var(--lr-muted);
  font: 500 13px/1 var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.cg-lens__btn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid var(--lr-control);
  border-radius: 50%;
  background: transparent;
  color: var(--lr-fg);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.cg-lens__btn svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}
.cg-lens__btn:hover {
  border-color: var(--lr-ui);
  background: color-mix(in oklab, var(--lr-ui) 14%, transparent);
}
.cg-lens__btn[aria-disabled='true'] {
  color: var(--lr-muted);
  border-style: dashed;
  background: transparent;
  cursor: not-allowed;
}
.cg-lens__btn:focus-visible {
  outline: 3px solid var(--lr-focus);
  outline-offset: 2px;
}
.cg-lens__hint {
  margin: 0;
  padding: 0 4px 2px;
  color: var(--lr-muted);
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-lens__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .cg-lens__btn {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-lens__stage:focus-visible {
    outline-color: Highlight;
    --lr-fc: Highlight;
  }
  .cg-lens__rim {
    border: 3px solid var(--lr-fc, CanvasText);
  }
  .cg-lens__rim::before,
  .cg-lens__rim::after {
    display: none;
  }
  .cg-lens__dot,
  .cg-lens__dot[data-reveal] {
    border-color: CanvasText;
    background: none;
    box-shadow: none;
  }
  .cg-lens__btn {
    border-color: ButtonText;
    color: ButtonText;
  }
  .cg-lens__btn[aria-disabled='true'] {
    border-color: GrayText;
    color: GrayText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='lens-reveal'] {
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
[data-mech='lens-reveal'][data-theme='light'] {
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
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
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