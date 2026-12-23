var e=`.cg-chrev {
  --chrev-accent: var(--cg-accent, var(--chrev-accent-prop, #4cb8ff));
  --chrev-focus: var(--cg-focus, var(--chrev-s1));
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: 14px 16px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  margin: 0;
  padding: clamp(16px, 4vw, 24px);
  isolation: isolate;
  overflow: hidden;
  border: 1px solid var(--chrev-border);
  border-radius: 20px;
  background: var(--chrev-bg);
  color: var(--chrev-fg);
  box-shadow: var(--chrev-shadow);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-chrev[data-theme='dark'] {
  --chrev-bg: var(--cg-card, #0a1622);
  --chrev-fg: var(--cg-card-fg, var(--cg-fg, #e6f0f8));
  --chrev-muted: var(--cg-muted, #8fa3b5);
  --chrev-border: var(--cg-border, #1b2c3c);
  --chrev-s1: var(--chrev-accent);
  --chrev-s2: #f2c14e;
  --chrev-s3: #ff8f7a;
  --chrev-shadow: 0 30px 70px -42px rgb(0 0 0 / 0.85);
  --chrev-glow: #f2c14e;
}
.cg-chrev[data-theme='light'] {
  --chrev-bg: var(--cg-card, #ffffff);
  --chrev-fg: var(--cg-card-fg, var(--cg-fg, #0d1b2a));
  --chrev-muted: var(--cg-muted, #55687a);
  --chrev-border: var(--cg-border, #dbe5ee);
  --chrev-s1: color-mix(in oklab, var(--chrev-accent) 62%, #001428);
  --chrev-s2: #8a6100;
  --chrev-s3: #b4402f;
  --chrev-shadow: 0 30px 70px -46px rgb(10 40 70 / 0.35);
  --chrev-glow: #f5b83d;
}
.cg-chrev::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(60% 170px at 100% 0%, color-mix(in oklab, var(--chrev-glow) 16%, transparent), transparent 72%),
    radial-gradient(70% 220px at 0% 100%, color-mix(in oklab, var(--chrev-accent) 14%, transparent), transparent 75%);
  pointer-events: none;
}
.cg-chrev[data-decoration='none']::before {
  display: none;
}

/* Heading */
.cg-chrev__cap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  min-width: 0;
}
.cg-chrev__title {
  min-width: 0;
  font: 600 clamp(17px, 2.4vw, 20px) / 1.25 var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.cg-chrev__note {
  padding: 4px 9px;
  border: 1px solid var(--chrev-border);
  border-radius: 999px;
  color: var(--chrev-muted);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 1.2;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-chrev__big {
  display: grid;
  justify-items: end;
  min-width: 0;
  text-align: right;
}
.cg-chrev__big-value {
  font: 700 clamp(22px, 4vw, 30px) / 1.05 var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
.cg-chrev__big-label {
  margin-top: 4px;
  color: var(--chrev-muted);
  font-size: 12.5px;
  overflow-wrap: anywhere;
}

/* Legend: line style, marker shape and name, never colour alone */
.cg-chrev__legend {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-chrev__key {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  color: var(--chrev-fg);
  font-size: 13px;
  line-height: 1.3;
}
.cg-chrev__key-name {
  overflow-wrap: anywhere;
}
.cg-chrev__swatch {
  flex: none;
  overflow: visible;
}

/* Plot frame */
.cg-chrev__frame {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 10px;
  min-width: 0;
}
.cg-chrev__yaxis {
  position: relative;
  height: var(--chrev-h);
  color: var(--chrev-muted);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.cg-chrev__sizer {
  display: block;
  visibility: hidden;
  height: 0;
  overflow: hidden;
  white-space: nowrap;
}
.cg-chrev__ytick {
  position: absolute;
  right: 0;
  transform: translateY(-50%);
  white-space: nowrap;
  line-height: 1;
}
.cg-chrev__plot {
  position: relative;
  height: var(--chrev-h);
  min-width: 0;
  border-radius: 8px;
  touch-action: pan-y;
  cursor: crosshair;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.cg-chrev__plot:focus-visible {
  outline: 2px solid var(--chrev-focus);
  outline-offset: 4px;
}
.cg-chrev__svg {
  display: block;
  width: 100%;
  overflow: visible;
}
.cg-chrev__empty {
  display: grid;
  place-items: center;
  height: var(--chrev-h);
  margin: 0;
  border: 1px dashed var(--chrev-border);
  border-radius: 12px;
  color: var(--chrev-muted);
  font-size: 14px;
}

/* Marks */
.cg-chrev__grid {
  stroke: color-mix(in oklab, var(--chrev-fg) 11%, transparent);
  stroke-width: 1;
  stroke-dasharray: 2 5;
}
.cg-chrev__grid[data-zero] {
  stroke: color-mix(in oklab, var(--chrev-fg) 30%, transparent);
  stroke-dasharray: none;
}
.cg-chrev__stop-a {
  stop-color: var(--chrev-s1);
  stop-opacity: 0.42;
}
.cg-chrev__stop-b {
  stop-color: var(--chrev-s1);
  stop-opacity: 0;
}
.cg-chrev[data-decoration='none'] .cg-chrev__stop-a,
.cg-chrev[data-decoration='none'] .cg-chrev__stop-b {
  stop-opacity: 0.14;
}
.cg-chrev__line {
  fill: none;
  stroke: var(--c);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.cg-chrev__marker {
  fill: var(--chrev-bg);
  stroke: var(--c);
  stroke-width: 2;
}
.cg-chrev__bar,
.cg-chrev__key-bar {
  fill: var(--c);
  stroke: none;
  transform-box: fill-box;
  transform-origin: 50% 100%;
}
.cg-chrev__bar[data-neg] {
  transform-origin: 50% 0%;
}
.cg-chrev__bar[data-k='1'],
.cg-chrev__key-bar[data-k='1'] {
  stroke: var(--chrev-s2);
  stroke-width: 1.5;
}
.cg-chrev__bar[data-k='2'],
.cg-chrev__key-bar[data-k='2'] {
  fill: color-mix(in oklab, var(--chrev-s3) 18%, transparent);
  stroke: var(--chrev-s3);
  stroke-width: 1.5;
}
.cg-chrev__hatch-bg {
  fill: color-mix(in oklab, var(--chrev-s2) 16%, transparent);
}
.cg-chrev__hatch {
  stroke: var(--chrev-s2);
  stroke-width: 3;
}
.cg-chrev__band {
  fill: color-mix(in oklab, var(--chrev-fg) 7%, transparent);
}
.cg-chrev__cursor-line {
  stroke: color-mix(in oklab, var(--chrev-fg) 55%, transparent);
  stroke-width: 1;
}
.cg-chrev__dot {
  fill: var(--c);
  stroke: var(--chrev-bg);
  stroke-width: 2.5;
}

/* Draw-in (armed by an effect, so the server shows the finished chart) */
.cg-chrev[data-anim] .cg-chrev__wipe {
  transform: scaleX(0);
}
.cg-chrev[data-anim='play'] .cg-chrev__wipe {
  transform: scaleX(1);
  transition: transform 1.5s cubic-bezier(0.5, 0.05, 0.25, 1);
}
.cg-chrev[data-anim] .cg-chrev__bar {
  transform: scaleY(0);
}
.cg-chrev[data-anim='play'] .cg-chrev__bar {
  transform: scaleY(1);
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms);
}

/* Readout following the cursor */
.cg-chrev__tip {
  position: absolute;
  top: 2px;
  z-index: 2;
  display: grid;
  gap: 4px;
  box-sizing: border-box;
  width: max-content;
  max-width: min(240px, calc(50% - 14px));
  padding: 7px 10px;
  border: 1px solid var(--chrev-border);
  border-radius: 10px;
  background: color-mix(in oklab, var(--chrev-bg) 92%, var(--chrev-fg));
  box-shadow: 0 10px 24px -14px rgb(0 0 0 / 0.6);
  color: var(--chrev-fg);
  font-size: 12px;
  line-height: 1.3;
  pointer-events: none;
}
.cg-chrev__tip-label {
  font-weight: 700;
  overflow-wrap: anywhere;
}
.cg-chrev__tip-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 6px;
}
.cg-chrev__tip-name {
  color: var(--chrev-muted);
  overflow-wrap: anywhere;
}
.cg-chrev__tip-value {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cg-chrev__tip-key {
  width: 8px;
  height: 8px;
  border: 2px solid var(--c);
  border-radius: 50%;
  background: var(--c);
}
.cg-chrev__tip-key[data-k='1'] {
  border-radius: 1px;
}
.cg-chrev__tip-key[data-k='2'] {
  border-radius: 1px;
  background: transparent;
  transform: rotate(45deg) scale(0.85);
}

/* X axis */
.cg-chrev__xaxis {
  position: relative;
  height: 28px;
  overflow: hidden;
  color: var(--chrev-muted);
  font-size: 11.5px;
}
.cg-chrev__xtick {
  position: absolute;
  top: 8px;
  transform: translateX(-50%);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.3;
}
.cg-chrev__xtick[data-edge='start'] {
  transform: translateX(-14px);
}
.cg-chrev__xtick[data-edge='end'] {
  transform: translateX(calc(-100% + 14px));
}
.cg-chrev__xtick[data-on] {
  color: var(--chrev-fg);
  font-weight: 600;
}

.cg-chrev__sr {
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

@media (max-width: 420px) {
  .cg-chrev {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-chrev__big {
    justify-items: start;
    text-align: left;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-chrev[data-anim] .cg-chrev__wipe,
  .cg-chrev[data-anim] .cg-chrev__bar {
    transform: none;
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-chrev::before {
    display: none;
  }
  .cg-chrev__line,
  .cg-chrev__marker,
  .cg-chrev__hatch,
  .cg-chrev__bar,
  .cg-chrev__key-bar {
    stroke: CanvasText;
  }
  .cg-chrev__marker,
  .cg-chrev__hatch-bg,
  .cg-chrev__bar[data-k='2'],
.cg-chrev__key-bar[data-k='2'] {
    fill: Canvas;
  }
  .cg-chrev__bar[data-k='0'],
  .cg-chrev__key-bar[data-k='0'],
  .cg-chrev__dot {
    fill: CanvasText;
  }
  .cg-chrev__area {
    fill: none;
  }
  .cg-chrev__grid {
    stroke: GrayText;
  }
  .cg-chrev__cursor-line {
    stroke: Highlight;
    stroke-width: 2;
  }
  .cg-chrev__dot {
    stroke: Canvas;
  }
  .cg-chrev__tip {
    border-color: CanvasText;
  }
  .cg-chrev__tip-key {
    forced-color-adjust: none;
    border-color: CanvasText;
    background: CanvasText;
  }
  .cg-chrev__tip-key[data-k='2'] {
    background: Canvas;
  }
}
`;export{e as default};