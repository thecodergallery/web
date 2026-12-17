var e=`.cg-tstack {\r
  --tstk-accent: var(--cg-accent, var(--tstk-accent-prop, #a78bfa));\r
  --tstk-focus: var(--cg-focus, var(--tstk-strong));\r
  --tstk-ease: cubic-bezier(0.2, 0.9, 0.25, 1);\r
  color: var(--tstk-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-tstack[data-theme='dark'] {\r
  --tstk-bg: var(--cg-bg, #0d0b12);\r
  --tstk-card: var(--cg-card, #191523);\r
  --tstk-fg: var(--cg-card-fg, var(--cg-fg, #f3f0fa));\r
  --tstk-muted: var(--cg-muted, #ada6bf);\r
  --tstk-border: var(--cg-border, #2e2840);\r
  --tstk-strong: color-mix(in oklab, var(--tstk-accent) 75%, #fff);\r
  --tstk-on: var(--cg-ink, #15101f);\r
  --tstk-success: #5ee39a;\r
  --tstk-error: #ff8a94;\r
  --tstk-warning: #f7c04a;\r
  --tstk-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.75), 0 2px 6px rgb(0 0 0 / 0.3);\r
}\r
.cg-tstack[data-theme='light'] {\r
  --tstk-bg: var(--cg-bg, #f6f4fa);\r
  --tstk-card: var(--cg-card, #ffffff);\r
  --tstk-fg: var(--cg-card-fg, var(--cg-fg, #1d1828));\r
  --tstk-muted: var(--cg-muted, #5d5770);\r
  --tstk-border: var(--cg-border, #e5e0ee);\r
  --tstk-strong: color-mix(in oklab, var(--tstk-accent) 60%, #000);\r
  --tstk-on: var(--cg-paper, #ffffff);\r
  --tstk-success: #16803c;\r
  --tstk-error: #c42a3c;\r
  --tstk-warning: #9a5800;\r
  --tstk-shadow: 0 18px 40px -20px rgb(50 30 80 / 0.35), 0 2px 6px rgb(50 30 80 / 0.08);\r
}\r
\r
/* Inline demo frame */\r
.cg-tstack[data-inline] {\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  align-content: start;\r
  justify-items: center;\r
  width: 100%;\r
  min-height: 480px;\r
  padding: 28px 16px;\r
  border: 1px solid var(--tstk-border);\r
  border-radius: 22px;\r
  background: var(--tstk-bg);\r
  isolation: isolate;\r
}\r
.cg-tstack[data-inline][data-y='top'] {\r
  align-content: end;\r
}\r
.cg-tstack[data-inline]::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    radial-gradient(60% 50% at 0% 0%, color-mix(in oklab, var(--tstk-accent) 18%, transparent), transparent 70%),\r
    radial-gradient(50% 45% at 100% 100%, color-mix(in oklab, var(--tstk-warning) 12%, transparent), transparent 70%);\r
  pointer-events: none;\r
}\r
.cg-tstack[data-decoration='none']::before {\r
  display: none;\r
}\r
.cg-tstack__demo {\r
  display: grid;\r
  justify-items: center;\r
  gap: 10px;\r
  max-width: 34ch;\r
  text-align: center;\r
}\r
.cg-tstack__trigger {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-height: 44px;\r
  padding: 0 18px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--tstk-strong);\r
  color: var(--tstk-on);\r
  font: 600 14px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  cursor: pointer;\r
  transition: transform 0.2s var(--tstk-ease);\r
}\r
.cg-tstack__trigger:hover {\r
  transform: translateY(-1px);\r
}\r
.cg-tstack__trigger:active {\r
  transform: translateY(1px);\r
}\r
.cg-tstack__trigger:focus-visible {\r
  outline: 2px solid var(--tstk-focus);\r
  outline-offset: 3px;\r
}\r
.cg-tstack__hint {\r
  margin: 0;\r
  color: var(--tstk-muted);\r
  font-size: 13px;\r
  line-height: 1.5;\r
}\r
\r
/* Region */\r
.cg-tstack__region {\r
  position: fixed;\r
  z-index: 1000;\r
  box-sizing: border-box;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
  width: min(380px, calc(100vw - 32px));\r
  pointer-events: none;\r
  outline: none;\r
}\r
.cg-tstack[data-inline] .cg-tstack__region {\r
  position: absolute;\r
  z-index: 2;\r
  width: min(380px, calc(100% - 32px));\r
}\r
.cg-tstack__region[data-y='bottom'] {\r
  bottom: 16px;\r
}\r
.cg-tstack__region[data-y='top'] {\r
  top: 16px;\r
}\r
.cg-tstack__region[data-x='left'] {\r
  left: 16px;\r
}\r
.cg-tstack__region[data-x='right'] {\r
  right: 16px;\r
}\r
.cg-tstack__region[data-x='center'] {\r
  left: 50%;\r
  translate: -50% 0;\r
}\r
\r
.cg-tstack__list {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 10px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
  pointer-events: auto;\r
}\r
.cg-tstack__list[data-mode='stack'] {\r
  display: block;\r
  height: var(--tstk-hc, 0px);\r
}\r
.cg-tstack__list[data-mode='fan'] {\r
  display: block;\r
  height: var(--tstk-he, 0px);\r
}\r
\r
/* Toast */\r
.cg-tstack__item {\r
  position: relative;\r
  touch-action: pan-y;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
.cg-tstack__item[data-mode='stack'],\r
.cg-tstack__item[data-mode='fan'] {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  transform: translateY(var(--tstk-c, 0px)) scale(var(--tstk-s, 1));\r
  translate: var(--tstk-sx, 0px) 0;\r
  clip-path: inset(-48px);\r
  transition:\r
    transform 0.45s var(--tstk-ease),\r
    translate 0.3s var(--tstk-ease),\r
    scale 0.3s ease,\r
    opacity 0.3s ease,\r
    clip-path 0s linear 0.45s;\r
}\r
.cg-tstack__item[data-mode='fan'] {\r
  transform: translateY(var(--tstk-e, 0px));\r
  transition-delay: 0s;\r
}\r
.cg-tstack__item[data-y='bottom'] {\r
  bottom: 0;\r
  transform-origin: 50% 0;\r
}\r
.cg-tstack__item[data-y='top'] {\r
  top: 0;\r
  transform-origin: 50% 100%;\r
}\r
.cg-tstack__item[data-clip='bottom'] {\r
  clip-path: inset(-48px -48px max(0px, calc(100% - var(--tstk-fh, 100%))) -48px);\r
}\r
.cg-tstack__item[data-clip='top'] {\r
  clip-path: inset(max(0px, calc(100% - var(--tstk-fh, 100%))) -48px -48px -48px);\r
}\r
.cg-tstack__item[data-clip] .cg-tstack__card > * {\r
  opacity: 0;\r
}\r
.cg-tstack__item[data-hidden] {\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
.cg-tstack__item[data-leaving] {\r
  opacity: 0;\r
  scale: 0.96;\r
  translate: calc(var(--tstk-sx, 0px) + var(--tstk-x, 0px)) 0;\r
  pointer-events: none;\r
}\r
.cg-tstack__item[data-dragging] {\r
  transition: transform 0.45s var(--tstk-ease), opacity 0.3s ease;\r
  user-select: none;\r
  -webkit-user-select: none;\r
  cursor: grabbing;\r
}\r
@starting-style {\r
  .cg-tstack__item[data-mode='stack'],\r
  .cg-tstack__item[data-mode='fan'] {\r
    opacity: 0;\r
  }\r
  .cg-tstack__item[data-mode='stack'][data-y='bottom'],\r
  .cg-tstack__item[data-mode='fan'][data-y='bottom'] {\r
    translate: 0 24px;\r
  }\r
  .cg-tstack__item[data-mode='stack'][data-y='top'],\r
  .cg-tstack__item[data-mode='fan'][data-y='top'] {\r
    translate: 0 -24px;\r
  }\r
}\r
\r
.cg-tstack__card {\r
  --tstk-kind: var(--tstk-strong);\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr) auto;\r
  align-items: start;\r
  column-gap: 12px;\r
  padding: 12px 4px 12px 14px;\r
  overflow: hidden;\r
  border: 1px solid var(--tstk-border);\r
  border-radius: 16px;\r
  background: var(--tstk-card);\r
  color: var(--tstk-fg);\r
  box-shadow: var(--tstk-shadow);\r
  opacity: var(--tstk-so, 1);\r
}\r
.cg-tstack__card[data-kind='success'] {\r
  --tstk-kind: var(--tstk-success);\r
}\r
.cg-tstack__card[data-kind='error'] {\r
  --tstk-kind: var(--tstk-error);\r
}\r
.cg-tstack__card[data-kind='warning'] {\r
  --tstk-kind: var(--tstk-warning);\r
}\r
.cg-tstack__card::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: radial-gradient(120px 80px at 0% 0%, color-mix(in oklab, var(--tstk-kind) 16%, transparent), transparent 75%);\r
  pointer-events: none;\r
}\r
.cg-tstack[data-decoration='none'] .cg-tstack__card::before {\r
  display: none;\r
}\r
.cg-tstack__card > * {\r
  transition: opacity 0.25s ease;\r
}\r
.cg-tstack__icon {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  width: 34px;\r
  height: 34px;\r
  margin-top: 5px;\r
  border-radius: 11px;\r
  background: color-mix(in oklab, var(--tstk-kind) 15%, var(--tstk-card));\r
  color: var(--tstk-kind);\r
}\r
.cg-tstack__body {\r
  position: relative;\r
  min-width: 0;\r
  padding: 6px 0 2px;\r
}\r
.cg-tstack__title {\r
  margin: 0;\r
  font: 600 14.5px/1.4 var(--cg-font-display, inherit);\r
  letter-spacing: -0.005em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-tstack__desc {\r
  margin: 3px 0 0;\r
  color: var(--tstk-muted);\r
  font-size: 13.5px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-tstack__action,\r
.cg-tstack__pause {\r
  display: inline-flex;\r
  align-items: center;\r
  min-height: 44px;\r
  margin: 2px 0 -6px;\r
  padding: 0;\r
  border: 0;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  cursor: pointer;\r
}\r
.cg-tstack__pill {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 7px 14px;\r
  border-radius: 999px;\r
  background: var(--tstk-strong);\r
  color: var(--tstk-on);\r
  font: 600 13px/1.2 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  transition: transform 0.2s var(--tstk-ease);\r
}\r
.cg-tstack__action:hover .cg-tstack__pill,\r
.cg-tstack__pause:hover .cg-tstack__pill {\r
  transform: translateY(-1px);\r
}\r
.cg-tstack__action:focus-visible,\r
.cg-tstack__pause:focus-visible {\r
  outline: none;\r
}\r
.cg-tstack__action:focus-visible .cg-tstack__pill,\r
.cg-tstack__pause:focus-visible .cg-tstack__pill {\r
  outline: 2px solid var(--tstk-focus);\r
  outline-offset: 2px;\r
}\r
.cg-tstack__close {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 12px;\r
  background: transparent;\r
  color: var(--tstk-muted);\r
  cursor: pointer;\r
}\r
.cg-tstack__close:hover {\r
  color: var(--tstk-fg);\r
  background: color-mix(in oklab, var(--tstk-fg) 7%, transparent);\r
}\r
.cg-tstack__close:focus-visible {\r
  outline: 2px solid var(--tstk-focus);\r
  outline-offset: -4px;\r
}\r
.cg-tstack__bar {\r
  position: absolute;\r
  left: 14px;\r
  right: 14px;\r
  bottom: 0;\r
  height: 2px;\r
  border-radius: 2px;\r
  background: var(--tstk-kind);\r
  opacity: 0.75;\r
  transform-origin: left;\r
  pointer-events: none;\r
}\r
\r
/* Controls under (or above) the stack */\r
.cg-tstack__controls {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: flex-end;\r
  gap: 2px 12px;\r
  pointer-events: auto;\r
}\r
.cg-tstack__controls[data-x='left'] {\r
  justify-content: flex-start;\r
}\r
.cg-tstack__controls[data-x='center'] {\r
  justify-content: center;\r
}\r
.cg-tstack__region[data-y='top'] .cg-tstack__controls {\r
  order: -1;\r
}\r
.cg-tstack__pause {\r
  margin: 0;\r
}\r
.cg-tstack__pause .cg-tstack__pill {\r
  padding: 6px 12px;\r
  border: 1px solid var(--tstk-border);\r
  background: var(--tstk-card);\r
  color: var(--tstk-fg);\r
  font-size: 12.5px;\r
}\r
.cg-tstack__pause[aria-pressed='true'] .cg-tstack__pill {\r
  border-color: var(--tstk-strong);\r
  background: var(--tstk-strong);\r
  color: var(--tstk-on);\r
}\r
.cg-tstack__note {\r
  padding: 4px 8px;\r
  border-radius: 8px;\r
  background: var(--tstk-card);\r
  color: var(--tstk-muted);\r
  font-size: 12.5px;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.cg-tstack__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  margin: -1px;\r
  padding: 0;\r
  overflow: hidden;\r
  clip-path: inset(50%);\r
  white-space: nowrap;\r
  border: 0;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-tstack__item[data-mode],\r
  .cg-tstack__card > *,\r
  .cg-tstack__pill,\r
  .cg-tstack__trigger {\r
    transition: none;\r
  }\r
  .cg-tstack__bar {\r
    display: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-tstack[data-inline]::before,\r
  .cg-tstack__card::before {\r
    display: none;\r
  }\r
  .cg-tstack__card {\r
    border-color: CanvasText;\r
  }\r
  .cg-tstack__icon {\r
    border: 1px solid CanvasText;\r
  }\r
  .cg-tstack__pill,\r
  .cg-tstack__trigger,\r
  .cg-tstack__note {\r
    border: 1px solid ButtonText;\r
  }\r
  .cg-tstack__pause[aria-pressed='true'] .cg-tstack__pill {\r
    forced-color-adjust: none;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-tstack__bar {\r
    background: CanvasText;\r
  }\r
}\r
`;export{e as default};