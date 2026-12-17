var e=`.cg-lens {
  --lr-accent: var(--cg-accent, var(--lr-accent-prop, #b9a7ff));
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
  border-radius: 26px;
  background: var(--lr-bg);
  color: var(--lr-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
}
.cg-lens[data-decoration='none'] {
  --lr-glow: 0 0 #0000;
}
.cg-lens[data-theme='dark'] {
  --lr-bg: var(--cg-bg, #100e1c);
  --lr-fg: var(--cg-fg, #ece9ff);
  --lr-muted: var(--cg-muted, #aaa4cc);
  --lr-line: var(--cg-border, rgba(236, 233, 255, 0.14));
  --lr-control: #7d76a3;
  --lr-ui: var(--lr-accent);
}
.cg-lens[data-theme='light'] {
  --lr-bg: var(--cg-bg, #f6f4fd);
  --lr-fg: var(--cg-fg, #18142c);
  --lr-muted: var(--cg-muted, #575170);
  --lr-line: var(--cg-border, rgba(24, 20, 44, 0.12));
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
  border-radius: 18px;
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
  border-radius: 999px;
  background: rgba(14, 11, 28, 0.78);
  color: #f1eeff;
  font: 600 11px/1.2 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  letter-spacing: 0.1em;
  text-transform: uppercase;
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
  font: 500 13px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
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
`;export{e as default};