var e=`.cg-gr {
  --gr-accent: var(--cg-accent, var(--gr-accent-prop, #e66bff));
  --gr-focus: var(--cg-focus, var(--gr-accent));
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
  background:
    radial-gradient(60% 55% at 78% 45%, var(--gr-glow), transparent 70%),
    radial-gradient(50% 60% at 0% 100%, var(--gr-glow-2), transparent 70%),
    var(--gr-bg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
}
.cg-gr[data-theme='dark'] {
  --gr-bg: var(--cg-bg, #0b0710);
  --gr-fg: var(--cg-fg, #f6eefa);
  --gr-muted: var(--cg-muted, #c4b4cd);
  --gr-line: var(--cg-border, rgb(246 238 250 / 0.14));
  --gr-strong: color-mix(in oklab, var(--gr-accent) 78%, #fff);
  --gr-glow: color-mix(in oklab, var(--gr-accent) 18%, transparent);
  --gr-glow-2: rgb(90 40 140 / 0.22);
  --gr-sphere: color-mix(in oklab, var(--gr-accent) 14%, var(--gr-bg));
  --gr-hover: color-mix(in oklab, var(--gr-accent) 14%, transparent);
}
.cg-gr[data-theme='light'] {
  --gr-bg: var(--cg-bg, #f8f4f9);
  --gr-fg: var(--cg-fg, #1c0c22);
  --gr-muted: var(--cg-muted, #54435c);
  --gr-line: var(--cg-border, rgb(28 12 34 / 0.14));
  --gr-strong: color-mix(in oklab, var(--gr-accent) 42%, #1c0c22);
  --gr-glow: color-mix(in oklab, var(--gr-accent) 16%, transparent);
  --gr-glow-2: rgb(200 120 220 / 0.12);
  --gr-sphere: color-mix(in oklab, var(--gr-accent) 10%, #fff);
  --gr-hover: color-mix(in oklab, var(--gr-accent) 12%, transparent);
}
.cg-gr[data-decoration='none'] {
  background: var(--gr-bg);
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
  margin: 0 0 14px;
  color: var(--gr-strong);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.2em;
  line-height: 1.4;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-gr__title {
  margin: 0;
  color: var(--gr-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(32px, 5vw, 58px);
  font-weight: 640;
  letter-spacing: -0.025em;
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
  background: radial-gradient(circle at 34% 28%, var(--gr-sphere), var(--gr-bg) 72%);
  box-shadow:
    inset 0 0 0 1px color-mix(in oklab, var(--gr-accent) 28%, transparent),
    0 0 90px color-mix(in oklab, var(--gr-accent) 22%, transparent);
  pointer-events: none;
}
/* A soft dotted texture until the canvas takes over. */
.cg-gr__stage::after {
  content: '';
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in oklab, var(--gr-accent) 45%, transparent) 1px, transparent 1.6px) 0 0 / 10px 10px;
  -webkit-mask: radial-gradient(circle at 50% 50%, #000 40%, transparent 72%);
  mask: radial-gradient(circle at 50% 50%, #000 40%, transparent 72%);
  opacity: 0.55;
  pointer-events: none;
}
.cg-gr[data-ready] .cg-gr__stage::after {
  display: none;
}
.cg-gr[data-decoration='none'] .cg-gr__stage::before {
  background: transparent;
  box-shadow: inset 0 0 0 1px var(--gr-line);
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
  border: 1px solid color-mix(in oklab, var(--gr-fg) 50%, var(--gr-bg));
  border-radius: 999px;
  background: color-mix(in srgb, var(--gr-bg) 82%, transparent);
  color: var(--gr-fg);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.cg-gr__pause:hover {
  border-color: var(--gr-strong);
}
.cg-gr__pause[aria-pressed='true'] {
  border-color: var(--gr-strong);
  color: var(--gr-strong);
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
  font-size: 13px;
  font-weight: 650;
  letter-spacing: 0.12em;
  line-height: 1.4;
  text-transform: uppercase;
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
  border-radius: 12px;
  background: transparent;
  color: var(--gr-fg);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.cg-gr__city:hover,
.cg-gr__city[data-on] {
  border-color: color-mix(in oklab, var(--gr-accent) 45%, transparent);
  background: var(--gr-hover);
}
.cg-gr__city[aria-pressed='true'] {
  border-color: var(--gr-strong);
}
.cg-gr__city:focus-visible {
  outline: 2px solid var(--gr-focus);
  outline-offset: 1px;
}
.cg-gr__dot {
  box-sizing: content-box;
  grid-row: span 2;
  width: 9px;
  height: 9px;
  border: 2px solid var(--gr-strong);
  border-radius: 50%;
  transition: background-color 0.2s ease;
}
.cg-gr__city[data-on] .cg-gr__dot,
.cg-gr__city[aria-pressed='true'] .cg-gr__dot {
  background: var(--gr-strong);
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
  border-radius: 999px;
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