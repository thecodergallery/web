var e=`.cg-cdiff {\r
  --cdiff-accent: var(--cg-accent, var(--cdiff-accent-prop, #3366ff));\r
  --cdiff-focus: var(--cg-focus, var(--cdiff-accent));\r
  --cdiff-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\r
  box-sizing: border-box;\r
  container-type: inline-size;\r
  width: 100%;\r
  min-width: 0;\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-cdiff[data-theme='dark'] {\r
  --cdiff-bg: var(--cg-card, #101216);\r
  --cdiff-fg: var(--cg-card-fg, var(--cg-fg, #e6e9ef));\r
  --cdiff-muted: var(--cg-muted, #8a93a3);\r
  --cdiff-border: var(--cg-border, #232833);\r
  --cdiff-code: color-mix(in oklab, var(--cdiff-bg) 70%, #000);\r
  --cdiff-strong: color-mix(in oklab, var(--cdiff-accent) 62%, #fff);\r
  --cdiff-add-fg: #7ee2a0;\r
  --cdiff-add-bg: color-mix(in oklab, #3fb950 16%, var(--cdiff-code));\r
  --cdiff-add-gut: color-mix(in oklab, #3fb950 26%, var(--cdiff-code));\r
  --cdiff-del-fg: #ff9a9a;\r
  --cdiff-del-bg: color-mix(in oklab, #f85149 16%, var(--cdiff-code));\r
  --cdiff-del-gut: color-mix(in oklab, #f85149 26%, var(--cdiff-code));\r
  --cdiff-shadow: 0 30px 70px -40px rgb(0 0 0 / 0.8);\r
}\r
.cg-cdiff[data-theme='light'] {\r
  --cdiff-bg: var(--cg-card, #ffffff);\r
  --cdiff-fg: var(--cg-card-fg, var(--cg-fg, #1a1d23));\r
  --cdiff-muted: var(--cg-muted, #5c6370);\r
  --cdiff-border: var(--cg-border, #e1e4ea);\r
  --cdiff-code: var(--cdiff-bg);\r
  --cdiff-strong: color-mix(in oklab, var(--cdiff-accent) 80%, #000);\r
  --cdiff-add-fg: #116329;\r
  --cdiff-add-bg: color-mix(in oklab, #2da44e 12%, var(--cdiff-code));\r
  --cdiff-add-gut: color-mix(in oklab, #2da44e 22%, var(--cdiff-code));\r
  --cdiff-del-fg: #a40e26;\r
  --cdiff-del-bg: color-mix(in oklab, #cf222e 10%, var(--cdiff-code));\r
  --cdiff-del-gut: color-mix(in oklab, #cf222e 18%, var(--cdiff-code));\r
  --cdiff-shadow: 0 30px 70px -46px rgb(20 30 60 / 0.3);\r
}\r
\r
.cg-cdiff__card {\r
  position: relative;\r
  isolation: isolate;\r
  box-sizing: border-box;\r
  min-width: 0;\r
  overflow: hidden;\r
  border: 1px solid var(--cdiff-border);\r
  border-radius: 18px;\r
  background: var(--cdiff-bg);\r
  color: var(--cdiff-fg);\r
  box-shadow: var(--cdiff-shadow);\r
}\r
.cg-cdiff__card::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0 0 auto;\r
  height: 140px;\r
  z-index: -1;\r
  background:\r
    radial-gradient(60% 130px at 100% 0%, color-mix(in oklab, var(--cdiff-accent) 22%, transparent), transparent 75%),\r
    linear-gradient(90deg, transparent 5%, color-mix(in oklab, var(--cdiff-accent) 65%, transparent) 60%, transparent) top / 100% 1px no-repeat;\r
  pointer-events: none;\r
}\r
.cg-cdiff[data-decoration='none'] .cg-cdiff__card::before {\r
  display: none;\r
}\r
\r
/* Header */\r
.cg-cdiff__head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 10px 16px;\r
  padding: 12px 12px 12px 18px;\r
  border-bottom: 1px solid var(--cdiff-border);\r
}\r
.cg-cdiff__info {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 12px;\r
  min-width: 0;\r
}\r
.cg-cdiff__file {\r
  min-width: 0;\r
  font: 600 13.5px/1.4 var(--cdiff-mono);\r
  overflow-wrap: anywhere;\r
}\r
.cg-cdiff__note {\r
  padding: 3px 9px;\r
  border: 1px solid var(--cdiff-border);\r
  border-radius: 999px;\r
  color: var(--cdiff-muted);\r
  font-size: 11.5px;\r
  line-height: 1.3;\r
}\r
.cg-cdiff__stats {\r
  display: inline-flex;\r
  gap: 8px;\r
  font: 600 12.5px/1 var(--cdiff-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-cdiff__stat[data-kind='add'] {\r
  color: var(--cdiff-add-fg);\r
}\r
.cg-cdiff__stat[data-kind='del'] {\r
  color: var(--cdiff-del-fg);\r
}\r
.cg-cdiff__tools {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
}\r
.cg-cdiff__switch {\r
  display: inline-flex;\r
  border: 1px solid var(--cdiff-border);\r
  border-radius: 12px;\r
  overflow: hidden;\r
}\r
.cg-cdiff__opt,\r
.cg-cdiff__copy,\r
.cg-cdiff__hide {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 7px;\r
  min-height: 44px;\r
  min-width: 44px;\r
  padding: 0 14px;\r
  border: 0;\r
  background: transparent;\r
  color: var(--cdiff-muted);\r
  font: 550 13px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  cursor: pointer;\r
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;\r
}\r
.cg-cdiff__opt + .cg-cdiff__opt {\r
  border-left: 1px solid var(--cdiff-border);\r
}\r
.cg-cdiff__opt:hover,\r
.cg-cdiff__copy:hover,\r
.cg-cdiff__hide:hover {\r
  color: var(--cdiff-fg);\r
}\r
.cg-cdiff__opt[aria-pressed='true'] {\r
  background: var(--cdiff-accent);\r
  color: #ffffff;\r
}\r
.cg-cdiff__copy,\r
.cg-cdiff__hide {\r
  border: 1px solid var(--cdiff-border);\r
  border-radius: 12px;\r
}\r
.cg-cdiff__copy[data-state='copied'] {\r
  border-color: var(--cdiff-strong);\r
  color: var(--cdiff-strong);\r
}\r
.cg-cdiff__copy[data-state='failed'] {\r
  border-color: var(--cdiff-del-fg);\r
  color: var(--cdiff-del-fg);\r
}\r
.cg-cdiff__opt:focus-visible,\r
.cg-cdiff__copy:focus-visible,\r
.cg-cdiff__hide:focus-visible,\r
.cg-cdiff__expand:focus-visible,\r
.cg-cdiff__box:focus-visible {\r
  outline: 2px solid var(--cdiff-focus);\r
  outline-offset: -2px;\r
}\r
\r
/* Copy fallback */\r
.cg-cdiff__fail {\r
  display: grid;\r
  gap: 10px;\r
  padding: 12px 18px 14px;\r
  border-bottom: 1px solid var(--cdiff-border);\r
  background: color-mix(in oklab, var(--cdiff-del-fg) 10%, var(--cdiff-bg));\r
}\r
.cg-cdiff__fail-text {\r
  font-size: 13.5px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-cdiff__kbd {\r
  display: inline-block;\r
  padding: 1px 6px;\r
  border: 1px solid var(--cdiff-border);\r
  border-bottom-width: 2px;\r
  border-radius: 6px;\r
  background: var(--cdiff-bg);\r
  font: 500 12px/1.4 var(--cdiff-mono);\r
}\r
.cg-cdiff__box {\r
  box-sizing: border-box;\r
  width: 100%;\r
  min-height: 88px;\r
  max-height: 200px;\r
  padding: 10px 12px;\r
  border: 1px solid var(--cdiff-border);\r
  border-radius: 10px;\r
  background: var(--cdiff-code);\r
  color: var(--cdiff-fg);\r
  font: 12.5px/1.6 var(--cdiff-mono);\r
  white-space: pre;\r
  resize: vertical;\r
}\r
.cg-cdiff__hide {\r
  justify-self: start;\r
}\r
\r
.cg-cdiff__narrow,\r
.cg-cdiff__empty {\r
  margin: 0;\r
  padding: 10px 18px;\r
  border-bottom: 1px solid var(--cdiff-border);\r
  color: var(--cdiff-muted);\r
  font-size: 13px;\r
  line-height: 1.5;\r
}\r
.cg-cdiff__empty {\r
  color: var(--cdiff-fg);\r
}\r
\r
/* Code */\r
.cg-cdiff__body {\r
  contain: inline-size;\r
  overflow-x: hidden;\r
  overflow-y: auto;\r
  background: var(--cdiff-code);\r
  scrollbar-width: thin;\r
}\r
.cg-cdiff__pane {\r
  contain: inline-size;\r
  overflow-x: auto;\r
  overflow-y: hidden;\r
  overscroll-behavior-x: contain;\r
  scrollbar-width: thin;\r
}\r
.cg-cdiff__pane:focus-visible {\r
  outline: 2px solid var(--cdiff-focus);\r
  outline-offset: -2px;\r
}\r
.cg-cdiff__rows {\r
  display: grid;\r
  width: max-content;\r
  min-width: 100%;\r
  padding: 8px 0;\r
  font: 13px/1.7 var(--cdiff-mono);\r
}\r
.cg-cdiff__line {\r
  display: flex;\r
  min-height: 1lh;\r
}\r
.cg-cdiff__gutter {\r
  position: sticky;\r
  left: 0;\r
  z-index: 1;\r
  display: flex;\r
  flex: none;\r
  background: var(--cdiff-code);\r
  color: var(--cdiff-muted);\r
  user-select: none;\r
}\r
.cg-cdiff__no {\r
  box-sizing: content-box;\r
  width: calc(var(--cdiff-digits, 2) * 1ch);\r
  padding: 0 8px 0 12px;\r
  text-align: right;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-cdiff__sign {\r
  width: 2ch;\r
  padding-right: 4px;\r
  text-align: center;\r
  font-weight: 700;\r
}\r
.cg-cdiff__src {\r
  flex: 1 0 auto;\r
  padding-right: 24px;\r
  white-space: pre;\r
  tab-size: 4;\r
  color: var(--cdiff-fg);\r
}\r
.cg-cdiff__line[data-kind='add'] {\r
  background: var(--cdiff-add-bg);\r
}\r
.cg-cdiff__line[data-kind='add'] .cg-cdiff__gutter {\r
  background: var(--cdiff-add-gut);\r
  box-shadow: inset 3px 0 0 var(--cdiff-add-fg);\r
}\r
.cg-cdiff__line[data-kind='add'] .cg-cdiff__sign {\r
  color: var(--cdiff-add-fg);\r
}\r
.cg-cdiff__line[data-kind='del'] {\r
  background: var(--cdiff-del-bg);\r
}\r
.cg-cdiff__line[data-kind='del'] .cg-cdiff__gutter {\r
  background: var(--cdiff-del-gut);\r
  box-shadow: inset 3px 0 0 var(--cdiff-del-fg);\r
}\r
.cg-cdiff__line[data-kind='del'] .cg-cdiff__sign {\r
  color: var(--cdiff-del-fg);\r
}\r
.cg-cdiff__line[data-kind='none'] {\r
  background: repeating-linear-gradient(135deg, transparent 0 6px, color-mix(in oklab, var(--cdiff-fg) 6%, transparent) 6px 7px);\r
}\r
.cg-cdiff__line[data-kind='none'] .cg-cdiff__gutter {\r
  background: transparent;\r
}\r
.cg-cdiff__gap {\r
  display: flex;\r
  min-height: 44px;\r
  margin: 2px 0;\r
  border-block: 1px dashed var(--cdiff-border);\r
  background: color-mix(in oklab, var(--cdiff-accent) 7%, var(--cdiff-code));\r
}\r
.cg-cdiff__expand {\r
  position: sticky;\r
  left: 0;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-height: 44px;\r
  padding: 0 14px;\r
  border: 0;\r
  background: transparent;\r
  color: var(--cdiff-strong);\r
  font: 550 12.5px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  white-space: nowrap;\r
  cursor: pointer;\r
}\r
.cg-cdiff__expand:hover {\r
  color: var(--cdiff-fg);\r
}\r
.cg-cdiff__expand[data-ghost] {\r
  color: var(--cdiff-muted);\r
  cursor: default;\r
}\r
.cg-cdiff__split {\r
  display: none;\r
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\r
}\r
.cg-cdiff__col {\r
  min-width: 0;\r
}\r
.cg-cdiff__col + .cg-cdiff__col {\r
  border-left: 1px solid var(--cdiff-border);\r
}\r
.cg-cdiff__side {\r
  margin: 0;\r
  padding: 8px 14px;\r
  border-bottom: 1px solid var(--cdiff-border);\r
  color: var(--cdiff-muted);\r
  font: 600 11px/1.3 var(--cdiff-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-cdiff__sr {\r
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
/* Side by side only when the component itself is wide enough. */\r
@container (min-width: 640px) {\r
  .cg-cdiff__split {\r
    display: grid;\r
  }\r
  .cg-cdiff__unified[data-fallback],\r
  .cg-cdiff__narrow {\r
    display: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-cdiff__opt,\r
  .cg-cdiff__copy,\r
  .cg-cdiff__hide {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-cdiff__card::before {\r
    display: none;\r
  }\r
  .cg-cdiff__opt[aria-pressed='true'] {\r
    forced-color-adjust: none;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-cdiff__line[data-kind='add'] .cg-cdiff__gutter,\r
  .cg-cdiff__line[data-kind='del'] .cg-cdiff__gutter {\r
    box-shadow: none;\r
    border-left: 3px solid CanvasText;\r
  }\r
  .cg-cdiff__line[data-kind='none'] {\r
    background: none;\r
  }\r
}\r
`;export{e as default};