var e=`/* Usage Pricing: flat black and white, one accent used sparingly. */
.cg-upr {
  --upr-accent: var(--cg-accent, var(--upr-accent-prop, #ff5a1f));
  --upr-strong: var(--cg-accent-text, color-mix(in oklab, var(--upr-accent) 78%, var(--upr-fg)));
  --upr-focus: var(--cg-focus, var(--upr-fg));
  --upr-display: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  --upr-mono: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  --upr-thumb: 20px;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  isolation: isolate;
  overflow: hidden;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  background: var(--upr-bg);
  color: var(--upr-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-upr[data-theme='dark'] {
  --upr-bg: var(--cg-bg, #0b0b0c);
  --upr-fg: var(--cg-fg, #f4f4f5);
  --upr-muted: var(--cg-muted, #a3a3ab);
  --upr-border: var(--cg-border, #2f2f35);
  --upr-control: #5e5e5e;
  --upr-rail: #333333;
  --upr-panel: rgb(255 255 255 / 0.03);
}
.cg-upr[data-theme='light'] {
  --upr-bg: var(--cg-bg, #f0f0ef);
  --upr-fg: var(--cg-fg, #101011);
  --upr-muted: var(--cg-muted, #57575c);
  --upr-border: var(--cg-border, #d2d2d1);
  --upr-control: #8f8f8f;
  --upr-rail: #d4d4d4;
  --upr-panel: rgb(0 0 0 / 0.025);
}

/* Heading */
.cg-upr__head {
  display: grid;
  gap: 12px;
  max-width: 720px;
  margin-bottom: clamp(24px, 4vw, 40px);
}
.cg-upr__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.cg-upr__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--upr-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
}
.cg-upr__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--upr-accent);
}
.cg-upr__note {
  padding: 3px 10px;
  border: 1px solid var(--upr-border);
  border-radius: 10px;
  color: var(--upr-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-upr__title {
  margin: 0;
  font-family: var(--upr-display);
  font-size: var(--cg-title-size, clamp(2.2rem, 5.4cqi, 3.75rem));
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.cg-upr__text {
  margin: 0;
  max-width: 58ch;
  color: var(--upr-muted);
  font-size: 16px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* Layout */
.cg-upr__grid {
  display: grid;
  gap: 20px;
  align-items: start;
}
@container (min-width: 760px) {
  .cg-upr__grid {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 28px;
  }
}

/* Sliders */
.cg-upr__meters {
  display: grid;
  min-width: 0;
  padding: 8px clamp(16px, 3vw, 28px);
  border: 1px solid var(--upr-border);
  border-radius: 10px;
  background: transparent;
}
.cg-upr__meter {
  display: grid;
  gap: 6px;
  min-width: 0;
  padding: 18px 0 16px;
}
.cg-upr__meter + .cg-upr__meter {
  border-top: 1px solid var(--upr-border);
}
.cg-upr__meter-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
}
.cg-upr__label {
  min-width: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
  cursor: pointer;
}
.cg-upr__value {
  color: var(--upr-fg);
  font: 600 18px/1.3 var(--upr-mono);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.cg-upr__track {
  position: relative;
}
.cg-upr__range {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  margin: 0;
  padding: 0;
  background: transparent;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
  touch-action: pan-y;
  border-radius: 10px;
}
.cg-upr__range::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 6px;
  background: linear-gradient(to right, var(--upr-accent) calc(var(--upr-thumb) / 2 + (100% - var(--upr-thumb)) * var(--upr-p)), var(--upr-rail) 0);
}
.cg-upr__range::-moz-range-track {
  height: 4px;
  border-radius: 6px;
  background: linear-gradient(to right, var(--upr-accent) calc(var(--upr-thumb) / 2 + (100% - var(--upr-thumb)) * var(--upr-p)), var(--upr-rail) 0);
}
.cg-upr__range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  box-sizing: border-box;
  width: var(--upr-thumb);
  height: var(--upr-thumb);
  margin-top: calc((4px - var(--upr-thumb)) / 2);
  border: 2px solid var(--upr-fg);
  border-radius: 50%;
  background: var(--upr-bg);
  transition: transform 0.18s ease;
}
.cg-upr__range::-moz-range-thumb {
  box-sizing: border-box;
  width: var(--upr-thumb);
  height: var(--upr-thumb);
  border: 2px solid var(--upr-fg);
  border-radius: 50%;
  background: var(--upr-bg);
  transition: transform 0.18s ease;
}
.cg-upr__range:active::-webkit-slider-thumb {
  transform: scale(1.12);
}
.cg-upr__range:active::-moz-range-thumb {
  transform: scale(1.12);
}
.cg-upr__range:focus {
  outline: none;
}
.cg-upr__range:focus-visible {
  outline: 2px solid var(--upr-focus);
  outline-offset: 2px;
}
.cg-upr__inc {
  position: absolute;
  top: 50%;
  left: calc(var(--upr-thumb) / 2 + (100% - var(--upr-thumb)) * var(--upr-inc));
  width: 2px;
  height: 14px;
  border-radius: 1px;
  background: var(--upr-fg);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.cg-upr__scale {
  display: flex;
  justify-content: space-between;
  gap: 4px 12px;
  color: var(--upr-muted);
  font-size: 13px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.cg-upr__included {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--upr-fg);
  overflow-wrap: anywhere;
}
.cg-upr__included::before {
  content: '';
  flex: none;
  width: 2px;
  height: 12px;
  border-radius: 2px;
  background: var(--upr-fg);
}
.cg-upr__empty {
  margin: 0;
  padding: 18px 0;
  color: var(--upr-muted);
  font-size: 14px;
}

/* Estimate */
.cg-upr__quote {
  container-type: inline-size;
  display: grid;
  gap: 14px;
  min-width: 0;
  padding: clamp(20px, 3vw, 28px);
  border: 1px solid var(--upr-border);
  border-radius: 10px;
  background: transparent;
}
.cg-upr__quote-label {
  margin: 0;
  color: var(--upr-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
}
.cg-upr__figure {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 10px;
  margin: 0;
  min-width: 0;
}
.cg-upr__clip {
  position: relative;
  display: inline-block;
  max-width: 100%;
  overflow: visible clip;
  padding: 0.06em 0;
  font-family: var(--upr-display);
  font-size: clamp(40px, 15cqi, 72px);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.035em;
  font-variant-numeric: tabular-nums;
}
.cg-upr__num {
  display: inline-block;
  max-width: 100%;
  overflow-wrap: anywhere;
}
.cg-upr__cur {
  margin-right: 0.04em;
  color: var(--upr-muted);
  font-size: 0.56em;
  vertical-align: 0.55em;
}
.cg-upr__ghost {
  position: absolute;
  top: 0.06em;
  left: 0;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
}
.cg-upr__per {
  color: var(--upr-muted);
  font-size: 15px;
}
.cg-upr__rec {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin: 0;
}
.cg-upr__rec--none {
  color: var(--upr-muted);
  font-size: 15px;
  line-height: 1.5;
}
.cg-upr__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px 4px 8px;
  border-radius: 10px;
  background: color-mix(in oklab, var(--upr-accent) 14%, transparent);
  color: var(--upr-strong);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
}
.cg-upr__rec-name {
  min-width: 0;
  font-family: var(--upr-display);
  font-size: 22px;
  font-weight: 600;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.cg-upr__lines {
  display: grid;
  margin: 0;
}
.cg-upr__line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--upr-border);
}
.cg-upr__line dt {
  display: grid;
  gap: 2px;
  min-width: 0;
  font-size: 14.5px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-upr__line small {
  color: var(--upr-muted);
  font-size: 13px;
}
.cg-upr__line dd {
  flex: none;
  margin: 0;
  font: 600 14.5px/1.4 var(--upr-mono);
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.cg-upr__custom {
  margin: 0;
  color: var(--upr-muted);
  font-size: 15px;
  line-height: 1.5;
}
.cg-upr__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-sizing: border-box;
  width: 100%;
  min-height: 48px;
  padding: 10px 20px;
  border: 0;
  border-radius: 10px;
  background: var(--upr-accent);
  color: var(--cg-on-accent, oklch(from var(--upr-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  text-align: center;
  text-decoration: none;
  overflow-wrap: anywhere;
  cursor: pointer;
}
.cg-upr__cta svg {
  flex: none;
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-upr__cta:hover {
  opacity: 0.88;
}
.cg-upr__cta:hover svg {
  transform: translateX(4px);
}
.cg-upr__cta:focus-visible {
  outline: 2px solid var(--upr-focus);
  outline-offset: 3px;
}
.cg-upr__fine {
  margin: 0;
  color: var(--upr-muted);
  font-size: 13px;
  line-height: 1.5;
}

/* Every plan */
.cg-upr__ladder {
  margin-top: clamp(24px, 4vw, 36px);
}
.cg-upr__ladder-title {
  margin: 0 0 12px;
  color: var(--upr-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
}
.cg-upr__plans {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--upr-border);
}
.cg-upr__plan {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 16px 16px 18px;
  border-bottom: 1px solid var(--upr-border);
}
.cg-upr__plan::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--upr-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-upr__plan[data-best]::before {
  transform: scaleX(1);
}
.cg-upr__plan[data-best] {
  background: var(--upr-panel);
}
.cg-upr__plan-name {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-upr__plan-best {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--upr-strong);
  font-size: 13px;
  font-weight: 600;
}
.cg-upr__plan-desc {
  color: var(--upr-muted);
  font-size: 13.5px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-upr__plan-price {
  margin-top: auto;
  padding-top: 6px;
  font: 600 18px/1.3 var(--upr-mono);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.cg-upr__plan-price small {
  color: var(--upr-muted);
  font-size: 13px;
  font-weight: 500;
}
.cg-upr__plan-over {
  display: inline-flex;
  align-items: flex-start;
  gap: 6px;
  color: var(--upr-muted);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.4;
}
.cg-upr__plan-over svg {
  flex: none;
  margin-top: 2px;
}

.cg-upr__sr {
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
  .cg-upr__range::-webkit-slider-thumb {
    transition: none;
  }
  .cg-upr__range::-moz-range-thumb {
    transition: none;
  }
  .cg-upr__cta svg,
  .cg-upr__plan::before {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-upr__eyebrow::before {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-upr__range::-webkit-slider-thumb {
    border-color: CanvasText;
    background: Canvas;
  }
  .cg-upr__range::-moz-range-thumb {
    border-color: CanvasText;
    background: Canvas;
  }
  .cg-upr__range::-webkit-slider-runnable-track {
    background: CanvasText;
  }
  .cg-upr__range::-moz-range-track {
    background: CanvasText;
  }
  .cg-upr__inc,
  .cg-upr__included::before,
  .cg-upr__plan::before {
    background: CanvasText;
  }
  .cg-upr__badge,
  .cg-upr__cta {
    border: 1px solid ButtonText;
  }
  .cg-upr__plan[data-best] {
    outline: 2px solid Highlight;
    outline-offset: -2px;
  }
}

/* Key: a solid edge that presses down. */
.cg-upr__cta,
.cg-upr__cta:hover {
  border-color: transparent;
  background: var(--upr-accent);
  color: var(--cg-on-accent, oklch(from var(--upr-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--upr-accent), #000 48%);
}
.cg-upr__cta:hover {
  background: color-mix(in oklab, var(--upr-accent), #fff 10%);
}
.cg-upr__cta:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--upr-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='usage-pricing'] {
  --m-a: var(--upr-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='usage-pricing'][data-theme='light'] {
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
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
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
.cg-upr__plan-link {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  min-height: 32px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--upr-fg);
  font: 600 14px/1.3 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}
.cg-upr__plan-link:focus-visible {
  outline: 2px solid var(--upr-focus);
  outline-offset: 2px;
}
.cg-upr__scale > :last-child {
  text-align: right;
}
`;export{e as default};