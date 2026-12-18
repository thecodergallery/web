var e=`/*\r
 * PortfolioTemplate: a whole personal site for an independent designer and\r
 * developer. Soft lilac paper and ink (or ink and lilac in the dark), one\r
 * accent colour, Bricolage Grotesque for everything big and IBM Plex Mono\r
 * for the small labels, real photos.\r
 * Every class starts with .portfolio-template so nothing leaks into the rest\r
 * of your page. The page measures itself (container query units), so it\r
 * fills any width.\r
 */\r
@property --pf-lr {\r
  syntax: '<length>';\r
  inherits: true;\r
  initial-value: 0px;\r
}\r
\r
.portfolio-template {\r
  --pf-bg: var(--cg-bg, #efeef2);\r
  --pf-card: var(--cg-card, #f8f7fa);\r
  --pf-panel: #e4e2ea;\r
  --pf-fg: var(--cg-fg, #141218);\r
  --pf-accent-ink: color-mix(in srgb, var(--pf-accent) 62%, #141218);\r
  /* Shared typography: --cg-font-display sets headings and large figures, --cg-font-body everything else. */\r
  --pf-body: var(--cg-font-body, 'Bricolage Grotesque', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif);\r
  --pf-display: var(\r
    --cg-font-display,\r
    var(--cg-font-body, 'Bricolage Grotesque', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif)\r
  );\r
  --pf-mono: var(--cg-font-body, 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace);\r
  --pf-gutter: clamp(18px, 3cqi, 56px);\r
  --pf-pad: max(var(--pf-gutter), calc((100cqi - 1800px) / 2));\r
  --pf-space: clamp(96px, 11cqi, 200px);\r
  --pf-radius: clamp(16px, 1.7cqi, 30px);\r
  --pf-nav-h: 72px;\r
  --pf-ease: cubic-bezier(0.2, 0.7, 0.1, 1);\r
  container-type: inline-size;\r
  position: relative;\r
  overflow-x: clip;\r
  background: var(--pf-bg);\r
  color: var(--pf-fg);\r
  font-family: var(--pf-body);\r
  font-size: 16px;\r
  line-height: 1.55;\r
  font-optical-sizing: auto;\r
  -webkit-font-smoothing: antialiased;\r
  -moz-osx-font-smoothing: grayscale;\r
}\r
.portfolio-template[data-theme='dark'] {\r
  --pf-bg: var(--cg-bg, #0e0d12);\r
  --pf-card: var(--cg-card, #18161f);\r
  --pf-panel: #24212d;\r
  --pf-fg: var(--cg-fg, #eeecf4);\r
  --pf-accent-ink: color-mix(in srgb, var(--pf-accent) 78%, #ffffff);\r
}\r
/* Colours worked out from the text colour. */\r
.portfolio-template {\r
  --pf-muted: var(--cg-muted, color-mix(in srgb, var(--pf-fg) 62%, transparent));\r
  --pf-faint: color-mix(in srgb, var(--pf-fg) 38%, transparent);\r
  --pf-line: var(--cg-border, color-mix(in srgb, var(--pf-fg) 12%, transparent));\r
  --pf-line-strong: color-mix(in srgb, var(--pf-fg) 28%, transparent);\r
}\r
.portfolio-template *,\r
.portfolio-template *::before,\r
.portfolio-template *::after {\r
  box-sizing: border-box;\r
}\r
:where(.portfolio-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend) {\r
  margin: 0;\r
  padding: 0;\r
}\r
:where(.portfolio-template) :where(ul, ol) {\r
  list-style: none;\r
}\r
:where(.portfolio-template) :where(h1, h2, h3) {\r
  font-size: inherit;\r
  font-weight: inherit;\r
  letter-spacing: inherit;\r
}\r
:where(.portfolio-template) :where(h1, h2, h3, blockquote, dd),\r
:where(.portfolio-template) :where(.portfolio-template__name-line, .portfolio-template__sheet a, .portfolio-template__intro, .portfolio-template__row-name, .portfolio-template__process b, .portfolio-template__email > span) {\r
  font-family: var(--pf-display);\r
}\r
:where(.portfolio-template) :where(a) {\r
  color: inherit;\r
  text-decoration: none;\r
}\r
:where(.portfolio-template) :where(button, input, textarea) {\r
  font: inherit;\r
  color: inherit;\r
  letter-spacing: inherit;\r
  margin: 0;\r
}\r
:where(.portfolio-template) :where(button) {\r
  cursor: pointer;\r
  background: none;\r
  border: 0;\r
  padding: 0;\r
}\r
:where(.portfolio-template) :where(img) {\r
  display: block;\r
  max-width: 100%;\r
}\r
.portfolio-template svg {\r
  display: block;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.6;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
.portfolio-template :focus-visible {\r
  outline: 2px solid var(--pf-accent);\r
  outline-offset: 3px;\r
}\r
.portfolio-template ::selection {\r
  background: var(--pf-accent);\r
  color: var(--pf-on-accent);\r
}\r
.portfolio-template__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip-path: inset(50%);\r
  white-space: nowrap;\r
}\r
.portfolio-template small {\r
  font-size: inherit;\r
}\r
\r
/* Small mono label used above headings. */\r
.portfolio-template__head > small,\r
.portfolio-template__about-text > small,\r
.portfolio-template__lab-head small,\r
.portfolio-template__words > small,\r
.portfolio-template__contact-top > small {\r
  display: block;\r
  font-family: var(--pf-mono);\r
  font-size: 12.5px;\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--pf-muted);\r
  margin-bottom: clamp(18px, 2cqi, 30px);\r
}\r
.portfolio-template em {\r
  font-style: normal;\r
  font-weight: 300;\r
  font-stretch: 100%;\r
}\r
\r
/* Reveal on scroll. */\r
.portfolio-template [data-reveal] {\r
  opacity: 0;\r
  translate: 0 26px;\r
  transition:\r
    opacity 0.9s var(--pf-ease),\r
    translate 0.9s var(--pf-ease);\r
  transition-delay: calc(var(--i, 0) * 90ms);\r
}\r
.portfolio-template [data-reveal][data-shown] {\r
  opacity: 1;\r
  translate: 0 0;\r
}\r
\r
/* ── Buttons and links ─────────────────────────────────── */\r
.portfolio-template__button {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 10px;\r
  min-height: 50px;\r
  padding: 0 24px;\r
  border-radius: 999px;\r
  background: var(--pf-fg);\r
  color: var(--pf-bg);\r
  font-size: 15px;\r
  font-weight: 500;\r
  white-space: nowrap;\r
  transition:\r
    background 0.3s,\r
    color 0.3s,\r
    scale 0.3s var(--pf-ease);\r
}\r
.portfolio-template__button svg {\r
  width: 15px;\r
  height: 15px;\r
}\r
.portfolio-template__button:hover {\r
  background: var(--pf-accent);\r
  color: var(--pf-on-accent);\r
}\r
.portfolio-template__button:active {\r
  scale: 0.97;\r
}\r
.portfolio-template__button--ghost {\r
  background: transparent;\r
  color: var(--pf-fg);\r
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);\r
}\r
.portfolio-template__link {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding-bottom: 4px;\r
  font-size: 15px;\r
  font-weight: 500;\r
  box-shadow: inset 0 -1px 0 currentColor;\r
}\r
.portfolio-template__link svg {\r
  width: 13px;\r
  height: 13px;\r
  transition: translate 0.35s var(--pf-ease);\r
}\r
.portfolio-template__link:hover svg {\r
  translate: 2px -2px;\r
}\r
\r
/* ── Navbar ────────────────────────────────────────────── */\r
.portfolio-template__nav {\r
  position: sticky;\r
  top: 0;\r
  z-index: 40;\r
  display: grid;\r
  grid-template-columns: 1fr auto 1fr;\r
  align-items: center;\r
  gap: 20px;\r
  height: var(--pf-nav-h);\r
  padding: 0 var(--pf-pad);\r
  transition:\r
    background 0.4s,\r
    box-shadow 0.4s;\r
}\r
.portfolio-template__nav[data-scrolled],\r
.portfolio-template__nav[data-open] {\r
  background: color-mix(in srgb, var(--pf-bg) 84%, transparent);\r
  -webkit-backdrop-filter: blur(16px) saturate(1.3);\r
  backdrop-filter: blur(16px) saturate(1.3);\r
  box-shadow: 0 1px 0 var(--pf-line);\r
}\r
.portfolio-template__brand {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  justify-self: start;\r
  font-size: 16px;\r
  font-weight: 600;\r
  letter-spacing: -0.01em;\r
}\r
.portfolio-template__monogram {\r
  display: grid;\r
  place-items: center;\r
  width: 36px;\r
  height: 36px;\r
  border-radius: 11px;\r
  background: var(--pf-fg);\r
  color: var(--pf-bg);\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0.02em;\r
  transition:\r
    background 0.3s,\r
    color 0.3s,\r
    rotate 0.5s var(--pf-ease);\r
}\r
.portfolio-template__brand:hover .portfolio-template__monogram {\r
  background: var(--pf-accent);\r
  color: var(--pf-on-accent);\r
  rotate: -8deg;\r
}\r
.portfolio-template__nav-links {\r
  display: flex;\r
  gap: clamp(14px, 2.2cqi, 36px);\r
}\r
.portfolio-template__nav-links a {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: flex-start;\r
  gap: 4px;\r
  padding: 6px 0;\r
  font-size: 15px;\r
  font-weight: 500;\r
}\r
.portfolio-template__nav-links small,\r
.portfolio-template__sheet small {\r
  font-family: var(--pf-mono);\r
  font-size: 10px;\r
  font-weight: 400;\r
  letter-spacing: 0;\r
  color: var(--pf-faint);\r
}\r
.portfolio-template__nav-links a::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: 2px;\r
  height: 1px;\r
  background: currentColor;\r
  scale: 0 1;\r
  transform-origin: right;\r
  transition: scale 0.45s var(--pf-ease);\r
}\r
.portfolio-template__nav-links a:hover::after {\r
  scale: 1 1;\r
  transform-origin: left;\r
}\r
.portfolio-template__nav-end {\r
  display: flex;\r
  align-items: center;\r
  justify-content: flex-end;\r
  gap: 18px;\r
}\r
.portfolio-template__clock {\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
  white-space: nowrap;\r
}\r
.portfolio-template__clock b {\r
  font-weight: 500;\r
  color: var(--pf-fg);\r
  font-variant-numeric: tabular-nums;\r
}\r
.portfolio-template__status {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 40px;\r
  padding: 0 16px;\r
  border-radius: 999px;\r
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);\r
  font-size: 14px;\r
  font-weight: 500;\r
  white-space: nowrap;\r
  transition:\r
    background 0.3s,\r
    color 0.3s;\r
}\r
.portfolio-template__status:hover {\r
  background: var(--pf-fg);\r
  color: var(--pf-bg);\r
}\r
.portfolio-template__status i {\r
  position: relative;\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--pf-accent);\r
}\r
.portfolio-template__status i::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  border-radius: 50%;\r
  background: var(--pf-accent);\r
  animation: pf-ping 2.2s var(--pf-ease) infinite;\r
}\r
@keyframes pf-ping {\r
  from {\r
    opacity: 0.7;\r
    scale: 1;\r
  }\r
  to {\r
    opacity: 0;\r
    scale: 3.2;\r
  }\r
}\r
.portfolio-template__burger {\r
  display: none;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  border-radius: 50%;\r
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);\r
}\r
.portfolio-template__burger > span:first-child {\r
  position: relative;\r
  width: 16px;\r
  height: 8px;\r
}\r
.portfolio-template__burger > span:first-child::before,\r
.portfolio-template__burger > span:first-child::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  height: 1.5px;\r
  border-radius: 2px;\r
  background: currentColor;\r
  transition:\r
    translate 0.35s var(--pf-ease),\r
    rotate 0.35s var(--pf-ease);\r
}\r
.portfolio-template__burger > span:first-child::before {\r
  top: 0;\r
}\r
.portfolio-template__burger > span:first-child::after {\r
  bottom: 0;\r
}\r
.portfolio-template__nav[data-open] .portfolio-template__burger > span:first-child::before {\r
  translate: 0 3.25px;\r
  rotate: 45deg;\r
}\r
.portfolio-template__nav[data-open] .portfolio-template__burger > span:first-child::after {\r
  translate: 0 -3.25px;\r
  rotate: -45deg;\r
}\r
.portfolio-template__sheet {\r
  position: fixed;\r
  inset: var(--pf-nav-h) 0 0;\r
  z-index: 39;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: space-between;\r
  padding: 24px var(--pf-pad) 36px;\r
  background: var(--pf-bg);\r
}\r
.portfolio-template__sheet[hidden] {\r
  display: none;\r
}\r
.portfolio-template__sheet li {\r
  border-bottom: 1px solid var(--pf-line);\r
  animation: pf-sheet-in 0.6s var(--pf-ease) both;\r
  animation-delay: calc(var(--i) * 60ms);\r
}\r
.portfolio-template__sheet a {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 10px;\r
  padding: 14px 0;\r
  font-size: clamp(36px, 11cqi, 56px);\r
  font-weight: 600;\r
  font-stretch: 85%;\r
  line-height: 1;\r
  letter-spacing: -0.03em;\r
}\r
.portfolio-template__sheet-mail {\r
  font-family: var(--pf-mono);\r
  font-size: 14px;\r
  text-align: left;\r
  color: var(--pf-muted);\r
}\r
@keyframes pf-sheet-in {\r
  from {\r
    opacity: 0;\r
    translate: 0 20px;\r
  }\r
}\r
\r
/* ── Hero ──────────────────────────────────────────────── */\r
.portfolio-template__hero {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: space-between;\r
  gap: clamp(28px, 3.4cqi, 56px);\r
  min-height: calc(min(100svh, 1040px) - var(--pf-nav-h));\r
  padding: clamp(18px, 2.4cqi, 40px) var(--pf-pad) 0;\r
}\r
.portfolio-template__hero::before {\r
  content: '';\r
  position: absolute;\r
  top: -30%;\r
  right: -10%;\r
  width: 60cqi;\r
  height: 60cqi;\r
  pointer-events: none;\r
  background: var(--cg-decoration, radial-gradient(closest-side, color-mix(in srgb, var(--pf-accent) 28%, transparent), transparent));\r
}\r
.portfolio-template__hero-meta {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: repeat(3, 1fr);\r
  gap: 16px;\r
  padding-top: 14px;\r
  border-top: 1px solid var(--pf-line);\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--pf-muted);\r
  animation: pf-fade 1s var(--pf-ease) 0.6s both;\r
}\r
.portfolio-template__hero-meta span:nth-child(2) {\r
  text-align: center;\r
}\r
.portfolio-template__hero-meta span:nth-child(3) {\r
  text-align: right;\r
}\r
@keyframes pf-fade {\r
  from {\r
    opacity: 0;\r
    translate: 0 14px;\r
  }\r
}\r
.portfolio-template__stage {\r
  position: relative;\r
}\r
\r
/* The big name: one line, sized by script to fill its box. */\r
.portfolio-template__name {\r
  position: relative;\r
  width: 100%;\r
}\r
.portfolio-template__name-line {\r
  display: flex;\r
  width: max-content;\r
  padding: 0.05em 0.02em 0.24em 0;\r
  margin: -0.05em 0 -0.06em;\r
  overflow: hidden;\r
  white-space: nowrap;\r
  font-size: var(--pf-name-size, 18cqi);\r
  font-weight: 700;\r
  font-stretch: 78%;\r
  font-variation-settings: 'opsz' 96;\r
  line-height: 0.84;\r
  letter-spacing: -0.045em;\r
}\r
.portfolio-template__name-line > span {\r
  display: inline-block;\r
  animation: pf-rise 1.15s var(--pf-ease) both;\r
  animation-delay: calc(var(--i) * 50ms + 120ms);\r
}\r
@keyframes pf-rise {\r
  from {\r
    translate: 0 110%;\r
  }\r
}\r
\r
/* The lens: the portrait shows through a circle that drifts or follows the mouse. */\r
.portfolio-template__lens {\r
  --pf-lr: clamp(64px, 10cqi, 190px);\r
  position: absolute;\r
  inset: 0;\r
  pointer-events: none;\r
  clip-path: circle(var(--pf-lr) at var(--pf-lx, 66%) var(--pf-ly, 50%));\r
  transition: --pf-lr 0.6s var(--pf-ease);\r
  animation: pf-lens-in 1.4s var(--pf-ease) 0.9s both;\r
}\r
.portfolio-template__lens[data-near] {\r
  --pf-lr: clamp(80px, 13cqi, 250px);\r
}\r
@keyframes pf-lens-in {\r
  from {\r
    opacity: 0;\r
  }\r
}\r
.portfolio-template__lens > img {\r
  position: absolute;\r
  left: var(--pf-lx, 66%);\r
  top: var(--pf-ly, 50%);\r
  width: calc(var(--pf-lr) * 2.3);\r
  height: calc(var(--pf-lr) * 2.3);\r
  max-width: none;\r
  translate: -50% -50%;\r
  object-fit: cover;\r
  object-position: 50% 30%;\r
  filter: saturate(0.85) contrast(1.05);\r
}\r
.portfolio-template__lens::after {\r
  content: '';\r
  position: absolute;\r
  left: var(--pf-lx, 66%);\r
  top: var(--pf-ly, 50%);\r
  width: calc(var(--pf-lr) * 2);\r
  height: calc(var(--pf-lr) * 2);\r
  translate: -50% -50%;\r
  border-radius: 50%;\r
  box-shadow: inset 0 0 0 2px var(--pf-accent);\r
}\r
.portfolio-template__name--lens {\r
  position: absolute;\r
  inset: 0;\r
}\r
.portfolio-template__name--lens .portfolio-template__name-line {\r
  color: transparent;\r
  -webkit-text-stroke: max(1px, 0.008em) rgb(255 255 255 / 0.9);\r
}\r
\r
.portfolio-template__hero-foot {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  align-items: end;\r
  gap: clamp(20px, 2.4cqi, 40px);\r
  animation: pf-fade 1s var(--pf-ease) 0.8s both;\r
}\r
.portfolio-template__intro {\r
  grid-column: span 6;\r
  max-width: 24ch;\r
  font-size: clamp(26px, 2.7cqi, 48px);\r
  font-weight: 500;\r
  line-height: 1.08;\r
  letter-spacing: -0.025em;\r
}\r
.portfolio-template__word {\r
  display: inline-grid;\r
  vertical-align: bottom;\r
  padding: 0 0.2em;\r
  border-radius: 0.2em;\r
  background: var(--pf-accent);\r
  color: var(--pf-on-accent);\r
  overflow: hidden;\r
}\r
.portfolio-template__word > span {\r
  grid-area: 1 / 1;\r
  text-align: center;\r
  opacity: 0;\r
  translate: 0 70%;\r
  transition:\r
    opacity 0.5s var(--pf-ease),\r
    translate 0.6s var(--pf-ease);\r
}\r
.portfolio-template__word > span[data-on] {\r
  opacity: 1;\r
  translate: 0 0;\r
}\r
.portfolio-template__now-card {\r
  grid-column: span 3;\r
  display: flex;\r
  gap: 14px;\r
  align-items: center;\r
  padding: 12px 16px 12px 12px;\r
  border-radius: 18px;\r
  background: var(--pf-card);\r
  box-shadow: 0 0 0 1px var(--pf-line);\r
  font-size: 14px;\r
  line-height: 1.4;\r
}\r
.portfolio-template__now-card img {\r
  width: 56px;\r
  height: 56px;\r
  flex: none;\r
  border-radius: 12px;\r
  object-fit: cover;\r
}\r
.portfolio-template__now-card small {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  font-family: var(--pf-mono);\r
  font-size: 11px;\r
  text-transform: uppercase;\r
  letter-spacing: 0.05em;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__now-card small::before {\r
  content: '';\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: var(--pf-accent);\r
}\r
.portfolio-template__hero-actions {\r
  grid-column: span 3;\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: flex-end;\r
  gap: 10px;\r
}\r
.portfolio-template__clients {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  gap: clamp(16px, 2.6cqi, 48px);\r
  padding: 22px 0;\r
  border-top: 1px solid var(--pf-line);\r
  animation: pf-fade 1s var(--pf-ease) 1s both;\r
}\r
.portfolio-template__clients > span {\r
  flex: none;\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__clients ul {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  flex: 1;\r
  gap: 10px clamp(16px, 2.4cqi, 40px);\r
}\r
.portfolio-template__clients li {\r
  font-size: clamp(16px, 1.4cqi, 22px);\r
  font-weight: 600;\r
  font-stretch: 85%;\r
  letter-spacing: -0.02em;\r
  color: var(--pf-faint);\r
  transition: color 0.3s;\r
}\r
.portfolio-template__clients li:hover {\r
  color: var(--pf-fg);\r
}\r
\r
/* ── Section heads ─────────────────────────────────────── */\r
.portfolio-template__head {\r
  margin-bottom: clamp(40px, 5cqi, 88px);\r
}\r
.portfolio-template__head h2,\r
.portfolio-template__index-head h2,\r
.portfolio-template__lab-head h2 {\r
  max-width: 18ch;\r
  font-size: clamp(40px, 6.2cqi, 116px);\r
  font-weight: 600;\r
  font-stretch: 84%;\r
  line-height: 0.94;\r
  letter-spacing: -0.04em;\r
  text-wrap: balance;\r
}\r
\r
/* ── Case studies ──────────────────────────────────────── */\r
.portfolio-template__cases {\r
  padding: var(--pf-space) var(--pf-pad) 0;\r
}\r
.portfolio-template__stack {\r
  display: grid;\r
  gap: clamp(20px, 3cqi, 48px);\r
}\r
.portfolio-template__case {\r
  --pf-cover: 0;\r
  position: sticky;\r
  top: calc(var(--pf-nav-h) + 12px + var(--i) * 14px);\r
}\r
.portfolio-template__case article {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);\r
  height: min(calc(100svh - var(--pf-nav-h) - 72px), clamp(540px, 46cqi, 780px));\r
  min-height: 520px;\r
  border-radius: var(--pf-radius);\r
  overflow: hidden;\r
  background: var(--pf-card);\r
  box-shadow:\r
    0 0 0 1px var(--pf-line),\r
    0 -18px 50px -30px rgb(0 0 0 / 0.35);\r
  transform-origin: 50% 0;\r
  scale: calc(1 - var(--pf-cover) * 0.07);\r
}\r
.portfolio-template__case article::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  pointer-events: none;\r
  background: #000;\r
  opacity: calc(var(--pf-cover) * 0.4);\r
}\r
.portfolio-template__case-text {\r
  display: flex;\r
  flex-direction: column;\r
  gap: clamp(16px, 1.6cqi, 26px);\r
  padding: clamp(24px, 3cqi, 56px);\r
  min-width: 0;\r
}\r
.portfolio-template__case-top {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px 18px;\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  text-transform: uppercase;\r
  letter-spacing: 0.04em;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__case h3 {\r
  margin-top: auto;\r
  font-size: clamp(30px, 3.4cqi, 64px);\r
  font-weight: 600;\r
  font-stretch: 86%;\r
  line-height: 0.98;\r
  letter-spacing: -0.035em;\r
  text-wrap: balance;\r
}\r
.portfolio-template__case h3 small {\r
  display: block;\r
  margin-bottom: 12px;\r
  font-family: var(--pf-mono);\r
  font-size: 13px;\r
  font-weight: 500;\r
  font-stretch: 100%;\r
  letter-spacing: 0.02em;\r
  color: var(--pf-accent-ink);\r
}\r
.portfolio-template__case-text > p {\r
  max-width: 46ch;\r
  color: var(--pf-muted);\r
  font-size: clamp(15px, 1.1cqi, 18px);\r
}\r
.portfolio-template__stats {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  gap: 16px;\r
  padding-top: 20px;\r
  border-top: 1px solid var(--pf-line);\r
}\r
.portfolio-template__stats div {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  justify-content: flex-end;\r
  gap: 4px;\r
}\r
.portfolio-template__stats dd {\r
  font-size: clamp(26px, 2.4cqi, 44px);\r
  font-weight: 600;\r
  font-stretch: 84%;\r
  line-height: 1;\r
  letter-spacing: -0.03em;\r
}\r
.portfolio-template__stats dt {\r
  font-family: var(--pf-mono);\r
  font-size: 11.5px;\r
  line-height: 1.35;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__case-foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 14px;\r
}\r
.portfolio-template__tags {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
.portfolio-template__tags li,\r
.portfolio-template__tools li {\r
  padding: 5px 11px;\r
  border-radius: 999px;\r
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);\r
  font-family: var(--pf-mono);\r
  font-size: 11.5px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__case-photo {\r
  position: relative;\r
  overflow: hidden;\r
  margin: 10px 10px 10px 0;\r
  border-radius: calc(var(--pf-radius) - 6px);\r
  background: var(--pf-panel);\r
}\r
.portfolio-template__case-photo img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  scale: calc(1.02 + var(--pf-cover) * 0.08);\r
  transition: scale 1.2s var(--pf-ease);\r
}\r
.portfolio-template__case-photo figcaption {\r
  position: absolute;\r
  left: 14px;\r
  bottom: 14px;\r
  padding: 7px 13px;\r
  border-radius: 999px;\r
  background: rgb(20 18 24 / 0.55);\r
  -webkit-backdrop-filter: blur(10px);\r
  backdrop-filter: blur(10px);\r
  color: #fff;\r
  font-family: var(--pf-mono);\r
  font-size: 11.5px;\r
}\r
\r
/* ── Work index ────────────────────────────────────────── */\r
.portfolio-template__index {\r
  padding: var(--pf-space) var(--pf-pad) 0;\r
}\r
.portfolio-template__index-head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 24px;\r
  margin-bottom: clamp(28px, 3.4cqi, 56px);\r
}\r
.portfolio-template__index-head sup {\r
  font-family: var(--pf-mono);\r
  font-size: 14px;\r
  font-weight: 500;\r
  letter-spacing: 0;\r
  vertical-align: top;\r
  color: var(--pf-accent-ink);\r
}\r
.portfolio-template__filters,\r
.portfolio-template__chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
.portfolio-template__filters button,\r
.portfolio-template__chips button {\r
  height: 38px;\r
  padding: 0 16px;\r
  border-radius: 999px;\r
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);\r
  font-size: 14px;\r
  font-weight: 500;\r
  transition:\r
    background 0.25s,\r
    color 0.25s,\r
    box-shadow 0.25s;\r
}\r
.portfolio-template__filters button:hover,\r
.portfolio-template__chips button:hover {\r
  box-shadow: inset 0 0 0 1px var(--pf-fg);\r
}\r
.portfolio-template__filters button[aria-pressed='true'],\r
.portfolio-template__chips button[aria-pressed='true'] {\r
  background: var(--pf-fg);\r
  color: var(--pf-bg);\r
  box-shadow: none;\r
}\r
.portfolio-template__rows {\r
  position: relative;\r
}\r
.portfolio-template__rows > ul {\r
  border-top: 1px solid var(--pf-line);\r
}\r
.portfolio-template__row {\r
  position: relative;\r
  border-bottom: 1px solid var(--pf-line);\r
}\r
.portfolio-template__row > button {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: 90px minmax(0, 1.7fr) minmax(0, 1fr) minmax(0, 1fr) 28px;\r
  align-items: center;\r
  gap: 20px;\r
  width: 100%;\r
  padding: clamp(18px, 1.9cqi, 30px) 0;\r
  text-align: left;\r
  isolation: isolate;\r
}\r
.portfolio-template__row > button::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0 calc(var(--pf-gutter) * -0.5);\r
  z-index: -1;\r
  border-radius: 14px;\r
  background: var(--pf-accent);\r
  scale: 1 0;\r
  transform-origin: 50% 100%;\r
  transition: scale 0.5s var(--pf-ease);\r
}\r
.portfolio-template__row-year,\r
.portfolio-template__row-kind,\r
.portfolio-template__row-role {\r
  font-family: var(--pf-mono);\r
  font-size: 12.5px;\r
  color: var(--pf-muted);\r
  transition: color 0.3s;\r
}\r
.portfolio-template__row-name {\r
  font-size: clamp(28px, 3.4cqi, 60px);\r
  font-weight: 600;\r
  font-stretch: 84%;\r
  line-height: 1;\r
  letter-spacing: -0.035em;\r
  transition: translate 0.5s var(--pf-ease);\r
}\r
.portfolio-template__row-thumb {\r
  display: none;\r
  width: 64px;\r
  height: 48px;\r
  border-radius: 8px;\r
  object-fit: cover;\r
}\r
.portfolio-template__row-plus {\r
  position: relative;\r
  width: 18px;\r
  height: 18px;\r
  justify-self: end;\r
  transition: rotate 0.45s var(--pf-ease);\r
}\r
.portfolio-template__row-plus::before,\r
.portfolio-template__row-plus::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  top: 50%;\r
  height: 1.5px;\r
  margin-top: -0.75px;\r
  background: currentColor;\r
}\r
.portfolio-template__row-plus::after {\r
  rotate: 90deg;\r
}\r
.portfolio-template__row[data-open] .portfolio-template__row-plus {\r
  rotate: 45deg;\r
}\r
.portfolio-template__row-body {\r
  display: grid;\r
  grid-template-rows: 0fr;\r
  transition: grid-template-rows 0.6s var(--pf-ease);\r
}\r
.portfolio-template__row-body > div {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\r
  align-items: end;\r
  gap: clamp(20px, 3cqi, 56px);\r
  min-height: 0;\r
  overflow: hidden;\r
}\r
.portfolio-template__row-body img {\r
  width: 100%;\r
  aspect-ratio: 16 / 10;\r
  object-fit: cover;\r
  border-radius: 14px;\r
}\r
.portfolio-template__row-body p {\r
  max-width: 40ch;\r
  margin-bottom: 18px;\r
  font-size: clamp(18px, 1.5cqi, 24px);\r
  line-height: 1.3;\r
  letter-spacing: -0.01em;\r
}\r
.portfolio-template__row[data-open] .portfolio-template__row-body {\r
  grid-template-rows: 1fr;\r
}\r
.portfolio-template__row[data-open] .portfolio-template__row-body > div {\r
  padding-bottom: clamp(20px, 2.4cqi, 36px);\r
}\r
.portfolio-template__follow {\r
  position: absolute;\r
  left: 0;\r
  top: 0;\r
  z-index: 3;\r
  width: clamp(220px, 21cqi, 380px);\r
  aspect-ratio: 4 / 3;\r
  overflow: hidden;\r
  border-radius: 14px;\r
  pointer-events: none;\r
  translate: calc(var(--pf-fx, 50%) - 50%) calc(var(--pf-fy, 0px) - 50%);\r
  scale: 0.4;\r
  opacity: 0;\r
  rotate: -4deg;\r
  box-shadow: 0 30px 60px -24px rgb(0 0 0 / 0.45);\r
  transition:\r
    translate 0.55s var(--pf-ease),\r
    scale 0.45s var(--pf-ease),\r
    opacity 0.3s,\r
    rotate 0.6s var(--pf-ease);\r
}\r
.portfolio-template__follow[data-on] {\r
  scale: 1;\r
  opacity: 1;\r
  rotate: 0deg;\r
}\r
.portfolio-template__follow img {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  opacity: 0;\r
  scale: 1.1;\r
  transition:\r
    opacity 0.35s,\r
    scale 0.6s var(--pf-ease);\r
}\r
.portfolio-template__follow img[data-on] {\r
  opacity: 1;\r
  scale: 1;\r
}\r
@media (hover: hover) and (pointer: fine) {\r
  .portfolio-template__row:not([data-open]) > button:hover::before {\r
    scale: 1 1;\r
  }\r
  .portfolio-template__row:not([data-open]) > button:hover {\r
    color: var(--pf-on-accent);\r
  }\r
  .portfolio-template__row:not([data-open]) > button:hover span {\r
    color: inherit;\r
  }\r
  .portfolio-template__row:not([data-open]) > button:hover .portfolio-template__row-name {\r
    translate: 14px 0;\r
  }\r
}\r
@media (hover: none), (pointer: coarse) {\r
  .portfolio-template__follow {\r
    display: none;\r
  }\r
  .portfolio-template__row > button {\r
    grid-template-columns: 64px minmax(0, 1fr) 64px 24px;\r
  }\r
  .portfolio-template__row-kind,\r
  .portfolio-template__row-role {\r
    display: none;\r
  }\r
  .portfolio-template__row-thumb {\r
    display: block;\r
  }\r
}\r
\r
/* ── About ─────────────────────────────────────────────── */\r
.portfolio-template__about {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\r
  align-items: center;\r
  gap: clamp(32px, 6cqi, 120px);\r
  padding: var(--pf-space) var(--pf-pad) 0;\r
}\r
.portfolio-template__desk {\r
  position: relative;\r
  border-radius: var(--pf-radius);\r
  overflow: hidden;\r
  background: var(--pf-panel);\r
}\r
.portfolio-template__desk > img {\r
  width: 100%;\r
  aspect-ratio: 4 / 4.4;\r
  object-fit: cover;\r
}\r
.portfolio-template__pin {\r
  position: absolute;\r
  display: grid;\r
  place-items: center;\r
  width: 34px;\r
  height: 34px;\r
  translate: -50% -50%;\r
  border-radius: 50%;\r
  background: var(--pf-accent);\r
  color: var(--pf-on-accent);\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  font-weight: 500;\r
  box-shadow: 0 6px 20px -6px rgb(0 0 0 / 0.5);\r
  transition:\r
    scale 0.35s var(--pf-ease),\r
    background 0.3s,\r
    color 0.3s;\r
}\r
.portfolio-template__pin::after {\r
  content: '';\r
  position: absolute;\r
  inset: -6px;\r
  border-radius: 50%;\r
  box-shadow: 0 0 0 1.5px var(--pf-accent);\r
  opacity: 0;\r
  animation: pf-pin 2.4s var(--pf-ease) infinite;\r
}\r
.portfolio-template__pin[aria-pressed='true'] {\r
  background: #fff;\r
  color: #141218;\r
  scale: 1.15;\r
}\r
@keyframes pf-pin {\r
  0% {\r
    opacity: 0.9;\r
    scale: 0.7;\r
  }\r
  100% {\r
    opacity: 0;\r
    scale: 1.5;\r
  }\r
}\r
.portfolio-template__desk figcaption {\r
  position: absolute;\r
  left: 14px;\r
  right: 14px;\r
  bottom: 14px;\r
  padding: 14px 18px;\r
  border-radius: 16px;\r
  background: color-mix(in srgb, var(--pf-card) 88%, transparent);\r
  -webkit-backdrop-filter: blur(14px);\r
  backdrop-filter: blur(14px);\r
  font-size: 15px;\r
  line-height: 1.4;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__desk figcaption b {\r
  display: block;\r
  margin-bottom: 2px;\r
  font-weight: 600;\r
  color: var(--pf-fg);\r
}\r
.portfolio-template__about-text h2 {\r
  font-size: clamp(32px, 3.8cqi, 70px);\r
  font-weight: 600;\r
  font-stretch: 88%;\r
  line-height: 1.02;\r
  letter-spacing: -0.035em;\r
  text-wrap: balance;\r
}\r
.portfolio-template__about-text > p {\r
  max-width: 52ch;\r
  margin-top: clamp(20px, 2cqi, 32px);\r
  font-size: clamp(16px, 1.2cqi, 19px);\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__facts {\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  gap: 16px;\r
  margin-top: clamp(28px, 3cqi, 48px);\r
  padding-top: 20px;\r
  border-top: 1px solid var(--pf-line);\r
}\r
.portfolio-template__facts div {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  justify-content: flex-end;\r
  gap: 4px;\r
}\r
.portfolio-template__facts dd {\r
  font-size: clamp(22px, 2cqi, 36px);\r
  font-weight: 600;\r
  font-stretch: 84%;\r
  line-height: 1.05;\r
  letter-spacing: -0.025em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.portfolio-template__facts dt {\r
  font-family: var(--pf-mono);\r
  font-size: 11.5px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__now {\r
  margin-top: clamp(24px, 2.6cqi, 40px);\r
}\r
.portfolio-template__now li {\r
  display: grid;\r
  grid-template-columns: 110px minmax(0, 1fr);\r
  gap: 16px;\r
  padding: 12px 0;\r
  border-bottom: 1px solid var(--pf-line);\r
  font-size: 15px;\r
}\r
.portfolio-template__now span {\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
  padding-top: 2px;\r
}\r
\r
/* ── Services ──────────────────────────────────────────── */\r
.portfolio-template__services {\r
  padding: var(--pf-space) var(--pf-pad) 0;\r
}\r
.portfolio-template__offers {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  gap: clamp(12px, 1.2cqi, 20px);\r
}\r
.portfolio-template__offers > li {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 16px;\r
  padding: clamp(22px, 2.4cqi, 40px);\r
  border-radius: var(--pf-radius);\r
  background: var(--pf-card);\r
  box-shadow: 0 0 0 1px var(--pf-line);\r
}\r
.portfolio-template__offer-n {\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-accent-ink);\r
}\r
.portfolio-template__offers h3 {\r
  font-size: clamp(26px, 2.4cqi, 42px);\r
  font-weight: 600;\r
  font-stretch: 86%;\r
  line-height: 1;\r
  letter-spacing: -0.03em;\r
}\r
.portfolio-template__offers p {\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__offers ul {\r
  display: grid;\r
  gap: 8px;\r
  margin-bottom: auto;\r
  padding: 18px 0 8px;\r
  border-top: 1px solid var(--pf-line);\r
}\r
.portfolio-template__offers ul li {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-size: 15px;\r
}\r
.portfolio-template__offers ul li::before {\r
  content: '';\r
  width: 6px;\r
  height: 6px;\r
  flex: none;\r
  border-radius: 2px;\r
  background: var(--pf-accent);\r
}\r
.portfolio-template__offer-foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 14px;\r
  padding-top: 18px;\r
  border-top: 1px solid var(--pf-line);\r
}\r
.portfolio-template__offer-foot > span {\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__offer-foot b {\r
  display: block;\r
  font-family: var(--pf-display);\r
  font-size: 22px;\r
  font-weight: 600;\r
  letter-spacing: -0.02em;\r
  color: var(--pf-fg);\r
}\r
.portfolio-template__offer-foot button {\r
  height: 40px;\r
  padding: 0 16px;\r
  border-radius: 999px;\r
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);\r
  font-size: 14px;\r
  font-weight: 500;\r
  transition:\r
    background 0.3s,\r
    color 0.3s,\r
    box-shadow 0.3s;\r
}\r
.portfolio-template__offer-foot button:hover {\r
  background: var(--pf-fg);\r
  color: var(--pf-bg);\r
  box-shadow: none;\r
}\r
.portfolio-template__process {\r
  --pf-p: 0;\r
  margin-top: clamp(64px, 7cqi, 120px);\r
}\r
.portfolio-template__process h3 {\r
  margin-bottom: 24px;\r
  font-family: var(--pf-mono);\r
  font-size: 12.5px;\r
  font-weight: 400;\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__process ol {\r
  --pf-col-gap: clamp(16px, 2cqi, 36px);\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  gap: var(--pf-col-gap);\r
}\r
.portfolio-template__process ol li {\r
  --pf-fill: clamp(0, calc((var(--pf-p) - 0.25) / 0.3 * 4 - var(--i)), 1);\r
  position: relative;\r
  padding-top: 26px;\r
  opacity: clamp(0.3, calc(0.3 + var(--pf-fill) * 1.4), 1);\r
}\r
.portfolio-template__process ol li::before,\r
.portfolio-template__process ol li::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: calc(var(--pf-col-gap) * -1);\r
  top: 0;\r
  height: 2px;\r
  background: var(--pf-line);\r
}\r
.portfolio-template__process ol li:last-child::before,\r
.portfolio-template__process ol li:last-child::after {\r
  right: 0;\r
}\r
.portfolio-template__process ol li::after {\r
  background: var(--pf-accent);\r
  scale: var(--pf-fill) 1;\r
  transform-origin: left;\r
}\r
.portfolio-template__process small {\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__process b {\r
  display: block;\r
  margin: 6px 0 8px;\r
  font-size: clamp(26px, 2.4cqi, 42px);\r
  font-weight: 600;\r
  font-stretch: 84%;\r
  line-height: 1;\r
  letter-spacing: -0.03em;\r
}\r
.portfolio-template__process p {\r
  max-width: 30ch;\r
  color: var(--pf-muted);\r
  font-size: 15px;\r
}\r
.portfolio-template__tools {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  margin-top: clamp(40px, 4cqi, 64px);\r
}\r
\r
/* ── Lab ───────────────────────────────────────────────── */\r
.portfolio-template__lab {\r
  padding: var(--pf-space) 0 0;\r
}\r
.portfolio-template__lab-head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 24px;\r
  padding: 0 var(--pf-pad);\r
  margin-bottom: clamp(28px, 3.4cqi, 56px);\r
}\r
.portfolio-template__lab-nav {\r
  display: flex;\r
  gap: 8px;\r
}\r
.portfolio-template__lab-nav button {\r
  display: grid;\r
  place-items: center;\r
  width: 54px;\r
  height: 54px;\r
  border-radius: 50%;\r
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);\r
  transition:\r
    background 0.3s,\r
    color 0.3s,\r
    opacity 0.3s;\r
}\r
.portfolio-template__lab-nav button:hover:not(:disabled) {\r
  background: var(--pf-fg);\r
  color: var(--pf-bg);\r
}\r
.portfolio-template__lab-nav button:disabled {\r
  opacity: 0.3;\r
  cursor: default;\r
}\r
.portfolio-template__lab-nav svg {\r
  width: 18px;\r
  height: 18px;\r
}\r
.portfolio-template__rail {\r
  display: flex;\r
  gap: 16px;\r
  padding: 0 var(--pf-pad);\r
  overflow-x: auto;\r
  scroll-snap-type: x mandatory;\r
  scroll-padding-inline: var(--pf-pad);\r
  scrollbar-width: none;\r
  overscroll-behavior-x: contain;\r
  cursor: grab;\r
}\r
.portfolio-template__rail::-webkit-scrollbar {\r
  display: none;\r
}\r
.portfolio-template__rail[data-dragging] {\r
  cursor: grabbing;\r
  scroll-snap-type: none;\r
  user-select: none;\r
}\r
.portfolio-template__rail > li {\r
  flex: 0 0 clamp(250px, 25cqi, 440px);\r
  scroll-snap-align: start;\r
}\r
.portfolio-template__rail figure > img {\r
  width: 100%;\r
  aspect-ratio: 4 / 5;\r
  object-fit: cover;\r
  border-radius: var(--pf-radius);\r
  background: var(--pf-panel);\r
  transition: border-radius 0.5s var(--pf-ease);\r
}\r
.portfolio-template__rail figure:hover > img {\r
  border-radius: calc(var(--pf-radius) * 2.4);\r
}\r
.portfolio-template__rail figcaption {\r
  display: flex;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 12px;\r
  padding: 14px 4px 0;\r
}\r
.portfolio-template__rail figcaption b {\r
  font-size: 19px;\r
  font-weight: 600;\r
  letter-spacing: -0.02em;\r
}\r
.portfolio-template__rail figcaption span {\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__rail-bar {\r
  height: 2px;\r
  margin: clamp(24px, 2.6cqi, 40px) var(--pf-pad) 0;\r
  background: var(--pf-line);\r
  overflow: hidden;\r
}\r
.portfolio-template__rail-bar span {\r
  display: block;\r
  height: 100%;\r
  background: var(--pf-fg);\r
  scale: calc(0.16 + var(--pf-rail) * 0.84) 1;\r
  transform-origin: left;\r
  transition: scale 0.2s;\r
}\r
\r
/* ── Kind words (an inverted band in both themes) ──────── */\r
.portfolio-template__words {\r
  --pf-muted: color-mix(in srgb, var(--pf-bg) 62%, transparent);\r
  margin-top: var(--pf-space);\r
  padding: var(--pf-space) var(--pf-pad);\r
  background: var(--pf-fg);\r
  color: var(--pf-bg);\r
}\r
.portfolio-template__words {\r
  display: grid;\r
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);\r
  grid-template-rows: auto 1fr;\r
  column-gap: clamp(32px, 5cqi, 96px);\r
}\r
.portfolio-template__words > small {\r
  grid-column: 1;\r
  grid-row: 1;\r
}\r
.portfolio-template__quotes {\r
  display: grid;\r
  grid-column: 2;\r
  grid-row: 1 / span 2;\r
}\r
.portfolio-template__quote-nav {\r
  grid-column: 1;\r
  grid-row: 2;\r
  align-self: end;\r
}\r
.portfolio-template__quotes figure {\r
  grid-area: 1 / 1;\r
  opacity: 0;\r
  visibility: hidden;\r
  translate: 0 18px;\r
  transition:\r
    opacity 0.7s var(--pf-ease),\r
    translate 0.8s var(--pf-ease),\r
    visibility 0.7s;\r
}\r
.portfolio-template__quotes figure[data-on] {\r
  opacity: 1;\r
  visibility: visible;\r
  translate: 0 0;\r
}\r
.portfolio-template__quotes blockquote p {\r
  max-width: 24ch;\r
  font-size: clamp(28px, 4.2cqi, 80px);\r
  font-weight: 500;\r
  font-stretch: 90%;\r
  line-height: 1.04;\r
  letter-spacing: -0.035em;\r
  text-wrap: balance;\r
}\r
.portfolio-template__quotes figcaption {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  margin-top: clamp(28px, 3cqi, 48px);\r
  font-family: var(--pf-mono);\r
  font-size: 13px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__quotes figcaption img {\r
  width: 52px;\r
  height: 52px;\r
  border-radius: 50%;\r
  object-fit: cover;\r
}\r
.portfolio-template__quotes figcaption b {\r
  display: block;\r
  font-family: var(--pf-display);\r
  font-size: 17px;\r
  font-weight: 600;\r
  color: var(--pf-bg);\r
}\r
.portfolio-template__quote-nav {\r
  display: flex;\r
  gap: 8px;\r
  margin-top: clamp(32px, 3.4cqi, 56px);\r
}\r
.portfolio-template__quote-nav button {\r
  display: flex;\r
  align-items: center;\r
  width: 72px;\r
  height: 24px;\r
}\r
.portfolio-template__quote-nav span {\r
  position: relative;\r
  display: block;\r
  width: 100%;\r
  height: 2px;\r
  overflow: hidden;\r
  background: color-mix(in srgb, var(--pf-bg) 22%, transparent);\r
}\r
.portfolio-template__quote-nav button[aria-pressed='true'] span::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: var(--pf-accent);\r
  transform-origin: left;\r
  animation: pf-fill 7s linear both;\r
}\r
.portfolio-template__quote-nav[data-paused] span::after {\r
  animation-play-state: paused;\r
}\r
@keyframes pf-fill {\r
  from {\r
    scale: 0 1;\r
  }\r
}\r
\r
/* ── Recognition + writing ─────────────────────────────── */\r
.portfolio-template__notes {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: clamp(40px, 6cqi, 120px);\r
  padding: var(--pf-space) var(--pf-pad) 0;\r
}\r
.portfolio-template__notes h2 {\r
  margin-bottom: 18px;\r
  font-size: clamp(28px, 2.4cqi, 44px);\r
  font-weight: 600;\r
  font-stretch: 86%;\r
  letter-spacing: -0.03em;\r
}\r
.portfolio-template__awards,\r
.portfolio-template__posts {\r
  border-top: 1px solid var(--pf-line);\r
}\r
.portfolio-template__awards li {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) auto;\r
  gap: 16px;\r
  align-items: baseline;\r
  padding: 16px 0;\r
  border-bottom: 1px solid var(--pf-line);\r
}\r
.portfolio-template__awards b {\r
  font-weight: 600;\r
}\r
.portfolio-template__awards span {\r
  color: var(--pf-muted);\r
  font-size: 15px;\r
}\r
.portfolio-template__awards small,\r
.portfolio-template__posts small {\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__posts a {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) auto 16px;\r
  gap: 16px;\r
  align-items: center;\r
  padding: 16px 0;\r
  border-bottom: 1px solid var(--pf-line);\r
}\r
.portfolio-template__posts span {\r
  font-size: 17px;\r
  font-weight: 500;\r
  transition: translate 0.45s var(--pf-ease);\r
}\r
.portfolio-template__posts svg {\r
  width: 14px;\r
  height: 14px;\r
  color: var(--pf-muted);\r
  transition:\r
    translate 0.45s var(--pf-ease),\r
    color 0.3s;\r
}\r
.portfolio-template__posts a:hover span {\r
  translate: 8px 0;\r
}\r
.portfolio-template__posts a:hover svg {\r
  translate: 2px -2px;\r
  color: var(--pf-accent-ink);\r
}\r
\r
/* ── Contact ───────────────────────────────────────────── */\r
.portfolio-template__contact {\r
  padding: var(--pf-space) var(--pf-pad) clamp(64px, 7cqi, 120px);\r
}\r
.portfolio-template__contact-top h2 {\r
  font-size: clamp(52px, 9.4cqi, 190px);\r
  font-weight: 700;\r
  font-stretch: 78%;\r
  line-height: 0.88;\r
  letter-spacing: -0.05em;\r
}\r
.portfolio-template__contact-top h2 em {\r
  display: block;\r
  color: var(--pf-accent-ink);\r
}\r
.portfolio-template__email {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 20px;\r
  width: 100%;\r
  margin-top: clamp(32px, 4cqi, 64px);\r
  padding: clamp(18px, 2cqi, 30px) 0;\r
  border-top: 1px solid var(--pf-line);\r
  border-bottom: 1px solid var(--pf-line);\r
  text-align: left;\r
}\r
.portfolio-template__email > span {\r
  min-width: 0;\r
  overflow-wrap: anywhere;\r
  font-size: clamp(24px, 3.6cqi, 66px);\r
  font-weight: 500;\r
  line-height: 1.05;\r
  letter-spacing: -0.035em;\r
  transition:\r
    translate 0.5s var(--pf-ease),\r
    color 0.3s;\r
}\r
.portfolio-template__email:hover > span {\r
  translate: 12px 0;\r
  color: var(--pf-accent-ink);\r
}\r
.portfolio-template__email small {\r
  flex: none;\r
  padding: 8px 14px;\r
  border-radius: 999px;\r
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__contact-grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);\r
  gap: clamp(20px, 3cqi, 56px);\r
  margin-top: clamp(32px, 4cqi, 64px);\r
}\r
.portfolio-template__calendar h3 {\r
  margin-bottom: 14px;\r
  font-family: var(--pf-mono);\r
  font-size: 12.5px;\r
  font-weight: 400;\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__calendar ol {\r
  display: grid;\r
  grid-template-columns: repeat(6, minmax(0, 1fr));\r
  gap: 6px;\r
  min-height: 112px;\r
}\r
.portfolio-template__calendar li {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
  font-family: var(--pf-mono);\r
  font-size: 11.5px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__calendar li > span {\r
  color: var(--pf-fg);\r
  white-space: nowrap;\r
}\r
.portfolio-template__calendar li i {\r
  height: 64px;\r
  border-radius: 10px;\r
  background-color: var(--pf-panel);\r
}\r
.portfolio-template__calendar li[data-room='booked'] i {\r
  background-image: var(--cg-decoration, repeating-linear-gradient(-45deg, var(--pf-line-strong) 0 1px, transparent 1px 7px));\r
}\r
.portfolio-template__calendar li[data-room='few'] i {\r
  background-color: color-mix(in srgb, var(--pf-accent) 45%, var(--pf-panel));\r
}\r
.portfolio-template__calendar li[data-room='open'] i {\r
  background-color: var(--pf-accent);\r
}\r
.portfolio-template__city {\r
  position: relative;\r
  margin-top: 16px;\r
  border-radius: var(--pf-radius);\r
  overflow: hidden;\r
  background: var(--pf-panel);\r
}\r
.portfolio-template__city img {\r
  width: 100%;\r
  aspect-ratio: 16 / 10;\r
  object-fit: cover;\r
}\r
.portfolio-template__city figcaption {\r
  position: absolute;\r
  left: 14px;\r
  bottom: 14px;\r
  padding: 8px 14px;\r
  border-radius: 999px;\r
  background: rgb(20 18 24 / 0.55);\r
  -webkit-backdrop-filter: blur(10px);\r
  backdrop-filter: blur(10px);\r
  color: #fff;\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
}\r
.portfolio-template__form {\r
  display: grid;\r
  align-content: start;\r
  gap: 24px;\r
  padding: clamp(22px, 2.6cqi, 44px);\r
  border-radius: var(--pf-radius);\r
  background: var(--pf-card);\r
  box-shadow: 0 0 0 1px var(--pf-line);\r
}\r
.portfolio-template__form fieldset {\r
  border: 0;\r
  min-width: 0;\r
}\r
.portfolio-template__form legend,\r
.portfolio-template__form label > span {\r
  display: block;\r
  margin-bottom: 10px;\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
}\r
.portfolio-template__form label > span {\r
  margin-bottom: 2px;\r
}\r
.portfolio-template__fields {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: 24px;\r
}\r
.portfolio-template__form input,\r
.portfolio-template__form textarea {\r
  display: block;\r
  width: 100%;\r
  padding: 10px 0;\r
  border: 0;\r
  border-bottom: 1px solid var(--pf-line-strong);\r
  border-radius: 0;\r
  background: transparent;\r
  font-size: 18px;\r
  outline: none;\r
  transition: border-color 0.3s;\r
}\r
.portfolio-template__form textarea {\r
  resize: vertical;\r
  min-height: 96px;\r
}\r
.portfolio-template__form input:focus,\r
.portfolio-template__form textarea:focus {\r
  border-bottom-color: var(--pf-accent);\r
}\r
.portfolio-template__form ::placeholder {\r
  color: var(--pf-faint);\r
}\r
.portfolio-template__form .portfolio-template__button {\r
  justify-self: start;\r
}\r
.portfolio-template__sent {\r
  min-height: 1.5em;\r
  font-family: var(--pf-mono);\r
  font-size: 13px;\r
  color: var(--pf-accent-ink);\r
}\r
\r
/* ── Footer ────────────────────────────────────────────── */\r
.portfolio-template__footer {\r
  padding: clamp(40px, 5cqi, 80px) var(--pf-pad) 28px;\r
  border-top: 1px solid var(--pf-line);\r
}\r
.portfolio-template__footer-row {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 16px;\r
}\r
.portfolio-template__footer-row ul {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px 24px;\r
}\r
.portfolio-template__footer-row a {\r
  font-size: 15px;\r
  font-weight: 500;\r
}\r
.portfolio-template__footer-row ul a:hover {\r
  color: var(--pf-accent-ink);\r
}\r
.portfolio-template__top {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
.portfolio-template__top svg {\r
  width: 14px;\r
  height: 14px;\r
  transition: translate 0.4s var(--pf-ease);\r
}\r
.portfolio-template__top:hover svg {\r
  translate: 0 -3px;\r
}\r
.portfolio-template__footer-name {\r
  margin-top: clamp(40px, 6cqi, 110px);\r
}\r
.portfolio-template [data-reveal].portfolio-template__footer-name {\r
  opacity: 1;\r
  translate: none;\r
}\r
.portfolio-template__name--footer .portfolio-template__name-line > span {\r
  animation: none;\r
  translate: 0 110%;\r
  transition: translate 1.1s var(--pf-ease);\r
  transition-delay: calc(var(--i) * 45ms);\r
}\r
.portfolio-template__footer-name[data-shown] .portfolio-template__name-line > span {\r
  translate: 0 0;\r
}\r
.portfolio-template__legal {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 8px 24px;\r
  margin-top: 24px;\r
  font-family: var(--pf-mono);\r
  font-size: 12px;\r
  color: var(--pf-muted);\r
}\r
\r
/* ── Widths ────────────────────────────────────────────── */\r
@container (max-width: 1180px) {\r
  .portfolio-template__clock {\r
    display: none;\r
  }\r
  .portfolio-template__intro {\r
    grid-column: span 12;\r
  }\r
  .portfolio-template__now-card {\r
    grid-column: span 6;\r
  }\r
  .portfolio-template__hero-actions {\r
    grid-column: span 6;\r
  }\r
  .portfolio-template__facts {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .portfolio-template__row > button {\r
    grid-template-columns: 70px minmax(0, 1.6fr) minmax(0, 1fr) 28px;\r
  }\r
  .portfolio-template__row-role {\r
    display: none;\r
  }\r
}\r
@container (max-width: 900px) {\r
  .portfolio-template {\r
    --pf-nav-h: 64px;\r
  }\r
  .portfolio-template__nav {\r
    grid-template-columns: 1fr auto;\r
  }\r
  .portfolio-template__nav-links {\r
    display: none;\r
  }\r
  .portfolio-template__burger {\r
    display: grid;\r
  }\r
  .portfolio-template__hero-meta {\r
    grid-template-columns: 1fr 1fr;\r
  }\r
  .portfolio-template__hero-meta span:nth-child(2) {\r
    text-align: right;\r
  }\r
  .portfolio-template__hero-meta span:nth-child(3) {\r
    display: none;\r
  }\r
  .portfolio-template__now-card,\r
  .portfolio-template__hero-actions {\r
    grid-column: span 12;\r
  }\r
  .portfolio-template__hero-actions {\r
    justify-content: flex-start;\r
  }\r
  .portfolio-template__clients {\r
    flex-direction: column;\r
    align-items: flex-start;\r
    gap: 12px;\r
  }\r
  .portfolio-template__clients ul {\r
    justify-content: flex-start;\r
  }\r
  .portfolio-template__case {\r
    position: relative;\r
    top: 0;\r
  }\r
  .portfolio-template__case article {\r
    grid-template-columns: 1fr;\r
    height: auto;\r
    min-height: 0;\r
    scale: none;\r
  }\r
  .portfolio-template__case article::after {\r
    display: none;\r
  }\r
  .portfolio-template__case-photo {\r
    order: -1;\r
    aspect-ratio: 16 / 11;\r
    margin: 8px 8px 0;\r
  }\r
  .portfolio-template__case h3 {\r
    margin-top: 8px;\r
  }\r
  .portfolio-template__row-kind {\r
    display: none;\r
  }\r
  .portfolio-template__row > button {\r
    grid-template-columns: 56px minmax(0, 1fr) 28px;\r
  }\r
  .portfolio-template__row-body > div {\r
    grid-template-columns: 1fr;\r
  }\r
  .portfolio-template__about {\r
    grid-template-columns: 1fr;\r
  }\r
  .portfolio-template__offers {\r
    grid-template-columns: 1fr;\r
  }\r
  .portfolio-template__process ol {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    row-gap: 36px;\r
  }\r
  .portfolio-template__process ol li:nth-child(2)::before,\r
  .portfolio-template__process ol li:nth-child(2)::after {\r
    right: 0;\r
  }\r
  .portfolio-template__notes {\r
    grid-template-columns: 1fr;\r
  }\r
  .portfolio-template__words {\r
    grid-template-columns: 1fr;\r
  }\r
  .portfolio-template__quotes,\r
  .portfolio-template__quote-nav {\r
    grid-column: 1;\r
    grid-row: auto;\r
  }\r
  .portfolio-template__contact-grid {\r
    grid-template-columns: 1fr;\r
  }\r
  @media (hover: none), (pointer: coarse) {\r
    .portfolio-template__row > button {\r
      grid-template-columns: 48px minmax(0, 1fr) 64px 24px;\r
    }\r
  }\r
}\r
@container (max-width: 560px) {\r
  .portfolio-template__status {\r
    height: 36px;\r
    padding: 0 12px;\r
    font-size: 13px;\r
  }\r
  .portfolio-template__brand > span:last-child {\r
    display: none;\r
  }\r
  .portfolio-template__hero-meta {\r
    grid-template-columns: 1fr;\r
  }\r
  .portfolio-template__hero-meta span:nth-child(2) {\r
    display: none;\r
  }\r
  .portfolio-template__stats {\r
    gap: 10px;\r
  }\r
  .portfolio-template__stats dd {\r
    font-size: 24px;\r
  }\r
  .portfolio-template__process ol {\r
    grid-template-columns: 1fr;\r
  }\r
  .portfolio-template__process ol li::before,\r
  .portfolio-template__process ol li::after {\r
    right: 0;\r
  }\r
  .portfolio-template__fields {\r
    grid-template-columns: 1fr;\r
  }\r
  .portfolio-template__calendar ol {\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
  }\r
  .portfolio-template__awards li {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
  }\r
  .portfolio-template__awards span {\r
    grid-column: 1 / -1;\r
    grid-row: 2;\r
  }\r
  .portfolio-template__email small {\r
    display: none;\r
  }\r
  .portfolio-template__now li {\r
    grid-template-columns: 1fr;\r
    gap: 2px;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .portfolio-template *,\r
  .portfolio-template *::before,\r
  .portfolio-template *::after {\r
    animation: none !important;\r
    transition: none !important;\r
  }\r
  .portfolio-template [data-reveal] {\r
    opacity: 1;\r
    translate: none;\r
  }\r
  .portfolio-template__name-line > span {\r
    translate: none !important;\r
  }\r
}\r
`;export{e as default};