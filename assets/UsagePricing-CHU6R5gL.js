var e=`.cg-upr {\r
  --upr-accent: var(--cg-accent, var(--upr-accent-prop, #ff4f8b));\r
  --upr-focus: var(--cg-focus, var(--upr-strong));\r
  --upr-ink: var(--cg-ink, #1a0710);\r
  --upr-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  --upr-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  --upr-thumb: 26px;\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  container-type: inline-size;\r
  isolation: isolate;\r
  overflow: hidden;\r
  padding: clamp(20px, 5vw, 56px);\r
  border: 1px solid var(--upr-border);\r
  border-radius: 28px;\r
  background: var(--upr-bg);\r
  color: var(--upr-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-upr[data-theme='dark'] {\r
  --upr-bg: var(--cg-card, #140d11);\r
  --upr-fg: var(--cg-card-fg, var(--cg-fg, #f8eef3));\r
  --upr-muted: var(--cg-muted, #b8a5ae);\r
  --upr-border: var(--cg-border, #33242c);\r
  --upr-strong: var(--cg-accent-text, var(--upr-accent));\r
  --upr-panel: color-mix(in oklab, var(--upr-accent) 10%, var(--upr-bg));\r
  --upr-rail: color-mix(in oklab, var(--upr-fg) 48%, var(--upr-bg));\r
  --upr-btn: var(--upr-accent);\r
  --upr-btn-text: var(--upr-ink);\r
}\r
.cg-upr[data-theme='light'] {\r
  --upr-bg: var(--cg-card, #ffffff);\r
  --upr-fg: var(--cg-card-fg, var(--cg-fg, #22121a));\r
  --upr-muted: var(--cg-muted, #6c5862);\r
  --upr-border: var(--cg-border, #eedfe6);\r
  --upr-strong: var(--cg-accent-text, color-mix(in oklab, var(--upr-accent) 70%, #300012));\r
  --upr-panel: color-mix(in oklab, var(--upr-accent) 7%, var(--upr-bg));\r
  --upr-rail: color-mix(in oklab, var(--upr-fg) 45%, var(--upr-bg));\r
  --upr-btn: var(--upr-strong);\r
  --upr-btn-text: var(--cg-paper, #ffffff);\r
}\r
.cg-upr::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  background:\r
    radial-gradient(50% 60% at 100% 0%, color-mix(in oklab, var(--upr-accent) 20%, transparent), transparent 70%),\r
    radial-gradient(40% 50% at 0% 100%, color-mix(in oklab, var(--upr-accent) 9%, transparent), transparent 70%);\r
  pointer-events: none;\r
}\r
.cg-upr[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
/* Heading */\r
.cg-upr__head {\r
  display: grid;\r
  gap: 12px;\r
  max-width: 720px;\r
  margin-bottom: clamp(24px, 4vw, 40px);\r
}\r
.cg-upr__kicker {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 12px;\r
}\r
.cg-upr__eyebrow {\r
  color: var(--upr-strong);\r
  font: 600 12px/1.3 var(--upr-mono);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
}\r
.cg-upr__note {\r
  padding: 3px 10px;\r
  border: 1px solid var(--upr-border);\r
  border-radius: 999px;\r
  color: var(--upr-muted);\r
  font-size: 12px;\r
  line-height: 1.4;\r
}\r
.cg-upr__title {\r
  margin: 0;\r
  font-family: var(--upr-display);\r
  font-size: clamp(30px, 5.2cqi, 52px);\r
  font-weight: 650;\r
  line-height: 1.05;\r
  letter-spacing: -0.025em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__text {\r
  margin: 0;\r
  max-width: 58ch;\r
  color: var(--upr-muted);\r
  font-size: 16px;\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Layout */\r
.cg-upr__grid {\r
  display: grid;\r
  gap: 20px;\r
  align-items: start;\r
}\r
@container (min-width: 760px) {\r
  .cg-upr__grid {\r
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);\r
    gap: 28px;\r
  }\r
}\r
\r
/* Sliders */\r
.cg-upr__meters {\r
  display: grid;\r
  min-width: 0;\r
  padding: 8px clamp(16px, 3vw, 28px);\r
  border: 1px solid var(--upr-border);\r
  border-radius: 22px;\r
  background: color-mix(in oklab, var(--upr-bg) 80%, transparent);\r
}\r
.cg-upr__meter {\r
  display: grid;\r
  gap: 6px;\r
  min-width: 0;\r
  padding: 18px 0 16px;\r
}\r
.cg-upr__meter + .cg-upr__meter {\r
  border-top: 1px dashed var(--upr-border);\r
}\r
.cg-upr__meter-top {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 4px 16px;\r
}\r
.cg-upr__label {\r
  min-width: 0;\r
  font-size: 15px;\r
  font-weight: 600;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
  cursor: pointer;\r
}\r
.cg-upr__value {\r
  color: var(--upr-strong);\r
  font: 600 18px/1.3 var(--upr-mono);\r
  font-variant-numeric: tabular-nums;\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__track {\r
  position: relative;\r
}\r
.cg-upr__range {\r
  display: block;\r
  box-sizing: border-box;\r
  width: 100%;\r
  height: 44px;\r
  margin: 0;\r
  padding: 0;\r
  background: transparent;\r
  -webkit-appearance: none;\r
  appearance: none;\r
  cursor: pointer;\r
  touch-action: pan-y;\r
  border-radius: 12px;\r
}\r
.cg-upr__range::-webkit-slider-runnable-track {\r
  height: 8px;\r
  border-radius: 8px;\r
  background: linear-gradient(to right, var(--upr-strong) calc(var(--upr-thumb) / 2 + (100% - var(--upr-thumb)) * var(--upr-p)), var(--upr-rail) 0);\r
}\r
.cg-upr__range::-moz-range-track {\r
  height: 8px;\r
  border-radius: 8px;\r
  background: linear-gradient(to right, var(--upr-strong) calc(var(--upr-thumb) / 2 + (100% - var(--upr-thumb)) * var(--upr-p)), var(--upr-rail) 0);\r
}\r
.cg-upr__range::-webkit-slider-thumb {\r
  -webkit-appearance: none;\r
  appearance: none;\r
  box-sizing: border-box;\r
  width: var(--upr-thumb);\r
  height: var(--upr-thumb);\r
  margin-top: calc((8px - var(--upr-thumb)) / 2);\r
  border: 3px solid var(--upr-strong);\r
  border-radius: 50%;\r
  background: var(--upr-bg);\r
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--upr-accent) 18%, transparent);\r
  transition: transform 0.18s ease;\r
}\r
.cg-upr__range::-moz-range-thumb {\r
  box-sizing: border-box;\r
  width: var(--upr-thumb);\r
  height: var(--upr-thumb);\r
  border: 3px solid var(--upr-strong);\r
  border-radius: 50%;\r
  background: var(--upr-bg);\r
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--upr-accent) 18%, transparent);\r
  transition: transform 0.18s ease;\r
}\r
.cg-upr__range:active::-webkit-slider-thumb {\r
  transform: scale(1.12);\r
}\r
.cg-upr__range:active::-moz-range-thumb {\r
  transform: scale(1.12);\r
}\r
.cg-upr__range:focus {\r
  outline: none;\r
}\r
.cg-upr__range:focus-visible {\r
  outline: 2px solid var(--upr-focus);\r
  outline-offset: 2px;\r
}\r
.cg-upr__inc {\r
  position: absolute;\r
  top: 50%;\r
  left: calc(var(--upr-thumb) / 2 + (100% - var(--upr-thumb)) * var(--upr-inc));\r
  width: 2px;\r
  height: 18px;\r
  border-radius: 2px;\r
  background: var(--upr-fg);\r
  transform: translate(-50%, -50%);\r
  pointer-events: none;\r
}\r
.cg-upr__scale {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 4px 12px;\r
  color: var(--upr-muted);\r
  font-size: 12.5px;\r
  line-height: 1.4;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-upr__included {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  color: var(--upr-fg);\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__included::before {\r
  content: '';\r
  flex: none;\r
  width: 2px;\r
  height: 12px;\r
  border-radius: 2px;\r
  background: var(--upr-fg);\r
}\r
.cg-upr__empty {\r
  margin: 0;\r
  padding: 18px 0;\r
  color: var(--upr-muted);\r
  font-size: 14px;\r
}\r
\r
/* Estimate */\r
.cg-upr__quote {\r
  container-type: inline-size;\r
  display: grid;\r
  gap: 14px;\r
  min-width: 0;\r
  padding: clamp(20px, 3vw, 28px);\r
  border: 1px solid color-mix(in oklab, var(--upr-accent) 30%, var(--upr-border));\r
  border-radius: 22px;\r
  background: var(--upr-panel);\r
}\r
.cg-upr__quote-label {\r
  margin: 0;\r
  color: var(--upr-muted);\r
  font: 600 12px/1.3 var(--upr-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-upr__figure {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  gap: 4px 10px;\r
  margin: 0;\r
  min-width: 0;\r
}\r
.cg-upr__clip {\r
  position: relative;\r
  display: inline-block;\r
  max-width: 100%;\r
  overflow: visible clip;\r
  padding: 0.06em 0;\r
  font-family: var(--upr-display);\r
  font-size: clamp(40px, 15cqi, 76px);\r
  font-weight: 650;\r
  line-height: 1.02;\r
  letter-spacing: -0.035em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-upr__num {\r
  display: inline-block;\r
  max-width: 100%;\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__cur {\r
  margin-right: 0.04em;\r
  color: var(--upr-strong);\r
  font-size: 0.56em;\r
  vertical-align: 0.55em;\r
}\r
.cg-upr__ghost {\r
  position: absolute;\r
  top: 0.06em;\r
  left: 0;\r
  white-space: nowrap;\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
.cg-upr__per {\r
  color: var(--upr-muted);\r
  font-size: 15px;\r
}\r
.cg-upr__rec {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 12px;\r
  margin: 0;\r
}\r
.cg-upr__rec--none {\r
  color: var(--upr-muted);\r
  font-size: 15px;\r
  line-height: 1.5;\r
}\r
.cg-upr__badge {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 5px 12px 5px 9px;\r
  border-radius: 999px;\r
  background: var(--upr-btn);\r
  color: var(--upr-btn-text);\r
  font-size: 13px;\r
  font-weight: 650;\r
  line-height: 1.2;\r
}\r
.cg-upr__rec-name {\r
  min-width: 0;\r
  font-family: var(--upr-display);\r
  font-size: 24px;\r
  font-weight: 650;\r
  line-height: 1.2;\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__lines {\r
  display: grid;\r
  margin: 0;\r
}\r
.cg-upr__line {\r
  display: flex;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 12px;\r
  padding: 10px 0;\r
  border-top: 1px dashed color-mix(in oklab, var(--upr-accent) 26%, var(--upr-border));\r
}\r
.cg-upr__line dt {\r
  display: grid;\r
  gap: 2px;\r
  min-width: 0;\r
  font-size: 14.5px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__line small {\r
  color: var(--upr-muted);\r
  font-size: 12.5px;\r
}\r
.cg-upr__line dd {\r
  flex: none;\r
  margin: 0;\r
  font: 600 14.5px/1.4 var(--upr-mono);\r
  font-variant-numeric: tabular-nums;\r
  text-align: right;\r
}\r
.cg-upr__custom {\r
  margin: 0;\r
  color: var(--upr-muted);\r
  font-size: 15px;\r
  line-height: 1.5;\r
}\r
.cg-upr__cta {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 10px;\r
  box-sizing: border-box;\r
  width: 100%;\r
  min-height: 50px;\r
  padding: 10px 20px;\r
  border: 0;\r
  border-radius: 14px;\r
  background: var(--upr-btn);\r
  color: var(--upr-btn-text);\r
  font: inherit;\r
  font-size: 16px;\r
  font-weight: 650;\r
  text-align: center;\r
  text-decoration: none;\r
  overflow-wrap: anywhere;\r
  cursor: pointer;\r
}\r
.cg-upr__cta svg {\r
  flex: none;\r
  transition: transform 0.25s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-upr__cta:hover svg {\r
  transform: translateX(4px);\r
}\r
.cg-upr__cta:focus-visible {\r
  outline: 2px solid var(--upr-focus);\r
  outline-offset: 3px;\r
}\r
.cg-upr__fine {\r
  margin: 0;\r
  color: var(--upr-muted);\r
  font-size: 12.5px;\r
  line-height: 1.5;\r
}\r
\r
/* Every plan */\r
.cg-upr__ladder {\r
  margin-top: clamp(24px, 4vw, 36px);\r
}\r
.cg-upr__ladder-title {\r
  margin: 0 0 12px;\r
  color: var(--upr-muted);\r
  font: 600 12px/1.3 var(--upr-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-upr__plans {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
  border-top: 1px solid var(--upr-border);\r
}\r
.cg-upr__plan {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  min-width: 0;\r
  padding: 16px 16px 18px;\r
  border-bottom: 1px solid var(--upr-border);\r
}\r
.cg-upr__plan::before {\r
  content: '';\r
  position: absolute;\r
  top: -1px;\r
  left: 0;\r
  right: 0;\r
  height: 3px;\r
  background: var(--upr-strong);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
  transition: transform 0.4s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-upr__plan[data-best]::before {\r
  transform: scaleX(1);\r
}\r
.cg-upr__plan[data-best] {\r
  background: var(--upr-panel);\r
}\r
.cg-upr__plan-name {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 10px;\r
  font-size: 16px;\r
  font-weight: 650;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__plan-best {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
  color: var(--upr-strong);\r
  font-size: 12.5px;\r
  font-weight: 600;\r
}\r
.cg-upr__plan-desc {\r
  color: var(--upr-muted);\r
  font-size: 13.5px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__plan-price {\r
  margin-top: auto;\r
  padding-top: 6px;\r
  font: 600 18px/1.3 var(--upr-mono);\r
  font-variant-numeric: tabular-nums;\r
  overflow-wrap: anywhere;\r
}\r
.cg-upr__plan-price small {\r
  color: var(--upr-muted);\r
  font-size: 12.5px;\r
  font-weight: 500;\r
}\r
.cg-upr__plan-over {\r
  display: inline-flex;\r
  align-items: flex-start;\r
  gap: 6px;\r
  color: var(--upr-muted);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  font-size: 13.5px;\r
  font-weight: 500;\r
  line-height: 1.4;\r
}\r
.cg-upr__plan-over svg {\r
  flex: none;\r
  margin-top: 2px;\r
}\r
\r
.cg-upr__sr {\r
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
  .cg-upr__range::-webkit-slider-thumb {\r
    transition: none;\r
  }\r
  .cg-upr__range::-moz-range-thumb {\r
    transition: none;\r
  }\r
  .cg-upr__cta svg,\r
  .cg-upr__plan::before {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-upr::before {\r
    display: none;\r
  }\r
  .cg-upr__range::-webkit-slider-thumb {\r
    border-color: CanvasText;\r
    background: Canvas;\r
  }\r
  .cg-upr__range::-moz-range-thumb {\r
    border-color: CanvasText;\r
    background: Canvas;\r
  }\r
  .cg-upr__range::-webkit-slider-runnable-track {\r
    background: CanvasText;\r
  }\r
  .cg-upr__range::-moz-range-track {\r
    background: CanvasText;\r
  }\r
  .cg-upr__inc,\r
  .cg-upr__included::before,\r
  .cg-upr__plan::before {\r
    background: CanvasText;\r
  }\r
  .cg-upr__badge,\r
  .cg-upr__cta {\r
    border: 1px solid ButtonText;\r
  }\r
  .cg-upr__plan[data-best] {\r
    outline: 2px solid Highlight;\r
    outline-offset: -2px;\r
  }\r
}\r
\r
.cg-upr:has(.cg-upr__art){background:var(--upr-bg)}\r
.cg-upr__art{width:100%;height:auto;aspect-ratio:1;align-self:center;color:var(--upr-accent);order:-1}\r
.cg-upr__grid:has(canvas){align-items:center}\r
@container(min-width:850px){\r
.cg-upr__grid:has(canvas){grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr);gap:12px}\r
.cg-upr__art{order:0}\r
}\r
.cg-upr__grid:has(canvas) .cg-upr__quote{padding:20px}\r
.cg-upr__grid:has(canvas) .cg-upr__cta{transition:transform .45s cubic-bezier(.2,1.6,.4,1)}\r
.cg-upr__grid:has(canvas) .cg-upr__cta:hover{transform:translateY(-3px)}\r
@media(prefers-reduced-motion:reduce){.cg-upr__grid:has(canvas) .cg-upr__cta:hover{transform:none}}\r
.cg-upr__art{mask-image:radial-gradient(closest-side,#000 89%,transparent 100%)} @container(max-width:849px){.cg-upr__grid:has(canvas){grid-template-columns:1fr}}\r
`;export{e as default};