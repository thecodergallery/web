var e=`.cg-ctabs {\r
  --ctabs-accent: var(--cg-accent, var(--ctabs-accent-prop, #2ee6c5));\r
  --ctabs-focus: var(--cg-focus, var(--ctabs-accent));\r
  --ctabs-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  overflow: hidden;\r
  isolation: isolate;\r
  border: 1px solid var(--ctabs-border);\r
  border-radius: 18px;\r
  background: var(--ctabs-bg);\r
  color: var(--ctabs-fg);\r
  box-shadow: var(--ctabs-shadow);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-ctabs[data-theme='dark'] {\r
  --ctabs-bg: var(--cg-card, #0e1719);\r
  --ctabs-fg: var(--cg-card-fg, var(--cg-fg, #e9f1f2));\r
  --ctabs-muted: var(--cg-muted, #93a4a8);\r
  --ctabs-border: var(--cg-border, #1f2c2f);\r
  --ctabs-code: color-mix(in oklab, var(--ctabs-bg) 82%, #000);\r
  --ctabs-strong: color-mix(in oklab, var(--ctabs-accent) 75%, #fff);\r
  --ctabs-danger: #ff9e8f;\r
  --ctabs-shadow: 0 30px 70px -40px rgb(0 0 0 / 0.8);\r
  --ctabs-t-keyword: #8fd3ff;\r
  --ctabs-t-string: #a6e9b9;\r
  --ctabs-t-comment: #7f9599;\r
  --ctabs-t-number: #f3c58f;\r
  --ctabs-t-fn: #5ee8d3;\r
  --ctabs-t-type: #c9b2ff;\r
  --ctabs-t-prop: #a9c4ff;\r
  --ctabs-t-punct: #9aabb0;\r
  --ctabs-t-plain: #dfe9eb;\r
}\r
.cg-ctabs[data-theme='light'] {\r
  --ctabs-bg: var(--cg-card, #ffffff);\r
  --ctabs-fg: var(--cg-card-fg, var(--cg-fg, #121b1d));\r
  --ctabs-muted: var(--cg-muted, #566569);\r
  --ctabs-border: var(--cg-border, #dfe5e5);\r
  --ctabs-code: color-mix(in oklab, var(--ctabs-bg) 96%, #0f3a36);\r
  --ctabs-strong: color-mix(in oklab, var(--ctabs-accent) 60%, #000);\r
  --ctabs-danger: #b42318;\r
  --ctabs-shadow: 0 30px 70px -44px rgb(16 50 46 / 0.35);\r
  --ctabs-t-keyword: #0a5c9e;\r
  --ctabs-t-string: #17703f;\r
  --ctabs-t-comment: #53636a;\r
  --ctabs-t-number: #984a00;\r
  --ctabs-t-fn: #00706a;\r
  --ctabs-t-type: #6538c9;\r
  --ctabs-t-prop: #2d55a0;\r
  --ctabs-t-punct: #4f5f63;\r
  --ctabs-t-plain: #182326;\r
}\r
.cg-ctabs::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    radial-gradient(70% 120px at 100% 0%, color-mix(in oklab, var(--ctabs-accent) 16%, transparent), transparent 75%),\r
    linear-gradient(90deg, transparent 10%, color-mix(in oklab, var(--ctabs-accent) 55%, transparent) 50%, transparent 90%) top / 100% 1px no-repeat;\r
  pointer-events: none;\r
}\r
.cg-ctabs[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
/* Tab bar */\r
.cg-ctabs__bar {\r
  display: flex;\r
  align-items: flex-end;\r
  gap: 8px;\r
  padding: 6px 8px 0;\r
  border-bottom: 1px solid var(--ctabs-border);\r
}\r
.cg-ctabs__tabs {\r
  contain: inline-size;\r
  position: relative;\r
  display: flex;\r
  flex: 1 1 auto;\r
  min-width: 0;\r
  overflow-x: auto;\r
  overflow-y: hidden;\r
  scrollbar-width: thin;\r
  overscroll-behavior-x: contain;\r
}\r
.cg-ctabs__tab {\r
  flex: none;\r
  min-height: 44px;\r
  max-width: 260px;\r
  padding: 0 14px;\r
  border: 0;\r
  border-radius: 10px 10px 0 0;\r
  background: transparent;\r
  color: var(--ctabs-muted);\r
  font: 500 13px/1.2 var(--ctabs-mono);\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  cursor: pointer;\r
  transition: color 0.2s ease, background-color 0.2s ease;\r
}\r
.cg-ctabs__tab:hover {\r
  color: var(--ctabs-fg);\r
}\r
.cg-ctabs__tab[aria-selected='true'] {\r
  color: var(--ctabs-fg);\r
  background: color-mix(in oklab, var(--ctabs-accent) 9%, transparent);\r
}\r
.cg-ctabs__tab:focus-visible {\r
  outline: 2px solid var(--ctabs-focus);\r
  outline-offset: -3px;\r
}\r
.cg-ctabs__marker {\r
  position: absolute;\r
  left: 0;\r
  bottom: 0;\r
  width: 100px;\r
  height: 2px;\r
  border-radius: 2px;\r
  background: var(--ctabs-accent);\r
  box-shadow: 0 0 12px color-mix(in oklab, var(--ctabs-accent) 70%, transparent);\r
  opacity: 0;\r
  transform-origin: left;\r
  pointer-events: none;\r
  transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);\r
}\r
.cg-ctabs[data-decoration='none'] .cg-ctabs__marker {\r
  box-shadow: none;\r
}\r
\r
/* Copy */\r
.cg-ctabs__copy {\r
  flex: none;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-width: 44px;\r
  min-height: 44px;\r
  margin-bottom: 4px;\r
  padding: 0 12px;\r
  border: 1px solid var(--ctabs-border);\r
  border-radius: 11px;\r
  background: transparent;\r
  color: var(--ctabs-muted);\r
  font: 500 13px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  cursor: pointer;\r
  transition: color 0.2s ease, border-color 0.2s ease;\r
}\r
.cg-ctabs__copy:hover {\r
  color: var(--ctabs-fg);\r
  border-color: color-mix(in oklab, var(--ctabs-accent) 60%, var(--ctabs-border));\r
}\r
.cg-ctabs__copy:focus-visible,\r
.cg-ctabs__scroller:focus-visible {\r
  outline: 2px solid var(--ctabs-focus);\r
  outline-offset: -2px;\r
}\r
.cg-ctabs__copy[data-state='copied'] {\r
  color: var(--ctabs-strong);\r
  border-color: var(--ctabs-strong);\r
}\r
.cg-ctabs__copy[data-state='failed'] {\r
  color: var(--ctabs-danger);\r
  border-color: var(--ctabs-danger);\r
}\r
.cg-ctabs__fail {\r
  margin: 0;\r
  padding: 10px 16px;\r
  border-bottom: 1px solid var(--ctabs-border);\r
  background: color-mix(in oklab, var(--ctabs-danger) 12%, var(--ctabs-bg));\r
  color: var(--ctabs-fg);\r
  font-size: 13px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ctabs__kbd {\r
  display: inline-block;\r
  padding: 1px 6px;\r
  border: 1px solid var(--ctabs-border);\r
  border-bottom-width: 2px;\r
  border-radius: 6px;\r
  background: var(--ctabs-bg);\r
  font: 500 12px/1.4 var(--ctabs-mono);\r
}\r
.cg-ctabs__empty {\r
  margin: 0;\r
  padding: 40px 16px;\r
  color: var(--ctabs-muted);\r
  font-size: 14px;\r
  text-align: center;\r
}\r
\r
/* Panel */\r
.cg-ctabs__meta {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  min-height: 38px;\r
  padding: 0 16px;\r
  background: var(--ctabs-code);\r
  border-bottom: 1px dashed var(--ctabs-border);\r
}\r
.cg-ctabs__file {\r
  flex: 1;\r
  min-width: 0;\r
  color: var(--ctabs-muted);\r
  font: 12.5px/1.4 var(--ctabs-mono);\r
  overflow-wrap: anywhere;\r
}\r
.cg-ctabs__lang {\r
  flex: none;\r
  padding: 3px 8px;\r
  border: 1px solid var(--ctabs-border);\r
  border-radius: 999px;\r
  color: var(--ctabs-muted);\r
  font: 600 10.5px/1.2 var(--ctabs-mono);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-ctabs__scroller {\r
  contain: inline-size;\r
  overflow: auto;\r
  overscroll-behavior-x: contain;\r
  background: var(--ctabs-code);\r
  font: 13.5px/1.7 var(--ctabs-mono);\r
  scrollbar-width: thin;\r
  border-radius: 0 0 17px 17px;\r
}\r
.cg-ctabs__grid {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  min-width: max-content;\r
  padding: 14px 0;\r
}\r
.cg-ctabs__grid[data-numbered] {\r
  grid-template-columns: auto minmax(0, 1fr);\r
}\r
.cg-ctabs__marks {\r
  position: absolute;\r
  inset: 14px 0 auto;\r
  pointer-events: none;\r
}\r
.cg-ctabs__mark {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  top: calc(var(--line) * 1lh);\r
  height: 1lh;\r
  background: color-mix(in oklab, var(--ctabs-accent) 14%, var(--ctabs-code));\r
  box-shadow: inset 3px 0 0 var(--ctabs-accent);\r
}\r
.cg-ctabs__gutter {\r
  position: sticky;\r
  left: 0;\r
  z-index: 2;\r
  display: flex;\r
  flex-direction: column;\r
  padding: 0 0 0 0;\r
  background: var(--ctabs-code);\r
  color: var(--ctabs-muted);\r
  text-align: right;\r
  user-select: none;\r
  -webkit-user-select: none;\r
}\r
.cg-ctabs__num {\r
  display: block;\r
  padding: 0 14px 0 18px;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-ctabs__num[data-hl] {\r
  background: color-mix(in oklab, var(--ctabs-accent) 14%, var(--ctabs-code));\r
  box-shadow: inset 3px 0 0 var(--ctabs-accent);\r
  color: var(--ctabs-fg);\r
}\r
.cg-ctabs__pre {\r
  position: relative;\r
  z-index: 1;\r
  margin: 0;\r
  padding: 0 24px 0 18px;\r
  font: inherit;\r
  white-space: pre;\r
  tab-size: 2;\r
}\r
.cg-ctabs__code {\r
  font: inherit;\r
  color: var(--ctabs-t-plain);\r
}\r
.cg-ctabs__code::selection,\r
.cg-ctabs__code *::selection {\r
  background: color-mix(in oklab, var(--ctabs-accent) 38%, transparent);\r
}\r
.cg-ctabs__tok[data-k='keyword'] { color: var(--ctabs-t-keyword); }\r
.cg-ctabs__tok[data-k='string'] { color: var(--ctabs-t-string); }\r
.cg-ctabs__tok[data-k='comment'] { color: var(--ctabs-t-comment); font-style: italic; }\r
.cg-ctabs__tok[data-k='number'] { color: var(--ctabs-t-number); }\r
.cg-ctabs__tok[data-k='fn'] { color: var(--ctabs-t-fn); }\r
.cg-ctabs__tok[data-k='type'] { color: var(--ctabs-t-type); }\r
.cg-ctabs__tok[data-k='prop'] { color: var(--ctabs-t-prop); }\r
.cg-ctabs__tok[data-k='punct'] { color: var(--ctabs-t-punct); }\r
\r
.cg-ctabs__sr {\r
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
  .cg-ctabs__marker,\r
  .cg-ctabs__tab,\r
  .cg-ctabs__copy {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-ctabs::before {\r
    display: none;\r
  }\r
  .cg-ctabs__marker {\r
    background: Highlight;\r
    box-shadow: none;\r
  }\r
  .cg-ctabs__tab[aria-selected='true'] {\r
    color: Highlight;\r
  }\r
  .cg-ctabs__mark {\r
    forced-color-adjust: none;\r
    background: transparent;\r
    border-block: 1px solid Highlight;\r
    box-shadow: inset 3px 0 0 Highlight;\r
  }\r
  .cg-ctabs__num[data-hl] {\r
    forced-color-adjust: none;\r
    background: Highlight;\r
    color: HighlightText;\r
    box-shadow: none;\r
  }\r
}\r
`;export{e as default};