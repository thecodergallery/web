var e=`.cg-cp {
  display: grid;
  gap: 14px;
  width: min(300px, 88vw);
  text-align: left;
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  --cp-accent: var(--cg-accent, #ff5a1f);
  color: var(--cp-fg);
}

.cg-cp[data-theme='dark'] {
  --cp-fg: var(--cg-fg, #f4f4f5);
  --cp-muted: var(--cg-muted, #a3a3ab);
  --cp-border: var(--cg-border, #2f2f35);
  --cp-well: #1a1b20;
}

.cg-cp[data-theme='light'] {
  --cp-fg: var(--cg-fg, #101011);
  --cp-muted: var(--cg-muted, #57575c);
  --cp-border: var(--cg-border, #d2d2d1);
  --cp-well: #fff;
}

.cg-cp[data-disabled] {
  opacity: 0.45;
  pointer-events: none;
}

.cg-cp__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.cg-cp__area {
  position: relative;
  height: 160px;
  border-radius: 10px;
  overflow: hidden;
  cursor: crosshair;
  touch-action: none;
  outline: none;
}

.cg-cp__area:focus-visible .cg-cp__area-thumb {
  box-shadow:
    0 0 0 2px var(--cp-well),
    0 0 0 4px var(--cp-accent);
}

.cg-cp__area-thumb {
  position: absolute;
  width: 20px;
  height: 20px;
  margin-left: -10px;
  margin-top: -10px;
  border-radius: 50%;
  border: 2px solid #fff;
  box-shadow: 0 3px 0 rgb(0 0 0 / 0.32);
  pointer-events: none;
}

.cg-cp__row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cg-cp__sliders {
  display: grid;
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.cg-cp__track-wrap {
  position: relative;
  height: 16px;
  display: flex;
  align-items: center;
}

.cg-cp__hue,
.cg-cp__alpha {
  width: 100%;
  height: 10px;
  appearance: none;
  border-radius: 10px;
  outline: none;
  cursor: pointer;
}

.cg-cp__hue {
  background: linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%);
}

.cg-cp__alpha {
  background-size: 10px 10px;
  background-image:
    var(--cp-alpha-grad),
    conic-gradient(#8884 90deg, transparent 90deg 180deg, #8884 180deg 270deg, transparent 270deg);
}

.cg-cp__hue::-webkit-slider-thumb,
.cg-cp__alpha::-webkit-slider-thumb {
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid #fff;
  box-shadow: 0 3px 0 rgb(0 0 0 / 0.32);
  cursor: grab;
}

.cg-cp__hue:active::-webkit-slider-thumb,
.cg-cp__alpha:active::-webkit-slider-thumb {
  cursor: grabbing;
}

.cg-cp__hue::-moz-range-thumb,
.cg-cp__alpha::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid #fff;
  box-shadow: 0 3px 0 rgb(0 0 0 / 0.32);
}

.cg-cp__area:focus-visible,
.cg-cp__hue:focus-visible,
.cg-cp__alpha:focus-visible {
  outline: 2px solid var(--cg-focus, var(--cp-fg));
  outline-offset: 5px;
}
.cg-cp__area:focus-visible {
  outline-offset: 2px;
}

.cg-cp__hue:focus-visible::-webkit-slider-thumb,
.cg-cp__alpha:focus-visible::-webkit-slider-thumb {
  box-shadow:
    0 0 0 2px var(--cp-well),
    0 0 0 4px var(--cp-accent);
}

.cg-cp__preview {
  position: relative;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--cp-border);
  overflow: hidden;
  background-size: 8px 8px;
  background-image: conic-gradient(#8884 90deg, transparent 90deg 180deg, #8884 180deg 270deg, transparent 270deg);
}

.cg-cp__fill {
  position: absolute;
  inset: 0;
}

.cg-cp__input-row {
  display: flex;
  align-items: stretch;
  gap: 8px;
}

.cg-cp__input {
  flex: 1;
  min-width: 0;
  height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid var(--cp-border);
  background: var(--cp-well);
  color: var(--cp-fg);
  font: inherit;
  font-size: 13px;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  outline: none;
}

.cg-cp__input:focus-visible {
  outline: 2px solid var(--cg-focus, var(--cp-fg));
  outline-offset: 1px;
}

.cg-cp__format {
  height: 40px;
  padding: 0 8px;
  border-radius: 10px;
  border: 1px solid var(--cp-border);
  background: var(--cp-well);
  color: var(--cp-fg);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  outline: none;
}

.cg-cp__format:focus-visible {
  outline: 2px solid var(--cg-focus, var(--cp-fg));
  outline-offset: 1px;
}

.cg-cp__icon-btn {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid var(--cp-border);
  background: transparent;
  color: var(--cp-fg);
  cursor: pointer;
}

.cg-cp__icon-btn:hover {
  background: color-mix(in oklab, var(--cp-fg) 8%, transparent);
}

.cg-cp__icon-btn:focus-visible {
  outline: 2px solid var(--cg-focus, var(--cp-fg));
  outline-offset: 1px;
}

.cg-cp__swatches {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.cg-cp__swatch {
  position: relative;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--cp-border);
  overflow: hidden;
  background-size: 7px 7px;
  background-image: conic-gradient(#8884 90deg, transparent 90deg 180deg, #8884 180deg 270deg, transparent 270deg);
  cursor: pointer;
  outline: none;
}

.cg-cp__swatch:focus-visible {
  outline: 2px solid var(--cg-focus, var(--cp-fg));
  outline-offset: 2px;
}

.cg-cp__swatch[data-selected] {
  box-shadow:
    0 0 0 2px var(--cp-well),
    0 0 0 4px var(--cp-accent);
}

@media (forced-colors: active) {
  .cg-cp__hue {
    background: Highlight;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='color-picker'] {
  --m-a: var(--cp-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='color-picker'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Fader: a ridged block on a slider. */
[data-mech] [data-m~='fader']::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 28px;
  border: 1px solid var(--m-rim);
  border-radius: 5px;
  background: linear-gradient(90deg, transparent 7px, var(--m-a) 7px 9px, transparent 9px) var(--m-face);
  box-shadow: 0 3px 0 var(--m-edge);
  cursor: grab;
}
[data-mech] [data-m~='fader']:active::-webkit-slider-thumb {
  box-shadow: 0 1px 0 var(--m-edge);
  cursor: grabbing;
}
[data-mech] [data-m~='fader']::-moz-range-thumb {
  width: 16px;
  height: 26px;
  border: 1px solid var(--m-rim);
  border-radius: 5px;
  background: linear-gradient(90deg, transparent 6px, var(--m-a) 6px 8px, transparent 8px) var(--m-face);
  box-shadow: 0 3px 0 var(--m-edge);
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
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
[data-mech='color-picker'] [data-m~='pip'] {
  border-radius: 6px;
  box-shadow: 0 3px 0 rgb(0 0 0 / 0.4);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap);
}
[data-mech='color-picker'] [data-m~='pip']:is(:active, [data-selected], [aria-pressed='true']) {
  box-shadow: 0 0 0 2px var(--m-ink);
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