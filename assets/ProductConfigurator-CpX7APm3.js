var e=`.cg-pcf {\r
  --pcf-accent: var(--cg-accent, var(--pcf-accent-prop, #d99bc6));\r
  --pcf-on-accent: var(--cg-accent-text, var(--cg-ink, #22101c));\r
  --pcf-ease: cubic-bezier(0.2, 0.8, 0.2, 1);\r
  --pcf-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  --pcf-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  --pcf-ctl: color-mix(in oklab, var(--pcf-fg) 46%, var(--pcf-bg));\r
  position: relative;\r
  isolation: isolate;\r
  overflow: clip;\r
  display: grid;\r
  align-content: center;\r
  box-sizing: border-box;\r
  width: 100%;\r
  padding: clamp(48px, 8vw, 112px) clamp(16px, 5vw, 64px);\r
  background: var(--pcf-bg);\r
  color: var(--pcf-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-pcf[data-theme='dark'] {\r
  --pcf-bg: var(--cg-bg, #141117);\r
  --pcf-fg: var(--cg-fg, #f4eef3);\r
  --pcf-muted: var(--cg-muted, #b5a8b3);\r
  --pcf-card: var(--cg-card, #1d1920);\r
  --pcf-border: var(--cg-border, #3a3140);\r
  --pcf-mark: var(--pcf-accent);\r
  --pcf-focus: var(--cg-focus, var(--pcf-accent));\r
  --pcf-wall: #231d27;\r
  --pcf-floor: #2c2431;\r
}\r
.cg-pcf[data-theme='light'] {\r
  --pcf-bg: var(--cg-bg, #f8f5f7);\r
  --pcf-fg: var(--cg-fg, #221a21);\r
  --pcf-muted: var(--cg-muted, #675a65);\r
  --pcf-card: var(--cg-card, #ffffff);\r
  --pcf-border: var(--cg-border, #e4d9e1);\r
  --pcf-mark: color-mix(in oklab, var(--pcf-accent) 52%, #000);\r
  --pcf-focus: var(--cg-focus, var(--pcf-mark));\r
  --pcf-wall: #efe7ec;\r
  --pcf-floor: #e2d6de;\r
}\r
.cg-pcf *,\r
.cg-pcf *::before,\r
.cg-pcf *::after {\r
  box-sizing: border-box;\r
}\r
\r
/* Decoration: a soft mauve wash in two corners */\r
.cg-pcf__glow {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  pointer-events: none;\r
  background:\r
    radial-gradient(45% 40% at 0% 0%, color-mix(in oklab, var(--pcf-accent) 14%, transparent), transparent 70%),\r
    radial-gradient(40% 40% at 100% 100%, color-mix(in oklab, var(--pcf-accent) 10%, transparent), transparent 70%);\r
}\r
.cg-pcf[data-decoration='none'] .cg-pcf__glow {\r
  display: none;\r
}\r
\r
.cg-pcf__inner {\r
  width: 100%;\r
  max-width: 1200px;\r
  margin: 0 auto;\r
  container-type: inline-size;\r
}\r
.cg-pcf__grid {\r
  display: grid;\r
  gap: 32px 56px;\r
}\r
@container (min-width: 820px) {\r
  .cg-pcf__grid {\r
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);\r
    align-items: start;\r
  }\r
  .cg-pcf__stage-wrap {\r
    position: sticky;\r
    top: 24px;\r
  }\r
}\r
\r
/* The preview */\r
.cg-pcf__stage-wrap {\r
  display: grid;\r
  justify-items: start;\r
  gap: 12px;\r
  min-width: 0;\r
}\r
.cg-pcf__stage {\r
  position: relative;\r
  width: 100%;\r
  aspect-ratio: 4 / 5;\r
  max-height: 82vh;\r
  margin: 0;\r
  overflow: clip;\r
  border-radius: 32px;\r
  background: linear-gradient(180deg, var(--pcf-wall) 0 76%, var(--pcf-floor) 76%);\r
  box-shadow:\r
    0 2px 6px rgb(0 0 0 / 0.3),\r
    0 60px 110px -50px rgb(0 0 0 / 0.75),\r
    0 20px 44px -28px color-mix(in oklab, var(--pcf-accent) 40%, transparent);\r
}\r
.cg-pcf__stage::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: radial-gradient(60% 45% at 50% 30%, color-mix(in oklab, var(--pcf-accent) 16%, transparent), transparent 75%);\r
  pointer-events: none;\r
}\r
.cg-pcf__stage::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background:\r
    linear-gradient(180deg, color-mix(in oklab, white 5%, transparent), transparent 24%),\r
    radial-gradient(60% 30% at 50% 100%, rgb(0 0 0 / 0.35), transparent 70%);\r
  mix-blend-mode: overlay;\r
  pointer-events: none;\r
}\r
.cg-pcf__stage::before {\r
  box-shadow: inset 0 -1px 0 color-mix(in oklab, white 10%, transparent);\r
}\r
.cg-pcf[data-decoration='none'] .cg-pcf__stage::before {\r
  display: none;\r
}\r
.cg-pcf__svg {\r
  position: absolute;\r
  inset: 4% 4% 13%;\r
  width: 92%;\r
  height: 83%;\r
  overflow: visible;\r
}\r
.cg-pcf__lamp {\r
  transform-box: view-box;\r
  transform-origin: 160px 374px;\r
  transform: scale(var(--pcf-scale, 0.87));\r
  transition: transform 0.7s var(--pcf-ease);\r
}\r
.cg-pcf__shade {\r
  fill: var(--pcf-shade);\r
  transition: fill 0.6s ease;\r
}\r
.cg-pcf__base {\r
  fill: var(--pcf-base);\r
  transition: fill 0.6s ease;\r
}\r
.cg-pcf__stem {\r
  fill: var(--pcf-trim);\r
  transition: fill 0.6s ease;\r
}\r
.cg-pcf__tex {\r
  opacity: 0;\r
  transition: opacity 0.5s ease;\r
}\r
.cg-pcf__stage[data-finish='wood'] .cg-pcf__tex[data-k='wood'],\r
.cg-pcf__stage[data-finish='stone'] .cg-pcf__tex[data-k='stone'],\r
.cg-pcf__stage[data-finish='metal'] .cg-pcf__tex[data-k='metal'] {\r
  opacity: 1;\r
}\r
.cg-pcf__light {\r
  opacity: 0;\r
  transition: opacity 0.6s ease;\r
}\r
.cg-pcf__stage[data-lit] .cg-pcf__light {\r
  opacity: 1;\r
}\r
.cg-pcf__bulb {\r
  fill: #fff4dc;\r
  opacity: 0.3;\r
  transition: opacity 0.5s ease;\r
}\r
.cg-pcf__stage[data-lit] .cg-pcf__bulb {\r
  opacity: 1;\r
}\r
.cg-pcf__rim {\r
  fill: #1a1418;\r
  opacity: 0.45;\r
  transition: fill 0.5s ease, opacity 0.5s ease;\r
}\r
.cg-pcf__stage[data-lit] .cg-pcf__rim {\r
  fill: #ffd9a3;\r
  opacity: 0.9;\r
}\r
.cg-pcf__shadow {\r
  fill: #000;\r
  opacity: 0.28;\r
  filter: blur(6px);\r
}\r
.cg-pcf__ruler path {\r
  fill: none;\r
  stroke: var(--pcf-muted);\r
  stroke-width: 1.5;\r
  vector-effect: non-scaling-stroke;\r
}\r
.cg-pcf__caption {\r
  position: absolute;\r
  left: 16px;\r
  right: 16px;\r
  bottom: 16px;\r
  display: flex;\r
}\r
.cg-pcf__caption span {\r
  max-width: 100%;\r
  padding: 8px 12px;\r
  border: 1px solid var(--pcf-border);\r
  border-radius: 12px;\r
  background: var(--pcf-card);\r
  color: var(--pcf-fg);\r
  font-size: 13px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.2), 0 14px 28px -18px rgb(0 0 0 / 0.55);\r
}\r
\r
.cg-pcf__ghost-btn,\r
.cg-pcf__cta {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  min-height: 44px;\r
  font: inherit;\r
  cursor: pointer;\r
}\r
.cg-pcf__ghost-btn {\r
  padding: 0 16px;\r
  border: 1px solid var(--pcf-ctl);\r
  border-radius: 999px;\r
  background: var(--pcf-card);\r
  color: var(--pcf-fg);\r
  font-size: 14px;\r
  font-weight: 600;\r
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.18), 0 10px 22px -16px rgb(0 0 0 / 0.5);\r
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;\r
}\r
.cg-pcf__ghost-btn:hover {\r
  background: color-mix(in oklab, var(--pcf-accent) 10%, var(--pcf-card));\r
  transform: translateY(-1px);\r
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.18), 0 14px 26px -16px rgb(0 0 0 / 0.55);\r
}\r
.cg-pcf__ghost-btn[aria-pressed='true'] {\r
  border-color: var(--pcf-mark);\r
  background: color-mix(in oklab, var(--pcf-accent) 16%, var(--pcf-bg));\r
}\r
.cg-pcf__ghost-btn[aria-pressed='true'] svg {\r
  fill: color-mix(in oklab, var(--pcf-accent) 60%, transparent);\r
}\r
.cg-pcf__ghost-btn:focus-visible,\r
.cg-pcf__cta:focus-visible {\r
  outline: 3px solid var(--pcf-focus);\r
  outline-offset: 3px;\r
}\r
\r
/* The form */\r
.cg-pcf__form {\r
  min-width: 0;\r
}\r
.cg-pcf__head {\r
  margin-bottom: 28px;\r
}\r
.cg-pcf__eyebrow {\r
  display: inline-block;\r
  margin: 0 0 16px;\r
  padding: 4px 10px;\r
  border: 1px dashed var(--pcf-mark);\r
  border-radius: 999px;\r
  font: 600 12px/1.3 var(--pcf-mono);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__title {\r
  margin: 0;\r
  font-family: var(--pcf-display);\r
  font-size: clamp(32px, 5cqi, 60px);\r
  font-weight: 700;\r
  line-height: 1.02;\r
  letter-spacing: -0.03em;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__text {\r
  max-width: 54ch;\r
  margin: 14px 0 0;\r
  color: var(--pcf-muted);\r
  font-size: 16px;\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__empty {\r
  margin: 0 0 24px;\r
  padding: 20px;\r
  border: 1px dashed var(--pcf-border);\r
  border-radius: 16px;\r
  color: var(--pcf-muted);\r
}\r
.cg-pcf__group {\r
  min-width: 0;\r
  margin: 0 0 26px;\r
  padding: 0;\r
  border: 0;\r
}\r
.cg-pcf__legend {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 4px 16px;\r
  width: 100%;\r
  margin: 0 0 12px;\r
  padding: 0;\r
}\r
.cg-pcf__legend-label {\r
  color: var(--pcf-muted);\r
  font: 600 12px/1.3 var(--pcf-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__legend-value {\r
  font-size: 15px;\r
  font-weight: 650;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__options {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 190px), 1fr));\r
  gap: 10px;\r
}\r
.cg-pcf__group[data-display='swatch'] .cg-pcf__options {\r
  display: flex;\r
  flex-wrap: wrap;\r
}\r
.cg-pcf__group[data-display='size'] .cg-pcf__options {\r
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 120px), 1fr));\r
}\r
\r
.cg-pcf__opt {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  min-width: 0;\r
  min-height: 48px;\r
  padding: 10px 12px 10px 14px;\r
  border: 1px solid var(--pcf-ctl);\r
  border-radius: 16px;\r
  background: var(--pcf-card);\r
  color: var(--pcf-fg);\r
  cursor: pointer;\r
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.14);\r
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;\r
}\r
.cg-pcf__group[data-display='swatch'] .cg-pcf__opt {\r
  flex: 0 1 auto;\r
  max-width: 100%;\r
  padding: 7px 10px 7px 8px;\r
  border-radius: 999px;\r
}\r
.cg-pcf__group[data-display='tile'] .cg-pcf__opt {\r
  align-items: flex-start;\r
  padding: 14px 12px 14px 16px;\r
}\r
.cg-pcf__opt:hover:not([data-sold]) {\r
  background: color-mix(in oklab, var(--pcf-accent) 8%, var(--pcf-card));\r
  box-shadow: 0 10px 22px -14px rgb(0 0 0 / 0.5);\r
  transform: translateY(-1px);\r
}\r
.cg-pcf__opt:has(.cg-pcf__radio:checked) {\r
  border-color: var(--pcf-mark);\r
  box-shadow:\r
    inset 0 0 0 1px var(--pcf-mark),\r
    0 10px 24px -14px color-mix(in oklab, var(--pcf-accent) 55%, transparent);\r
  background: color-mix(in oklab, var(--pcf-accent) 12%, var(--pcf-card));\r
}\r
.cg-pcf__opt:has(.cg-pcf__radio:focus-visible) {\r
  outline: 3px solid var(--pcf-focus);\r
  outline-offset: 2px;\r
}\r
.cg-pcf__opt[data-sold] {\r
  border-style: dashed;\r
  background: transparent;\r
  cursor: not-allowed;\r
}\r
.cg-pcf__radio {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  margin: 0;\r
  opacity: 0;\r
  cursor: inherit;\r
}\r
.cg-pcf__swatch {\r
  flex: none;\r
  width: 28px;\r
  height: 28px;\r
  border: 1px solid var(--pcf-ctl);\r
  border-radius: 50%;\r
  box-shadow:\r
    inset 0 0 0 2px color-mix(in oklab, var(--pcf-card) 35%, transparent),\r
    inset 0 -3px 5px rgb(0 0 0 / 0.22),\r
    inset 0 2px 3px rgb(255 255 255 / 0.3),\r
    0 2px 4px rgb(0 0 0 / 0.25);\r
}\r
.cg-pcf__opt[data-sold] .cg-pcf__swatch {\r
  background-image: linear-gradient(135deg, transparent 46%, var(--pcf-fg) 46% 54%, transparent 54%) !important;\r
}\r
.cg-pcf__opt-body {\r
  display: grid;\r
  gap: 2px;\r
  min-width: 0;\r
}\r
.cg-pcf__opt-name {\r
  font-size: 15px;\r
  font-weight: 650;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__opt-detail,\r
.cg-pcf__opt-price,\r
.cg-pcf__sold {\r
  color: var(--pcf-muted);\r
  font-size: 13px;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__opt-price {\r
  font-family: var(--pcf-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-pcf__sold {\r
  font-style: italic;\r
}\r
.cg-pcf__check {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  align-self: center;\r
  width: 22px;\r
  height: 22px;\r
  margin-left: auto;\r
  border-radius: 50%;\r
  background: var(--pcf-accent);\r
  color: var(--pcf-on-accent);\r
  opacity: 0;\r
  transform: scale(0.5);\r
  box-shadow: 0 4px 10px -4px color-mix(in oklab, var(--pcf-accent) 70%, transparent);\r
  transition: opacity 0.2s ease, transform 0.3s var(--pcf-ease);\r
}\r
.cg-pcf__group[data-display='tile'] .cg-pcf__check {\r
  align-self: flex-start;\r
}\r
.cg-pcf__opt:has(.cg-pcf__radio:checked) .cg-pcf__check {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
/* Total and cart */\r
.cg-pcf__total {\r
  margin-top: 8px;\r
  padding-top: 20px;\r
  border-top: 1px solid var(--pcf-border);\r
}\r
.cg-pcf__lines {\r
  display: grid;\r
  gap: 8px;\r
  margin: 0;\r
}\r
.cg-pcf__line {\r
  display: flex;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 16px;\r
  font-size: 14px;\r
}\r
.cg-pcf__line dt {\r
  display: grid;\r
  min-width: 0;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__line small {\r
  color: var(--pcf-muted);\r
  font-size: 12px;\r
}\r
.cg-pcf__line dd {\r
  margin: 0;\r
  font-family: var(--pcf-mono);\r
  font-variant-numeric: tabular-nums;\r
  white-space: nowrap;\r
}\r
.cg-pcf__price {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 4px 16px;\r
  margin: 16px 0 18px;\r
}\r
.cg-pcf__price-label {\r
  color: var(--pcf-muted);\r
  font: 600 12px/1.3 var(--pcf-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-pcf__price-num {\r
  font-family: var(--pcf-display);\r
  font-size: clamp(32px, 5cqi, 48px);\r
  font-weight: 700;\r
  line-height: 1;\r
  letter-spacing: -0.02em;\r
  font-variant-numeric: tabular-nums;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__blocked {\r
  margin: 0 0 14px;\r
  padding: 10px 14px;\r
  border-left: 3px solid var(--pcf-mark);\r
  border-radius: 4px;\r
  background: color-mix(in oklab, var(--pcf-accent) 10%, var(--pcf-bg));\r
  font-size: 14px;\r
  line-height: 1.5;\r
}\r
.cg-pcf__cta {\r
  flex-wrap: wrap;\r
  width: 100%;\r
  min-height: 56px;\r
  padding: 10px 24px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: linear-gradient(180deg, color-mix(in oklab, white 16%, var(--pcf-accent)), var(--pcf-accent));\r
  color: var(--pcf-on-accent);\r
  font-size: 16px;\r
  font-weight: 700;\r
  text-align: center;\r
  box-shadow:\r
    0 2px 4px rgb(0 0 0 / 0.25),\r
    0 22px 42px -20px color-mix(in oklab, var(--pcf-accent) 68%, transparent),\r
    inset 0 1px 0 color-mix(in oklab, white 28%, transparent);\r
  transition: transform 0.25s var(--pcf-ease), filter 0.2s ease, box-shadow 0.25s ease;\r
}\r
.cg-pcf__cta:hover:not(:disabled) {\r
  transform: translateY(-2px);\r
  box-shadow:\r
    0 2px 4px rgb(0 0 0 / 0.25),\r
    0 28px 52px -20px color-mix(in oklab, var(--pcf-accent) 72%, transparent),\r
    inset 0 1px 0 color-mix(in oklab, white 32%, transparent);\r
}\r
.cg-pcf__cta:disabled {\r
  background: color-mix(in oklab, var(--pcf-fg) 12%, var(--pcf-bg));\r
  color: var(--pcf-muted);\r
  cursor: not-allowed;\r
  box-shadow: none;\r
}\r
.cg-pcf__cta[aria-disabled='true'] {\r
  cursor: progress;\r
}\r
.cg-pcf__cta-price {\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-pcf__status {\r
  min-height: 1.45em;\r
  margin: 12px 0 0;\r
  font-size: 14px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pcf__status[data-state='error'] {\r
  padding-left: 12px;\r
  border-left: 3px solid var(--pcf-mark);\r
}\r
.cg-pcf__note {\r
  margin: 8px 0 0;\r
  color: var(--pcf-muted);\r
  font-size: 13px;\r
  line-height: 1.5;\r
}\r
.cg-pcf__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  margin: -1px;\r
  padding: 0;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
  border: 0;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-pcf__lamp,\r
  .cg-pcf__shade,\r
  .cg-pcf__base,\r
  .cg-pcf__stem,\r
  .cg-pcf__tex,\r
  .cg-pcf__light,\r
  .cg-pcf__bulb,\r
  .cg-pcf__rim,\r
  .cg-pcf__ghost-btn,\r
  .cg-pcf__opt,\r
  .cg-pcf__check,\r
  .cg-pcf__cta {\r
    transition: none;\r
  }\r
  .cg-pcf__cta:hover:not(:disabled) {\r
    transform: none;\r
  }\r
  .cg-pcf__ghost-btn:hover,\r
  .cg-pcf__opt:hover:not([data-sold]) {\r
    transform: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-pcf__glow,\r
  .cg-pcf__stage::before,\r
  .cg-pcf__stage::after {\r
    display: none;\r
  }\r
  .cg-pcf__svg,\r
  .cg-pcf__swatch {\r
    forced-color-adjust: none;\r
  }\r
  .cg-pcf__stage {\r
    border: 1px solid CanvasText;\r
    box-shadow: none;\r
  }\r
  .cg-pcf__opt,\r
  .cg-pcf__ghost-btn,\r
  .cg-pcf__eyebrow {\r
    border-color: ButtonText;\r
  }\r
  .cg-pcf__opt:has(.cg-pcf__radio:checked) {\r
    border: 3px solid Highlight;\r
  }\r
  .cg-pcf__opt[data-sold] {\r
    border-color: GrayText;\r
    color: GrayText;\r
  }\r
  .cg-pcf__check {\r
    border: 2px solid CanvasText;\r
  }\r
  .cg-pcf__ghost-btn[aria-pressed='true'] {\r
    border-width: 3px;\r
  }\r
  .cg-pcf__cta {\r
    border: 2px solid ButtonText;\r
  }\r
  .cg-pcf__blocked,\r
  .cg-pcf__status[data-state='error'] {\r
    border-color: CanvasText;\r
  }\r
}\r
`;export{e as default};