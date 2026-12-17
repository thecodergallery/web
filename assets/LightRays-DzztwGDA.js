var e=`.cg-lrays {\r
  --lr-accent: var(--cg-accent, var(--lr-accent-prop, #ffc56b));\r
  --lr-focus: var(--cg-focus, var(--lr-accent));\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  overflow: hidden;\r
  isolation: isolate;\r
  container-type: inline-size;\r
  color: var(--lr-fg);\r
  background: linear-gradient(180deg, var(--lr-sky-top) 0%, var(--lr-bg) 62%, var(--lr-sky-low) 100%);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: center;\r
}\r
.cg-lrays[data-theme='dark'] {\r
  --lr-bg: var(--cg-bg, #0a0f26);\r
  --lr-fg: var(--cg-fg, #fdf7ea);\r
  --lr-muted: var(--cg-muted, #d3d5e6);\r
  --lr-sky-top: color-mix(in oklab, var(--lr-bg) 70%, #3b3f8e);\r
  --lr-sky-low: color-mix(in oklab, var(--lr-bg) 80%, #000);\r
  --lr-ray: color-mix(in oklab, var(--lr-accent) 88%, #fff);\r
  --lr-ray-soft: color-mix(in oklab, var(--lr-accent) 55%, #ffb3c4);\r
  --lr-eyebrow: color-mix(in oklab, var(--lr-accent) 82%, #fff);\r
  --lr-grain: 0.045;\r
}\r
.cg-lrays[data-theme='light'] {\r
  --lr-bg: var(--cg-bg, #eef1f8);\r
  --lr-fg: var(--cg-fg, #121833);\r
  --lr-muted: var(--cg-muted, #3c4466);\r
  --lr-sky-top: color-mix(in oklab, var(--lr-bg) 68%, #7b8dc4);\r
  --lr-sky-low: var(--lr-bg);\r
  --lr-ray: color-mix(in oklab, var(--lr-accent) 45%, #fff);\r
  --lr-ray-soft: color-mix(in oklab, var(--lr-accent) 22%, #fff);\r
  --lr-eyebrow: color-mix(in oklab, var(--lr-accent) 32%, #1a1030);\r
  --lr-grain: 0.05;\r
}\r
.cg-lrays[data-decoration='none'] {\r
  background: var(--lr-bg);\r
}\r
\r
/* Rays: conic gradients, already soft, faded with distance by a static mask. */\r
.cg-lrays__rays {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 0;\r
  overflow: hidden;\r
  pointer-events: none;\r
  -webkit-mask-image: radial-gradient(farthest-corner at var(--lr-ox) var(--lr-oy), #000 0%, rgb(0 0 0 / 0.55) 38%, transparent 84%);\r
  mask-image: radial-gradient(farthest-corner at var(--lr-ox) var(--lr-oy), #000 0%, rgb(0 0 0 / 0.55) 38%, transparent 84%);\r
}\r
.cg-lrays[data-source='heading'] .cg-lrays__rays {\r
  -webkit-mask-image: radial-gradient(farthest-corner at var(--lr-ox) var(--lr-oy), rgb(0 0 0 / 0.3) 0%, #000 20%, rgb(0 0 0 / 0.5) 52%, transparent 88%);\r
  mask-image: radial-gradient(farthest-corner at var(--lr-ox) var(--lr-oy), rgb(0 0 0 / 0.3) 0%, #000 20%, rgb(0 0 0 / 0.5) 52%, transparent 88%);\r
}\r
.cg-lrays__layer {\r
  position: absolute;\r
  inset: -15%;\r
  background-repeat: no-repeat;\r
  will-change: transform, opacity;\r
}\r
@container (width < 640px) {\r
  .cg-lrays__layer[data-extra] {\r
    display: none;\r
  }\r
}\r
\r
.cg-lrays__glow {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 0;\r
  background: radial-gradient(\r
    circle at var(--lr-ox) var(--lr-oy),\r
    color-mix(in srgb, var(--lr-ray) 50%, transparent) 0%,\r
    color-mix(in srgb, var(--lr-ray) 16%, transparent) 16%,\r
    transparent 46%\r
  );\r
  pointer-events: none;\r
}\r
.cg-lrays[data-decoration='none'] .cg-lrays__glow {\r
  display: none;\r
}\r
\r
.cg-lrays__motes {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 0;\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  pointer-events: none;\r
}\r
\r
/* Grain: a still noise layer that dithers the soft gradients so they never band. */\r
.cg-lrays__grain {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 0;\r
  width: 100%;\r
  height: 100%;\r
  opacity: var(--lr-grain);\r
  pointer-events: none;\r
}\r
\r
.cg-lrays__content {\r
  position: relative;\r
  z-index: 1;\r
  box-sizing: border-box;\r
  display: grid;\r
  place-items: center;\r
  min-width: 0;\r
  padding: clamp(40px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(72px, 9vw, 104px);\r
}\r
.cg-lrays__content::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  background: radial-gradient(\r
    max(60%, 340px) max(55%, 260px) at 50% 52%,\r
    color-mix(in srgb, var(--lr-bg) 84%, transparent) 0%,\r
    color-mix(in srgb, var(--lr-bg) 74%, transparent) 45%,\r
    color-mix(in srgb, var(--lr-bg) 38%, transparent) 75%,\r
    transparent 100%\r
  );\r
  pointer-events: none;\r
}\r
.cg-lrays[data-scrim='off'] .cg-lrays__content::before {\r
  display: none;\r
}\r
\r
.cg-lrays__copy {\r
  max-width: 680px;\r
  min-width: 0;\r
  text-shadow: 0 1px 16px var(--lr-bg);\r
}\r
.cg-lrays__eyebrow {\r
  margin: 0 0 14px;\r
  color: var(--lr-eyebrow);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.18em;\r
  line-height: 1.4;\r
  text-transform: uppercase;\r
}\r
.cg-lrays__title {\r
  margin: 0;\r
  color: var(--lr-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(30px, 5.2vw, 60px);\r
  font-weight: 650;\r
  letter-spacing: -0.02em;\r
  line-height: 1.06;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-lrays__text {\r
  max-width: 56ch;\r
  margin: 18px auto 0;\r
  color: var(--lr-muted);\r
  font-size: clamp(15px, 1.7vw, 18px);\r
  line-height: 1.6;\r
  text-wrap: pretty;\r
  overflow-wrap: anywhere;\r
}\r
\r
.cg-lrays__pause {\r
  position: absolute;\r
  right: 12px;\r
  bottom: 12px;\r
  z-index: 2;\r
  display: grid;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  padding: 0;\r
  border: 1px solid color-mix(in oklab, var(--lr-fg) 55%, var(--lr-bg));\r
  border-radius: 999px;\r
  background: color-mix(in srgb, var(--lr-bg) 80%, transparent);\r
  color: var(--lr-fg);\r
  cursor: pointer;\r
  transition: border-color 0.2s ease, background-color 0.2s ease;\r
}\r
.cg-lrays__pause:hover {\r
  border-color: var(--lr-accent);\r
}\r
.cg-lrays__pause[aria-pressed='true'] {\r
  border-color: var(--lr-eyebrow);\r
  color: var(--lr-eyebrow);\r
}\r
.cg-lrays__pause:focus-visible {\r
  outline: 2px solid var(--lr-focus);\r
  outline-offset: 2px;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-lrays__pause {\r
    display: none;\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-lrays {\r
    background: Canvas;\r
    color: CanvasText;\r
  }\r
  .cg-lrays__rays,\r
  .cg-lrays__glow,\r
  .cg-lrays__motes,\r
  .cg-lrays__grain,\r
  .cg-lrays__content::before {\r
    display: none;\r
  }\r
  .cg-lrays__eyebrow,\r
  .cg-lrays__title,\r
  .cg-lrays__text {\r
    color: CanvasText;\r
  }\r
  .cg-lrays__pause,\r
  .cg-lrays__pause[aria-pressed='true'] {\r
    border-color: ButtonText;\r
    background: ButtonFace;\r
    color: ButtonText;\r
  }\r
}\r
`;export{e as default};