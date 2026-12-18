var e=`/* LocalBusinessTemplate — a wood-fired kitchen and wine bar. Every rule is scoped to .local-business-template. */\r
.local-business-template {\r
  --lb-bg: var(--cg-bg, #120f0c);\r
  --lb-fg: var(--cg-fg, #f1e9dc);\r
  --lb-panel: var(--cg-card, #1c1814);\r
  --lb-muted: var(--cg-muted, color-mix(in srgb, var(--lb-fg) 64%, var(--lb-bg)));\r
  --lb-faint: color-mix(in srgb, var(--lb-fg) 38%, var(--lb-bg));\r
  --lb-line: var(--cg-border, color-mix(in srgb, var(--lb-fg) 14%, transparent));\r
  --lb-accent-ink: var(--lb-accent);\r
  --lb-photo-ink: #f6efe3;\r
  --lb-serif: 'Fraunces', 'Iowan Old Style', 'Palatino Linotype', Georgia, serif;\r
  --lb-sans: 'DM Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;\r
  --lb-mono: 'DM Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;\r
  --lb-gutter: clamp(18px, 3cqi, 56px);\r
  --lb-max: 1760px;\r
  --lb-pad: max(var(--lb-gutter), calc((100cqi - var(--lb-max)) / 2));\r
  --lb-gap: clamp(14px, 2cqi, 32px);\r
  --lb-space: clamp(88px, 9.5cqi, 168px);\r
  --lb-ease: cubic-bezier(0.16, 1, 0.3, 1);\r
  --lb-vh: 100svh;\r
  position: relative;\r
  container: lb / inline-size;\r
  overflow-x: clip;\r
  background: var(--lb-bg);\r
  color: var(--lb-fg);\r
  font-family: var(--lb-sans);\r
  font-size: 16px;\r
  line-height: 1.5;\r
  -webkit-font-smoothing: antialiased;\r
  -moz-osx-font-smoothing: grayscale;\r
  text-rendering: optimizeLegibility;\r
  color-scheme: dark;\r
}\r
.local-business-template[data-theme='light'] {\r
  --lb-bg: var(--cg-bg, #f3ece0);\r
  --lb-fg: var(--cg-fg, #1b1611);\r
  --lb-panel: var(--cg-card, #e9e0d0);\r
  --lb-accent-ink: color-mix(in srgb, var(--lb-accent) 42%, var(--lb-fg));\r
  color-scheme: light;\r
}\r
\r
.local-business-template :where(h1, h2, h3, h4, p, figure, dl, dd, ul, ol, blockquote, fieldset) { margin: 0; padding: 0; }\r
.local-business-template :where(ul, ol) { list-style: none; }\r
.local-business-template :where(fieldset) { border: 0; min-width: 0; }\r
.local-business-template :where(legend) { padding: 0; }\r
.local-business-template :where(img) { display: block; max-width: 100%; }\r
.local-business-template :where(a) { color: inherit; text-decoration: none; }\r
.local-business-template :where(button, input) { font: inherit; color: inherit; }\r
.local-business-template *, .local-business-template *::before, .local-business-template *::after { box-sizing: border-box; }\r
.local-business-template :focus-visible { outline: 2px solid var(--lb-accent); outline-offset: 3px; }\r
.local-business-template ::selection { background: var(--lb-accent); color: var(--lb-on-accent); }\r
.local-business-template section[id], .local-business-template form[id] { scroll-margin-top: 72px; }\r
.local-business-template .lb-main { position: relative; z-index: 1; isolation: isolate; }\r
\r
.local-business-template .lb-pic { width: 100%; height: 100%; object-fit: cover; }\r
.local-business-template .lb-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\r
.local-business-template .lb-arrow { width: 1.1em; height: 1.1em; flex-shrink: 0; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; transition: translate 0.4s var(--lb-ease), rotate 0.4s var(--lb-ease); }\r
\r
.local-business-template .lb-btn { display: inline-flex; align-items: center; gap: 0.6em; height: 48px; padding: 0 22px; border: 1px solid transparent; border-radius: 999px; background: none; font: 500 15px/1 var(--lb-sans); letter-spacing: -0.005em; white-space: nowrap; cursor: pointer; transition: background-color 0.3s, color 0.3s, border-color 0.3s, scale 0.2s; }\r
.local-business-template .lb-btn:hover .lb-arrow { translate: 3px 0; }\r
.local-business-template .lb-btn:active { scale: 0.97; }\r
.local-business-template .lb-btn:disabled { opacity: 0.45; cursor: not-allowed; }\r
.local-business-template .lb-btn--accent { background: var(--lb-accent); color: var(--lb-on-accent); }\r
.local-business-template .lb-btn--accent:hover:not(:disabled) { background: color-mix(in srgb, var(--lb-accent) 82%, var(--lb-fg)); }\r
.local-business-template .lb-btn--ghost { border-color: var(--lb-line); }\r
.local-business-template .lb-btn--ghost:hover { border-color: var(--lb-fg); }\r
.local-business-template .lb-btn--light { background: #f6efe3; color: #16120e; }\r
.local-business-template .lb-btn--light:hover { background: var(--lb-accent); color: var(--lb-on-accent); }\r
.local-business-template .lb-btn--chip { height: 40px; padding: 0 16px; font-size: 13px; background: var(--lb-bg); border-color: var(--lb-line); }\r
.local-business-template .lb-btn--chip:hover { border-color: var(--lb-fg); }\r
\r
.local-business-template .lb-link { display: inline-flex; align-items: center; gap: 0.4em; padding-bottom: 2px; background: var(--cg-decoration, linear-gradient(currentColor, currentColor)) 0 100% / 100% 1px no-repeat; transition: background-size 0.5s var(--lb-ease); }\r
.local-business-template .lb-link:hover { background-position: 100% 100%; background-size: 0 1px; }\r
.local-business-template .lb-link:hover .lb-arrow { translate: 3px 0; }\r
\r
.local-business-template .lb-label { align-self: start; display: flex; align-items: center; gap: 0.9em; font: 500 12px/1 var(--lb-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--lb-muted); }\r
.local-business-template .lb-label span { color: var(--lb-accent-ink); }\r
.local-business-template .lb-h2 { font: 300 clamp(44px, 7.2cqi, 128px)/0.95 var(--lb-serif); letter-spacing: -0.035em; font-variation-settings: 'opsz' 144, 'SOFT' 100; text-wrap: balance; }\r
.local-business-template .lb-h2 em, .local-business-template .lb-hero__title em, .local-business-template .lb-story__text em, .local-business-template .lb-events__title em, .local-business-template .lb-news h3 em { font-style: italic; font-variation-settings: 'opsz' 144, 'SOFT' 100, 'WONK' 1; color: var(--lb-accent-ink); }\r
.local-business-template .lb-amp { font-style: italic; font-variation-settings: 'opsz' 72, 'SOFT' 100, 'WONK' 1; color: var(--lb-accent-ink); padding: 0 0.04em; }\r
\r
.local-business-template [data-reveal] { opacity: 0; translate: 0 32px; transition: opacity 0.9s var(--lb-ease), translate 1.1s var(--lb-ease); transition-delay: calc(var(--lb-i, 0) * 80ms); }\r
.local-business-template [data-reveal][data-shown] { opacity: 1; translate: 0 0; }\r
\r
.local-business-template .lb-head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); align-items: start; margin-bottom: clamp(40px, 5cqi, 80px); }\r
.local-business-template .lb-head > .lb-label { grid-column: 1 / 3; padding-top: 1em; }\r
.local-business-template .lb-head > .lb-h2 { grid-column: 3 / -1; }\r
\r
/* Status dot */\r
.local-business-template .lb-status { display: inline-flex; align-items: center; gap: 0.65em; }\r
.local-business-template .lb-status i { width: 7px; height: 7px; flex-shrink: 0; border-radius: 50%; background: var(--lb-faint); }\r
.local-business-template .lb-status[data-open='true'] i { background: var(--lb-accent); animation: lb-ping 2.2s ease-out infinite; }\r
\r
/* Top bar */\r
.local-business-template .lb-topbar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; padding: 11px var(--lb-pad); border-bottom: 1px solid var(--lb-line); font: 500 11.5px/1.2 var(--lb-mono); letter-spacing: 0.06em; text-transform: uppercase; color: var(--lb-muted); }\r
.local-business-template .lb-topbar__end { text-align: right; }\r
\r
/* Navbar */\r
.local-business-template .lb-nav { position: sticky; top: 0; z-index: 40; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 24px; height: 76px; padding: 0 var(--lb-pad); transition: height 0.4s var(--lb-ease), background-color 0.4s, box-shadow 0.4s; }\r
.local-business-template .lb-nav[data-scrolled] { height: 64px; background: color-mix(in srgb, var(--lb-bg) 84%, transparent); box-shadow: 0 1px 0 var(--lb-line); -webkit-backdrop-filter: blur(16px) saturate(1.3); backdrop-filter: blur(16px) saturate(1.3); }\r
.local-business-template .lb-nav[data-open] { background: transparent; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }\r
.local-business-template .lb-nav__links { display: flex; gap: 30px; }\r
.local-business-template .lb-nav__link { position: relative; padding: 4px 0; font-size: 15px; }\r
.local-business-template .lb-nav__link::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: currentColor; scale: 0 1; transform-origin: right; transition: scale 0.5s var(--lb-ease); }\r
.local-business-template .lb-nav__link:hover::after { scale: 1 1; transform-origin: left; }\r
.local-business-template .lb-nav__brand { position: relative; z-index: 2; font: 400 30px/1 var(--lb-serif); letter-spacing: -0.03em; font-variation-settings: 'opsz' 72, 'SOFT' 100; white-space: nowrap; }\r
.local-business-template .lb-nav__end { display: flex; justify-content: flex-end; align-items: center; gap: 24px; }\r
.local-business-template .lb-nav__cta { position: relative; z-index: 2; height: 44px; padding: 0 20px; font-size: 14px; }\r
.local-business-template .lb-nav__toggle { position: relative; z-index: 2; display: none; align-items: center; gap: 12px; height: 44px; padding: 0 18px; border: 1px solid var(--lb-line); border-radius: 999px; background: transparent; font-size: 14px; cursor: pointer; }\r
.local-business-template .lb-nav__toggle-icon { position: relative; width: 18px; height: 8px; }\r
.local-business-template .lb-nav__toggle-icon::before, .local-business-template .lb-nav__toggle-icon::after { content: ''; position: absolute; left: 0; width: 100%; height: 1.5px; background: currentColor; transition: translate 0.5s var(--lb-ease), rotate 0.5s var(--lb-ease); }\r
.local-business-template .lb-nav__toggle-icon::before { top: 0; }\r
.local-business-template .lb-nav__toggle-icon::after { bottom: 0; }\r
.local-business-template .lb-nav[data-open] .lb-nav__toggle-icon::before { translate: 0 3.25px; rotate: 45deg; }\r
.local-business-template .lb-nav[data-open] .lb-nav__toggle-icon::after { translate: 0 -3.25px; rotate: -45deg; }\r
.local-business-template .lb-overlay { position: absolute; top: 0; left: 0; right: 0; z-index: 1; display: flex; flex-direction: column; justify-content: space-between; gap: 32px; height: var(--lb-vh); padding: 108px var(--lb-pad) 32px; background: var(--lb-panel); clip-path: inset(0 0 100% 0); visibility: hidden; transition: clip-path 0.7s var(--lb-ease), visibility 0s 0.7s; }\r
.local-business-template .lb-nav[data-open] .lb-overlay { clip-path: inset(0); visibility: visible; transition: clip-path 0.7s var(--lb-ease); }\r
.local-business-template .lb-overlay__links a { display: flex; align-items: baseline; gap: 18px; padding: 6px 0; font: 300 clamp(44px, 12cqi, 104px)/1 var(--lb-serif); letter-spacing: -0.035em; font-variation-settings: 'opsz' 144, 'SOFT' 100; opacity: 0; translate: 0 30px; transition: opacity 0.6s var(--lb-ease), translate 0.8s var(--lb-ease), color 0.3s; }\r
.local-business-template .lb-nav[data-open] .lb-overlay__links a { opacity: 1; translate: 0 0; transition-delay: calc(0.2s + var(--lb-i) * 70ms); }\r
.local-business-template .lb-overlay__links a:hover { color: var(--lb-accent-ink); }\r
.local-business-template .lb-overlay__num { font: 500 12px/1 var(--lb-mono); color: var(--lb-muted); }\r
.local-business-template .lb-overlay__foot { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; flex-wrap: wrap; font-size: 14px; line-height: 1.8; color: var(--lb-muted); }\r
\r
/* Hero */\r
.local-business-template .lb-hero { padding: clamp(28px, 4.4cqi, 80px) var(--lb-pad) 0; }\r
.local-business-template .lb-hero__title { display: flex; flex-direction: column; font: 300 clamp(52px, 12.4cqi, 250px)/0.9 var(--lb-serif); letter-spacing: -0.045em; font-variation-settings: 'opsz' 144, 'SOFT' 100; }\r
.local-business-template .lb-hero__line { display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em; }\r
.local-business-template .lb-hero__line > span { display: inline-block; translate: 0 110%; animation: lb-rise 1.3s var(--lb-ease) forwards; animation-delay: calc(0.1s + var(--lb-i) * 0.12s); }\r
.local-business-template .lb-hero__line--right { text-align: right; }\r
.local-business-template .lb-inline-photo { display: inline-block; vertical-align: middle; width: 1.5em; height: 0.76em; overflow: hidden; border-radius: 999px; translate: 0 -0.05em; background: var(--lb-panel); }\r
.local-business-template .lb-inline-photo--wide { width: 2.2em; }\r
.local-business-template .lb-hero__line .lb-inline-photo { clip-path: inset(0 50% 0 50% round 999px); animation: lb-open 1.2s var(--lb-ease) forwards; animation-delay: calc(0.6s + var(--lb-i) * 0.12s); }\r
.local-business-template .lb-hero__intro { display: flex; justify-content: space-between; align-items: flex-end; gap: 32px; margin: clamp(28px, 4cqi, 64px) 0 calc(clamp(112px, 11cqi, 176px) / 2 + clamp(24px, 3cqi, 48px)); }\r
.local-business-template .lb-hero__intro p { max-width: 36ch; font-size: clamp(17px, 1.45cqi, 22px); line-height: 1.45; color: var(--lb-muted); }\r
.local-business-template .lb-hero__actions { display: flex; gap: 12px; flex-wrap: wrap; }\r
.local-business-template .lb-hero__media { position: relative; margin-inline: calc(var(--lb-pad) * -1); }\r
.local-business-template .lb-hero__frame { position: relative; height: clamp(420px, 58cqi, 980px); overflow: hidden; background: var(--lb-panel); }\r
.local-business-template .lb-hero__frame img { scale: 1.16; translate: 0 calc((var(--lb-p, 0.5) - 0.5) * 12%); }\r
.local-business-template .lb-hero__frame::after { content: ''; position: absolute; inset: 45% 0 0; background: var(--cg-decoration, linear-gradient(to bottom, transparent, rgb(10 8 6 / 0.72))); pointer-events: none; }\r
.local-business-template .lb-hero__strip { position: absolute; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: var(--lb-gap); padding: 0 var(--lb-pad); color: var(--lb-photo-ink); }\r
.local-business-template .lb-hero__strip span { display: flex; align-items: baseline; gap: 14px; padding: 20px 0 22px; border-top: 1px solid rgb(246 239 227 / 0.25); font-size: 15px; }\r
.local-business-template .lb-hero__strip b { font: 500 11px/1 var(--lb-mono); letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.7; }\r
.local-business-template .lb-badge { position: absolute; z-index: 2; top: 0; right: var(--lb-pad); display: grid; place-items: center; width: clamp(112px, 11cqi, 176px); aspect-ratio: 1; border-radius: 50%; background: var(--lb-accent); color: var(--lb-on-accent); translate: 0 -50%; transition: scale 0.5s var(--lb-ease); }\r
.local-business-template .lb-badge:hover { scale: 1.06; }\r
.local-business-template .lb-badge__ring { position: absolute; inset: 0; width: 100%; height: 100%; animation: lb-spin 20s linear infinite; }\r
.local-business-template .lb-badge__ring text { fill: currentColor; font: 600 13px var(--lb-sans); letter-spacing: 0.14em; text-transform: uppercase; }\r
.local-business-template .lb-badge__core { display: grid; place-items: center; width: 42%; aspect-ratio: 1; border: 1px solid currentColor; border-radius: 50%; font-size: 22px; }\r
.local-business-template .lb-badge__core .lb-arrow { rotate: -45deg; }\r
.local-business-template .lb-badge:hover .lb-arrow { rotate: 0deg; }\r
\r
/* Marquee */\r
.local-business-template .lb-marquee { display: grid; gap: clamp(4px, 0.8cqi, 14px); padding: clamp(56px, 7cqi, 120px) 0; overflow: hidden; border-bottom: 1px solid var(--lb-line); }\r
.local-business-template .lb-marquee__row { display: flex; width: max-content; font: 300 clamp(40px, 6.2cqi, 112px)/1.08 var(--lb-serif); letter-spacing: -0.03em; font-variation-settings: 'opsz' 144, 'SOFT' 100; }\r
.local-business-template .lb-marquee__row[data-reverse] { font-style: italic; color: var(--lb-muted); font-variation-settings: 'opsz' 144, 'SOFT' 100, 'WONK' 1; }\r
.local-business-template .lb-marquee__track { display: flex; flex-shrink: 0; animation: lb-marquee 52s linear infinite; }\r
.local-business-template .lb-marquee__row[data-reverse] .lb-marquee__track { animation-direction: reverse; animation-duration: 60s; }\r
.local-business-template .lb-marquee:hover .lb-marquee__track { animation-play-state: paused; }\r
.local-business-template .lb-marquee__track li { display: flex; align-items: center; gap: 0.32em; padding-right: 0.42em; white-space: nowrap; }\r
.local-business-template .lb-marquee__dot { display: inline-block; flex-shrink: 0; width: 0.86em; height: 0.86em; overflow: hidden; border-radius: 50%; background: var(--lb-panel); }\r
\r
/* Story */\r
.local-business-template .lb-story { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); padding: var(--lb-space) var(--lb-pad); }\r
.local-business-template .lb-story > .lb-label { grid-column: 1 / 3; padding-top: 1em; }\r
.local-business-template .lb-story__text { grid-column: 3 / -1; font: 300 clamp(30px, 4.3cqi, 78px)/1.12 var(--lb-serif); letter-spacing: -0.025em; font-variation-settings: 'opsz' 96, 'SOFT' 100; text-wrap: pretty; }\r
.local-business-template .lb-inline-photo--story { width: 1.7em; height: 0.84em; translate: 0 -0.07em; }\r
.local-business-template .lb-inline-photo--story img { transition: scale 0.9s var(--lb-ease); }\r
.local-business-template .lb-inline-photo--story:hover img { scale: 1.12; }\r
.local-business-template .lb-facts { grid-column: 3 / -1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: clamp(56px, 7cqi, 120px); border-top: 1px solid var(--lb-line); }\r
.local-business-template .lb-fact { display: flex; flex-direction: column-reverse; justify-content: flex-end; gap: 12px; padding: 24px 20px 0 0; }\r
.local-business-template .lb-fact + .lb-fact { padding-left: 20px; border-left: 1px solid var(--lb-line); }\r
.local-business-template .lb-fact dd { font: 300 clamp(44px, 5.4cqi, 96px)/1 var(--lb-serif); letter-spacing: -0.04em; font-variant-numeric: tabular-nums; font-variation-settings: 'opsz' 144, 'SOFT' 100; }\r
.local-business-template .lb-fact dt { max-width: 18ch; font-size: 14px; color: var(--lb-muted); }\r
.local-business-template .lb-story__photos { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); align-items: start; margin-top: var(--lb-space); }\r
.local-business-template .lb-story__photo { position: relative; overflow: hidden; background: var(--lb-panel); }\r
.local-business-template .lb-story__photo img { scale: 1.14; translate: 0 calc((var(--lb-p, 0.5) - 0.5) * -12%); }\r
.local-business-template .lb-story__photo--big { grid-column: 1 / 8; grid-row: span 2; aspect-ratio: 5 / 4; }\r
.local-business-template .lb-story__photo--small { grid-column: 9 / 12; aspect-ratio: 3 / 4; margin-top: clamp(64px, 12cqi, 240px); border-radius: 999px 999px 0 0; }\r
.local-business-template .lb-story__photo--small img { translate: 0 calc((var(--lb-p, 0.5) - 0.5) * 16%); }\r
.local-business-template .lb-story__photo figcaption { position: absolute; left: 14px; bottom: 14px; padding: 8px 12px; border-radius: 999px; background: color-mix(in srgb, var(--lb-bg) 82%, transparent); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); font: 500 11px/1 var(--lb-mono); letter-spacing: 0.06em; text-transform: uppercase; }\r
.local-business-template .lb-story__note { grid-column: 9 / 13; max-width: 34ch; margin-top: 28px; font-size: 17px; color: var(--lb-muted); }\r
\r
/* Menu */\r
.local-business-template .lb-menu { padding: var(--lb-space) var(--lb-pad); border-top: 1px solid var(--lb-line); }\r
.local-business-template .lb-menu__tabs { display: flex; flex-wrap: wrap; gap: 8px; padding-bottom: 20px; border-bottom: 1px solid var(--lb-line); }\r
.local-business-template .lb-menu__tab { height: 44px; padding: 0 20px; border: 1px solid var(--lb-line); border-radius: 999px; background: none; font-size: 15px; color: var(--lb-muted); cursor: pointer; transition: background-color 0.3s, color 0.3s, border-color 0.3s; }\r
.local-business-template .lb-menu__tab:hover { color: var(--lb-fg); border-color: var(--lb-fg); }\r
.local-business-template .lb-menu__tab[aria-selected='true'] { background: var(--lb-fg); border-color: var(--lb-fg); color: var(--lb-bg); }\r
.local-business-template .lb-menu__tab sup { margin-left: 6px; font: 500 10px/1 var(--lb-mono); opacity: 0.6; }\r
.local-business-template .lb-menu__body { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); align-items: start; }\r
.local-business-template .lb-menu__list { grid-column: 1 / 8; }\r
.local-business-template .lb-dish { position: relative; display: grid; grid-template-columns: 52px minmax(0, max-content) minmax(28px, 1fr) auto; align-items: start; column-gap: 18px; padding: 28px 0; border-bottom: 1px solid var(--lb-line); outline: none; cursor: default; animation: lb-fade 0.7s var(--lb-ease) both; animation-delay: calc(var(--lb-i) * 60ms); }\r
.local-business-template .lb-dish::after { content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 1px; background: var(--lb-fg); scale: 0 1; transform-origin: left; transition: scale 0.7s var(--lb-ease); }\r
.local-business-template .lb-dish[data-active]::after { scale: 1 1; }\r
.local-business-template .lb-dish:focus-visible { outline: 2px solid var(--lb-accent); outline-offset: 4px; }\r
.local-business-template .lb-dish__thumb { display: none; }\r
.local-business-template .lb-dish__num { padding-top: 0.9em; font: 500 12px/1 var(--lb-mono); color: var(--lb-muted); }\r
.local-business-template .lb-dish__name { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; font: 400 clamp(24px, 2.3cqi, 38px)/1.1 var(--lb-serif); letter-spacing: -0.02em; font-variation-settings: 'opsz' 72, 'SOFT' 100; transition: color 0.3s, translate 0.6s var(--lb-ease); }\r
.local-business-template .lb-dish[data-active] .lb-dish__name { color: var(--lb-accent-ink); translate: 8px 0; }\r
.local-business-template .lb-dish__tag { padding: 3px 5px; border: 1px solid var(--lb-line); border-radius: 4px; font: 500 10px/1 var(--lb-mono); letter-spacing: 0.06em; text-decoration: none; color: var(--lb-muted); translate: 0 -0.35em; }\r
.local-business-template .lb-dish__text { display: block; margin-top: 8px; font-size: 15px; color: var(--lb-muted); }\r
.local-business-template .lb-dish__dots { align-self: start; height: 1px; margin-top: calc(clamp(24px, 2.3cqi, 38px) * 0.78); border-bottom: 1px dotted color-mix(in srgb, var(--lb-fg) 40%, transparent); }\r
.local-business-template .lb-dish__price { padding-top: 0.35em; font: 400 18px/1 var(--lb-mono); font-variant-numeric: tabular-nums; }\r
.local-business-template .lb-menu__photo { position: sticky; top: 96px; grid-column: 9 / -1; aspect-ratio: 4 / 5; overflow: hidden; border-radius: 999px 999px 0 0; margin-top: 28px; background: var(--lb-panel); }\r
.local-business-template .lb-menu__shot { position: absolute; inset: 0; opacity: 0; scale: 1.08; transition: opacity 0.6s ease, scale 1.4s var(--lb-ease); }\r
.local-business-template .lb-menu__shot.lb-is-on { opacity: 1; scale: 1; }\r
.local-business-template .lb-menu__photo figcaption { position: absolute; left: 0; right: 0; bottom: 0; display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 48px 24px 22px; background: var(--cg-decoration, linear-gradient(to bottom, transparent, rgb(10 8 6 / 0.66))); color: var(--lb-photo-ink); font: 400 22px/1.1 var(--lb-serif); font-variation-settings: 'opsz' 72, 'SOFT' 100; }\r
.local-business-template .lb-menu__photo figcaption span:last-child { font: 400 16px/1 var(--lb-mono); }\r
.local-business-template .lb-menu__note { max-width: 60ch; margin-top: 28px; font-size: 14px; color: var(--lb-muted); }\r
\r
/* A night here (pinned, sideways) */\r
.local-business-template .lb-night { position: relative; background: var(--lb-panel); }\r
.local-business-template .lb-night__stage { position: sticky; top: 0; display: flex; flex-direction: column; justify-content: center; gap: clamp(24px, 3.4cqi, 56px); height: var(--lb-vh); padding: 88px 0 clamp(28px, 3.4cqi, 56px); overflow: hidden; }\r
.local-business-template .lb-night:not([data-pinned='true']) .lb-night__stage { position: static; height: auto; padding: var(--lb-space) 0; }\r
.local-business-template .lb-night__head { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); align-items: end; padding: 0 var(--lb-pad); }\r
.local-business-template .lb-night__head > .lb-label { grid-column: 1 / 3; align-self: start; padding-top: 1em; }\r
.local-business-template .lb-night__head > .lb-h2 { grid-column: 3 / 10; font-size: clamp(38px, 5.2cqi, 96px); }\r
.local-business-template .lb-night__progress { grid-column: 10 / -1; height: 1px; margin-bottom: 0.9em; background: var(--lb-line); }\r
.local-business-template .lb-night__progress i { display: block; height: 100%; background: var(--lb-accent); scale: var(--lb-pin, 0) 1; transform-origin: left; }\r
.local-business-template .lb-night__track { display: flex; gap: clamp(16px, 2cqi, 32px); width: 100%; padding: 0 var(--lb-pad); will-change: transform; }\r
.local-business-template .lb-night:not([data-pinned='true']) .lb-night__track { overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: var(--lb-pad); padding-bottom: 8px; scrollbar-width: none; }\r
.local-business-template .lb-hour { display: flex; flex: 0 0 max(240px, min(30cqi, calc((var(--lb-vh) - 360px) * 1.4), 560px)); flex-direction: column; gap: 12px; scroll-snap-align: start; }\r
.local-business-template .lb-night:not([data-pinned='true']) .lb-hour { flex-basis: min(78cqi, 420px); }\r
.local-business-template .lb-hour:nth-child(even) { padding-top: clamp(0px, 3cqi, 48px); }\r
.local-business-template .lb-hour__photo { aspect-ratio: 7 / 5; overflow: hidden; background: var(--lb-bg); }\r
.local-business-template .lb-hour__photo img { transition: scale 1.2s var(--lb-ease); }\r
.local-business-template .lb-hour:hover .lb-hour__photo img { scale: 1.06; }\r
.local-business-template .lb-hour__meta { display: flex; justify-content: space-between; align-items: baseline; padding-top: 12px; border-top: 1px solid var(--lb-line); font: 500 12px/1 var(--lb-mono); color: var(--lb-muted); }\r
.local-business-template .lb-hour__time { font-size: 15px; color: var(--lb-accent-ink); }\r
.local-business-template .lb-hour__title { font: 400 clamp(24px, 2.3cqi, 38px)/1.05 var(--lb-serif); letter-spacing: -0.02em; font-variation-settings: 'opsz' 72, 'SOFT' 100; }\r
.local-business-template .lb-hour__text { max-width: 36ch; font-size: 15px; color: var(--lb-muted); }\r
\r
/* Chef and press */\r
.local-business-template .lb-chef { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); align-items: center; padding: var(--lb-space) var(--lb-pad); }\r
.local-business-template .lb-chef__photo { grid-column: 1 / 6; aspect-ratio: 4 / 5; overflow: hidden; border-radius: 999px 999px 0 0; background: var(--lb-panel); }\r
.local-business-template .lb-chef__photo img { scale: 1.1; translate: calc(var(--lb-tx, 0) * -18px) calc(var(--lb-ty, 0) * -18px); transition: translate 0.8s var(--lb-ease); }\r
.local-business-template .lb-chef__body { grid-column: 7 / -1; }\r
.local-business-template .lb-chef__quote { margin-top: 28px; }\r
.local-business-template .lb-chef__quote p { font: 300 clamp(32px, 3.8cqi, 66px)/1.12 var(--lb-serif); letter-spacing: -0.025em; font-variation-settings: 'opsz' 96, 'SOFT' 100; text-indent: -0.38em; text-wrap: pretty; }\r
.local-business-template .lb-chef__quote footer { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 14px; margin-top: 28px; font-size: 15px; color: var(--lb-muted); }\r
.local-business-template .lb-chef__name { font: italic 400 24px/1 var(--lb-serif); color: var(--lb-fg); font-variation-settings: 'opsz' 72, 'SOFT' 100, 'WONK' 1; }\r
.local-business-template .lb-press { margin-top: clamp(48px, 6cqi, 96px); border-top: 1px solid var(--lb-line); }\r
.local-business-template .lb-press li { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 18px 0; border-bottom: 1px solid var(--lb-line); }\r
.local-business-template .lb-press__name { font: 500 12px/1.3 var(--lb-mono); letter-spacing: 0.07em; text-transform: uppercase; }\r
.local-business-template .lb-press__note { font: italic 400 18px/1.3 var(--lb-serif); color: var(--lb-muted); text-align: right; }\r
\r
/* Reviews */\r
.local-business-template .lb-reviews { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); align-items: start; padding: 0 var(--lb-pad) var(--lb-space); }\r
.local-business-template .lb-reviews__score { grid-column: 1 / 4; padding-top: 28px; border-top: 1px solid var(--lb-line); }\r
.local-business-template .lb-reviews__big { display: block; font: 300 clamp(80px, 9cqi, 160px)/0.85 var(--lb-serif); letter-spacing: -0.05em; font-variation-settings: 'opsz' 144, 'SOFT' 100; }\r
.local-business-template .lb-stars { display: flex; gap: 4px; margin: 18px 0 12px; color: var(--lb-accent); }\r
.local-business-template .lb-stars svg { width: 18px; height: 18px; fill: currentColor; }\r
.local-business-template .lb-reviews__score p { max-width: 22ch; font-size: 14px; color: var(--lb-muted); }\r
.local-business-template .lb-reviews__quotes { grid-column: 5 / -1; padding-top: 28px; border-top: 1px solid var(--lb-line); }\r
.local-business-template .lb-reviews__stack { display: grid; }\r
.local-business-template .lb-review { grid-area: 1 / 1; opacity: 0; translate: 0 16px; pointer-events: none; transition: opacity 0.7s ease, translate 0.9s var(--lb-ease); }\r
.local-business-template .lb-review[data-on] { opacity: 1; translate: 0 0; pointer-events: auto; }\r
.local-business-template .lb-review p { font: 300 clamp(26px, 3cqi, 50px)/1.18 var(--lb-serif); letter-spacing: -0.02em; font-variation-settings: 'opsz' 96, 'SOFT' 100; text-indent: -0.36em; text-wrap: pretty; }\r
.local-business-template .lb-review figcaption { display: flex; gap: 12px; margin-top: 24px; font-size: 14px; color: var(--lb-muted); }\r
.local-business-template .lb-review__name { font-weight: 500; color: var(--lb-fg); }\r
.local-business-template .lb-reviews__dots { display: flex; gap: 6px; margin-top: 36px; }\r
.local-business-template .lb-reviews__dots button { display: grid; align-items: center; width: 44px; height: 24px; padding: 0; border: 0; background: none; cursor: pointer; }\r
.local-business-template .lb-reviews__dots i { position: relative; display: block; height: 2px; overflow: hidden; background: var(--lb-line); }\r
.local-business-template .lb-reviews__dots [aria-pressed='true'] i::after { content: ''; position: absolute; inset: 0; background: var(--lb-fg); transform-origin: left; animation: lb-fill 7s linear forwards; }\r
\r
/* Photo wall */\r
.local-business-template .lb-wall { padding: 0 var(--lb-pad) var(--lb-space); }\r
.local-business-template .lb-wall__head { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 24px; margin-bottom: clamp(32px, 4cqi, 64px); }\r
.local-business-template .lb-wall__head .lb-link { font-size: 15px; }\r
.local-business-template .lb-wall__grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-template-rows: clamp(240px, 27cqi, 480px) clamp(240px, 26cqi, 460px) clamp(220px, 24cqi, 420px); gap: clamp(10px, 1.2cqi, 20px); }\r
.local-business-template .lb-wall__item { position: relative; overflow: hidden; background: var(--lb-panel); }\r
.local-business-template .lb-wall__item img { transition: scale 1.2s var(--lb-ease); }\r
.local-business-template .lb-wall__item:hover img { scale: 1.05; }\r
.local-business-template .lb-wall__item figcaption { position: absolute; left: 14px; bottom: 14px; padding: 8px 12px; border-radius: 999px; background: color-mix(in srgb, var(--lb-bg) 84%, transparent); font: 500 11px/1 var(--lb-mono); letter-spacing: 0.06em; text-transform: uppercase; opacity: 0; translate: 0 8px; transition: opacity 0.4s, translate 0.5s var(--lb-ease); }\r
.local-business-template .lb-wall__item:hover figcaption { opacity: 1; translate: 0 0; }\r
.local-business-template .lb-wall__item[data-size='a'] { grid-column: 1 / 6; grid-row: 1 / 3; }\r
.local-business-template .lb-wall__item[data-size='b'] { grid-column: 6 / 9; grid-row: 1; }\r
.local-business-template .lb-wall__item[data-size='c'] { grid-column: 9 / 13; grid-row: 1; }\r
.local-business-template .lb-wall__item[data-size='e'] { grid-column: 6 / 13; grid-row: 2; }\r
.local-business-template .lb-wall__item[data-size='d'] { grid-column: 1 / 5; grid-row: 3; }\r
.local-business-template .lb-wall__item[data-size='f'] { grid-column: 5 / 13; grid-row: 3; }\r
\r
/* Private dining */\r
.local-business-template .lb-events { position: relative; display: flex; align-items: flex-end; min-height: clamp(560px, 56cqi, 920px); padding: var(--lb-space) var(--lb-pad) clamp(40px, 5cqi, 80px); overflow: hidden; color: var(--lb-photo-ink); }\r
.local-business-template .lb-events__bg { position: absolute; inset: 0; background: #1c1814; }\r
.local-business-template .lb-events__bg img { scale: 1.16; translate: 0 calc((var(--lb-p, 0.5) - 0.5) * 14%); }\r
.local-business-template .lb-events__bg::after { content: ''; position: absolute; inset: 0; background: var(--cg-decoration, linear-gradient(90deg, rgb(12 10 8 / 0.86) 0%, rgb(12 10 8 / 0.6) 45%, rgb(12 10 8 / 0.18) 100%)); }\r
.local-business-template .lb-events__body { position: relative; display: grid; justify-items: start; gap: 24px; max-width: 780px; }\r
.local-business-template .lb-events__body .lb-label { color: rgb(246 239 227 / 0.72); }\r
.local-business-template .lb-events__body .lb-label span, .local-business-template .lb-events__title em { color: var(--lb-accent); }\r
.local-business-template .lb-events__title { font: 300 clamp(48px, 6.6cqi, 124px)/0.95 var(--lb-serif); letter-spacing: -0.04em; font-variation-settings: 'opsz' 144, 'SOFT' 100; text-wrap: balance; }\r
.local-business-template .lb-events__body p { max-width: 46ch; font-size: 18px; color: rgb(246 239 227 / 0.8); }\r
\r
/* Visit and book */\r
.local-business-template .lb-visit { padding: var(--lb-space) var(--lb-pad); }\r
.local-business-template .lb-visit__grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); align-items: start; }\r
.local-business-template .lb-book { grid-column: 1 / 7; display: grid; gap: 28px; padding: clamp(24px, 2.6cqi, 44px); border-radius: 24px; background: var(--lb-panel); }\r
.local-business-template .lb-book__top { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 10px 16px; }\r
.local-business-template .lb-book__top h3 { font: 400 clamp(30px, 2.8cqi, 46px)/1 var(--lb-serif); letter-spacing: -0.025em; font-variation-settings: 'opsz' 96, 'SOFT' 100; }\r
.local-business-template .lb-book__top .lb-status { font: 500 11.5px/1.2 var(--lb-mono); letter-spacing: 0.04em; text-transform: uppercase; color: var(--lb-muted); }\r
.local-business-template .lb-book__field legend { margin-bottom: 12px; font: 500 11px/1 var(--lb-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--lb-muted); }\r
.local-business-template .lb-book__days { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 6px; }\r
.local-business-template .lb-book__day { display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 0; padding: 10px 0; border: 1px solid var(--lb-line); border-radius: 14px; background: transparent; font-size: 11px; color: var(--lb-muted); cursor: pointer; transition: background-color 0.3s, border-color 0.3s, color 0.3s; }\r
.local-business-template .lb-book__day b { font: 400 22px/1 var(--lb-serif); color: var(--lb-fg); font-variation-settings: 'opsz' 72, 'SOFT' 100; }\r
.local-business-template .lb-book__day:hover:not(:disabled) { border-color: var(--lb-fg); }\r
.local-business-template .lb-book__day[aria-pressed='true'] { background: var(--lb-accent); border-color: var(--lb-accent); color: var(--lb-on-accent); }\r
.local-business-template .lb-book__day[aria-pressed='true'] b { color: var(--lb-on-accent); }\r
.local-business-template .lb-book__day:disabled { opacity: 0.38; cursor: not-allowed; }\r
.local-business-template .lb-book__day--ghost { height: 74px; }\r
.local-business-template .lb-book__row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px 24px; }\r
.local-business-template .lb-book__hint { max-width: 32ch; font-size: 14px; color: var(--lb-muted); }\r
.local-business-template .lb-stepper { display: inline-flex; align-items: center; height: 48px; border: 1px solid var(--lb-line); border-radius: 999px; }\r
.local-business-template .lb-stepper button { width: 48px; height: 100%; border: 0; border-radius: 999px; background: none; font-size: 20px; line-height: 1; cursor: pointer; transition: background-color 0.3s; }\r
.local-business-template .lb-stepper button:hover:not(:disabled) { background: color-mix(in srgb, var(--lb-fg) 9%, transparent); }\r
.local-business-template .lb-stepper button:disabled { opacity: 0.3; cursor: not-allowed; }\r
.local-business-template .lb-stepper output { min-width: 92px; font-size: 15px; text-align: center; }\r
.local-business-template .lb-book__times { display: flex; flex-wrap: wrap; gap: 8px; }\r
.local-business-template .lb-chip { height: 40px; padding: 0 16px; border: 1px solid var(--lb-line); border-radius: 999px; background: none; font: 400 14px/1 var(--lb-mono); cursor: pointer; transition: background-color 0.3s, border-color 0.3s, color 0.3s; }\r
.local-business-template .lb-chip:hover { border-color: var(--lb-fg); }\r
.local-business-template .lb-chip[aria-pressed='true'] { background: var(--lb-fg); border-color: var(--lb-fg); color: var(--lb-bg); }\r
.local-business-template .lb-book__row--inputs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }\r
.local-business-template .lb-input { display: grid; gap: 8px; }\r
.local-business-template .lb-input span { font: 500 11px/1 var(--lb-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--lb-muted); }\r
.local-business-template .lb-input input, .local-business-template .lb-news input { width: 100%; height: 52px; padding: 0 16px; border: 1px solid var(--lb-line); border-radius: 14px; background: var(--lb-bg); font-size: 15px; outline: none; transition: border-color 0.3s; }\r
.local-business-template .lb-input input:focus, .local-business-template .lb-news input:focus { border-color: var(--lb-accent); }\r
.local-business-template .lb-input input::placeholder, .local-business-template .lb-news input::placeholder { color: var(--lb-faint); }\r
.local-business-template .lb-book__submit { justify-content: center; width: 100%; height: 58px; font-size: 16px; }\r
.local-business-template .lb-book__done { display: grid; justify-items: start; gap: 16px; padding: 16px 0; }\r
.local-business-template .lb-book__done h3 { font: 400 clamp(32px, 3cqi, 48px)/1 var(--lb-serif); letter-spacing: -0.025em; }\r
.local-business-template .lb-book__done p { max-width: 40ch; font-size: 17px; color: var(--lb-muted); }\r
.local-business-template .lb-book__check { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: var(--lb-accent); color: var(--lb-on-accent); }\r
.local-business-template .lb-book__check svg { width: 26px; height: 26px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 30; animation: lb-draw 0.7s 0.1s var(--lb-ease) both; }\r
.local-business-template .lb-info { grid-column: 8 / -1; display: grid; gap: 36px; }\r
.local-business-template .lb-map { position: relative; aspect-ratio: 600 / 420; overflow: hidden; border-radius: 24px; background: var(--lb-panel); }\r
.local-business-template .lb-map__svg { display: block; width: 100%; height: 100%; }\r
.local-business-template .lb-map__ground { fill: var(--lb-panel); }\r
.local-business-template .lb-map__block { fill: color-mix(in srgb, var(--lb-fg) 7%, var(--lb-panel)); }\r
.local-business-template .lb-map__park { fill: color-mix(in srgb, var(--lb-accent) 24%, var(--lb-panel)); }\r
.local-business-template .lb-map__river { fill: none; stroke: color-mix(in srgb, #7da2b6 30%, var(--lb-panel)); stroke-width: 28; stroke-linecap: round; }\r
.local-business-template .lb-map__road { fill: none; stroke: color-mix(in srgb, var(--lb-fg) 22%, var(--lb-panel)); stroke-width: 2; stroke-dasharray: 6 6; }\r
.local-business-template .lb-map__street { fill: var(--lb-muted); font: 500 12px var(--lb-mono); letter-spacing: 0.08em; text-transform: uppercase; }\r
.local-business-template .lb-map__pin { fill: var(--lb-accent); }\r
.local-business-template .lb-map__pin-dot { fill: var(--lb-on-accent); }\r
.local-business-template .lb-map__pulse { fill: var(--lb-accent); transform-box: fill-box; transform-origin: center; animation: lb-pulse 2.6s ease-out infinite; }\r
.local-business-template .lb-map__link { position: absolute; right: 16px; bottom: 16px; }\r
.local-business-template .lb-info__cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; }\r
.local-business-template .lb-info__title { margin-bottom: 14px; font: 500 11px/1 var(--lb-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--lb-muted); }\r
.local-business-template .lb-info__cols p { font-size: 16px; line-height: 1.65; }\r
.local-business-template .lb-info__cols p + p { margin-top: 14px; }\r
.local-business-template .lb-info__cols a:hover { color: var(--lb-accent-ink); }\r
.local-business-template .lb-hours li { display: flex; justify-content: space-between; gap: 16px; padding: 8px 0; border-bottom: 1px solid var(--lb-line); font-size: 15px; }\r
.local-business-template .lb-hours li span:last-child { color: var(--lb-muted); font-variant-numeric: tabular-nums; }\r
.local-business-template .lb-hours li[data-today], .local-business-template .lb-hours li[data-today] span:last-child { color: var(--lb-accent-ink); }\r
.local-business-template .lb-hours li[data-today] span:first-child::after { content: ' · today'; }\r
\r
/* Footer */\r
.local-business-template .lb-footer { padding: clamp(64px, 8cqi, 128px) var(--lb-pad) 28px; border-radius: clamp(20px, 3cqi, 40px) clamp(20px, 3cqi, 40px) 0 0; background: var(--lb-panel); }\r
.local-business-template .lb-footer__top { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--lb-gap); padding-bottom: clamp(48px, 6cqi, 104px); }\r
.local-business-template .lb-news { grid-column: 1 / 6; }\r
.local-business-template .lb-news h3 { margin-bottom: 24px; font: 300 clamp(32px, 3.4cqi, 58px)/1.05 var(--lb-serif); letter-spacing: -0.03em; font-variation-settings: 'opsz' 96, 'SOFT' 100; }\r
.local-business-template .lb-news__row { display: flex; gap: 8px; max-width: 480px; }\r
.local-business-template .lb-news input { flex: 1; min-width: 0; border-radius: 999px; padding: 0 20px; }\r
.local-business-template .lb-news p { color: var(--lb-muted); }\r
.local-business-template .lb-footer__cols { grid-column: 7 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }\r
.local-business-template .lb-footer__cols h4 { margin-bottom: 14px; font: 500 11px/1 var(--lb-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--lb-muted); }\r
.local-business-template .lb-footer__cols p, .local-business-template .lb-footer__cols li { font-size: 15px; line-height: 1.7; }\r
.local-business-template .lb-footer__cols li + li { margin-top: 4px; }\r
.local-business-template .lb-wordmark { display: block; width: 100%; height: auto; overflow: visible; }\r
.local-business-template .lb-wordmark text { fill: var(--lb-fg); font: 300 100px var(--lb-serif); letter-spacing: -0.05em; font-variation-settings: 'opsz' 144, 'SOFT' 100; }\r
.local-business-template .lb-wordmark__amp { fill: var(--lb-accent); font-style: italic; font-variation-settings: 'opsz' 144, 'SOFT' 100, 'WONK' 1; }\r
.local-business-template .lb-footer__bottom { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px 24px; margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--lb-line); font-size: 13px; color: var(--lb-muted); }\r
\r
/* Narrower containers */\r
@container lb (max-width: 1100px) {\r
  .local-business-template .lb-story > .lb-label, .local-business-template .lb-head > .lb-label, .local-business-template .lb-night__head > .lb-label { grid-column: 1 / -1; padding: 0 0 20px; }\r
  .local-business-template .lb-story__text, .local-business-template .lb-facts, .local-business-template .lb-head > .lb-h2 { grid-column: 1 / -1; }\r
  .local-business-template .lb-night__head > .lb-h2 { grid-column: 1 / 10; }\r
  .local-business-template .lb-menu__list { grid-column: 1 / 8; }\r
}\r
@container lb (max-width: 980px) {\r
  .local-business-template .lb-nav { grid-template-columns: 1fr auto; }\r
  .local-business-template .lb-nav__links, .local-business-template .lb-nav__visit { display: none; }\r
  .local-business-template .lb-nav__toggle { display: inline-flex; }\r
  .local-business-template .lb-nav__end { gap: 10px; }\r
  .local-business-template .lb-chef__photo { grid-column: 1 / 7; }\r
  .local-business-template .lb-chef__body { grid-column: 7 / -1; }\r
  .local-business-template .lb-book, .local-business-template .lb-info { grid-column: 1 / -1; }\r
  .local-business-template .lb-info { margin-top: 40px; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }\r
  .local-business-template .lb-info__cols { grid-template-columns: 1fr; }\r
  .local-business-template .lb-news, .local-business-template .lb-footer__cols { grid-column: 1 / -1; }\r
  .local-business-template .lb-footer__cols { margin-top: 56px; }\r
}\r
@container lb (max-width: 860px) {\r
  .local-business-template .lb-topbar { grid-template-columns: 1fr auto; }\r
  .local-business-template .lb-topbar__mid { display: none; }\r
  .local-business-template .lb-hero__intro { flex-direction: column; align-items: flex-start; }\r
  .local-business-template .lb-hero__frame { height: clamp(380px, 92cqi, 640px); }\r
  .local-business-template .lb-hero__strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r
  .local-business-template .lb-hero__strip span:last-child { display: none; }\r
  .local-business-template .lb-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r
  .local-business-template .lb-fact:nth-child(3) { padding-left: 0; border-left: 0; }\r
  .local-business-template .lb-fact:nth-child(n + 3) { margin-top: 28px; border-top: 1px solid var(--lb-line); }\r
  .local-business-template .lb-story__photo--big { grid-column: 1 / 11; grid-row: auto; aspect-ratio: 4 / 5; }\r
  .local-business-template .lb-story__photo--small { grid-column: 7 / -1; margin-top: -24cqi; z-index: 1; border: 6px solid var(--lb-bg); border-bottom: 0; }\r
  .local-business-template .lb-story__note { grid-column: 1 / 7; grid-row: 2; align-self: end; margin: 0; max-width: none; padding-right: 8px; }\r
  .local-business-template .lb-menu__list { grid-column: 1 / -1; }\r
  .local-business-template .lb-menu__photo { display: none; }\r
  .local-business-template .lb-dish { grid-template-columns: 72px minmax(0, 1fr) auto; column-gap: 16px; align-items: center; padding: 18px 0; }\r
  .local-business-template .lb-dish__num, .local-business-template .lb-dish__dots { display: none; }\r
  .local-business-template .lb-dish__thumb { display: block; width: 72px; height: 88px; overflow: hidden; border-radius: 999px 999px 8px 8px; background: var(--lb-panel); }\r
  .local-business-template .lb-dish__price { align-self: start; }\r
  .local-business-template .lb-dish[data-active] .lb-dish__name { translate: 0 0; }\r
  .local-business-template .lb-night__head > .lb-h2 { grid-column: 1 / -1; }\r
  .local-business-template .lb-night__progress { display: none; }\r
  .local-business-template .lb-chef__photo { grid-column: 1 / -1; width: min(100%, 520px); }\r
  .local-business-template .lb-chef__body { grid-column: 1 / -1; margin-top: 48px; }\r
  .local-business-template .lb-reviews__score, .local-business-template .lb-reviews__quotes { grid-column: 1 / -1; }\r
  .local-business-template .lb-reviews__quotes { margin-top: 40px; }\r
  .local-business-template .lb-wall__grid { grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: none; }\r
  .local-business-template .lb-wall__item[data-size] { grid-column: span 3; grid-row: auto; height: auto; aspect-ratio: 4 / 5; }\r
  .local-business-template .lb-wall__item[data-size='a'], .local-business-template .lb-wall__item[data-size='f'] { grid-column: 1 / -1; aspect-ratio: 16 / 11; }\r
  .local-business-template .lb-wall__item figcaption { opacity: 1; translate: 0 0; }\r
  .local-business-template .lb-events__bg::after { background: var(--cg-decoration, linear-gradient(to top, rgb(12 10 8 / 0.9) 10%, rgb(12 10 8 / 0.45) 70%, rgb(12 10 8 / 0.2))); }\r
  .local-business-template .lb-book__days { display: flex; overflow-x: auto; scrollbar-width: none; margin-inline: calc(clamp(24px, 2.6cqi, 44px) * -1); padding-inline: clamp(24px, 2.6cqi, 44px); }\r
  .local-business-template .lb-book__day { flex: 0 0 64px; }\r
}\r
@container lb (max-width: 600px) {\r
  .local-business-template .lb-topbar { grid-template-columns: 1fr; justify-items: center; }\r
  .local-business-template .lb-topbar__end { display: none; }\r
  .local-business-template .lb-nav { height: 64px; gap: 12px; }\r
  .local-business-template .lb-nav__brand { font-size: 24px; }\r
  .local-business-template .lb-nav__cta { display: none; }\r
  .local-business-template .lb-hero__line--right { text-align: left; }\r
  .local-business-template .lb-hero__strip { grid-template-columns: 1fr; }\r
  .local-business-template .lb-hero__strip span:nth-child(2) { display: none; }\r
  .local-business-template .lb-badge { width: 104px; }\r
  .local-business-template .lb-badge__ring text { font-size: 15px; }\r
  .local-business-template .lb-story__photo--big { grid-column: 1 / -1; }\r
  .local-business-template .lb-story__photo--small { grid-column: 5 / -1; }\r
  .local-business-template .lb-story__photo--big figcaption { top: 14px; bottom: auto; }\r
  .local-business-template .lb-story__note { grid-column: 1 / -1; grid-row: auto; margin-top: 28px; padding-right: 0; }\r
  .local-business-template .lb-fact { padding-right: 12px; }\r
  .local-business-template .lb-fact + .lb-fact { padding-left: 12px; }\r
  .local-business-template .lb-fact:nth-child(3) { padding-left: 0; }\r
  .local-business-template .lb-dish { grid-template-columns: 60px minmax(0, 1fr) auto; }\r
  .local-business-template .lb-dish__thumb { width: 60px; height: 74px; }\r
  .local-business-template .lb-press li { flex-direction: column; gap: 6px; }\r
  .local-business-template .lb-press__note { text-align: left; }\r
  .local-business-template .lb-wall__item[data-size] { grid-column: 1 / -1; aspect-ratio: 4 / 3; }\r
  .local-business-template .lb-book__row--inputs { grid-template-columns: 1fr; }\r
  .local-business-template .lb-info { grid-template-columns: 1fr; }\r
  .local-business-template .lb-footer__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); }\r
  .local-business-template .lb-footer__bottom { flex-direction: column; }\r
}\r
\r
@keyframes lb-rise { to { translate: 0 0; } }\r
@keyframes lb-open { to { clip-path: inset(0 0 0 0 round 999px); } }\r
@keyframes lb-spin { to { rotate: 360deg; } }\r
@keyframes lb-marquee { to { translate: -100% 0; } }\r
@keyframes lb-fade { from { opacity: 0; translate: 0 14px; } }\r
@keyframes lb-fill { from { scale: 0 1; } to { scale: 1 1; } }\r
@keyframes lb-pulse { from { scale: 0.4; opacity: 0.45; } to { scale: 1.5; opacity: 0; } }\r
@keyframes lb-draw { from { stroke-dashoffset: 30; } to { stroke-dashoffset: 0; } }\r
@keyframes lb-ping { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--lb-accent) 60%, transparent); } 100% { box-shadow: 0 0 0 9px transparent; } }\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .local-business-template .lb-hero__line > span, .local-business-template .lb-hero__line .lb-inline-photo { animation: none; translate: 0 0; clip-path: none; }\r
  .local-business-template .lb-marquee__track, .local-business-template .lb-badge__ring, .local-business-template .lb-map__pulse, .local-business-template .lb-status[data-open='true'] i, .local-business-template .lb-reviews__dots [aria-pressed='true'] i::after, .local-business-template .lb-dish { animation: none; }\r
  .local-business-template [data-reveal] { opacity: 1; translate: 0 0; transition: none; }\r
  .local-business-template .lb-overlay, .local-business-template .lb-overlay__links a, .local-business-template .lb-review, .local-business-template .lb-menu__shot { transition: none; }\r
}\r
@media (hover: none) {\r
  .local-business-template .lb-wall__item figcaption { opacity: 1; translate: 0 0; }\r
}\r
`;export{e as default};