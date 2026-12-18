var e=`.cg-chrev {\r
  --chrev-accent: var(--cg-accent, var(--chrev-accent-prop, #4cb8ff));\r
  --chrev-focus: var(--cg-focus, var(--chrev-s1));\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) auto;\r
  align-items: start;\r
  gap: 14px 16px;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  margin: 0;\r
  padding: clamp(16px, 4vw, 24px);\r
  isolation: isolate;\r
  overflow: hidden;\r
  border: 1px solid var(--chrev-border);\r
  border-radius: 20px;\r
  background: var(--chrev-bg);\r
  color: var(--chrev-fg);\r
  box-shadow: var(--chrev-shadow);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-chrev[data-theme='dark'] {\r
  --chrev-bg: var(--cg-card, #0a1622);\r
  --chrev-fg: var(--cg-card-fg, var(--cg-fg, #e6f0f8));\r
  --chrev-muted: var(--cg-muted, #8fa3b5);\r
  --chrev-border: var(--cg-border, #1b2c3c);\r
  --chrev-s1: var(--chrev-accent);\r
  --chrev-s2: #f2c14e;\r
  --chrev-s3: #ff8f7a;\r
  --chrev-shadow: 0 30px 70px -42px rgb(0 0 0 / 0.85);\r
  --chrev-glow: #f2c14e;\r
}\r
.cg-chrev[data-theme='light'] {\r
  --chrev-bg: var(--cg-card, #ffffff);\r
  --chrev-fg: var(--cg-card-fg, var(--cg-fg, #0d1b2a));\r
  --chrev-muted: var(--cg-muted, #55687a);\r
  --chrev-border: var(--cg-border, #dbe5ee);\r
  --chrev-s1: color-mix(in oklab, var(--chrev-accent) 62%, #001428);\r
  --chrev-s2: #8a6100;\r
  --chrev-s3: #b4402f;\r
  --chrev-shadow: 0 30px 70px -46px rgb(10 40 70 / 0.35);\r
  --chrev-glow: #f5b83d;\r
}\r
.cg-chrev::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    radial-gradient(60% 170px at 100% 0%, color-mix(in oklab, var(--chrev-glow) 16%, transparent), transparent 72%),\r
    radial-gradient(70% 220px at 0% 100%, color-mix(in oklab, var(--chrev-accent) 14%, transparent), transparent 75%);\r
  pointer-events: none;\r
}\r
.cg-chrev[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
/* Heading */\r
.cg-chrev__cap {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 10px;\r
  min-width: 0;\r
}\r
.cg-chrev__title {\r
  min-width: 0;\r
  font: 600 clamp(17px, 2.4vw, 20px) / 1.25 var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  letter-spacing: -0.01em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-chrev__note {\r
  padding: 4px 9px;\r
  border: 1px solid var(--chrev-border);\r
  border-radius: 999px;\r
  color: var(--chrev-muted);\r
  font-size: 11.5px;\r
  font-weight: 600;\r
  letter-spacing: 0.06em;\r
  line-height: 1.2;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-chrev__big {\r
  display: grid;\r
  justify-items: end;\r
  min-width: 0;\r
  text-align: right;\r
}\r
.cg-chrev__big-value {\r
  font: 700 clamp(22px, 4vw, 30px) / 1.05 var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: -0.02em;\r
}\r
.cg-chrev__big-label {\r
  margin-top: 4px;\r
  color: var(--chrev-muted);\r
  font-size: 12.5px;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Legend: line style, marker shape and name, never colour alone */\r
.cg-chrev__legend {\r
  grid-column: 1 / -1;\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px 18px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-chrev__key {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-width: 0;\r
  color: var(--chrev-fg);\r
  font-size: 13px;\r
  line-height: 1.3;\r
}\r
.cg-chrev__key-name {\r
  overflow-wrap: anywhere;\r
}\r
.cg-chrev__swatch {\r
  flex: none;\r
  overflow: visible;\r
}\r
\r
/* Plot frame */\r
.cg-chrev__frame {\r
  grid-column: 1 / -1;\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr);\r
  column-gap: 10px;\r
  min-width: 0;\r
}\r
.cg-chrev__yaxis {\r
  position: relative;\r
  height: var(--chrev-h);\r
  color: var(--chrev-muted);\r
  font-size: 11.5px;\r
  font-variant-numeric: tabular-nums;\r
  text-align: right;\r
}\r
.cg-chrev__sizer {\r
  display: block;\r
  visibility: hidden;\r
  height: 0;\r
  overflow: hidden;\r
  white-space: nowrap;\r
}\r
.cg-chrev__ytick {\r
  position: absolute;\r
  right: 0;\r
  transform: translateY(-50%);\r
  white-space: nowrap;\r
  line-height: 1;\r
}\r
.cg-chrev__plot {\r
  position: relative;\r
  height: var(--chrev-h);\r
  min-width: 0;\r
  border-radius: 8px;\r
  touch-action: pan-y;\r
  cursor: crosshair;\r
  outline: none;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
.cg-chrev__plot:focus-visible {\r
  outline: 2px solid var(--chrev-focus);\r
  outline-offset: 4px;\r
}\r
.cg-chrev__svg {\r
  display: block;\r
  width: 100%;\r
  overflow: visible;\r
}\r
.cg-chrev__empty {\r
  display: grid;\r
  place-items: center;\r
  height: var(--chrev-h);\r
  margin: 0;\r
  border: 1px dashed var(--chrev-border);\r
  border-radius: 12px;\r
  color: var(--chrev-muted);\r
  font-size: 14px;\r
}\r
\r
/* Marks */\r
.cg-chrev__grid {\r
  stroke: color-mix(in oklab, var(--chrev-fg) 11%, transparent);\r
  stroke-width: 1;\r
  stroke-dasharray: 2 5;\r
}\r
.cg-chrev__grid[data-zero] {\r
  stroke: color-mix(in oklab, var(--chrev-fg) 30%, transparent);\r
  stroke-dasharray: none;\r
}\r
.cg-chrev__stop-a {\r
  stop-color: var(--chrev-s1);\r
  stop-opacity: 0.42;\r
}\r
.cg-chrev__stop-b {\r
  stop-color: var(--chrev-s1);\r
  stop-opacity: 0;\r
}\r
.cg-chrev[data-decoration='none'] .cg-chrev__stop-a,\r
.cg-chrev[data-decoration='none'] .cg-chrev__stop-b {\r
  stop-opacity: 0.14;\r
}\r
.cg-chrev__line {\r
  fill: none;\r
  stroke: var(--c);\r
  stroke-width: 2.5;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
.cg-chrev__marker {\r
  fill: var(--chrev-bg);\r
  stroke: var(--c);\r
  stroke-width: 2;\r
}\r
.cg-chrev__bar,\r
.cg-chrev__key-bar {\r
  fill: var(--c);\r
  stroke: none;\r
  transform-box: fill-box;\r
  transform-origin: 50% 100%;\r
}\r
.cg-chrev__bar[data-neg] {\r
  transform-origin: 50% 0%;\r
}\r
.cg-chrev__bar[data-k='1'],\r
.cg-chrev__key-bar[data-k='1'] {\r
  stroke: var(--chrev-s2);\r
  stroke-width: 1.5;\r
}\r
.cg-chrev__bar[data-k='2'],\r
.cg-chrev__key-bar[data-k='2'] {\r
  fill: color-mix(in oklab, var(--chrev-s3) 18%, transparent);\r
  stroke: var(--chrev-s3);\r
  stroke-width: 1.5;\r
}\r
.cg-chrev__hatch-bg {\r
  fill: color-mix(in oklab, var(--chrev-s2) 16%, transparent);\r
}\r
.cg-chrev__hatch {\r
  stroke: var(--chrev-s2);\r
  stroke-width: 3;\r
}\r
.cg-chrev__band {\r
  fill: color-mix(in oklab, var(--chrev-fg) 7%, transparent);\r
}\r
.cg-chrev__cursor-line {\r
  stroke: color-mix(in oklab, var(--chrev-fg) 55%, transparent);\r
  stroke-width: 1;\r
}\r
.cg-chrev__dot {\r
  fill: var(--c);\r
  stroke: var(--chrev-bg);\r
  stroke-width: 2.5;\r
}\r
\r
/* Draw-in (armed by an effect, so the server shows the finished chart) */\r
.cg-chrev[data-anim] .cg-chrev__wipe {\r
  transform: scaleX(0);\r
}\r
.cg-chrev[data-anim='play'] .cg-chrev__wipe {\r
  transform: scaleX(1);\r
  transition: transform 1.5s cubic-bezier(0.5, 0.05, 0.25, 1);\r
}\r
.cg-chrev[data-anim] .cg-chrev__bar {\r
  transform: scaleY(0);\r
}\r
.cg-chrev[data-anim='play'] .cg-chrev__bar {\r
  transform: scaleY(1);\r
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0ms);\r
}\r
\r
/* Readout following the cursor */\r
.cg-chrev__tip {\r
  position: absolute;\r
  top: 2px;\r
  z-index: 2;\r
  display: grid;\r
  gap: 4px;\r
  box-sizing: border-box;\r
  width: max-content;\r
  max-width: min(240px, calc(50% - 14px));\r
  padding: 7px 10px;\r
  border: 1px solid var(--chrev-border);\r
  border-radius: 10px;\r
  background: color-mix(in oklab, var(--chrev-bg) 92%, var(--chrev-fg));\r
  box-shadow: 0 10px 24px -14px rgb(0 0 0 / 0.6);\r
  color: var(--chrev-fg);\r
  font-size: 12px;\r
  line-height: 1.3;\r
  pointer-events: none;\r
}\r
.cg-chrev__tip-label {\r
  font-weight: 700;\r
  overflow-wrap: anywhere;\r
}\r
.cg-chrev__tip-row {\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr) auto;\r
  align-items: center;\r
  gap: 6px;\r
}\r
.cg-chrev__tip-name {\r
  color: var(--chrev-muted);\r
  overflow-wrap: anywhere;\r
}\r
.cg-chrev__tip-value {\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-chrev__tip-key {\r
  width: 8px;\r
  height: 8px;\r
  border: 2px solid var(--c);\r
  border-radius: 50%;\r
  background: var(--c);\r
}\r
.cg-chrev__tip-key[data-k='1'] {\r
  border-radius: 1px;\r
}\r
.cg-chrev__tip-key[data-k='2'] {\r
  border-radius: 1px;\r
  background: transparent;\r
  transform: rotate(45deg) scale(0.85);\r
}\r
\r
/* X axis */\r
.cg-chrev__xaxis {\r
  position: relative;\r
  height: 28px;\r
  overflow: hidden;\r
  color: var(--chrev-muted);\r
  font-size: 11.5px;\r
}\r
.cg-chrev__xtick {\r
  position: absolute;\r
  top: 8px;\r
  transform: translateX(-50%);\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
  line-height: 1.3;\r
}\r
.cg-chrev__xtick[data-edge='start'] {\r
  transform: translateX(-14px);\r
}\r
.cg-chrev__xtick[data-edge='end'] {\r
  transform: translateX(calc(-100% + 14px));\r
}\r
.cg-chrev__xtick[data-on] {\r
  color: var(--chrev-fg);\r
  font-weight: 600;\r
}\r
\r
.cg-chrev__sr {\r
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
@media (max-width: 420px) {\r
  .cg-chrev {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .cg-chrev__big {\r
    justify-items: start;\r
    text-align: left;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-chrev[data-anim] .cg-chrev__wipe,\r
  .cg-chrev[data-anim] .cg-chrev__bar {\r
    transform: none;\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-chrev::before {\r
    display: none;\r
  }\r
  .cg-chrev__line,\r
  .cg-chrev__marker,\r
  .cg-chrev__hatch,\r
  .cg-chrev__bar,\r
  .cg-chrev__key-bar {\r
    stroke: CanvasText;\r
  }\r
  .cg-chrev__marker,\r
  .cg-chrev__hatch-bg,\r
  .cg-chrev__bar[data-k='2'],\r
.cg-chrev__key-bar[data-k='2'] {\r
    fill: Canvas;\r
  }\r
  .cg-chrev__bar[data-k='0'],\r
  .cg-chrev__key-bar[data-k='0'],\r
  .cg-chrev__dot {\r
    fill: CanvasText;\r
  }\r
  .cg-chrev__area {\r
    fill: none;\r
  }\r
  .cg-chrev__grid {\r
    stroke: GrayText;\r
  }\r
  .cg-chrev__cursor-line {\r
    stroke: Highlight;\r
    stroke-width: 2;\r
  }\r
  .cg-chrev__dot {\r
    stroke: Canvas;\r
  }\r
  .cg-chrev__tip {\r
    border-color: CanvasText;\r
  }\r
  .cg-chrev__tip-key {\r
    forced-color-adjust: none;\r
    border-color: CanvasText;\r
    background: CanvasText;\r
  }\r
  .cg-chrev__tip-key[data-k='2'] {\r
    background: Canvas;\r
  }\r
}\r
`;export{e as default};