var e=`/* SaasTemplate: editorial serif on a hairline grid. One accent, two themes. */\r
.saas-template {\r
  --ss-bg: var(--cg-bg, #0a0a09);\r
  --ss-bg-2: #10100f;\r
  --ss-panel: var(--cg-card, #141413);\r
  --ss-fg: var(--cg-fg, #eeebe4);\r
  --ss-muted: var(--cg-muted, rgba(238, 235, 228, 0.62));\r
  --ss-faint: rgba(238, 235, 228, 0.38);\r
  --ss-line: var(--cg-border, rgba(238, 235, 228, 0.1));\r
  --ss-line-2: rgba(238, 235, 228, 0.2);\r
  --ss-dot: rgba(238, 235, 228, 0.13);\r
  --ss-mark: var(--ss-accent);\r
  --ss-ok: #7ad69a;\r
  --ss-bad: #f08a72;\r
  --ss-serif: 'Instrument Serif', 'Iowan Old Style', 'Palatino Linotype', Georgia, serif;\r
  --ss-sans: Geist, 'Geist Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;\r
  --ss-mono: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  --ss-pad: 20px;\r
  --ss-max: 1680px;\r
  --ss-ease: cubic-bezier(0.2, 0.8, 0.2, 1);\r
  --ss-in: cubic-bezier(0.7, 0, 0.3, 1);\r
  container-type: inline-size;\r
  position: relative;\r
  isolation: isolate;\r
  overflow-x: clip;\r
  background: var(--ss-bg);\r
  color: var(--ss-fg);\r
  font-family: var(--ss-sans);\r
  font-size: 16px;\r
  line-height: 1.55;\r
  -webkit-font-smoothing: antialiased;\r
  font-feature-settings: 'ss01', 'cv11';\r
}\r
\r
.saas-template[data-theme='light'] {\r
  --ss-bg: var(--cg-bg, #f3f1eb);\r
  --ss-bg-2: #ebe8e0;\r
  --ss-panel: var(--cg-card, #faf9f5);\r
  --ss-fg: var(--cg-fg, #121211);\r
  --ss-muted: var(--cg-muted, rgba(18, 18, 17, 0.64));\r
  --ss-faint: rgba(18, 18, 17, 0.42);\r
  --ss-line: var(--cg-border, rgba(18, 18, 17, 0.11));\r
  --ss-line-2: rgba(18, 18, 17, 0.22);\r
  --ss-dot: rgba(18, 18, 17, 0.14);\r
  --ss-mark: color-mix(in oklab, var(--ss-accent) 52%, #121211);\r
  --ss-ok: #1d8a4a;\r
  --ss-bad: #c2482c;\r
}\r
\r
/* fine grain over everything, like paper or film */\r
.saas-template::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: 50;\r
  pointer-events: none;\r
  opacity: 0.05;\r
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");\r
}\r
\r
.saas-template[data-theme='light']::after {\r
  opacity: 0.07;\r
  mix-blend-mode: multiply;\r
}\r
\r
.saas-template *,\r
.saas-template *::before,\r
.saas-template *::after {\r
  box-sizing: border-box;\r
}\r
\r
.saas-template :where(h1, h2, h3, p, ul, ol, dl, dd, figure, blockquote) {\r
  margin: 0;\r
  padding: 0;\r
}\r
\r
.saas-template :where(ul, ol) {\r
  list-style: none;\r
}\r
\r
.saas-template :where(a) {\r
  color: inherit;\r
  text-decoration: none;\r
}\r
\r
.saas-template :where(button) {\r
  font: inherit;\r
  color: inherit;\r
  background: none;\r
  border: 0;\r
  padding: 0;\r
  cursor: pointer;\r
}\r
\r
.saas-template :focus-visible {\r
  outline: 2px solid var(--ss-mark);\r
  outline-offset: 3px;\r
  border-radius: 4px;\r
}\r
\r
.saas-template em {\r
  font-style: italic;\r
}\r
\r
.saas-template__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
}\r
\r
/* ---------- shared type ---------- */\r
.saas-template__label {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  font-weight: 500;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__h2 {\r
  font-family: var(--ss-serif);\r
  font-weight: 400;\r
  font-size: clamp(2.5rem, 7.2cqi, 5.4rem);\r
  line-height: 0.98;\r
  letter-spacing: -0.02em;\r
  text-wrap: balance;\r
}\r
\r
.saas-template__h2 em,\r
.saas-template__h1 em,\r
.saas-template__finale-title em {\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__h3 {\r
  font-family: var(--ss-serif);\r
  font-weight: 400;\r
  font-size: clamp(1.9rem, 4cqi, 2.8rem);\r
  line-height: 1.02;\r
  letter-spacing: -0.015em;\r
}\r
\r
.saas-template__h4 {\r
  font-size: 17px;\r
  font-weight: 500;\r
  letter-spacing: -0.01em;\r
  line-height: 1.3;\r
}\r
\r
.saas-template__body {\r
  max-width: 46ch;\r
  color: var(--ss-muted);\r
  font-size: 17px;\r
  line-height: 1.6;\r
}\r
\r
.saas-template__fine {\r
  font-family: var(--ss-mono);\r
  font-size: 12px;\r
  color: var(--ss-faint);\r
  letter-spacing: 0.01em;\r
}\r
\r
.saas-template__section-head {\r
  display: grid;\r
  gap: 18px;\r
  max-width: var(--ss-max);\r
  margin: 0 auto 48px;\r
}\r
\r
/* ---------- buttons ---------- */\r
.saas-template__btn {\r
  --ss-h: 46px;\r
  position: relative;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 10px;\r
  height: var(--ss-h);\r
  padding: 0 18px 0 20px;\r
  border: 1px solid var(--ss-accent);\r
  border-radius: 6px;\r
  background: var(--ss-accent);\r
  color: var(--ss-on-accent);\r
  font-size: 15px;\r
  font-weight: 500;\r
  letter-spacing: -0.005em;\r
  white-space: nowrap;\r
  overflow: hidden;\r
  transition:\r
    transform 0.25s var(--ss-ease),\r
    background 0.25s ease,\r
    border-color 0.25s ease,\r
    color 0.25s ease;\r
}\r
\r
.saas-template__btn::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: currentColor;\r
  opacity: 0;\r
  transition: opacity 0.25s ease;\r
}\r
\r
.saas-template__btn:hover::before {\r
  opacity: 0.08;\r
}\r
\r
.saas-template__btn:active {\r
  transform: translateY(1px) scale(0.99);\r
}\r
\r
.saas-template__btn[data-size='sm'] {\r
  --ss-h: 38px;\r
  padding: 0 12px 0 14px;\r
  font-size: 14px;\r
}\r
\r
.saas-template__btn[data-size='lg'] {\r
  --ss-h: 54px;\r
  padding: 0 22px 0 26px;\r
  font-size: 16px;\r
}\r
\r
.saas-template__btn[data-ghost] {\r
  background: var(--ss-bg);\r
  border-color: var(--ss-line-2);\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__finale .saas-template__btn[data-ghost] {\r
  background: var(--ss-bg-2);\r
}\r
\r
.saas-template__btn[data-ghost]:hover {\r
  border-color: var(--ss-fg);\r
}\r
\r
.saas-template__arrow-icon {\r
  width: 15px;\r
  height: 15px;\r
  flex: none;\r
  stroke: currentColor;\r
  transition: transform 0.3s var(--ss-ease);\r
}\r
\r
.saas-template a:hover > .saas-template__arrow-icon,\r
.saas-template button:hover > .saas-template__arrow-icon {\r
  transform: translateX(3px);\r
}\r
\r
.saas-template__text-link {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  width: fit-content;\r
  padding-bottom: 3px;\r
  border-bottom: 1px solid var(--ss-line-2);\r
  font-size: 15px;\r
  transition: border-color 0.2s ease;\r
}\r
\r
.saas-template__text-link:hover {\r
  border-color: var(--ss-fg);\r
}\r
\r
.saas-template__live-dot {\r
  position: relative;\r
  display: inline-block;\r
  flex: none;\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: var(--ss-mark);\r
}\r
\r
.saas-template__live-dot::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  border-radius: 50%;\r
  background: inherit;\r
  animation: ss-ping 2s var(--ss-ease) infinite;\r
}\r
\r
@keyframes ss-ping {\r
  0% {\r
    transform: scale(1);\r
    opacity: 0.7;\r
  }\r
  100% {\r
    transform: scale(3.2);\r
    opacity: 0;\r
  }\r
}\r
\r
/* registration marks on framed panels */\r
.saas-template__corner {\r
  position: absolute;\r
  z-index: 3;\r
  width: 11px;\r
  height: 11px;\r
  pointer-events: none;\r
}\r
\r
.saas-template__corner::before,\r
.saas-template__corner::after {\r
  content: '';\r
  position: absolute;\r
  background: var(--ss-faint);\r
}\r
\r
.saas-template__corner::before {\r
  left: 5px;\r
  top: 0;\r
  width: 1px;\r
  height: 11px;\r
}\r
\r
.saas-template__corner::after {\r
  top: 5px;\r
  left: 0;\r
  width: 11px;\r
  height: 1px;\r
}\r
\r
.saas-template__corner[data-c='tl'] {\r
  top: -6px;\r
  left: -6px;\r
}\r
.saas-template__corner[data-c='tr'] {\r
  top: -6px;\r
  right: -6px;\r
}\r
.saas-template__corner[data-c='bl'] {\r
  bottom: -6px;\r
  left: -6px;\r
}\r
.saas-template__corner[data-c='br'] {\r
  bottom: -6px;\r
  right: -6px;\r
}\r
\r
/* reveal on scroll */\r
.saas-template [data-reveal] {\r
  opacity: 0;\r
  transform: translateY(18px);\r
  transition:\r
    opacity 0.9s var(--ss-ease),\r
    transform 0.9s var(--ss-ease);\r
}\r
\r
.saas-template [data-reveal][data-shown] {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
/* ---------- navbar ---------- */\r
.saas-template__nav {\r
  position: sticky;\r
  top: 0;\r
  z-index: 40;\r
  padding: 0 var(--ss-pad);\r
  border-bottom: 1px solid transparent;\r
  transition:\r
    background 0.4s ease,\r
    border-color 0.4s ease;\r
}\r
\r
.saas-template__nav[data-scrolled],\r
.saas-template__nav[data-open] {\r
  border-color: var(--ss-line);\r
  background: color-mix(in srgb, var(--ss-bg) 82%, transparent);\r
  backdrop-filter: blur(14px) saturate(1.2);\r
  -webkit-backdrop-filter: blur(14px) saturate(1.2);\r
}\r
\r
.saas-template__nav-inner {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  max-width: var(--ss-max);\r
  height: 64px;\r
  margin: 0 auto;\r
}\r
\r
.saas-template__brand {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin-right: auto;\r
  font-size: 17px;\r
  font-weight: 600;\r
  letter-spacing: -0.02em;\r
}\r
\r
.saas-template__mark {\r
  width: 22px;\r
  height: 22px;\r
  fill: var(--ss-fg);\r
  stroke: var(--ss-fg);\r
}\r
\r
.saas-template__mark circle {\r
  fill: var(--ss-mark);\r
  stroke: none;\r
}\r
\r
.saas-template__links {\r
  display: none;\r
}\r
\r
.saas-template__link {\r
  display: inline-flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  padding: 8px 12px;\r
  border-radius: 6px;\r
  font-size: 14px;\r
  color: var(--ss-muted);\r
  transition: color 0.2s ease;\r
}\r
\r
.saas-template__link:hover {\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__link-n {\r
  font-family: var(--ss-mono);\r
  font-size: 10px;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__signin {\r
  display: none;\r
  padding: 8px 12px;\r
  font-size: 14px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__signin:hover {\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__burger {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  width: 38px;\r
  height: 38px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 6px;\r
}\r
\r
.saas-template__burger span {\r
  position: absolute;\r
  width: 15px;\r
  height: 1.5px;\r
  background: currentColor;\r
  transition: transform 0.35s var(--ss-ease);\r
}\r
\r
.saas-template__burger span:first-child {\r
  transform: translateY(-3.5px);\r
}\r
.saas-template__burger span:last-child {\r
  transform: translateY(3.5px);\r
}\r
.saas-template__nav[data-open] .saas-template__burger span:first-child {\r
  transform: rotate(45deg);\r
}\r
.saas-template__nav[data-open] .saas-template__burger span:last-child {\r
  transform: rotate(-45deg);\r
}\r
\r
.saas-template__nav[data-open] .saas-template__links {\r
  position: absolute;\r
  top: 100%;\r
  left: 0;\r
  right: 0;\r
  display: grid;\r
  min-height: 420px;\r
  align-content: start;\r
  padding: 28px var(--ss-pad) 40px;\r
  border-bottom: 1px solid var(--ss-line);\r
  background: var(--ss-bg);\r
}\r
\r
.saas-template__nav[data-open] .saas-template__link {\r
  padding: 14px 0;\r
  border-bottom: 1px solid var(--ss-line);\r
  border-radius: 0;\r
  font-family: var(--ss-serif);\r
  font-size: 40px;\r
  line-height: 1;\r
  color: var(--ss-fg);\r
  animation: ss-rise 0.6s var(--ss-ease) both;\r
  animation-delay: calc(var(--ss-i) * 60ms);\r
}\r
\r
.saas-template__nav[data-open] .saas-template__link-n {\r
  font-size: 11px;\r
  min-width: 26px;\r
}\r
\r
.saas-template__progress {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: -1px;\r
  height: 1px;\r
  background: var(--ss-mark);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
}\r
\r
@keyframes ss-rise {\r
  from {\r
    opacity: 0;\r
    transform: translateY(16px);\r
  }\r
}\r
\r
/* ---------- hero ---------- */\r
.saas-template__hero {\r
  padding: 40px var(--ss-pad) 0;\r
}\r
\r
.saas-template__hero-grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: 28px;\r
  max-width: var(--ss-max);\r
  margin: 0 auto;\r
}\r
\r
.saas-template__news {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  width: fit-content;\r
  max-width: 100%;\r
  padding-bottom: 4px;\r
  border-bottom: 1px solid var(--ss-line-2);\r
  font-size: 13.5px;\r
  color: var(--ss-muted);\r
  transition:\r
    color 0.2s ease,\r
    border-color 0.2s ease;\r
}\r
\r
.saas-template__news:hover {\r
  color: var(--ss-fg);\r
  border-color: var(--ss-fg);\r
}\r
\r
.saas-template__news-tag {\r
  font-family: var(--ss-mono);\r
  font-size: 10.5px;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__h1 {\r
  font-family: var(--ss-serif);\r
  font-weight: 400;\r
  font-size: clamp(3.1rem, 12.4cqi, 13rem);\r
  line-height: 0.9;\r
  letter-spacing: -0.03em;\r
}\r
\r
.saas-template__word {\r
  display: inline-block;\r
  overflow: hidden;\r
  padding: 0.02em 0.04em 0.1em 0;\r
  margin-bottom: -0.1em;\r
  vertical-align: top;\r
}\r
\r
.saas-template__word > span {\r
  display: inline-block;\r
  transform: translateY(105%);\r
  transition: transform 1.1s var(--ss-ease);\r
  transition-delay: calc(var(--ss-i) * 70ms + 80ms);\r
}\r
\r
.saas-template__word + .saas-template__word {\r
  margin-left: 0.22em;\r
}\r
\r
.saas-template[data-ready] .saas-template__word > span {\r
  transform: none;\r
}\r
\r
.saas-template__hero-side {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: 18px;\r
  align-content: start;\r
  opacity: 0;\r
  transform: translateY(14px);\r
  transition:\r
    opacity 1s var(--ss-ease) 0.55s,\r
    transform 1s var(--ss-ease) 0.55s;\r
}\r
\r
.saas-template[data-ready] .saas-template__hero-side,\r
.saas-template[data-ready] .saas-template__facts,\r
.saas-template[data-ready] .saas-template__canvas-wrap {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
.saas-template__lede {\r
  max-width: 44ch;\r
  font-size: 18px;\r
  line-height: 1.55;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__signup {\r
  display: flex;\r
  align-items: stretch;\r
  gap: 8px;\r
  max-width: 460px;\r
  padding: 5px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 9px;\r
  background: var(--ss-panel);\r
  transition: border-color 0.2s ease;\r
}\r
\r
.saas-template__signup:focus-within {\r
  border-color: var(--ss-fg);\r
}\r
\r
.saas-template__input {\r
  flex: 1;\r
  min-width: 0;\r
  padding: 0 12px;\r
  border: 0;\r
  background: transparent;\r
  color: var(--ss-fg);\r
  font: inherit;\r
  font-size: 15px;\r
  outline: none;\r
}\r
\r
.saas-template__input::placeholder {\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__signup .saas-template__btn {\r
  --ss-h: 42px;\r
}\r
\r
.saas-template__signed {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  min-height: 54px;\r
  font-size: 16px;\r
}\r
\r
.saas-template__facts {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  border-top: 1px solid var(--ss-line);\r
  opacity: 0;\r
  transition: opacity 1s ease 0.75s;\r
}\r
\r
.saas-template__fact {\r
  display: grid;\r
  gap: 4px;\r
  padding: 14px 12px 0 0;\r
}\r
\r
.saas-template__fact + .saas-template__fact {\r
  padding-left: 12px;\r
  border-left: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__fact dt {\r
  font-family: var(--ss-mono);\r
  font-size: 10.5px;\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__fact dd {\r
  font-size: 15px;\r
  font-weight: 500;\r
}\r
\r
/* ---------- flow canvas (hero signature) ---------- */\r
.saas-template__canvas-wrap {\r
  max-width: var(--ss-max);\r
  margin: 56px auto 0;\r
  opacity: 0;\r
  transform: translateY(30px);\r
  transition:\r
    opacity 1.2s var(--ss-ease) 0.8s,\r
    transform 1.2s var(--ss-ease) 0.8s;\r
}\r
\r
.saas-template__canvas {\r
  position: relative;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 10px;\r
  background: var(--ss-bg-2);\r
}\r
\r
.saas-template__canvas-bar {\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  height: 44px;\r
  padding: 0 14px;\r
  border-bottom: 1px solid var(--ss-line);\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  color: var(--ss-faint);\r
  white-space: nowrap;\r
}\r
\r
.saas-template__canvas-path {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
.saas-template__canvas-path b {\r
  font-weight: 500;\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__canvas-tabs {\r
  display: none;\r
  gap: 4px;\r
  margin: 0 auto;\r
}\r
\r
.saas-template__canvas-tabs span {\r
  padding: 4px 10px;\r
  border-radius: 5px;\r
}\r
\r
.saas-template__canvas-tabs span[data-on] {\r
  color: var(--ss-fg);\r
  background: var(--ss-line);\r
}\r
\r
.saas-template__live {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  margin-left: auto;\r
  color: var(--ss-muted);\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.saas-template__canvas-body {\r
  display: grid;\r
}\r
\r
.saas-template__stage {\r
  position: relative;\r
  margin: 18px;\r
  background-image: var(--cg-decoration, radial-gradient(var(--ss-dot) 1px, transparent 1.3px));\r
  background-size: 22px 22px;\r
  background-position: center;\r
}\r
\r
.saas-template__wires {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  overflow: visible;\r
}\r
\r
.saas-template__wire {\r
  fill: none;\r
  stroke: var(--ss-line-2);\r
  stroke-width: 1.2;\r
  stroke-dasharray: 3 5;\r
  vector-effect: non-scaling-stroke;\r
  transition: stroke 0.4s ease;\r
}\r
\r
.saas-template__wire[data-on] {\r
  stroke: var(--ss-mark);\r
  stroke-dasharray: none;\r
  stroke-width: 1.4;\r
}\r
\r
.saas-template__packet {\r
  fill: var(--ss-accent);\r
  stroke: var(--ss-bg-2);\r
  stroke-width: 3;\r
  vector-effect: non-scaling-stroke;\r
}\r
\r
.saas-template__node {\r
  position: absolute;\r
  display: grid;\r
  gap: 2px;\r
  width: 148px;\r
  padding: 9px 11px 10px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 7px;\r
  background: var(--ss-panel);\r
  transform: translate(-50%, -50%);\r
  transition:\r
    border-color 0.35s ease,\r
    box-shadow 0.35s ease;\r
}\r
\r
.saas-template__node[data-lit] {\r
  border-color: var(--ss-mark);\r
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--ss-accent) 14%, transparent);\r
}\r
\r
.saas-template__node-app {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  font-family: var(--ss-mono);\r
  font-size: 10px;\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__node-app::before {\r
  content: '';\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 2px;\r
  background: var(--ss-line-2);\r
  transition: background 0.3s ease;\r
}\r
\r
.saas-template__node[data-lit] .saas-template__node-app::before {\r
  background: var(--ss-mark);\r
}\r
\r
.saas-template__node[data-kind='ai'] .saas-template__node-app::before {\r
  border-radius: 50%;\r
}\r
\r
.saas-template__node-label {\r
  font-size: 13.5px;\r
  font-weight: 500;\r
  white-space: nowrap;\r
}\r
\r
.saas-template__canvas[data-tall] .saas-template__node {\r
  width: auto;\r
  max-width: 31%;\r
  min-width: 0;\r
  padding: 7px 8px;\r
}\r
\r
.saas-template__canvas[data-tall] .saas-template__node-label {\r
  font-size: 12px;\r
  white-space: normal;\r
  line-height: 1.2;\r
}\r
\r
.saas-template__canvas[data-tall] .saas-template__node-app {\r
  font-size: 9px;\r
}\r
\r
.saas-template__log {\r
  display: grid;\r
  align-content: start;\r
  margin: 0 18px 18px;\r
  border: 1px solid var(--ss-line);\r
  border-radius: 7px;\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  font-variant-numeric: tabular-nums;\r
  overflow: hidden;\r
}\r
\r
.saas-template__log-head,\r
.saas-template__log-row {\r
  display: grid;\r
  grid-template-columns: 58px 1fr auto;\r
  gap: 10px;\r
  padding: 8px 12px;\r
}\r
\r
.saas-template__log-head {\r
  color: var(--ss-faint);\r
  text-transform: uppercase;\r
  letter-spacing: 0.06em;\r
  font-size: 10px;\r
  border-bottom: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__log-row {\r
  color: var(--ss-muted);\r
  border-bottom: 1px solid var(--ss-line);\r
  animation: ss-row 0.6s var(--ss-ease) both;\r
}\r
\r
.saas-template__log-row:first-of-type {\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__log-row:nth-child(n + 5) {\r
  display: none;\r
}\r
\r
.saas-template__log-row:last-child {\r
  border-bottom: 0;\r
}\r
\r
@keyframes ss-row {\r
  from {\r
    opacity: 0;\r
    transform: translateY(-8px);\r
    background: color-mix(in srgb, var(--ss-accent) 18%, transparent);\r
  }\r
}\r
\r
/* ---------- customer marks ---------- */\r
.saas-template__marks {\r
  display: grid;\r
  gap: 22px;\r
  max-width: calc(var(--ss-max) + 2 * var(--ss-pad));\r
  margin: 0 auto;\r
  padding: 72px var(--ss-pad) 0;\r
}\r
\r
.saas-template__marks-row {\r
  display: grid;\r
  grid-template-columns: repeat(3, 1fr);\r
  border-top: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__brandmark {\r
  display: grid;\r
  place-items: center;\r
  height: 76px;\r
  border-bottom: 1px solid var(--ss-line);\r
  font-size: 22px;\r
  color: var(--ss-muted);\r
  transition: color 0.3s ease;\r
}\r
\r
.saas-template__brandmark:not(:nth-child(3n + 1)) {\r
  border-left: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__brandmark:hover {\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__brandmark[data-style='serif'] {\r
  font-family: var(--ss-serif);\r
  font-style: italic;\r
  font-size: 28px;\r
}\r
.saas-template__brandmark[data-style='mono'] {\r
  font-family: var(--ss-mono);\r
  font-size: 15px;\r
  letter-spacing: 0.3em;\r
}\r
.saas-template__brandmark[data-style='heavy'] {\r
  font-weight: 700;\r
  letter-spacing: -0.06em;\r
  font-size: 25px;\r
}\r
.saas-template__brandmark[data-style='light'] {\r
  font-weight: 300;\r
  letter-spacing: 0.02em;\r
}\r
.saas-template__brandmark[data-style='slash'] {\r
  font-weight: 600;\r
  font-style: italic;\r
  letter-spacing: -0.03em;\r
}\r
.saas-template__brandmark[data-style='box'] {\r
  font-weight: 500;\r
  font-size: 19px;\r
}\r
.saas-template__brandmark[data-style='box']::first-letter {\r
  padding: 0 4px;\r
  margin-right: 2px;\r
  border: 1.5px solid currentColor;\r
}\r
\r
/* ---------- manifesto ---------- */\r
.saas-template__manifesto {\r
  display: grid;\r
  gap: 26px;\r
  max-width: calc(var(--ss-max) + 2 * var(--ss-pad));\r
  margin: 0 auto;\r
  padding: 130px var(--ss-pad) 110px;\r
}\r
\r
.saas-template__manifesto-text {\r
  max-width: 24ch;\r
  font-family: var(--ss-serif);\r
  font-size: clamp(2rem, 6.2cqi, 4.6rem);\r
  line-height: 1.04;\r
  letter-spacing: -0.015em;\r
}\r
\r
.saas-template__manifesto-text span {\r
  color: var(--ss-line-2);\r
  transition: color 0.35s ease;\r
}\r
\r
.saas-template__manifesto-text span[data-lit] {\r
  color: var(--ss-fg);\r
}\r
\r
/* ---------- how it works (pinned story) ---------- */\r
.saas-template__how {\r
  padding: 40px var(--ss-pad) 80px;\r
  border-top: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__how .saas-template__section-head {\r
  padding-top: 56px;\r
}\r
\r
.saas-template__how-grid {\r
  display: grid;\r
  max-width: var(--ss-max);\r
  margin: 0 auto;\r
}\r
\r
.saas-template__pin {\r
  display: none;\r
}\r
\r
.saas-template__steps {\r
  display: grid;\r
  gap: 72px;\r
}\r
\r
.saas-template__step {\r
  display: grid;\r
  gap: 14px;\r
  align-content: start;\r
}\r
\r
.saas-template__step-vis {\r
  margin-bottom: 18px;\r
}\r
\r
.saas-template__step-n {\r
  font-family: var(--ss-mono);\r
  font-size: 12px;\r
  color: var(--ss-mark);\r
}\r
\r
/* the visuals */\r
.saas-template__vis {\r
  position: relative;\r
  aspect-ratio: 5 / 4;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 10px;\r
  background-color: var(--ss-bg-2);\r
  background-image: var(--cg-decoration, radial-gradient(var(--ss-dot) 1px, transparent 1.3px));\r
  background-size: 20px 20px;\r
  overflow: hidden;\r
}\r
\r
.saas-template__vis-apps {\r
  display: grid;\r
  place-items: center;\r
}\r
\r
.saas-template__hub {\r
  position: relative;\r
  z-index: 2;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 10px 14px;\r
  border: 1px solid var(--ss-mark);\r
  border-radius: 8px;\r
  background: var(--ss-panel);\r
  font-weight: 600;\r
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--ss-accent) 12%, transparent);\r
}\r
\r
.saas-template__apps {\r
  position: absolute;\r
  inset: 8%;\r
  display: grid;\r
  grid-template-columns: repeat(4, 1fr);\r
  grid-template-rows: repeat(3, 1fr);\r
  gap: 10px;\r
}\r
\r
.saas-template__app {\r
  display: grid;\r
  place-items: center;\r
  border: 1px solid var(--ss-line);\r
  border-radius: 8px;\r
  background: var(--ss-panel);\r
  font-family: var(--ss-mono);\r
  font-size: 13px;\r
  color: var(--ss-faint);\r
  transition:\r
    color 0.4s ease,\r
    border-color 0.4s ease;\r
  transition-delay: calc(var(--ss-i) * 70ms);\r
}\r
\r
.saas-template__app:nth-child(6),\r
.saas-template__app:nth-child(7) {\r
  visibility: hidden;\r
}\r
\r
[data-on] > .saas-template__vis-apps .saas-template__app,\r
.saas-template__step[data-on] .saas-template__app {\r
  color: var(--ss-fg);\r
  border-color: var(--ss-line-2);\r
}\r
\r
[data-on] > .saas-template__vis-apps .saas-template__app::after,\r
.saas-template__step[data-on] .saas-template__app::after {\r
  content: '';\r
  position: absolute;\r
  width: 5px;\r
  height: 5px;\r
  margin: -22px 0 0 26px;\r
  border-radius: 50%;\r
  background: var(--ss-mark);\r
}\r
\r
.saas-template__app {\r
  position: relative;\r
}\r
\r
.saas-template__vis-build {\r
  display: grid;\r
  align-content: center;\r
  gap: 10px;\r
  padding: 8% 10%;\r
}\r
\r
.saas-template__block {\r
  display: grid;\r
  grid-template-columns: 50px 1fr auto;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 11px 12px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 8px;\r
  background: var(--ss-panel);\r
  font-size: 13.5px;\r
  opacity: 0.35;\r
  transform: translateX(-10px);\r
  transition:\r
    opacity 0.6s var(--ss-ease),\r
    transform 0.6s var(--ss-ease),\r
    border-color 0.6s ease;\r
  transition-delay: calc(var(--ss-i) * 140ms);\r
}\r
\r
[data-on] > .saas-template__vis-build .saas-template__block,\r
.saas-template__step[data-on] .saas-template__block {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
.saas-template__block:nth-child(3) {\r
  margin-left: 22px;\r
  border-color: var(--ss-mark);\r
}\r
\r
.saas-template__block-k {\r
  font-family: var(--ss-mono);\r
  font-size: 10.5px;\r
  text-transform: uppercase;\r
  letter-spacing: 0.06em;\r
  color: var(--ss-mark);\r
}\r
\r
.saas-template__block-a {\r
  font-family: var(--ss-mono);\r
  font-size: 10.5px;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__cursor {\r
  position: absolute;\r
  left: 62%;\r
  top: 58%;\r
  width: 14px;\r
  height: 18px;\r
  background: var(--ss-fg);\r
  clip-path: polygon(0 0, 100% 62%, 52% 64%, 74% 100%, 58% 100%, 38% 66%, 0 88%);\r
  animation: ss-cursor 4.2s var(--ss-in) infinite;\r
}\r
\r
@keyframes ss-cursor {\r
  0%,\r
  100% {\r
    transform: translate(0, 0);\r
  }\r
  40%,\r
  55% {\r
    transform: translate(-60px, -34px);\r
  }\r
}\r
\r
.saas-template__vis-chart {\r
  display: grid;\r
  grid-template-rows: auto 1fr auto;\r
  gap: 14px;\r
  padding: 7% 8%;\r
}\r
\r
.saas-template__chart-head {\r
  display: grid;\r
}\r
\r
.saas-template__chart-num {\r
  font-family: var(--ss-serif);\r
  font-size: clamp(2.6rem, 6cqi, 4rem);\r
  line-height: 1;\r
}\r
\r
.saas-template__chart-cap {\r
  font-family: var(--ss-mono);\r
  font-size: 11px;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__chart {\r
  width: 100%;\r
  height: 100%;\r
  min-height: 60px;\r
  overflow: visible;\r
}\r
\r
.saas-template__chart-grid {\r
  stroke: var(--ss-line);\r
  vector-effect: non-scaling-stroke;\r
  fill: none;\r
}\r
\r
.saas-template__chart-line {\r
  fill: none;\r
  stroke: var(--ss-mark);\r
  stroke-width: 2;\r
  vector-effect: non-scaling-stroke;\r
  stroke-dasharray: 1;\r
  stroke-dashoffset: 1;\r
  transition: stroke-dashoffset 1.6s var(--ss-ease) 0.15s;\r
}\r
\r
[data-on] > .saas-template__vis-chart .saas-template__chart-line,\r
.saas-template__step[data-on] .saas-template__chart-line {\r
  stroke-dashoffset: 0;\r
}\r
\r
.saas-template__chart-rows {\r
  display: grid;\r
  gap: 8px;\r
  font-size: 12.5px;\r
}\r
\r
.saas-template__chart-rows li {\r
  display: grid;\r
  grid-template-columns: 120px 1fr;\r
  align-items: center;\r
  gap: 10px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__chart-bar {\r
  height: 6px;\r
  border-radius: 3px;\r
  background: var(--ss-fg);\r
  width: 0;\r
  transition: width 1.1s var(--ss-ease);\r
  transition-delay: calc(var(--ss-i) * 120ms + 0.3s);\r
}\r
\r
[data-on] > .saas-template__vis-chart .saas-template__chart-bar,\r
.saas-template__step[data-on] .saas-template__chart-bar {\r
  width: var(--ss-v);\r
}\r
\r
/* ---------- features: spec sheet ---------- */\r
.saas-template__features {\r
  padding: 110px var(--ss-pad) 100px;\r
  border-top: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__spec {\r
  display: grid;\r
  gap: 1px;\r
  max-width: var(--ss-max);\r
  margin: 0 auto;\r
  border: 1px solid var(--ss-line);\r
  background: var(--ss-line);\r
}\r
\r
.saas-template__cell {\r
  position: relative;\r
  display: grid;\r
  align-content: start;\r
  gap: 12px;\r
  min-height: 260px;\r
  padding: 26px 22px 24px;\r
  background: var(--ss-bg);\r
  transition: background 0.3s ease;\r
}\r
\r
.saas-template__cell:hover {\r
  background: var(--ss-bg-2);\r
}\r
\r
.saas-template__cell-n {\r
  font-family: var(--ss-mono);\r
  font-size: 11px;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__cell-text {\r
  max-width: 40ch;\r
  font-size: 15px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__cell > :last-child:not(.saas-template__cell-text):not(h3) {\r
  margin-top: 10px;\r
}\r
\r
.saas-template__typer {\r
  display: grid;\r
  gap: 14px;\r
  padding: 16px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 8px;\r
  background: var(--ss-panel);\r
}\r
\r
.saas-template__typer-line {\r
  min-height: 2.6em;\r
  font-family: var(--ss-serif);\r
  font-size: 23px;\r
  line-height: 1.15;\r
}\r
\r
.saas-template__caret {\r
  display: inline-block;\r
  width: 2px;\r
  height: 0.95em;\r
  margin-left: 2px;\r
  vertical-align: -0.1em;\r
  background: var(--ss-mark);\r
  animation: ss-blink 1s steps(1) infinite;\r
}\r
\r
@keyframes ss-blink {\r
  50% {\r
    opacity: 0;\r
  }\r
}\r
\r
.saas-template__chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
}\r
\r
.saas-template__chip {\r
  padding: 5px 9px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 5px;\r
  font-family: var(--ss-mono);\r
  font-size: 11px;\r
  color: var(--ss-muted);\r
  opacity: 0.25;\r
  transition:\r
    opacity 0.4s ease,\r
    border-color 0.4s ease,\r
    color 0.4s ease;\r
  transition-delay: calc(var(--ss-i) * 110ms);\r
}\r
\r
.saas-template__chips[data-on] .saas-template__chip {\r
  opacity: 1;\r
  border-color: var(--ss-mark);\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__retries {\r
  display: grid;\r
  gap: 6px;\r
  font-family: var(--ss-mono);\r
  font-size: 12px;\r
}\r
\r
.saas-template__retries li {\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr) auto;\r
  align-items: center;\r
  white-space: nowrap;\r
  gap: 10px;\r
  padding: 9px 10px;\r
  border: 1px solid var(--ss-line);\r
  border-radius: 6px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__retries li span:first-child::before {\r
  content: '';\r
  display: inline-block;\r
  width: 6px;\r
  height: 6px;\r
  margin-right: 7px;\r
  border-radius: 50%;\r
  background: var(--ss-bad);\r
  vertical-align: 1px;\r
}\r
\r
.saas-template__retries li span:nth-child(2) {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
.saas-template__retries li[data-r='ok'] {\r
  color: var(--ss-fg);\r
  border-color: var(--ss-line-2);\r
}\r
\r
.saas-template__retries li[data-r='ok'] span:first-child::before {\r
  background: var(--ss-ok);\r
}\r
\r
.saas-template__approval {\r
  display: grid;\r
  gap: 14px;\r
  padding: 14px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 8px;\r
  background: var(--ss-panel);\r
}\r
\r
.saas-template__approval-top {\r
  display: grid;\r
  gap: 4px;\r
}\r
\r
.saas-template__approval-title {\r
  font-size: 14.5px;\r
  font-weight: 500;\r
}\r
\r
.saas-template__approval-state {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 7px;\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__approval-state::before {\r
  content: '';\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: #d9b54a;\r
}\r
\r
.saas-template__approval[data-state='yes'] .saas-template__approval-state::before {\r
  background: var(--ss-ok);\r
}\r
.saas-template__approval[data-state='no'] .saas-template__approval-state::before {\r
  background: var(--ss-bad);\r
}\r
\r
.saas-template__approval-actions {\r
  display: flex;\r
  gap: 8px;\r
}\r
\r
.saas-template__mini {\r
  height: 32px;\r
  padding: 0 12px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 5px;\r
  font-size: 13px;\r
  transition:\r
    border-color 0.2s ease,\r
    background 0.2s ease;\r
}\r
\r
.saas-template__mini:hover {\r
  border-color: var(--ss-fg);\r
}\r
\r
.saas-template__mini[data-primary] {\r
  background: var(--ss-accent);\r
  border-color: var(--ss-accent);\r
  color: var(--ss-on-accent);\r
}\r
\r
.saas-template__audit {\r
  display: grid;\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  -webkit-mask-image: linear-gradient(#000 55%, transparent);\r
  mask-image: linear-gradient(#000 55%, transparent);\r
}\r
\r
.saas-template__audit li {\r
  display: grid;\r
  grid-template-columns: 70px 1fr auto;\r
  gap: 10px;\r
  padding: 7px 0;\r
  border-bottom: 1px dashed var(--ss-line);\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__audit li span:first-child {\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__regions {\r
  display: grid;\r
  gap: 14px;\r
}\r
\r
.saas-template__seg {\r
  display: inline-flex;\r
  width: fit-content;\r
  padding: 3px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 7px;\r
}\r
\r
.saas-template__seg button {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  height: 32px;\r
  padding: 0 14px;\r
  border-radius: 5px;\r
  font-family: var(--ss-mono);\r
  font-size: 12px;\r
  color: var(--ss-muted);\r
  transition:\r
    background 0.25s ease,\r
    color 0.25s ease;\r
}\r
\r
.saas-template__seg button[data-on] {\r
  background: var(--ss-fg);\r
  color: var(--ss-bg);\r
}\r
\r
.saas-template__region-read {\r
  display: grid;\r
  gap: 2px;\r
  animation: ss-rise 0.5s var(--ss-ease) both;\r
}\r
\r
.saas-template__region-read span:first-child {\r
  font-family: var(--ss-serif);\r
  font-size: 34px;\r
  line-height: 1;\r
}\r
\r
.saas-template__region-read span:last-child {\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  color: var(--ss-faint);\r
}\r
\r
/* ---------- proof ---------- */\r
.saas-template__proof {\r
  display: grid;\r
  max-width: calc(var(--ss-max) + 2 * var(--ss-pad));\r
  margin: 0 auto;\r
  padding: 40px var(--ss-pad) 110px;\r
}\r
\r
.saas-template__proof-big {\r
  display: grid;\r
  gap: 10px;\r
  padding-bottom: 28px;\r
  border-bottom: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__counter {\r
  font-family: var(--ss-serif);\r
  font-size: clamp(3.4rem, 15cqi, 12rem);\r
  line-height: 0.92;\r
  letter-spacing: -0.03em;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.saas-template__proof-row {\r
  display: grid;\r
}\r
\r
.saas-template__proof-cell {\r
  display: grid;\r
  gap: 2px;\r
  padding: 20px 0;\r
  border-bottom: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__proof-cell dd {\r
  font-family: var(--ss-serif);\r
  font-size: 40px;\r
  line-height: 1;\r
}\r
\r
.saas-template__proof-cell dt {\r
  font-size: 14px;\r
  color: var(--ss-muted);\r
}\r
\r
/* ---------- pricing ---------- */\r
.saas-template__pricing {\r
  padding: 110px var(--ss-pad) 110px;\r
  border-top: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__price-controls {\r
  display: grid;\r
  gap: 24px;\r
  max-width: var(--ss-max);\r
  margin: 0 auto 28px;\r
}\r
\r
.saas-template__usage {\r
  display: grid;\r
  gap: 10px;\r
  max-width: 560px;\r
}\r
\r
.saas-template__usage-label {\r
  display: flex;\r
  justify-content: space-between;\r
  align-items: baseline;\r
  font-size: 14px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__usage-label output {\r
  font-family: var(--ss-serif);\r
  font-size: 32px;\r
  line-height: 1;\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__range {\r
  --ss-p: 50%;\r
  width: 100%;\r
  height: 22px;\r
  margin: 0;\r
  background: transparent;\r
  -webkit-appearance: none;\r
  appearance: none;\r
  cursor: pointer;\r
}\r
\r
.saas-template__range::-webkit-slider-runnable-track {\r
  height: 2px;\r
  background: var(--cg-decoration, linear-gradient(90deg, var(--ss-mark) var(--ss-p), var(--ss-line-2) var(--ss-p)));\r
}\r
\r
.saas-template__range::-moz-range-track {\r
  height: 2px;\r
  background: var(--cg-decoration, linear-gradient(90deg, var(--ss-mark) var(--ss-p), var(--ss-line-2) var(--ss-p)));\r
}\r
\r
.saas-template__range::-webkit-slider-thumb {\r
  -webkit-appearance: none;\r
  width: 20px;\r
  height: 20px;\r
  margin-top: -9px;\r
  border: 1px solid var(--ss-fg);\r
  border-radius: 4px;\r
  background: var(--ss-bg);\r
  box-shadow: inset 0 0 0 4px var(--ss-bg), inset 0 0 0 10px var(--ss-fg);\r
  transition: transform 0.2s var(--ss-ease);\r
}\r
\r
.saas-template__range::-moz-range-thumb {\r
  width: 18px;\r
  height: 18px;\r
  border: 1px solid var(--ss-fg);\r
  border-radius: 4px;\r
  background: var(--ss-bg);\r
  box-shadow: inset 0 0 0 4px var(--ss-bg), inset 0 0 0 10px var(--ss-fg);\r
}\r
\r
.saas-template__range:active::-webkit-slider-thumb {\r
  transform: scale(1.12);\r
}\r
\r
.saas-template__range:focus-visible {\r
  outline-offset: 6px;\r
}\r
\r
.saas-template__ticks {\r
  display: flex;\r
  justify-content: space-between;\r
  font-family: var(--ss-mono);\r
  font-size: 11px;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__save {\r
  padding: 1px 5px;\r
  border-radius: 3px;\r
  background: var(--ss-accent);\r
  color: var(--ss-on-accent);\r
  font-size: 10.5px;\r
}\r
\r
.saas-template__plans {\r
  display: grid;\r
  gap: 1px;\r
  max-width: var(--ss-max);\r
  margin: 0 auto;\r
  border: 1px solid var(--ss-line);\r
  background: var(--ss-line);\r
}\r
\r
.saas-template__plan {\r
  position: relative;\r
  display: grid;\r
  grid-template-rows: auto auto auto 1fr auto;\r
  gap: 16px;\r
  padding: 26px 24px 24px;\r
  background: var(--ss-bg);\r
  transition: background 0.4s ease;\r
}\r
\r
.saas-template__plan::before {\r
  content: '';\r
  position: absolute;\r
  top: -1px;\r
  left: -1px;\r
  right: -1px;\r
  height: 2px;\r
  background: var(--ss-mark);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
  transition: transform 0.6s var(--ss-ease);\r
}\r
\r
.saas-template__plan[data-fit] {\r
  background: var(--ss-bg-2);\r
}\r
\r
.saas-template__plan[data-fit]::before {\r
  transform: none;\r
}\r
\r
.saas-template__plan-top {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 10px;\r
  min-height: 24px;\r
}\r
\r
.saas-template__plan-name {\r
  font-size: 15px;\r
  font-weight: 500;\r
}\r
\r
.saas-template__fit {\r
  padding: 3px 7px;\r
  border-radius: 4px;\r
  background: var(--ss-accent);\r
  color: var(--ss-on-accent);\r
  font-family: var(--ss-mono);\r
  font-size: 10.5px;\r
  animation: ss-rise 0.4s var(--ss-ease) both;\r
}\r
\r
.saas-template__plan-text {\r
  font-size: 14.5px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__price {\r
  display: flex;\r
  align-items: baseline;\r
  flex-wrap: wrap;\r
  gap: 4px 10px;\r
}\r
\r
.saas-template__price-clip {\r
  display: inline-block;\r
  overflow: hidden;\r
  padding-bottom: 0.06em;\r
}\r
\r
.saas-template__price-num {\r
  display: inline-block;\r
  font-family: var(--ss-serif);\r
  font-size: 64px;\r
  line-height: 0.95;\r
  letter-spacing: -0.02em;\r
  animation: ss-roll 0.55s var(--ss-ease) both;\r
}\r
\r
@keyframes ss-roll {\r
  from {\r
    transform: translateY(70%);\r
    opacity: 0;\r
  }\r
}\r
\r
.saas-template__price-per {\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__plan-list {\r
  display: grid;\r
  align-content: start;\r
  gap: 9px;\r
  padding-top: 16px;\r
  border-top: 1px solid var(--ss-line);\r
  font-size: 14.5px;\r
}\r
\r
.saas-template__plan-list li {\r
  display: flex;\r
  gap: 10px;\r
}\r
\r
.saas-template__plan-list li::before {\r
  content: '';\r
  flex: none;\r
  width: 9px;\r
  height: 5px;\r
  margin-top: 7px;\r
  border-left: 1.5px solid var(--ss-mark);\r
  border-bottom: 1.5px solid var(--ss-mark);\r
  transform: rotate(-45deg);\r
}\r
\r
.saas-template__plan .saas-template__btn {\r
  width: 100%;\r
  margin-top: 8px;\r
}\r
\r
/* ---------- quotes ---------- */\r
.saas-template__quotes {\r
  padding: 110px var(--ss-pad);\r
  border-top: 1px solid var(--ss-line);\r
  background: var(--ss-bg-2);\r
}\r
\r
.saas-template__quotes-grid {\r
  display: grid;\r
  gap: 40px;\r
  max-width: var(--ss-max);\r
  margin: 0 auto;\r
}\r
\r
.saas-template__who {\r
  display: grid;\r
  align-content: start;\r
  gap: 0;\r
}\r
\r
.saas-template__who > .saas-template__label {\r
  margin-bottom: 14px;\r
}\r
\r
.saas-template__who-btn {\r
  position: relative;\r
  display: grid;\r
  gap: 2px;\r
  padding: 14px 0;\r
  border-top: 1px solid var(--ss-line);\r
  text-align: left;\r
  color: var(--ss-faint);\r
  transition: color 0.3s ease;\r
}\r
\r
.saas-template__who-btn:hover,\r
.saas-template__who-btn[data-on] {\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__who-name {\r
  font-size: 15px;\r
  font-weight: 500;\r
}\r
\r
.saas-template__who-role {\r
  font-family: var(--ss-mono);\r
  font-size: 11px;\r
  opacity: 0.8;\r
}\r
\r
.saas-template__who-bar {\r
  position: absolute;\r
  top: -1px;\r
  left: 0;\r
  width: 100%;\r
  height: 1px;\r
  background: var(--ss-mark);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
}\r
\r
.saas-template__who-btn[data-on] .saas-template__who-bar {\r
  transform: scaleX(1);\r
}\r
\r
.saas-template__who-bar[data-run] {\r
  animation: ss-bar 7s linear both;\r
}\r
\r
@keyframes ss-bar {\r
  from {\r
    transform: scaleX(0);\r
  }\r
}\r
\r
.saas-template__quote {\r
  display: grid;\r
  gap: 28px;\r
  align-content: start;\r
  animation: ss-quote 0.8s var(--ss-ease) both;\r
}\r
\r
@keyframes ss-quote {\r
  from {\r
    opacity: 0;\r
    transform: translateY(14px);\r
    filter: blur(4px);\r
  }\r
}\r
\r
.saas-template__quote-metric {\r
  width: fit-content;\r
  padding: 4px 8px;\r
  border: 1px solid var(--ss-mark);\r
  border-radius: 4px;\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  color: var(--ss-mark);\r
}\r
\r
.saas-template__quote-text {\r
  font-family: var(--ss-serif);\r
  font-size: clamp(1.9rem, 5.2cqi, 3.9rem);\r
  line-height: 1.06;\r
  letter-spacing: -0.015em;\r
  text-wrap: pretty;\r
}\r
\r
.saas-template__quote-by {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  font-size: 14.5px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__avatar {\r
  display: grid;\r
  place-items: center;\r
  width: 38px;\r
  height: 38px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 50%;\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  color: var(--ss-fg);\r
}\r
\r
/* ---------- faq ---------- */\r
.saas-template__faq {\r
  display: grid;\r
  gap: 40px;\r
  max-width: calc(var(--ss-max) + 2 * var(--ss-pad));\r
  margin: 0 auto;\r
  padding: 110px var(--ss-pad);\r
}\r
\r
.saas-template__faq-head {\r
  display: grid;\r
  gap: 18px;\r
  align-content: start;\r
}\r
\r
.saas-template__faq-list {\r
  border-top: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__faq-item {\r
  border-bottom: 1px solid var(--ss-line);\r
}\r
\r
.saas-template__faq-h button {\r
  display: grid;\r
  grid-template-columns: 34px 1fr 20px;\r
  align-items: center;\r
  gap: 8px;\r
  width: 100%;\r
  padding: 22px 0;\r
  text-align: left;\r
  font-size: 18px;\r
  font-weight: 500;\r
  letter-spacing: -0.01em;\r
}\r
\r
.saas-template__faq-n {\r
  font-family: var(--ss-mono);\r
  font-size: 11px;\r
  font-weight: 400;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__plus {\r
  position: relative;\r
  width: 14px;\r
  height: 14px;\r
  justify-self: end;\r
  transition: transform 0.45s var(--ss-ease);\r
}\r
\r
.saas-template__plus::before,\r
.saas-template__plus::after {\r
  content: '';\r
  position: absolute;\r
  top: 6.5px;\r
  left: 0;\r
  width: 14px;\r
  height: 1.5px;\r
  background: currentColor;\r
}\r
\r
.saas-template__plus::after {\r
  transform: rotate(90deg);\r
}\r
\r
.saas-template__faq-item[data-open] .saas-template__plus {\r
  transform: rotate(135deg);\r
}\r
\r
.saas-template__faq-a {\r
  display: grid;\r
  grid-template-rows: 0fr;\r
  transition: grid-template-rows 0.5s var(--ss-ease);\r
}\r
\r
.saas-template__faq-item[data-open] .saas-template__faq-a {\r
  grid-template-rows: 1fr;\r
}\r
\r
.saas-template__faq-a > div {\r
  overflow: hidden;\r
}\r
\r
.saas-template__faq-a p {\r
  max-width: 58ch;\r
  padding: 0 0 24px 42px;\r
  color: var(--ss-muted);\r
  font-size: 16px;\r
}\r
\r
/* ---------- finale ---------- */\r
.saas-template__finale-wrap {\r
  padding: 30px var(--ss-pad) 110px;\r
}\r
\r
.saas-template__finale {\r
  --ss-x: 50%;\r
  --ss-y: 50%;\r
  position: relative;\r
  display: grid;\r
  justify-items: start;\r
  gap: 22px;\r
  max-width: var(--ss-max);\r
  margin: 0 auto;\r
  padding: 72px 24px 64px;\r
  border: 1px solid var(--ss-line-2);\r
  border-radius: 10px;\r
  background-color: var(--ss-bg-2);\r
  background-image: var(--cg-decoration, radial-gradient(var(--ss-dot) 1px, transparent 1.3px));\r
  background-size: 22px 22px;\r
  cursor: crosshair;\r
}\r
\r
.saas-template__finale > :not(.saas-template__corner):not(.saas-template__crosshair):not(.saas-template__readout):not(.saas-template__finale-line) {\r
  position: relative;\r
  z-index: 2;\r
}\r
\r
.saas-template__crosshair {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 1;\r
  overflow: hidden;\r
  pointer-events: none;\r
  opacity: 0;\r
  border-radius: inherit;\r
  transition: opacity 0.3s ease;\r
  background:\r
    var(--cg-decoration, linear-gradient(var(--ss-line-2), var(--ss-line-2))) 0 var(--ss-y) / 100% 1px no-repeat,\r
    var(--cg-decoration, linear-gradient(var(--ss-line-2), var(--ss-line-2))) var(--ss-x) 0 / 1px 100% no-repeat;\r
}\r
\r
.saas-template__readout {\r
  position: absolute;\r
  top: 16px;\r
  right: 18px;\r
  z-index: 2;\r
  font-family: var(--ss-mono);\r
  font-size: 11px;\r
  color: var(--ss-faint);\r
  white-space: pre;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.saas-template__finale:hover .saas-template__crosshair {\r
  opacity: 1;\r
}\r
\r
.saas-template__finale-line {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: 0;\r
  z-index: 0;\r
  width: 100%;\r
  height: 46%;\r
  pointer-events: none;\r
}\r
\r
.saas-template__finale-line path {\r
  fill: none;\r
  stroke: var(--ss-mark);\r
  stroke-width: 1.4;\r
  vector-effect: non-scaling-stroke;\r
  stroke-dasharray: 1;\r
  stroke-dashoffset: 1;\r
  opacity: 0.7;\r
  transition: stroke-dashoffset 2.4s var(--ss-ease) 0.3s;\r
}\r
\r
.saas-template__finale[data-shown] .saas-template__finale-line path {\r
  stroke-dashoffset: 0;\r
}\r
\r
.saas-template__finale-title {\r
  max-width: 12ch;\r
  font-family: var(--ss-serif);\r
  font-weight: 400;\r
  font-size: clamp(3rem, 10cqi, 8.4rem);\r
  line-height: 0.92;\r
  letter-spacing: -0.03em;\r
}\r
\r
.saas-template__finale-actions {\r
  position: relative;\r
  z-index: 1;\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 10px;\r
  margin-top: 8px;\r
}\r
\r
/* ---------- footer ---------- */\r
.saas-template__footer {\r
  padding: 64px var(--ss-pad) 0;\r
  border-top: 1px solid var(--ss-line);\r
  overflow: hidden;\r
}\r
\r
.saas-template__footer-grid {\r
  display: grid;\r
  grid-template-columns: repeat(2, 1fr);\r
  gap: 36px 24px;\r
  max-width: var(--ss-max);\r
  margin: 0 auto;\r
}\r
\r
.saas-template__footer-about {\r
  display: grid;\r
  gap: 14px;\r
  align-content: start;\r
  grid-column: 1 / -1;\r
}\r
\r
.saas-template__footer-about .saas-template__brand {\r
  margin-right: 0;\r
}\r
\r
.saas-template__status {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  width: fit-content;\r
  font-family: var(--ss-mono);\r
  font-size: 12px;\r
  color: var(--ss-muted);\r
}\r
\r
.saas-template__status .saas-template__live-dot {\r
  background: var(--ss-ok);\r
}\r
\r
.saas-template__footer-col {\r
  display: grid;\r
  gap: 10px;\r
  align-content: start;\r
}\r
\r
.saas-template__footer-col > .saas-template__label {\r
  margin-bottom: 6px;\r
}\r
\r
.saas-template__footer-link {\r
  width: fit-content;\r
  font-size: 14.5px;\r
  color: var(--ss-muted);\r
  transition: color 0.2s ease;\r
}\r
\r
.saas-template__footer-link:hover {\r
  color: var(--ss-fg);\r
}\r
\r
.saas-template__footer-bottom {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 10px 24px;\r
  max-width: var(--ss-max);\r
  margin: 56px auto 0;\r
  padding: 18px 0;\r
  border-top: 1px solid var(--ss-line);\r
  font-family: var(--ss-mono);\r
  font-size: 11.5px;\r
  color: var(--ss-faint);\r
}\r
\r
.saas-template__footer-bottom .saas-template__footer-link {\r
  font-size: 11.5px;\r
}\r
\r
.saas-template__wordmark {\r
  margin: 8px 0 0;\r
  font-family: var(--ss-serif);\r
  font-size: 27cqi;\r
  line-height: 0.74;\r
  letter-spacing: -0.05em;\r
  text-align: center;\r
  white-space: nowrap;\r
  color: transparent;\r
  -webkit-text-stroke: 1px var(--ss-line-2);\r
  user-select: none;\r
  transition: color 0.8s ease;\r
}\r
\r
.saas-template__footer:hover .saas-template__wordmark {\r
  color: var(--ss-line);\r
}\r
\r
/* ================= wider screens ================= */\r
@container (min-width: 560px) {\r
  .saas-template__marks-row {\r
    grid-template-columns: repeat(6, 1fr);\r
  }\r
  .saas-template__brandmark:not(:nth-child(3n + 1)),\r
  .saas-template__brandmark {\r
    border-left: 1px solid var(--ss-line);\r
  }\r
  .saas-template__brandmark:first-child {\r
    border-left: 0;\r
  }\r
  .saas-template__footer-grid {\r
    grid-template-columns: 2fr repeat(3, 1fr);\r
  }\r
  .saas-template__footer-about {\r
    grid-column: auto;\r
  }\r
}\r
\r
@container (min-width: 760px) {\r
  /* the root is the container, so set this on its children */\r
  .saas-template > * {\r
    --ss-pad: 36px;\r
  }\r
\r
  .saas-template__links {\r
    display: flex;\r
    gap: 2px;\r
    margin-right: 8px;\r
  }\r
  .saas-template__signin {\r
    display: inline-block;\r
  }\r
  .saas-template__burger {\r
    display: none;\r
  }\r
  .saas-template__nav[data-open] .saas-template__links {\r
    position: static;\r
    display: flex;\r
    height: auto;\r
    min-height: 0;\r
    padding: 0;\r
    border: 0;\r
    background: none;\r
  }\r
\r
  .saas-template__hero {\r
    padding-top: 64px;\r
  }\r
  .saas-template__hero-grid {\r
    grid-template-columns: repeat(12, minmax(0, 1fr));\r
    column-gap: 20px;\r
    row-gap: 30px;\r
  }\r
  .saas-template__news,\r
  .saas-template__h1 {\r
    grid-column: 1 / -1;\r
  }\r
  .saas-template__hero-side {\r
    grid-column: 1 / span 7;\r
  }\r
  .saas-template__facts {\r
    grid-column: 9 / -1;\r
    align-self: end;\r
    grid-template-columns: 1fr;\r
    border-top: 0;\r
  }\r
  .saas-template__fact,\r
  .saas-template__fact + .saas-template__fact {\r
    grid-template-columns: 1fr auto;\r
    align-items: baseline;\r
    padding: 12px 0;\r
    border-left: 0;\r
    border-top: 1px solid var(--ss-line);\r
  }\r
\r
  .saas-template__canvas-tabs {\r
    display: inline-flex;\r
  }\r
  .saas-template__log-row:nth-child(n + 5) {\r
    display: grid;\r
  }\r
\r
  .saas-template__manifesto {\r
    grid-template-columns: repeat(12, minmax(0, 1fr));\r
    column-gap: 20px;\r
    padding-top: 170px;\r
    padding-bottom: 150px;\r
  }\r
  .saas-template__manifesto > .saas-template__label {\r
    grid-column: 1 / span 3;\r
    align-self: start;\r
    margin-top: 0.9em;\r
  }\r
  .saas-template__manifesto-text {\r
    grid-column: 4 / -1;\r
  }\r
\r
  .saas-template__section-head {\r
    grid-template-columns: repeat(12, minmax(0, 1fr));\r
    column-gap: 20px;\r
    align-items: end;\r
    margin-bottom: 64px;\r
  }\r
  .saas-template__section-head > .saas-template__label {\r
    grid-column: 1 / -1;\r
  }\r
  .saas-template__section-head > .saas-template__h2 {\r
    grid-column: 1 / span 8;\r
  }\r
  .saas-template__section-head > .saas-template__body {\r
    grid-column: 9 / -1;\r
  }\r
\r
  .saas-template__how-grid {\r
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);\r
    gap: 56px;\r
  }\r
  .saas-template__pin {\r
    display: block;\r
    position: sticky;\r
    top: 96px;\r
    align-self: start;\r
  }\r
  .saas-template__pin-frame {\r
    position: relative;\r
    aspect-ratio: 5 / 4;\r
  }\r
  .saas-template__pin-index {\r
    position: absolute;\r
    top: -28px;\r
    left: 0;\r
    font-family: var(--ss-mono);\r
    font-size: 12px;\r
    color: var(--ss-fg);\r
  }\r
  .saas-template__pin-index span {\r
    color: var(--ss-faint);\r
  }\r
  .saas-template__pin-layer {\r
    position: absolute;\r
    inset: 0;\r
    opacity: 0;\r
    transform: scale(0.985);\r
    transition:\r
      opacity 0.6s var(--ss-ease),\r
      transform 0.6s var(--ss-ease);\r
  }\r
  .saas-template__pin-layer[data-on] {\r
    opacity: 1;\r
    transform: none;\r
  }\r
  .saas-template__pin-layer .saas-template__vis {\r
    height: 100%;\r
  }\r
  .saas-template__step-vis {\r
    display: none;\r
  }\r
  .saas-template__steps {\r
    gap: 0;\r
  }\r
  .saas-template__step {\r
    min-height: 440px;\r
    padding: 40px 0;\r
    align-content: center;\r
    border-top: 1px solid var(--ss-line);\r
    opacity: 0.32;\r
    transition: opacity 0.5s ease;\r
  }\r
  .saas-template__step:last-child {\r
    min-height: 380px;\r
  }\r
  .saas-template__step[data-on] {\r
    opacity: 1;\r
  }\r
\r
  .saas-template__spec {\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
  }\r
  .saas-template__cell[data-span='2'] {\r
    grid-column: span 2;\r
  }\r
  .saas-template__cell {\r
    padding: 30px 28px 28px;\r
    min-height: 300px;\r
  }\r
\r
  .saas-template__proof-row {\r
    grid-template-columns: repeat(3, 1fr);\r
  }\r
  .saas-template__proof-cell {\r
    padding: 24px 24px 0 0;\r
    border-bottom: 0;\r
  }\r
  .saas-template__proof-cell + .saas-template__proof-cell {\r
    padding-left: 24px;\r
    border-left: 1px solid var(--ss-line);\r
  }\r
\r
  .saas-template__price-controls {\r
    grid-template-columns: 1fr auto;\r
    align-items: end;\r
    gap: 40px;\r
  }\r
  .saas-template__plans {\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
  }\r
  .saas-template__plan {\r
    padding: 30px 28px 28px;\r
  }\r
\r
  .saas-template__quotes-grid {\r
    grid-template-columns: 240px minmax(0, 1fr);\r
    gap: 64px;\r
  }\r
  .saas-template__quote {\r
    min-height: 360px;\r
  }\r
\r
  .saas-template__faq {\r
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);\r
    gap: 60px;\r
  }\r
  .saas-template__faq-head {\r
    position: sticky;\r
    top: 110px;\r
    align-self: start;\r
  }\r
\r
  .saas-template__finale {\r
    padding: 110px 56px 96px;\r
  }\r
}\r
\r
@container (min-width: 1100px) {\r
  /* the root is the container, so set this on its children */\r
  .saas-template > * {\r
    --ss-pad: 56px;\r
  }\r
  .saas-template__hero {\r
    padding-top: 88px;\r
  }\r
  .saas-template__hero-side {\r
    grid-column: 1 / span 6;\r
  }\r
  .saas-template__canvas-body {\r
    grid-template-columns: minmax(0, 1fr) 280px;\r
  }\r
  .saas-template__canvas:not([data-tall]) .saas-template__stage {\r
    margin: 26px 10px 26px 26px;\r
  }\r
  .saas-template__log {\r
    margin: 18px 18px 18px 0;\r
  }\r
  .saas-template__how-grid {\r
    gap: 96px;\r
  }\r
}\r
\r
/* Wide screens: use the room, with a wider gutter. */\r
@container (min-width: 1480px) {\r
  .saas-template > * {\r
    --ss-pad: clamp(56px, 5cqi, 96px);\r
  }\r
}\r
\r
/* ---------- less motion ---------- */\r
.saas-template[data-reduce] *,\r
.saas-template[data-reduce] *::before,\r
.saas-template[data-reduce] *::after {\r
  animation-duration: 0.001ms !important;\r
  animation-iteration-count: 1 !important;\r
  transition-duration: 0.001ms !important;\r
  transition-delay: 0s !important;\r
}\r
\r
.saas-template[data-reduce] .saas-template__cursor,\r
.saas-template[data-reduce] .saas-template__live-dot::after {\r
  display: none;\r
}\r
\r
.saas-template[data-reduce] [data-reveal] {\r
  opacity: 1;\r
  transform: none;\r
}\r
`;export{e as default};