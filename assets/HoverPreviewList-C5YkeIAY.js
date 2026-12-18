var e=`.cg-hpl {\r
  --hpl-accent: var(--cg-accent, var(--hpl-accent-prop, #cdf24b));\r
  --hpl-ink: var(--cg-accent-text, #12150a);\r
  --hpl-focus: var(--cg-focus, var(--hpl-ui));\r
  --hpl-glow: 0 0 60px -8px color-mix(in oklab, var(--hpl-accent) 45%, transparent);\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  padding: clamp(20px, 4vw, 48px) clamp(14px, 3.5vw, 44px);\r
  border-radius: 24px;\r
  background: var(--hpl-bg);\r
  color: var(--hpl-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  isolation: isolate;\r
}\r
/* Lift the list above later sections while its preview is out. */\r
.cg-hpl[data-previewing] {\r
  z-index: 10;\r
}\r
.cg-hpl[data-theme='dark'] {\r
  --hpl-bg: var(--cg-bg, #0d0f0a);\r
  --hpl-fg: var(--cg-fg, #eff3e2);\r
  --hpl-muted: var(--cg-muted, #a2a891);\r
  --hpl-line: var(--cg-border, rgba(239, 243, 226, 0.16));\r
  --hpl-ui: var(--hpl-accent);\r
  --hpl-drop: 0 30px 60px -20px rgba(0, 0, 0, 0.55);\r
  --hpl-edge: rgba(255, 255, 255, 0.1);\r
}\r
.cg-hpl[data-theme='light'] {\r
  --hpl-bg: var(--cg-bg, #f3f5ec);\r
  --hpl-fg: var(--cg-fg, #151a0b);\r
  --hpl-muted: var(--cg-muted, #565c48);\r
  --hpl-line: var(--cg-border, rgba(21, 26, 11, 0.16));\r
  --hpl-ui: color-mix(in oklab, var(--hpl-accent) 30%, #1a2200);\r
  --hpl-drop: 0 30px 60px -22px rgba(30, 36, 10, 0.4);\r
  --hpl-edge: rgba(21, 26, 11, 0.12);\r
}\r
/* Decoration: a faint accent wash in the top corner and the glow under the preview. */\r
.cg-hpl::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background: radial-gradient(70% 55% at 100% 0%, color-mix(in oklab, var(--hpl-accent) 11%, transparent), transparent 70%);\r
  pointer-events: none;\r
}\r
.cg-hpl[data-decoration='none']::before {\r
  display: none;\r
}\r
.cg-hpl[data-decoration='none'] {\r
  --hpl-glow: 0 0 #0000;\r
}\r
\r
.cg-hpl__head {\r
  display: grid;\r
  gap: 10px;\r
  margin-bottom: clamp(20px, 3vw, 36px);\r
}\r
.cg-hpl__eyebrow {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin: 0;\r
  color: var(--hpl-muted);\r
  font: 500 12px/1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-hpl__eyebrow::before {\r
  content: '';\r
  flex: none;\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--hpl-ui);\r
}\r
.cg-hpl__heading {\r
  margin: 0;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(1.25rem, 2.4vw, 1.6rem);\r
  font-weight: 600;\r
  line-height: 1.2;\r
  letter-spacing: -0.01em;\r
}\r
\r
.cg-hpl__list {\r
  container-type: inline-size;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
  border-top: 1px solid var(--hpl-line);\r
}\r
.cg-hpl__item {\r
  margin: 0;\r
  border-bottom: 1px solid var(--hpl-line);\r
}\r
.cg-hpl__row {\r
  position: relative;\r
  isolation: isolate;\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr) auto auto;\r
  grid-template-areas: 'num title meta end';\r
  align-items: center;\r
  gap: 6px clamp(12px, 2.4cqi, 28px);\r
  width: 100%;\r
  min-height: 44px;\r
  margin: 0;\r
  padding: clamp(14px, 2.4cqi, 26px) clamp(8px, 1.6cqi, 18px);\r
  overflow: hidden;\r
  border: 0;\r
  border-radius: 0;\r
  background: none;\r
  color: var(--hpl-fg);\r
  font: inherit;\r
  text-align: left;\r
  text-decoration: none;\r
  cursor: pointer;\r
  transition: color 0.3s ease;\r
}\r
/* The accent wipe that rises behind a hovered or focused row. */\r
.cg-hpl__row::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  background: var(--hpl-accent);\r
  transform: scaleY(0);\r
  transform-origin: 50% 100%;\r
  transition: transform 0.42s cubic-bezier(0.7, 0, 0.2, 1);\r
}\r
.cg-hpl__num {\r
  grid-area: num;\r
  align-self: start;\r
  padding-top: 0.6em;\r
  color: var(--hpl-muted);\r
  font: 500 12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-variant-numeric: tabular-nums;\r
  transition: color 0.3s ease;\r
}\r
.cg-hpl__title {\r
  grid-area: title;\r
  justify-self: start;\r
  min-width: 0;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(1.6rem, 6.6cqi, 4.5rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.035em;\r
  overflow-wrap: anywhere;\r
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
.cg-hpl__meta {\r
  grid-area: meta;\r
  min-width: 0;\r
  max-width: 22ch;\r
  color: var(--hpl-muted);\r
  font: 500 12px/1.4 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  letter-spacing: 0.08em;\r
  text-align: right;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
  transition: color 0.3s ease;\r
}\r
.cg-hpl__arrow {\r
  grid-area: end;\r
  width: 26px;\r
  height: 26px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.8;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
  transform: rotate(-45deg);\r
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
.cg-hpl__thumb {\r
  grid-area: end;\r
  display: none;\r
  width: 84px;\r
  aspect-ratio: 4 / 3;\r
  overflow: hidden;\r
  border-radius: 10px;\r
  background: color-mix(in oklab, var(--hpl-accent) 22%, var(--hpl-bg));\r
}\r
.cg-hpl__thumbimg,\r
.cg-hpl__pimg {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
.cg-hpl__mono {\r
  display: grid;\r
  place-items: center;\r
  width: 100%;\r
  height: 100%;\r
  color: var(--hpl-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: 1.6rem;\r
  font-weight: 700;\r
  text-transform: uppercase;\r
}\r
\r
@media (hover: hover) {\r
  .cg-hpl__row:hover {\r
    color: var(--hpl-ink);\r
  }\r
  .cg-hpl__row:hover::before {\r
    transform: scaleY(1);\r
  }\r
  .cg-hpl__row:hover .cg-hpl__num,\r
  .cg-hpl__row:hover .cg-hpl__meta {\r
    color: var(--hpl-ink);\r
  }\r
  .cg-hpl__row:hover .cg-hpl__title {\r
    transform: translateX(14px);\r
  }\r
  .cg-hpl__row:hover .cg-hpl__arrow {\r
    transform: rotate(0deg);\r
  }\r
}\r
.cg-hpl__row:focus-visible {\r
  outline: 3px solid var(--hpl-focus);\r
  outline-offset: 3px;\r
  color: var(--hpl-ink);\r
}\r
.cg-hpl__row:focus-visible::before {\r
  transform: scaleY(1);\r
}\r
.cg-hpl__row:focus-visible .cg-hpl__num,\r
.cg-hpl__row:focus-visible .cg-hpl__meta {\r
  color: var(--hpl-ink);\r
}\r
.cg-hpl__row:focus-visible .cg-hpl__title {\r
  transform: translateX(14px);\r
}\r
.cg-hpl__row:focus-visible .cg-hpl__arrow {\r
  transform: rotate(0deg);\r
}\r
\r
/* Narrow lists: the meta goes under the title. */\r
@container (max-width: 560px) {\r
  .cg-hpl__row {\r
    grid-template-columns: auto minmax(0, 1fr) auto;\r
    grid-template-areas: 'num title end' 'num meta end';\r
  }\r
  .cg-hpl__meta {\r
    max-width: none;\r
    text-align: left;\r
  }\r
}\r
\r
.cg-hpl__empty {\r
  margin: 0;\r
  padding: 28px 4px;\r
  border-top: 1px solid var(--hpl-line);\r
  border-bottom: 1px solid var(--hpl-line);\r
  color: var(--hpl-muted);\r
}\r
\r
/* The floating preview: decoration only, positioned by JS with a transform. */\r
.cg-hpl__preview {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  z-index: 30;\r
  width: min(var(--hpl-w, 300px), 62vw);\r
  aspect-ratio: 4 / 3;\r
  pointer-events: none;\r
  opacity: 0;\r
  visibility: hidden;\r
  transform: translate3d(var(--hpl-x, 0px), var(--hpl-y, 0px), 0) rotate(var(--hpl-tilt, 0deg));\r
  transition:\r
    opacity 0.2s ease,\r
    visibility 0s linear 0.2s;\r
}\r
.cg-hpl__preview[data-show] {\r
  opacity: 1;\r
  visibility: visible;\r
  transition: opacity 0.2s ease;\r
}\r
.cg-hpl__card {\r
  position: relative;\r
  width: 100%;\r
  height: 100%;\r
  overflow: hidden;\r
  border-radius: 16px;\r
  background: color-mix(in oklab, var(--hpl-accent) 24%, var(--hpl-bg));\r
  box-shadow: var(--hpl-drop), 0 0 0 1px var(--hpl-edge), var(--hpl-glow);\r
  transform: scale(0.92);\r
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
.cg-hpl__preview[data-show] .cg-hpl__card {\r
  transform: none;\r
}\r
.cg-hpl__pimg,\r
.cg-hpl__pmono {\r
  transition: opacity 0.25s ease;\r
}\r
@starting-style {\r
  .cg-hpl__pimg,\r
  .cg-hpl__pmono {\r
    opacity: 0;\r
  }\r
}\r
.cg-hpl__pmono {\r
  font-size: 5rem;\r
}\r
.cg-hpl__chip {\r
  position: absolute;\r
  left: 10px;\r
  bottom: 10px;\r
  max-width: calc(100% - 20px);\r
  padding: 5px 9px;\r
  border-radius: 999px;\r
  overflow: hidden;\r
  background: var(--hpl-accent);\r
  color: var(--hpl-ink);\r
  font: 600 11px/1.2 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  letter-spacing: 0.06em;\r
  text-overflow: ellipsis;\r
  text-transform: uppercase;\r
  white-space: nowrap;\r
}\r
\r
/* Touch screens: no floating preview, the image sits in the row instead. */\r
@media (hover: none), (pointer: coarse) {\r
  .cg-hpl__preview {\r
    display: none;\r
  }\r
  .cg-hpl__thumb {\r
    display: block;\r
  }\r
  .cg-hpl__arrow {\r
    display: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-hpl__row,\r
  .cg-hpl__row::before,\r
  .cg-hpl__num,\r
  .cg-hpl__meta,\r
  .cg-hpl__title,\r
  .cg-hpl__arrow,\r
  .cg-hpl__card,\r
  .cg-hpl__pimg,\r
  .cg-hpl__pmono {\r
    transition: none;\r
  }\r
  .cg-hpl__card {\r
    transform: none;\r
  }\r
  .cg-hpl__row:hover .cg-hpl__title,\r
  .cg-hpl__row:focus-visible .cg-hpl__title {\r
    transform: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-hpl::before,\r
  .cg-hpl__row::before,\r
  .cg-hpl__eyebrow::before {\r
    display: none;\r
  }\r
  .cg-hpl__row:hover .cg-hpl__title,\r
  .cg-hpl__row:focus-visible .cg-hpl__title {\r
    text-decoration: underline;\r
  }\r
  .cg-hpl__row:focus-visible {\r
    outline-color: Highlight;\r
  }\r
  .cg-hpl__card {\r
    border: 2px solid CanvasText;\r
  }\r
}\r
`;export{e as default};