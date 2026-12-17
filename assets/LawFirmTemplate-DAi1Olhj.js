var e=`/*\r
 * LawFirmTemplate: a whole law firm site, typeset like a fine legal document.\r
 * Libre Caslon for the words, Hanken Grotesk for the small print, hairline\r
 * rules, clause numbers and one red seal. Every class starts with\r
 * .law-template so nothing leaks into the rest of your page.\r
 * The page measures itself (container query units), so it fills any width.\r
 */\r
.law-template {\r
  --lw-bg: var(--cg-bg, #0c100e);\r
  --lw-panel: var(--cg-card, #131916);\r
  --lw-fg: var(--cg-fg, #ece6da);\r
  --lw-photo: #1b211e;\r
  --lw-ok: #5fb37b;\r
  --lw-display: 'Libre Caslon Display', 'Libre Caslon Text', Georgia, 'Times New Roman', serif;\r
  --lw-text: var(--cg-fg, 'Libre Caslon Text', Georgia, 'Times New Roman', serif);\r
  --lw-sans: 'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;\r
  --lw-gutter: clamp(18px, 3.4cqi, 64px);\r
  --lw-space: clamp(84px, 11cqi, 200px);\r
  --lw-ease: cubic-bezier(0.2, 0.7, 0.1, 1);\r
  container-type: inline-size;\r
  position: relative;\r
  overflow-x: clip;\r
  background: var(--lw-bg);\r
  color: var(--lw-fg);\r
  font-family: var(--lw-text);\r
  font-size: 16px;\r
  line-height: 1.6;\r
  -webkit-font-smoothing: antialiased;\r
  -moz-osx-font-smoothing: grayscale;\r
  text-rendering: optimizeLegibility;\r
}\r
.law-template[data-theme='light'] {\r
  --lw-bg: var(--cg-bg, #f2eee5);\r
  --lw-panel: var(--cg-card, #e8e2d4);\r
  --lw-fg: var(--cg-fg, #17150f);\r
  --lw-photo: #ddd6c6;\r
  --lw-ok: #2f7d4a;\r
}\r
/* Colours worked out from the text colour. Set again wherever the text colour changes. */\r
.law-template,\r
.law-template__consult {\r
  --lw-muted: var(--cg-muted, color-mix(in srgb, var(--lw-fg) 66%, transparent));\r
  --lw-faint: color-mix(in srgb, var(--lw-fg) 42%, transparent);\r
  --lw-line: var(--cg-border, color-mix(in srgb, var(--lw-fg) 14%, transparent));\r
  --lw-line-strong: color-mix(in srgb, var(--lw-fg) 30%, transparent);\r
}\r
.law-template *,\r
.law-template *::before,\r
.law-template *::after {\r
  box-sizing: border-box;\r
}\r
:where(.law-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend) {\r
  margin: 0;\r
  padding: 0;\r
}\r
:where(.law-template) :where(ul, ol) {\r
  list-style: none;\r
}\r
:where(.law-template) :where(img, svg) {\r
  display: block;\r
  max-width: 100%;\r
}\r
:where(.law-template) :where(a) {\r
  color: inherit;\r
  text-decoration: none;\r
}\r
:where(.law-template) :where(h1, h2, h3) {\r
  font-weight: 400;\r
}\r
.law-template :focus-visible {\r
  outline: 2px solid var(--lw-accent);\r
  outline-offset: 3px;\r
}\r
.law-template ::selection {\r
  background: var(--lw-accent);\r
  color: var(--lw-on-accent);\r
}\r
.law-template em {\r
  font-family: var(--lw-text);\r
  font-style: italic;\r
  color: var(--lw-accent);\r
}\r
\r
/* ── Shared bits ───────────────────────────────────────────── */\r
.law-template__section-no {\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  color: var(--lw-accent);\r
}\r
.law-template__section-name {\r
  font-family: var(--lw-display);\r
  font-size: clamp(26px, 2.4cqi, 36px);\r
  line-height: 1.1;\r
  margin-top: 10px;\r
}\r
.law-template__head {\r
  display: grid;\r
  gap: 14px;\r
  padding: 0 var(--lw-gutter);\r
  margin-bottom: clamp(40px, 5cqi, 84px);\r
}\r
.law-template__title {\r
  font-family: var(--lw-display);\r
  font-size: clamp(42px, 7.2cqi, 140px);\r
  line-height: 0.94;\r
  letter-spacing: -0.02em;\r
  text-wrap: balance;\r
}\r
.law-template__head-note {\r
  font-size: 17px;\r
  line-height: 1.55;\r
  color: var(--lw-muted);\r
  max-width: 40ch;\r
}\r
.law-template__footnote {\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  color: var(--lw-faint);\r
  margin-top: 18px;\r
}\r
.law-template__button {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 14px;\r
  padding: 17px 26px;\r
  border: 0;\r
  border-radius: 2px;\r
  background: var(--lw-accent);\r
  color: var(--lw-on-accent);\r
  font-family: var(--lw-sans);\r
  font-size: 15px;\r
  font-weight: 600;\r
  letter-spacing: 0.02em;\r
  cursor: pointer;\r
  transition:\r
    transform 0.35s var(--lw-ease),\r
    box-shadow 0.35s var(--lw-ease);\r
}\r
.law-template__button span {\r
  transition: transform 0.35s var(--lw-ease);\r
}\r
.law-template__button:hover {\r
  transform: translateY(-2px);\r
  box-shadow: 0 14px 30px -14px color-mix(in srgb, var(--lw-accent) 80%, transparent);\r
}\r
.law-template__button:hover span {\r
  transform: translateX(5px);\r
}\r
.law-template__text-link {\r
  display: inline-block;\r
  padding: 0 0 3px;\r
  border: 0;\r
  background-color: transparent;\r
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor)), var(--cg-decoration, linear-gradient(var(--lw-line-strong), var(--lw-line-strong)));\r
  background-size:\r
    0% 1px,\r
    100% 1px;\r
  background-position:\r
    0 100%,\r
    0 100%;\r
  background-repeat: no-repeat;\r
  color: inherit;\r
  font-family: var(--lw-sans);\r
  font-size: 15px;\r
  font-weight: 500;\r
  cursor: pointer;\r
  transition: background-size 0.5s var(--lw-ease);\r
}\r
.law-template__text-link:hover {\r
  background-size:\r
    100% 1px,\r
    100% 1px;\r
}\r
.law-template__leader {\r
  flex: 1;\r
  min-width: 18px;\r
  height: 0;\r
  border-bottom: 2px dotted var(--lw-line-strong);\r
}\r
.law-template__hide-sm {\r
  display: none;\r
}\r
.law-template [data-reveal] {\r
  opacity: 0;\r
  transform: translateY(28px);\r
  transition:\r
    opacity 0.9s var(--lw-ease),\r
    transform 0.9s var(--lw-ease);\r
  transition-delay: calc(var(--lw-i, 0) * 90ms);\r
}\r
.law-template [data-reveal][data-shown] {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
/* ── Navbar ────────────────────────────────────────────────── */\r
.law-template__nav {\r
  position: sticky;\r
  top: 0;\r
  z-index: 30;\r
  display: flex;\r
  align-items: center;\r
  gap: 24px;\r
  padding: 16px var(--lw-gutter);\r
  border-bottom: 1px solid transparent;\r
  transition:\r
    background-color 0.4s ease,\r
    border-color 0.4s ease,\r
    padding 0.4s ease;\r
}\r
.law-template__nav[data-scrolled],\r
.law-template__nav[data-open] {\r
  padding-block: 11px;\r
  background: color-mix(in srgb, var(--lw-bg) 88%, transparent);\r
  border-bottom-color: var(--lw-line);\r
  -webkit-backdrop-filter: blur(14px) saturate(1.2);\r
  backdrop-filter: blur(14px) saturate(1.2);\r
}\r
.law-template__brand {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  flex-shrink: 0;\r
}\r
.law-template__brand-seal {\r
  display: grid;\r
  place-items: center;\r
  width: 36px;\r
  height: 36px;\r
  border-radius: 50%;\r
  background: var(--lw-accent);\r
  color: var(--lw-on-accent);\r
  font-family: var(--lw-display);\r
  font-size: 14px;\r
  letter-spacing: 0.04em;\r
  box-shadow:\r
    inset 0 0 0 3px var(--lw-accent),\r
    inset 0 0 0 4px color-mix(in srgb, var(--lw-on-accent) 45%, transparent);\r
}\r
.law-template__brand-name {\r
  font-family: var(--lw-display);\r
  font-size: 21px;\r
  letter-spacing: 0.01em;\r
  white-space: nowrap;\r
}\r
.law-template__links {\r
  display: none;\r
  gap: clamp(20px, 2.4cqi, 40px);\r
  margin: 0 auto;\r
}\r
.law-template__link {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: baseline;\r
  gap: 7px;\r
  padding: 6px 0;\r
  font-family: var(--lw-sans);\r
  font-size: 14px;\r
  font-weight: 500;\r
}\r
.law-template__link::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: 1px;\r
  height: 1px;\r
  background: currentColor;\r
  transform: scaleX(0);\r
  transform-origin: right;\r
  transition: transform 0.45s var(--lw-ease);\r
}\r
.law-template__link:hover::after {\r
  transform: scaleX(1);\r
  transform-origin: left;\r
}\r
.law-template__link-n {\r
  font-size: 11px;\r
  color: var(--lw-accent);\r
}\r
.law-template__nav-end {\r
  display: flex;\r
  align-items: center;\r
  gap: 20px;\r
  margin-left: auto;\r
}\r
.law-template__nav-phone {\r
  display: none;\r
  font-family: var(--lw-sans);\r
  font-size: 14px;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--lw-muted);\r
  transition: color 0.3s ease;\r
}\r
.law-template__nav-phone:hover {\r
  color: var(--lw-fg);\r
}\r
.law-template__nav-cta {\r
  display: none;\r
  padding: 10px 18px;\r
  border-radius: 2px;\r
  background: var(--lw-fg);\r
  color: var(--lw-bg);\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  font-weight: 600;\r
  transition: background-color 0.3s ease;\r
}\r
.law-template__nav-cta:hover {\r
  background: var(--lw-accent);\r
  color: var(--lw-on-accent);\r
}\r
.law-template__menu-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  padding: 8px 0;\r
  border: 0;\r
  background: none;\r
  color: inherit;\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  font-weight: 600;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  cursor: pointer;\r
}\r
.law-template__menu-icon {\r
  position: relative;\r
  width: 22px;\r
  height: 10px;\r
}\r
.law-template__menu-icon::before,\r
.law-template__menu-icon::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  height: 1.5px;\r
  background: currentColor;\r
  transition: transform 0.4s var(--lw-ease);\r
}\r
.law-template__menu-icon::before {\r
  top: 0;\r
}\r
.law-template__menu-icon::after {\r
  bottom: 0;\r
}\r
.law-template__nav[data-open] .law-template__menu-icon::before {\r
  transform: translateY(4.25px) rotate(45deg);\r
}\r
.law-template__nav[data-open] .law-template__menu-icon::after {\r
  transform: translateY(-4.25px) rotate(-45deg);\r
}\r
.law-template__contents {\r
  position: absolute;\r
  top: 100%;\r
  left: 0;\r
  right: 0;\r
  max-height: calc(100vh - 64px);\r
  overflow-y: auto;\r
  padding: 26px var(--lw-gutter) 32px;\r
  background: var(--lw-bg);\r
  border-bottom: 1px solid var(--lw-line);\r
  clip-path: inset(0 0 100% 0);\r
  visibility: hidden;\r
  transition:\r
    clip-path 0.6s var(--lw-ease),\r
    visibility 0s linear 0.6s;\r
}\r
.law-template__nav[data-open] .law-template__contents {\r
  clip-path: inset(0 0 0 0);\r
  visibility: visible;\r
  transition:\r
    clip-path 0.6s var(--lw-ease),\r
    visibility 0s;\r
}\r
.law-template__contents-head {\r
  display: flex;\r
  justify-content: space-between;\r
  padding-bottom: 12px;\r
  border-bottom: 1px solid var(--lw-line-strong);\r
  font-family: var(--lw-sans);\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  color: var(--lw-faint);\r
}\r
.law-template__contents-list li {\r
  opacity: 0;\r
  transform: translateY(14px);\r
  transition:\r
    opacity 0.5s var(--lw-ease),\r
    transform 0.5s var(--lw-ease);\r
}\r
.law-template__nav[data-open] .law-template__contents-list li {\r
  opacity: 1;\r
  transform: none;\r
  transition-delay: calc(0.12s + var(--lw-i, 0) * 60ms);\r
}\r
.law-template__contents-link {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  padding: 16px 0;\r
  border-bottom: 1px solid var(--lw-line);\r
}\r
.law-template__contents-n {\r
  width: 3ch;\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  color: var(--lw-accent);\r
}\r
.law-template__contents-name {\r
  font-family: var(--lw-display);\r
  font-size: clamp(28px, 7cqi, 46px);\r
  line-height: 1.05;\r
  transition: transform 0.4s var(--lw-ease);\r
}\r
.law-template__contents-link:hover .law-template__contents-name {\r
  transform: translateX(8px);\r
}\r
.law-template__contents-page {\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--lw-muted);\r
}\r
.law-template__contents-foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 8px 20px;\r
  margin-top: 24px;\r
  font-family: var(--lw-sans);\r
  font-size: 14px;\r
  color: var(--lw-muted);\r
}\r
.law-template__contents-foot a {\r
  color: var(--lw-fg);\r
  font-weight: 600;\r
}\r
\r
/* ── Hero ──────────────────────────────────────────────────── */\r
.law-template__hero {\r
  padding: clamp(18px, 2cqi, 34px) var(--lw-gutter) clamp(56px, 7cqi, 120px);\r
}\r
.law-template__hero-meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 6px 20px;\r
  padding-bottom: 14px;\r
  border-bottom: 1px solid var(--lw-line);\r
  font-family: var(--lw-sans);\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  color: var(--lw-muted);\r
}\r
.law-template__hero-head {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: clamp(14px, 1.6cqi, 28px);\r
  padding: clamp(28px, 4cqi, 72px) 0 clamp(30px, 4cqi, 64px);\r
}\r
.law-template__lines {\r
  display: none;\r
}\r
.law-template__hero-title {\r
  font-family: var(--lw-display);\r
  font-size: clamp(48px, 10.4cqi, 214px);\r
  line-height: 0.92;\r
  letter-spacing: -0.025em;\r
}\r
.law-template__hero-title em {\r
  letter-spacing: -0.035em;\r
}\r
.law-template__line {\r
  display: block;\r
  overflow: hidden;\r
  padding-bottom: 0.2em;\r
  margin-bottom: -0.2em;\r
}\r
.law-template__line > span {\r
  display: inline-block;\r
  transform: translateY(130%);\r
  animation: lw-rise 1.15s var(--lw-ease) forwards;\r
  animation-delay: calc(0.15s + var(--lw-i, 0) * 0.13s);\r
}\r
.law-template__hero-body {\r
  display: grid;\r
  gap: clamp(40px, 5cqi, 80px);\r
}\r
.law-template__hero-intro {\r
  display: flex;\r
  flex-direction: column;\r
  animation: lw-fade-up 1s var(--lw-ease) 0.55s both;\r
}\r
.law-template__lede {\r
  font-size: clamp(18px, 1.5cqi, 22px);\r
  line-height: 1.55;\r
  max-width: 34ch;\r
}\r
.law-template__hero-actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 16px 26px;\r
  margin: 30px 0 36px;\r
}\r
.law-template__promises {\r
  border-top: 1px solid var(--lw-line);\r
  font-family: var(--lw-sans);\r
  font-size: 14px;\r
  color: var(--lw-muted);\r
}\r
.law-template__promises li {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 12px;\r
  padding: 11px 0;\r
  border-bottom: 1px solid var(--lw-line);\r
}\r
.law-template__promises li::before {\r
  content: '§';\r
  color: var(--lw-accent);\r
  font-family: var(--lw-text);\r
}\r
.law-template__hero-figure {\r
  position: relative;\r
}\r
.law-template__hero-frame {\r
  position: relative;\r
  overflow: hidden;\r
  aspect-ratio: 4 / 3;\r
  background: var(--lw-photo);\r
  animation: lw-unveil 1.4s var(--lw-ease) 0.3s both;\r
}\r
.law-template__hero-img {\r
  width: 100%;\r
  height: 118%;\r
  object-fit: cover;\r
  filter: grayscale(0.35) sepia(0.12) contrast(1.06);\r
  transform: translateY(calc(var(--lw-p, 0) * -14%)) scale(1.02);\r
  will-change: transform;\r
}\r
.law-template__caption {\r
  display: flex;\r
  justify-content: space-between;\r
  gap: 16px;\r
  margin-top: 12px;\r
  font-family: var(--lw-sans);\r
  font-size: 11px;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  color: var(--lw-faint);\r
}\r
.law-template__caption span:first-child {\r
  color: var(--lw-accent);\r
}\r
\r
/* The seal */\r
.law-template__seal {\r
  position: absolute;\r
  top: clamp(-70px, -5cqi, -40px);\r
  right: 14px;\r
  width: clamp(104px, 13cqi, 214px);\r
  aspect-ratio: 1;\r
  filter: drop-shadow(0 18px 26px rgba(0, 0, 0, 0.35));\r
  animation: lw-press 0.9s cubic-bezier(0.3, 1.5, 0.5, 1) 1.2s both;\r
}\r
.law-template__seal-svg {\r
  width: 100%;\r
  height: 100%;\r
  overflow: visible;\r
  transform: rotate(calc(var(--lw-p, 0) * 200deg));\r
}\r
.law-template__seal-disc {\r
  fill: var(--lw-accent);\r
}\r
.law-template__seal-rule {\r
  fill: none;\r
  stroke: var(--lw-on-accent);\r
  stroke-opacity: 0.45;\r
  stroke-width: 0.8;\r
}\r
.law-template__seal-ring {\r
  transform-origin: 100px 100px;\r
  animation: lw-spin 48s linear infinite;\r
}\r
.law-template__seal-text {\r
  fill: var(--lw-on-accent);\r
  font-family: var(--lw-sans);\r
  font-size: 12.5px;\r
  font-weight: 600;\r
  letter-spacing: 0.08em;\r
}\r
.law-template__seal-mark {\r
  position: absolute;\r
  inset: 0;\r
  display: grid;\r
  place-items: center;\r
  color: var(--lw-on-accent);\r
  font-family: var(--lw-display);\r
  font-size: clamp(26px, 3.4cqi, 54px);\r
  letter-spacing: 0.02em;\r
}\r
\r
/* ── Honours ledger ────────────────────────────────────────── */\r
.law-template__ledger {\r
  overflow: hidden;\r
  border-block: 1px solid var(--lw-line);\r
  padding: 20px 0;\r
}\r
.law-template__ledger-track {\r
  display: flex;\r
  width: max-content;\r
  animation: lw-marquee 46s linear infinite;\r
}\r
.law-template__ledger:hover .law-template__ledger-track {\r
  animation-play-state: paused;\r
}\r
.law-template__ledger-row {\r
  display: flex;\r
}\r
.law-template__honour {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 14px;\r
  padding: 0 clamp(26px, 3cqi, 48px);\r
  border-right: 1px solid var(--lw-line);\r
  white-space: nowrap;\r
}\r
.law-template__honour-body {\r
  font-family: var(--lw-display);\r
  font-size: clamp(19px, 1.8cqi, 26px);\r
}\r
.law-template__honour-prize {\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0.1em;\r
  text-transform: uppercase;\r
  color: var(--lw-muted);\r
}\r
.law-template__honour-year {\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--lw-accent);\r
}\r
\r
/* ── The firm ──────────────────────────────────────────────── */\r
.law-template__firm {\r
  display: grid;\r
  gap: 36px;\r
  padding: var(--lw-space) var(--lw-gutter);\r
}\r
.law-template__marginalia {\r
  max-width: 28ch;\r
  margin-top: 22px;\r
  padding-left: 14px;\r
  border-left: 1px solid var(--lw-accent);\r
  font-size: 15px;\r
  font-style: italic;\r
  line-height: 1.55;\r
  color: var(--lw-muted);\r
}\r
.law-template__statement {\r
  font-family: var(--lw-display);\r
  font-size: clamp(30px, 4.5cqi, 86px);\r
  line-height: 1.14;\r
  letter-spacing: -0.012em;\r
  max-width: 24ch;\r
}\r
.law-template__word {\r
  position: relative;\r
  display: inline-block;\r
  margin-right: 0.24em;\r
}\r
.law-template__word::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0.16em -0.06em 0.06em;\r
  background: var(--lw-fg);\r
  transform-origin: right;\r
  transform: scaleX(clamp(0, calc((0.26 + var(--lw-w, 0) * 0.34 - var(--lw-p, 1)) * 14), 1));\r
}\r
.law-template__facts {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  margin-top: clamp(56px, 7cqi, 112px);\r
  border-top: 1px solid var(--lw-line-strong);\r
}\r
.law-template__fact {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  justify-content: flex-end;\r
  gap: 10px;\r
  padding: 24px 16px 24px 0;\r
  border-bottom: 1px solid var(--lw-line);\r
}\r
.law-template__fact dt {\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  color: var(--lw-muted);\r
}\r
.law-template__fact dd {\r
  font-family: var(--lw-display);\r
  font-size: clamp(40px, 5.2cqi, 96px);\r
  line-height: 1;\r
  letter-spacing: -0.02em;\r
  font-variant-numeric: lining-nums tabular-nums;\r
}\r
.law-template__note-ref {\r
  margin-left: 2px;\r
  color: var(--lw-accent);\r
}\r
\r
/* ── Practice areas ────────────────────────────────────────── */\r
.law-template__practice {\r
  padding: var(--lw-space) 0;\r
  border-top: 1px solid var(--lw-line);\r
}\r
.law-template__clauses {\r
  margin: 0 var(--lw-gutter);\r
  border-top: 1px solid var(--lw-line-strong);\r
}\r
.law-template__clause {\r
  border-bottom: 1px solid var(--lw-line);\r
}\r
.law-template__clause-btn {\r
  display: flex;\r
  align-items: center;\r
  gap: clamp(12px, 1.6cqi, 26px);\r
  width: 100%;\r
  padding: clamp(18px, 2.2cqi, 32px) 0;\r
  border: 0;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
}\r
.law-template__clause-n {\r
  width: 3ch;\r
  flex-shrink: 0;\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--lw-accent);\r
}\r
.law-template__clause-name {\r
  font-family: var(--lw-display);\r
  font-size: clamp(28px, 4.6cqi, 84px);\r
  line-height: 1;\r
  letter-spacing: -0.015em;\r
  transition:\r
    transform 0.5s var(--lw-ease),\r
    color 0.3s ease;\r
}\r
.law-template__clause-btn:hover .law-template__clause-name {\r
  transform: translateX(10px);\r
}\r
.law-template__clause[data-open] .law-template__clause-name {\r
  color: var(--lw-accent);\r
  font-family: var(--lw-text);\r
  font-style: italic;\r
}\r
.law-template__clause-tag {\r
  display: none;\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  color: var(--lw-muted);\r
  white-space: nowrap;\r
}\r
.law-template__clause-plus {\r
  position: relative;\r
  width: 18px;\r
  height: 18px;\r
  flex-shrink: 0;\r
}\r
.law-template__clause-plus::before,\r
.law-template__clause-plus::after {\r
  content: '';\r
  position: absolute;\r
  top: 50%;\r
  left: 0;\r
  right: 0;\r
  height: 1.5px;\r
  margin-top: -0.75px;\r
  background: currentColor;\r
  transition: transform 0.45s var(--lw-ease);\r
}\r
.law-template__clause-plus::after {\r
  transform: rotate(90deg);\r
}\r
.law-template__clause[data-open] .law-template__clause-plus::after {\r
  transform: rotate(0deg);\r
}\r
.law-template__clause-panel {\r
  display: grid;\r
  grid-template-rows: 0fr;\r
  visibility: hidden;\r
  transition:\r
    grid-template-rows 0.7s var(--lw-ease),\r
    visibility 0s linear 0.7s;\r
}\r
.law-template__clause[data-open] .law-template__clause-panel {\r
  grid-template-rows: 1fr;\r
  visibility: visible;\r
  transition:\r
    grid-template-rows 0.7s var(--lw-ease),\r
    visibility 0s;\r
}\r
.law-template__clause-inner {\r
  display: grid;\r
  gap: 26px;\r
  min-height: 0;\r
  overflow: hidden;\r
}\r
.law-template__clause-copy {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 22px;\r
}\r
.law-template__clause-text {\r
  font-size: clamp(17px, 1.4cqi, 21px);\r
  line-height: 1.6;\r
  max-width: 44ch;\r
}\r
.law-template__clause-items {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  column-gap: 18px;\r
  font-family: var(--lw-sans);\r
  font-size: 14px;\r
  color: var(--lw-muted);\r
  max-width: 520px;\r
}\r
.law-template__clause-items li {\r
  padding: 9px 0;\r
  border-top: 1px solid var(--lw-line);\r
}\r
.law-template__clause-meta {\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  color: var(--lw-accent);\r
}\r
.law-template__clause-photo {\r
  overflow: hidden;\r
  aspect-ratio: 4 / 3;\r
  margin-bottom: clamp(24px, 3cqi, 44px);\r
  background: var(--lw-photo);\r
  clip-path: inset(0 0 100% 0);\r
  transition: clip-path 0.9s var(--lw-ease) 0.1s;\r
}\r
.law-template__clause-photo img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  filter: grayscale(0.25) contrast(1.04);\r
  transform: scale(1.12);\r
  transition: transform 1.4s var(--lw-ease);\r
}\r
.law-template__clause[data-open] .law-template__clause-photo {\r
  clip-path: inset(0 0 0 0);\r
}\r
.law-template__clause[data-open] .law-template__clause-photo img {\r
  transform: scale(1);\r
}\r
.law-template__clause-copy {\r
  padding-bottom: 6px;\r
}\r
\r
/* ── Results: case files ───────────────────────────────────── */\r
.law-template__results {\r
  padding: var(--lw-space) 0;\r
  background: var(--lw-panel);\r
}\r
.law-template__files-ctrl {\r
  display: flex;\r
  gap: 10px;\r
}\r
.law-template__round {\r
  display: grid;\r
  place-items: center;\r
  width: 52px;\r
  height: 52px;\r
  border: 1px solid var(--lw-line-strong);\r
  border-radius: 50%;\r
  background: none;\r
  color: inherit;\r
  font-family: var(--lw-sans);\r
  font-size: 18px;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.3s ease,\r
    color 0.3s ease,\r
    border-color 0.3s ease;\r
}\r
.law-template__round:hover {\r
  background: var(--lw-fg);\r
  border-color: var(--lw-fg);\r
  color: var(--lw-bg);\r
}\r
.law-template__files {\r
  display: flex;\r
  gap: 16px;\r
  padding: 8px var(--lw-gutter) 28px;\r
  overflow-x: auto;\r
  scroll-snap-type: x mandatory;\r
  scroll-padding-inline: var(--lw-gutter);\r
  scrollbar-width: none;\r
  cursor: grab;\r
  outline-offset: -2px;\r
}\r
.law-template__files::-webkit-scrollbar {\r
  display: none;\r
}\r
.law-template__files[data-dragging] {\r
  cursor: grabbing;\r
  scroll-snap-type: none;\r
  user-select: none;\r
}\r
.law-template__files[data-dragging] * {\r
  pointer-events: none;\r
}\r
.law-template__file {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  flex: 0 0 clamp(272px, 29cqi, 430px);\r
  min-height: clamp(380px, 32cqi, 480px);\r
  padding: 22px clamp(20px, 2cqi, 30px) 26px;\r
  scroll-snap-align: start;\r
  background: var(--lw-bg);\r
  border: 1px solid var(--lw-line);\r
  border-top: 3px solid var(--lw-fg);\r
  transition: transform 0.5s var(--lw-ease);\r
}\r
.law-template__file:hover,\r
.law-template__file[data-shown]:hover {\r
  transform: translateY(-6px);\r
  transition-delay: 0s;\r
}\r
.law-template__file-tab {\r
  display: flex;\r
  justify-content: space-between;\r
  gap: 12px;\r
  padding-bottom: 12px;\r
  border-bottom: 1px dashed var(--lw-line-strong);\r
  font-family: var(--lw-sans);\r
  font-size: 11px;\r
  font-weight: 600;\r
  letter-spacing: 0.1em;\r
  text-transform: uppercase;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--lw-muted);\r
}\r
.law-template__file-court {\r
  margin-top: 18px;\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  font-weight: 500;\r
  color: var(--lw-muted);\r
}\r
.law-template__file-result {\r
  margin-top: auto;\r
  padding-top: 40px;\r
  font-family: var(--lw-display);\r
  font-size: clamp(54px, 5.8cqi, 100px);\r
  line-height: 1;\r
  letter-spacing: -0.03em;\r
}\r
.law-template__file-kind {\r
  margin-top: 10px;\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--lw-accent);\r
}\r
.law-template__file-text {\r
  margin-top: 12px;\r
  font-size: 15px;\r
  line-height: 1.55;\r
  color: var(--lw-muted);\r
}\r
.law-template__stamp {\r
  position: absolute;\r
  top: 66px;\r
  right: 18px;\r
  padding: 6px 12px 5px;\r
  border: 2px solid var(--lw-accent);\r
  border-radius: 3px;\r
  color: var(--lw-accent);\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.22em;\r
  text-transform: uppercase;\r
  opacity: 0;\r
  transform: rotate(-9deg);\r
  -webkit-mask-image: radial-gradient(circle at 30% 40%, #000 55%, rgba(0, 0, 0, 0.6) 100%);\r
  mask-image: radial-gradient(circle at 30% 40%, #000 55%, rgba(0, 0, 0, 0.6) 100%);\r
}\r
.law-template__file[data-shown] .law-template__stamp {\r
  animation: lw-stamp 0.55s cubic-bezier(0.3, 1.6, 0.5, 1) forwards;\r
  animation-delay: calc(0.45s + var(--lw-i, 0) * 90ms);\r
}\r
.law-template__file--cta {\r
  justify-content: flex-end;\r
  gap: 14px;\r
  background: var(--lw-accent);\r
  border-color: var(--lw-accent);\r
  color: var(--lw-on-accent);\r
}\r
.law-template__file--cta .law-template__file-court,\r
.law-template__file--cta .law-template__file-text {\r
  color: inherit;\r
  opacity: 0.82;\r
}\r
.law-template__file--cta .law-template__file-result {\r
  font-family: var(--lw-text);\r
  font-style: italic;\r
}\r
.law-template__file--cta .law-template__text-link {\r
  align-self: flex-start;\r
  margin-top: 10px;\r
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor)), var(--cg-decoration, linear-gradient(currentColor, currentColor));\r
}\r
.law-template__files-bar {\r
  height: 2px;\r
  margin: 0 var(--lw-gutter);\r
  background: var(--lw-line);\r
}\r
.law-template__files-bar span {\r
  display: block;\r
  height: 100%;\r
  background: var(--lw-fg);\r
  transform-origin: left;\r
  transform: scaleX(calc(0.14 + var(--lw-at, 0) * 0.86));\r
  transition: transform 0.2s linear;\r
}\r
.law-template__results .law-template__footnote {\r
  padding: 0 var(--lw-gutter);\r
}\r
\r
/* ── How we work ───────────────────────────────────────────── */\r
.law-template__approach {\r
  display: grid;\r
  gap: 48px;\r
  padding: var(--lw-space) var(--lw-gutter);\r
}\r
.law-template__approach-figure {\r
  position: relative;\r
  overflow: hidden;\r
  aspect-ratio: 16 / 11;\r
  background: var(--lw-photo);\r
}\r
.law-template__approach-figure img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  filter: grayscale(1) contrast(1.12);\r
  transform: scale(calc(1.06 + var(--lw-step, 0) * 0.06));\r
  transform-origin: 50% 30%;\r
  transition: transform 1.4s var(--lw-ease);\r
}\r
.law-template__approach-figure::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: var(--cg-decoration, linear-gradient(to top, rgba(8, 9, 8, 0.7), transparent 45%));\r
}\r
.law-template__approach-count {\r
  position: absolute;\r
  left: clamp(18px, 2cqi, 32px);\r
  bottom: clamp(14px, 1.6cqi, 26px);\r
  z-index: 1;\r
  display: flex;\r
  align-items: baseline;\r
  gap: 12px;\r
  color: #fbf8f2;\r
}\r
.law-template__approach-count span:first-child {\r
  font-family: var(--lw-display);\r
  font-size: clamp(64px, 8cqi, 150px);\r
  line-height: 1;\r
}\r
.law-template__approach-count span:last-child {\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  opacity: 0.8;\r
}\r
.law-template__approach-body .law-template__title {\r
  margin-top: 14px;\r
}\r
.law-template__steps {\r
  margin-top: clamp(30px, 4cqi, 60px);\r
}\r
.law-template__step {\r
  display: grid;\r
  grid-template-columns: 2.6ch minmax(0, 1fr);\r
  gap: 22px;\r
  padding: 30px 0;\r
  border-top: 1px solid var(--lw-line);\r
  opacity: 0.36;\r
  transition: opacity 0.6s ease;\r
}\r
.law-template__step[data-active] {\r
  opacity: 1;\r
}\r
.law-template__step-mark {\r
  font-family: var(--lw-display);\r
  font-size: 34px;\r
  line-height: 1;\r
  color: var(--lw-accent);\r
}\r
.law-template__step-title {\r
  font-family: var(--lw-display);\r
  font-size: clamp(26px, 2.6cqi, 40px);\r
  line-height: 1.1;\r
}\r
.law-template__step-text {\r
  margin-top: 12px;\r
  font-size: 17px;\r
  line-height: 1.6;\r
  color: var(--lw-muted);\r
  max-width: 46ch;\r
}\r
\r
/* ── Counsel ───────────────────────────────────────────────── */\r
.law-template__counsel {\r
  padding: var(--lw-space) 0;\r
  border-top: 1px solid var(--lw-line);\r
}\r
.law-template__people {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: clamp(30px, 3cqi, 48px) clamp(14px, 2cqi, 32px);\r
  padding: 0 var(--lw-gutter);\r
}\r
.law-template__portrait {\r
  position: relative;\r
  overflow: hidden;\r
  aspect-ratio: 4 / 5;\r
  background: var(--lw-photo);\r
}\r
.law-template__portrait img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  filter: grayscale(1) contrast(1.05);\r
  transition:\r
    filter 0.7s ease,\r
    transform 1.2s var(--lw-ease);\r
}\r
.law-template__person:hover .law-template__portrait img {\r
  filter: grayscale(0);\r
  transform: scale(1.04);\r
}\r
.law-template__portrait-quote {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: 0;\r
  padding: 48px 18px 18px;\r
  background: var(--cg-decoration, linear-gradient(to top, rgba(10, 10, 8, 0.86), transparent));\r
  color: #fbf8f2;\r
  font-size: 16px;\r
  font-style: italic;\r
  line-height: 1.45;\r
  opacity: 0;\r
  transform: translateY(24px);\r
  transition:\r
    opacity 0.5s ease,\r
    transform 0.6s var(--lw-ease);\r
}\r
.law-template__person:hover .law-template__portrait-quote {\r
  opacity: 1;\r
  transform: none;\r
}\r
.law-template__person-name {\r
  margin-top: 16px;\r
  font-family: var(--lw-display);\r
  font-size: clamp(21px, 1.9cqi, 28px);\r
  line-height: 1.15;\r
}\r
.law-template__person-role {\r
  margin-top: 6px;\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  font-weight: 500;\r
}\r
.law-template__person-bar {\r
  margin-top: 4px;\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  color: var(--lw-faint);\r
}\r
\r
/* ── Client words ──────────────────────────────────────────── */\r
.law-template__words {\r
  display: grid;\r
  gap: 30px;\r
  padding: var(--lw-space) var(--lw-gutter);\r
  background: var(--lw-panel);\r
}\r
.law-template__words-side {\r
  position: relative;\r
}\r
.law-template__quote-mark {\r
  display: block;\r
  margin-top: 12px;\r
  font-family: var(--lw-display);\r
  font-size: clamp(120px, 14cqi, 260px);\r
  line-height: 0.7;\r
  color: var(--lw-accent);\r
}\r
.law-template__testimony {\r
  animation: lw-fade-up 0.8s var(--lw-ease) both;\r
}\r
.law-template__testimony-text {\r
  font-family: var(--lw-display);\r
  font-size: clamp(27px, 3.8cqi, 68px);\r
  line-height: 1.16;\r
  letter-spacing: -0.012em;\r
  max-width: 26ch;\r
  text-wrap: pretty;\r
}\r
.law-template__testimony-who {\r
  margin-top: 28px;\r
  font-family: var(--lw-sans);\r
  font-size: 15px;\r
  font-weight: 600;\r
}\r
.law-template__testimony-who span {\r
  font-weight: 400;\r
  color: var(--lw-muted);\r
}\r
.law-template__word-tabs {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  gap: 14px;\r
  margin-top: clamp(40px, 5cqi, 72px);\r
}\r
.law-template__word-tab {\r
  position: relative;\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 4px 10px;\r
  padding: 16px 0 0;\r
  border: 0;\r
  border-top: 1px solid var(--lw-line-strong);\r
  background: none;\r
  color: var(--lw-muted);\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  font-weight: 500;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: color 0.3s ease;\r
}\r
.law-template__word-tab:hover,\r
.law-template__word-tab[data-active] {\r
  color: var(--lw-fg);\r
}\r
.law-template__word-tab-n {\r
  color: var(--lw-accent);\r
  font-variant-numeric: tabular-nums;\r
}\r
.law-template__word-tab-bar {\r
  position: absolute;\r
  top: -1px;\r
  left: 0;\r
  width: 100%;\r
  height: 2px;\r
  background: var(--lw-fg);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
}\r
.law-template__word-tab[data-active] .law-template__word-tab-bar {\r
  animation: lw-fill 7s linear forwards;\r
}\r
.law-template__word-tab[data-hold] .law-template__word-tab-bar {\r
  animation-play-state: paused;\r
}\r
\r
/* ── Journal ───────────────────────────────────────────────── */\r
.law-template__journal {\r
  padding: var(--lw-space) 0;\r
}\r
.law-template__articles {\r
  display: grid;\r
  gap: 40px clamp(16px, 2cqi, 32px);\r
  padding: 0 var(--lw-gutter);\r
}\r
.law-template__article-link {\r
  display: block;\r
}\r
.law-template__article-photo {\r
  overflow: hidden;\r
  aspect-ratio: 4 / 3;\r
  background: var(--lw-photo);\r
}\r
.law-template__article-photo img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  filter: grayscale(0.4) contrast(1.04);\r
  transition:\r
    transform 1.2s var(--lw-ease),\r
    filter 0.6s ease;\r
}\r
.law-template__article-link:hover .law-template__article-photo img {\r
  transform: scale(1.05);\r
  filter: grayscale(0);\r
}\r
.law-template__article-meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px 16px;\r
  margin: 18px 0 10px;\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  color: var(--lw-muted);\r
}\r
.law-template__article-meta span:first-child {\r
  color: var(--lw-accent);\r
  font-weight: 600;\r
}\r
.law-template__article-title {\r
  display: inline;\r
  font-family: var(--lw-display);\r
  font-size: clamp(22px, 2cqi, 32px);\r
  line-height: 1.2;\r
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor));\r
  background-size: 0% 1px;\r
  background-position: 0 100%;\r
  background-repeat: no-repeat;\r
  transition: background-size 0.6s var(--lw-ease);\r
}\r
.law-template__article-link:hover .law-template__article-title {\r
  background-size: 100% 1px;\r
}\r
\r
/* ── Consultation (inverted) ───────────────────────────────── */\r
.law-template__consult {\r
  --lw-bg: var(--cg-bg, #efe9dd);\r
  --lw-panel: var(--cg-card, #e6dfd0);\r
  --lw-fg: var(--cg-fg, #15130e);\r
  --lw-ok: #2f7d4a;\r
  display: grid;\r
  gap: 48px;\r
  padding: var(--lw-space) var(--lw-gutter);\r
  background: var(--lw-bg);\r
  color: var(--lw-fg);\r
}\r
.law-template[data-theme='light'] .law-template__consult {\r
  --lw-bg: var(--cg-bg, #111613);\r
  --lw-panel: var(--cg-card, #18201b);\r
  --lw-fg: var(--cg-fg, #ece6da);\r
  --lw-ok: #5fb37b;\r
}\r
.law-template__consult-title {\r
  margin-top: 14px;\r
  font-family: var(--lw-display);\r
  font-size: clamp(40px, 5.6cqi, 108px);\r
  line-height: 0.98;\r
  letter-spacing: -0.02em;\r
  text-wrap: balance;\r
}\r
.law-template__consult-lede {\r
  margin-top: 24px;\r
  font-size: 18px;\r
  line-height: 1.6;\r
  color: var(--lw-muted);\r
  max-width: 40ch;\r
}\r
.law-template__consult-phone {\r
  display: inline-block;\r
  margin: 30px 0 40px;\r
  font-family: var(--lw-display);\r
  font-size: clamp(30px, 3.4cqi, 54px);\r
  line-height: 1;\r
  font-variant-numeric: lining-nums;\r
  border-bottom: 1px solid var(--lw-line-strong);\r
  padding-bottom: 6px;\r
  transition:\r
    color 0.3s ease,\r
    border-color 0.3s ease;\r
}\r
.law-template__consult-phone:hover {\r
  color: var(--lw-accent);\r
  border-color: var(--lw-accent);\r
}\r
.law-template__offices {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: 24px;\r
  padding-top: 24px;\r
  border-top: 1px solid var(--lw-line);\r
}\r
.law-template__office {\r
  display: grid;\r
  gap: 8px;\r
  font-size: 15px;\r
  line-height: 1.5;\r
  color: var(--lw-muted);\r
}\r
.law-template__office-city {\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--lw-fg);\r
}\r
.law-template__office-status {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  font-variant-numeric: tabular-nums;\r
}\r
.law-template__office-status span {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--lw-faint);\r
}\r
.law-template__office-status[data-open] {\r
  color: var(--lw-fg);\r
}\r
.law-template__office-status[data-open] span {\r
  background: var(--lw-ok);\r
  box-shadow: 0 0 0 0 var(--lw-ok);\r
  animation: lw-pulse 2.4s ease-out infinite;\r
}\r
.law-template__consult-card {\r
  align-self: start;\r
  padding: clamp(22px, 3cqi, 50px);\r
  background: var(--lw-panel);\r
  border: 1px solid var(--lw-line);\r
}\r
.law-template__form {\r
  display: grid;\r
  gap: 30px;\r
}\r
.law-template__fieldset {\r
  border: 0;\r
  min-width: 0;\r
}\r
.law-template__legend,\r
.law-template__field > span {\r
  display: block;\r
  margin-bottom: 12px;\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  color: var(--lw-muted);\r
}\r
.law-template__chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
}\r
.law-template__chip,\r
.law-template__segment-opt {\r
  position: relative;\r
  cursor: pointer;\r
}\r
.law-template__chip input,\r
.law-template__segment-opt input {\r
  position: absolute;\r
  opacity: 0;\r
  width: 1px;\r
  height: 1px;\r
  pointer-events: none;\r
}\r
.law-template__chip span {\r
  display: inline-block;\r
  padding: 9px 16px;\r
  border: 1px solid var(--lw-line-strong);\r
  border-radius: 999px;\r
  font-family: var(--lw-sans);\r
  font-size: 14px;\r
  font-weight: 500;\r
  transition:\r
    background-color 0.25s ease,\r
    color 0.25s ease,\r
    border-color 0.25s ease;\r
}\r
.law-template__chip:hover span {\r
  border-color: var(--lw-fg);\r
}\r
.law-template__chip input:checked + span,\r
.law-template__segment-opt input:checked + span {\r
  background: var(--lw-fg);\r
  border-color: var(--lw-fg);\r
  color: var(--lw-bg);\r
}\r
.law-template__chip input:focus-visible + span,\r
.law-template__segment-opt input:focus-visible + span {\r
  outline: 2px solid var(--lw-accent);\r
  outline-offset: 2px;\r
}\r
.law-template__fields {\r
  display: grid;\r
  gap: 22px 24px;\r
}\r
.law-template__field > span {\r
  margin-bottom: 4px;\r
}\r
.law-template__field input,\r
.law-template__field textarea {\r
  display: block;\r
  width: 100%;\r
  padding: 8px 0 10px;\r
  border: 0;\r
  border-bottom: 1px solid var(--lw-line-strong);\r
  border-radius: 0;\r
  background: transparent;\r
  color: var(--lw-fg);\r
  font-family: var(--lw-text);\r
  font-size: 18px;\r
  outline: none;\r
  transition: border-color 0.3s ease;\r
}\r
.law-template__field textarea {\r
  resize: vertical;\r
  min-height: 96px;\r
}\r
.law-template__field input:focus,\r
.law-template__field textarea:focus {\r
  border-bottom-color: var(--lw-accent);\r
}\r
.law-template__segment {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  border: 1px solid var(--lw-line-strong);\r
}\r
.law-template__segment-opt + .law-template__segment-opt {\r
  border-left: 1px solid var(--lw-line-strong);\r
}\r
.law-template__segment-opt span {\r
  display: block;\r
  padding: 12px 6px;\r
  font-family: var(--lw-sans);\r
  font-size: 13px;\r
  font-weight: 500;\r
  text-align: center;\r
  transition:\r
    background-color 0.25s ease,\r
    color 0.25s ease;\r
}\r
.law-template__form-end {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 20px;\r
  padding-top: 6px;\r
}\r
.law-template__fine {\r
  max-width: 40ch;\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  line-height: 1.5;\r
  color: var(--lw-faint);\r
}\r
.law-template__sent {\r
  display: grid;\r
  justify-items: start;\r
  gap: 16px;\r
  padding: 30px 0;\r
  animation: lw-fade-up 0.7s var(--lw-ease) both;\r
}\r
.law-template__sent-title {\r
  font-family: var(--lw-display);\r
  font-size: clamp(30px, 3cqi, 46px);\r
  line-height: 1.1;\r
}\r
.law-template__sent-ref {\r
  font-family: var(--lw-sans);\r
  font-size: 14px;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--lw-muted);\r
}\r
\r
/* ── Footer ────────────────────────────────────────────────── */\r
.law-template__footer {\r
  padding-top: clamp(70px, 8cqi, 140px);\r
}\r
.law-template__footer-grid {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: 40px 24px;\r
  padding: 0 var(--lw-gutter);\r
}\r
.law-template__footer-lead {\r
  grid-column: 1 / -1;\r
}\r
.law-template__footer-line {\r
  margin-bottom: 18px;\r
  font-family: var(--lw-display);\r
  font-size: clamp(30px, 3cqi, 48px);\r
  line-height: 1.05;\r
}\r
.law-template__footer-h {\r
  margin-bottom: 14px;\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--lw-faint);\r
}\r
.law-template__footer-col {\r
  font-size: 15px;\r
  line-height: 1.55;\r
  color: var(--lw-muted);\r
}\r
.law-template__footer-col li + li {\r
  margin-top: 6px;\r
}\r
.law-template__footer-col a {\r
  transition: color 0.3s ease;\r
}\r
.law-template__footer-col a:hover {\r
  color: var(--lw-fg);\r
}\r
.law-template__wordmark {\r
  width: calc(100% - var(--lw-gutter) * 2);\r
  height: auto;\r
  margin: clamp(60px, 7cqi, 120px) var(--lw-gutter) 0;\r
  overflow: visible;\r
}\r
.law-template__wordmark text {\r
  font-family: var(--lw-display);\r
  font-size: 200px;\r
  letter-spacing: -0.02em;\r
  fill: var(--lw-fg);\r
}\r
.law-template__footer-base {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 10px 26px;\r
  margin-top: clamp(22px, 2.4cqi, 40px);\r
  padding: 22px var(--lw-gutter) 30px;\r
  border-top: 1px solid var(--lw-line);\r
  font-family: var(--lw-sans);\r
  font-size: 12px;\r
  color: var(--lw-faint);\r
}\r
.law-template__footer-base a:hover {\r
  color: var(--lw-fg);\r
}\r
\r
/* ── Wider screens ─────────────────────────────────────────── */\r
@container (min-width: 640px) {\r
  .law-template__hide-sm {\r
    display: inline;\r
  }\r
  .law-template__nav-cta {\r
    display: inline-block;\r
  }\r
  .law-template__hero-head {\r
    grid-template-columns: 26px minmax(0, 1fr);\r
  }\r
  .law-template__lines {\r
    display: flex;\r
    flex-direction: column;\r
    justify-content: space-between;\r
    padding: 0.4em 10px 0.4em 0;\r
    border-right: 1px solid var(--lw-line);\r
    font-family: var(--lw-sans);\r
    font-size: 10px;\r
    line-height: 1;\r
    text-align: right;\r
    font-variant-numeric: tabular-nums;\r
    color: var(--lw-faint);\r
  }\r
  .law-template__hero-frame {\r
    aspect-ratio: 16 / 10;\r
  }\r
  .law-template__seal {\r
    right: auto;\r
    left: clamp(-40px, -2.4cqi, -14px);\r
    top: auto;\r
    bottom: clamp(-70px, -5cqi, -40px);\r
  }\r
  .law-template__head--row {\r
    display: flex;\r
    flex-wrap: wrap;\r
    align-items: flex-end;\r
    justify-content: space-between;\r
    gap: 24px;\r
  }\r
  .law-template__head--row .law-template__title {\r
    margin-top: 14px;\r
  }\r
  .law-template__clause-tag {\r
    display: inline;\r
  }\r
  .law-template__clause-inner {\r
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\r
    gap: clamp(24px, 4cqi, 64px);\r
    padding-left: calc(3ch + clamp(12px, 1.6cqi, 26px));\r
  }\r
  .law-template__people {\r
    gap: 48px clamp(14px, 2cqi, 32px);\r
  }\r
  .law-template__articles {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .law-template__article:first-child {\r
    grid-column: 1 / -1;\r
  }\r
  .law-template__article:first-child .law-template__article-photo {\r
    aspect-ratio: 16 / 9;\r
  }\r
  .law-template__article:first-child .law-template__article-title {\r
    font-size: clamp(28px, 3.4cqi, 54px);\r
  }\r
  .law-template__fields {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .law-template__field--wide {\r
    grid-column: 1 / -1;\r
  }\r
  .law-template__footer-grid {\r
    grid-template-columns: repeat(4, minmax(0, 1fr));\r
  }\r
}\r
\r
@container (min-width: 760px) {\r
  .law-template__nav-phone {\r
    display: inline;\r
  }\r
  .law-template__facts {\r
    grid-template-columns: repeat(4, minmax(0, 1fr));\r
  }\r
  .law-template__fact {\r
    padding: 28px clamp(16px, 2cqi, 30px) 28px 0;\r
  }\r
  .law-template__fact + .law-template__fact {\r
    padding-left: clamp(16px, 2cqi, 30px);\r
    border-left: 1px solid var(--lw-line);\r
  }\r
  .law-template__people {\r
    grid-template-columns: repeat(4, minmax(0, 1fr));\r
  }\r
  .law-template__person:nth-child(even) {\r
    margin-top: clamp(40px, 6cqi, 110px);\r
  }\r
}\r
\r
@container (min-width: 1000px) {\r
  .law-template__links {\r
    display: flex;\r
  }\r
  .law-template__menu-btn,\r
  .law-template__contents {\r
    display: none;\r
  }\r
  .law-template__line:nth-child(2) {\r
    padding-left: 1.3em;\r
  }\r
  .law-template__line:nth-child(3) {\r
    text-align: right;\r
  }\r
  .law-template__hero-body {\r
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);\r
    align-items: end;\r
    gap: clamp(40px, 5cqi, 96px);\r
  }\r
  .law-template__hero-intro {\r
    padding-bottom: 32px;\r
  }\r
  .law-template__firm {\r
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);\r
    gap: clamp(40px, 5cqi, 96px);\r
  }\r
  .law-template__margin {\r
    position: sticky;\r
    top: 110px;\r
    align-self: start;\r
  }\r
  .law-template__practice > .law-template__head {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
    align-items: end;\r
    column-gap: 48px;\r
  }\r
  .law-template__practice > .law-template__head .law-template__section-no {\r
    grid-column: 1 / -1;\r
  }\r
  .law-template__approach {\r
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);\r
    gap: clamp(48px, 6cqi, 120px);\r
  }\r
  .law-template__approach-pin {\r
    position: sticky;\r
    top: 96px;\r
    align-self: start;\r
  }\r
  .law-template__approach-figure {\r
    aspect-ratio: 4 / 5;\r
    max-height: 74vh;\r
    width: 100%;\r
  }\r
  .law-template__step {\r
    padding: clamp(40px, 8vh, 96px) 0;\r
  }\r
  .law-template__words {\r
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);\r
    gap: clamp(40px, 5cqi, 96px);\r
  }\r
  .law-template__articles {\r
    grid-template-columns: minmax(0, 6fr) minmax(0, 3fr) minmax(0, 3fr);\r
    align-items: start;\r
  }\r
  .law-template__article:first-child {\r
    grid-column: auto;\r
  }\r
  .law-template__article:first-child .law-template__article-photo {\r
    aspect-ratio: 4 / 3;\r
  }\r
  .law-template__article:not(:first-child) .law-template__article-photo {\r
    aspect-ratio: 3 / 4;\r
  }\r
  .law-template__consult {\r
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);\r
    gap: clamp(48px, 6cqi, 120px);\r
  }\r
  .law-template__footer-grid {\r
    grid-template-columns: minmax(0, 4fr) repeat(4, minmax(0, 2fr));\r
  }\r
  .law-template__footer-lead {\r
    grid-column: auto;\r
  }\r
}\r
\r
/* ── Keyframes ─────────────────────────────────────────────── */\r
@keyframes lw-rise {\r
  to {\r
    transform: translateY(0);\r
  }\r
}\r
@keyframes lw-fade-up {\r
  from {\r
    opacity: 0;\r
    transform: translateY(22px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
@keyframes lw-unveil {\r
  from {\r
    clip-path: inset(0 0 0 100%);\r
  }\r
  to {\r
    clip-path: inset(0 0 0 0);\r
  }\r
}\r
@keyframes lw-press {\r
  from {\r
    opacity: 0;\r
    transform: scale(1.5) rotate(-20deg);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
@keyframes lw-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
@keyframes lw-marquee {\r
  to {\r
    transform: translateX(-50%);\r
  }\r
}\r
@keyframes lw-stamp {\r
  from {\r
    opacity: 0;\r
    transform: rotate(-9deg) scale(1.8);\r
  }\r
  to {\r
    opacity: 0.9;\r
    transform: rotate(-9deg) scale(1);\r
  }\r
}\r
@keyframes lw-fill {\r
  to {\r
    transform: scaleX(1);\r
  }\r
}\r
@keyframes lw-pulse {\r
  70% {\r
    box-shadow: 0 0 0 7px transparent;\r
  }\r
  100% {\r
    box-shadow: 0 0 0 0 transparent;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .law-template *,\r
  .law-template *::before,\r
  .law-template *::after {\r
    animation-duration: 0.01ms !important;\r
    animation-iteration-count: 1 !important;\r
    transition-duration: 0.01ms !important;\r
  }\r
  .law-template__ledger-track {\r
    animation: none !important;\r
  }\r
  .law-template__ledger {\r
    overflow-x: auto;\r
  }\r
  .law-template__seal-ring {\r
    animation: none !important;\r
  }\r
  .law-template__word-tab[data-active] .law-template__word-tab-bar {\r
    animation: none !important;\r
    transform: scaleX(1);\r
  }\r
  .law-template [data-reveal] {\r
    opacity: 1;\r
    transform: none;\r
  }\r
  .law-template__hero-img {\r
    transform: none;\r
    height: 100%;\r
  }\r
}\r
`;export{e as default};