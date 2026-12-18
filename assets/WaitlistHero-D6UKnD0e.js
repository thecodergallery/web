var e=`.cg-wl {\r
  display: grid;\r
  align-content: center;\r
  --wl-accent: var(--cg-accent, var(--wl-accent-prop, #c9d3df));\r
  --wl-on-accent: var(--cg-accent-text, var(--cg-ink, #17191e));\r
  --wl-focus: var(--cg-focus, var(--wl-accent));\r
  --wl-paper: var(--cg-paper, #f0ebdf);\r
  --wl-paper-ink: var(--cg-ink, #17191e);\r
  --wl-paper-muted: color-mix(in oklab, var(--wl-paper-ink) 70%, var(--wl-paper));\r
  --wl-paper-line: color-mix(in oklab, var(--wl-paper-ink) 55%, var(--wl-paper));\r
  --wl-paper-focus: var(--cg-focus, var(--wl-paper-ink));\r
  --wl-error: #a3221b;\r
  position: relative;\r
  isolation: isolate;\r
  overflow: clip;\r
  box-sizing: border-box;\r
  width: 100%;\r
  padding: clamp(40px, 8vw, 104px) clamp(16px, 5vw, 64px);\r
  background: var(--wl-bg);\r
  color: var(--wl-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-wl[data-theme='dark'] {\r
  --wl-bg: var(--cg-bg, #0c0e12);\r
  --wl-fg: var(--cg-fg, #eef1f5);\r
  --wl-muted: var(--cg-muted, #a1a9b4);\r
  --wl-border: var(--cg-border, #2a3039);\r
  --wl-shadow: 0 34px 70px -34px rgb(0 0 0 / 0.85);\r
}\r
.cg-wl[data-theme='light'] {\r
  --wl-bg: var(--cg-bg, #eef0f3);\r
  --wl-fg: var(--cg-fg, #14171c);\r
  --wl-muted: var(--cg-muted, #555d68);\r
  --wl-border: var(--cg-border, #cfd5dd);\r
  --wl-shadow: 0 34px 70px -40px rgb(20 30 50 / 0.4);\r
}\r
.cg-wl *,\r
.cg-wl *::before,\r
.cg-wl *::after {\r
  box-sizing: border-box;\r
}\r
\r
/* Decoration: a platinum haze and faint rings behind the ticket */\r
.cg-wl__glow {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  pointer-events: none;\r
  background:\r
    radial-gradient(38% 46% at 74% 52%, color-mix(in oklab, var(--wl-accent) 18%, transparent), transparent 72%),\r
    repeating-radial-gradient(circle at 74% 52%, transparent 0 46px, color-mix(in oklab, var(--wl-fg) 6%, transparent) 46px 47px);\r
  mask-image: radial-gradient(60% 70% at 74% 52%, #000 30%, transparent 75%);\r
}\r
.cg-wl[data-decoration='none'] .cg-wl__glow {\r
  display: none;\r
}\r
\r
.cg-wl__inner {\r
  width: 100%;\r
  container: cg-wl / inline-size;\r
  max-width: 1200px;\r
  margin: 0 auto;\r
}\r
.cg-wl__grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: 40px;\r
  align-items: center;\r
}\r
\r
/* Copy */\r
.cg-wl__copy {\r
  min-width: 0;\r
}\r
.cg-wl__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin: 0 0 20px;\r
  color: var(--wl-muted);\r
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-wl__eyebrow::before {\r
  content: '';\r
  flex: none;\r
  width: 22px;\r
  height: 0;\r
  border-top: 2px dashed var(--wl-accent);\r
}\r
.cg-wl__title {\r
  margin: 0;\r
  max-width: 13ch;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(38px, 7.6cqi, 92px);\r
  font-weight: 700;\r
  line-height: 0.98;\r
  letter-spacing: -0.04em;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-wl__text {\r
  max-width: 48ch;\r
  margin: 22px 0 0;\r
  color: var(--wl-muted);\r
  font-size: clamp(16px, 2cqi, 19px);\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
.cg-wl__points {\r
  display: grid;\r
  gap: 10px;\r
  margin: 28px 0 0;\r
  padding: 0;\r
  list-style: none;\r
  font-size: 15px;\r
  line-height: 1.45;\r
}\r
.cg-wl__points li {\r
  display: flex;\r
  gap: 12px;\r
  overflow-wrap: anywhere;\r
  min-width: 0;\r
}\r
.cg-wl__points li::before {\r
  content: '';\r
  flex: none;\r
  width: 14px;\r
  height: 0;\r
  margin-top: 0.72em;\r
  border-top: 2px dashed var(--wl-accent);\r
}\r
\r
/* Ticket */\r
.cg-wl__holder {\r
  container: cg-wl-ticket / inline-size;\r
  min-width: 0;\r
}\r
.cg-wl__ticket {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  color: var(--wl-paper-ink);\r
}\r
.cg-wl__main {\r
  position: relative;\r
  min-width: 0;\r
  overflow: hidden;\r
  padding: 24px clamp(18px, 6cqi, 32px) 28px;\r
  border: 1px solid var(--wl-paper-line);\r
  border-bottom: 0;\r
  border-radius: 18px 18px 0 0;\r
  background: var(--wl-paper);\r
  box-shadow: var(--wl-shadow);\r
}\r
.cg-wl__stub {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 16px;\r
  min-height: 64px;\r
  padding: 14px clamp(18px, 6cqi, 32px);\r
  border: 1px solid var(--wl-paper-line);\r
  border-top-width: 0;\r
  border-radius: 0 0 18px 18px;\r
  background: repeating-linear-gradient(90deg, var(--wl-paper-line) 0 7px, transparent 7px 12px) top / 100% 2px no-repeat, var(--wl-accent);\r
  color: var(--wl-on-accent);\r
  box-shadow: var(--wl-shadow);\r
  transform-origin: 0 0;\r
  transition: transform 0.7s cubic-bezier(0.3, 1.5, 0.5, 1);\r
}\r
.cg-wl__stub::before,\r
.cg-wl__stub::after {\r
  content: '';\r
  position: absolute;\r
  top: -11px;\r
  width: 20px;\r
  height: 20px;\r
  border-radius: 50%;\r
  background: var(--wl-bg);\r
}\r
.cg-wl__stub::before {\r
  left: -11px;\r
}\r
.cg-wl__stub::after {\r
  right: -11px;\r
}\r
.cg-wl__stub-label {\r
  font: 700 13px/1.2 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.24em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
  min-width: 0;\r
}\r
.cg-wl__stub-mark {\r
  flex: none;\r
  width: 64px;\r
  height: 28px;\r
  background: repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 5px, transparent 5px 9px);\r
  opacity: 0.85;\r
}\r
.cg-wl__ticket[data-state='success'] .cg-wl__stub {\r
  transform: translate(6px, 12px) rotate(-3deg);\r
}\r
\r
/* Two faces share one cell, so the ticket keeps its size when the number prints */\r
.cg-wl__faces {\r
  display: grid;\r
}\r
.cg-wl__face {\r
  grid-area: 1 / 1;\r
  min-width: 0;\r
  transition: opacity 0.35s ease, transform 0.5s cubic-bezier(0.2, 0.9, 0.2, 1), visibility 0s ease-in-out 0s;\r
}\r
.cg-wl__ticket[data-state='success'] .cg-wl__face--form,\r
.cg-wl__ticket:not([data-state='success']) .cg-wl__face--done {\r
  visibility: hidden;\r
  opacity: 0;\r
  transition-delay: 0s, 0s, 0.5s;\r
}\r
.cg-wl__ticket[data-state='success'] .cg-wl__face--form {\r
  transform: translateY(-12px);\r
}\r
.cg-wl__ticket:not([data-state='success']) .cg-wl__face--done {\r
  transform: translateY(12px);\r
}\r
.cg-wl__kicker {\r
  margin: 0 0 14px;\r
  color: var(--wl-paper-muted);\r
  font: 600 11px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.18em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-wl__no {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  gap: 0.2em;\r
  margin: 0 0 18px;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(30px, 9cqi, 52px);\r
  font-weight: 700;\r
  line-height: 1;\r
  letter-spacing: -0.03em;\r
}\r
.cg-wl__no-mark {\r
  font-size: 0.42em;\r
  letter-spacing: 0;\r
  color: var(--wl-paper-muted);\r
}\r
.cg-wl__blank {\r
  display: inline-block;\r
  width: 4.2em;\r
  max-width: 70%;\r
  height: 0.09em;\r
  background: repeating-linear-gradient(90deg, var(--wl-paper-line) 0 0.62em, transparent 0.62em 0.9em);\r
}\r
.cg-wl__no--big {\r
  margin: 4px 0 14px;\r
  font-size: clamp(48px, 17cqi, 112px);\r
  line-height: 0.92;\r
}\r
.cg-wl__digits {\r
  display: inline-block;\r
  min-width: 0;\r
  font-variant-numeric: tabular-nums;\r
  overflow-wrap: anywhere;\r
  transform-origin: 0 80%;\r
  transition: transform 0.6s cubic-bezier(0.2, 1.4, 0.4, 1) 0.18s, opacity 0.3s ease 0.18s;\r
}\r
.cg-wl__ticket:not([data-state='success']) .cg-wl__digits {\r
  opacity: 0;\r
  transform: scale(1.35);\r
}\r
\r
.cg-wl__label {\r
  display: block;\r
  margin-bottom: 8px;\r
  font-size: 14px;\r
  font-weight: 600;\r
  overflow-wrap: anywhere;\r
}\r
.cg-wl__row {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 10px;\r
}\r
.cg-wl__input {\r
  flex: 999 1 13em;\r
  min-width: 0;\r
  min-height: 50px;\r
  padding: 0 16px;\r
  border: 1px solid var(--wl-paper-line);\r
  border-radius: 12px;\r
  background: color-mix(in oklab, var(--wl-paper) 35%, #ffffff);\r
  color: var(--wl-paper-ink);\r
  font: inherit;\r
  font-size: 16px;\r
}\r
.cg-wl__input::placeholder {\r
  color: var(--wl-paper-muted);\r
  opacity: 1;\r
}\r
.cg-wl__input[aria-invalid='true'] {\r
  border-color: var(--wl-error);\r
  box-shadow: inset 0 0 0 1px var(--wl-error);\r
}\r
.cg-wl__input:focus-visible,\r
.cg-wl__button:focus-visible,\r
.cg-wl__again:focus-visible,\r
.cg-wl__done-title:focus-visible {\r
  outline: 2px solid var(--wl-paper-focus);\r
  outline-offset: 2px;\r
}\r
.cg-wl__button {\r
  flex: 1 1 auto;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 10px;\r
  min-height: 50px;\r
  padding: 0 22px;\r
  border: 1px solid var(--wl-paper-ink);\r
  border-radius: 12px;\r
  background: var(--wl-paper-ink);\r
  color: var(--wl-paper);\r
  font: inherit;\r
  font-size: 16px;\r
  font-weight: 650;\r
  cursor: pointer;\r
  transition: transform 0.2s ease;\r
}\r
.cg-wl__button:active {\r
  transform: translateY(1px);\r
}\r
.cg-wl__button[data-busy] {\r
  cursor: progress;\r
}\r
.cg-wl__spin {\r
  display: none;\r
  flex: none;\r
  width: 16px;\r
  height: 16px;\r
  border: 2px solid currentColor;\r
  border-right-color: transparent;\r
  border-radius: 50%;\r
  animation: cg-wl-spin 0.9s ease-in-out infinite;\r
}\r
.cg-wl__button[data-busy] .cg-wl__spin {\r
  display: block;\r
}\r
@keyframes cg-wl-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
.cg-wl__msg {\r
  display: flex;\r
  gap: 8px;\r
  min-height: 1.45em;\r
  margin: 12px 0 0;\r
  color: var(--wl-paper-muted);\r
  font-size: 14px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-wl__msg[data-problem] {\r
  color: var(--wl-error);\r
  font-weight: 600;\r
}\r
.cg-wl__bang {\r
  display: inline-grid;\r
  place-items: center;\r
  flex: none;\r
  width: 1.3em;\r
  height: 1.3em;\r
  margin-top: 0.08em;\r
  border-radius: 50%;\r
  background: var(--wl-error);\r
  color: #ffffff;\r
  font-size: 12px;\r
  font-weight: 700;\r
  line-height: 1;\r
}\r
.cg-wl__progress {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: 0;\r
  height: 3px;\r
  background: var(--wl-paper-ink);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
  transition: transform 0.3s ease, opacity 0.3s ease;\r
}\r
.cg-wl__ticket[data-state='loading'] .cg-wl__progress {\r
  transform: scaleX(0.9);\r
  transition: transform 7s cubic-bezier(0.1, 0.8, 0.2, 1);\r
}\r
.cg-wl__ticket[data-state='success'] .cg-wl__progress {\r
  transform: scaleX(1);\r
  opacity: 0;\r
  transition: transform 0.3s ease, opacity 0.3s ease 0.3s;\r
}\r
\r
.cg-wl__done-title {\r
  margin: 0;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: 18px;\r
  font-weight: 650;\r
  letter-spacing: -0.01em;\r
  overflow-wrap: anywhere;\r
  border-radius: 4px;\r
}\r
.cg-wl__done-title:focus:not(:focus-visible) {\r
  outline: none;\r
}\r
.cg-wl__for {\r
  margin: 0 0 6px;\r
  font-size: 15px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-wl__ticket-text {\r
  margin: 0;\r
  color: var(--wl-paper-muted);\r
  font-size: 14px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-wl__after {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 4px 16px;\r
  margin-top: 10px;\r
}\r
.cg-wl__sample {\r
  padding: 4px 10px;\r
  border: 1px dashed var(--wl-paper-ink);\r
  border-radius: 999px;\r
  font: 600 11px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-wl__again {\r
  min-height: 44px;\r
  padding: 0 4px;\r
  border: 0;\r
  border-radius: 6px;\r
  background: transparent;\r
  color: var(--wl-paper-ink);\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  text-decoration: underline;\r
  text-underline-offset: 4px;\r
  cursor: pointer;\r
}\r
.cg-wl__sr {\r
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
/* Wide ticket: stub on the right, perforation down the middle */\r
@container cg-wl-ticket (min-width: 500px) {\r
  .cg-wl__ticket {\r
    grid-template-columns: minmax(0, 1fr) 96px;\r
  }\r
  .cg-wl__main {\r
    border-bottom: 1px solid var(--wl-paper-line);\r
    border-right: 0;\r
    border-radius: 18px 0 0 18px;\r
  }\r
  .cg-wl__stub {\r
    flex-direction: column;\r
    padding: 24px 0;\r
    border-top-width: 1px;\r
    border-left-width: 0;\r
    border-radius: 0 18px 18px 0;\r
    background: repeating-linear-gradient(180deg, var(--wl-paper-line) 0 7px, transparent 7px 12px) left / 2px 100% no-repeat, var(--wl-accent);\r
  }\r
  .cg-wl__stub::before,\r
  .cg-wl__stub::after {\r
    left: -11px;\r
    right: auto;\r
  }\r
  .cg-wl__stub::after {\r
    top: auto;\r
    bottom: -11px;\r
  }\r
  .cg-wl__stub-label {\r
    writing-mode: vertical-rl;\r
    transform: rotate(180deg);\r
  }\r
  .cg-wl__stub-mark {\r
    width: 28px;\r
    height: 64px;\r
    background: repeating-linear-gradient(180deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 5px, transparent 5px 9px);\r
  }\r
  .cg-wl__ticket[data-state='success'] .cg-wl__stub {\r
    transform: translate(14px, 6px) rotate(6deg);\r
  }\r
}\r
\r
@container cg-wl (min-width: 860px) {\r
  .cg-wl__grid {\r
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);\r
    gap: 56px;\r
  }\r
  .cg-wl__ticket {\r
    transform: rotate(-1.2deg);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-wl .cg-wl__ticket .cg-wl__face,\r
  .cg-wl .cg-wl__ticket .cg-wl__digits,\r
  .cg-wl .cg-wl__ticket .cg-wl__stub,\r
  .cg-wl .cg-wl__ticket .cg-wl__progress,\r
  .cg-wl__button {\r
    transition: none;\r
  }\r
  .cg-wl__spin {\r
    animation: none;\r
    border-right-color: currentColor;\r
    border-style: dotted;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-wl__glow,\r
  .cg-wl__progress {\r
    display: none;\r
  }\r
  .cg-wl__main,\r
  .cg-wl__stub,\r
  .cg-wl__input,\r
  .cg-wl__button {\r
    border-color: CanvasText;\r
  }\r
  .cg-wl__msg[data-problem] {\r
    color: CanvasText;\r
  }\r
  .cg-wl__bang {\r
    forced-color-adjust: none;\r
    background: CanvasText;\r
    color: Canvas;\r
  }\r
  .cg-wl__stub-mark,\r
  .cg-wl__blank {\r
    forced-color-adjust: none;\r
    background: repeating-linear-gradient(90deg, CanvasText 0 2px, transparent 2px 5px);\r
  }\r
}\r
\r
.cg-wl:has(canvas){padding-top:0;align-content:center}\r
.cg-wl__art{width:calc(100% + 2 * clamp(16px,5vw,64px));margin-inline:calc(-1 * clamp(16px,5vw,64px));height:clamp(240px,34vw,460px);color:var(--wl-accent);mask-image:linear-gradient(transparent,#000 12% 84%,transparent)}\r
.cg-wl[data-theme='light'] .cg-wl__art{color:color-mix(in srgb,var(--wl-accent),#002344 55%)}\r
.cg-wl:has(canvas) .cg-wl__glow{display:none}\r
.cg-wl:has(canvas) .cg-wl__title{letter-spacing:-.065em}\r
.cg-wl:has(canvas) .cg-wl__button{transition:transform .4s cubic-bezier(.2,1.65,.4,1)}\r
@media(prefers-reduced-motion:no-preference){.cg-wl:has(canvas) .cg-wl__button:hover{transform:scale(1.04)}}\r
\r
`;export{e as default};