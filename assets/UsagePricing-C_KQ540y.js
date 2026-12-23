var e=`.cg-upr {
  --upr-accent: var(--cg-accent, var(--upr-accent-prop, #ff4f8b));
  --upr-focus: var(--cg-focus, var(--upr-strong));
  --upr-ink: var(--cg-ink, #1a0710);
  --upr-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --upr-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  --upr-thumb: 26px;
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  isolation: isolate;
  overflow: hidden;
  padding: clamp(20px, 5vw, 56px);
  border: 1px solid var(--upr-border);
  border-radius: 28px;
  background: var(--upr-bg);
  color: var(--upr-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-upr[data-theme='dark'] {
  --upr-bg: var(--cg-card, #140d11);
  --upr-fg: var(--cg-card-fg, var(--cg-fg, #f8eef3));
  --upr-muted: var(--cg-muted, #b8a5ae);
  --upr-border: var(--cg-border, #33242c);
  --upr-strong: var(--cg-accent-text, var(--upr-accent));
  --upr-panel: color-mix(in oklab, var(--upr-accent) 10%, var(--upr-bg));
  --upr-rail: color-mix(in oklab, var(--upr-fg) 48%, var(--upr-bg));
  --upr-btn: var(--upr-accent);
  --upr-btn-text: var(--upr-ink);
  --upr-stage-bg: #0b0710;
}
.cg-upr[data-theme='light'] {
  --upr-bg: var(--cg-card, #ffffff);
  --upr-fg: var(--cg-card-fg, var(--cg-fg, #22121a));
  --upr-muted: var(--cg-muted, #6c5862);
  --upr-border: var(--cg-border, #eedfe6);
  --upr-strong: var(--cg-accent-text, color-mix(in oklab, var(--upr-accent) 70%, #300012));
  --upr-panel: color-mix(in oklab, var(--upr-accent) 7%, var(--upr-bg));
  --upr-rail: color-mix(in oklab, var(--upr-fg) 45%, var(--upr-bg));
  --upr-btn: var(--upr-strong);
  --upr-btn-text: var(--cg-paper, #ffffff);
  --upr-stage-bg: #f3eef1;
}
.cg-upr::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(50% 60% at 100% 0%, color-mix(in oklab, var(--upr-accent) 20%, transparent), transparent 70%),
    radial-gradient(40% 50% at 0% 100%, color-mix(in oklab, var(--upr-accent) 9%, transparent), transparent 70%);
  pointer-events: none;
}
.cg-upr[data-decoration='none']::before {
  display: none;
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
  color: var(--upr-strong);
  font: 600 12px/1.3 var(--upr-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.cg-upr__note {
  padding: 3px 10px;
  border: 1px solid var(--upr-border);
  border-radius: 999px;
  color: var(--upr-muted);
  font-size: 12px;
  line-height: 1.4;
}
.cg-upr__title {
  margin: 0;
  font-family: var(--upr-display);
  font-size: clamp(30px, 5.2cqi, 52px);
  font-weight: 650;
  line-height: 1.05;
  letter-spacing: -0.025em;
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

/* Cost-curve centrepiece */
.cg-upr__graph {
  position: relative;
  width: 100%;
  height: clamp(170px, 19vw, 236px);
  margin-bottom: 20px;
  overflow: hidden;
  isolation: isolate;
  border: 1px solid var(--upr-border);
  border-radius: 22px;
  background: var(--upr-stage-bg);
}
.cg-upr__graph::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, var(--upr-border) 1px, transparent 1px);
  background-size: 16px 16px;
  opacity: 0.6;
  transition: opacity 0.5s ease;
}
.cg-upr__graph[data-ready]::after {
  opacity: 0;
}
.cg-upr__graph-canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}
.cg-upr__graph-caption {
  position: absolute;
  left: 14px;
  bottom: 10px;
  z-index: 1;
  color: var(--upr-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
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
  border-radius: 22px;
  background: color-mix(in oklab, var(--upr-bg) 80%, transparent);
}
.cg-upr__meter {
  display: grid;
  gap: 6px;
  min-width: 0;
  padding: 18px 0 16px;
}
.cg-upr__meter + .cg-upr__meter {
  border-top: 1px dashed var(--upr-border);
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
  color: var(--upr-strong);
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
  border-radius: 12px;
}
.cg-upr__range::-webkit-slider-runnable-track {
  height: 8px;
  border-radius: 8px;
  background: linear-gradient(to right, var(--upr-strong) calc(var(--upr-thumb) / 2 + (100% - var(--upr-thumb)) * var(--upr-p)), var(--upr-rail) 0);
}
.cg-upr__range::-moz-range-track {
  height: 8px;
  border-radius: 8px;
  background: linear-gradient(to right, var(--upr-strong) calc(var(--upr-thumb) / 2 + (100% - var(--upr-thumb)) * var(--upr-p)), var(--upr-rail) 0);
}
.cg-upr__range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  box-sizing: border-box;
  width: var(--upr-thumb);
  height: var(--upr-thumb);
  margin-top: calc((8px - var(--upr-thumb)) / 2);
  border: 3px solid var(--upr-strong);
  border-radius: 50%;
  background: var(--upr-bg);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--upr-accent) 18%, transparent);
  transition: transform 0.18s ease;
}
.cg-upr__range::-moz-range-thumb {
  box-sizing: border-box;
  width: var(--upr-thumb);
  height: var(--upr-thumb);
  border: 3px solid var(--upr-strong);
  border-radius: 50%;
  background: var(--upr-bg);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--upr-accent) 18%, transparent);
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
  height: 18px;
  border-radius: 2px;
  background: var(--upr-fg);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
.cg-upr__scale {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  color: var(--upr-muted);
  font-size: 12.5px;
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
  border: 1px solid color-mix(in oklab, var(--upr-accent) 30%, var(--upr-border));
  border-radius: 22px;
  background: var(--upr-panel);
}
.cg-upr__quote-label {
  margin: 0;
  color: var(--upr-muted);
  font: 600 12px/1.3 var(--upr-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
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
  font-size: clamp(40px, 15cqi, 76px);
  font-weight: 650;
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
  color: var(--upr-strong);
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
  padding: 5px 12px 5px 9px;
  border-radius: 999px;
  background: var(--upr-btn);
  color: var(--upr-btn-text);
  font-size: 13px;
  font-weight: 650;
  line-height: 1.2;
}
.cg-upr__rec-name {
  min-width: 0;
  font-family: var(--upr-display);
  font-size: 24px;
  font-weight: 650;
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
  border-top: 1px dashed color-mix(in oklab, var(--upr-accent) 26%, var(--upr-border));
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
  font-size: 12.5px;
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
  min-height: 50px;
  padding: 10px 20px;
  border: 0;
  border-radius: 14px;
  background: var(--upr-btn);
  color: var(--upr-btn-text);
  font: inherit;
  font-size: 16px;
  font-weight: 650;
  text-align: center;
  text-decoration: none;
  overflow-wrap: anywhere;
  cursor: pointer;
}
.cg-upr__cta svg {
  flex: none;
  transition: transform 0.25s cubic-bezier(0.2, 0.9, 0.2, 1);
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
  font-size: 12.5px;
  line-height: 1.5;
}

/* Every plan */
.cg-upr__ladder {
  margin-top: clamp(24px, 4vw, 36px);
}
.cg-upr__ladder-title {
  margin: 0 0 12px;
  color: var(--upr-muted);
  font: 600 12px/1.3 var(--upr-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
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
  height: 3px;
  background: var(--upr-strong);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s cubic-bezier(0.2, 0.9, 0.2, 1);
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
  font-weight: 650;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-upr__plan-best {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--upr-strong);
  font-size: 12.5px;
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
  font-size: 12.5px;
  font-weight: 500;
}
.cg-upr__plan-over {
  display: inline-flex;
  align-items: flex-start;
  gap: 6px;
  color: var(--upr-muted);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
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
  .cg-upr__plan::before,
  .cg-upr__graph::after {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-upr::before {
    display: none;
  }
  .cg-upr__graph {
    display: none;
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
`;export{e as default};