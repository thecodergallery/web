var e=`.cg-gr {\r
  --gr-accent: var(--cg-accent, var(--gr-accent-prop, #e66bff));\r
  --gr-focus: var(--cg-focus, var(--gr-accent));\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  align-content: center;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  padding: clamp(48px, 8vw, 112px) clamp(20px, 5vw, 64px);\r
  overflow: hidden;\r
  isolation: isolate;\r
  container-type: inline-size;\r
  color: var(--gr-fg);\r
  background:\r
    radial-gradient(60% 55% at 78% 45%, var(--gr-glow), transparent 70%),\r
    radial-gradient(50% 60% at 0% 100%, var(--gr-glow-2), transparent 70%),\r
    var(--gr-bg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
}\r
.cg-gr[data-theme='dark'] {\r
  --gr-bg: var(--cg-bg, #0b0710);\r
  --gr-fg: var(--cg-fg, #f6eefa);\r
  --gr-muted: var(--cg-muted, #c4b4cd);\r
  --gr-line: var(--cg-border, rgb(246 238 250 / 0.14));\r
  --gr-strong: color-mix(in oklab, var(--gr-accent) 78%, #fff);\r
  --gr-glow: color-mix(in oklab, var(--gr-accent) 18%, transparent);\r
  --gr-glow-2: rgb(90 40 140 / 0.22);\r
  --gr-sphere: color-mix(in oklab, var(--gr-accent) 14%, var(--gr-bg));\r
  --gr-hover: color-mix(in oklab, var(--gr-accent) 14%, transparent);\r
}\r
.cg-gr[data-theme='light'] {\r
  --gr-bg: var(--cg-bg, #f8f4f9);\r
  --gr-fg: var(--cg-fg, #1c0c22);\r
  --gr-muted: var(--cg-muted, #54435c);\r
  --gr-line: var(--cg-border, rgb(28 12 34 / 0.14));\r
  --gr-strong: color-mix(in oklab, var(--gr-accent) 42%, #1c0c22);\r
  --gr-glow: color-mix(in oklab, var(--gr-accent) 16%, transparent);\r
  --gr-glow-2: rgb(200 120 220 / 0.12);\r
  --gr-sphere: color-mix(in oklab, var(--gr-accent) 10%, #fff);\r
  --gr-hover: color-mix(in oklab, var(--gr-accent) 12%, transparent);\r
}\r
.cg-gr[data-decoration='none'] {\r
  background: var(--gr-bg);\r
}\r
\r
.cg-gr__inner {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  grid-template-areas: 'copy' 'globe' 'lists';\r
  gap: clamp(28px, 4vw, 48px) clamp(32px, 5vw, 72px);\r
  width: 100%;\r
  max-width: 1200px;\r
  min-width: 0;\r
  margin: 0 auto;\r
}\r
@container (min-width: 860px) {\r
  .cg-gr__inner {\r
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);\r
    grid-template-areas: 'copy globe' 'lists globe';\r
    align-items: start;\r
  }\r
  .cg-gr__globe {\r
    align-self: center;\r
  }\r
}\r
\r
.cg-gr__copy {\r
  grid-area: copy;\r
  min-width: 0;\r
}\r
.cg-gr__eyebrow {\r
  margin: 0 0 14px;\r
  color: var(--gr-strong);\r
  font-size: 12px;\r
  font-weight: 650;\r
  letter-spacing: 0.2em;\r
  line-height: 1.4;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-gr__title {\r
  margin: 0;\r
  color: var(--gr-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(32px, 5vw, 58px);\r
  font-weight: 640;\r
  letter-spacing: -0.025em;\r
  line-height: 1.04;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-gr__text {\r
  max-width: 52ch;\r
  margin: 18px 0 0;\r
  color: var(--gr-muted);\r
  font-size: clamp(15px, 1.6vw, 18px);\r
  line-height: 1.6;\r
  text-wrap: pretty;\r
  overflow-wrap: anywhere;\r
}\r
\r
.cg-gr__globe {\r
  position: relative;\r
  grid-area: globe;\r
  min-width: 0;\r
}\r
.cg-gr__stage {\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 620px;\r
  aspect-ratio: 1 / 1;\r
  margin: 0 auto;\r
  border-radius: 50%;\r
  cursor: grab;\r
  touch-action: pan-y;\r
  user-select: none;\r
  -webkit-user-select: none;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
.cg-gr[data-dragging] .cg-gr__stage {\r
  cursor: grabbing;\r
}\r
/* The sphere itself: shows before the canvas draws, and stays as its shading. */\r
.cg-gr__stage::before {\r
  content: '';\r
  position: absolute;\r
  inset: 8%;\r
  border-radius: 50%;\r
  background: radial-gradient(circle at 34% 28%, var(--gr-sphere), var(--gr-bg) 72%);\r
  box-shadow:\r
    inset 0 0 0 1px color-mix(in oklab, var(--gr-accent) 28%, transparent),\r
    0 0 90px color-mix(in oklab, var(--gr-accent) 22%, transparent);\r
  pointer-events: none;\r
}\r
/* A soft dotted texture until the canvas takes over. */\r
.cg-gr__stage::after {\r
  content: '';\r
  position: absolute;\r
  inset: 8%;\r
  border-radius: 50%;\r
  background: radial-gradient(circle, color-mix(in oklab, var(--gr-accent) 45%, transparent) 1px, transparent 1.6px) 0 0 / 10px 10px;\r
  -webkit-mask: radial-gradient(circle at 50% 50%, #000 40%, transparent 72%);\r
  mask: radial-gradient(circle at 50% 50%, #000 40%, transparent 72%);\r
  opacity: 0.55;\r
  pointer-events: none;\r
}\r
.cg-gr[data-ready] .cg-gr__stage::after {\r
  display: none;\r
}\r
.cg-gr[data-decoration='none'] .cg-gr__stage::before {\r
  background: transparent;\r
  box-shadow: inset 0 0 0 1px var(--gr-line);\r
}\r
.cg-gr__stage:focus-visible {\r
  outline: 2px solid var(--gr-focus);\r
  outline-offset: -2px;\r
}\r
.cg-gr__canvas {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 1;\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  pointer-events: none;\r
}\r
.cg-gr__hint {\r
  max-width: 44ch;\r
  margin: 12px auto 0;\r
  padding-right: 52px;\r
  padding-left: 52px;\r
  color: var(--gr-muted);\r
  font-size: 13px;\r
  line-height: 1.5;\r
  text-align: center;\r
  overflow-wrap: anywhere;\r
}\r
.cg-gr__pause {\r
  box-sizing: border-box;\r
  position: absolute;\r
  right: 0;\r
  bottom: 0;\r
  z-index: 2;\r
  display: grid;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  padding: 0;\r
  border: 1px solid color-mix(in oklab, var(--gr-fg) 50%, var(--gr-bg));\r
  border-radius: 999px;\r
  background: color-mix(in srgb, var(--gr-bg) 82%, transparent);\r
  color: var(--gr-fg);\r
  cursor: pointer;\r
  transition: border-color 0.2s ease, color 0.2s ease;\r
}\r
.cg-gr__pause:hover {\r
  border-color: var(--gr-strong);\r
}\r
.cg-gr__pause[aria-pressed='true'] {\r
  border-color: var(--gr-strong);\r
  color: var(--gr-strong);\r
}\r
.cg-gr__pause:focus-visible {\r
  outline: 2px solid var(--gr-focus);\r
  outline-offset: 2px;\r
}\r
\r
.cg-gr__lists {\r
  display: grid;\r
  gap: 24px;\r
  grid-area: lists;\r
  min-width: 0;\r
}\r
.cg-gr__block {\r
  min-width: 0;\r
}\r
.cg-gr__label {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 10px;\r
  margin: 0 0 10px;\r
  padding-bottom: 10px;\r
  border-bottom: 1px solid var(--gr-line);\r
  color: var(--gr-fg);\r
  font-size: 13px;\r
  font-weight: 650;\r
  letter-spacing: 0.12em;\r
  line-height: 1.4;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-gr__count {\r
  color: var(--gr-muted);\r
  font-variant-numeric: tabular-nums;\r
  font-weight: 500;\r
  letter-spacing: 0;\r
}\r
.cg-gr__cities {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 190px), 1fr));\r
  gap: 2px 8px;\r
  max-height: 26rem;\r
  margin: 0;\r
  padding: 2px;\r
  overflow-y: auto;\r
  contain: inline-size;\r
  list-style: none;\r
}\r
.cg-gr__city {\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr);\r
  align-items: center;\r
  column-gap: 10px;\r
  width: 100%;\r
  min-height: 44px;\r
  padding: 7px 10px;\r
  border: 1px solid transparent;\r
  border-radius: 12px;\r
  background: transparent;\r
  color: var(--gr-fg);\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: background-color 0.2s ease, border-color 0.2s ease;\r
}\r
.cg-gr__city:hover,\r
.cg-gr__city[data-on] {\r
  border-color: color-mix(in oklab, var(--gr-accent) 45%, transparent);\r
  background: var(--gr-hover);\r
}\r
.cg-gr__city[aria-pressed='true'] {\r
  border-color: var(--gr-strong);\r
}\r
.cg-gr__city:focus-visible {\r
  outline: 2px solid var(--gr-focus);\r
  outline-offset: 1px;\r
}\r
.cg-gr__dot {\r
  box-sizing: content-box;\r
  grid-row: span 2;\r
  width: 9px;\r
  height: 9px;\r
  border: 2px solid var(--gr-strong);\r
  border-radius: 50%;\r
  transition: background-color 0.2s ease;\r
}\r
.cg-gr__city[data-on] .cg-gr__dot,\r
.cg-gr__city[aria-pressed='true'] .cg-gr__dot {\r
  background: var(--gr-strong);\r
}\r
.cg-gr__name {\r
  font-size: 15px;\r
  font-weight: 600;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
.cg-gr__meta {\r
  color: var(--gr-muted);\r
  font-size: 12.5px;\r
  font-variant-numeric: tabular-nums;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
.cg-gr__routes {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-gr__route {\r
  display: inline-flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  gap: 6px;\r
  max-width: 100%;\r
  padding: 6px 12px;\r
  border: 1px solid var(--gr-line);\r
  border-radius: 999px;\r
  color: var(--gr-fg);\r
  font-size: 13.5px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
.cg-gr__arrow {\r
  color: var(--gr-strong);\r
}\r
.cg-gr__empty,\r
.cg-gr__note {\r
  margin: 0;\r
  color: var(--gr-muted);\r
  font-size: 13px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-gr__sr {\r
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
  .cg-gr__pause {\r
    display: none;\r
  }\r
  .cg-gr__city,\r
  .cg-gr__dot,\r
  .cg-gr__pause {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-gr {\r
    background: Canvas;\r
    color: CanvasText;\r
  }\r
  .cg-gr__stage::before {\r
    background: Canvas;\r
    box-shadow: none;\r
    border: 1px solid CanvasText;\r
  }\r
  .cg-gr__stage::after {\r
    display: none;\r
  }\r
  .cg-gr__eyebrow,\r
  .cg-gr__title,\r
  .cg-gr__text,\r
  .cg-gr__hint,\r
  .cg-gr__label,\r
  .cg-gr__count,\r
  .cg-gr__meta,\r
  .cg-gr__route,\r
  .cg-gr__arrow,\r
  .cg-gr__empty,\r
  .cg-gr__note {\r
    color: CanvasText;\r
  }\r
  .cg-gr__city {\r
    border-color: ButtonText;\r
    color: ButtonText;\r
  }\r
  .cg-gr__city:hover,\r
  .cg-gr__city[data-on],\r
  .cg-gr__city[aria-pressed='true'] {\r
    border-color: Highlight;\r
    background: Canvas;\r
  }\r
  .cg-gr__dot {\r
    border-color: ButtonText;\r
  }\r
  .cg-gr__city[data-on] .cg-gr__dot,\r
  .cg-gr__city[aria-pressed='true'] .cg-gr__dot {\r
    background: Highlight;\r
  }\r
  .cg-gr__pause,\r
  .cg-gr__pause[aria-pressed='true'] {\r
    border-color: ButtonText;\r
    background: ButtonFace;\r
    color: ButtonText;\r
  }\r
}\r
`;export{e as default};