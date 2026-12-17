var e=`.cg-mrt {\r
  --mrt-accent: var(--cg-accent, var(--mrt-accent-prop, #ff8a5b));\r
  --mrt-focus: var(--cg-focus, var(--mrt-accent));\r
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
  background: var(--mrt-bg);\r
  color: var(--mrt-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
/* Every stop below is at least 4.5:1 against the theme background (and the glow over it). */\r
.cg-mrt[data-theme='dark'] {\r
  --mrt-bg: var(--cg-bg, #120c18);\r
  --mrt-fg: var(--cg-fg, #efe7f5);\r
  --mrt-muted: var(--cg-muted, #a597b5);\r
  --mrt-line: #6a5d7a;\r
  --mrt-c1: var(--mrt-accent);\r
  --mrt-c2: color-mix(in oklab, var(--mrt-accent) 45%, #ffd36b);\r
  --mrt-c3: color-mix(in oklab, var(--mrt-accent) 30%, #d6bcff);\r
  --mrt-band: #fff3e6;\r
  --mrt-dim: #a597b5;\r
  --mrt-glow: color-mix(in oklab, var(--mrt-accent) 16%, transparent);\r
}\r
.cg-mrt[data-theme='light'] {\r
  --mrt-bg: var(--cg-bg, #fbf7f2);\r
  --mrt-fg: var(--cg-fg, #1d1424);\r
  --mrt-muted: var(--cg-muted, #655b70);\r
  --mrt-line: #8a8094;\r
  --mrt-c1: color-mix(in oklab, var(--mrt-accent) 58%, #000);\r
  --mrt-c2: color-mix(in oklab, var(--mrt-accent) 35%, #5a3a00);\r
  --mrt-c3: color-mix(in oklab, var(--mrt-accent) 25%, #4a249c);\r
  --mrt-band: #22132e;\r
  --mrt-dim: #655b70;\r
  --mrt-glow: color-mix(in oklab, var(--mrt-accent) 14%, transparent);\r
}\r
\r
/* Decoration: a warm wash from the top corner. */\r
.cg-mrt::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  background: radial-gradient(90% 130% at 0% 0%, var(--mrt-glow), transparent 62%);\r
  pointer-events: none;\r
}\r
.cg-mrt[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
.cg-mrt__title {\r
  margin: 0;\r
  min-width: 0;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: var(--mrt-size-prop, clamp(2rem, 8.5cqi, 5.25rem));\r
  font-weight: 750;\r
  line-height: 1.1;\r
  letter-spacing: -0.025em;\r
  overflow-wrap: break-word;\r
  text-wrap: balance;\r
  color: var(--mrt-fg);\r
}\r
/* Solid, readable colour: before JavaScript, without gradient text support and in forced colours. */\r
.cg-mrt__text {\r
  padding: 0.04em 0.03em;\r
  color: var(--mrt-fg);\r
  -webkit-box-decoration-break: clone;\r
  box-decoration-break: clone;\r
}\r
.cg-mrt__text::selection {\r
  background: var(--mrt-c1);\r
  color: var(--mrt-bg);\r
  -webkit-text-fill-color: var(--mrt-bg);\r
}\r
@supports (background-clip: text) or (-webkit-background-clip: text) {\r
  .cg-mrt[data-js] .cg-mrt__text {\r
    background-image: linear-gradient(100deg, var(--mrt-c1) 0%, var(--mrt-c2) 16%, var(--mrt-c3) 33%, var(--mrt-c3) 36%, var(--mrt-band) 43%, var(--mrt-dim) 50%, var(--mrt-dim) 100%);\r
    background-size: 250% 100%;\r
    background-repeat: no-repeat;\r
    background-position: calc(var(--mrt-pos, 0) * 100%) 50%;\r
    -webkit-background-clip: text;\r
    background-clip: text;\r
    color: transparent;\r
    -webkit-text-fill-color: transparent;\r
  }\r
}\r
\r
.cg-mrt__pause {\r
  justify-self: end;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 16px;\r
  border: 1px solid var(--mrt-line);\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--mrt-muted);\r
  font: 500 14px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  cursor: pointer;\r
  transition: color 0.2s ease, border-color 0.2s ease;\r
}\r
.cg-mrt__pause:hover {\r
  color: var(--mrt-fg);\r
  border-color: var(--mrt-c1);\r
}\r
.cg-mrt__pause:focus-visible {\r
  outline: 2px solid var(--mrt-focus);\r
  outline-offset: 2px;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-mrt__pause {\r
    visibility: hidden;\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-mrt::before {\r
    display: none;\r
  }\r
  .cg-mrt .cg-mrt__text,\r
  .cg-mrt[data-js] .cg-mrt__text {\r
    background: none;\r
    color: CanvasText;\r
    -webkit-text-fill-color: CanvasText;\r
  }\r
  .cg-mrt__pause {\r
    border-color: ButtonText;\r
    color: ButtonText;\r
  }\r
}\r
`;export{e as default};