var e=`/*\r
 * DentalClinicTemplate: a whole dental clinic site, set up like a calm modern\r
 * studio. Porcelain white and one cobalt accent, Funnel Display for the big\r
 * words, Funnel Sans for the rest, soft round corners and real photos.\r
 * Every class starts with .dental-template so nothing leaks into the rest of\r
 * your page. The page measures itself (container query units), so it fills\r
 * any width.\r
 */\r
.dental-template {\r
  --dc-bg: var(--cg-bg, #f4f2ed);\r
  --dc-panel: var(--cg-card, #e9e6de);\r
  --dc-card: var(--cg-card, #fcfbf8);\r
  --dc-fg: var(--cg-fg, #0d1626);\r
  --dc-stage: #0d1626;\r
  --dc-ok: #2f8a57;\r
  --dc-accent-ink: var(--dc-accent);\r
  --dc-display: 'Funnel Display', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;\r
  --dc-sans: 'Funnel Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;\r
  --dc-gutter: clamp(18px, 3.2cqi, 56px);\r
  --dc-pad: max(var(--dc-gutter), calc((100cqi - 1760px) / 2));\r
  --dc-space: clamp(96px, 10cqi, 184px);\r
  --dc-radius: clamp(20px, 2.2cqi, 36px);\r
  --dc-ease: cubic-bezier(0.2, 0.7, 0.1, 1);\r
  container-type: inline-size;\r
  position: relative;\r
  overflow-x: clip;\r
  background: var(--dc-bg);\r
  color: var(--dc-fg);\r
  font-family: var(--dc-sans);\r
  font-size: 16px;\r
  line-height: 1.6;\r
  -webkit-font-smoothing: antialiased;\r
  -moz-osx-font-smoothing: grayscale;\r
}\r
.dental-template[data-theme='dark'] {\r
  --dc-bg: var(--cg-bg, #0a101c);\r
  --dc-panel: var(--cg-card, #111a2b);\r
  --dc-card: var(--cg-card, #152038);\r
  --dc-fg: var(--cg-fg, #edf0f5);\r
  --dc-stage: #060b14;\r
  --dc-ok: #5fc48a;\r
  --dc-accent-ink: color-mix(in srgb, var(--dc-accent) 55%, #ffffff);\r
}\r
/* Colours worked out from the text colour. */\r
.dental-template {\r
  --dc-muted: var(--cg-muted, color-mix(in srgb, var(--dc-fg) 64%, transparent));\r
  --dc-faint: color-mix(in srgb, var(--dc-fg) 40%, transparent);\r
  --dc-line: var(--cg-border, color-mix(in srgb, var(--dc-fg) 12%, transparent));\r
  --dc-line-strong: color-mix(in srgb, var(--dc-fg) 26%, transparent);\r
}\r
.dental-template *,\r
.dental-template *::before,\r
.dental-template *::after {\r
  box-sizing: border-box;\r
}\r
:where(.dental-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend) {\r
  margin: 0;\r
  padding: 0;\r
}\r
:where(.dental-template) :where(ul, ol) {\r
  list-style: none;\r
}\r
:where(.dental-template) :where(img, svg) {\r
  display: block;\r
  max-width: 100%;\r
}\r
:where(.dental-template) :where(a) {\r
  color: inherit;\r
  text-decoration: none;\r
}\r
:where(.dental-template) :where(button, input, select) {\r
  font: inherit;\r
  color: inherit;\r
  letter-spacing: inherit;\r
}\r
:where(.dental-template) :where(button) {\r
  cursor: pointer;\r
  background: none;\r
  border: 0;\r
  padding: 0;\r
}\r
:where(.dental-template) :where(h1, h2, h3) {\r
  font-weight: 400;\r
}\r
.dental-template :focus-visible {\r
  outline: 2px solid var(--dc-accent-ink);\r
  outline-offset: 3px;\r
}\r
.dental-template ::selection {\r
  background: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
}\r
.dental-template em {\r
  font-style: normal;\r
  color: var(--dc-accent-ink);\r
}\r
.dental-template__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip-path: inset(50%);\r
  white-space: nowrap;\r
}\r
\r
/* ── Shared bits ───────────────────────────────────────────── */\r
.dental-template__section {\r
  padding: var(--dc-space) var(--dc-pad) 0;\r
}\r
.dental-template__head {\r
  display: grid;\r
  gap: 18px;\r
  margin-bottom: clamp(40px, 5cqi, 84px);\r
}\r
.dental-template__head--split {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 24px 64px;\r
}\r
.dental-template__head--split > div {\r
  display: grid;\r
  gap: 18px;\r
}\r
.dental-template__head-note {\r
  max-width: 36ch;\r
  color: var(--dc-muted);\r
  font-size: clamp(16px, 1.15cqi, 19px);\r
}\r
.dental-template__kicker,\r
.dental-template__info-label {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-size: 12.5px;\r
  font-weight: 600;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--dc-muted);\r
}\r
.dental-template__kicker::before {\r
  content: '';\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: var(--dc-accent);\r
}\r
.dental-template__h2 {\r
  font-family: var(--dc-display);\r
  font-size: clamp(42px, 5.6cqi, 108px);\r
  line-height: 1.02;\r
  letter-spacing: -0.03em;\r
  max-width: 16ch;\r
  padding-bottom: 0.06em;\r
}\r
.dental-template__fine {\r
  font-size: 13.5px;\r
  color: var(--dc-muted);\r
}\r
.dental-template__button {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 12px;\r
  padding: 15px 24px;\r
  border-radius: 999px;\r
  background: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
  font-size: 15px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
  transition:\r
    transform 0.4s var(--dc-ease),\r
    box-shadow 0.4s var(--dc-ease),\r
    opacity 0.3s;\r
}\r
.dental-template__button span {\r
  transition: transform 0.4s var(--dc-ease);\r
}\r
.dental-template__button:hover:not(:disabled) {\r
  transform: translateY(-2px);\r
  box-shadow: 0 18px 34px -18px var(--dc-accent);\r
}\r
.dental-template__button:hover:not(:disabled) span {\r
  transform: translateX(4px);\r
}\r
.dental-template__button:disabled {\r
  opacity: 0.45;\r
  cursor: not-allowed;\r
}\r
.dental-template__button--big {\r
  padding: 20px 32px;\r
  font-size: 17px;\r
}\r
.dental-template__ghost {\r
  display: inline-flex;\r
  align-items: center;\r
  padding: 14px 22px;\r
  border-radius: 999px;\r
  border: 1px solid var(--dc-line-strong);\r
  font-size: 15px;\r
  font-weight: 500;\r
  white-space: nowrap;\r
  transition:\r
    background 0.3s,\r
    border-color 0.3s;\r
}\r
.dental-template__ghost:hover {\r
  background: var(--dc-panel);\r
  border-color: var(--dc-fg);\r
}\r
.dental-template__status {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-size: 13px;\r
  font-weight: 500;\r
  color: var(--dc-muted);\r
  white-space: nowrap;\r
  text-transform: none;\r
  letter-spacing: 0;\r
}\r
.dental-template__status i {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--dc-faint);\r
}\r
.dental-template__status[data-open] i {\r
  background: var(--dc-ok);\r
  box-shadow: 0 0 0 0 var(--dc-ok);\r
  animation: dc-ping 2.4s var(--dc-ease) infinite;\r
}\r
@keyframes dc-ping {\r
  0% {\r
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--dc-ok) 60%, transparent);\r
  }\r
  70%,\r
  100% {\r
    box-shadow: 0 0 0 8px transparent;\r
  }\r
}\r
.dental-template [data-reveal] {\r
  opacity: 0;\r
  transform: translateY(26px);\r
  transition:\r
    opacity 0.9s var(--dc-ease),\r
    transform 0.9s var(--dc-ease);\r
  transition-delay: calc(var(--dc-i, 0) * 80ms);\r
}\r
.dental-template [data-reveal][data-shown] {\r
  opacity: 1;\r
  transform: none;\r
}\r
.dental-template__mark {\r
  width: 1em;\r
  height: 1em;\r
  fill: var(--dc-accent);\r
}\r
\r
/* ── Navbar ────────────────────────────────────────────────── */\r
.dental-template__nav {\r
  position: sticky;\r
  top: 0;\r
  z-index: 20;\r
  padding: 14px var(--dc-pad);\r
}\r
.dental-template__nav-pill {\r
  display: flex;\r
  align-items: center;\r
  gap: 18px;\r
  padding: 8px 8px 8px 20px;\r
  border-radius: 999px;\r
  border: 1px solid var(--dc-line);\r
  background: color-mix(in srgb, var(--dc-card) 70%, transparent);\r
  -webkit-backdrop-filter: blur(18px) saturate(1.3);\r
  backdrop-filter: blur(18px) saturate(1.3);\r
  transition:\r
    box-shadow 0.5s var(--dc-ease),\r
    background 0.5s;\r
}\r
.dental-template__nav[data-scrolled] .dental-template__nav-pill,\r
.dental-template__nav[data-open] .dental-template__nav-pill {\r
  background: color-mix(in srgb, var(--dc-card) 92%, transparent);\r
  box-shadow: 0 18px 40px -28px color-mix(in srgb, var(--dc-stage) 70%, transparent);\r
}\r
.dental-template__brand {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin-right: auto;\r
  font-family: var(--dc-display);\r
  font-size: 21px;\r
  font-weight: 500;\r
  letter-spacing: -0.02em;\r
  white-space: nowrap;\r
}\r
.dental-template__brand .dental-template__mark {\r
  width: 22px;\r
  height: 22px;\r
}\r
.dental-template__nav-links {\r
  display: flex;\r
  gap: 4px;\r
}\r
.dental-template__nav-links a {\r
  display: block;\r
  padding: 9px 14px;\r
  border-radius: 999px;\r
  font-size: 14.5px;\r
  font-weight: 500;\r
  color: var(--dc-muted);\r
  transition:\r
    color 0.3s,\r
    background 0.3s;\r
}\r
.dental-template__nav-links a:hover {\r
  color: var(--dc-fg);\r
  background: var(--dc-panel);\r
}\r
.dental-template__nav-cta {\r
  padding: 12px 20px;\r
  border-radius: 999px;\r
  background: var(--dc-fg);\r
  color: var(--dc-bg);\r
  font-size: 14.5px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
  transition: background 0.3s;\r
}\r
.dental-template__nav-cta:hover {\r
  background: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
}\r
.dental-template__burger {\r
  display: none;\r
  position: relative;\r
  width: 46px;\r
  height: 46px;\r
  border-radius: 50%;\r
  background: var(--dc-panel);\r
}\r
.dental-template__burger-lines,\r
.dental-template__burger-lines::before {\r
  position: absolute;\r
  left: 14px;\r
  right: 14px;\r
  height: 1.6px;\r
  background: currentColor;\r
  transition: transform 0.4s var(--dc-ease);\r
}\r
.dental-template__burger-lines {\r
  top: 19px;\r
}\r
.dental-template__burger-lines::before {\r
  content: '';\r
  left: 0;\r
  right: 0;\r
  top: 7px;\r
}\r
.dental-template__nav[data-open] .dental-template__burger-lines {\r
  transform: translateY(3.5px) rotate(45deg);\r
}\r
.dental-template__nav[data-open] .dental-template__burger-lines::before {\r
  transform: translateY(-7px) rotate(-90deg);\r
}\r
.dental-template__sheet {\r
  position: absolute;\r
  left: var(--dc-pad);\r
  right: var(--dc-pad);\r
  top: calc(100% - 4px);\r
  padding: 28px 24px 22px;\r
  border-radius: var(--dc-radius);\r
  background: var(--dc-card);\r
  border: 1px solid var(--dc-line);\r
  box-shadow: 0 30px 60px -30px color-mix(in srgb, var(--dc-stage) 60%, transparent);\r
  clip-path: inset(0 0 100% 0 round var(--dc-radius));\r
  visibility: hidden;\r
  transition:\r
    clip-path 0.55s var(--dc-ease),\r
    visibility 0s 0.55s;\r
}\r
.dental-template__nav[data-open] .dental-template__sheet {\r
  clip-path: inset(0 0 0 0 round var(--dc-radius));\r
  visibility: visible;\r
  transition:\r
    clip-path 0.55s var(--dc-ease),\r
    visibility 0s;\r
}\r
.dental-template__sheet li {\r
  opacity: 0;\r
  transform: translateY(12px);\r
  transition:\r
    opacity 0.45s var(--dc-ease),\r
    transform 0.45s var(--dc-ease);\r
}\r
.dental-template__nav[data-open] .dental-template__sheet li {\r
  opacity: 1;\r
  transform: none;\r
  transition-delay: calc(0.1s + var(--dc-i, 0) * 55ms);\r
}\r
.dental-template__sheet a {\r
  display: block;\r
  padding: 8px 0;\r
  font-family: var(--dc-display);\r
  font-size: clamp(30px, 8cqi, 44px);\r
  line-height: 1.15;\r
  letter-spacing: -0.03em;\r
}\r
.dental-template__sheet-foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 8px 20px;\r
  margin-top: 22px;\r
  padding-top: 18px;\r
  border-top: 1px solid var(--dc-line);\r
  font-size: 14px;\r
  color: var(--dc-muted);\r
}\r
.dental-template__sheet-foot a {\r
  color: var(--dc-fg);\r
  font-weight: 600;\r
}\r
\r
/* ── Hero ──────────────────────────────────────────────────── */\r
.dental-template__hero {\r
  padding: clamp(36px, 5.5cqi, 96px) var(--dc-pad) 0;\r
}\r
.dental-template__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 8px 16px 8px 10px;\r
  border-radius: 999px;\r
  border: 1px solid var(--dc-line);\r
  font-size: 14px;\r
  font-weight: 500;\r
  color: var(--dc-muted);\r
}\r
.dental-template__eyebrow span {\r
  width: 18px;\r
  height: 18px;\r
  border-radius: 50%;\r
  background: var(--dc-accent);\r
  box-shadow: inset 0 0 0 5px color-mix(in srgb, var(--dc-on-accent) 85%, transparent);\r
}\r
.dental-template__title {\r
  margin-top: clamp(22px, 3cqi, 44px);\r
  font-family: var(--dc-display);\r
  font-size: clamp(46px, 9.4cqi, 200px);\r
  font-weight: 400;\r
  line-height: 0.98;\r
  letter-spacing: -0.04em;\r
}\r
.dental-template__line {\r
  display: block;\r
  overflow: hidden;\r
  padding-bottom: 0.22em;\r
  margin-bottom: -0.22em;\r
}\r
.dental-template__line > span {\r
  display: block;\r
  animation: dc-line 1.2s var(--dc-ease) both;\r
  animation-delay: calc(0.1s + var(--dc-i, 0) * 0.11s);\r
}\r
@keyframes dc-line {\r
  from {\r
    transform: translateY(115%);\r
  }\r
}\r
.dental-template__title em {\r
  position: relative;\r
  display: inline-block;\r
  white-space: nowrap;\r
}\r
.dental-template__arc {\r
  position: absolute;\r
  left: 0;\r
  width: 100%;\r
  bottom: -0.1em;\r
  height: 0.2em;\r
  overflow: visible;\r
}\r
.dental-template__arc path {\r
  fill: none;\r
  stroke: var(--dc-accent-ink);\r
  stroke-width: 3;\r
  stroke-linecap: round;\r
  vector-effect: non-scaling-stroke;\r
}\r
.dental-template__arc {\r
  animation: dc-draw 1.3s var(--dc-ease) 1s both;\r
}\r
@keyframes dc-draw {\r
  from {\r
    clip-path: inset(0 100% 0 0);\r
  }\r
  to {\r
    clip-path: inset(0 0 0 0);\r
  }\r
}\r
.dental-template__rise {\r
  animation: dc-rise 1s var(--dc-ease) both;\r
  animation-delay: calc(0.15s + var(--dc-i, 0) * 0.1s);\r
}\r
@keyframes dc-rise {\r
  from {\r
    opacity: 0;\r
    transform: translateY(18px);\r
  }\r
}\r
.dental-template__hero-foot {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1.25fr) auto minmax(0, 1fr);\r
  align-items: end;\r
  gap: 28px clamp(28px, 4cqi, 80px);\r
  margin-top: clamp(28px, 3.6cqi, 60px);\r
}\r
.dental-template__lede {\r
  max-width: 44ch;\r
  font-size: clamp(17px, 1.3cqi, 21px);\r
  line-height: 1.55;\r
  color: var(--dc-muted);\r
}\r
.dental-template__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 10px;\r
}\r
.dental-template__proof {\r
  display: flex;\r
  align-items: center;\r
  justify-content: flex-end;\r
  gap: 14px;\r
  font-size: 14px;\r
  line-height: 1.4;\r
}\r
.dental-template__proof strong {\r
  font-family: var(--dc-display);\r
  font-size: 22px;\r
  font-weight: 500;\r
}\r
.dental-template__proof span {\r
  color: var(--dc-muted);\r
}\r
.dental-template__faces {\r
  display: flex;\r
}\r
.dental-template__faces img {\r
  width: 44px;\r
  height: 44px;\r
  border-radius: 50%;\r
  object-fit: cover;\r
  border: 3px solid var(--dc-bg);\r
  margin-left: -12px;\r
  background: var(--dc-panel);\r
}\r
.dental-template__faces img:first-child {\r
  margin-left: 0;\r
}\r
.dental-template__hero-media {\r
  --e: clamp(0, calc((var(--dc-p, 0) - 0.16) * 3.2), 1);\r
  position: relative;\r
  margin: clamp(36px, 4.6cqi, 76px) calc(var(--dc-pad) * -1) 0;\r
}\r
.dental-template__hero-frame {\r
  aspect-ratio: 16 / 7.2;\r
  overflow: hidden;\r
  background: var(--dc-panel);\r
  clip-path: inset(0 calc(var(--dc-pad) * (1 - var(--e))) round calc(var(--dc-radius) * (1 - var(--e))));\r
}\r
.dental-template__hero-frame img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  object-position: 50% 40%;\r
  transform: scale(calc(1.14 - var(--e) * 0.14));\r
  transform-origin: 50% 30%;\r
}\r
.dental-template__slot {\r
  position: absolute;\r
  right: calc(var(--dc-pad) + clamp(14px, 2cqi, 34px));\r
  bottom: clamp(14px, 2cqi, 34px);\r
  display: grid;\r
  grid-template-columns: auto auto;\r
  align-items: center;\r
  gap: 2px 22px;\r
  padding: 16px 18px 16px 22px;\r
  border-radius: 22px;\r
  background: color-mix(in srgb, var(--dc-card) 88%, transparent);\r
  -webkit-backdrop-filter: blur(14px);\r
  backdrop-filter: blur(14px);\r
  color: var(--dc-fg);\r
  box-shadow: 0 20px 50px -24px rgba(5, 10, 20, 0.5);\r
}\r
.dental-template__slot > span {\r
  grid-column: 1;\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  color: var(--dc-muted);\r
}\r
.dental-template__slot > strong {\r
  grid-column: 1;\r
  font-family: var(--dc-display);\r
  font-size: clamp(18px, 1.6cqi, 24px);\r
  font-weight: 500;\r
  letter-spacing: -0.02em;\r
}\r
.dental-template__slot a {\r
  grid-column: 2;\r
  grid-row: 1 / 3;\r
  padding: 12px 18px;\r
  border-radius: 999px;\r
  background: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
  font-size: 14px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
}\r
\r
/* ── Insurers ticker ───────────────────────────────────────── */\r
.dental-template__ticker {\r
  display: flex;\r
  align-items: center;\r
  gap: clamp(20px, 3cqi, 56px);\r
  padding: 26px var(--dc-pad);\r
  border-bottom: 1px solid var(--dc-line);\r
}\r
.dental-template__ticker > p {\r
  flex: none;\r
  font-size: 12.5px;\r
  font-weight: 600;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--dc-muted);\r
}\r
.dental-template__ticker-track {\r
  flex: 1;\r
  min-width: 0;\r
  overflow: hidden;\r
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);\r
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);\r
}\r
.dental-template__ticker ul {\r
  display: flex;\r
  width: max-content;\r
  animation: dc-ticker 44s linear infinite;\r
}\r
.dental-template__ticker:hover ul {\r
  animation-play-state: paused;\r
}\r
.dental-template__ticker li {\r
  padding-right: clamp(36px, 4cqi, 72px);\r
  font-family: var(--dc-display);\r
  font-size: clamp(20px, 2cqi, 30px);\r
  letter-spacing: -0.02em;\r
  color: var(--dc-faint);\r
  white-space: nowrap;\r
}\r
@keyframes dc-ticker {\r
  to {\r
    transform: translateX(-50%);\r
  }\r
}\r
\r
/* ── Treatment finder ──────────────────────────────────────── */\r
.dental-template__finder-grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);\r
  align-items: start;\r
  gap: clamp(32px, 5cqi, 110px);\r
}\r
.dental-template__reasons {\r
  border-top: 1px solid var(--dc-line);\r
}\r
.dental-template__reasons button {\r
  display: grid;\r
  grid-template-columns: 3.2em 1fr auto;\r
  align-items: center;\r
  width: 100%;\r
  padding: clamp(14px, 1.5cqi, 24px) 0;\r
  border-bottom: 1px solid var(--dc-line);\r
  text-align: left;\r
  color: var(--dc-faint);\r
  transition: color 0.35s;\r
}\r
.dental-template__reasons button:hover,\r
.dental-template__reasons button[aria-selected='true'] {\r
  color: var(--dc-fg);\r
}\r
.dental-template__reason-no {\r
  font-size: 13px;\r
  font-weight: 600;\r
  letter-spacing: 0.1em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.dental-template__reasons button[aria-selected='true'] .dental-template__reason-no {\r
  color: var(--dc-accent-ink);\r
}\r
.dental-template__reason-label {\r
  font-family: var(--dc-display);\r
  font-size: clamp(24px, 2.6cqi, 46px);\r
  line-height: 1.12;\r
  letter-spacing: -0.03em;\r
  transition: transform 0.5s var(--dc-ease);\r
}\r
.dental-template__reasons button[aria-selected='true'] .dental-template__reason-label {\r
  transform: translateX(8px);\r
}\r
.dental-template__reason-arrow {\r
  display: grid;\r
  place-items: center;\r
  width: 42px;\r
  height: 42px;\r
  border-radius: 50%;\r
  font-size: 17px;\r
  opacity: 0;\r
  transform: translateX(-10px);\r
  transition:\r
    opacity 0.4s,\r
    transform 0.5s var(--dc-ease);\r
}\r
.dental-template__reasons button[aria-selected='true'] .dental-template__reason-arrow {\r
  opacity: 1;\r
  transform: none;\r
  background: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
}\r
.dental-template__answer {\r
  position: sticky;\r
  top: 104px;\r
  overflow: hidden;\r
  border-radius: var(--dc-radius);\r
  background: var(--dc-card);\r
  border: 1px solid var(--dc-line);\r
}\r
.dental-template__answer-photos {\r
  position: relative;\r
  aspect-ratio: 16 / 10;\r
  background: var(--dc-panel);\r
  overflow: hidden;\r
}\r
.dental-template__answer-photos img {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  opacity: 0;\r
  transform: scale(1.06);\r
  transition:\r
    opacity 0.7s var(--dc-ease),\r
    transform 1.2s var(--dc-ease);\r
}\r
.dental-template__answer-photos img[data-on] {\r
  opacity: 1;\r
  transform: none;\r
}\r
.dental-template__answer-body {\r
  display: grid;\r
  gap: 16px;\r
  justify-items: start;\r
  padding: clamp(24px, 2.6cqi, 44px);\r
  animation: dc-rise 0.7s var(--dc-ease) both;\r
}\r
.dental-template__answer-body h3 {\r
  font-family: var(--dc-display);\r
  font-size: clamp(28px, 2.6cqi, 44px);\r
  line-height: 1.08;\r
  letter-spacing: -0.03em;\r
}\r
.dental-template__answer-body > p {\r
  max-width: 48ch;\r
  color: var(--dc-muted);\r
  font-size: 16.5px;\r
}\r
.dental-template__answer-body dl {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  width: 100%;\r
  margin: 6px 0 10px;\r
  border-block: 1px solid var(--dc-line);\r
}\r
.dental-template__answer-body dl > div {\r
  padding: 16px 16px 16px 0;\r
}\r
.dental-template__answer-body dl > div + div {\r
  padding-left: 16px;\r
  border-left: 1px solid var(--dc-line);\r
}\r
.dental-template__answer-body dt {\r
  font-size: 12.5px;\r
  color: var(--dc-muted);\r
}\r
.dental-template__answer-body dd {\r
  margin: 4px 0 0;\r
  font-family: var(--dc-display);\r
  font-size: clamp(18px, 1.6cqi, 24px);\r
  letter-spacing: -0.02em;\r
}\r
\r
/* ── The studio ────────────────────────────────────────────── */\r
.dental-template__studio-grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\r
  gap: clamp(32px, 5cqi, 110px);\r
}\r
.dental-template__studio-pin {\r
  position: sticky;\r
  top: 104px;\r
  height: clamp(360px, 36cqi, 700px);\r
  overflow: hidden;\r
  border-radius: var(--dc-radius);\r
  background: var(--dc-panel);\r
}\r
.dental-template__studio-pin img {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  opacity: 0;\r
  transform: scale(1.08);\r
  transition:\r
    opacity 0.8s var(--dc-ease),\r
    transform 1.6s var(--dc-ease);\r
}\r
.dental-template__studio-pin img[data-on] {\r
  opacity: 1;\r
  transform: none;\r
}\r
.dental-template__studio-count {\r
  position: absolute;\r
  left: 18px;\r
  bottom: 18px;\r
  padding: 8px 14px;\r
  border-radius: 999px;\r
  background: color-mix(in srgb, var(--dc-card) 86%, transparent);\r
  -webkit-backdrop-filter: blur(10px);\r
  backdrop-filter: blur(10px);\r
  font-size: 13px;\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--dc-fg);\r
}\r
.dental-template__comforts li {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: center;\r
  gap: 14px;\r
  min-height: clamp(280px, 30cqi, 480px);\r
  border-top: 1px solid var(--dc-line);\r
  opacity: 0.3;\r
  transition: opacity 0.6s var(--dc-ease);\r
}\r
.dental-template__comforts li[data-on] {\r
  opacity: 1;\r
}\r
.dental-template__comfort-photo {\r
  display: none !important;\r
}\r
.dental-template__comfort-no {\r
  font-size: 13px;\r
  font-weight: 600;\r
  letter-spacing: 0.1em;\r
  color: var(--dc-accent-ink);\r
}\r
.dental-template__comforts h3 {\r
  font-family: var(--dc-display);\r
  font-size: clamp(30px, 3.2cqi, 58px);\r
  line-height: 1.05;\r
  letter-spacing: -0.035em;\r
}\r
.dental-template__comforts p {\r
  max-width: 40ch;\r
  color: var(--dc-muted);\r
  font-size: clamp(16px, 1.2cqi, 19px);\r
}\r
\r
/* ── Shade guide ───────────────────────────────────────────── */\r
.dental-template__shade {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);\r
  align-items: stretch;\r
  gap: clamp(28px, 4cqi, 80px);\r
  padding: clamp(24px, 4.4cqi, 84px);\r
  border-radius: calc(var(--dc-radius) * 1.3);\r
  background: var(--dc-panel);\r
}\r
.dental-template__shade-copy {\r
  display: grid;\r
  align-content: start;\r
  gap: 22px;\r
}\r
.dental-template__shade-text {\r
  max-width: 44ch;\r
  color: var(--dc-muted);\r
  font-size: 17px;\r
}\r
.dental-template__swatches,\r
.dental-template__days,\r
.dental-template__times {\r
  border: 0;\r
  min-width: 0;\r
}\r
.dental-template__swatches legend,\r
.dental-template__days legend,\r
.dental-template__times legend,\r
.dental-template__range > span,\r
.dental-template__field > span {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  width: 100%;\r
  margin-bottom: 10px;\r
  font-size: 13px;\r
  font-weight: 600;\r
  color: var(--dc-muted);\r
}\r
.dental-template__swatches > div {\r
  display: grid;\r
  grid-template-columns: repeat(8, minmax(0, 1fr));\r
  gap: 8px;\r
}\r
.dental-template__swatches button {\r
  aspect-ratio: 3 / 4;\r
  display: grid;\r
  place-items: end center;\r
  padding-bottom: 8px;\r
  border-radius: 10px 10px 45% 45%;\r
  background: var(--dc-swatch);\r
  border: 1px solid rgba(20, 16, 8, 0.1);\r
  color: #5b4a2e;\r
  font-size: 11.5px;\r
  font-weight: 600;\r
  transition:\r
    transform 0.35s var(--dc-ease),\r
    box-shadow 0.35s;\r
}\r
.dental-template__swatches button:hover {\r
  transform: translateY(-3px);\r
}\r
.dental-template__swatches button[aria-pressed='true'] {\r
  transform: translateY(-5px);\r
  box-shadow:\r
    0 0 0 2px var(--dc-panel),\r
    0 0 0 4px var(--dc-accent);\r
}\r
.dental-template__range {\r
  display: block;\r
}\r
.dental-template__range output {\r
  font-family: var(--dc-display);\r
  font-size: 22px;\r
  color: var(--dc-fg);\r
}\r
.dental-template__range input {\r
  -webkit-appearance: none;\r
  appearance: none;\r
  width: 100%;\r
  height: 6px;\r
  border-radius: 999px;\r
  background: var(--cg-decoration, linear-gradient(90deg, var(--dc-accent) var(--dc-fill, 50%), var(--dc-line-strong) var(--dc-fill, 50%)));\r
  cursor: pointer;\r
}\r
.dental-template__range input::-webkit-slider-thumb {\r
  -webkit-appearance: none;\r
  width: 28px;\r
  height: 28px;\r
  border-radius: 50%;\r
  background: var(--dc-card);\r
  border: 2px solid var(--dc-accent);\r
  box-shadow: 0 6px 16px -6px rgba(5, 10, 20, 0.5);\r
}\r
.dental-template__range input::-moz-range-thumb {\r
  width: 24px;\r
  height: 24px;\r
  border-radius: 50%;\r
  background: var(--dc-card);\r
  border: 2px solid var(--dc-accent);\r
}\r
.dental-template__shade-view {\r
  display: grid;\r
  align-content: center;\r
  justify-items: center;\r
  gap: clamp(20px, 2.6cqi, 40px);\r
  padding: clamp(28px, 4cqi, 72px) clamp(20px, 3cqi, 56px);\r
  border-radius: var(--dc-radius);\r
  background: var(--dc-stage);\r
  color: #f2f4f8;\r
}\r
.dental-template__teeth {\r
  width: min(100%, 520px);\r
  overflow: visible;\r
}\r
.dental-template__gum {\r
  fill: #d4908e;\r
}\r
.dental-template__edge {\r
  fill: none;\r
  stroke: rgba(150, 175, 200, 0.2);\r
  stroke-width: 6;\r
  stroke-linecap: round;\r
}\r
.dental-template__tooth {\r
  stroke: rgba(40, 28, 10, 0.18);\r
  stroke-width: 1;\r
  transition: fill 0.7s var(--dc-ease);\r
}\r
.dental-template__shine {\r
  fill: none;\r
  stroke: rgba(255, 255, 255, 0.6);\r
  stroke-width: 3.5;\r
  stroke-linecap: round;\r
}\r
.dental-template__shade-result {\r
  display: grid;\r
  justify-items: center;\r
  gap: 6px;\r
  text-align: center;\r
}\r
.dental-template__shade-names {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 16px;\r
  font-family: var(--dc-display);\r
  font-size: clamp(36px, 4.2cqi, 76px);\r
  line-height: 1;\r
  letter-spacing: -0.03em;\r
}\r
.dental-template__shade-names span {\r
  color: rgba(242, 244, 248, 0.45);\r
}\r
.dental-template__shade-result > p:last-child {\r
  color: rgba(242, 244, 248, 0.7);\r
  font-size: 15px;\r
}\r
\r
/* ── Numbers ───────────────────────────────────────────────── */\r
.dental-template__facts {\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  margin: var(--dc-space) var(--dc-pad) 0;\r
  border-block: 1px solid var(--dc-line);\r
}\r
.dental-template__facts > div {\r
  display: grid;\r
  align-content: space-between;\r
  gap: 18px;\r
  min-height: clamp(170px, 15cqi, 260px);\r
  padding: clamp(22px, 2.4cqi, 40px) clamp(16px, 2cqi, 34px);\r
}\r
.dental-template__facts > div + div {\r
  border-left: 1px solid var(--dc-line);\r
}\r
.dental-template__fact {\r
  font-family: var(--dc-display);\r
  font-size: clamp(48px, 5.6cqi, 108px);\r
  font-weight: 300;\r
  line-height: 1;\r
  letter-spacing: -0.045em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.dental-template__fact-label {\r
  max-width: 24ch;\r
  color: var(--dc-muted);\r
  font-size: 15px;\r
}\r
\r
/* ── Team ──────────────────────────────────────────────────── */\r
.dental-template__team {\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  gap: clamp(14px, 1.6cqi, 28px);\r
}\r
.dental-template__team figure {\r
  display: grid;\r
  gap: 16px;\r
}\r
.dental-template__portrait {\r
  aspect-ratio: 4 / 5;\r
  overflow: hidden;\r
  border-radius: var(--dc-radius);\r
  background: var(--dc-panel);\r
}\r
.dental-template__portrait img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  filter: grayscale(1) contrast(1.04);\r
  transform: scale(1.02);\r
  transition:\r
    filter 0.8s var(--dc-ease),\r
    transform 1.2s var(--dc-ease);\r
}\r
.dental-template__team li:hover .dental-template__portrait img {\r
  filter: none;\r
  transform: scale(1.06);\r
}\r
.dental-template__team figcaption {\r
  display: grid;\r
  gap: 2px;\r
}\r
.dental-template__team strong {\r
  font-family: var(--dc-display);\r
  font-size: clamp(21px, 1.7cqi, 28px);\r
  font-weight: 500;\r
  letter-spacing: -0.02em;\r
}\r
.dental-template__team figcaption span {\r
  color: var(--dc-muted);\r
  font-size: 15px;\r
}\r
.dental-template__team figcaption em {\r
  margin-top: 8px;\r
  font-size: 14px;\r
}\r
\r
/* ── Fees ──────────────────────────────────────────────────── */\r
.dental-template__fees-grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);\r
  align-items: start;\r
  gap: clamp(24px, 4cqi, 80px);\r
}\r
.dental-template__toggle {\r
  display: inline-flex;\r
  gap: 4px;\r
  padding: 4px;\r
  margin-bottom: 18px;\r
  border-radius: 999px;\r
  background: var(--dc-panel);\r
}\r
.dental-template__toggle button {\r
  padding: 10px 18px;\r
  border-radius: 999px;\r
  font-size: 14px;\r
  font-weight: 600;\r
  color: var(--dc-muted);\r
  transition:\r
    background 0.35s,\r
    color 0.35s;\r
}\r
.dental-template__toggle button[aria-pressed='true'] {\r
  background: var(--dc-fg);\r
  color: var(--dc-bg);\r
}\r
.dental-template__fee-table ul {\r
  border-top: 1px solid var(--dc-line);\r
  margin-bottom: 16px;\r
}\r
.dental-template__fee-table li {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 12px;\r
  padding: clamp(15px, 1.5cqi, 22px) 0;\r
  border-bottom: 1px solid var(--dc-line);\r
}\r
.dental-template__fee-table li > span:first-child {\r
  font-family: var(--dc-display);\r
  font-size: clamp(18px, 1.6cqi, 26px);\r
  letter-spacing: -0.02em;\r
}\r
.dental-template__fee-dots {\r
  flex: 1;\r
  min-width: 20px;\r
  border-bottom: 1px dotted var(--dc-line-strong);\r
  transform: translateY(-5px);\r
}\r
.dental-template__fee-table s {\r
  color: var(--dc-faint);\r
  font-size: 14px;\r
}\r
.dental-template__fee-table strong {\r
  font-family: var(--dc-display);\r
  font-size: clamp(18px, 1.6cqi, 26px);\r
  font-weight: 500;\r
  letter-spacing: -0.02em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.dental-template__fee-table strong[data-free] {\r
  color: var(--dc-accent-ink);\r
}\r
.dental-template__plan {\r
  display: grid;\r
  gap: 20px;\r
  padding: clamp(26px, 3cqi, 48px);\r
  border-radius: var(--dc-radius);\r
  background: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
}\r
.dental-template__plan-name {\r
  font-size: 13px;\r
  font-weight: 600;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  opacity: 0.8;\r
}\r
.dental-template__plan-price {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 10px;\r
}\r
.dental-template__plan-price strong {\r
  font-family: var(--dc-display);\r
  font-size: clamp(64px, 7cqi, 128px);\r
  font-weight: 300;\r
  line-height: 0.95;\r
  letter-spacing: -0.05em;\r
}\r
.dental-template__plan ul {\r
  display: grid;\r
  gap: 10px;\r
  padding-top: 18px;\r
  border-top: 1px solid color-mix(in srgb, currentColor 25%, transparent);\r
}\r
.dental-template__plan li {\r
  display: flex;\r
  gap: 12px;\r
  font-size: 16px;\r
}\r
.dental-template__plan li::before {\r
  content: '';\r
  flex: none;\r
  width: 14px;\r
  height: 8px;\r
  margin-top: 7px;\r
  border-left: 2px solid currentColor;\r
  border-bottom: 2px solid currentColor;\r
  transform: rotate(-45deg);\r
}\r
.dental-template__plan-cta {\r
  justify-self: start;\r
  padding: 13px 20px;\r
  border-radius: 999px;\r
  background: var(--dc-on-accent);\r
  color: var(--dc-accent);\r
  font-size: 14.5px;\r
  font-weight: 600;\r
  transition: transform 0.4s var(--dc-ease);\r
}\r
.dental-template__plan-cta:hover {\r
  transform: translateY(-2px);\r
}\r
\r
/* ── Reviews ───────────────────────────────────────────────── */\r
.dental-template__reviews {\r
  display: grid;\r
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr);\r
  align-items: start;\r
  gap: clamp(32px, 5cqi, 110px);\r
}\r
.dental-template__score {\r
  display: grid;\r
  gap: 14px;\r
}\r
.dental-template__score-big {\r
  font-family: var(--dc-display);\r
  font-size: clamp(120px, 15cqi, 290px);\r
  font-weight: 300;\r
  line-height: 0.88;\r
  letter-spacing: -0.06em;\r
}\r
.dental-template__score-note {\r
  color: var(--dc-muted);\r
}\r
.dental-template__bars {\r
  display: grid;\r
  gap: 8px;\r
  margin-top: 12px;\r
  max-width: 380px;\r
}\r
.dental-template__bars li {\r
  display: grid;\r
  grid-template-columns: 54px 1fr 40px;\r
  align-items: center;\r
  gap: 12px;\r
  font-size: 13px;\r
  color: var(--dc-muted);\r
  font-variant-numeric: tabular-nums;\r
}\r
.dental-template__bars li span:last-child {\r
  text-align: right;\r
}\r
.dental-template__bar {\r
  height: 6px;\r
  border-radius: 999px;\r
  background: var(--dc-line);\r
  overflow: hidden;\r
}\r
.dental-template__bar i {\r
  display: block;\r
  height: 100%;\r
  width: var(--dc-w);\r
  border-radius: inherit;\r
  background: var(--dc-accent);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
  transition: transform 1.4s var(--dc-ease) 0.3s;\r
}\r
.dental-template__score[data-shown] .dental-template__bar i {\r
  transform: none;\r
}\r
.dental-template__quotes {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: clamp(14px, 1.6cqi, 28px);\r
}\r
.dental-template__quotes li {\r
  display: grid;\r
  align-content: space-between;\r
  gap: 28px;\r
  padding: clamp(24px, 2.6cqi, 44px);\r
  border-radius: var(--dc-radius);\r
  background: var(--dc-card);\r
  border: 1px solid var(--dc-line);\r
}\r
.dental-template__quotes li:first-child {\r
  grid-column: 1 / -1;\r
}\r
.dental-template__quotes blockquote p {\r
  font-family: var(--dc-display);\r
  font-size: clamp(20px, 1.8cqi, 30px);\r
  line-height: 1.3;\r
  letter-spacing: -0.02em;\r
}\r
.dental-template__quotes li:first-child blockquote p {\r
  font-size: clamp(24px, 2.6cqi, 44px);\r
  line-height: 1.18;\r
}\r
.dental-template__who {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  font-size: 14px;\r
  color: var(--dc-muted);\r
  line-height: 1.4;\r
}\r
.dental-template__who strong {\r
  color: var(--dc-fg);\r
}\r
.dental-template__who img,\r
.dental-template__who > span {\r
  flex: none;\r
  width: 46px;\r
  height: 46px;\r
  border-radius: 50%;\r
  object-fit: cover;\r
  background: var(--dc-panel);\r
}\r
.dental-template__who > span {\r
  display: grid;\r
  place-items: center;\r
  background: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
  font-family: var(--dc-display);\r
  font-size: 20px;\r
}\r
\r
/* ── Booking and visit ─────────────────────────────────────── */\r
.dental-template__visit {\r
  scroll-margin-top: 80px;\r
}\r
.dental-template__visit-grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);\r
  align-items: start;\r
  gap: clamp(24px, 4cqi, 80px);\r
}\r
.dental-template__book {\r
  padding: clamp(22px, 3cqi, 48px);\r
  border-radius: calc(var(--dc-radius) * 1.2);\r
  background: var(--dc-panel);\r
}\r
.dental-template__book form {\r
  display: grid;\r
  gap: 26px;\r
}\r
.dental-template__field {\r
  display: block;\r
  min-width: 0;\r
}\r
.dental-template__field select,\r
.dental-template__field input {\r
  width: 100%;\r
  padding: 15px 16px;\r
  border-radius: 14px;\r
  border: 1px solid var(--dc-line);\r
  background: var(--dc-card);\r
  font-size: 16px;\r
  outline: none;\r
  transition: border-color 0.3s;\r
}\r
.dental-template__field select {\r
  -webkit-appearance: none;\r
  appearance: none;\r
  background-image:\r
    var(--cg-decoration, linear-gradient(45deg, transparent 50%, currentColor 50%)), var(--cg-decoration, linear-gradient(135deg, currentColor 50%, transparent 50%));\r
  background-position:\r
    calc(100% - 22px) 52%,\r
    calc(100% - 16px) 52%;\r
  background-size: 6px 6px;\r
  background-repeat: no-repeat;\r
  padding-right: 44px;\r
}\r
.dental-template__field select:focus,\r
.dental-template__field input:focus {\r
  border-color: var(--dc-accent-ink);\r
}\r
.dental-template__field input::placeholder {\r
  color: var(--dc-faint);\r
}\r
.dental-template__days > div {\r
  display: flex;\r
  gap: 8px;\r
  overflow-x: auto;\r
  padding: 2px 2px 8px;\r
  scroll-snap-type: x mandatory;\r
  scrollbar-width: none;\r
  -webkit-mask-image: linear-gradient(90deg, #000 85%, transparent);\r
  mask-image: linear-gradient(90deg, #000 85%, transparent);\r
}\r
.dental-template__days > div::-webkit-scrollbar {\r
  display: none;\r
}\r
.dental-template__days button,\r
.dental-template__day-ghost {\r
  flex: none;\r
  display: grid;\r
  justify-items: center;\r
  gap: 2px;\r
  width: 78px;\r
  padding: 12px 6px;\r
  border-radius: 18px;\r
  border: 1px solid var(--dc-line);\r
  background: var(--dc-card);\r
  scroll-snap-align: start;\r
  transition:\r
    background 0.3s,\r
    color 0.3s,\r
    border-color 0.3s;\r
}\r
.dental-template__day-ghost {\r
  height: 88px;\r
  opacity: 0.6;\r
}\r
.dental-template__days button span {\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--dc-muted);\r
}\r
.dental-template__days button strong {\r
  font-family: var(--dc-display);\r
  font-size: 26px;\r
  font-weight: 500;\r
  line-height: 1.1;\r
}\r
.dental-template__days button:hover {\r
  border-color: var(--dc-line-strong);\r
}\r
.dental-template__days button[aria-pressed='true'] {\r
  background: var(--dc-fg);\r
  border-color: var(--dc-fg);\r
  color: var(--dc-bg);\r
}\r
.dental-template__days button[aria-pressed='true'] span {\r
  color: color-mix(in srgb, var(--dc-bg) 70%, transparent);\r
}\r
.dental-template__times > div {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));\r
  gap: 8px;\r
  min-height: 48px;\r
}\r
.dental-template__times button {\r
  padding: 12px 8px;\r
  border-radius: 999px;\r
  border: 1px solid var(--dc-line);\r
  background: var(--dc-card);\r
  font-size: 14.5px;\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
  transition:\r
    background 0.3s,\r
    color 0.3s,\r
    border-color 0.3s;\r
}\r
.dental-template__times button:hover:not(:disabled) {\r
  border-color: var(--dc-accent-ink);\r
}\r
.dental-template__times button:disabled {\r
  color: var(--dc-faint);\r
  text-decoration: line-through;\r
  background: transparent;\r
  cursor: not-allowed;\r
}\r
.dental-template__times button[aria-pressed='true'] {\r
  background: var(--dc-accent);\r
  border-color: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
}\r
.dental-template__pair {\r
  display: grid;\r
  grid-template-columns: 1fr 1fr;\r
  gap: 14px;\r
}\r
.dental-template__submit {\r
  width: 100%;\r
  padding-block: 18px;\r
  font-size: 16px;\r
}\r
.dental-template__done {\r
  display: grid;\r
  justify-items: start;\r
  gap: 14px;\r
  padding: clamp(10px, 2cqi, 30px) 0;\r
  animation: dc-rise 0.7s var(--dc-ease) both;\r
}\r
.dental-template__done .dental-template__mark {\r
  width: 56px;\r
  height: 56px;\r
}\r
.dental-template__done h3 {\r
  font-family: var(--dc-display);\r
  font-size: clamp(34px, 3.6cqi, 60px);\r
  line-height: 1.05;\r
  letter-spacing: -0.035em;\r
}\r
.dental-template__done > p:nth-of-type(1) {\r
  font-size: 18px;\r
}\r
.dental-template__info {\r
  display: grid;\r
  gap: 0;\r
}\r
.dental-template__info-block {\r
  display: grid;\r
  gap: 12px;\r
  padding: 24px 0;\r
  border-top: 1px solid var(--dc-line);\r
  font-size: 17px;\r
}\r
.dental-template__info-block:first-child {\r
  padding-top: 0;\r
  border-top: 0;\r
}\r
.dental-template__info-label {\r
  justify-content: space-between;\r
}\r
.dental-template__hours {\r
  display: grid;\r
  gap: 2px;\r
  font-size: 15.5px;\r
}\r
.dental-template__hours li {\r
  display: flex;\r
  justify-content: space-between;\r
  gap: 16px;\r
  padding: 6px 12px;\r
  margin-inline: -12px;\r
  border-radius: 10px;\r
  color: var(--dc-muted);\r
}\r
.dental-template__hours li[data-today] {\r
  background: var(--dc-panel);\r
  color: var(--dc-fg);\r
  font-weight: 600;\r
}\r
.dental-template__emergency {\r
  display: grid;\r
  gap: 4px;\r
  margin-top: 8px;\r
  padding: clamp(22px, 2.4cqi, 34px);\r
  border-radius: var(--dc-radius);\r
  background: var(--dc-stage);\r
  color: #f2f4f8;\r
  transition: transform 0.4s var(--dc-ease);\r
}\r
.dental-template__emergency:hover {\r
  transform: translateY(-3px);\r
}\r
.dental-template__emergency span {\r
  font-size: 14px;\r
  color: rgba(242, 244, 248, 0.68);\r
}\r
.dental-template__emergency strong {\r
  font-family: var(--dc-display);\r
  font-size: clamp(26px, 2.6cqi, 40px);\r
  font-weight: 400;\r
  letter-spacing: -0.03em;\r
}\r
\r
/* ── Questions ─────────────────────────────────────────────── */\r
.dental-template__faq {\r
  display: grid;\r
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);\r
  align-items: start;\r
  gap: clamp(28px, 5cqi, 110px);\r
}\r
.dental-template__faq-list {\r
  border-top: 1px solid var(--dc-line);\r
}\r
.dental-template__faq details {\r
  border-bottom: 1px solid var(--dc-line);\r
}\r
.dental-template__faq summary {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 24px;\r
  padding: clamp(18px, 1.8cqi, 28px) 0;\r
  font-family: var(--dc-display);\r
  font-size: clamp(20px, 1.9cqi, 32px);\r
  line-height: 1.2;\r
  letter-spacing: -0.025em;\r
  list-style: none;\r
  cursor: pointer;\r
}\r
.dental-template__faq summary::-webkit-details-marker {\r
  display: none;\r
}\r
.dental-template__faq summary span {\r
  position: relative;\r
  flex: none;\r
  width: 38px;\r
  height: 38px;\r
  border-radius: 50%;\r
  border: 1px solid var(--dc-line-strong);\r
  transition:\r
    transform 0.5s var(--dc-ease),\r
    background 0.3s;\r
}\r
.dental-template__faq summary span::before,\r
.dental-template__faq summary span::after {\r
  content: '';\r
  position: absolute;\r
  left: 50%;\r
  top: 50%;\r
  width: 12px;\r
  height: 1.6px;\r
  background: currentColor;\r
  transform: translate(-50%, -50%);\r
}\r
.dental-template__faq summary span::after {\r
  transform: translate(-50%, -50%) rotate(90deg);\r
}\r
.dental-template__faq details[open] summary span {\r
  transform: rotate(45deg);\r
  background: var(--dc-accent);\r
  border-color: var(--dc-accent);\r
  color: var(--dc-on-accent);\r
}\r
.dental-template__faq details p {\r
  max-width: 62ch;\r
  padding-bottom: 26px;\r
  color: var(--dc-muted);\r
  font-size: 17px;\r
}\r
\r
/* ── Footer ────────────────────────────────────────────────── */\r
.dental-template__footer {\r
  margin-top: var(--dc-space);\r
  padding: clamp(56px, 7cqi, 120px) var(--dc-pad) 28px;\r
  background: var(--dc-stage);\r
  color: #eef1f6;\r
  border-radius: calc(var(--dc-radius) * 1.4) calc(var(--dc-radius) * 1.4) 0 0;\r
  --dc-line: var(--cg-border, rgba(238, 241, 246, 0.14));\r
  --dc-muted: var(--cg-muted, rgba(238, 241, 246, 0.62));\r
}\r
.dental-template__footer em {\r
  color: color-mix(in srgb, var(--dc-accent) 55%, #ffffff);\r
}\r
.dental-template__cta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 28px;\r
  padding-bottom: clamp(48px, 6cqi, 100px);\r
}\r
.dental-template__cta h2 {\r
  font-family: var(--dc-display);\r
  font-size: clamp(48px, 8cqi, 164px);\r
  line-height: 1;\r
  letter-spacing: -0.025em;\r
  padding-bottom: 0.06em;\r
}\r
.dental-template__footer-cols {\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  gap: 28px;\r
  padding-top: 32px;\r
  border-top: 1px solid var(--dc-line);\r
  font-size: 15.5px;\r
}\r
.dental-template__footer-cols > div {\r
  display: grid;\r
  align-content: start;\r
  gap: 12px;\r
}\r
.dental-template__footer-cols ul {\r
  display: grid;\r
  gap: 4px;\r
}\r
.dental-template__footer-cols a {\r
  color: rgba(238, 241, 246, 0.86);\r
  transition: color 0.3s;\r
}\r
.dental-template__footer-cols a:hover {\r
  color: #ffffff;\r
}\r
.dental-template__wordmark {\r
  width: 100%;\r
  height: auto;\r
  margin-top: clamp(48px, 6cqi, 110px);\r
  overflow: visible;\r
}\r
.dental-template__wordmark text {\r
  font-family: var(--dc-display);\r
  font-size: 100px;\r
  font-weight: 500;\r
  letter-spacing: -0.025em;\r
  fill: color-mix(in srgb, var(--dc-accent) 55%, #ffffff);\r
}\r
.dental-template__legal {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 10px 24px;\r
  margin-top: 26px;\r
  font-size: 13px;\r
  color: var(--dc-muted);\r
}\r
\r
/* ── Smaller screens ───────────────────────────────────────── */\r
@container (max-width: 1180px) {\r
  .dental-template__nav-links {\r
    display: none;\r
  }\r
  .dental-template__burger {\r
    display: block;\r
  }\r
  .dental-template__hero-foot {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
  }\r
  .dental-template__proof {\r
    grid-column: 1 / -1;\r
    justify-content: flex-start;\r
  }\r
  .dental-template__team {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .dental-template__reviews {\r
    grid-template-columns: 1fr;\r
  }\r
}\r
@container (max-width: 900px) {\r
  .dental-template__hero-foot,\r
  .dental-template__finder-grid,\r
  .dental-template__fees-grid,\r
  .dental-template__visit-grid,\r
  .dental-template__faq,\r
  .dental-template__shade {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .dental-template__hero-frame {\r
    aspect-ratio: 4 / 3.6;\r
  }\r
  .dental-template__answer {\r
    position: relative;\r
    top: 0;\r
  }\r
  .dental-template__studio-grid {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .dental-template__studio-pin {\r
    display: none;\r
  }\r
  .dental-template__comforts {\r
    display: grid;\r
    gap: 48px;\r
  }\r
  .dental-template__comforts li {\r
    min-height: 0;\r
    opacity: 1;\r
    padding-top: 0;\r
    border-top: 0;\r
  }\r
  .dental-template__comfort-photo {\r
    display: block !important;\r
    width: 100%;\r
    aspect-ratio: 4 / 3;\r
    object-fit: cover;\r
    border-radius: var(--dc-radius);\r
    margin-bottom: 6px;\r
    background: var(--dc-panel);\r
  }\r
  .dental-template__facts {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .dental-template__facts > div:nth-child(3) {\r
    border-left: 0;\r
  }\r
  .dental-template__facts > div:nth-child(n + 3) {\r
    border-top: 1px solid var(--dc-line);\r
  }\r
  .dental-template__footer-cols {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
}\r
@container (max-width: 720px) {\r
  .dental-template__status {\r
    display: none;\r
  }\r
  .dental-template__sheet-foot span,\r
  .dental-template__info-label .dental-template__status {\r
    display: inline-flex;\r
  }\r
  .dental-template__quotes {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .dental-template__team {\r
    display: flex;\r
    overflow-x: auto;\r
    scroll-snap-type: x mandatory;\r
    margin-inline: calc(var(--dc-pad) * -1);\r
    padding-inline: var(--dc-pad);\r
    scroll-padding-inline: var(--dc-pad);\r
    scrollbar-width: none;\r
  }\r
  .dental-template__team li {\r
    flex: none;\r
    width: 72%;\r
    scroll-snap-align: start;\r
  }\r
  .dental-template__portrait img {\r
    filter: none;\r
  }\r
  .dental-template__swatches > div {\r
    grid-template-columns: repeat(8, minmax(0, 1fr));\r
    gap: 5px;\r
  }\r
  .dental-template__swatches button {\r
    font-size: 10px;\r
    padding-bottom: 5px;\r
  }\r
  .dental-template__pair {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .dental-template__answer-body dl {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .dental-template__answer-body dl > div + div {\r
    padding-left: 0;\r
    border-left: 0;\r
    border-top: 1px solid var(--dc-line);\r
  }\r
  .dental-template__answer-body dl > div {\r
    display: flex;\r
    justify-content: space-between;\r
    align-items: baseline;\r
    padding: 12px 0;\r
  }\r
  .dental-template__answer-body dd {\r
    margin: 0;\r
  }\r
  .dental-template__ticker {\r
    flex-direction: column;\r
    align-items: stretch;\r
    gap: 14px;\r
  }\r
}\r
@container (max-width: 520px) {\r
  .dental-template__nav {\r
    padding-top: 10px;\r
  }\r
  .dental-template__nav-cta {\r
    display: none;\r
  }\r
  .dental-template__nav-pill {\r
    padding-left: 16px;\r
  }\r
  .dental-template__hero-frame {\r
    aspect-ratio: 4 / 4.6;\r
  }\r
  .dental-template__slot {\r
    left: calc(var(--dc-pad) + 12px);\r
    right: calc(var(--dc-pad) + 12px);\r
    bottom: 12px;\r
    padding: 14px 14px 14px 18px;\r
  }\r
  .dental-template__actions > * {\r
    flex: 1 1 auto;\r
  }\r
  .dental-template__fee-table li {\r
    flex-wrap: wrap;\r
  }\r
  .dental-template__fee-dots {\r
    display: none;\r
  }\r
  .dental-template__fee-table li > span:first-child {\r
    flex: 1 1 60%;\r
  }\r
  .dental-template__footer-cols {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .dental-template__cta .dental-template__button--big {\r
    width: 100%;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .dental-template *,\r
  .dental-template *::before,\r
  .dental-template *::after {\r
    animation-duration: 0.01ms !important;\r
    animation-iteration-count: 1 !important;\r
    transition-duration: 0.01ms !important;\r
  }\r
  .dental-template [data-reveal] {\r
    opacity: 1;\r
    transform: none;\r
  }\r
  .dental-template__ticker ul {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};