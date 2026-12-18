var e=`.cg-pxt {\r
  --pxt-accent: var(--cg-accent, var(--pxt-accent-prop, #38e1ff));\r
  --pxt-focus: var(--cg-focus, var(--pxt-accent));\r
  --pxt-font: var(--pxt-font-prop, var(--cg-font-display, 'Inter var', InterVariable, Inter, 'Roboto Flex', 'Segoe UI Variable Display', system-ui, sans-serif));\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  gap: 14px;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  container-type: inline-size;\r
  padding: clamp(18px, 4vw, 44px);\r
  border-radius: 22px;\r
  overflow: hidden;\r
  isolation: isolate;\r
  background: var(--pxt-bg);\r
  color: var(--pxt-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
  touch-action: pan-y pinch-zoom;\r
}\r
.cg-pxt[data-theme='dark'] {\r
  --pxt-bg: var(--cg-bg, #0a0e17);\r
  --pxt-fg: var(--cg-fg, #e8eef8);\r
  --pxt-muted: var(--cg-muted, #8e9bb0);\r
  --pxt-line: #5b6884;\r
  --pxt-hot: var(--pxt-accent);\r
  --pxt-halo: color-mix(in oklab, var(--pxt-accent) 55%, transparent);\r
  --pxt-glow: color-mix(in oklab, var(--pxt-accent) 20%, transparent);\r
}\r
.cg-pxt[data-theme='light'] {\r
  --pxt-bg: var(--cg-bg, #f3f6fa);\r
  --pxt-fg: var(--cg-fg, #111826);\r
  --pxt-muted: var(--cg-muted, #566072);\r
  --pxt-line: #7b8597;\r
  --pxt-hot: color-mix(in oklab, var(--pxt-accent) 52%, #000);\r
  --pxt-halo: transparent;\r
  --pxt-glow: color-mix(in oklab, var(--pxt-accent) 22%, transparent);\r
}\r
\r
/* Decoration: a soft glow that follows the pointer, and a faint corner wash. */\r
.cg-pxt::before,\r
.cg-pxt::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  pointer-events: none;\r
}\r
.cg-pxt::before {\r
  background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), var(--pxt-glow), transparent 70%);\r
  opacity: var(--glow, 0);\r
}\r
.cg-pxt::after {\r
  background: radial-gradient(60% 90% at 0% 100%, color-mix(in oklab, var(--pxt-accent) 8%, transparent), transparent 70%);\r
}\r
.cg-pxt[data-decoration='none']::before,\r
.cg-pxt[data-decoration='none']::after {\r
  display: none;\r
}\r
\r
.cg-pxt__title {\r
  margin: 0;\r
  min-width: 0;\r
  font-family: var(--pxt-font);\r
  font-size: var(--pxt-size-prop, clamp(2.25rem, 10.5cqi, 6.5rem));\r
  font-weight: var(--pxt-wmin);\r
  font-optical-sizing: auto;\r
  line-height: 1.06;\r
  letter-spacing: 0;\r
  color: var(--pxt-fg);\r
}\r
.cg-pxt__word {\r
  display: inline-flex;\r
  flex-wrap: wrap;\r
  max-width: 100%;\r
}\r
.cg-pxt__ch {\r
  position: relative;\r
  display: block;\r
}\r
/* Invisible copy at the boldest, widest state: it sizes the box, so letters never push each other. */\r
.cg-pxt__ghost {\r
  display: block;\r
  visibility: hidden;\r
  font-weight: var(--pxt-wmax);\r
  font-variation-settings: 'wght' var(--pxt-wmax), 'wdth' var(--pxt-smax);\r
  white-space: pre;\r
  user-select: none;\r
  -webkit-user-select: none;\r
}\r
.cg-pxt__glyph {\r
  position: absolute;\r
  inset: 0;\r
  display: block;\r
  text-align: center;\r
  white-space: pre;\r
  color: color-mix(in oklab, var(--pxt-hot) var(--pp, 0%), var(--pxt-fg));\r
  font-variation-settings: 'wght' var(--w, var(--pxt-wmin)), 'wdth' var(--s, 100);\r
  text-shadow: 0 0 0.32em color-mix(in oklab, var(--pxt-halo) var(--pp, 0%), transparent);\r
  transform-origin: 50% 78%;\r
}\r
.cg-pxt[data-decoration='none'] .cg-pxt__glyph {\r
  text-shadow: none;\r
}\r
/* Fonts without a wght axis: swell with scale, a hairline stroke and colour instead. */\r
.cg-pxt[data-mode='fallback'] .cg-pxt__glyph {\r
  transform: translateY(calc(var(--p, 0) * -0.045em)) scale(calc(1 + var(--p, 0) * 0.08));\r
  -webkit-text-stroke: calc(var(--p, 0) * 0.03em) currentColor;\r
}\r
\r
.cg-pxt__pause {\r
  justify-self: end;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 16px;\r
  border: 1px solid var(--pxt-line);\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--pxt-muted);\r
  font: 500 14px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  cursor: pointer;\r
  transition: color 0.2s ease, border-color 0.2s ease;\r
}\r
.cg-pxt__pause:hover {\r
  color: var(--pxt-fg);\r
  border-color: var(--pxt-hot);\r
}\r
.cg-pxt__pause:focus-visible {\r
  outline: 2px solid var(--pxt-focus);\r
  outline-offset: 2px;\r
}\r
\r
.cg-pxt__probe {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  visibility: hidden;\r
  pointer-events: none;\r
  white-space: nowrap;\r
  font-family: var(--pxt-font);\r
  font-size: 48px;\r
  font-weight: 400;\r
  line-height: 1;\r
}\r
.cg-pxt__sr {\r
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
  .cg-pxt[data-mode='fallback'] .cg-pxt__glyph {\r
    transform: none;\r
  }\r
  .cg-pxt__pause {\r
    visibility: hidden;\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-pxt::before,\r
  .cg-pxt::after {\r
    display: none;\r
  }\r
  .cg-pxt__glyph {\r
    color: CanvasText;\r
    text-shadow: none;\r
    -webkit-text-stroke: 0;\r
  }\r
  .cg-pxt__pause {\r
    border-color: ButtonText;\r
    color: ButtonText;\r
  }\r
}\r
`;export{e as default};