var e=`/* Globe Reach: flat black and white, one accent used sparingly. */
.cg-gr {
  --gr-accent: var(--cg-accent, var(--gr-accent-prop, #ff5a1f));
  --gr-focus: var(--cg-focus, var(--gr-fg));
  position: relative;
  box-sizing: border-box;
  display: grid;
  align-content: center;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  overflow: hidden;
  isolation: isolate;
  container-type: inline-size;
  color: var(--gr-fg);
  background: var(--gr-bg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
}
.cg-gr[data-theme='dark'] {
  --gr-bg: var(--cg-bg, #0b0b0c);
  --gr-fg: var(--cg-fg, #f4f4f5);
  --gr-muted: var(--cg-muted, #a3a3ab);
  --gr-line: var(--cg-border, #2f2f35);
  --gr-control: #5e5e5e;
  --gr-strong: var(--cg-accent-text, color-mix(in oklab, var(--gr-accent) 78%, var(--gr-fg)));
  --gr-hover: rgb(255 255 255 / 0.04);
}
.cg-gr[data-theme='light'] {
  --gr-bg: var(--cg-bg, #f0f0ef);
  --gr-fg: var(--cg-fg, #101011);
  --gr-muted: var(--cg-muted, #57575c);
  --gr-line: var(--cg-border, #d2d2d1);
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
  max-width: none;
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
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: var(--cg-title-size, clamp(2.2rem, 5.4cqi, 3.75rem));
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
  border-radius: 10px;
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
  border-radius: 10px;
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
  font-size: 13px;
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
  border-radius: 10px;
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

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='globe-reach'] {
  --m-a: var(--gr-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='globe-reach'][data-theme='light'] {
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