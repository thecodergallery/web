var e=`.cg-poll {\r
  --poll-accent: var(--cg-accent, var(--poll-accent-prop, #9b4dca));\r
  --poll-focus: var(--cg-focus, var(--poll-accent));\r
  --poll-on-accent: var(--cg-accent-text, #ffffff);\r
  box-sizing: border-box;\r
  width: min(560px, 100%);\r
  container-type: inline-size;\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
}\r
.cg-poll[data-theme='dark'] {\r
  --poll-bg: var(--cg-card, #141218);\r
  --poll-fg: var(--cg-card-fg, var(--cg-fg, #f3f1ec));\r
  --poll-muted: var(--cg-muted, #a39fab);\r
  --poll-border: var(--cg-border, #2b2733);\r
  --poll-ink: color-mix(in oklab, var(--poll-accent) 65%, #ffffff);\r
  --poll-fill: color-mix(in oklab, var(--poll-accent) 24%, var(--poll-bg));\r
  --poll-fill-mine: color-mix(in oklab, var(--poll-accent) 34%, var(--poll-bg));\r
  --poll-soft: color-mix(in oklab, var(--poll-fg) 4%, var(--poll-bg));\r
  --poll-shadow: 0 30px 70px -36px rgb(0 0 0 / 0.8);\r
}\r
.cg-poll[data-theme='light'] {\r
  --poll-bg: var(--cg-card, #ffffff);\r
  --poll-fg: var(--cg-card-fg, var(--cg-fg, #17171a));\r
  --poll-muted: var(--cg-muted, #5a5761);\r
  --poll-border: var(--cg-border, #e4dfe9);\r
  --poll-ink: color-mix(in oklab, var(--poll-accent) 80%, #000000);\r
  --poll-fill: color-mix(in oklab, var(--poll-accent) 14%, var(--poll-bg));\r
  --poll-fill-mine: color-mix(in oklab, var(--poll-accent) 24%, var(--poll-bg));\r
  --poll-soft: color-mix(in oklab, var(--poll-fg) 3%, var(--poll-bg));\r
  --poll-shadow: 0 30px 70px -40px rgb(50 30 70 / 0.35);\r
}\r
\r
.cg-poll__card {\r
  position: relative;\r
  box-sizing: border-box;\r
  overflow: hidden;\r
  isolation: isolate;\r
  padding: clamp(18px, 5cqi, 28px);\r
  border: 1px solid var(--poll-border);\r
  border-radius: 22px;\r
  background: var(--poll-bg);\r
  color: var(--poll-fg);\r
  box-shadow: var(--poll-shadow);\r
  text-align: left;\r
}\r
.cg-poll__card::before {\r
  content: '';\r
  position: absolute;\r
  z-index: -1;\r
  top: -40%;\r
  right: -30%;\r
  width: 80%;\r
  height: 90%;\r
  background: radial-gradient(closest-side, color-mix(in oklab, var(--poll-accent) 26%, transparent), transparent);\r
  pointer-events: none;\r
}\r
.cg-poll__card[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
.cg-poll__top {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 10px;\r
  margin-bottom: 14px;\r
}\r
.cg-poll__icon {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 32px;\r
  height: 32px;\r
  border-radius: 10px;\r
  background: var(--poll-fill);\r
  color: var(--poll-ink);\r
}\r
.cg-poll__eyebrow {\r
  color: var(--poll-ink);\r
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-poll__note {\r
  margin-left: auto;\r
  padding: 4px 10px;\r
  border: 1px solid var(--poll-border);\r
  border-radius: 999px;\r
  color: var(--poll-muted);\r
  font-size: 12px;\r
  line-height: 1.3;\r
}\r
\r
.cg-poll__question {\r
  display: block;\r
  float: none;\r
  width: 100%;\r
  margin: 0 0 18px;\r
  padding: 0;\r
  color: var(--poll-fg);\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: clamp(19px, 5.2cqi, 24px);\r
  font-weight: 650;\r
  line-height: 1.25;\r
  letter-spacing: -0.015em;\r
  overflow-wrap: anywhere;\r
  text-wrap: balance;\r
}\r
\r
/* Voting */\r
.cg-poll__form {\r
  margin: 0;\r
}\r
.cg-poll__fieldset {\r
  min-width: 0;\r
  margin: 0;\r
  padding: 0;\r
  border: 0;\r
}\r
.cg-poll__options,\r
.cg-poll__bars {\r
  display: grid;\r
  gap: 8px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-poll__option {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  box-sizing: border-box;\r
  min-height: 54px;\r
  padding: 12px 16px;\r
  border: 1px solid var(--poll-border);\r
  border-radius: 14px;\r
  background: var(--poll-soft);\r
  cursor: pointer;\r
  -webkit-tap-highlight-color: transparent;\r
  transition: border-color 0.2s ease, background-color 0.2s ease;\r
}\r
.cg-poll__option:hover:not(:has(:checked)) {\r
  border-color: color-mix(in oklab, var(--poll-accent) 60%, var(--poll-border));\r
}\r
.cg-poll__option:has(:checked) {\r
  border-color: var(--poll-accent);\r
  background: var(--poll-fill);\r
}\r
.cg-poll__option:has(:focus-visible) {\r
  outline: 2px solid var(--poll-focus);\r
  outline-offset: 2px;\r
}\r
.cg-poll__radio {\r
  appearance: none;\r
  flex: none;\r
  display: grid;\r
  place-items: center;\r
  width: 22px;\r
  height: 22px;\r
  margin: 0;\r
  border: 2px solid var(--poll-muted);\r
  border-radius: 50%;\r
  background: transparent;\r
  cursor: pointer;\r
  transition: border-color 0.2s ease;\r
}\r
.cg-poll__radio::after {\r
  content: '';\r
  width: 10px;\r
  height: 10px;\r
  border-radius: 50%;\r
  background: var(--poll-accent);\r
  transform: scale(0);\r
  transition: transform 0.22s cubic-bezier(0.3, 1.4, 0.5, 1);\r
}\r
.cg-poll__radio:checked {\r
  border-color: var(--poll-accent);\r
}\r
.cg-poll__radio:checked::after {\r
  transform: scale(1);\r
}\r
.cg-poll__radio:focus-visible {\r
  outline: none;\r
}\r
.cg-poll__label {\r
  min-width: 0;\r
  font-size: 15px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
\r
.cg-poll__error {\r
  margin: 14px 0 0;\r
  padding: 10px 14px;\r
  border: 1px solid color-mix(in oklab, var(--poll-fg) 30%, var(--poll-border));\r
  border-left: 3px solid var(--poll-accent);\r
  border-radius: 10px;\r
  background: var(--poll-soft);\r
  color: var(--poll-fg);\r
  font-size: 14px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
\r
.cg-poll__foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 10px 16px;\r
  margin-top: 18px;\r
  color: var(--poll-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
.cg-poll__hint,\r
.cg-poll__state {\r
  min-width: 0;\r
  overflow-wrap: anywhere;\r
}\r
.cg-poll__total {\r
  color: var(--poll-fg);\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-poll__button {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  box-sizing: border-box;\r
  min-width: 9.5rem;\r
  min-height: 46px;\r
  margin-left: auto;\r
  padding: 0 22px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--poll-accent);\r
  color: var(--poll-on-accent);\r
  font-family: inherit;\r
  font-size: 15px;\r
  font-weight: 650;\r
  line-height: 1.2;\r
  cursor: pointer;\r
  transition: transform 0.18s ease, background-color 0.2s ease;\r
}\r
.cg-poll__button:hover {\r
  background: color-mix(in oklab, var(--poll-accent) 86%, #000000);\r
}\r
.cg-poll__button:active:not([aria-disabled='true']) {\r
  transform: scale(0.97);\r
}\r
.cg-poll__button:focus-visible {\r
  outline: 2px solid var(--poll-focus);\r
  outline-offset: 3px;\r
}\r
.cg-poll__button[aria-disabled='true'] {\r
  cursor: progress;\r
}\r
.cg-poll__spinner {\r
  flex: none;\r
  box-sizing: border-box;\r
  width: 16px;\r
  height: 16px;\r
  border: 2px solid currentColor;\r
  border-right-color: transparent;\r
  border-radius: 50%;\r
  animation: cg-poll-spin 1s linear infinite;\r
}\r
@keyframes cg-poll-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
/* Results */\r
.cg-poll__results {\r
  border-radius: 16px;\r
}\r
.cg-poll__results:focus-visible {\r
  outline: 2px solid var(--poll-focus);\r
  outline-offset: 4px;\r
}\r
.cg-poll__bar {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) auto;\r
  align-items: center;\r
  gap: 4px 16px;\r
  box-sizing: border-box;\r
  min-height: 54px;\r
  padding: 10px 16px;\r
  overflow: hidden;\r
  isolation: isolate;\r
  border: 1px solid var(--poll-border);\r
  border-radius: 14px;\r
  background: var(--poll-soft);\r
}\r
.cg-poll__bar[data-mine] {\r
  border-color: var(--poll-accent);\r
}\r
.cg-poll__fill {\r
  position: absolute;\r
  z-index: -1;\r
  inset: 0;\r
  background: var(--poll-fill);\r
  transform: scaleX(var(--poll-p, 0));\r
  transform-origin: left;\r
  transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--poll-i, 0) * 70ms);\r
}\r
@starting-style {\r
  .cg-poll__fill {\r
    transform: scaleX(0);\r
  }\r
}\r
.cg-poll__bar[data-mine] .cg-poll__fill {\r
  background: var(--poll-fill-mine);\r
}\r
.cg-poll__nums {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-end;\r
  text-align: right;\r
  white-space: nowrap;\r
}\r
.cg-poll__pct {\r
  color: var(--poll-fg);\r
  font-size: 17px;\r
  font-weight: 700;\r
  line-height: 1.2;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-poll__votes {\r
  color: var(--poll-muted);\r
  font-size: 12px;\r
  line-height: 1.3;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-poll__mine {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-self: start;\r
  gap: 5px;\r
  color: var(--poll-ink);\r
  font-size: 12px;\r
  font-weight: 650;\r
  letter-spacing: 0.02em;\r
  line-height: 1.3;\r
}\r
\r
.cg-poll__empty {\r
  margin: 0;\r
  padding: 22px 16px;\r
  border: 1px dashed var(--poll-border);\r
  border-radius: 14px;\r
  color: var(--poll-muted);\r
  font-size: 14px;\r
  text-align: center;\r
}\r
\r
.cg-poll__sr {\r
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
@container (max-width: 360px) {\r
  .cg-poll__bar {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .cg-poll__nums {\r
    flex-direction: row;\r
    align-items: baseline;\r
    gap: 6px;\r
    text-align: left;\r
    white-space: normal;\r
  }\r
  .cg-poll__note {\r
    margin-left: 0;\r
  }\r
  .cg-poll__button {\r
    width: 100%;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-poll__option,\r
  .cg-poll__radio,\r
  .cg-poll__radio::after,\r
  .cg-poll__button,\r
  .cg-poll__fill {\r
    transition: none;\r
  }\r
  .cg-poll__spinner {\r
    animation: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-poll__card::before {\r
    display: none;\r
  }\r
  .cg-poll__radio {\r
    appearance: auto;\r
    width: 20px;\r
    height: 20px;\r
  }\r
  .cg-poll__radio::after {\r
    display: none;\r
  }\r
  .cg-poll__option:has(:checked),\r
  .cg-poll__bar[data-mine] {\r
    border: 2px solid Highlight;\r
  }\r
  .cg-poll__button {\r
    border: 1px solid ButtonText;\r
  }\r
  .cg-poll__fill {\r
    forced-color-adjust: none;\r
    top: auto;\r
    height: 4px;\r
    background: Highlight;\r
  }\r
  .cg-poll__bar[data-mine] .cg-poll__fill {\r
    background: Highlight;\r
  }\r
}\r
`;export{e as default};