var e=`.cg-lens {\r
  --lr-accent: var(--cg-accent, var(--lr-accent-prop, #b9a7ff));\r
  --lr-focus: var(--cg-focus, var(--lr-ui));\r
  --lr-glow: 0 22px 48px -12px rgba(6, 4, 18, 0.7), 0 0 46px 6px color-mix(in oklab, var(--lr-accent) 42%, transparent);\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  gap: 12px;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  padding: clamp(10px, 2.4vw, 18px);\r
  border: 1px solid var(--lr-line);\r
  border-radius: 26px;\r
  background: var(--lr-bg);\r
  color: var(--lr-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
}\r
.cg-lens[data-decoration='none'] {\r
  --lr-glow: 0 0 #0000;\r
}\r
.cg-lens[data-theme='dark'] {\r
  --lr-bg: var(--cg-bg, #100e1c);\r
  --lr-fg: var(--cg-fg, #ece9ff);\r
  --lr-muted: var(--cg-muted, #aaa4cc);\r
  --lr-line: var(--cg-border, rgba(236, 233, 255, 0.14));\r
  --lr-control: #7d76a3;\r
  --lr-ui: var(--lr-accent);\r
}\r
.cg-lens[data-theme='light'] {\r
  --lr-bg: var(--cg-bg, #f6f4fd);\r
  --lr-fg: var(--cg-fg, #18142c);\r
  --lr-muted: var(--cg-muted, #575170);\r
  --lr-line: var(--cg-border, rgba(24, 20, 44, 0.12));\r
  --lr-control: #827c9c;\r
  --lr-ui: color-mix(in oklab, var(--lr-accent) 45%, #140c2c);\r
}\r
\r
.cg-lens__stage {\r
  --lr-r: min(calc(var(--lr-d) / 2), 30cqi);\r
  --lr-ring: 0 0 0 2px rgba(255, 255, 255, 0.92), 0 0 0 3.5px rgba(12, 8, 28, 0.6);\r
  position: relative;\r
  container-type: inline-size;\r
  aspect-ratio: var(--lr-ratio, 3 / 2);\r
  width: 100%;\r
  overflow: hidden;\r
  overflow: clip;\r
  border-radius: 18px;\r
  background: #1c1830;\r
  cursor: crosshair;\r
  user-select: none;\r
  -webkit-user-select: none;\r
  -webkit-tap-highlight-color: transparent;\r
  touch-action: pan-y pinch-zoom;\r
  outline: none;\r
}\r
.cg-lens__stage:focus-visible {\r
  outline: 3px solid var(--lr-focus);\r
  outline-offset: 3px;\r
}\r
/* Focused or held: the lens rim turns to the accent. */\r
.cg-lens__stage:focus-visible,\r
.cg-lens__stage[data-dragging] {\r
  --lr-ring: 0 0 0 2px rgba(255, 255, 255, 0.95), 0 0 0 5px var(--lr-accent);\r
}\r
\r
.cg-lens__layer {\r
  position: absolute;\r
  inset: 0;\r
  pointer-events: none;\r
}\r
.cg-lens__img {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  -webkit-user-drag: none;\r
}\r
/* The lens: the second picture, cut to a circle around the lens centre. */\r
.cg-lens__reveal {\r
  clip-path: circle(var(--lr-r) at var(--lr-x, 50%) var(--lr-y, 50%));\r
}\r
.cg-lens__zoom {\r
  position: absolute;\r
  inset: 0;\r
  transform: scale(var(--lr-m, 1));\r
  transform-origin: var(--lr-x, 50%) var(--lr-y, 50%);\r
}\r
\r
/* A full-size track moved by the lens position (translate % = % of the picture). */\r
.cg-lens__track {\r
  position: absolute;\r
  inset: 0;\r
  pointer-events: none;\r
  transform: translate(var(--lr-x, 50%), var(--lr-y, 50%));\r
}\r
.cg-lens__rim {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  width: calc(var(--lr-r) * 2);\r
  height: calc(var(--lr-r) * 2);\r
  border-radius: 50%;\r
  transform: translate(-50%, -50%);\r
  pointer-events: auto;\r
  touch-action: none;\r
  cursor: inherit;\r
  box-shadow: var(--lr-ring), var(--lr-glow);\r
}\r
.cg-lens__rim::before,\r
.cg-lens__rim::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  border-radius: inherit;\r
  pointer-events: none;\r
}\r
/* Glass: a soft glare at the top left and a darker edge inside. */\r
.cg-lens__rim::before {\r
  background: radial-gradient(60% 45% at 32% 22%, rgba(255, 255, 255, 0.3), transparent 70%);\r
}\r
.cg-lens__rim::after {\r
  box-shadow:\r
    inset 0 0 0 1px color-mix(in oklab, var(--lr-accent) 70%, transparent),\r
    inset 0 0 26px rgba(8, 6, 22, 0.45);\r
}\r
.cg-lens[data-decoration='none'] .cg-lens__rim::before,\r
.cg-lens[data-decoration='none'] .cg-lens__rim::after {\r
  display: none;\r
}\r
\r
.cg-lens__badge {\r
  position: absolute;\r
  top: 12px;\r
  left: 12px;\r
  padding: 5px 10px;\r
  border-radius: 999px;\r
  background: rgba(14, 11, 28, 0.78);\r
  color: #f1eeff;\r
  font: 600 11px/1.2 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  letter-spacing: 0.1em;\r
  text-transform: uppercase;\r
  pointer-events: none;\r
}\r
\r
.cg-lens__bar {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 8px 16px;\r
  min-width: 0;\r
  padding: 0 4px;\r
}\r
.cg-lens__legend {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px 16px;\r
  min-width: 0;\r
  font-size: 14px;\r
  font-weight: 500;\r
}\r
.cg-lens__key {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-width: 0;\r
  overflow-wrap: anywhere;\r
}\r
.cg-lens__dot {\r
  flex: none;\r
  width: 12px;\r
  height: 12px;\r
  border: 2px solid var(--lr-control);\r
  border-radius: 50%;\r
}\r
.cg-lens__dot[data-reveal] {\r
  border-color: var(--lr-ui);\r
  background: var(--lr-ui);\r
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--lr-ui) 25%, transparent);\r
}\r
.cg-lens__size {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
  margin-left: auto;\r
}\r
.cg-lens__value {\r
  min-width: 5ch;\r
  color: var(--lr-muted);\r
  font: 500 13px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  text-align: center;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-lens__btn {\r
  display: grid;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  padding: 0;\r
  border: 1px solid var(--lr-control);\r
  border-radius: 50%;\r
  background: transparent;\r
  color: var(--lr-fg);\r
  cursor: pointer;\r
  transition: border-color 0.2s ease, background-color 0.2s ease;\r
}\r
.cg-lens__btn svg {\r
  width: 18px;\r
  height: 18px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 2;\r
  stroke-linecap: round;\r
}\r
.cg-lens__btn:hover {\r
  border-color: var(--lr-ui);\r
  background: color-mix(in oklab, var(--lr-ui) 14%, transparent);\r
}\r
.cg-lens__btn[aria-disabled='true'] {\r
  color: var(--lr-muted);\r
  border-style: dashed;\r
  background: transparent;\r
  cursor: not-allowed;\r
}\r
.cg-lens__btn:focus-visible {\r
  outline: 3px solid var(--lr-focus);\r
  outline-offset: 2px;\r
}\r
.cg-lens__hint {\r
  margin: 0;\r
  padding: 0 4px 2px;\r
  color: var(--lr-muted);\r
  font-size: 13px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-lens__sr {\r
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
  .cg-lens__btn {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-lens__stage:focus-visible {\r
    outline-color: Highlight;\r
    --lr-fc: Highlight;\r
  }\r
  .cg-lens__rim {\r
    border: 3px solid var(--lr-fc, CanvasText);\r
  }\r
  .cg-lens__rim::before,\r
  .cg-lens__rim::after {\r
    display: none;\r
  }\r
  .cg-lens__dot,\r
  .cg-lens__dot[data-reveal] {\r
    border-color: CanvasText;\r
    background: none;\r
    box-shadow: none;\r
  }\r
  .cg-lens__btn {\r
    border-color: ButtonText;\r
    color: ButtonText;\r
  }\r
  .cg-lens__btn[aria-disabled='true'] {\r
    border-color: GrayText;\r
    color: GrayText;\r
  }\r
}\r
`;export{e as default};