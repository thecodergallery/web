var e=`.cg-tstack {
  --tstk-accent: var(--cg-accent, var(--tstk-accent-prop, #ff5a1f));
  --tstk-focus: var(--cg-focus, var(--tstk-strong));
  --tstk-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  color: var(--tstk-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-tstack[data-theme='dark'] {
  --tstk-bg: var(--cg-bg, #0b0b0c);
  --tstk-card: var(--cg-card, #232328);
  --tstk-fg: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --tstk-muted: var(--cg-muted, #a3a3ab);
  --tstk-border: var(--cg-border, #2f2f35);
  --tstk-strong: color-mix(in oklab, var(--tstk-accent) 75%, #fff);
  --tstk-on: var(--cg-ink, #101011);
  --tstk-success: #5ee39a;
  --tstk-error: #ff8a94;
  --tstk-warning: #f7c04a;
  --tstk-shadow: 0 0 transparent;
}
.cg-tstack[data-theme='light'] {
  --tstk-bg: var(--cg-bg, #f0f0ef);
  --tstk-card: var(--cg-card, #ffffff);
  --tstk-fg: var(--cg-card-fg, var(--cg-fg, #101011));
  --tstk-muted: var(--cg-muted, #57575c);
  --tstk-border: var(--cg-border, #d2d2d1);
  --tstk-strong: color-mix(in oklab, var(--tstk-accent) 60%, #000);
  --tstk-on: var(--cg-paper, #f4f4f5);
  --tstk-success: #16803c;
  --tstk-error: #c42a3c;
  --tstk-warning: #9a5800;
  --tstk-shadow: 0 0 transparent;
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
  border-radius: 10px;
  background: var(--tstk-strong);
  color: var(--tstk-on);
  font: 600 14px/1 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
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
}
.cg-tstack__region:focus-visible {
  outline: 2px solid var(--tstk-focus);
  outline-offset: 2px;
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
  border-radius: var(--tstk-radius);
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
  border-radius: 10px;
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
  font: 600 14.5px/1.4 var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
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
  border-radius: 10px;
  background: var(--tstk-strong);
  color: var(--tstk-on);
  font: 600 13px/1.2 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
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
  border-radius: 10px;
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
  font-size: 13px;
}
.cg-tstack__pause[aria-pressed='true'] .cg-tstack__pill {
  border-color: var(--tstk-strong);
  background: var(--tstk-strong);
  color: var(--tstk-on);
}
.cg-tstack__note {
  padding: 4px 8px;
  border-radius: 10px;
  background: var(--tstk-card);
  color: var(--tstk-muted);
  font-size: 13px;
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

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='toast-stack'] {
  --m-a: var(--tstk-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='toast-stack'][data-theme='light'] {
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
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
[data-mech='toast-stack'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='toast-stack'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='toast-stack'] [data-m~='slab']:hover {
  box-shadow: 0 7px 0 var(--m-edge);
  translate: none;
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