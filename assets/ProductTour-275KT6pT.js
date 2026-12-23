var e=`.cg-tour {
  --pt-accent: var(--cg-accent, var(--pt-accent-prop, #ff5a1f));
  --pt-focus: var(--cg-focus, var(--pt-strong));
  --pt-ink: var(--cg-on-accent, oklch(from var(--pt-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  position: relative;
  box-sizing: border-box;
  display: grid;
  gap: 16px;
  width: 100%;
  min-width: 0;
  padding: clamp(12px, 3vw, 24px);
  border: 1px solid var(--pt-border);
  border-radius: 16px;
  background: var(--pt-bg);
  color: var(--pt-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
  overflow: hidden;
  isolation: isolate;
}
.cg-tour[data-theme='dark'] {
  --pt-bg: var(--cg-card, #232328);
  --pt-fg: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --pt-muted: var(--cg-muted, #a3a3ab);
  --pt-border: var(--cg-border, #2f2f35);
  --pt-app: color-mix(in oklab, var(--pt-fg) 3%, var(--pt-bg));
  --pt-panel: color-mix(in oklab, var(--pt-fg) 6%, var(--pt-bg));
  --pt-pop: color-mix(in oklab, var(--pt-fg) 5%, var(--pt-bg));
  --pt-strong: var(--pt-accent);
  --pt-on-strong: var(--pt-ink);
  --pt-dim: rgb(5 4 6 / 0.66);
}
.cg-tour[data-theme='light'] {
  --pt-bg: var(--cg-card, #ffffff);
  --pt-fg: var(--cg-card-fg, var(--cg-fg, #101011));
  --pt-muted: var(--cg-muted, #57575c);
  --pt-border: var(--cg-border, #d2d2d1);
  --pt-app: color-mix(in oklab, var(--pt-fg) 3%, var(--pt-bg));
  --pt-panel: var(--pt-bg);
  --pt-pop: var(--pt-bg);
  --pt-strong: color-mix(in oklab, var(--pt-accent) 48%, #1f0d12);
  --pt-on-strong: #ffffff;
  --pt-dim: rgb(27 20 24 / 0.5);
}


/* Intro bar */
.cg-tour__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px 24px;
}
.cg-tour__intro {
  flex: 1 1 260px;
  min-width: 0;
}
.cg-tour__eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin: 0 0 8px;
  color: var(--pt-strong);
  font: 600 13px/1.3 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
}
.cg-tour__note {
  padding: 3px 8px;
  border: 1px solid var(--pt-border);
  border-radius: 10px;
  color: var(--pt-muted);
  font-size: 13px;
  letter-spacing: 0.06em;
}
.cg-tour__title {
  margin: 0;
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: clamp(22px, 3.2vw, 30px);
  font-weight: 650;
  line-height: 1.15;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
.cg-tour__text {
  margin: 8px 0 0;
  color: var(--pt-muted);
  font-size: 15px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-tour__start {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  max-width: 100%;
  padding: 0 18px;
  border: 0;
  border-radius: 10px;
  background: var(--pt-strong);
  color: var(--pt-on-strong);
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease;
  overflow-wrap: anywhere;
}
.cg-tour__start:hover {
  transform: translateY(-1px);
}
.cg-tour__start:active {
  transform: translateY(0);
}
.cg-tour__empty {
  margin: 0;
  padding: 10px 14px;
  border: 1px dashed var(--pt-border);
  border-radius: 10px;
  color: var(--pt-muted);
  font-size: 14px;
}

/* Stage holds the screen, the spotlight and the popover; everything is measured relative to it */
.cg-tour__stage {
  position: relative;
  min-width: 0;
  border-radius: 16px;
}
.cg-tour__clip {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  pointer-events: none;
}
.cg-tour__spot {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  box-sizing: border-box;
  border: 2px solid var(--pt-strong);
  border-radius: 10px;
  box-shadow: 0 0 0 9999px var(--pt-dim);
  transform-origin: 0 0;
  opacity: 0;
  transition: opacity 0.3s ease, transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-tour[data-decoration='none'] .cg-tour__spot {
  border-color: transparent;
}
.cg-tour[data-active] .cg-tour__spot {
  opacity: 1;
}
.cg-tour__probe {
  position: absolute;
  left: 0;
  width: 100%;
  top: 0;
  height: 0;
  visibility: hidden;
  pointer-events: none;
  scroll-margin: 16px;
}

/* Popover */
.cg-tour__pop {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(320px, calc(100% - 24px));
  padding: 16px;
  border: 1px solid var(--pt-border);
  border-top: 3px solid var(--pt-strong);
  border-radius: 16px;
  background: var(--pt-pop);
  color: var(--pt-fg);
  overflow-y: auto;
  contain: inline-size;
  transition: opacity 0.25s ease, transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-tour__pop[hidden] {
  display: none;
}
@starting-style {
  .cg-tour__pop {
    opacity: 0;
  }
}
.cg-tour__pop:focus {
  outline: none;
}
.cg-tour__pop:focus-visible {
  outline: 2px solid var(--pt-focus);
  outline-offset: 3px;
}
.cg-tour__meta {
  display: flex;
  align-items: center;
  gap: 12px;
}
.cg-tour__count {
  flex: none;
  color: var(--pt-strong);
  font: 600 13px/1.2 var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
}
.cg-tour__track {
  position: relative;
  flex: 1;
  height: 3px;
  border-radius: 3px;
  background: var(--pt-border);
  overflow: hidden;
}
.cg-tour__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--pt-strong);
  transform-origin: left;
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-tour__ptitle {
  margin: 2px 0 0;
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: 18px;
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.cg-tour__pbody {
  margin: 0;
  color: var(--pt-muted);
  font-size: 14px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.cg-tour__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}
.cg-tour__skip,
.cg-tour__back,
.cg-tour__next {
  min-width: 44px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.cg-tour__skip {
  margin-right: auto;
  padding: 0 10px;
  border: 0;
  background: transparent;
  color: var(--pt-muted);
}
.cg-tour__skip:hover {
  color: var(--pt-fg);
}
.cg-tour__back {
  border: 1px solid var(--pt-border);
  background: transparent;
  color: var(--pt-fg);
}
.cg-tour__back[aria-disabled='true'] {
  color: var(--pt-muted);
  cursor: not-allowed;
  border-style: dashed;
}
.cg-tour__next {
  border: 0;
  background: var(--pt-strong);
  color: var(--pt-on-strong);
  padding: 0 18px;
}
.cg-tour__start:focus-visible,
.cg-tour__skip:focus-visible,
.cg-tour__back:focus-visible,
.cg-tour__next:focus-visible {
  outline: 2px solid var(--pt-focus);
  outline-offset: 2px;
}

/* Sample app screen */
.cg-tour__app {
  container-type: inline-size;
  display: grid;
  border: 1px solid var(--pt-border);
  border-radius: 16px;
  background: var(--pt-app);
  color: var(--pt-fg);
  font-size: 13px;
  line-height: 1.35;
  overflow: hidden;
}
.cg-tour__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--pt-border);
}
.cg-tour__brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  font-weight: 650;
}
.cg-tour__mark {
  flex: none;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: var(--pt-strong);
}
.cg-tour__search {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 160px;
  min-width: 0;
  min-height: 34px;
  padding: 0 8px 0 10px;
  border: 1px solid var(--pt-border);
  border-radius: 10px;
  background: var(--pt-panel);
  color: var(--pt-muted);
}
.cg-tour__grow {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cg-tour__kbd {
  flex: none;
  min-width: 18px;
  padding: 1px 5px;
  border: 1px solid var(--pt-border);
  border-radius: 6px;
  color: var(--pt-muted);
  font: 500 13px/1.3 var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  text-align: center;
}
.cg-tour__new {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 12px;
  border-radius: 10px;
  background: var(--pt-strong);
  color: var(--pt-on-strong);
  font-weight: 600;
  white-space: nowrap;
}
.cg-tour__avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border: 1px solid var(--pt-border);
  border-radius: 50%;
  background: var(--pt-panel);
  font-size: 13px;
  font-weight: 650;
  letter-spacing: 0.04em;
}
.cg-tour__body {
  display: grid;
  grid-template-columns: 168px minmax(0, 1fr);
}
.cg-tour__side {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 10px;
  border-right: 1px solid var(--pt-border);
}
.cg-tour__nav {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 0 10px;
  border-radius: 10px;
  color: var(--pt-muted);
}
.cg-tour__nav[data-current] {
  background: var(--pt-panel);
  color: var(--pt-fg);
  font-weight: 600;
  box-shadow: inset 2px 0 0 var(--pt-strong);
}
.cg-tour__main {
  display: grid;
  gap: 12px;
  min-width: 0;
  padding: 14px;
}
.cg-tour__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.cg-tour__h {
  margin-right: auto;
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: 17px;
  font-weight: 650;
}
.cg-tour__chips {
  display: inline-flex;
  gap: 4px;
  padding: 3px;
  border: 1px solid var(--pt-border);
  border-radius: 10px;
}
.cg-tour__chip {
  padding: 4px 9px;
  border-radius: 6px;
  color: var(--pt-muted);
  font-size: 13px;
  white-space: nowrap;
}
.cg-tour__chip[data-on] {
  background: var(--pt-panel);
  color: var(--pt-fg);
  font-weight: 600;
}
.cg-tour__export {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 0 10px;
  border: 1px solid var(--pt-border);
  border-radius: 10px;
  color: var(--pt-fg);
}
.cg-tour__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.cg-tour__stat,
.cg-tour__panel {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--pt-border);
  border-radius: 10px;
  background: var(--pt-panel);
}
.cg-tour__label {
  color: var(--pt-muted);
  font-size: 13px;
}
.cg-tour__value {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.cg-tour__delta {
  color: var(--pt-muted);
  font-size: 13px;
  overflow-wrap: anywhere;
}
.cg-tour__split {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 10px;
}
.cg-tour__bars {
  display: flex;
  align-items: flex-end;
  gap: 8%;
  height: 92px;
  margin-top: 8px;
  padding: 0 4px;
  border-bottom: 1px solid var(--pt-border);
}
.cg-tour__col {
  flex: 1;
  border-radius: 6px 6px 0 0;
  background: color-mix(in oklab, var(--pt-strong) 38%, var(--pt-panel));
}
.cg-tour__col[data-peak] {
  background: var(--pt-strong);
}
.cg-tour__days {
  display: flex;
  gap: 8%;
  padding: 4px 4px 0;
  color: var(--pt-muted);
  font-size: 13px;
}
.cg-tour__days > span {
  flex: 1;
  text-align: center;
}
.cg-tour__item {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 0;
  border-top: 1px solid var(--pt-border);
  overflow-wrap: anywhere;
}
.cg-tour__dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--pt-strong);
  transform: translateY(-1px);
}
.cg-tour__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: var(--pt-muted);
  font-size: 13px;
}
.cg-tour__help {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 0 10px;
  border: 1px solid var(--pt-border);
  border-radius: 10px;
  color: var(--pt-fg);
}

.cg-tour__sr {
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

@container (max-width: 640px) {
  .cg-tour__body {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-tour__side {
    flex-direction: row;
    flex-wrap: wrap;
    padding: 8px 10px;
    border-right: 0;
    border-bottom: 1px solid var(--pt-border);
  }
  .cg-tour__split {
    grid-template-columns: minmax(0, 1fr);
  }
}
@container (max-width: 440px) {
  .cg-tour__search {
    order: 5;
    flex-basis: 100%;
  }
  .cg-tour__new {
    margin-left: auto;
  }
  .cg-tour__kbd {
    display: none;
  }
  .cg-tour__stats {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-tour__spot,
  .cg-tour__pop,
  .cg-tour__fill,
  .cg-tour__start {
    transition: none;
  }
}

@media (forced-colors: active) {

  .cg-tour__spot {
    border-width: 3px;
  }
  .cg-tour__pop {
    border-color: CanvasText;
  }
  .cg-tour__start,
  .cg-tour__next {
    border: 1px solid ButtonText;
  }
  .cg-tour__back[aria-disabled='true'] {
    color: GrayText;
  }
  .cg-tour__fill,
  .cg-tour__dot,
  .cg-tour__col,
  .cg-tour__mark {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-tour__col[data-peak] {
    background: Highlight;
  }
}

/* Key: a solid edge that presses down. */
.cg-tour__start,
.cg-tour__start:hover {
  border-color: transparent;
  background: var(--pt-accent);
  color: var(--cg-on-accent, oklch(from var(--pt-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--pt-accent), #000 48%);
}
.cg-tour__start:hover {
  background: color-mix(in oklab, var(--pt-accent), #fff 10%);
}
.cg-tour__start:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--pt-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='product-tour'] {
  --m-a: var(--pt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='product-tour'][data-theme='light'] {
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
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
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
[data-mech='product-tour'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='product-tour'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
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