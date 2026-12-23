var e=`/* Globe Reach: flat black and white, one accent used sparingly. */
.cg-gr {
  --gr-accent: var(--cg-accent, var(--gr-accent-prop, #e66bff));
  --gr-focus: var(--cg-focus, var(--gr-fg));
  position: relative;
  box-sizing: border-box;
  display: grid;
  align-content: center;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: clamp(48px, 8vw, 112px) clamp(20px, 5vw, 64px);
  overflow: hidden;
  isolation: isolate;
  container-type: inline-size;
  color: var(--gr-fg);
  background: var(--gr-bg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
}
.cg-gr[data-theme='dark'] {
  --gr-bg: var(--cg-bg, #0a0a0a);
  --gr-fg: var(--cg-fg, #f5f5f5);
  --gr-muted: var(--cg-muted, #a3a3a3);
  --gr-line: var(--cg-border, #262626);
  --gr-control: #5e5e5e;
  --gr-strong: var(--cg-accent-text, color-mix(in oklab, var(--gr-accent) 78%, var(--gr-fg)));
  --gr-hover: rgb(255 255 255 / 0.04);
}
.cg-gr[data-theme='light'] {
  --gr-bg: var(--cg-bg, #ffffff);
  --gr-fg: var(--cg-fg, #0a0a0a);
  --gr-muted: var(--cg-muted, #525252);
  --gr-line: var(--cg-border, #e5e5e5);
  --gr-control: #8f8f8f;
  --gr-strong: var(--cg-accent-text, color-mix(in oklab, var(--gr-accent) 78%, var(--gr-fg)));
  --gr-hover: rgb(0 0 0 / 0.03);
}

.cg-gr__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: 'copy' 'globe' 'lists';
  gap: clamp(28px, 4vw, 48px) clamp(32px, 5vw, 72px);
  width: 100%;
  max-width: 1200px;
  min-width: 0;
  margin: 0 auto;
}
@container (min-width: 860px) {
  .cg-gr__inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    grid-template-areas: 'copy globe' 'lists globe';
    align-items: start;
  }
  .cg-gr__globe {
    align-self: center;
  }
}

.cg-gr__copy {
  grid-area: copy;
  min-width: 0;
}
.cg-gr__eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 16px;
  color: var(--gr-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-gr__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--gr-accent);
}
.cg-gr__title {
  margin: 0;
  color: var(--gr-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(32px, 5vw, 58px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.04;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-gr__text {
  max-width: 52ch;
  margin: 18px 0 0;
  color: var(--gr-muted);
  font-size: clamp(15px, 1.6vw, 18px);
  line-height: 1.6;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}

.cg-gr__globe {
  position: relative;
  grid-area: globe;
  min-width: 0;
}
.cg-gr__stage {
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 620px;
  aspect-ratio: 1 / 1;
  margin: 0 auto;
  border-radius: 50%;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.cg-gr[data-dragging] .cg-gr__stage {
  cursor: grabbing;
}
/* The sphere itself: shows before the canvas draws, and stays as its shading. */
.cg-gr__stage::before {
  content: '';
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--gr-line);
  pointer-events: none;
}
/* A soft dotted texture until the canvas takes over. */
.cg-gr__stage::after {
  content: '';
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in oklab, var(--gr-fg) 35%, transparent) 1px, transparent 1.6px) 0 0 / 10px 10px;
  -webkit-mask: radial-gradient(circle at 50% 50%, #000 40%, transparent 72%);
  mask: radial-gradient(circle at 50% 50%, #000 40%, transparent 72%);
  opacity: 0.55;
  pointer-events: none;
}
.cg-gr[data-ready] .cg-gr__stage::after {
  display: none;
}
.cg-gr__stage:focus-visible {
  outline: 2px solid var(--gr-focus);
  outline-offset: -2px;
}
.cg-gr__canvas {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.cg-gr__hint {
  max-width: 44ch;
  margin: 12px auto 0;
  padding-right: 52px;
  padding-left: 52px;
  color: var(--gr-muted);
  font-size: 13px;
  line-height: 1.5;
  text-align: center;
  overflow-wrap: anywhere;
}
.cg-gr__pause {
  box-sizing: border-box;
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid var(--gr-control);
  border-radius: 8px;
  background: var(--gr-bg);
  color: var(--gr-fg);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.cg-gr__pause:hover {
  border-color: var(--gr-fg);
}
.cg-gr__pause[aria-pressed='true'] {
  border-color: var(--gr-fg);
  background: var(--gr-fg);
  color: var(--gr-bg);
}
.cg-gr__pause:focus-visible {
  outline: 2px solid var(--gr-focus);
  outline-offset: 2px;
}

.cg-gr__lists {
  display: grid;
  gap: 24px;
  grid-area: lists;
  min-width: 0;
}
.cg-gr__block {
  min-width: 0;
}
.cg-gr__label {
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin: 0 0 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--gr-line);
  color: var(--gr-fg);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-gr__count {
  color: var(--gr-muted);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  letter-spacing: 0;
}
.cg-gr__cities {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 190px), 1fr));
  gap: 2px 8px;
  max-height: 26rem;
  margin: 0;
  padding: 2px;
  overflow-y: auto;
  contain: inline-size;
  list-style: none;
}
.cg-gr__city {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 7px 10px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--gr-fg);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.cg-gr__city:hover,
.cg-gr__city[data-on] {
  border-color: var(--gr-line);
  background: var(--gr-hover);
}
.cg-gr__city[aria-pressed='true'] {
  border-color: var(--gr-fg);
}
.cg-gr__city:focus-visible {
  outline: 2px solid var(--gr-focus);
  outline-offset: 1px;
}
.cg-gr__dot {
  box-sizing: content-box;
  grid-row: span 2;
  width: 7px;
  height: 7px;
  border: 1.5px solid var(--gr-control);
  border-radius: 50%;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.cg-gr__city[data-on] .cg-gr__dot,
.cg-gr__city[aria-pressed='true'] .cg-gr__dot {
  border-color: var(--gr-accent);
  background: var(--gr-accent);
}
.cg-gr__name {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-gr__meta {
  color: var(--gr-muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-gr__routes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-gr__route {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  max-width: 100%;
  padding: 6px 12px;
  border: 1px solid var(--gr-line);
  border-radius: 8px;
  color: var(--gr-fg);
  font-size: 13.5px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-gr__arrow {
  color: var(--gr-strong);
}
.cg-gr__empty,
.cg-gr__note {
  margin: 0;
  color: var(--gr-muted);
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-gr__sr {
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
  .cg-gr__pause {
    display: none;
  }
  .cg-gr__city,
  .cg-gr__dot,
  .cg-gr__pause {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-gr {
    background: Canvas;
    color: CanvasText;
  }
  .cg-gr__stage::before {
    background: Canvas;
    box-shadow: none;
    border: 1px solid CanvasText;
  }
  .cg-gr__stage::after {
    display: none;
  }
  .cg-gr__eyebrow::before {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-gr__eyebrow,
  .cg-gr__title,
  .cg-gr__text,
  .cg-gr__hint,
  .cg-gr__label,
  .cg-gr__count,
  .cg-gr__meta,
  .cg-gr__route,
  .cg-gr__arrow,
  .cg-gr__empty,
  .cg-gr__note {
    color: CanvasText;
  }
  .cg-gr__city {
    border-color: ButtonText;
    color: ButtonText;
  }
  .cg-gr__city:hover,
  .cg-gr__city[data-on],
  .cg-gr__city[aria-pressed='true'] {
    border-color: Highlight;
    background: Canvas;
  }
  .cg-gr__dot {
    border-color: ButtonText;
  }
  .cg-gr__city[data-on] .cg-gr__dot,
  .cg-gr__city[aria-pressed='true'] .cg-gr__dot {
    background: Highlight;
  }
  .cg-gr__pause,
  .cg-gr__pause[aria-pressed='true'] {
    border-color: ButtonText;
    background: ButtonFace;
    color: ButtonText;
  }
}
`;export{e as default};