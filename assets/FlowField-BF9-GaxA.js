var e=`.cg-ffield {\r
  --ff-accent: var(--cg-accent, var(--ff-accent-prop, #9bf26b));\r
  --ff-focus: var(--cg-focus, var(--ff-accent));\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  overflow: hidden;\r
  isolation: isolate;\r
  color: var(--ff-fg);\r
  background:\r
    radial-gradient(80% 70% at 12% 8%, var(--ff-glow-1), transparent 70%),\r
    radial-gradient(70% 80% at 92% 100%, var(--ff-glow-2), transparent 70%),\r
    var(--ff-bg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: center;\r
}\r
.cg-ffield[data-theme='dark'] {\r
  --ff-bg: var(--cg-bg, #05110f);\r
  --ff-fg: var(--cg-fg, #effaf4);\r
  --ff-muted: var(--cg-muted, #bfd3cb);\r
  --ff-eyebrow: color-mix(in oklab, var(--ff-accent) 80%, #fff);\r
  --ff-glow-1: color-mix(in oklab, var(--ff-accent) 16%, transparent);\r
  --ff-glow-2: rgb(16 128 120 / 0.24);\r
}\r
.cg-ffield[data-theme='light'] {\r
  --ff-bg: var(--cg-bg, #f4f1e8);\r
  --ff-fg: var(--cg-fg, #10211d);\r
  --ff-muted: var(--cg-muted, #3d4f48);\r
  --ff-eyebrow: color-mix(in oklab, var(--ff-accent) 30%, #0c1d19);\r
  --ff-glow-1: color-mix(in oklab, var(--ff-accent) 14%, transparent);\r
  --ff-glow-2: rgb(30 80 120 / 0.1);\r
}\r
.cg-ffield[data-decoration='none'] {\r
  background: var(--ff-bg);\r
}\r
\r
.cg-ffield__canvas {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 0;\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  pointer-events: none;\r
}\r
\r
.cg-ffield__content {\r
  position: relative;\r
  z-index: 1;\r
  box-sizing: border-box;\r
  display: grid;\r
  place-items: center;\r
  min-width: 0;\r
  padding: clamp(40px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(72px, 9vw, 104px);\r
}\r
.cg-ffield__content::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  background: radial-gradient(\r
    max(64%, 360px) max(60%, 280px) at 50% 50%,\r
    color-mix(in srgb, var(--ff-bg) 90%, transparent) 0%,\r
    color-mix(in srgb, var(--ff-bg) 82%, transparent) 45%,\r
    color-mix(in srgb, var(--ff-bg) 45%, transparent) 75%,\r
    transparent 100%\r
  );\r
  pointer-events: none;\r
}\r
.cg-ffield[data-scrim='off'] .cg-ffield__content::before {\r
  display: none;\r
}\r
\r
.cg-ffield__copy {\r
  max-width: 680px;\r
  min-width: 0;\r
  text-shadow: 0 1px 16px var(--ff-bg);\r
}\r
.cg-ffield__eyebrow {\r
  margin: 0 0 14px;\r
  color: var(--ff-eyebrow);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.18em;\r
  line-height: 1.4;\r
  text-transform: uppercase;\r
}\r
.cg-ffield__title {\r
  margin: 0;\r
  color: var(--ff-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(30px, 5.2vw, 60px);\r
  font-weight: 650;\r
  letter-spacing: -0.02em;\r
  line-height: 1.06;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ffield__text {\r
  max-width: 56ch;\r
  margin: 18px auto 0;\r
  color: var(--ff-muted);\r
  font-size: clamp(15px, 1.7vw, 18px);\r
  line-height: 1.6;\r
  text-wrap: pretty;\r
  overflow-wrap: anywhere;\r
}\r
\r
.cg-ffield__pause {\r
  position: absolute;\r
  right: 12px;\r
  bottom: 12px;\r
  z-index: 2;\r
  display: grid;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  padding: 0;\r
  border: 1px solid color-mix(in oklab, var(--ff-fg) 55%, var(--ff-bg));\r
  border-radius: 999px;\r
  background: color-mix(in srgb, var(--ff-bg) 80%, transparent);\r
  color: var(--ff-fg);\r
  cursor: pointer;\r
  transition: border-color 0.2s ease, background-color 0.2s ease;\r
}\r
.cg-ffield__pause:hover {\r
  border-color: var(--ff-accent);\r
}\r
.cg-ffield__pause[aria-pressed='true'] {\r
  border-color: var(--ff-eyebrow);\r
  color: var(--ff-eyebrow);\r
}\r
.cg-ffield__pause:focus-visible {\r
  outline: 2px solid var(--ff-focus);\r
  outline-offset: 2px;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-ffield__pause {\r
    display: none;\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-ffield {\r
    background: Canvas;\r
    color: CanvasText;\r
  }\r
  .cg-ffield__canvas,\r
  .cg-ffield__content::before {\r
    display: none;\r
  }\r
  .cg-ffield__eyebrow,\r
  .cg-ffield__title,\r
  .cg-ffield__text {\r
    color: CanvasText;\r
  }\r
  .cg-ffield__pause,\r
  .cg-ffield__pause[aria-pressed='true'] {\r
    border-color: ButtonText;\r
    background: ButtonFace;\r
    color: ButtonText;\r
  }\r
}\r
`;export{e as default};