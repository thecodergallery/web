var e=`.cg-rpt {
  --rpt-accent: var(--cg-accent, var(--rpt-accent-prop, #ff5a1f));
  --rpt-focus: var(--cg-focus, var(--rpt-strong));
  --rpt-top: var(--rpt-top-prop, 16px);
  --rpt-mono: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  position: relative;
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-width: 0;
  isolation: isolate;
  container-type: inline-size;
  border-radius: 16px;
  background: var(--rpt-bg);
  color: var(--rpt-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-rpt[data-theme='dark'] {
  --rpt-bg: var(--cg-bg, #0b0b0c);
  --rpt-fg: var(--cg-fg, #f4f4f5);
  --rpt-body: color-mix(in srgb, var(--rpt-fg) 84%, var(--rpt-bg));
  --rpt-muted: var(--cg-muted, #a3a3ab);
  --rpt-border: var(--cg-border, #2f2f35);
  --rpt-card: var(--cg-card, #232328);
  --rpt-strong: var(--rpt-accent);
  --rpt-on-strong: var(--cg-ink, #101011);
  --rpt-track: color-mix(in srgb, var(--rpt-fg) 14%, var(--rpt-bg));
  --rpt-glow: color-mix(in srgb, var(--rpt-accent) 22%, transparent);
  --rpt-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
}
.cg-rpt[data-theme='light'] {
  --rpt-bg: var(--cg-bg, #f0f0ef);
  --rpt-fg: var(--cg-fg, #101011);
  --rpt-body: color-mix(in srgb, var(--rpt-fg) 88%, var(--rpt-bg));
  --rpt-muted: var(--cg-muted, #57575c);
  --rpt-border: var(--cg-border, #d2d2d1);
  --rpt-card: var(--cg-card, #ffffff);
  --rpt-strong: color-mix(in srgb, var(--rpt-accent) 40%, var(--rpt-fg));
  --rpt-on-strong: var(--cg-paper, #f4f4f5);
  --rpt-track: color-mix(in srgb, var(--rpt-fg) 12%, var(--rpt-bg));
  --rpt-glow: color-mix(in srgb, var(--rpt-accent) 26%, transparent);
  --rpt-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
}

/* Decoration lives in its own clipped layer, so nothing above the sticky contents clips */
.cg-rpt__deco {
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  overflow: hidden;
  pointer-events: none;
}
.cg-rpt__deco::before {
  content: '';
  position: absolute;
  top: -160px;
  left: -120px;
  width: 520px;
  height: 420px;
  max-width: 120%;
  background: radial-gradient(closest-side, var(--rpt-glow), transparent);
}
.cg-rpt__deco::after {
  content: '';
  position: absolute;
  right: -140px;
  bottom: -160px;
  width: 420px;
  height: 360px;
  max-width: 100%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--rpt-accent) 10%, transparent), transparent);
}

.cg-rpt__layout {
  box-sizing: border-box;
  display: block;
  padding: var(--cg-section-y, clamp(16px, 4cqi, 56px)) var(--cg-section-x, max(clamp(20px, 5vw, 56px), calc((100% - 1128px) / 2)));
}

/* Contents: narrow layout first (a folded bar that stays at the top) */
.cg-rpt__toc {
  position: sticky;
  top: var(--rpt-top);
  z-index: 2;
  margin: 0 0 28px;
}
.cg-rpt__toggle {
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 60px;
  padding: 10px 14px 13px 16px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--rpt-fg) 22%, var(--rpt-card));
  border-radius: 16px;
  background: var(--rpt-card);
  color: var(--rpt-fg);
  box-shadow: var(--rpt-shadow);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.cg-rpt__toggle:focus-visible,
.cg-rpt__link:focus-visible {
  outline: 2px solid var(--rpt-focus);
  outline-offset: 2px;
}
.cg-rpt__toggle-text {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.cg-rpt__toggle-label {
  color: var(--rpt-muted);
  font: 600 13px/1.3 var(--rpt-mono);
}
.cg-rpt__toggle-now {
  overflow: hidden;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.3;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cg-rpt__toggle-pos {
  color: var(--rpt-strong);
  font: 600 13px/1 var(--rpt-mono);
  font-variant-numeric: tabular-nums;
}
.cg-rpt__chev {
  color: var(--rpt-muted);
  transition: transform 0.25s ease;
}
.cg-rpt__toc[data-open] .cg-rpt__chev {
  transform: rotate(180deg);
}
.cg-rpt__bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: block;
  height: 3px;
  overflow: hidden;
  background: var(--rpt-track);
}
.cg-rpt__fill {
  position: absolute;
  inset: 0;
  background: var(--rpt-strong);
  transform: scaleX(var(--rpt-p, 0));
  transform-origin: 0 50%;
}
.cg-rpt__bar--wide {
  position: relative;
  display: none;
  margin: 0 0 18px;
  border-radius: 3px;
}

.cg-rpt__panel {
  --rpt-panel: var(--rpt-card);
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  box-sizing: border-box;
  display: none;
  margin-top: 8px;
  padding: 8px 10px 8px 6px;
  border: 1px solid var(--rpt-border);
  border-radius: 16px;
  background: var(--rpt-panel);
  box-shadow: var(--rpt-shadow);
}
.cg-rpt__toc[data-open] .cg-rpt__panel {
  display: block;
}
.cg-rpt__head {
  display: none;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 14px;
}
.cg-rpt__toc-title {
  margin: 0;
  color: var(--rpt-muted);
  font: 600 13px/1.3 var(--rpt-mono);
  overflow-wrap: anywhere;
}
.cg-rpt__meter {
  position: relative;
  display: inline-grid;
  flex: none;
  place-items: center;
  min-width: 44px;
  min-height: 44px;
}
.cg-rpt__ring {
  grid-area: 1 / 1;
  transform: rotate(-90deg);
}
.cg-rpt__ring-track,
.cg-rpt__ring-arc {
  fill: none;
  stroke-width: 3;
}
.cg-rpt__ring-track {
  stroke: var(--rpt-track);
}
.cg-rpt__ring-arc {
  stroke: var(--rpt-strong);
  stroke-linecap: round;
  stroke-dasharray: 100;
  stroke-dashoffset: calc(100 - var(--rpt-p, 0) * 100);
}
.cg-rpt__pct {
  grid-area: 1 / 1;
  color: var(--rpt-fg);
  font: 600 13px/1 var(--rpt-mono);
  font-variant-numeric: tabular-nums;
}

.cg-rpt__list {
  position: relative;
  box-sizing: border-box;
  display: grid;
  max-height: min(60svh, 440px);
  margin: 0;
  padding: 0;
  overflow-y: auto;
  contain: inline-size;
  list-style: none;
  scrollbar-width: thin;
}
.cg-rpt__item {
  position: relative;
  min-width: 0;
}
/* The rail: one segment per entry, filled up to the section in view */
.cg-rpt__item::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 15px;
  width: 2px;
  background: var(--rpt-track);
  transition: background-color 0.3s ease;
}
.cg-rpt__item:first-child::before {
  top: 18px;
}
.cg-rpt__item:last-child::before {
  bottom: calc(100% - 26px);
}
.cg-rpt__item[data-state='read']::before {
  background: var(--rpt-strong);
}
.cg-rpt__item[data-state='active']::before {
  background: linear-gradient(var(--rpt-strong) 50%, var(--rpt-track) 50%);
}
.cg-rpt__link {
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  align-items: start;
  gap: 10px;
  min-height: 44px;
  padding: 11px 10px 11px 0;
  border-radius: 10px;
  color: var(--rpt-muted);
  font-size: 14.5px;
  line-height: 1.4;
  text-decoration: none;
  transition: color 0.2s ease;
}
.cg-rpt__link:hover {
  color: var(--rpt-fg);
}
.cg-rpt__link[aria-current] {
  color: var(--rpt-fg);
  font-weight: 600;
}
.cg-rpt__num {
  justify-self: center;
  min-width: 26px;
  padding: 3px 0;
  border-radius: 6px;
  background: var(--rpt-panel);
  color: var(--rpt-muted);
  font: 600 13px/1.2 var(--rpt-mono);
  font-variant-numeric: tabular-nums;
  text-align: center;
  transition: background-color 0.25s ease, color 0.25s ease;
}
.cg-rpt__item[data-state='read'] .cg-rpt__num {
  color: var(--rpt-strong);
}
.cg-rpt__link[aria-current] .cg-rpt__num {
  background: var(--rpt-strong);
  color: var(--rpt-on-strong);
}
.cg-rpt__label {
  min-width: 0;
  overflow-wrap: anywhere;
}

/* Article */
.cg-rpt__article {
  min-width: 0;
  max-width: 70ch;
}
.cg-rpt__header {
  padding-bottom: clamp(8px, 2cqi, 16px);
}
.cg-rpt__eyebrow {
  margin: 0 0 14px;
  color: var(--rpt-strong);
  font: 600 13px/1.4 var(--rpt-mono);
  overflow-wrap: anywhere;
}
.cg-rpt__title {
  margin: 0;
  color: var(--rpt-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(30px, 5.4cqi, 54px);
  font-weight: 560;
  letter-spacing: -0.03em;
  line-height: 1.05;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-rpt__intro {
  margin: 18px 0 0;
  color: var(--rpt-muted);
  font-size: clamp(16px, 1.9cqi, 19px);
  line-height: 1.6;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}
.cg-rpt__section {
  margin-top: clamp(28px, 4cqi, 44px);
  padding-top: clamp(24px, 3.4cqi, 36px);
  border-top: 1px solid var(--rpt-border);
  scroll-margin-top: calc(var(--rpt-top) + 84px);
}
.cg-rpt__h {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: baseline;
  gap: 14px;
  margin: 0 0 14px;
  color: var(--rpt-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(21px, 2.8cqi, 28px);
  font-weight: 560;
  letter-spacing: -0.015em;
  line-height: 1.2;
}
.cg-rpt__h-num {
  color: var(--rpt-strong);
  font: 600 13px/1 var(--rpt-mono);
  letter-spacing: 0.04em;
}
.cg-rpt__h-text {
  min-width: 0;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.cg-rpt__p {
  margin: 0 0 1em;
  color: var(--rpt-body);
  font-size: 17px;
  line-height: 1.75;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}
.cg-rpt__empty {
  margin: 28px 0 0;
  padding: 20px;
  border: 1px dashed var(--rpt-border);
  border-radius: 16px;
  color: var(--rpt-muted);
  font-size: 15px;
  overflow-wrap: anywhere;
}

/* Wide containers: the contents become a sticky column beside the article */
@container (min-width: 760px) {
  .cg-rpt__layout {
    display: grid;
    grid-template-columns: minmax(190px, 260px) minmax(0, 1fr);
    gap: clamp(32px, 5cqi, 72px);
  }
  .cg-rpt__layout[data-empty] {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-rpt__toc {
    align-self: start;
    margin: 0;
  }
  .cg-rpt__toggle {
    display: none;
  }
  .cg-rpt__panel,
  .cg-rpt__toc[data-open] .cg-rpt__panel {
    --rpt-panel: var(--rpt-bg);
    position: static;
    display: block;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    box-shadow: none;
  }
  .cg-rpt__head {
    display: flex;
  }
  .cg-rpt[data-progress='bar'] .cg-rpt__bar--wide {
    display: block;
  }
  .cg-rpt__list {
    max-height: max(180px, calc(100svh - var(--rpt-top) * 2 - 96px));
  }
  .cg-rpt__section {
    scroll-margin-top: calc(var(--rpt-top) + 8px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-rpt__chev,
  .cg-rpt__item::before,
  .cg-rpt__link,
  .cg-rpt__num {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-rpt__deco {
    display: none;
  }
  .cg-rpt__toggle,
  .cg-rpt__panel {
    border-color: ButtonText;
  }
  .cg-rpt__bar,
  .cg-rpt__item::before {
    background: GrayText;
  }
  .cg-rpt__fill,
  .cg-rpt__item[data-state='read']::before,
  .cg-rpt__item[data-state='active']::before {
    background: Highlight;
  }
  .cg-rpt__ring-track {
    stroke: GrayText;
  }
  .cg-rpt__ring-arc {
    stroke: Highlight;
  }
  .cg-rpt__link[aria-current] {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
  .cg-rpt__link[aria-current] .cg-rpt__num {
    forced-color-adjust: none;
    background: HighlightText;
    color: Highlight;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='reading-progress-toc'] {
  --m-a: var(--rpt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='reading-progress-toc'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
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
[data-mech='reading-progress-toc'] [data-m~='row'][aria-current] [data-m~='cap'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: none;
  translate: 0 2px;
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