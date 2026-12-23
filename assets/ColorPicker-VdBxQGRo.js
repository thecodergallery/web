var e=`.cg-cp {
  display: grid;
  gap: 14px;
  width: min(300px, 88vw);
  text-align: left;
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  --cp-accent: var(--cg-accent, #6e8bff);
  color: var(--cp-fg);
}

.cg-cp[data-theme='dark'] {
  --cp-fg: var(--cg-fg, #f2f1ee);
  --cp-muted: var(--cg-muted, #9b9a95);
  --cp-border: var(--cg-border, #2a2b31);
  --cp-well: #1a1b20;
}

.cg-cp[data-theme='light'] {
  --cp-fg: var(--cg-fg, #17171a);
  --cp-muted: var(--cg-muted, #605e58);
  --cp-border: var(--cg-border, #e4e2dc);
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
  border-radius: 12px;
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
  border-radius: 999px;
  border: 2px solid #fff;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.5);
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
  border-radius: 999px;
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
  border-radius: 999px;
  border: 2px solid #fff;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.5);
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
  border-radius: 999px;
  border: 2px solid #fff;
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.5);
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
  border-radius: 999px;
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
  border-radius: 8px;
  border: 1px solid var(--cp-border);
  background: var(--cp-well);
  color: var(--cp-fg);
  font: inherit;
  font-size: 13px;
  font-family: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  outline: none;
}

.cg-cp__input:focus-visible {
  outline: 2px solid var(--cp-accent);
  outline-offset: 1px;
}

.cg-cp__format {
  height: 40px;
  padding: 0 8px;
  border-radius: 8px;
  border: 1px solid var(--cp-border);
  background: var(--cp-well);
  color: var(--cp-fg);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  outline: none;
}

.cg-cp__format:focus-visible {
  outline: 2px solid var(--cp-accent);
  outline-offset: 1px;
}

.cg-cp__icon-btn {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 1px solid var(--cp-border);
  background: transparent;
  color: var(--cp-fg);
  cursor: pointer;
}

.cg-cp__icon-btn:hover {
  background: color-mix(in oklab, var(--cp-fg) 8%, transparent);
}

.cg-cp__icon-btn:focus-visible {
  outline: 2px solid var(--cp-accent);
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
  border-radius: 999px;
  border: 1px solid var(--cp-border);
  overflow: hidden;
  background-size: 7px 7px;
  background-image: conic-gradient(#8884 90deg, transparent 90deg 180deg, #8884 180deg 270deg, transparent 270deg);
  cursor: pointer;
  outline: none;
}

.cg-cp__swatch:focus-visible {
  outline: 2px solid var(--cp-accent);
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
`;export{e as default};