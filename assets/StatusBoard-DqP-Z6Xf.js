var e=`.cg-stb {\r
  --stb-accent: var(--cg-accent, var(--stb-accent-prop, #a9c1d9));\r
  --stb-focus: var(--cg-focus, var(--stb-strong));\r
  --stb-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  --stb-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  --stb-c: var(--stb-muted);\r
  --stb-h: 1;\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  container-type: inline-size;\r
  isolation: isolate;\r
  padding: clamp(20px, 4.5vw, 48px);\r
  border: 1px solid var(--stb-border);\r
  border-radius: 24px;\r
  background: var(--stb-bg);\r
  color: var(--stb-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-stb[data-theme='dark'] {\r
  --stb-bg: var(--cg-card, #0f1216);\r
  --stb-fg: var(--cg-card-fg, var(--cg-fg, #e8edf2));\r
  --stb-muted: var(--cg-muted, #9aa6b2);\r
  --stb-border: var(--cg-border, #232a32);\r
  --stb-strong: var(--cg-accent-text, var(--stb-accent));\r
  --stb-raised: color-mix(in oklab, var(--stb-fg) 5%, var(--stb-bg));\r
  --stb-shadow: 0 18px 40px -18px rgb(0 0 0 / 0.8);\r
  --stb-ok: #3ccf8e;\r
  --stb-deg: #e3c546;\r
  --stb-part: #ff9a4d;\r
  --stb-major: #ff6b6b;\r
  --stb-maint: #63a9ff;\r
}\r
.cg-stb[data-theme='light'] {\r
  --stb-bg: var(--cg-card, #ffffff);\r
  --stb-fg: var(--cg-card-fg, var(--cg-fg, #121820));\r
  --stb-muted: var(--cg-muted, #55616e);\r
  --stb-border: var(--cg-border, #dfe5eb);\r
  --stb-strong: var(--cg-accent-text, color-mix(in oklab, var(--stb-accent) 55%, #0b1520));\r
  --stb-raised: var(--stb-bg);\r
  --stb-shadow: 0 18px 40px -20px rgb(20 40 60 / 0.35);\r
  --stb-ok: #12804f;\r
  --stb-deg: #8a6a00;\r
  --stb-part: #b0500c;\r
  --stb-major: #c62828;\r
  --stb-maint: #1f63c6;\r
}\r
.cg-stb [data-status='operational'] {\r
  --stb-c: var(--stb-ok);\r
  --stb-h: 1;\r
}\r
.cg-stb [data-status='degraded'] {\r
  --stb-c: var(--stb-deg);\r
  --stb-h: 0.72;\r
}\r
.cg-stb [data-status='partial'] {\r
  --stb-c: var(--stb-part);\r
  --stb-h: 0.5;\r
}\r
.cg-stb [data-status='major'] {\r
  --stb-c: var(--stb-major);\r
  --stb-h: 0.28;\r
}\r
.cg-stb [data-status='maintenance'] {\r
  --stb-c: var(--stb-maint);\r
  --stb-h: 1;\r
}\r
.cg-stb::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    radial-gradient(70% 260px at 0% 0%, color-mix(in oklab, var(--stb-accent) 15%, transparent), transparent 72%),\r
    repeating-linear-gradient(0deg, color-mix(in oklab, var(--stb-accent) 5%, transparent) 0 1px, transparent 1px 6px);\r
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 300px);\r
  mask-image: linear-gradient(to bottom, #000, transparent 300px);\r
  pointer-events: none;\r
}\r
.cg-stb[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
/* Heading */\r
.cg-stb__head {\r
  display: grid;\r
  gap: 10px;\r
  max-width: 680px;\r
  margin-bottom: 24px;\r
}\r
.cg-stb__kicker {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 12px;\r
}\r
.cg-stb__eyebrow {\r
  color: var(--stb-strong);\r
  font: 600 12px/1.3 var(--stb-mono);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
}\r
.cg-stb__note {\r
  padding: 3px 10px;\r
  border: 1px solid var(--stb-border);\r
  border-radius: 999px;\r
  color: var(--stb-muted);\r
  font-size: 12px;\r
  line-height: 1.4;\r
}\r
.cg-stb__title {\r
  margin: 0;\r
  font-family: var(--stb-display);\r
  font-size: clamp(28px, 4.6cqi, 44px);\r
  font-weight: 650;\r
  line-height: 1.08;\r
  letter-spacing: -0.02em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-stb__text {\r
  margin: 0;\r
  max-width: 60ch;\r
  color: var(--stb-muted);\r
  font-size: 15.5px;\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Overall banner */\r
.cg-stb__banner {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 12px 16px;\r
  margin-bottom: 28px;\r
  padding: 16px 18px;\r
  border: 1px solid color-mix(in oklab, var(--stb-c) 45%, var(--stb-border));\r
  border-radius: 16px;\r
  background: color-mix(in oklab, var(--stb-c) 12%, var(--stb-bg));\r
}\r
.cg-stb__banner-icon {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 40px;\r
  height: 40px;\r
  border-radius: 50%;\r
  background: var(--stb-bg);\r
  color: var(--stb-c);\r
}\r
.cg-stb__banner-icon svg {\r
  width: 24px;\r
  height: 24px;\r
}\r
.cg-stb__banner-text {\r
  display: grid;\r
  gap: 2px;\r
  flex: 1 1 14em;\r
  min-width: 0;\r
  margin: 0;\r
  overflow-wrap: anywhere;\r
}\r
.cg-stb__banner-text strong {\r
  font-family: var(--stb-display);\r
  font-size: 19px;\r
  font-weight: 650;\r
  line-height: 1.3;\r
}\r
.cg-stb__banner-text span,\r
.cg-stb__asof {\r
  color: var(--stb-muted);\r
  font-size: 13.5px;\r
  line-height: 1.4;\r
}\r
.cg-stb__asof {\r
  margin: 0;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
/* Day axis */\r
.cg-stb__axis {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin-bottom: 4px;\r
  color: var(--stb-muted);\r
  font: 500 12px/1.3 var(--stb-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-stb__axis-narrow {\r
  display: none;\r
}\r
.cg-stb__axis-line {\r
  flex: 1;\r
  min-width: 12px;\r
  border-top: 1px dashed var(--stb-border);\r
}\r
\r
/* Services. Day bars are bare spans (children of the slider) to keep the HTML small. */\r
.cg-stb__services {\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-stb__row {\r
  display: grid;\r
  gap: 8px;\r
  min-width: 0;\r
  padding: 16px 0 14px;\r
  border-bottom: 1px solid var(--stb-border);\r
}\r
.cg-stb__row-head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 12px;\r
  min-width: 0;\r
}\r
.cg-stb__name {\r
  flex: 1 1 12ch;\r
  min-width: 0;\r
  margin: 0;\r
  font-size: 16px;\r
  font-weight: 620;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-stb__pill {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 4px 11px 4px 8px;\r
  border: 1px solid color-mix(in oklab, var(--stb-c) 40%, var(--stb-border));\r
  border-radius: 999px;\r
  background: color-mix(in oklab, var(--stb-c) 12%, var(--stb-bg));\r
  color: var(--stb-fg);\r
  font-size: 13px;\r
  font-weight: 600;\r
  line-height: 1.25;\r
}\r
.cg-stb__pill svg,\r
.cg-stb__tip-status svg,\r
.cg-stb__legend svg {\r
  flex: none;\r
  color: var(--stb-c);\r
}\r
.cg-stb__uptime {\r
  color: var(--stb-muted);\r
  font: 500 12.5px/1.4 var(--stb-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-stb__desc {\r
  margin: -4px 0 0;\r
  color: var(--stb-muted);\r
  font-size: 13.5px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-stb__strip-wrap {\r
  position: relative;\r
  min-width: 0;\r
}\r
.cg-stb__strip {\r
  display: flex;\r
  align-items: flex-end;\r
  gap: 2px;\r
  box-sizing: border-box;\r
  height: 44px;\r
  padding: 6px 0 4px;\r
  border-radius: 6px;\r
  cursor: default;\r
  touch-action: pan-y;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
.cg-stb__strip:focus {\r
  outline: none;\r
}\r
.cg-stb__strip:focus-visible {\r
  outline: 2px solid var(--stb-focus);\r
  outline-offset: 3px;\r
}\r
.cg-stb__strip > span {\r
  flex: 1 1 0;\r
  min-width: 0;\r
  box-sizing: border-box;\r
  height: calc(var(--stb-h) * 100%);\r
  border-radius: 2px;\r
  background: var(--stb-c);\r
  transition: transform 0.18s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-stb__strip > span[data-status='maintenance'] {\r
  background: repeating-linear-gradient(135deg, var(--stb-c) 0 2px, transparent 2px 4px);\r
  box-shadow: inset 0 0 0 1px var(--stb-c);\r
}\r
.cg-stb__strip > span[data-status='none'] {\r
  background: transparent;\r
  border: 1px dashed var(--stb-muted);\r
}\r
.cg-stb__strip > span[data-active] {\r
  outline: 2px solid var(--stb-fg);\r
  outline-offset: 1px;\r
  transform: translateY(-3px);\r
}\r
@container (width < 640px) {\r
  .cg-stb__strip {\r
    gap: 1.5px;\r
  }\r
  .cg-stb__strip > span:nth-last-child(n + 31) {\r
    display: none;\r
  }\r
  .cg-stb__axis-wide {\r
    display: none;\r
  }\r
  .cg-stb__axis-narrow {\r
    display: inline;\r
  }\r
}\r
.cg-stb__tip {\r
  position: absolute;\r
  bottom: calc(100% + 10px);\r
  left: 0;\r
  z-index: 5;\r
  display: grid;\r
  gap: 4px;\r
  box-sizing: border-box;\r
  width: max-content;\r
  max-width: min(280px, 100%);\r
  padding: 10px 12px;\r
  border: 1px solid var(--stb-border);\r
  border-radius: 12px;\r
  background: var(--stb-raised);\r
  box-shadow: var(--stb-shadow);\r
  pointer-events: none;\r
}\r
.cg-stb__tip::after {\r
  content: '';\r
  position: absolute;\r
  bottom: -6px;\r
  left: var(--stb-arrow, 50%);\r
  width: 10px;\r
  height: 10px;\r
  border-right: 1px solid var(--stb-border);\r
  border-bottom: 1px solid var(--stb-border);\r
  background: var(--stb-raised);\r
  transform: translateX(-50%) rotate(45deg);\r
}\r
.cg-stb__tip-date {\r
  color: var(--stb-muted);\r
  font: 500 12px/1.3 var(--stb-mono);\r
}\r
.cg-stb__tip-status {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  font-size: 14px;\r
  font-weight: 620;\r
  line-height: 1.3;\r
}\r
.cg-stb__tip-uptime {\r
  color: var(--stb-muted);\r
  font-size: 13px;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-stb__tip-note {\r
  max-width: 34ch;\r
  font-size: 13px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
.cg-stb__help {\r
  margin: 12px 0 0;\r
  color: var(--stb-muted);\r
  font-size: 12.5px;\r
  line-height: 1.4;\r
}\r
.cg-stb__legend {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px 18px;\r
  margin: 10px 0 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-stb__legend li {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  color: var(--stb-muted);\r
  font-size: 13px;\r
  line-height: 1.3;\r
}\r
.cg-stb__legend-bar {\r
  flex: none;\r
  box-sizing: border-box;\r
  width: 6px;\r
  height: calc(var(--stb-h) * 18px);\r
  align-self: flex-end;\r
  margin-bottom: 1px;\r
  border-radius: 2px;\r
  background: var(--stb-c);\r
}\r
.cg-stb__legend-bar[data-status='maintenance'] {\r
  background: repeating-linear-gradient(135deg, var(--stb-c) 0 2px, transparent 2px 4px);\r
  box-shadow: inset 0 0 0 1px var(--stb-c);\r
}\r
.cg-stb__empty {\r
  margin: 0;\r
  padding: 18px 0;\r
  color: var(--stb-muted);\r
  font-size: 14.5px;\r
  line-height: 1.5;\r
}\r
\r
/* Incidents */\r
.cg-stb__incidents {\r
  margin-top: 36px;\r
}\r
.cg-stb__inc-title {\r
  margin: 0 0 6px;\r
  color: var(--stb-muted);\r
  font: 600 12px/1.3 var(--stb-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-stb__inc-list {\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-stb__inc {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: 30px minmax(0, 1fr);\r
  gap: 14px;\r
  padding: 14px 0;\r
}\r
.cg-stb__inc::before {\r
  content: '';\r
  position: absolute;\r
  top: 0;\r
  bottom: 0;\r
  left: 14.5px;\r
  border-left: 1px solid var(--stb-border);\r
}\r
.cg-stb__inc:first-child::before {\r
  top: 22px;\r
}\r
.cg-stb__inc:last-child::before {\r
  bottom: calc(100% - 22px);\r
}\r
.cg-stb__inc:only-child::before {\r
  display: none;\r
}\r
.cg-stb__inc-node {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  box-sizing: border-box;\r
  width: 30px;\r
  height: 30px;\r
  border: 1.5px solid var(--stb-c);\r
  border-radius: 50%;\r
  background: var(--stb-bg);\r
  color: var(--stb-c);\r
}\r
.cg-stb__inc[data-ongoing] .cg-stb__inc-node {\r
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--stb-c) 22%, transparent);\r
}\r
.cg-stb__inc-body {\r
  display: grid;\r
  gap: 6px;\r
  min-width: 0;\r
}\r
.cg-stb__inc-name {\r
  margin: 4px 0 0;\r
  font-size: 16px;\r
  font-weight: 620;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-stb__inc-meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 10px;\r
  margin: 0;\r
}\r
.cg-stb__inc-state {\r
  color: var(--stb-muted);\r
  font-size: 13px;\r
  font-weight: 600;\r
}\r
.cg-stb__inc-when,\r
.cg-stb__inc-affects {\r
  margin: 0;\r
  color: var(--stb-muted);\r
  font-size: 13.5px;\r
  line-height: 1.45;\r
  font-variant-numeric: tabular-nums;\r
  overflow-wrap: anywhere;\r
}\r
.cg-stb__inc-summary {\r
  margin: 0;\r
  max-width: 70ch;\r
  font-size: 14.5px;\r
  line-height: 1.55;\r
  overflow-wrap: anywhere;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-stb__strip > span {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-stb::before {\r
    display: none;\r
  }\r
  .cg-stb__strip > span,\r
  .cg-stb__legend-bar {\r
    forced-color-adjust: none;\r
    background: CanvasText;\r
  }\r
  .cg-stb__strip > span[data-status='maintenance'],\r
  .cg-stb__legend-bar[data-status='maintenance'] {\r
    background: repeating-linear-gradient(135deg, CanvasText 0 2px, transparent 2px 4px);\r
    box-shadow: inset 0 0 0 1px CanvasText;\r
  }\r
  .cg-stb__strip > span[data-status='none'] {\r
    background: transparent;\r
    border-color: GrayText;\r
  }\r
  .cg-stb__strip > span[data-active] {\r
    outline-color: Highlight;\r
  }\r
  .cg-stb__inc::before {\r
    border-color: CanvasText;\r
  }\r
}\r
`;export{e as default};