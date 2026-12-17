var e=`.cg-rpt {\r
  --rpt-accent: var(--cg-accent, var(--rpt-accent-prop, #d6a33a));\r
  --rpt-focus: var(--cg-focus, var(--rpt-strong));\r
  --rpt-top: var(--rpt-top-prop, 16px);\r
  --rpt-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  position: relative;\r
  box-sizing: border-box;\r
  display: block;\r
  width: 100%;\r
  min-width: 0;\r
  isolation: isolate;\r
  container-type: inline-size;\r
  border-radius: 22px;\r
  background: var(--rpt-bg);\r
  color: var(--rpt-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-rpt[data-theme='dark'] {\r
  --rpt-bg: var(--cg-bg, #11100e);\r
  --rpt-fg: var(--cg-fg, #f3efe6);\r
  --rpt-body: color-mix(in srgb, var(--rpt-fg) 84%, var(--rpt-bg));\r
  --rpt-muted: var(--cg-muted, #a39d90);\r
  --rpt-border: var(--cg-border, #2b2925);\r
  --rpt-card: var(--cg-card, #1a1916);\r
  --rpt-strong: var(--rpt-accent);\r
  --rpt-on-strong: var(--cg-ink, #14110a);\r
  --rpt-track: color-mix(in srgb, var(--rpt-fg) 14%, var(--rpt-bg));\r
  --rpt-glow: color-mix(in srgb, var(--rpt-accent) 22%, transparent);\r
  --rpt-shadow: 0 24px 60px -24px rgb(0 0 0 / 0.7);\r
}\r
.cg-rpt[data-theme='light'] {\r
  --rpt-bg: var(--cg-bg, #fbf8f1);\r
  --rpt-fg: var(--cg-fg, #1d1a15);\r
  --rpt-body: color-mix(in srgb, var(--rpt-fg) 88%, var(--rpt-bg));\r
  --rpt-muted: var(--cg-muted, #625b4f);\r
  --rpt-border: var(--cg-border, #e4ddcf);\r
  --rpt-card: var(--cg-card, #ffffff);\r
  --rpt-strong: color-mix(in srgb, var(--rpt-accent) 55%, var(--rpt-fg));\r
  --rpt-on-strong: var(--cg-paper, #fffaf0);\r
  --rpt-track: color-mix(in srgb, var(--rpt-fg) 12%, var(--rpt-bg));\r
  --rpt-glow: color-mix(in srgb, var(--rpt-accent) 26%, transparent);\r
  --rpt-shadow: 0 24px 60px -30px rgb(60 40 10 / 0.35);\r
}\r
\r
/* Decoration lives in its own clipped layer, so nothing above the sticky contents clips */\r
.cg-rpt__deco {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  overflow: hidden;\r
  pointer-events: none;\r
}\r
.cg-rpt__deco::before {\r
  content: '';\r
  position: absolute;\r
  top: -160px;\r
  left: -120px;\r
  width: 520px;\r
  height: 420px;\r
  max-width: 120%;\r
  background: radial-gradient(closest-side, var(--rpt-glow), transparent);\r
}\r
.cg-rpt__deco::after {\r
  content: '';\r
  position: absolute;\r
  right: -140px;\r
  bottom: -160px;\r
  width: 420px;\r
  height: 360px;\r
  max-width: 100%;\r
  background: radial-gradient(closest-side, color-mix(in srgb, var(--rpt-accent) 10%, transparent), transparent);\r
}\r
\r
.cg-rpt__layout {\r
  box-sizing: border-box;\r
  display: block;\r
  padding: clamp(16px, 4cqi, 56px);\r
}\r
\r
/* Contents: narrow layout first (a folded bar that stays at the top) */\r
.cg-rpt__toc {\r
  position: sticky;\r
  top: var(--rpt-top);\r
  z-index: 2;\r
  margin: 0 0 28px;\r
}\r
.cg-rpt__toggle {\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) auto auto;\r
  align-items: center;\r
  gap: 12px;\r
  width: 100%;\r
  min-height: 60px;\r
  padding: 10px 14px 13px 16px;\r
  overflow: hidden;\r
  border: 1px solid color-mix(in srgb, var(--rpt-fg) 22%, var(--rpt-card));\r
  border-radius: 14px;\r
  background: var(--rpt-card);\r
  color: var(--rpt-fg);\r
  box-shadow: var(--rpt-shadow);\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
}\r
.cg-rpt__toggle:focus-visible,\r
.cg-rpt__link:focus-visible {\r
  outline: 2px solid var(--rpt-focus);\r
  outline-offset: 2px;\r
}\r
.cg-rpt__toggle-text {\r
  display: grid;\r
  gap: 2px;\r
  min-width: 0;\r
}\r
.cg-rpt__toggle-label {\r
  color: var(--rpt-muted);\r
  font: 600 11px/1.3 var(--rpt-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-rpt__toggle-now {\r
  overflow: hidden;\r
  font-size: 15px;\r
  font-weight: 600;\r
  line-height: 1.3;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.cg-rpt__toggle-pos {\r
  color: var(--rpt-strong);\r
  font: 600 13px/1 var(--rpt-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-rpt__chev {\r
  color: var(--rpt-muted);\r
  transition: transform 0.25s ease;\r
}\r
.cg-rpt__toc[data-open] .cg-rpt__chev {\r
  transform: rotate(180deg);\r
}\r
.cg-rpt__bar {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: 0;\r
  display: block;\r
  height: 3px;\r
  overflow: hidden;\r
  background: var(--rpt-track);\r
}\r
.cg-rpt__fill {\r
  position: absolute;\r
  inset: 0;\r
  background: var(--rpt-strong);\r
  transform: scaleX(var(--rpt-p, 0));\r
  transform-origin: 0 50%;\r
}\r
.cg-rpt__bar--wide {\r
  position: relative;\r
  display: none;\r
  margin: 0 0 18px;\r
  border-radius: 3px;\r
}\r
\r
.cg-rpt__panel {\r
  --rpt-panel: var(--rpt-card);\r
  position: absolute;\r
  top: 100%;\r
  left: 0;\r
  right: 0;\r
  box-sizing: border-box;\r
  display: none;\r
  margin-top: 8px;\r
  padding: 8px 10px 8px 6px;\r
  border: 1px solid var(--rpt-border);\r
  border-radius: 14px;\r
  background: var(--rpt-panel);\r
  box-shadow: var(--rpt-shadow);\r
}\r
.cg-rpt__toc[data-open] .cg-rpt__panel {\r
  display: block;\r
}\r
.cg-rpt__head {\r
  display: none;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
  margin: 0 0 14px;\r
}\r
.cg-rpt__toc-title {\r
  margin: 0;\r
  color: var(--rpt-muted);\r
  font: 600 12px/1.3 var(--rpt-mono);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-rpt__meter {\r
  position: relative;\r
  display: inline-grid;\r
  flex: none;\r
  place-items: center;\r
  min-width: 44px;\r
  min-height: 44px;\r
}\r
.cg-rpt__ring {\r
  grid-area: 1 / 1;\r
  transform: rotate(-90deg);\r
}\r
.cg-rpt__ring-track,\r
.cg-rpt__ring-arc {\r
  fill: none;\r
  stroke-width: 3;\r
}\r
.cg-rpt__ring-track {\r
  stroke: var(--rpt-track);\r
}\r
.cg-rpt__ring-arc {\r
  stroke: var(--rpt-strong);\r
  stroke-linecap: round;\r
  stroke-dasharray: 100;\r
  stroke-dashoffset: calc(100 - var(--rpt-p, 0) * 100);\r
}\r
.cg-rpt__pct {\r
  grid-area: 1 / 1;\r
  color: var(--rpt-fg);\r
  font: 600 11px/1 var(--rpt-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.cg-rpt__list {\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  max-height: min(60svh, 440px);\r
  margin: 0;\r
  padding: 0;\r
  overflow-y: auto;\r
  contain: inline-size;\r
  list-style: none;\r
  scrollbar-width: thin;\r
}\r
.cg-rpt__item {\r
  position: relative;\r
  min-width: 0;\r
}\r
/* The rail: one segment per entry, filled up to the section in view */\r
.cg-rpt__item::before {\r
  content: '';\r
  position: absolute;\r
  top: 0;\r
  bottom: 0;\r
  left: 15px;\r
  width: 2px;\r
  background: var(--rpt-track);\r
  transition: background-color 0.3s ease;\r
}\r
.cg-rpt__item:first-child::before {\r
  top: 18px;\r
}\r
.cg-rpt__item:last-child::before {\r
  bottom: calc(100% - 26px);\r
}\r
.cg-rpt__item[data-state='read']::before {\r
  background: var(--rpt-strong);\r
}\r
.cg-rpt__item[data-state='active']::before {\r
  background: linear-gradient(var(--rpt-strong) 50%, var(--rpt-track) 50%);\r
}\r
.cg-rpt__link {\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: 32px minmax(0, 1fr);\r
  align-items: start;\r
  gap: 10px;\r
  min-height: 44px;\r
  padding: 11px 10px 11px 0;\r
  border-radius: 10px;\r
  color: var(--rpt-muted);\r
  font-size: 14.5px;\r
  line-height: 1.4;\r
  text-decoration: none;\r
  transition: color 0.2s ease;\r
}\r
.cg-rpt__link:hover {\r
  color: var(--rpt-fg);\r
}\r
.cg-rpt__link[aria-current] {\r
  color: var(--rpt-fg);\r
  font-weight: 600;\r
}\r
.cg-rpt__num {\r
  justify-self: center;\r
  min-width: 26px;\r
  padding: 3px 0;\r
  border-radius: 6px;\r
  background: var(--rpt-panel);\r
  color: var(--rpt-muted);\r
  font: 600 11px/1.2 var(--rpt-mono);\r
  font-variant-numeric: tabular-nums;\r
  text-align: center;\r
  transition: background-color 0.25s ease, color 0.25s ease;\r
}\r
.cg-rpt__item[data-state='read'] .cg-rpt__num {\r
  color: var(--rpt-strong);\r
}\r
.cg-rpt__link[aria-current] .cg-rpt__num {\r
  background: var(--rpt-strong);\r
  color: var(--rpt-on-strong);\r
}\r
.cg-rpt__label {\r
  min-width: 0;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Article */\r
.cg-rpt__article {\r
  min-width: 0;\r
  max-width: 70ch;\r
}\r
.cg-rpt__header {\r
  padding-bottom: clamp(8px, 2cqi, 16px);\r
}\r
.cg-rpt__eyebrow {\r
  margin: 0 0 14px;\r
  color: var(--rpt-strong);\r
  font: 600 12px/1.4 var(--rpt-mono);\r
  letter-spacing: 0.18em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-rpt__title {\r
  margin: 0;\r
  color: var(--rpt-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(30px, 5.4cqi, 54px);\r
  font-weight: 560;\r
  letter-spacing: -0.03em;\r
  line-height: 1.05;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-rpt__intro {\r
  margin: 18px 0 0;\r
  color: var(--rpt-muted);\r
  font-size: clamp(16px, 1.9cqi, 19px);\r
  line-height: 1.6;\r
  text-wrap: pretty;\r
  overflow-wrap: anywhere;\r
}\r
.cg-rpt__section {\r
  margin-top: clamp(28px, 4cqi, 44px);\r
  padding-top: clamp(24px, 3.4cqi, 36px);\r
  border-top: 1px solid var(--rpt-border);\r
  scroll-margin-top: calc(var(--rpt-top) + 84px);\r
}\r
.cg-rpt__h {\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr);\r
  align-items: baseline;\r
  gap: 14px;\r
  margin: 0 0 14px;\r
  color: var(--rpt-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(21px, 2.8cqi, 28px);\r
  font-weight: 560;\r
  letter-spacing: -0.015em;\r
  line-height: 1.2;\r
}\r
.cg-rpt__h-num {\r
  color: var(--rpt-strong);\r
  font: 600 13px/1 var(--rpt-mono);\r
  letter-spacing: 0.04em;\r
}\r
.cg-rpt__h-text {\r
  min-width: 0;\r
  overflow-wrap: anywhere;\r
  text-wrap: balance;\r
}\r
.cg-rpt__p {\r
  margin: 0 0 1em;\r
  color: var(--rpt-body);\r
  font-size: 17px;\r
  line-height: 1.75;\r
  text-wrap: pretty;\r
  overflow-wrap: anywhere;\r
}\r
.cg-rpt__empty {\r
  margin: 28px 0 0;\r
  padding: 20px;\r
  border: 1px dashed var(--rpt-border);\r
  border-radius: 14px;\r
  color: var(--rpt-muted);\r
  font-size: 15px;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Wide containers: the contents become a sticky column beside the article */\r
@container (min-width: 760px) {\r
  .cg-rpt__layout {\r
    display: grid;\r
    grid-template-columns: minmax(190px, 260px) minmax(0, 1fr);\r
    gap: clamp(32px, 5cqi, 72px);\r
  }\r
  .cg-rpt__layout[data-empty] {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .cg-rpt__toc {\r
    align-self: start;\r
    margin: 0;\r
  }\r
  .cg-rpt__toggle {\r
    display: none;\r
  }\r
  .cg-rpt__panel,\r
  .cg-rpt__toc[data-open] .cg-rpt__panel {\r
    --rpt-panel: var(--rpt-bg);\r
    position: static;\r
    display: block;\r
    margin: 0;\r
    padding: 0;\r
    border: 0;\r
    background: transparent;\r
    box-shadow: none;\r
  }\r
  .cg-rpt__head {\r
    display: flex;\r
  }\r
  .cg-rpt[data-progress='bar'] .cg-rpt__bar--wide {\r
    display: block;\r
  }\r
  .cg-rpt__list {\r
    max-height: max(180px, calc(100svh - var(--rpt-top) * 2 - 96px));\r
  }\r
  .cg-rpt__section {\r
    scroll-margin-top: calc(var(--rpt-top) + 8px);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-rpt__chev,\r
  .cg-rpt__item::before,\r
  .cg-rpt__link,\r
  .cg-rpt__num {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-rpt__deco {\r
    display: none;\r
  }\r
  .cg-rpt__toggle,\r
  .cg-rpt__panel {\r
    border-color: ButtonText;\r
  }\r
  .cg-rpt__bar,\r
  .cg-rpt__item::before {\r
    background: GrayText;\r
  }\r
  .cg-rpt__fill,\r
  .cg-rpt__item[data-state='read']::before,\r
  .cg-rpt__item[data-state='active']::before {\r
    background: Highlight;\r
  }\r
  .cg-rpt__ring-track {\r
    stroke: GrayText;\r
  }\r
  .cg-rpt__ring-arc {\r
    stroke: Highlight;\r
  }\r
  .cg-rpt__link[aria-current] {\r
    forced-color-adjust: none;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-rpt__link[aria-current] .cg-rpt__num {\r
    forced-color-adjust: none;\r
    background: HighlightText;\r
    color: Highlight;\r
  }\r
}\r
`;export{e as default};