var e=`.cg-tour {\r
  --pt-accent: var(--cg-accent, var(--pt-accent-prop, #e8a598));\r
  --pt-focus: var(--cg-focus, var(--pt-strong));\r
  --pt-ink: var(--cg-ink, #131316);\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  gap: 16px;\r
  width: 100%;\r
  min-width: 0;\r
  padding: clamp(12px, 3vw, 24px);\r
  border: 1px solid var(--pt-border);\r
  border-radius: 22px;\r
  background: var(--pt-bg);\r
  color: var(--pt-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
  overflow: hidden;\r
  isolation: isolate;\r
}\r
.cg-tour[data-theme='dark'] {\r
  --pt-bg: var(--cg-card, #141114);\r
  --pt-fg: var(--cg-card-fg, var(--cg-fg, #f5f0ee));\r
  --pt-muted: var(--cg-muted, #a59d9b);\r
  --pt-border: var(--cg-border, #2c272a);\r
  --pt-app: color-mix(in oklab, var(--pt-fg) 3%, var(--pt-bg));\r
  --pt-panel: color-mix(in oklab, var(--pt-fg) 6%, var(--pt-bg));\r
  --pt-pop: color-mix(in oklab, var(--pt-fg) 5%, var(--pt-bg));\r
  --pt-strong: var(--pt-accent);\r
  --pt-on-strong: var(--pt-ink);\r
  --pt-dim: rgb(5 4 6 / 0.66);\r
  --pt-shadow: 0 24px 60px -18px rgb(0 0 0 / 0.8);\r
}\r
.cg-tour[data-theme='light'] {\r
  --pt-bg: var(--cg-card, #ffffff);\r
  --pt-fg: var(--cg-card-fg, var(--cg-fg, #1b1719));\r
  --pt-muted: var(--cg-muted, #625a58);\r
  --pt-border: var(--cg-border, #e6dfdb);\r
  --pt-app: color-mix(in oklab, var(--pt-fg) 3%, var(--pt-bg));\r
  --pt-panel: var(--pt-bg);\r
  --pt-pop: var(--pt-bg);\r
  --pt-strong: color-mix(in oklab, var(--pt-accent) 48%, #1f0d12);\r
  --pt-on-strong: #ffffff;\r
  --pt-dim: rgb(27 20 24 / 0.5);\r
  --pt-shadow: 0 24px 60px -22px rgb(40 20 25 / 0.45);\r
}\r
.cg-tour::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0 0 auto auto;\r
  z-index: -1;\r
  width: 70%;\r
  height: 220px;\r
  background: radial-gradient(60% 90% at 85% 0%, color-mix(in oklab, var(--pt-accent) 20%, transparent), transparent 70%);\r
  pointer-events: none;\r
}\r
.cg-tour[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
/* Intro bar */\r
.cg-tour__bar {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 14px 24px;\r
}\r
.cg-tour__intro {\r
  flex: 1 1 260px;\r
  min-width: 0;\r
}\r
.cg-tour__eyebrow {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 10px;\r
  margin: 0 0 8px;\r
  color: var(--pt-strong);\r
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-tour__note {\r
  padding: 3px 8px;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 999px;\r
  color: var(--pt-muted);\r
  font-size: 11px;\r
  letter-spacing: 0.06em;\r
}\r
.cg-tour__title {\r
  margin: 0;\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: clamp(22px, 3.2vw, 30px);\r
  font-weight: 650;\r
  line-height: 1.15;\r
  letter-spacing: -0.02em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-tour__text {\r
  margin: 8px 0 0;\r
  color: var(--pt-muted);\r
  font-size: 15px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-tour__start {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  min-height: 44px;\r
  max-width: 100%;\r
  padding: 0 18px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--pt-strong);\r
  color: var(--pt-on-strong);\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  transition: transform 0.2s ease;\r
  overflow-wrap: anywhere;\r
}\r
.cg-tour__start:hover {\r
  transform: translateY(-1px);\r
}\r
.cg-tour__start:active {\r
  transform: translateY(0);\r
}\r
.cg-tour__empty {\r
  margin: 0;\r
  padding: 10px 14px;\r
  border: 1px dashed var(--pt-border);\r
  border-radius: 12px;\r
  color: var(--pt-muted);\r
  font-size: 14px;\r
}\r
\r
/* Stage holds the screen, the spotlight and the popover; everything is measured relative to it */\r
.cg-tour__stage {\r
  position: relative;\r
  min-width: 0;\r
  border-radius: 16px;\r
}\r
.cg-tour__clip {\r
  position: absolute;\r
  inset: 0;\r
  overflow: hidden;\r
  border-radius: inherit;\r
  pointer-events: none;\r
}\r
.cg-tour__spot {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  width: 0;\r
  height: 0;\r
  box-sizing: border-box;\r
  border: 2px solid var(--pt-strong);\r
  border-radius: 12px;\r
  box-shadow: 0 0 0 9999px var(--pt-dim);\r
  transform-origin: 0 0;\r
  opacity: 0;\r
  transition: opacity 0.3s ease, transform 0.55s cubic-bezier(0.22, 0.9, 0.24, 1);\r
}\r
.cg-tour[data-decoration='default'] .cg-tour__spot {\r
  box-shadow: 0 0 0 9999px var(--pt-dim), 0 0 0 6px color-mix(in oklab, var(--pt-accent) 22%, transparent), 0 0 34px 4px color-mix(in oklab, var(--pt-accent) 30%, transparent);\r
}\r
.cg-tour[data-active] .cg-tour__spot {\r
  opacity: 1;\r
}\r
.cg-tour__probe {\r
  position: absolute;\r
  left: 0;\r
  width: 100%;\r
  top: 0;\r
  height: 0;\r
  visibility: hidden;\r
  pointer-events: none;\r
  scroll-margin: 16px;\r
}\r
\r
/* Popover */\r
.cg-tour__pop {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  box-sizing: border-box;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
  width: min(320px, calc(100% - 24px));\r
  padding: 16px;\r
  border: 1px solid var(--pt-border);\r
  border-top: 3px solid var(--pt-strong);\r
  border-radius: 16px;\r
  background: var(--pt-pop);\r
  color: var(--pt-fg);\r
  box-shadow: var(--pt-shadow);\r
  overflow-y: auto;\r
  contain: inline-size;\r
  transition: opacity 0.25s ease, transform 0.5s cubic-bezier(0.22, 0.9, 0.24, 1);\r
}\r
.cg-tour__pop[hidden] {\r
  display: none;\r
}\r
@starting-style {\r
  .cg-tour__pop {\r
    opacity: 0;\r
  }\r
}\r
.cg-tour__pop:focus {\r
  outline: none;\r
}\r
.cg-tour__pop:focus-visible {\r
  outline: 2px solid var(--pt-focus);\r
  outline-offset: 3px;\r
}\r
.cg-tour__meta {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
}\r
.cg-tour__count {\r
  flex: none;\r
  color: var(--pt-strong);\r
  font: 600 12px/1.2 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.06em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-tour__track {\r
  position: relative;\r
  flex: 1;\r
  height: 3px;\r
  border-radius: 3px;\r
  background: var(--pt-border);\r
  overflow: hidden;\r
}\r
.cg-tour__fill {\r
  position: absolute;\r
  inset: 0;\r
  border-radius: inherit;\r
  background: var(--pt-strong);\r
  transform-origin: left;\r
  transition: transform 0.45s cubic-bezier(0.22, 0.9, 0.24, 1);\r
}\r
.cg-tour__ptitle {\r
  margin: 2px 0 0;\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 18px;\r
  font-weight: 650;\r
  line-height: 1.25;\r
  letter-spacing: -0.01em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-tour__pbody {\r
  margin: 0;\r
  color: var(--pt-muted);\r
  font-size: 14px;\r
  line-height: 1.55;\r
  overflow-wrap: anywhere;\r
}\r
.cg-tour__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px;\r
  margin-top: 6px;\r
}\r
.cg-tour__skip,\r
.cg-tour__back,\r
.cg-tour__next {\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 14px;\r
  border-radius: 12px;\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  cursor: pointer;\r
}\r
.cg-tour__skip {\r
  margin-right: auto;\r
  padding: 0 10px;\r
  border: 0;\r
  background: transparent;\r
  color: var(--pt-muted);\r
}\r
.cg-tour__skip:hover {\r
  color: var(--pt-fg);\r
}\r
.cg-tour__back {\r
  border: 1px solid var(--pt-border);\r
  background: transparent;\r
  color: var(--pt-fg);\r
}\r
.cg-tour__back[aria-disabled='true'] {\r
  color: var(--pt-muted);\r
  cursor: not-allowed;\r
  border-style: dashed;\r
}\r
.cg-tour__next {\r
  border: 0;\r
  background: var(--pt-strong);\r
  color: var(--pt-on-strong);\r
  padding: 0 18px;\r
}\r
.cg-tour__start:focus-visible,\r
.cg-tour__skip:focus-visible,\r
.cg-tour__back:focus-visible,\r
.cg-tour__next:focus-visible {\r
  outline: 2px solid var(--pt-focus);\r
  outline-offset: 2px;\r
}\r
\r
/* Sample app screen */\r
.cg-tour__app {\r
  container-type: inline-size;\r
  display: grid;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 16px;\r
  background: var(--pt-app);\r
  color: var(--pt-fg);\r
  font-size: 13px;\r
  line-height: 1.35;\r
  overflow: hidden;\r
}\r
.cg-tour__top {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 12px 14px;\r
  border-bottom: 1px solid var(--pt-border);\r
}\r
.cg-tour__brand {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-width: 0;\r
  font-weight: 650;\r
}\r
.cg-tour__mark {\r
  flex: none;\r
  width: 20px;\r
  height: 20px;\r
  border-radius: 6px;\r
  background: linear-gradient(135deg, var(--pt-strong), color-mix(in oklab, var(--pt-strong) 40%, var(--pt-app)));\r
}\r
.cg-tour__search {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  flex: 1 1 160px;\r
  min-width: 0;\r
  min-height: 34px;\r
  padding: 0 8px 0 10px;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 10px;\r
  background: var(--pt-panel);\r
  color: var(--pt-muted);\r
}\r
.cg-tour__grow {\r
  flex: 1;\r
  min-width: 0;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.cg-tour__kbd {\r
  flex: none;\r
  min-width: 18px;\r
  padding: 1px 5px;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 5px;\r
  color: var(--pt-muted);\r
  font: 500 11px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  text-align: center;\r
}\r
.cg-tour__new {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-height: 34px;\r
  padding: 0 12px;\r
  border-radius: 10px;\r
  background: var(--pt-strong);\r
  color: var(--pt-on-strong);\r
  font-weight: 600;\r
  white-space: nowrap;\r
}\r
.cg-tour__avatar {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 34px;\r
  height: 34px;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 50%;\r
  background: var(--pt-panel);\r
  font-size: 11px;\r
  font-weight: 650;\r
  letter-spacing: 0.04em;\r
}\r
.cg-tour__body {\r
  display: grid;\r
  grid-template-columns: 168px minmax(0, 1fr);\r
}\r
.cg-tour__side {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
  padding: 12px 10px;\r
  border-right: 1px solid var(--pt-border);\r
}\r
.cg-tour__nav {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-height: 32px;\r
  padding: 0 10px;\r
  border-radius: 8px;\r
  color: var(--pt-muted);\r
}\r
.cg-tour__nav[data-current] {\r
  background: var(--pt-panel);\r
  color: var(--pt-fg);\r
  font-weight: 600;\r
  box-shadow: inset 2px 0 0 var(--pt-strong);\r
}\r
.cg-tour__main {\r
  display: grid;\r
  gap: 12px;\r
  min-width: 0;\r
  padding: 14px;\r
}\r
.cg-tour__head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 12px;\r
}\r
.cg-tour__h {\r
  margin-right: auto;\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 17px;\r
  font-weight: 650;\r
}\r
.cg-tour__chips {\r
  display: inline-flex;\r
  gap: 4px;\r
  padding: 3px;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 10px;\r
}\r
.cg-tour__chip {\r
  padding: 4px 9px;\r
  border-radius: 7px;\r
  color: var(--pt-muted);\r
  font-size: 12px;\r
  white-space: nowrap;\r
}\r
.cg-tour__chip[data-on] {\r
  background: var(--pt-panel);\r
  color: var(--pt-fg);\r
  font-weight: 600;\r
}\r
.cg-tour__export {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-height: 30px;\r
  padding: 0 10px;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 9px;\r
  color: var(--pt-fg);\r
}\r
.cg-tour__stats {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  gap: 10px;\r
}\r
.cg-tour__stat,\r
.cg-tour__panel {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
  min-width: 0;\r
  padding: 12px;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 12px;\r
  background: var(--pt-panel);\r
}\r
.cg-tour__label {\r
  color: var(--pt-muted);\r
  font-size: 12px;\r
}\r
.cg-tour__value {\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 22px;\r
  font-weight: 650;\r
  letter-spacing: -0.02em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-tour__delta {\r
  color: var(--pt-muted);\r
  font-size: 12px;\r
  overflow-wrap: anywhere;\r
}\r
.cg-tour__split {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);\r
  gap: 10px;\r
}\r
.cg-tour__bars {\r
  display: flex;\r
  align-items: flex-end;\r
  gap: 8%;\r
  height: 92px;\r
  margin-top: 8px;\r
  padding: 0 4px;\r
  border-bottom: 1px solid var(--pt-border);\r
}\r
.cg-tour__col {\r
  flex: 1;\r
  border-radius: 5px 5px 0 0;\r
  background: color-mix(in oklab, var(--pt-strong) 38%, var(--pt-panel));\r
}\r
.cg-tour__col[data-peak] {\r
  background: var(--pt-strong);\r
}\r
.cg-tour__days {\r
  display: flex;\r
  gap: 8%;\r
  padding: 4px 4px 0;\r
  color: var(--pt-muted);\r
  font-size: 11px;\r
}\r
.cg-tour__days > span {\r
  flex: 1;\r
  text-align: center;\r
}\r
.cg-tour__item {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 8px;\r
  padding: 6px 0;\r
  border-top: 1px solid var(--pt-border);\r
  overflow-wrap: anywhere;\r
}\r
.cg-tour__dot {\r
  flex: none;\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: var(--pt-strong);\r
  transform: translateY(-1px);\r
}\r
.cg-tour__foot {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 10px;\r
  color: var(--pt-muted);\r
  font-size: 12px;\r
}\r
.cg-tour__help {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-height: 30px;\r
  padding: 0 10px;\r
  border: 1px solid var(--pt-border);\r
  border-radius: 999px;\r
  color: var(--pt-fg);\r
}\r
\r
.cg-tour__sr {\r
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
@container (max-width: 640px) {\r
  .cg-tour__body {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .cg-tour__side {\r
    flex-direction: row;\r
    flex-wrap: wrap;\r
    padding: 8px 10px;\r
    border-right: 0;\r
    border-bottom: 1px solid var(--pt-border);\r
  }\r
  .cg-tour__split {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
}\r
@container (max-width: 440px) {\r
  .cg-tour__search {\r
    order: 5;\r
    flex-basis: 100%;\r
  }\r
  .cg-tour__new {\r
    margin-left: auto;\r
  }\r
  .cg-tour__kbd {\r
    display: none;\r
  }\r
  .cg-tour__stats {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-tour__spot,\r
  .cg-tour__pop,\r
  .cg-tour__fill,\r
  .cg-tour__start {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-tour::before {\r
    display: none;\r
  }\r
  .cg-tour__spot {\r
    border-width: 3px;\r
  }\r
  .cg-tour__pop {\r
    border-color: CanvasText;\r
  }\r
  .cg-tour__start,\r
  .cg-tour__next {\r
    border: 1px solid ButtonText;\r
  }\r
  .cg-tour__back[aria-disabled='true'] {\r
    color: GrayText;\r
  }\r
  .cg-tour__fill,\r
  .cg-tour__dot,\r
  .cg-tour__col,\r
  .cg-tour__mark {\r
    forced-color-adjust: none;\r
    background: CanvasText;\r
  }\r
  .cg-tour__col[data-peak] {\r
    background: Highlight;\r
  }\r
}\r
`;export{e as default};