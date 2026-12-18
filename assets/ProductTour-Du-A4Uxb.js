var e=`.cg-tour {
  --pt-accent: var(--cg-accent, var(--pt-accent-prop, #e8a598));
  --pt-focus: var(--cg-focus, var(--pt-strong));
  --pt-ink: var(--cg-ink, #131316);
  position: relative;
  box-sizing: border-box;
  display: grid;
  gap: 16px;
  width: 100%;
  min-width: 0;
  padding: clamp(12px, 3vw, 24px);
  border: 1px solid var(--pt-border);
  border-radius: 22px;
  background: var(--pt-bg);
  color: var(--pt-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
  overflow: hidden;
  isolation: isolate;
}
.cg-tour[data-theme='dark'] {
  --pt-bg: var(--cg-card, #141114);
  --pt-fg: var(--cg-card-fg, var(--cg-fg, #f5f0ee));
  --pt-muted: var(--cg-muted, #a59d9b);
  --pt-border: var(--cg-border, #2c272a);
  --pt-app: color-mix(in oklab, var(--pt-fg) 3%, var(--pt-bg));
  --pt-panel: color-mix(in oklab, var(--pt-fg) 6%, var(--pt-bg));
  --pt-pop: color-mix(in oklab, var(--pt-fg) 5%, var(--pt-bg));
  --pt-strong: var(--pt-accent);
  --pt-on-strong: var(--pt-ink);
  --pt-dim: rgb(5 4 6 / 0.66);
  --pt-shadow: 0 24px 60px -18px rgb(0 0 0 / 0.8);
}
.cg-tour[data-theme='light'] {
  --pt-bg: var(--cg-card, #ffffff);
  --pt-fg: var(--cg-card-fg, var(--cg-fg, #1b1719));
  --pt-muted: var(--cg-muted, #625a58);
  --pt-border: var(--cg-border, #e6dfdb);
  --pt-app: color-mix(in oklab, var(--pt-fg) 3%, var(--pt-bg));
  --pt-panel: var(--pt-bg);
  --pt-pop: var(--pt-bg);
  --pt-strong: color-mix(in oklab, var(--pt-accent) 48%, #1f0d12);
  --pt-on-strong: #ffffff;
  --pt-dim: rgb(27 20 24 / 0.5);
  --pt-shadow: 0 24px 60px -22px rgb(40 20 25 / 0.45);
}
.cg-tour::before {
  content: '';
  position: absolute;
  inset: 0 0 auto auto;
  z-index: -1;
  width: 70%;
  height: 220px;
  background: radial-gradient(60% 90% at 85% 0%, color-mix(in oklab, var(--pt-accent) 20%, transparent), transparent 70%);
  pointer-events: none;
}
.cg-tour[data-decoration='none']::before {
  display: none;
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
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-tour__note {
  padding: 3px 8px;
  border: 1px solid var(--pt-border);
  border-radius: 999px;
  color: var(--pt-muted);
  font-size: 11px;
  letter-spacing: 0.06em;
}
.cg-tour__title {
  margin: 0;
  font-family: var(--cg-font-display, inherit);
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
  border-radius: 999px;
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
  border-radius: 12px;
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
  border-radius: 12px;
  box-shadow: 0 0 0 9999px var(--pt-dim);
  transform-origin: 0 0;
  opacity: 0;
  transition: opacity 0.3s ease, transform 0.55s cubic-bezier(0.22, 0.9, 0.24, 1);
}
.cg-tour[data-decoration='default'] .cg-tour__spot {
  box-shadow: 0 0 0 9999px var(--pt-dim), 0 0 0 6px color-mix(in oklab, var(--pt-accent) 22%, transparent), 0 0 34px 4px color-mix(in oklab, var(--pt-accent) 30%, transparent);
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
  box-shadow: var(--pt-shadow);
  overflow-y: auto;
  contain: inline-size;
  transition: opacity 0.25s ease, transform 0.5s cubic-bezier(0.22, 0.9, 0.24, 1);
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
  font: 600 12px/1.2 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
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
  transition: transform 0.45s cubic-bezier(0.22, 0.9, 0.24, 1);
}
.cg-tour__ptitle {
  margin: 2px 0 0;
  font-family: var(--cg-font-display, inherit);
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
  border-radius: 12px;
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
  background: linear-gradient(135deg, var(--pt-strong), color-mix(in oklab, var(--pt-strong) 40%, var(--pt-app)));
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
  border-radius: 5px;
  color: var(--pt-muted);
  font: 500 11px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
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
  font-size: 11px;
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
  border-radius: 8px;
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
  font-family: var(--cg-font-display, inherit);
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
  border-radius: 7px;
  color: var(--pt-muted);
  font-size: 12px;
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
  border-radius: 9px;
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
  border-radius: 12px;
  background: var(--pt-panel);
}
.cg-tour__label {
  color: var(--pt-muted);
  font-size: 12px;
}
.cg-tour__value {
  font-family: var(--cg-font-display, inherit);
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.cg-tour__delta {
  color: var(--pt-muted);
  font-size: 12px;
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
  border-radius: 5px 5px 0 0;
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
  font-size: 11px;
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
  font-size: 12px;
}
.cg-tour__help {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 0 10px;
  border: 1px solid var(--pt-border);
  border-radius: 999px;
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
  .cg-tour::before {
    display: none;
  }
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
`;export{e as default};