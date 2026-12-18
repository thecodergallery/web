var e=`/* AgencyTemplate: editorial studio site. Every class starts with\r
   .agency-template so nothing leaks into the rest of your page. */\r
\r
.agency-template {\r
  --ag-bg: var(--cg-bg, #f2eee7);\r
  --ag-fg: var(--cg-fg, #131211);\r
  --ag-panel: var(--cg-card, #e7e1d7);\r
  --ag-on-accent: #131211;\r
  --ag-muted: var(--cg-muted, color-mix(in srgb, var(--ag-fg) 60%, var(--ag-bg)));\r
  --ag-line: var(--cg-border, color-mix(in srgb, var(--ag-fg) 15%, transparent));\r
  --ag-sans: 'Inter Tight', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;\r
  --ag-serif: 'Instrument Serif', 'Iowan Old Style', Georgia, serif;\r
  --ag-gutter: clamp(16px, 2.4cqi, 40px);\r
  --ag-space: clamp(88px, 10cqi, 180px);\r
  --ag-ease: cubic-bezier(0.16, 1, 0.3, 1);\r
  position: relative;\r
  container-type: inline-size;\r
  overflow-x: clip;\r
  background: var(--ag-bg);\r
  color: var(--ag-fg);\r
  font-family: var(--ag-sans);\r
  font-size: 16px;\r
  line-height: 1.5;\r
  -webkit-font-smoothing: antialiased;\r
  -moz-osx-font-smoothing: grayscale;\r
  text-rendering: optimizeLegibility;\r
}\r
\r
.agency-template[data-theme='dark'] {\r
  --ag-bg: var(--cg-bg, #0e0d0c);\r
  --ag-fg: var(--cg-fg, #ede8df);\r
  --ag-panel: var(--cg-card, #1a1816);\r
  color-scheme: dark;\r
}\r
\r
.agency-template *,\r
.agency-template *::before,\r
.agency-template *::after {\r
  box-sizing: border-box;\r
}\r
\r
:where(.agency-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset) {\r
  margin: 0;\r
  padding: 0;\r
}\r
\r
:where(.agency-template) :where(ul, ol) {\r
  list-style: none;\r
}\r
\r
:where(.agency-template) img {\r
  display: block;\r
  max-width: 100%;\r
}\r
\r
:where(.agency-template) a {\r
  color: inherit;\r
}\r
\r
.agency-template :focus-visible {\r
  outline: 2px solid var(--ag-accent);\r
  outline-offset: 3px;\r
}\r
\r
.agency-template ::selection {\r
  background: var(--ag-accent);\r
  color: var(--ag-on-accent);\r
}\r
\r
/* Things that fade up the first time they scroll into view. */\r
.agency-template [data-reveal] {\r
  opacity: 0;\r
  translate: 0 28px;\r
  transition:\r
    opacity 0.9s var(--ag-ease),\r
    translate 1.1s var(--ag-ease);\r
  transition-delay: calc(var(--ag-i, 0) * 90ms);\r
}\r
\r
.agency-template [data-reveal][data-shown] {\r
  opacity: 1;\r
  translate: 0 0;\r
}\r
\r
.agency-template__serif {\r
  font-family: var(--ag-serif);\r
  font-style: italic;\r
  font-weight: 400;\r
  letter-spacing: -0.015em;\r
}\r
\r
.agency-template__label {\r
  display: block;\r
  color: var(--ag-muted);\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
}\r
\r
.agency-template__muted {\r
  color: var(--ag-muted);\r
  font-size: 14px;\r
}\r
\r
.agency-template__text-link {\r
  display: inline-flex;\r
  gap: 8px;\r
  width: fit-content;\r
  padding-bottom: 2px;\r
  background: var(--cg-decoration, linear-gradient(currentColor, currentColor)) 0 100% / 100% 1px no-repeat;\r
  font-weight: 500;\r
  text-decoration: none;\r
  transition:\r
    background-size 0.5s var(--ag-ease),\r
    color 0.3s ease;\r
}\r
\r
.agency-template__text-link:hover {\r
  background-position: 100% 100%;\r
  background-size: 0 1px;\r
}\r
\r
.agency-template__text-link span {\r
  transition: translate 0.4s var(--ag-ease);\r
}\r
\r
.agency-template__text-link:hover span {\r
  translate: 4px 0;\r
}\r
\r
/* ---------- navbar ---------- */\r
.agency-template__nav {\r
  position: sticky;\r
  top: 0;\r
  z-index: 40;\r
  display: flex;\r
  align-items: center;\r
  gap: clamp(16px, 2cqi, 32px);\r
  padding: 16px var(--ag-gutter);\r
  font-size: 14px;\r
  transition:\r
    background-color 0.4s ease,\r
    box-shadow 0.4s ease;\r
}\r
\r
.agency-template__nav[data-scrolled] {\r
  background: color-mix(in srgb, var(--ag-bg) 84%, transparent);\r
  box-shadow: 0 1px 0 var(--ag-line);\r
  -webkit-backdrop-filter: blur(14px) saturate(1.4);\r
  backdrop-filter: blur(14px) saturate(1.4);\r
}\r
\r
.agency-template__nav[data-open] {\r
  background: transparent;\r
  box-shadow: none;\r
  -webkit-backdrop-filter: none;\r
  backdrop-filter: none;\r
}\r
\r
.agency-template__brand {\r
  margin-right: auto;\r
  font-size: 19px;\r
  font-weight: 600;\r
  letter-spacing: -0.03em;\r
  text-decoration: none;\r
  white-space: nowrap;\r
  transition: color 0.5s ease;\r
}\r
\r
.agency-template__brand-mark {\r
  margin-left: 2px;\r
  font-size: 0.5em;\r
  font-weight: 500;\r
  vertical-align: 0.9em;\r
  line-height: 0;\r
}\r
\r
.agency-template__links {\r
  display: flex;\r
  gap: clamp(20px, 2.4cqi, 40px);\r
}\r
\r
.agency-template__link {\r
  position: relative;\r
  padding: 4px 0;\r
  font-weight: 500;\r
  text-decoration: none;\r
}\r
\r
.agency-template__link::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: 0;\r
  height: 1px;\r
  background: currentColor;\r
  scale: 0 1;\r
  transform-origin: right;\r
  transition: scale 0.5s var(--ag-ease);\r
}\r
\r
.agency-template__link:hover::after {\r
  scale: 1 1;\r
  transform-origin: left;\r
}\r
\r
.agency-template__link-num {\r
  margin-left: 3px;\r
  color: var(--ag-muted);\r
  font-size: 9px;\r
  vertical-align: 0.9em;\r
  line-height: 0;\r
}\r
\r
.agency-template__clock {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  color: var(--ag-muted);\r
  font-variant-numeric: tabular-nums;\r
  white-space: nowrap;\r
}\r
\r
.agency-template__clock-dot {\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: var(--ag-accent);\r
  animation: ag-pulse 2.4s ease-in-out infinite;\r
}\r
\r
.agency-template__cta {\r
  padding: 11px 20px;\r
  border-radius: 999px;\r
  background: var(--ag-fg);\r
  color: var(--ag-bg);\r
  font-weight: 500;\r
  text-decoration: none;\r
  white-space: nowrap;\r
  transition:\r
    background-color 0.3s ease,\r
    color 0.3s ease,\r
    scale 0.3s var(--ag-ease);\r
}\r
\r
.agency-template__cta:hover {\r
  background: var(--ag-accent);\r
  color: var(--ag-on-accent);\r
}\r
\r
.agency-template__cta:active {\r
  scale: 0.97;\r
}\r
\r
.agency-template__menu-btn {\r
  display: none;\r
  align-items: center;\r
  gap: 12px;\r
  padding: 10px 16px;\r
  border: 1px solid var(--ag-line);\r
  border-radius: 999px;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  font-weight: 500;\r
  cursor: pointer;\r
  transition:\r
    color 0.5s ease,\r
    border-color 0.5s ease;\r
}\r
\r
.agency-template__menu-icon {\r
  position: relative;\r
  width: 16px;\r
  height: 8px;\r
}\r
\r
.agency-template__menu-icon::before,\r
.agency-template__menu-icon::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  width: 100%;\r
  height: 1.5px;\r
  background: currentColor;\r
  transition:\r
    translate 0.5s var(--ag-ease),\r
    rotate 0.5s var(--ag-ease);\r
}\r
\r
.agency-template__menu-icon::before {\r
  top: 0;\r
}\r
\r
.agency-template__menu-icon::after {\r
  bottom: 0;\r
}\r
\r
.agency-template__nav[data-open] .agency-template__menu-icon::before {\r
  translate: 0 3.25px;\r
  rotate: 45deg;\r
}\r
\r
.agency-template__nav[data-open] .agency-template__menu-icon::after {\r
  translate: 0 -3.25px;\r
  rotate: -45deg;\r
}\r
\r
.agency-template__nav[data-open] .agency-template__brand,\r
.agency-template__nav[data-open] .agency-template__menu-btn {\r
  color: var(--ag-bg);\r
}\r
\r
.agency-template__nav[data-open] .agency-template__menu-btn {\r
  border-color: color-mix(in srgb, var(--ag-bg) 30%, transparent);\r
}\r
\r
.agency-template__overlay {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  right: 0;\r
  z-index: -1;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: space-between;\r
  gap: 40px;\r
  height: 100svh;\r
  max-height: 860px;\r
  padding: 104px var(--ag-gutter) 28px;\r
  background: var(--ag-fg);\r
  color: var(--ag-bg);\r
  clip-path: inset(0 0 100% 0);\r
  visibility: hidden;\r
  transition:\r
    clip-path 0.8s cubic-bezier(0.76, 0, 0.24, 1),\r
    visibility 0.8s;\r
}\r
\r
.agency-template__nav[data-open] .agency-template__overlay {\r
  clip-path: inset(0);\r
  visibility: visible;\r
}\r
\r
.agency-template__overlay-links {\r
  display: flex;\r
  flex-direction: column;\r
}\r
\r
.agency-template__overlay-link {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 16px;\r
  padding: 6px 0;\r
  border-bottom: 1px solid color-mix(in srgb, var(--ag-bg) 16%, transparent);\r
  font-size: clamp(44px, 13cqi, 96px);\r
  font-weight: 500;\r
  letter-spacing: -0.045em;\r
  line-height: 1;\r
  text-decoration: none;\r
  opacity: 0;\r
  translate: 0 40px;\r
  transition:\r
    opacity 0.5s ease,\r
    translate 0.8s var(--ag-ease),\r
    color 0.3s ease;\r
}\r
\r
.agency-template__nav[data-open] .agency-template__overlay-link {\r
  opacity: 1;\r
  translate: 0 0;\r
  transition-delay: calc(0.25s + var(--ag-i) * 70ms);\r
}\r
\r
.agency-template__overlay-link:hover {\r
  color: var(--ag-accent);\r
}\r
\r
.agency-template__overlay-num {\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0;\r
  opacity: 0.6;\r
}\r
\r
.agency-template__overlay-foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 12px;\r
  font-size: 14px;\r
  opacity: 0.75;\r
}\r
\r
/* ---------- hero ---------- */\r
.agency-template__hero {\r
  padding: clamp(28px, 4cqi, 64px) var(--ag-gutter) 0;\r
}\r
\r
.agency-template__hero-meta {\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  gap: var(--ag-gutter);\r
  margin-bottom: clamp(48px, 8cqi, 140px);\r
  padding-top: 14px;\r
  border-top: 1px solid var(--ag-line);\r
  color: var(--ag-muted);\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  animation: ag-fade 1s var(--ag-ease) both;\r
}\r
\r
.agency-template__hero-meta span:last-child {\r
  text-align: right;\r
}\r
\r
.agency-template__hero-title {\r
  font-size: clamp(46px, 9.4cqi, 230px);\r
  font-weight: 500;\r
  letter-spacing: -0.055em;\r
  line-height: 0.9;\r
}\r
\r
.agency-template__line {\r
  display: block;\r
  overflow: hidden;\r
  padding-bottom: 0.1em;\r
  margin-bottom: -0.1em;\r
}\r
\r
.agency-template__line-inner {\r
  display: block;\r
  animation: ag-rise 1.2s var(--ag-ease) both;\r
  animation-delay: calc(0.1s + var(--ag-i) * 0.12s);\r
}\r
\r
.agency-template__hero-title .agency-template__serif {\r
  padding-right: 0.04em;\r
  color: var(--ag-accent);\r
  letter-spacing: -0.03em;\r
}\r
\r
.agency-template__hero-row {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 24px 48px;\r
  margin: clamp(32px, 4cqi, 64px) 0 clamp(36px, 5cqi, 80px);\r
  animation: ag-fade 1.2s var(--ag-ease) 0.45s both;\r
}\r
\r
.agency-template__hero-text {\r
  max-width: 34ch;\r
  font-size: clamp(18px, 1.45cqi, 24px);\r
  line-height: 1.4;\r
  letter-spacing: -0.01em;\r
}\r
\r
.agency-template__hero-link {\r
  display: inline-flex;\r
  gap: 10px;\r
  padding-bottom: 4px;\r
  border-bottom: 1px solid currentColor;\r
  font-weight: 500;\r
  text-decoration: none;\r
}\r
\r
.agency-template__hero-link span {\r
  transition: translate 0.4s var(--ag-ease);\r
}\r
\r
.agency-template__hero-link:hover span {\r
  translate: 0 4px;\r
}\r
\r
/* The photo starts framed and opens to the full width as you scroll. */\r
.agency-template__reel {\r
  --ag-o: clamp(0, calc((var(--ag-p, 0) - 0.1) * 3.2), 1);\r
  position: relative;\r
  height: clamp(440px, 58cqi, 1100px);\r
  margin: 0 calc(var(--ag-gutter) * -1);\r
  overflow: hidden;\r
  clip-path: inset(0 calc(var(--ag-gutter) * (1 - var(--ag-o))) round calc(14px * (1 - var(--ag-o))));\r
  background: var(--ag-panel);\r
}\r
\r
.agency-template__reel::after {\r
  content: '';\r
  position: absolute;\r
  inset: 55% 0 0;\r
  background: var(--cg-decoration, linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.45)));\r
  pointer-events: none;\r
}\r
\r
.agency-template__reel-img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  scale: calc(1.16 - 0.16 * var(--ag-o));\r
  animation: ag-zoom 1.8s var(--ag-ease) both;\r
}\r
\r
.agency-template__reel-cap {\r
  position: absolute;\r
  left: var(--ag-gutter);\r
  right: var(--ag-gutter);\r
  bottom: calc(var(--ag-gutter) * 0.9);\r
  z-index: 1;\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 8px 24px;\r
  padding-inline: calc(var(--ag-gutter) * (1 - var(--ag-o)));\r
  color: #fff;\r
  font-size: 13px;\r
  font-weight: 500;\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
}\r
\r
.agency-template__badge {\r
  position: absolute;\r
  top: calc(var(--ag-gutter) * 1.6);\r
  right: calc(var(--ag-gutter) * 1.6);\r
  z-index: 2;\r
  display: grid;\r
  place-items: center;\r
  width: clamp(104px, 9cqi, 152px);\r
  aspect-ratio: 1;\r
  border-radius: 50%;\r
  background: var(--ag-accent);\r
  color: var(--ag-on-accent);\r
  text-decoration: none;\r
  transition: scale 0.5s var(--ag-ease);\r
}\r
\r
.agency-template__badge:hover {\r
  scale: 1.06;\r
}\r
\r
.agency-template__badge-ring {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  overflow: visible;\r
  animation: ag-spin 16s linear infinite;\r
}\r
\r
.agency-template__badge-ring text {\r
  fill: currentColor;\r
  font-family: var(--ag-sans);\r
  font-size: 10.5px;\r
  font-weight: 600;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
\r
.agency-template__badge-arrow {\r
  font-size: clamp(26px, 2.4cqi, 38px);\r
  line-height: 1;\r
  transition: rotate 0.5s var(--ag-ease);\r
}\r
\r
.agency-template__badge:hover .agency-template__badge-arrow {\r
  rotate: 45deg;\r
}\r
\r
/* ---------- intro statement ---------- */\r
.agency-template__intro {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: 0 var(--ag-gutter);\r
  padding: var(--ag-space) var(--ag-gutter);\r
}\r
\r
.agency-template__intro > .agency-template__label {\r
  grid-column: 1 / 4;\r
  padding-top: 0.9em;\r
}\r
\r
.agency-template__statement {\r
  grid-column: 4 / -1;\r
  font-size: clamp(28px, 3.9cqi, 80px);\r
  font-weight: 500;\r
  letter-spacing: -0.035em;\r
  line-height: 1.08;\r
  text-wrap: pretty;\r
}\r
\r
/* Each word lights up in turn as the statement scrolls up the page. */\r
.agency-template__word {\r
  opacity: clamp(0.15, calc((var(--ag-p, 0) * 2.6 - 0.3) * var(--ag-n) - var(--ag-i)), 1);\r
  transition: opacity 0.25s linear;\r
}\r
\r
.agency-template__facts {\r
  grid-column: 4 / -1;\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  gap: var(--ag-gutter);\r
  margin-top: clamp(64px, 7cqi, 128px);\r
}\r
\r
.agency-template__fact {\r
  padding-top: 18px;\r
  border-top: 1px solid var(--ag-line);\r
}\r
\r
.agency-template__fact-value {\r
  font-size: clamp(52px, 6.2cqi, 120px);\r
  font-weight: 500;\r
  letter-spacing: -0.05em;\r
  line-height: 1;\r
}\r
\r
.agency-template__fact-label {\r
  margin-top: 10px;\r
  color: var(--ag-muted);\r
  font-size: 14px;\r
}\r
\r
/* ---------- shared section head ---------- */\r
.agency-template__section {\r
  padding: var(--ag-space) var(--ag-gutter);\r
}\r
\r
.agency-template__head {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: 16px var(--ag-gutter);\r
  margin-bottom: clamp(44px, 5.5cqi, 96px);\r
}\r
\r
.agency-template__head > .agency-template__label {\r
  grid-column: 1 / 4;\r
  padding-top: 0.8em;\r
}\r
\r
.agency-template__title {\r
  grid-column: 4 / -1;\r
  font-size: clamp(46px, 7.2cqi, 156px);\r
  font-weight: 500;\r
  letter-spacing: -0.05em;\r
  line-height: 0.92;\r
}\r
\r
.agency-template__count {\r
  margin-left: 0.2em;\r
  color: var(--ag-muted);\r
  font-size: 0.2em;\r
  font-weight: 500;\r
  letter-spacing: 0;\r
  vertical-align: 3.4em;\r
  line-height: 0;\r
}\r
\r
/* ---------- selected work ---------- */\r
.agency-template__work {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: clamp(56px, 7cqi, 128px) var(--ag-gutter);\r
  align-items: start;\r
}\r
\r
.agency-template__case {\r
  display: block;\r
  text-decoration: none;\r
}\r
\r
.agency-template__case[data-size='a'] {\r
  grid-column: 1 / 8;\r
}\r
\r
.agency-template__case[data-size='b'] {\r
  grid-column: 9 / 13;\r
  margin-top: clamp(80px, 16cqi, 320px);\r
}\r
\r
.agency-template__case[data-size='c'] {\r
  grid-column: 1 / -1;\r
}\r
\r
.agency-template__case[data-size='d'] {\r
  grid-column: 1 / 6;\r
}\r
\r
.agency-template__case[data-size='e'] {\r
  grid-column: 7 / 13;\r
  margin-top: clamp(64px, 12cqi, 240px);\r
}\r
\r
.agency-template__case-media {\r
  position: relative;\r
  display: block;\r
  overflow: hidden;\r
  aspect-ratio: 5 / 4;\r
  background: var(--ag-panel);\r
}\r
\r
.agency-template__case[data-size='b'] .agency-template__case-media,\r
.agency-template__case[data-size='d'] .agency-template__case-media {\r
  aspect-ratio: 4 / 5;\r
}\r
\r
.agency-template__case[data-size='c'] .agency-template__case-media {\r
  aspect-ratio: 21 / 9;\r
}\r
\r
.agency-template__case[data-size='e'] .agency-template__case-media {\r
  aspect-ratio: 4 / 3;\r
}\r
\r
/* Case photos open like a curtain instead of fading. */\r
.agency-template__case-media[data-reveal] {\r
  opacity: 1;\r
  translate: 0 0;\r
  clip-path: inset(100% 0 0 0);\r
  transition: clip-path 1.3s var(--ag-ease);\r
}\r
\r
.agency-template__case-media[data-reveal][data-shown] {\r
  clip-path: inset(0);\r
}\r
\r
.agency-template__case-img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  scale: 1.14;\r
  translate: 0 calc((var(--ag-p, 0.5) - 0.5) * -9%);\r
  transition:\r
    scale 1.1s var(--ag-ease),\r
    opacity 0.5s ease,\r
    filter 0.5s ease;\r
}\r
\r
.agency-template__case-info {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) auto;\r
  align-items: baseline;\r
  gap: 4px 16px;\r
  margin-top: 16px;\r
}\r
\r
.agency-template__case-name {\r
  font-size: clamp(20px, 1.7cqi, 30px);\r
  font-weight: 500;\r
  letter-spacing: -0.025em;\r
}\r
\r
.agency-template__case-year {\r
  grid-column: 2;\r
  grid-row: 1;\r
  color: var(--ag-muted);\r
  font-size: 14px;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.agency-template__case-kind {\r
  color: var(--ag-muted);\r
  font-size: 14px;\r
}\r
\r
.agency-template__case-tags {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: flex-end;\r
  gap: 6px;\r
}\r
\r
.agency-template__tag {\r
  padding: 3px 10px;\r
  border: 1px solid var(--ag-line);\r
  border-radius: 999px;\r
  font-size: 12px;\r
  white-space: nowrap;\r
}\r
\r
.agency-template__case:focus-visible {\r
  outline: none;\r
}\r
\r
.agency-template__case:focus-visible .agency-template__case-media {\r
  outline: 2px solid var(--ag-accent);\r
  outline-offset: 4px;\r
}\r
\r
.agency-template__cursor {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  z-index: 3;\r
  display: none;\r
  place-items: center;\r
  width: 104px;\r
  height: 104px;\r
  border-radius: 50%;\r
  background: var(--ag-accent);\r
  color: var(--ag-on-accent);\r
  font-size: 14px;\r
  font-weight: 600;\r
  pointer-events: none;\r
  translate: calc(var(--ag-cx, 0px) - 50%) calc(var(--ag-cy, 0px) - 50%);\r
  scale: 0;\r
  transition:\r
    scale 0.45s var(--ag-ease),\r
    translate 0.18s ease-out;\r
}\r
\r
@media (hover: hover) and (pointer: fine) {\r
  .agency-template__cursor {\r
    display: grid;\r
  }\r
\r
  .agency-template__case {\r
    cursor: none;\r
  }\r
\r
  .agency-template__work:has(.agency-template__case:hover) .agency-template__cursor {\r
    scale: 1;\r
  }\r
\r
  .agency-template__case:hover .agency-template__case-img {\r
    scale: 1.2;\r
  }\r
\r
  .agency-template__work:has(.agency-template__case:hover) .agency-template__case:not(:hover) .agency-template__case-img {\r
    opacity: 0.45;\r
    filter: grayscale(1);\r
  }\r
}\r
\r
/* ---------- services (inverted band) ---------- */\r
.agency-template__services {\r
  --ag-muted: var(--cg-muted, color-mix(in srgb, var(--ag-bg) 60%, var(--ag-fg)));\r
  --ag-line: var(--cg-border, color-mix(in srgb, var(--ag-bg) 18%, transparent));\r
  padding: var(--ag-space) var(--ag-gutter);\r
  background: var(--ag-fg);\r
  color: var(--ag-bg);\r
}\r
\r
.agency-template__services-grid {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: var(--ag-gutter);\r
  align-items: start;\r
}\r
\r
.agency-template__service-list {\r
  grid-column: 1 / 8;\r
  border-bottom: 1px solid var(--ag-line);\r
}\r
\r
.agency-template__service {\r
  border-top: 1px solid var(--ag-line);\r
}\r
\r
.agency-template__service-heading {\r
  font: inherit;\r
}\r
\r
.agency-template__service-btn {\r
  display: grid;\r
  grid-template-columns: clamp(40px, 5cqi, 96px) minmax(0, 1fr) auto;\r
  align-items: center;\r
  width: 100%;\r
  padding: clamp(20px, 2.2cqi, 34px) 0;\r
  border: 0;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
}\r
\r
.agency-template__service-num {\r
  align-self: start;\r
  padding-top: 0.6em;\r
  color: var(--ag-muted);\r
  font-size: 13px;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.agency-template__service-name {\r
  font-size: clamp(32px, 4.6cqi, 92px);\r
  font-weight: 500;\r
  letter-spacing: -0.045em;\r
  line-height: 1;\r
  opacity: 0.36;\r
  transition:\r
    opacity 0.4s ease,\r
    translate 0.6s var(--ag-ease);\r
}\r
\r
.agency-template__service-btn:hover .agency-template__service-name,\r
.agency-template__service[data-on] .agency-template__service-name {\r
  opacity: 1;\r
}\r
\r
.agency-template__service[data-on] .agency-template__service-name {\r
  translate: 0.12em 0;\r
}\r
\r
.agency-template__service-plus {\r
  position: relative;\r
  width: 20px;\r
  height: 20px;\r
}\r
\r
.agency-template__service-plus::before,\r
.agency-template__service-plus::after {\r
  content: '';\r
  position: absolute;\r
  top: 50%;\r
  left: 0;\r
  width: 100%;\r
  height: 1.5px;\r
  margin-top: -0.75px;\r
  background: currentColor;\r
  transition: rotate 0.5s var(--ag-ease);\r
}\r
\r
.agency-template__service-plus::after {\r
  rotate: 90deg;\r
}\r
\r
.agency-template__service[data-on] .agency-template__service-plus::after {\r
  rotate: 0deg;\r
}\r
\r
.agency-template__service-panel {\r
  display: grid;\r
  grid-template-rows: 0fr;\r
  visibility: hidden;\r
  transition:\r
    grid-template-rows 0.7s var(--ag-ease),\r
    visibility 0.7s;\r
}\r
\r
.agency-template__service[data-on] .agency-template__service-panel {\r
  grid-template-rows: 1fr;\r
  visibility: visible;\r
}\r
\r
.agency-template__service-body {\r
  min-height: 0;\r
  overflow: hidden;\r
  padding-left: clamp(40px, 5cqi, 96px);\r
}\r
\r
.agency-template__service-text {\r
  max-width: 44ch;\r
  font-size: clamp(17px, 1.3cqi, 20px);\r
  line-height: 1.5;\r
}\r
\r
.agency-template__service-items {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  padding: 20px 0 clamp(28px, 3cqi, 44px);\r
}\r
\r
.agency-template__service-items li {\r
  padding: 6px 14px;\r
  border: 1px solid var(--ag-line);\r
  border-radius: 999px;\r
  font-size: 13px;\r
}\r
\r
.agency-template__service-thumb {\r
  display: none;\r
  width: 100%;\r
  aspect-ratio: 3 / 2;\r
  margin-bottom: 28px;\r
  object-fit: cover;\r
  border-radius: 6px;\r
}\r
\r
.agency-template__service-frame {\r
  position: sticky;\r
  top: 96px;\r
  grid-column: 9 / -1;\r
  overflow: hidden;\r
  aspect-ratio: 4 / 5;\r
  border-radius: 6px;\r
  background: color-mix(in srgb, var(--ag-bg) 10%, var(--ag-fg));\r
}\r
\r
.agency-template__service-img {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  opacity: 0;\r
  scale: 1.08;\r
  transition:\r
    opacity 0.7s ease,\r
    scale 1.4s var(--ag-ease);\r
}\r
\r
.agency-template__service-img[data-on] {\r
  opacity: 1;\r
  scale: 1;\r
}\r
\r
.agency-template__service-caption {\r
  position: absolute;\r
  left: 16px;\r
  bottom: 16px;\r
  padding: 7px 14px;\r
  border-radius: 999px;\r
  background: rgb(0 0 0 / 0.4);\r
  color: #fff;\r
  font-size: 13px;\r
  font-weight: 500;\r
  -webkit-backdrop-filter: blur(10px);\r
  backdrop-filter: blur(10px);\r
}\r
\r
/* ---------- process ---------- */\r
.agency-template__process {\r
  --ag-fill: clamp(0, calc((var(--ag-p, 0) - 0.18) * 2.4), 1);\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  gap: var(--ag-gutter);\r
  padding-top: 44px;\r
}\r
\r
.agency-template__process::before,\r
.agency-template__process::after {\r
  content: '';\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  height: 1px;\r
}\r
\r
.agency-template__process::before {\r
  right: 0;\r
  background: var(--ag-line);\r
}\r
\r
.agency-template__process::after {\r
  width: calc(var(--ag-fill) * 100%);\r
  height: 2px;\r
  margin-top: -0.5px;\r
  background: var(--ag-accent);\r
}\r
\r
.agency-template__step {\r
  position: relative;\r
}\r
\r
.agency-template__step::before {\r
  content: '';\r
  position: absolute;\r
  top: -49px;\r
  left: 0;\r
  width: 11px;\r
  height: 11px;\r
  border: 1.5px solid var(--ag-fg);\r
  border-radius: 50%;\r
  background: var(--ag-bg);\r
}\r
\r
.agency-template__step-num {\r
  display: block;\r
  color: var(--ag-accent);\r
  font-family: var(--ag-serif);\r
  font-size: clamp(64px, 6.6cqi, 128px);\r
  font-style: italic;\r
  line-height: 0.9;\r
}\r
\r
.agency-template__step-time {\r
  display: block;\r
  margin-top: 20px;\r
  color: var(--ag-muted);\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
}\r
\r
.agency-template__step-title {\r
  margin-top: 8px;\r
  font-size: clamp(24px, 2cqi, 34px);\r
  font-weight: 500;\r
  letter-spacing: -0.03em;\r
}\r
\r
.agency-template__step-text {\r
  max-width: 32ch;\r
  margin-top: 10px;\r
  color: var(--ag-muted);\r
}\r
\r
/* ---------- studio and team ---------- */\r
.agency-template__studio {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: var(--ag-gutter);\r
  align-items: end;\r
}\r
\r
.agency-template__studio-photo {\r
  grid-column: 1 / 7;\r
  overflow: hidden;\r
  aspect-ratio: 4 / 5;\r
  background: var(--ag-panel);\r
}\r
\r
.agency-template__studio-photo[data-reveal] {\r
  opacity: 1;\r
  translate: 0 0;\r
  clip-path: inset(0 100% 0 0);\r
  transition: clip-path 1.4s var(--ag-ease);\r
}\r
\r
.agency-template__studio-photo[data-reveal][data-shown] {\r
  clip-path: inset(0);\r
}\r
\r
.agency-template__studio-img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  scale: 1.12;\r
  translate: 0 calc((var(--ag-p, 0.5) - 0.5) * -8%);\r
}\r
\r
.agency-template__studio-copy {\r
  grid-column: 8 / -1;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 24px;\r
  padding-bottom: 8px;\r
}\r
\r
.agency-template__studio-copy .agency-template__title {\r
  margin-top: 8px;\r
}\r
\r
.agency-template__studio-text {\r
  max-width: 40ch;\r
  font-size: clamp(18px, 1.45cqi, 23px);\r
  line-height: 1.45;\r
  letter-spacing: -0.01em;\r
}\r
\r
.agency-template__team {\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  gap: var(--ag-gutter);\r
  margin-top: clamp(72px, 9cqi, 160px);\r
}\r
\r
.agency-template__member-photo {\r
  display: block;\r
  overflow: hidden;\r
  aspect-ratio: 4 / 5;\r
  margin-bottom: 16px;\r
  background: var(--ag-panel);\r
}\r
\r
.agency-template__member-photo img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  filter: grayscale(1) contrast(1.05);\r
  transition:\r
    filter 0.7s ease,\r
    scale 1.1s var(--ag-ease);\r
}\r
\r
.agency-template__member:hover .agency-template__member-photo img {\r
  filter: none;\r
  scale: 1.04;\r
}\r
\r
.agency-template__member-name {\r
  display: block;\r
  font-size: 19px;\r
  font-weight: 500;\r
  letter-spacing: -0.02em;\r
}\r
\r
.agency-template__member-role {\r
  display: block;\r
  color: var(--ag-muted);\r
  font-size: 14px;\r
}\r
\r
/* ---------- quotes ---------- */\r
.agency-template__quotes {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: 0 var(--ag-gutter);\r
  padding: var(--ag-space) var(--ag-gutter);\r
  background: var(--ag-panel);\r
}\r
\r
.agency-template__quotes > .agency-template__label {\r
  grid-column: 1 / -1;\r
  margin-bottom: clamp(40px, 5cqi, 80px);\r
}\r
\r
.agency-template__quote {\r
  grid-column: 1 / -1;\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: var(--ag-gutter);\r
  align-items: start;\r
  animation: ag-fade 0.9s var(--ag-ease) both;\r
}\r
\r
.agency-template__quote-img {\r
  grid-column: 1 / 4;\r
  width: 100%;\r
  aspect-ratio: 4 / 5;\r
  object-fit: cover;\r
  border-radius: 4px;\r
  animation: ag-uncover 1.1s var(--ag-ease) both;\r
}\r
\r
.agency-template__quote-text {\r
  grid-column: 5 / -1;\r
}\r
\r
.agency-template__quote-text p {\r
  font-family: var(--ag-serif);\r
  font-size: clamp(32px, 4.1cqi, 84px);\r
  font-weight: 400;\r
  letter-spacing: -0.015em;\r
  line-height: 1.06;\r
  text-indent: -0.4em;\r
  text-wrap: pretty;\r
}\r
\r
.agency-template__quote-by {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 4px 12px;\r
  margin-top: clamp(28px, 3cqi, 48px);\r
  font-size: 15px;\r
}\r
\r
.agency-template__quote-by strong {\r
  font-weight: 600;\r
}\r
\r
.agency-template__quote-by span {\r
  color: var(--ag-muted);\r
}\r
\r
.agency-template__quote-nav {\r
  grid-column: 5 / -1;\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  margin-top: clamp(40px, 5cqi, 80px);\r
}\r
\r
.agency-template__quote-count {\r
  font-size: 13px;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.agency-template__quote-bar {\r
  position: relative;\r
  flex: 1;\r
  height: 1px;\r
  background: var(--ag-line);\r
}\r
\r
.agency-template__quote-fill {\r
  position: absolute;\r
  top: -0.5px;\r
  left: 0;\r
  height: 2px;\r
  background: var(--ag-fg);\r
  transition: width 0.6s var(--ag-ease);\r
}\r
\r
.agency-template__arrow {\r
  display: grid;\r
  place-items: center;\r
  width: 52px;\r
  height: 52px;\r
  border: 1px solid var(--ag-line);\r
  border-radius: 50%;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 18px;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.3s ease,\r
    color 0.3s ease,\r
    border-color 0.3s ease;\r
}\r
\r
.agency-template__arrow:hover {\r
  border-color: var(--ag-fg);\r
  background: var(--ag-fg);\r
  color: var(--ag-bg);\r
}\r
\r
/* ---------- awards ---------- */\r
.agency-template__awards {\r
  border-top: 1px solid var(--ag-line);\r
}\r
\r
.agency-template__award {\r
  position: relative;\r
  isolation: isolate;\r
  display: grid;\r
  grid-template-columns: 4fr 3fr 3fr 1fr;\r
  align-items: baseline;\r
  gap: 8px var(--ag-gutter);\r
  padding: clamp(18px, 2cqi, 30px) 0;\r
  border-bottom: 1px solid var(--ag-line);\r
  transition: padding 0.5s var(--ag-ease);\r
}\r
\r
.agency-template__award::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0 calc(var(--ag-gutter) * -1);\r
  z-index: -1;\r
  background: var(--ag-panel);\r
  scale: 1 0;\r
  transform-origin: bottom;\r
  transition: scale 0.5s var(--ag-ease);\r
}\r
\r
.agency-template__award:hover::before {\r
  scale: 1 1;\r
}\r
\r
.agency-template__award-name {\r
  font-size: clamp(24px, 2.4cqi, 44px);\r
  font-weight: 500;\r
  letter-spacing: -0.035em;\r
  line-height: 1.1;\r
}\r
\r
.agency-template__award-prize {\r
  font-size: clamp(15px, 1.2cqi, 18px);\r
}\r
\r
.agency-template__award-project,\r
.agency-template__award-year {\r
  color: var(--ag-muted);\r
  font-size: clamp(15px, 1.2cqi, 18px);\r
}\r
\r
.agency-template__award-year {\r
  text-align: right;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
/* ---------- contact ---------- */\r
.agency-template__contact {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: 64px var(--ag-gutter);\r
  align-items: end;\r
  padding: var(--ag-space) var(--ag-gutter);\r
  border-top: 1px solid var(--ag-line);\r
}\r
\r
.agency-template__contact-copy {\r
  grid-column: 1 / 7;\r
}\r
\r
.agency-template__contact-title {\r
  margin-top: 28px;\r
  font-size: clamp(50px, 7.4cqi, 160px);\r
  font-weight: 500;\r
  letter-spacing: -0.05em;\r
  line-height: 0.92;\r
}\r
\r
.agency-template__contact-title .agency-template__serif {\r
  display: block;\r
  color: var(--ag-accent);\r
}\r
\r
.agency-template__contact-row {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 28px clamp(28px, 3cqi, 56px);\r
  margin-top: clamp(40px, 5cqi, 72px);\r
}\r
\r
.agency-template__magnet {\r
  display: grid;\r
  place-items: center;\r
  width: clamp(128px, 11cqi, 184px);\r
  aspect-ratio: 1;\r
  border-radius: 50%;\r
  background: var(--ag-accent);\r
  color: var(--ag-on-accent);\r
  font-size: 17px;\r
  font-weight: 600;\r
  text-decoration: none;\r
  translate: var(--ag-mx, 0px) var(--ag-my, 0px);\r
  transition:\r
    translate 0.5s var(--ag-ease),\r
    scale 0.4s var(--ag-ease);\r
}\r
\r
.agency-template__magnet:hover {\r
  scale: 1.05;\r
}\r
\r
.agency-template__magnet span {\r
  translate: calc(var(--ag-mx, 0px) * 0.4) calc(var(--ag-my, 0px) * 0.4);\r
  transition: translate 0.5s var(--ag-ease);\r
}\r
\r
.agency-template__contact-direct {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
  font-size: 17px;\r
}\r
\r
.agency-template__form,\r
.agency-template__sent {\r
  grid-column: 8 / -1;\r
}\r
\r
.agency-template__form {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 32px;\r
}\r
\r
.agency-template__chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  min-width: 0;\r
  border: 0;\r
}\r
\r
.agency-template__chips-label,\r
.agency-template__field-label {\r
  color: var(--ag-muted);\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
}\r
\r
.agency-template__chips-label {\r
  float: left;\r
  width: 100%;\r
  margin-bottom: 6px;\r
  padding: 0;\r
}\r
\r
.agency-template__chip {\r
  padding: 10px 18px;\r
  border: 1px solid var(--ag-line);\r
  border-radius: 999px;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 14px;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.3s ease,\r
    color 0.3s ease,\r
    border-color 0.3s ease;\r
}\r
\r
.agency-template__chip:hover {\r
  border-color: var(--ag-fg);\r
}\r
\r
.agency-template__chip[data-on] {\r
  border-color: var(--ag-fg);\r
  background: var(--ag-fg);\r
  color: var(--ag-bg);\r
}\r
\r
.agency-template__fields {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: 32px var(--ag-gutter);\r
}\r
\r
.agency-template__field {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
}\r
\r
.agency-template__input {\r
  width: 100%;\r
  padding: 10px 0;\r
  border: 0;\r
  border-bottom: 1px solid var(--ag-line);\r
  border-radius: 0;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 18px;\r
  resize: vertical;\r
  transition: border-color 0.3s ease;\r
}\r
\r
.agency-template__input:hover {\r
  border-bottom-color: var(--ag-muted);\r
}\r
\r
.agency-template__input:focus {\r
  border-bottom-color: var(--ag-accent);\r
  outline: none;\r
  box-shadow: 0 1px 0 var(--ag-accent);\r
}\r
\r
.agency-template__submit {\r
  display: inline-flex;\r
  align-items: center;\r
  align-self: flex-start;\r
  gap: 12px;\r
  padding: 18px 30px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--ag-fg);\r
  color: var(--ag-bg);\r
  font: inherit;\r
  font-weight: 500;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.3s ease,\r
    color 0.3s ease;\r
}\r
\r
.agency-template__submit:hover {\r
  background: var(--ag-accent);\r
  color: var(--ag-on-accent);\r
}\r
\r
.agency-template__submit span {\r
  transition: translate 0.4s var(--ag-ease);\r
}\r
\r
.agency-template__submit:hover span {\r
  translate: 4px 0;\r
}\r
\r
.agency-template__sent {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 10px;\r
  padding: clamp(28px, 3cqi, 48px);\r
  border-radius: 6px;\r
  background: var(--ag-panel);\r
  animation: ag-fade 0.8s var(--ag-ease) both;\r
}\r
\r
.agency-template__sent-title {\r
  font-family: var(--ag-serif);\r
  font-size: clamp(40px, 4cqi, 64px);\r
  font-style: italic;\r
  font-weight: 400;\r
  line-height: 1;\r
}\r
\r
/* ---------- footer (inverted) ---------- */\r
.agency-template__footer {\r
  --ag-muted: var(--cg-muted, color-mix(in srgb, var(--ag-bg) 58%, var(--ag-fg)));\r
  --ag-line: var(--cg-border, color-mix(in srgb, var(--ag-bg) 18%, transparent));\r
  padding: clamp(64px, 8cqi, 128px) var(--ag-gutter) 24px;\r
  background: var(--ag-fg);\r
  color: var(--ag-bg);\r
}\r
\r
.agency-template__footer-top {\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  gap: 40px var(--ag-gutter);\r
  font-size: 15px;\r
}\r
\r
.agency-template__footer-col {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
}\r
\r
.agency-template__footer-label {\r
  margin-bottom: 10px;\r
  color: var(--ag-muted);\r
  font-size: 12px;\r
  font-weight: 500;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
}\r
\r
.agency-template__footer-time {\r
  margin-left: 6px;\r
  color: var(--ag-bg);\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: 0.02em;\r
}\r
\r
.agency-template__footer-link {\r
  width: fit-content;\r
  text-decoration: none;\r
  transition: color 0.3s ease;\r
}\r
\r
.agency-template__footer-link:hover {\r
  color: var(--ag-accent);\r
}\r
\r
.agency-template__wordmark {\r
  display: block;\r
  width: 100%;\r
  height: auto;\r
  margin: clamp(56px, 8cqi, 140px) 0 clamp(16px, 2cqi, 32px);\r
  overflow: visible;\r
}\r
\r
.agency-template__wordmark text {\r
  fill: currentColor;\r
  font-family: var(--ag-sans);\r
  font-size: 200px;\r
  font-weight: 600;\r
  letter-spacing: -0.065em;\r
}\r
\r
.agency-template__footer-bottom {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 8px 24px;\r
  padding-top: 20px;\r
  border-top: 1px solid var(--ag-line);\r
  color: var(--ag-muted);\r
  font-size: 13px;\r
}\r
\r
/* ---------- tablets ---------- */\r
@container (max-width: 1099px) {\r
  .agency-template__clock {\r
    display: none;\r
  }\r
}\r
\r
@container (max-width: 899px) {\r
  .agency-template__links {\r
    display: none;\r
  }\r
\r
  .agency-template__menu-btn {\r
    display: inline-flex;\r
  }\r
\r
  .agency-template__hero-meta {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    row-gap: 6px;\r
  }\r
\r
  .agency-template__hero-meta span:last-child {\r
    text-align: left;\r
  }\r
\r
  .agency-template__intro > .agency-template__label,\r
  .agency-template__head > .agency-template__label {\r
    grid-column: 1 / -1;\r
    padding-top: 0;\r
  }\r
\r
  .agency-template__intro > .agency-template__label {\r
    margin-bottom: 24px;\r
  }\r
\r
  .agency-template__statement,\r
  .agency-template__facts,\r
  .agency-template__title {\r
    grid-column: 1 / -1;\r
  }\r
\r
  .agency-template__case[data-size] {\r
    margin-top: 0;\r
  }\r
\r
  .agency-template__case[data-size='a'],\r
  .agency-template__case[data-size='c'] {\r
    grid-column: 1 / -1;\r
  }\r
\r
  .agency-template__case[data-size='b'],\r
  .agency-template__case[data-size='d'] {\r
    grid-column: 1 / 7;\r
  }\r
\r
  .agency-template__case[data-size='e'] {\r
    grid-column: 7 / -1;\r
  }\r
\r
  .agency-template__case[data-size='c'] .agency-template__case-media {\r
    aspect-ratio: 16 / 9;\r
  }\r
\r
  .agency-template__case[data-size='e'] .agency-template__case-media {\r
    aspect-ratio: 4 / 5;\r
  }\r
\r
  .agency-template__service-list {\r
    grid-column: 1 / -1;\r
  }\r
\r
  .agency-template__service-frame {\r
    display: none;\r
  }\r
\r
  .agency-template__service-thumb {\r
    display: block;\r
  }\r
\r
  .agency-template__process {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    row-gap: 56px;\r
    padding-top: 0;\r
  }\r
\r
  .agency-template__process::before,\r
  .agency-template__process::after,\r
  .agency-template__step::before {\r
    display: none;\r
  }\r
\r
  .agency-template__step {\r
    padding-top: 20px;\r
    border-top: 1px solid var(--ag-line);\r
  }\r
\r
  .agency-template__studio-photo,\r
  .agency-template__studio-copy {\r
    grid-column: 1 / -1;\r
  }\r
\r
  .agency-template__studio-photo {\r
    aspect-ratio: 4 / 3;\r
  }\r
\r
  .agency-template__team {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    row-gap: 40px;\r
  }\r
\r
  .agency-template__quote-img {\r
    grid-column: 1 / 5;\r
  }\r
\r
  .agency-template__quote-text,\r
  .agency-template__quote-nav {\r
    grid-column: 5 / -1;\r
  }\r
\r
  .agency-template__award {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
  }\r
\r
  .agency-template__award-prize,\r
  .agency-template__award-project {\r
    grid-row: 2;\r
  }\r
\r
  .agency-template__award-project {\r
    text-align: right;\r
  }\r
\r
  .agency-template__award-year {\r
    grid-row: 1;\r
    grid-column: 2;\r
  }\r
\r
  .agency-template__contact-copy,\r
  .agency-template__form,\r
  .agency-template__sent {\r
    grid-column: 1 / -1;\r
  }\r
\r
  .agency-template__footer-top {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
}\r
\r
/* ---------- phones ---------- */\r
@container (max-width: 599px) {\r
  .agency-template__cta {\r
    display: none;\r
  }\r
\r
  .agency-template__hero-meta span:nth-child(n + 3) {\r
    display: none;\r
  }\r
\r
  .agency-template__hero-title {\r
    font-size: 13.6cqi;\r
    letter-spacing: -0.05em;\r
  }\r
\r
  .agency-template__reel {\r
    height: 118cqi;\r
  }\r
\r
  .agency-template__badge {\r
    top: auto;\r
    bottom: 64px;\r
    width: 96px;\r
  }\r
\r
  .agency-template__reel-cap span:last-child {\r
    display: none;\r
  }\r
\r
  .agency-template__facts {\r
    grid-template-columns: 1fr;\r
    gap: 28px;\r
  }\r
\r
  .agency-template__case[data-size] {\r
    grid-column: 1 / -1;\r
  }\r
\r
  .agency-template__case[data-size] .agency-template__case-media {\r
    aspect-ratio: 4 / 5;\r
  }\r
\r
  .agency-template__case[data-size='c'] .agency-template__case-media,\r
  .agency-template__case[data-size='a'] .agency-template__case-media {\r
    aspect-ratio: 4 / 3;\r
  }\r
\r
  .agency-template__case-info {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
  }\r
\r
  .agency-template__case-tags {\r
    grid-column: 1 / -1;\r
    justify-content: flex-start;\r
    margin-top: 6px;\r
  }\r
\r
  .agency-template__service-btn {\r
    grid-template-columns: 36px minmax(0, 1fr) auto;\r
  }\r
\r
  .agency-template__service-body {\r
    padding-left: 0;\r
  }\r
\r
  .agency-template__process {\r
    grid-template-columns: 1fr;\r
    row-gap: 40px;\r
  }\r
\r
  .agency-template__quote-img {\r
    grid-column: 1 / 7;\r
  }\r
\r
  .agency-template__quote-text,\r
  .agency-template__quote-nav {\r
    grid-column: 1 / -1;\r
  }\r
\r
  .agency-template__quote-text p {\r
    text-indent: 0;\r
  }\r
\r
  .agency-template__award-name {\r
    font-size: 24px;\r
  }\r
\r
  .agency-template__fields {\r
    grid-template-columns: 1fr;\r
  }\r
\r
  .agency-template__footer-top {\r
    grid-template-columns: 1fr 1fr;\r
    row-gap: 32px;\r
  }\r
}\r
\r
@keyframes ag-rise {\r
  from {\r
    translate: 0 105%;\r
  }\r
  to {\r
    translate: 0 0;\r
  }\r
}\r
\r
@keyframes ag-fade {\r
  from {\r
    opacity: 0;\r
    translate: 0 18px;\r
  }\r
  to {\r
    opacity: 1;\r
    translate: 0 0;\r
  }\r
}\r
\r
@keyframes ag-zoom {\r
  from {\r
    opacity: 0;\r
    filter: blur(8px);\r
  }\r
  to {\r
    opacity: 1;\r
    filter: none;\r
  }\r
}\r
\r
@keyframes ag-uncover {\r
  from {\r
    clip-path: inset(0 0 100% 0);\r
  }\r
  to {\r
    clip-path: inset(0);\r
  }\r
}\r
\r
@keyframes ag-spin {\r
  to {\r
    rotate: 360deg;\r
  }\r
}\r
\r
@keyframes ag-pulse {\r
  50% {\r
    opacity: 0.35;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .agency-template *,\r
  .agency-template *::before,\r
  .agency-template *::after {\r
    animation-duration: 0.01ms !important;\r
    animation-iteration-count: 1 !important;\r
    transition-duration: 0.01ms !important;\r
    transition-delay: 0s !important;\r
  }\r
\r
  .agency-template [data-reveal] {\r
    opacity: 1;\r
    translate: 0 0;\r
    clip-path: none;\r
  }\r
\r
  .agency-template__word {\r
    opacity: 1;\r
  }\r
\r
  .agency-template__reel {\r
    clip-path: none;\r
  }\r
\r
  .agency-template__reel-img,\r
  .agency-template__case-img,\r
  .agency-template__studio-img {\r
    scale: 1;\r
    translate: 0 0;\r
  }\r
}\r
`;export{e as default};