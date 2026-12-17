var e=`.cg-kanban {\r
  --kb-accent: var(--cg-accent, var(--kb-accent-prop, #93c79c));\r
  --kb-strong: color-mix(in oklab, var(--kb-accent) 50%, #0b2a16);\r
  --kb-focus: var(--cg-focus, var(--kb-ring));\r
  --kb-paper: var(--cg-paper, var(--kb-paper-default));\r
  --kb-ink: var(--cg-ink, #1e2a21);\r
  --kb-ink-muted: color-mix(in oklab, var(--kb-ink) 72%, var(--kb-paper));\r
  --kb-tag-bg: color-mix(in oklab, var(--kb-accent) 30%, var(--kb-paper));\r
  --kb-tag-fg: color-mix(in oklab, var(--kb-accent) 22%, #0b2014);\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  padding: clamp(14px, 3vw, 22px);\r
  isolation: isolate;\r
  border: 1px solid var(--kb-border);\r
  border-radius: 20px;\r
  background: var(--kb-bg);\r
  color: var(--kb-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-kanban[data-theme='dark'] {\r
  --kb-bg: var(--cg-card, #101814);\r
  --kb-fg: var(--cg-card-fg, var(--cg-fg, #e8efe6));\r
  --kb-muted: var(--cg-muted, #9fb0a2);\r
  --kb-border: var(--cg-border, #24332a);\r
  --kb-col: color-mix(in oklab, var(--kb-bg) 94%, var(--kb-fg));\r
  --kb-paper-default: #f1ead8;\r
  --kb-paper-edge: #d9cfb6;\r
  --kb-ring: var(--kb-accent);\r
  --kb-shadow: 0 1px 0 rgb(0 0 0 / 0.25), 0 10px 18px -12px rgb(0 0 0 / 0.7);\r
}\r
.cg-kanban[data-theme='light'] {\r
  --kb-bg: var(--cg-card, #f3f1e8);\r
  --kb-fg: var(--cg-card-fg, var(--cg-fg, #1d2a22));\r
  --kb-muted: var(--cg-muted, #566152);\r
  --kb-border: var(--cg-border, #d7dccd);\r
  --kb-col: color-mix(in oklab, var(--kb-bg) 93%, #5b6b4f);\r
  --kb-paper-default: #fffdf7;\r
  --kb-paper-edge: #ddd6c2;\r
  --kb-ring: var(--kb-strong);\r
  --kb-shadow: 0 1px 0 rgb(60 50 20 / 0.08), 0 10px 18px -14px rgb(40 50 30 / 0.45);\r
}\r
.cg-kanban::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    radial-gradient(55% 160px at 0% 0%, color-mix(in oklab, var(--kb-accent) 18%, transparent), transparent 75%),\r
    radial-gradient(40% 140px at 100% 100%, color-mix(in oklab, var(--kb-accent) 10%, transparent), transparent 75%);\r
  pointer-events: none;\r
}\r
.cg-kanban[data-decoration='none']::before {\r
  display: none;\r
}\r
.cg-kanban[data-dragging] {\r
  cursor: grabbing;\r
  user-select: none;\r
  -webkit-user-select: none;\r
}\r
\r
/* Header */\r
.cg-kanban__head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 10px;\r
  margin-bottom: 14px;\r
}\r
.cg-kanban__title {\r
  margin: 0;\r
  min-width: 0;\r
  font: 600 clamp(17px, 2.4vw, 20px) / 1.25 var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  letter-spacing: -0.01em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-kanban__note {\r
  padding: 4px 9px;\r
  border: 1px solid var(--kb-border);\r
  border-radius: 999px;\r
  color: var(--kb-muted);\r
  font-size: 11.5px;\r
  font-weight: 600;\r
  letter-spacing: 0.06em;\r
  line-height: 1.2;\r
  text-transform: uppercase;\r
}\r
.cg-kanban__hint {\r
  flex-basis: 100%;\r
  margin: 0;\r
  color: var(--kb-muted);\r
  font-size: 13px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-kanban__hint[data-on] {\r
  color: var(--kb-fg);\r
  font-weight: 600;\r
}\r
.cg-kanban__hint[data-on]::before {\r
  content: '';\r
  display: inline-block;\r
  width: 8px;\r
  height: 8px;\r
  margin-right: 8px;\r
  border-radius: 50%;\r
  background: var(--kb-accent);\r
  vertical-align: 0.05em;\r
}\r
\r
/* Board and columns */\r
.cg-kanban__board {\r
  contain: inline-size;\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 12px;\r
  min-width: 0;\r
  padding: 2px 2px 10px;\r
  overflow-x: auto;\r
  overscroll-behavior-x: contain;\r
  scrollbar-width: thin;\r
}\r
.cg-kanban__col {\r
  position: relative;\r
  flex: 0 0 min(288px, 86%);\r
  display: flex;\r
  flex-direction: column;\r
  box-sizing: border-box;\r
  min-width: 0;\r
  padding: 10px 6px 6px;\r
  border: 1px solid var(--kb-border);\r
  border-radius: 14px;\r
  background: var(--kb-col);\r
}\r
.cg-kanban__col-head {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 10px;\r
  padding: 0 8px 8px;\r
}\r
.cg-kanban__col-title {\r
  min-width: 0;\r
  font-size: 14px;\r
  font-weight: 700;\r
  letter-spacing: 0.01em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-kanban__count {\r
  flex: none;\r
  min-width: 26px;\r
  padding: 3px 8px;\r
  box-sizing: border-box;\r
  border-radius: 999px;\r
  background: color-mix(in oklab, var(--kb-fg) 9%, transparent);\r
  color: var(--kb-fg);\r
  font-size: 12px;\r
  font-weight: 700;\r
  font-variant-numeric: tabular-nums;\r
  line-height: 1.2;\r
  text-align: center;\r
}\r
.cg-kanban__list {\r
  display: grid;\r
  align-content: start;\r
  gap: 8px;\r
  max-height: var(--kb-list-h);\r
  margin: 0;\r
  padding: 5px;\r
  overflow-y: auto;\r
  list-style: none;\r
  scrollbar-width: thin;\r
}\r
.cg-kanban__item {\r
  display: block;\r
  min-width: 0;\r
}\r
.cg-kanban__item[data-gone] {\r
  display: none;\r
}\r
.cg-kanban__empty,\r
.cg-kanban__none {\r
  display: grid;\r
  place-items: center;\r
  min-height: 88px;\r
  margin: 0 5px 5px;\r
  padding: 12px;\r
  border: 2px dashed color-mix(in oklab, var(--kb-muted) 55%, transparent);\r
  border-radius: 10px;\r
  color: var(--kb-muted);\r
  font-size: 13px;\r
  text-align: center;\r
}\r
.cg-kanban__none {\r
  flex: 1;\r
  margin: 0;\r
}\r
\r
/* Paper cards */\r
.cg-kanban__card {\r
  display: grid;\r
  grid-template-columns: 22px minmax(0, 1fr);\r
  align-items: start;\r
  box-sizing: border-box;\r
  width: 100%;\r
  min-height: 56px;\r
  margin: 0;\r
  padding: 12px 12px 12px 4px;\r
  border: 1px solid var(--kb-paper-edge);\r
  border-radius: 10px;\r
  background-color: var(--kb-paper);\r
  background-image: linear-gradient(180deg, color-mix(in oklab, var(--kb-paper) 92%, #fff) 0%, transparent 40%);\r
  box-shadow: var(--kb-shadow);\r
  color: var(--kb-ink);\r
  font: inherit;\r
  text-align: left;\r
  cursor: grab;\r
  user-select: none;\r
  -webkit-user-select: none;\r
  -webkit-touch-callout: none;\r
  -webkit-tap-highlight-color: transparent;\r
  transition: transform 0.18s ease, box-shadow 0.18s ease;\r
}\r
.cg-kanban[data-decoration='none'] .cg-kanban__card {\r
  background-image: none;\r
}\r
.cg-kanban__card:hover {\r
  box-shadow: var(--kb-shadow), 0 0 0 1px color-mix(in oklab, var(--kb-accent) 60%, transparent);\r
}\r
.cg-kanban__card:focus-visible {\r
  outline: 2px solid var(--kb-focus);\r
  outline-offset: 2px;\r
}\r
.cg-kanban__card[data-held] {\r
  border-color: var(--kb-strong);\r
  box-shadow: inset 4px 0 0 var(--kb-strong), 0 16px 26px -14px rgb(0 0 0 / 0.65);\r
  transform: rotate(-1.2deg) translateY(-2px);\r
}\r
.cg-kanban__grip {\r
  display: grid;\r
  place-items: center;\r
  align-self: stretch;\r
  margin: -12px 0;\r
  padding: 12px 0;\r
  color: var(--kb-ink-muted);\r
  fill: currentColor;\r
  touch-action: none;\r
  cursor: grab;\r
}\r
.cg-kanban__body {\r
  display: grid;\r
  gap: 4px;\r
  min-width: 0;\r
}\r
.cg-kanban__card-title {\r
  font-size: 14.5px;\r
  font-weight: 600;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-kanban__card-note {\r
  color: var(--kb-ink-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
.cg-kanban__tag {\r
  justify-self: start;\r
  margin-top: 2px;\r
  padding: 2px 8px;\r
  border-radius: 999px;\r
  background: var(--kb-tag-bg);\r
  color: var(--kb-tag-fg);\r
  font-size: 11.5px;\r
  font-weight: 700;\r
  letter-spacing: 0.02em;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Drag */\r
.cg-kanban__ph {\r
  box-sizing: border-box;\r
  border: 2px dashed var(--kb-ring);\r
  border-radius: 10px;\r
  background: color-mix(in oklab, var(--kb-accent) 12%, transparent);\r
}\r
.cg-kanban__ghost {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  z-index: 20;\r
  pointer-events: none;\r
  will-change: transform;\r
}\r
.cg-kanban__card[data-ghost] {\r
  box-shadow: 0 24px 40px -18px rgb(0 0 0 / 0.7), 0 0 0 2px var(--kb-ring);\r
  cursor: grabbing;\r
}\r
\r
.cg-kanban__sr {\r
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
  .cg-kanban__card {\r
    transition: none;\r
  }\r
  .cg-kanban__card[data-held] {\r
    transform: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-kanban::before {\r
    display: none;\r
  }\r
  .cg-kanban__card {\r
    border-color: ButtonText;\r
  }\r
  .cg-kanban__card[data-held],\r
  .cg-kanban__ph {\r
    border-color: Highlight;\r
    border-width: 2px;\r
  }\r
  .cg-kanban__card[data-ghost] {\r
    border-color: Highlight;\r
  }\r
  .cg-kanban__tag,\r
  .cg-kanban__count {\r
    border: 1px solid CanvasText;\r
  }\r
}\r
`;export{e as default};