var e=`.cg-tstack {
  --tstk-accent: var(--cg-accent, var(--tstk-accent-prop, #a78bfa));
  --tstk-focus: var(--cg-focus, var(--tstk-strong));
  --tstk-ease: cubic-bezier(0.2, 0.9, 0.25, 1);
  color: var(--tstk-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-tstack[data-theme='dark'] {
  --tstk-bg: var(--cg-bg, #0d0b12);
  --tstk-card: var(--cg-card, #191523);
  --tstk-fg: var(--cg-card-fg, var(--cg-fg, #f3f0fa));
  --tstk-muted: var(--cg-muted, #ada6bf);
  --tstk-border: var(--cg-border, #2e2840);
  --tstk-strong: color-mix(in oklab, var(--tstk-accent) 75%, #fff);
  --tstk-on: var(--cg-ink, #15101f);
  --tstk-success: #5ee39a;
  --tstk-error: #ff8a94;
  --tstk-warning: #f7c04a;
  --tstk-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.75), 0 2px 6px rgb(0 0 0 / 0.3);
}
.cg-tstack[data-theme='light'] {
  --tstk-bg: var(--cg-bg, #f6f4fa);
  --tstk-card: var(--cg-card, #ffffff);
  --tstk-fg: var(--cg-card-fg, var(--cg-fg, #1d1828));
  --tstk-muted: var(--cg-muted, #5d5770);
  --tstk-border: var(--cg-border, #e5e0ee);
  --tstk-strong: color-mix(in oklab, var(--tstk-accent) 60%, #000);
  --tstk-on: var(--cg-paper, #ffffff);
  --tstk-success: #16803c;
  --tstk-error: #c42a3c;
  --tstk-warning: #9a5800;
  --tstk-shadow: 0 18px 40px -20px rgb(50 30 80 / 0.35), 0 2px 6px rgb(50 30 80 / 0.08);
}

/* Inline demo frame */
.cg-tstack[data-inline] {
  position: relative;
  box-sizing: border-box;
  display: grid;
  align-content: start;
  justify-items: center;
  width: 100%;
  min-height: 480px;
  padding: 28px 16px;
  border: 1px solid var(--tstk-border);
  border-radius: 22px;
  background: var(--tstk-bg);
  isolation: isolate;
}
.cg-tstack[data-inline][data-y='top'] {
  align-content: end;
}
.cg-tstack[data-inline]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(60% 50% at 0% 0%, color-mix(in oklab, var(--tstk-accent) 18%, transparent), transparent 70%),
    radial-gradient(50% 45% at 100% 100%, color-mix(in oklab, var(--tstk-warning) 12%, transparent), transparent 70%);
  pointer-events: none;
}
.cg-tstack[data-decoration='none']::before {
  display: none;
}
.cg-tstack__demo {
  display: grid;
  justify-items: center;
  gap: 10px;
  max-width: 34ch;
  text-align: center;
}
.cg-tstack__trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 18px;
  border: 0;
  border-radius: 999px;
  background: var(--tstk-strong);
  color: var(--tstk-on);
  font: 600 14px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  transition: transform 0.2s var(--tstk-ease);
}
.cg-tstack__trigger:hover {
  transform: translateY(-1px);
}
.cg-tstack__trigger:active {
  transform: translateY(1px);
}
.cg-tstack__trigger:focus-visible {
  outline: 2px solid var(--tstk-focus);
  outline-offset: 3px;
}
.cg-tstack__hint {
  margin: 0;
  color: var(--tstk-muted);
  font-size: 13px;
  line-height: 1.5;
}

/* Region */
.cg-tstack__region {
  position: fixed;
  z-index: 1000;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: min(380px, calc(100vw - 32px));
  pointer-events: none;
  outline: none;
}
.cg-tstack[data-inline] .cg-tstack__region {
  position: absolute;
  z-index: 2;
  width: min(380px, calc(100% - 32px));
}
.cg-tstack__region[data-y='bottom'] {
  bottom: 16px;
}
.cg-tstack__region[data-y='top'] {
  top: 16px;
}
.cg-tstack__region[data-x='left'] {
  left: 16px;
}
.cg-tstack__region[data-x='right'] {
  right: 16px;
}
.cg-tstack__region[data-x='center'] {
  left: 50%;
  translate: -50% 0;
}

.cg-tstack__list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;
  pointer-events: auto;
}
.cg-tstack__list[data-mode='stack'] {
  display: block;
  height: var(--tstk-hc, 0px);
}
.cg-tstack__list[data-mode='fan'] {
  display: block;
  height: var(--tstk-he, 0px);
}

/* Toast */
.cg-tstack__item {
  position: relative;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}
.cg-tstack__item[data-mode='stack'],
.cg-tstack__item[data-mode='fan'] {
  position: absolute;
  left: 0;
  right: 0;
  transform: translateY(var(--tstk-c, 0px)) scale(var(--tstk-s, 1));
  translate: var(--tstk-sx, 0px) 0;
  clip-path: inset(-48px);
  transition:
    transform 0.45s var(--tstk-ease),
    translate 0.3s var(--tstk-ease),
    scale 0.3s ease,
    opacity 0.3s ease,
    clip-path 0s linear 0.45s;
}
.cg-tstack__item[data-mode='fan'] {
  transform: translateY(var(--tstk-e, 0px));
  transition-delay: 0s;
}
.cg-tstack__item[data-y='bottom'] {
  bottom: 0;
  transform-origin: 50% 0;
}
.cg-tstack__item[data-y='top'] {
  top: 0;
  transform-origin: 50% 100%;
}
.cg-tstack__item[data-clip='bottom'] {
  clip-path: inset(-48px -48px max(0px, calc(100% - var(--tstk-fh, 100%))) -48px);
}
.cg-tstack__item[data-clip='top'] {
  clip-path: inset(max(0px, calc(100% - var(--tstk-fh, 100%))) -48px -48px -48px);
}
.cg-tstack__item[data-clip] .cg-tstack__card > * {
  opacity: 0;
}
.cg-tstack__item[data-hidden] {
  opacity: 0;
  pointer-events: none;
}
.cg-tstack__item[data-leaving] {
  opacity: 0;
  scale: 0.96;
  translate: calc(var(--tstk-sx, 0px) + var(--tstk-x, 0px)) 0;
  pointer-events: none;
}
.cg-tstack__item[data-dragging] {
  transition: transform 0.45s var(--tstk-ease), opacity 0.3s ease;
  user-select: none;
  -webkit-user-select: none;
  cursor: grabbing;
}
@starting-style {
  .cg-tstack__item[data-mode='stack'],
  .cg-tstack__item[data-mode='fan'] {
    opacity: 0;
  }
  .cg-tstack__item[data-mode='stack'][data-y='bottom'],
  .cg-tstack__item[data-mode='fan'][data-y='bottom'] {
    translate: 0 24px;
  }
  .cg-tstack__item[data-mode='stack'][data-y='top'],
  .cg-tstack__item[data-mode='fan'][data-y='top'] {
    translate: 0 -24px;
  }
}

.cg-tstack__card {
  --tstk-kind: var(--tstk-strong);
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  column-gap: 12px;
  padding: 12px 4px 12px 14px;
  overflow: hidden;
  border: 1px solid var(--tstk-border);
  border-radius: 16px;
  background: var(--tstk-card);
  color: var(--tstk-fg);
  box-shadow: var(--tstk-shadow);
  opacity: var(--tstk-so, 1);
}
.cg-tstack__card[data-kind='success'] {
  --tstk-kind: var(--tstk-success);
}
.cg-tstack__card[data-kind='error'] {
  --tstk-kind: var(--tstk-error);
}
.cg-tstack__card[data-kind='warning'] {
  --tstk-kind: var(--tstk-warning);
}
.cg-tstack__card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120px 80px at 0% 0%, color-mix(in oklab, var(--tstk-kind) 16%, transparent), transparent 75%);
  pointer-events: none;
}
.cg-tstack[data-decoration='none'] .cg-tstack__card::before {
  display: none;
}
.cg-tstack__card > * {
  transition: opacity 0.25s ease;
}
.cg-tstack__icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin-top: 5px;
  border-radius: 11px;
  background: color-mix(in oklab, var(--tstk-kind) 15%, var(--tstk-card));
  color: var(--tstk-kind);
}
.cg-tstack__body {
  position: relative;
  min-width: 0;
  padding: 6px 0 2px;
}
.cg-tstack__title {
  margin: 0;
  font: 600 14.5px/1.4 var(--cg-font-display, inherit);
  letter-spacing: -0.005em;
  overflow-wrap: anywhere;
}
.cg-tstack__desc {
  margin: 3px 0 0;
  color: var(--tstk-muted);
  font-size: 13.5px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-tstack__action,
.cg-tstack__pause {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin: 2px 0 -6px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.cg-tstack__pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  background: var(--tstk-strong);
  color: var(--tstk-on);
  font: 600 13px/1.2 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  transition: transform 0.2s var(--tstk-ease);
}
.cg-tstack__action:hover .cg-tstack__pill,
.cg-tstack__pause:hover .cg-tstack__pill {
  transform: translateY(-1px);
}
.cg-tstack__action:focus-visible,
.cg-tstack__pause:focus-visible {
  outline: none;
}
.cg-tstack__action:focus-visible .cg-tstack__pill,
.cg-tstack__pause:focus-visible .cg-tstack__pill {
  outline: 2px solid var(--tstk-focus);
  outline-offset: 2px;
}
.cg-tstack__close {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--tstk-muted);
  cursor: pointer;
}
.cg-tstack__close:hover {
  color: var(--tstk-fg);
  background: color-mix(in oklab, var(--tstk-fg) 7%, transparent);
}
.cg-tstack__close:focus-visible {
  outline: 2px solid var(--tstk-focus);
  outline-offset: -4px;
}
.cg-tstack__bar {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--tstk-kind);
  opacity: 0.75;
  transform-origin: left;
  pointer-events: none;
}

/* Controls under (or above) the stack */
.cg-tstack__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 2px 12px;
  pointer-events: auto;
}
.cg-tstack__controls[data-x='left'] {
  justify-content: flex-start;
}
.cg-tstack__controls[data-x='center'] {
  justify-content: center;
}
.cg-tstack__region[data-y='top'] .cg-tstack__controls {
  order: -1;
}
.cg-tstack__pause {
  margin: 0;
}
.cg-tstack__pause .cg-tstack__pill {
  padding: 6px 12px;
  border: 1px solid var(--tstk-border);
  background: var(--tstk-card);
  color: var(--tstk-fg);
  font-size: 12.5px;
}
.cg-tstack__pause[aria-pressed='true'] .cg-tstack__pill {
  border-color: var(--tstk-strong);
  background: var(--tstk-strong);
  color: var(--tstk-on);
}
.cg-tstack__note {
  padding: 4px 8px;
  border-radius: 8px;
  background: var(--tstk-card);
  color: var(--tstk-muted);
  font-size: 12.5px;
  font-variant-numeric: tabular-nums;
}

.cg-tstack__sr {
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
  .cg-tstack__item[data-mode],
  .cg-tstack__card > *,
  .cg-tstack__pill,
  .cg-tstack__trigger {
    transition: none;
  }
  .cg-tstack__bar {
    display: none;
  }
}

@media (forced-colors: active) {
  .cg-tstack[data-inline]::before,
  .cg-tstack__card::before {
    display: none;
  }
  .cg-tstack__card {
    border-color: CanvasText;
  }
  .cg-tstack__icon {
    border: 1px solid CanvasText;
  }
  .cg-tstack__pill,
  .cg-tstack__trigger,
  .cg-tstack__note {
    border: 1px solid ButtonText;
  }
  .cg-tstack__pause[aria-pressed='true'] .cg-tstack__pill {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
  .cg-tstack__bar {
    background: CanvasText;
  }
}
`;export{e as default};