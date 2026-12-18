var e=`.cg-onb {\r
  --onb-accent: var(--cg-accent, var(--onb-accent-prop, #ffdd33));\r
  --onb-focus: var(--cg-focus, var(--onb-accent));\r
  --onb-ink: var(--cg-ink, #131316);\r
  --onb-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\r
  box-sizing: border-box;\r
  width: min(620px, 100%);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-onb:focus {\r
  outline: none;\r
}\r
.cg-onb[data-theme='dark'] {\r
  --onb-bg: var(--cg-card, #15140f);\r
  --onb-fg: var(--cg-card-fg, var(--cg-fg, #f5f2e9));\r
  --onb-muted: var(--cg-muted, #a29d8f);\r
  --onb-border: var(--cg-border, #2d2a22);\r
  --onb-fill: var(--onb-accent);\r
  --onb-on-fill: var(--onb-ink);\r
  --onb-strong: var(--onb-accent);\r
  --onb-soft: color-mix(in oklab, var(--onb-accent) 7%, var(--onb-bg));\r
  --onb-shadow: 0 34px 80px -40px rgb(0 0 0 / 0.8);\r
}\r
.cg-onb[data-theme='light'] {\r
  --onb-bg: var(--cg-card, #ffffff);\r
  --onb-fg: var(--cg-card-fg, var(--cg-fg, #1b1912));\r
  --onb-muted: var(--cg-muted, #615c50);\r
  --onb-border: var(--cg-border, #e7e1d1);\r
  --onb-fill: color-mix(in oklab, var(--onb-accent) 50%, #000);\r
  --onb-on-fill: #ffffff;\r
  --onb-strong: color-mix(in oklab, var(--onb-accent) 50%, #000);\r
  --onb-soft: color-mix(in oklab, var(--onb-accent) 12%, var(--onb-bg));\r
  --onb-shadow: 0 34px 80px -46px rgb(60 46 10 / 0.35);\r
}\r
\r
.cg-onb__card {\r
  position: relative;\r
  isolation: isolate;\r
  box-sizing: border-box;\r
  container-type: inline-size;\r
  overflow: hidden;\r
  padding: 20px;\r
  border: 1px solid var(--onb-border);\r
  border-radius: 20px;\r
  background: var(--onb-bg);\r
  color: var(--onb-fg);\r
  box-shadow: var(--onb-shadow);\r
  transition: opacity 0.34s ease, transform 0.38s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-onb__card[hidden] {\r
  display: none;\r
}\r
.cg-onb__card[data-leaving] {\r
  opacity: 0;\r
  transform: translateY(8px) scale(0.98);\r
}\r
.cg-onb__card::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    radial-gradient(160px 140px at 58px 58px, color-mix(in oklab, var(--onb-accent) 20%, transparent), transparent 75%),\r
    linear-gradient(90deg, color-mix(in oklab, var(--onb-accent) 70%, transparent), transparent 55%) top / 100% 2px no-repeat;\r
  pointer-events: none;\r
}\r
.cg-onb[data-decoration='none'] .cg-onb__card::before {\r
  display: none;\r
}\r
\r
/* Head */\r
.cg-onb__head {\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr) auto;\r
  grid-template-areas: 'ring intro dismiss';\r
  align-items: start;\r
  gap: 16px;\r
}\r
.cg-onb__ring {\r
  grid-area: ring;\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  width: 76px;\r
  height: 76px;\r
}\r
.cg-onb__svg {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  overflow: visible;\r
}\r
.cg-onb__track,\r
.cg-onb__seg {\r
  fill: none;\r
  stroke-width: 7;\r
}\r
.cg-onb__track {\r
  stroke: color-mix(in oklab, var(--onb-fg) 14%, transparent);\r
}\r
.cg-onb__seg {\r
  stroke: var(--onb-fill);\r
  opacity: 0;\r
  transition: opacity 0.4s ease;\r
}\r
.cg-onb__seg[data-on] {\r
  opacity: 1;\r
}\r
.cg-onb__count {\r
  position: relative;\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 21px;\r
  font-weight: 650;\r
  letter-spacing: -0.02em;\r
  font-variant-numeric: tabular-nums;\r
  line-height: 1;\r
  transition: opacity 0.3s ease, transform 0.4s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-onb__of {\r
  color: var(--onb-muted);\r
  font-size: 13px;\r
  font-weight: 500;\r
}\r
.cg-onb__badge {\r
  position: absolute;\r
  display: grid;\r
  place-items: center;\r
  width: 46px;\r
  height: 46px;\r
  border-radius: 50%;\r
  background: var(--onb-fill);\r
  color: var(--onb-on-fill);\r
  opacity: 0;\r
  transform: scale(0.55);\r
  transition: opacity 0.3s ease, transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);\r
}\r
.cg-onb__card[data-complete] .cg-onb__badge {\r
  opacity: 1;\r
  transform: scale(1);\r
}\r
.cg-onb__card[data-complete] .cg-onb__count {\r
  opacity: 0;\r
  transform: scale(0.7);\r
}\r
.cg-onb__spark {\r
  position: absolute;\r
  top: 50%;\r
  left: 50%;\r
  width: 3px;\r
  height: 10px;\r
  margin: -5px 0 0 -1.5px;\r
  border-radius: 3px;\r
  background: var(--onb-fill);\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
\r
.cg-onb__intro {\r
  grid-area: intro;\r
  min-width: 0;\r
}\r
.cg-onb__eyebrow {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 10px;\r
  margin: 2px 0 6px;\r
  color: var(--onb-strong);\r
  font: 600 11.5px/1.3 var(--onb-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-onb__note {\r
  padding: 3px 8px;\r
  border: 1px solid var(--onb-border);\r
  border-radius: 999px;\r
  color: var(--onb-muted);\r
  letter-spacing: 0.06em;\r
  text-transform: none;\r
  font-size: 11px;\r
}\r
.cg-onb__title {\r
  margin: 0;\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 21px;\r
  font-weight: 650;\r
  line-height: 1.2;\r
  letter-spacing: -0.015em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-onb__text {\r
  margin: 6px 0 0;\r
  color: var(--onb-muted);\r
  font-size: 14px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-onb__progress {\r
  margin: 8px 0 0;\r
  font-size: 13px;\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.cg-onb__dismiss {\r
  grid-area: dismiss;\r
  justify-self: end;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 14px;\r
  border: 1px solid var(--onb-border);\r
  border-radius: 12px;\r
  background: transparent;\r
  color: var(--onb-fg);\r
  font: 600 13px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  cursor: pointer;\r
  visibility: hidden;\r
  opacity: 0;\r
  transform: translateY(-4px);\r
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0s linear 0.3s, border-color 0.2s ease;\r
}\r
.cg-onb__dismiss[data-ready] {\r
  visibility: visible;\r
  opacity: 1;\r
  transform: none;\r
  transition: opacity 0.3s ease 0.25s, transform 0.3s ease 0.25s, visibility 0s, border-color 0.2s ease;\r
}\r
.cg-onb__dismiss:hover {\r
  border-color: var(--onb-strong);\r
}\r
\r
/* Steps */\r
.cg-onb__list {\r
  margin: 18px 0 0;\r
  padding: 0;\r
  list-style: none;\r
  border-top: 1px solid var(--onb-border);\r
}\r
.cg-onb__step {\r
  border-bottom: 1px solid var(--onb-border);\r
}\r
.cg-onb__step:last-child {\r
  border-bottom: 0;\r
}\r
.cg-onb__row {\r
  display: flex;\r
  align-items: center;\r
  gap: 4px;\r
  padding: 4px 0;\r
}\r
.cg-onb__check {\r
  position: relative;\r
  display: grid;\r
  flex: none;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  cursor: pointer;\r
}\r
.cg-onb__box {\r
  appearance: none;\r
  box-sizing: border-box;\r
  width: 22px;\r
  height: 22px;\r
  margin: 0;\r
  border: 2px solid var(--onb-muted);\r
  border-radius: 7px;\r
  background: transparent;\r
  cursor: pointer;\r
  transition: background-color 0.2s ease, border-color 0.2s ease;\r
}\r
.cg-onb__box:checked {\r
  border-color: var(--onb-fill);\r
  background: var(--onb-fill);\r
}\r
.cg-onb__box:focus-visible {\r
  outline: 2px solid var(--onb-focus);\r
  outline-offset: 3px;\r
}\r
.cg-onb__tick {\r
  position: absolute;\r
  top: 50%;\r
  left: 50%;\r
  margin: -8px 0 0 -8px;\r
  color: var(--onb-on-fill);\r
  opacity: 0;\r
  transform: scale(0.5);\r
  pointer-events: none;\r
  transition: opacity 0.2s ease, transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);\r
}\r
.cg-onb__box:checked + .cg-onb__tick {\r
  opacity: 1;\r
  transform: scale(1);\r
}\r
.cg-onb__toggle {\r
  display: flex;\r
  flex: 1;\r
  align-items: center;\r
  gap: 10px;\r
  min-width: 0;\r
  min-height: 44px;\r
  padding: 6px 8px 6px 6px;\r
  border: 0;\r
  border-radius: 10px;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
}\r
.cg-onb__toggle[data-static] {\r
  cursor: default;\r
}\r
.cg-onb__toggle:focus-visible,\r
.cg-onb__dismiss:focus-visible,\r
.cg-onb__action:focus-visible {\r
  outline: 2px solid var(--onb-focus);\r
  outline-offset: 2px;\r
}\r
.cg-onb__name {\r
  flex: 1;\r
  min-width: 0;\r
  font-size: 15px;\r
  font-weight: 550;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
  text-decoration: line-through;\r
  text-decoration-color: transparent;\r
  text-decoration-thickness: 1.5px;\r
  transition: color 0.2s ease, text-decoration-color 0.2s ease;\r
}\r
.cg-onb__step[data-done] .cg-onb__name {\r
  color: var(--onb-muted);\r
  text-decoration-color: currentColor;\r
}\r
.cg-onb__meta {\r
  flex: none;\r
  color: var(--onb-muted);\r
  font: 500 12px/1 var(--onb-mono);\r
  white-space: nowrap;\r
}\r
.cg-onb__chev {\r
  flex: none;\r
  color: var(--onb-muted);\r
  transition: transform 0.3s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-onb__toggle[aria-expanded='true'] .cg-onb__chev {\r
  transform: rotate(180deg);\r
}\r
.cg-onb__toggle:hover .cg-onb__chev {\r
  color: var(--onb-fg);\r
}\r
.cg-onb__panel {\r
  margin: 0 0 12px 48px;\r
  padding: 12px 14px 14px;\r
  border-radius: 12px;\r
  background: var(--onb-soft);\r
  transition: opacity 0.28s ease, transform 0.32s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-onb__panel[hidden] {\r
  display: none;\r
}\r
@starting-style {\r
  .cg-onb__panel {\r
    opacity: 0;\r
    transform: translateY(-6px);\r
  }\r
}\r
.cg-onb__how {\r
  margin: 0 0 12px;\r
  color: var(--onb-fg);\r
  font-size: 14px;\r
  line-height: 1.55;\r
  overflow-wrap: anywhere;\r
}\r
.cg-onb__action {\r
  display: inline-flex;\r
  align-items: center;\r
  max-width: 100%;\r
  min-height: 44px;\r
  padding: 0 16px;\r
  border: 0;\r
  border-radius: 11px;\r
  background: var(--onb-fill);\r
  color: var(--onb-on-fill);\r
  font: 650 14px/1.2 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-decoration: none;\r
  overflow-wrap: anywhere;\r
  cursor: pointer;\r
  transition: transform 0.2s ease;\r
}\r
.cg-onb__action:hover {\r
  transform: translateY(-1px);\r
}\r
.cg-onb__action:active {\r
  transform: translateY(0) scale(0.98);\r
}\r
.cg-onb__sr {\r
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
@container (max-width: 440px) {\r
  .cg-onb__head {\r
    grid-template-columns: auto minmax(0, 1fr);\r
    grid-template-areas: 'ring dismiss' 'intro intro';\r
    gap: 12px;\r
  }\r
  .cg-onb__ring {\r
    width: 60px;\r
    height: 60px;\r
  }\r
  .cg-onb__count {\r
    font-size: 17px;\r
  }\r
  .cg-onb__badge {\r
    width: 36px;\r
    height: 36px;\r
  }\r
  .cg-onb__title {\r
    font-size: 18px;\r
  }\r
  .cg-onb__panel {\r
    margin-left: 0;\r
  }\r
  .cg-onb__meta {\r
    display: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-onb__card,\r
  .cg-onb__seg,\r
  .cg-onb__count,\r
  .cg-onb__badge,\r
  .cg-onb__dismiss,\r
  .cg-onb__dismiss[data-ready],\r
  .cg-onb__box,\r
  .cg-onb__tick,\r
  .cg-onb__name,\r
  .cg-onb__chev,\r
  .cg-onb__panel,\r
  .cg-onb__action {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-onb__card::before,\r
  .cg-onb__spark {\r
    display: none;\r
  }\r
  .cg-onb__seg {\r
    stroke: Highlight;\r
  }\r
  .cg-onb__track {\r
    stroke: GrayText;\r
  }\r
  .cg-onb__box {\r
    border-color: ButtonText;\r
  }\r
  .cg-onb__box:checked {\r
    border-color: Highlight;\r
  }\r
  .cg-onb__badge,\r
  .cg-onb__action {\r
    border: 1px solid ButtonText;\r
  }\r
}\r
`;export{e as default};