var e=`/* ConstructionTemplate: a general contractor's site, drawn like a set of building plans. */\r
\r
.construction-template {\r
  --ct-bg: var(--cg-bg, #e8e5df);\r
  --ct-fg: var(--cg-fg, #121212);\r
  --ct-panel: var(--cg-card, #dedad2);\r
  --ct-paper: #f3f1ec;\r
  --ct-muted: var(--cg-muted, color-mix(in srgb, var(--ct-fg) 62%, var(--ct-bg)));\r
  --ct-faint: color-mix(in srgb, var(--ct-fg) 34%, var(--ct-bg));\r
  --ct-line: var(--cg-border, color-mix(in srgb, var(--ct-fg) 14%, transparent));\r
  --ct-line-strong: color-mix(in srgb, var(--ct-fg) 32%, transparent);\r
  --ct-accent-ink: color-mix(in srgb, var(--ct-accent) 82%, #000);\r
  --ct-photo-ink: #f4f2ee;\r
  --ct-blueprint: #0f2f5c;\r
  /* Shared typography: --cg-font-display sets headings and large figures, --cg-font-body everything else. */\r
  --ct-sans: var(--cg-font-body, 'Archivo', 'Helvetica Neue', Arial, ui-sans-serif, system-ui, sans-serif);\r
  --ct-display: var(\r
    --cg-font-display,\r
    var(--cg-font-body, 'Archivo', 'Helvetica Neue', Arial, ui-sans-serif, system-ui, sans-serif)\r
  );\r
  --ct-mono: var(--cg-font-body, 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace);\r
  --ct-gutter: clamp(16px, 2.6cqi, 48px);\r
  --ct-max: 1840px;\r
  --ct-pad: max(var(--ct-gutter), calc((100cqi - var(--ct-max)) / 2));\r
  --ct-gap: clamp(12px, 1.6cqi, 28px);\r
  --ct-space: clamp(84px, 9cqi, 168px);\r
  --ct-ease: cubic-bezier(0.16, 1, 0.3, 1);\r
  --ct-vh: 100svh;\r
  position: relative;\r
  container: ct / inline-size;\r
  overflow-x: clip;\r
  background: var(--ct-bg);\r
  color: var(--ct-fg);\r
  font-family: var(--ct-sans);\r
  font-size: 16px;\r
  line-height: 1.5;\r
  -webkit-font-smoothing: antialiased;\r
  -moz-osx-font-smoothing: grayscale;\r
  text-rendering: optimizeLegibility;\r
  color-scheme: light;\r
}\r
\r
.construction-template[data-theme='dark'] {\r
  --ct-bg: var(--cg-bg, #0e0f10);\r
  --ct-fg: var(--cg-fg, #e9e6e0);\r
  --ct-panel: var(--cg-card, #16181a);\r
  --ct-paper: #121416;\r
  --ct-line: var(--cg-border, color-mix(in srgb, var(--ct-fg) 12%, transparent));\r
  --ct-line-strong: color-mix(in srgb, var(--ct-fg) 28%, transparent);\r
  --ct-accent-ink: var(--ct-accent);\r
  color-scheme: dark;\r
}\r
\r
.construction-template :where(h1, h2, h3, h4, p, figure, dl, dd, ul, ol, blockquote, fieldset) {\r
  margin: 0;\r
  padding: 0;\r
}\r
.construction-template :where(ul, ol) {\r
  list-style: none;\r
}\r
.construction-template :where(p) {\r
  text-wrap: pretty;\r
}\r
.construction-template :where(fieldset) {\r
  border: 0;\r
  min-width: 0;\r
}\r
.construction-template :where(legend) {\r
  padding: 0;\r
}\r
.construction-template :where(img) {\r
  display: block;\r
  max-width: 100%;\r
}\r
.construction-template :where(a) {\r
  color: inherit;\r
  text-decoration: none;\r
}\r
.construction-template :where(button, input) {\r
  font: inherit;\r
  color: inherit;\r
}\r
.construction-template *,\r
.construction-template *::before,\r
.construction-template *::after {\r
  box-sizing: border-box;\r
}\r
.construction-template :focus-visible {\r
  outline: 2px solid var(--ct-accent);\r
  outline-offset: 3px;\r
}\r
.construction-template ::selection {\r
  background: var(--ct-accent);\r
  color: var(--ct-on-accent);\r
}\r
.construction-template section[id] {\r
  scroll-margin-top: 72px;\r
}\r
\r
.construction-template .ct-main {\r
  position: relative;\r
  z-index: 1;\r
  isolation: isolate;\r
}\r
.construction-template .ct-pic {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
\r
/* ---------- Shared pieces ---------- */\r
\r
.construction-template .ct-arrow {\r
  width: 1.15em;\r
  height: 1.15em;\r
  flex-shrink: 0;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.7;\r
  stroke-linecap: square;\r
  transition: translate 0.4s var(--ct-ease);\r
}\r
.construction-template .ct-arrow--up {\r
  rotate: -90deg;\r
}\r
\r
.construction-template .ct-btn {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 0.7em;\r
  height: 50px;\r
  padding: 0 22px;\r
  border: 1px solid transparent;\r
  border-radius: 0;\r
  background: none;\r
  font: 500 15px/1 var(--ct-sans);\r
  white-space: nowrap;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.3s,\r
    color 0.3s,\r
    border-color 0.3s;\r
}\r
.construction-template .ct-btn:hover .ct-arrow {\r
  translate: 4px 0;\r
}\r
.construction-template .ct-btn--accent {\r
  background: var(--ct-accent);\r
  color: var(--ct-on-accent);\r
}\r
.construction-template .ct-btn--accent:hover {\r
  background: var(--ct-fg);\r
  color: var(--ct-bg);\r
}\r
.construction-template .ct-btn--line {\r
  border-color: var(--ct-line-strong);\r
}\r
.construction-template .ct-btn--line:hover {\r
  border-color: var(--ct-fg);\r
  background: var(--ct-fg);\r
  color: var(--ct-bg);\r
}\r
\r
.construction-template .ct-label {\r
  display: flex;\r
  align-items: center;\r
  gap: 0.9em;\r
  font: 500 12px/1 var(--ct-mono);\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-label span {\r
  padding: 4px 6px;\r
  border: 1px solid currentColor;\r
  color: var(--ct-accent-ink);\r
}\r
\r
.construction-template .ct-h2 {\r
  font: 650 clamp(44px, 6.6cqi, 128px) / 0.88 var(--ct-display);\r
  font-stretch: 62.5%;\r
  letter-spacing: -0.01em;\r
  text-transform: uppercase;\r
  text-wrap: balance;\r
  padding-bottom: 0.06em;\r
}\r
.construction-template .ct-h2 em {\r
  font-style: normal;\r
  font-weight: 250;\r
  color: var(--ct-muted);\r
}\r
\r
.construction-template .ct-head {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
  align-items: start;\r
  margin-bottom: clamp(36px, 4.6cqi, 80px);\r
}\r
.construction-template .ct-head > .ct-label {\r
  grid-column: 1 / 3;\r
  padding-top: 0.6em;\r
}\r
.construction-template .ct-head > .ct-h2 {\r
  grid-column: 3 / -1;\r
}\r
\r
.construction-template .ct-tag {\r
  display: inline-block;\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  color: var(--ct-accent-ink);\r
}\r
\r
.construction-template .ct-meter {\r
  display: inline-block;\r
  width: 72px;\r
  height: 3px;\r
  background: var(--ct-line-strong);\r
}\r
.construction-template .ct-meter i {\r
  display: block;\r
  height: 100%;\r
  background: var(--ct-accent);\r
}\r
\r
/* Crosshair brackets in the corners of photos and sheets. */\r
.construction-template .ct-corners {\r
  position: absolute;\r
  inset: 12px;\r
  z-index: 2;\r
  pointer-events: none;\r
  color: var(--ct-photo-ink);\r
}\r
.construction-template .ct-corners i {\r
  position: absolute;\r
  width: 16px;\r
  height: 16px;\r
  border: 0 solid currentColor;\r
}\r
.construction-template .ct-corners i:nth-child(1) {\r
  top: 0;\r
  left: 0;\r
  border-width: 1.5px 0 0 1.5px;\r
}\r
.construction-template .ct-corners i:nth-child(2) {\r
  top: 0;\r
  right: 0;\r
  border-width: 1.5px 1.5px 0 0;\r
}\r
.construction-template .ct-corners i:nth-child(3) {\r
  bottom: 0;\r
  left: 0;\r
  border-width: 0 0 1.5px 1.5px;\r
}\r
.construction-template .ct-corners i:nth-child(4) {\r
  bottom: 0;\r
  right: 0;\r
  border-width: 0 1.5px 1.5px 0;\r
}\r
\r
.construction-template .ct-chip {\r
  position: absolute;\r
  left: 14px;\r
  bottom: 14px;\r
}\r
\r
.construction-template [data-reveal] {\r
  opacity: 0;\r
  translate: 0 28px;\r
  transition:\r
    opacity 0.9s var(--ct-ease),\r
    translate 1.1s var(--ct-ease);\r
  transition-delay: calc(var(--ct-i, 0) * 80ms);\r
}\r
.construction-template [data-reveal][data-shown] {\r
  opacity: 1;\r
  translate: 0 0;\r
}\r
\r
/* ---------- Licence bar ---------- */\r
\r
.construction-template .ct-topbar {\r
  display: grid;\r
  grid-template-columns: 1fr auto 1fr;\r
  align-items: center;\r
  gap: 16px;\r
  padding: 10px var(--ct-pad);\r
  border-bottom: 1px solid var(--ct-line);\r
  font: 500 11px/1.2 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-topbar__live {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 0.7em;\r
  color: var(--ct-fg);\r
}\r
.construction-template .ct-topbar__live i,\r
.construction-template .ct-foot__time i {\r
  width: 7px;\r
  height: 7px;\r
  flex-shrink: 0;\r
  background: var(--ct-accent);\r
  animation: ct-ping 2.4s ease-out infinite;\r
}\r
.construction-template .ct-topbar__end {\r
  text-align: right;\r
  transition: color 0.3s;\r
}\r
.construction-template .ct-topbar__end:hover {\r
  color: var(--ct-fg);\r
}\r
\r
/* ---------- Navbar ---------- */\r
\r
.construction-template .ct-nav {\r
  position: sticky;\r
  top: 0;\r
  z-index: 40;\r
  display: grid;\r
  grid-template-columns: 1fr auto 1fr;\r
  align-items: center;\r
  gap: 24px;\r
  height: 72px;\r
  padding: 0 var(--ct-pad);\r
  border-bottom: 1px solid var(--ct-line);\r
  transition:\r
    background-color 0.4s,\r
    height 0.4s var(--ct-ease);\r
}\r
.construction-template .ct-nav[data-scrolled] {\r
  height: 62px;\r
  background: color-mix(in srgb, var(--ct-bg) 86%, transparent);\r
  -webkit-backdrop-filter: blur(16px) saturate(1.2);\r
  backdrop-filter: blur(16px) saturate(1.2);\r
}\r
.construction-template .ct-nav[data-open] {\r
  background: transparent;\r
  -webkit-backdrop-filter: none;\r
  backdrop-filter: none;\r
  border-bottom-color: transparent;\r
}\r
.construction-template .ct-brand {\r
  position: relative;\r
  z-index: 2;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  justify-self: start;\r
  font: 700 18px/1 var(--ct-display);\r
  font-stretch: 112%;\r
  letter-spacing: 0.02em;\r
  text-transform: uppercase;\r
  white-space: nowrap;\r
}\r
.construction-template .ct-mark {\r
  width: 28px;\r
  height: 28px;\r
  flex-shrink: 0;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.6;\r
}\r
.construction-template .ct-mark circle {\r
  fill: var(--ct-accent);\r
  stroke: none;\r
}\r
.construction-template .ct-nav__links {\r
  display: flex;\r
  gap: clamp(18px, 2.4cqi, 40px);\r
}\r
.construction-template .ct-nav__link {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-size: 15px;\r
  font-weight: 500;\r
  transition: color 0.3s;\r
}\r
.construction-template .ct-nav__link i,\r
.construction-template .ct-menu__links i,\r
.construction-template .ct-axes i {\r
  display: inline-grid;\r
  place-items: center;\r
  width: 22px;\r
  height: 22px;\r
  border: 1px solid var(--ct-line-strong);\r
  border-radius: 50%;\r
  font: 500 10px/1 var(--ct-mono);\r
  font-style: normal;\r
  color: var(--ct-muted);\r
  transition:\r
    background-color 0.3s,\r
    color 0.3s,\r
    border-color 0.3s;\r
}\r
.construction-template .ct-nav__link:hover i {\r
  background: var(--ct-accent);\r
  border-color: var(--ct-accent);\r
  color: var(--ct-on-accent);\r
}\r
.construction-template .ct-nav__end {\r
  position: relative;\r
  z-index: 2;\r
  display: flex;\r
  justify-content: flex-end;\r
  align-items: center;\r
  gap: 22px;\r
}\r
.construction-template .ct-nav__el {\r
  display: inline-flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  font: 500 12px/1 var(--ct-mono);\r
  font-variant-numeric: tabular-nums;\r
  white-space: nowrap;\r
}\r
.construction-template .ct-nav__el b {\r
  font-weight: 500;\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-nav__el span {\r
  min-width: 6ch;\r
  text-align: right;\r
}\r
.construction-template .ct-nav__cta {\r
  height: 44px;\r
  padding: 0 18px;\r
  font-size: 14px;\r
}\r
.construction-template .ct-nav__toggle {\r
  display: none;\r
  align-items: center;\r
  gap: 12px;\r
  height: 44px;\r
  padding: 0 16px;\r
  border: 1px solid var(--ct-line-strong);\r
  border-radius: 0;\r
  background: var(--ct-bg);\r
  font: 500 14px/1 var(--ct-sans);\r
  cursor: pointer;\r
}\r
.construction-template .ct-nav__toggle-icon {\r
  position: relative;\r
  width: 18px;\r
  height: 8px;\r
}\r
.construction-template .ct-nav__toggle-icon::before,\r
.construction-template .ct-nav__toggle-icon::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  width: 100%;\r
  height: 1.5px;\r
  background: currentColor;\r
  transition:\r
    translate 0.5s var(--ct-ease),\r
    rotate 0.5s var(--ct-ease);\r
}\r
.construction-template .ct-nav__toggle-icon::before {\r
  top: 0;\r
}\r
.construction-template .ct-nav__toggle-icon::after {\r
  bottom: 0;\r
}\r
.construction-template .ct-nav[data-open] .ct-nav__toggle-icon::before {\r
  translate: 0 3.25px;\r
  rotate: 45deg;\r
}\r
.construction-template .ct-nav[data-open] .ct-nav__toggle-icon::after {\r
  translate: 0 -3.25px;\r
  rotate: -45deg;\r
}\r
\r
.construction-template .ct-menu {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  right: 0;\r
  z-index: 1;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.7fr);\r
  grid-template-rows: 1fr auto;\r
  gap: 24px 40px;\r
  height: calc(var(--ct-vh) - var(--ct-menu-top, 0px));\r
  padding: 104px var(--ct-pad) 28px;\r
  background: var(--ct-panel);\r
  clip-path: inset(0 0 100% 0);\r
  visibility: hidden;\r
  transition:\r
    clip-path 0.7s var(--ct-ease),\r
    visibility 0s 0.7s;\r
}\r
.construction-template .ct-nav[data-open] .ct-menu {\r
  clip-path: inset(0);\r
  visibility: visible;\r
  transition: clip-path 0.7s var(--ct-ease);\r
}\r
.construction-template .ct-menu__links {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: center;\r
}\r
.construction-template .ct-menu__links a {\r
  display: flex;\r
  align-items: center;\r
  gap: 18px;\r
  padding: 4px 0;\r
  border-bottom: 1px solid var(--ct-line);\r
  font: 650 clamp(44px, 9cqi, 112px) / 1 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
  opacity: 0;\r
  translate: 0 28px;\r
  transition:\r
    opacity 0.6s var(--ct-ease),\r
    translate 0.8s var(--ct-ease),\r
    color 0.3s;\r
}\r
.construction-template .ct-nav[data-open] .ct-menu__links a {\r
  opacity: 1;\r
  translate: 0 0;\r
  transition-delay: calc(0.2s + var(--ct-i) * 60ms);\r
}\r
.construction-template .ct-menu__links a:hover {\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-menu__photo {\r
  position: relative;\r
  overflow: hidden;\r
  background: var(--ct-bg);\r
}\r
.construction-template .ct-menu__foot {\r
  grid-column: 1 / -1;\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 12px 24px;\r
  font: 500 12px/1.4 var(--ct-mono);\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
\r
/* ---------- Hero ---------- */\r
\r
.construction-template .ct-hero {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
  padding: clamp(56px, 5cqi, 96px) var(--ct-pad) clamp(40px, 4cqi, 72px);\r
}\r
/* The structural grid behind the hero, with lettered grid lines. */\r
.construction-template .ct-axes {\r
  position: absolute;\r
  inset: 0 var(--ct-pad);\r
  z-index: 0;\r
  display: grid;\r
  grid-template-columns: repeat(6, minmax(0, 1fr));\r
  pointer-events: none;\r
}\r
.construction-template .ct-axes span {\r
  position: relative;\r
  border-left: 1px dashed var(--ct-line);\r
}\r
.construction-template .ct-axes span:last-child {\r
  border-right: 1px dashed var(--ct-line);\r
}\r
.construction-template .ct-axes i {\r
  position: absolute;\r
  top: 16px;\r
  left: -11px;\r
  width: 22px;\r
  height: 22px;\r
  background: var(--ct-bg);\r
}\r
.construction-template .ct-axes span:last-child::after {\r
  content: 'G';\r
  position: absolute;\r
  top: 16px;\r
  right: -11px;\r
  display: grid;\r
  place-items: center;\r
  width: 22px;\r
  height: 22px;\r
  border: 1px solid var(--ct-line-strong);\r
  border-radius: 50%;\r
  background: var(--ct-bg);\r
  font: 500 10px/1 var(--ct-mono);\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-hero__body {\r
  position: relative;\r
  z-index: 1;\r
  grid-column: 1 / 8;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: space-between;\r
  gap: clamp(28px, 3cqi, 56px);\r
  padding-top: clamp(8px, 1cqi, 24px);\r
}\r
.construction-template .ct-eyebrow {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px 14px;\r
  font: 500 11.5px/1.3 var(--ct-mono);\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-eyebrow span + span::before {\r
  content: '/';\r
  margin-right: 14px;\r
  color: var(--ct-faint);\r
}\r
.construction-template .ct-hero__title {\r
  display: flex;\r
  flex-direction: column;\r
  font: 680 clamp(56px, 10.4cqi, 240px) / 0.84 var(--ct-display);\r
  font-stretch: 62.5%;\r
  letter-spacing: -0.012em;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-hero__line {\r
  display: block;\r
  overflow: hidden;\r
  padding-bottom: 0.1em;\r
  margin-bottom: -0.1em;\r
}\r
.construction-template .ct-hero__line > span {\r
  display: inline-block;\r
  translate: 0 115%;\r
  animation: ct-rise 1.2s var(--ct-ease) forwards;\r
  animation-delay: calc(0.1s + var(--ct-i) * 0.12s);\r
}\r
.construction-template .ct-hero__title em {\r
  font-style: normal;\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-hero__foot {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) auto;\r
  align-items: end;\r
  gap: 24px 40px;\r
}\r
.construction-template .ct-hero__foot p {\r
  max-width: 40ch;\r
  font-size: clamp(16px, 1.3cqi, 20px);\r
  line-height: 1.5;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-hero__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 10px;\r
}\r
.construction-template .ct-hero__media {\r
  position: relative;\r
  z-index: 1;\r
  grid-column: 8 / -1;\r
  grid-row: 1;\r
  padding: 0 0 36px 36px;\r
}\r
.construction-template .ct-hero__frame {\r
  position: relative;\r
  height: clamp(460px, 46cqi, 880px);\r
  overflow: hidden;\r
  background: var(--ct-panel);\r
  clip-path: inset(100% 0 0 0);\r
  animation: ct-wipe 1.4s var(--ct-ease) 0.3s forwards;\r
}\r
.construction-template .ct-hero__frame .ct-pic {\r
  scale: 1.14;\r
  translate: 0 calc((var(--ct-p, 0.5) - 0.5) * 10%);\r
}\r
.construction-template .ct-hero__media figcaption {\r
  position: absolute;\r
  left: 50px;\r
  bottom: 50px;\r
  z-index: 3;\r
  display: flex;\r
  align-items: center;\r
  flex-wrap: wrap;\r
  gap: 10px 16px;\r
  padding: 12px 14px;\r
  background: color-mix(in srgb, var(--ct-bg) 88%, transparent);\r
  -webkit-backdrop-filter: blur(10px);\r
  backdrop-filter: blur(10px);\r
  font: 500 11px/1.2 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
}\r
\r
/* Dimension lines: a line with end ticks and a measurement. */\r
.construction-template .ct-dim {\r
  position: absolute;\r
  color: var(--ct-accent-ink);\r
  pointer-events: none;\r
}\r
.construction-template .ct-dim::before,\r
.construction-template .ct-dim::after {\r
  content: '';\r
  position: absolute;\r
  background: currentColor;\r
}\r
.construction-template .ct-dim b {\r
  position: absolute;\r
  padding: 3px 6px;\r
  background: var(--ct-bg);\r
  font: 500 10.5px/1 var(--ct-mono);\r
  letter-spacing: 0.04em;\r
  white-space: nowrap;\r
}\r
.construction-template .ct-dim--v {\r
  top: 0;\r
  bottom: 36px;\r
  left: 14px;\r
  width: 1px;\r
  background: currentColor;\r
}\r
.construction-template .ct-dim--v::before,\r
.construction-template .ct-dim--v::after {\r
  left: -6px;\r
  width: 13px;\r
  height: 1px;\r
}\r
.construction-template .ct-dim--v::before {\r
  top: 0;\r
}\r
.construction-template .ct-dim--v::after {\r
  bottom: 0;\r
}\r
.construction-template .ct-dim--v b {\r
  top: 50%;\r
  left: 0;\r
  translate: -50% -50%;\r
  rotate: -90deg;\r
}\r
.construction-template .ct-dim--h {\r
  left: 36px;\r
  right: 0;\r
  bottom: 14px;\r
  height: 1px;\r
  background: currentColor;\r
}\r
.construction-template .ct-dim--h::before,\r
.construction-template .ct-dim--h::after {\r
  top: -6px;\r
  width: 1px;\r
  height: 13px;\r
}\r
.construction-template .ct-dim--h::before {\r
  left: 0;\r
}\r
.construction-template .ct-dim--h::after {\r
  right: 0;\r
}\r
.construction-template .ct-dim--h b {\r
  left: 50%;\r
  top: 0;\r
  translate: -50% -50%;\r
}\r
\r
.construction-template .ct-hero__stats {\r
  position: relative;\r
  background: var(--ct-bg);\r
  z-index: 1;\r
  grid-column: 1 / -1;\r
  display: grid;\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  margin-top: clamp(40px, 5cqi, 88px);\r
  border-top: 1px solid var(--ct-line-strong);\r
}\r
.construction-template .ct-hero__stats::before {\r
  content: '';\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  right: 0;\r
  height: 7px;\r
  background: repeating-linear-gradient(to right, var(--ct-line-strong) 0 1px, transparent 1px 14px);\r
}\r
.construction-template .ct-hero__stats > div {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  justify-content: flex-end;\r
  gap: 10px;\r
  padding: 22px 20px 0 0;\r
}\r
.construction-template .ct-hero__stats > div + div {\r
  padding-left: 20px;\r
  border-left: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-hero__stats dd {\r
  font: 650 clamp(40px, 4.8cqi, 92px) / 0.9 var(--ct-display);\r
  font-stretch: 62.5%;\r
  font-variant-numeric: tabular-nums;\r
}\r
.construction-template .ct-hero__stats dt {\r
  font: 500 11px/1.3 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
\r
/* ---------- Credentials ---------- */\r
\r
.construction-template .ct-creds {\r
  display: grid;\r
  grid-template-columns: repeat(5, minmax(0, 1fr));\r
  margin: 0 var(--ct-pad);\r
  border-top: 1px solid var(--ct-line);\r
  border-bottom: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-creds li {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  padding: 22px 20px;\r
}\r
.construction-template .ct-creds li + li {\r
  border-left: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-creds b {\r
  font: 700 22px/1 var(--ct-display);\r
  font-stretch: 85%;\r
  letter-spacing: 0.01em;\r
}\r
.construction-template .ct-creds span {\r
  font-size: 13.5px;\r
  color: var(--ct-muted);\r
}\r
\r
/* ---------- Practice ---------- */\r
\r
.construction-template .ct-practice {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
  padding: var(--ct-space) var(--ct-pad);\r
}\r
.construction-template .ct-practice > .ct-label {\r
  grid-column: 1 / 3;\r
  padding-top: 0.9em;\r
}\r
.construction-template .ct-practice__text {\r
  grid-column: 3 / -1;\r
  font: 400 clamp(28px, 3.7cqi, 70px) / 1.12 var(--ct-sans);\r
  letter-spacing: -0.025em;\r
  text-wrap: pretty;\r
}\r
.construction-template .ct-practice__text em {\r
  font-style: normal;\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-practice__photo {\r
  position: relative;\r
  grid-column: 1 / 6;\r
  aspect-ratio: 4 / 5;\r
  margin-top: var(--ct-space);\r
  overflow: hidden;\r
  background: var(--ct-panel);\r
}\r
.construction-template .ct-practice__photo .ct-pic,\r
.construction-template .ct-safety__photo .ct-pic {\r
  scale: 1.16;\r
  translate: 0 calc((var(--ct-p, 0.5) - 0.5) * -12%);\r
}\r
.construction-template .ct-practice__photo figcaption,\r
.construction-template .ct-safety__photo figcaption {\r
  position: absolute;\r
  left: 28px;\r
  bottom: 28px;\r
  z-index: 3;\r
  padding: 8px 11px;\r
  background: color-mix(in srgb, var(--ct-bg) 88%, transparent);\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-practice__side {\r
  grid-column: 7 / -1;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: space-between;\r
  gap: 48px;\r
  margin-top: var(--ct-space);\r
}\r
.construction-template .ct-practice__note {\r
  max-width: 44ch;\r
  padding-top: 18px;\r
  border-top: 1px solid var(--ct-line-strong);\r
  font-size: clamp(16px, 1.3cqi, 20px);\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-facts {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  border-top: 1px solid var(--ct-line-strong);\r
}\r
.construction-template .ct-fact {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  justify-content: flex-end;\r
  gap: 12px;\r
  padding: 24px 20px 32px 0;\r
  border-bottom: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-fact:nth-child(even) {\r
  padding-left: 20px;\r
  border-left: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-fact dd {\r
  font: 650 clamp(56px, 6.8cqi, 140px) / 0.86 var(--ct-display);\r
  font-stretch: 62.5%;\r
  font-variant-numeric: tabular-nums;\r
}\r
.construction-template .ct-fact dt {\r
  max-width: 24ch;\r
  font-size: 14px;\r
  color: var(--ct-muted);\r
}\r
\r
/* ---------- Services ---------- */\r
\r
.construction-template .ct-services {\r
  padding: 0 var(--ct-pad) var(--ct-space);\r
}\r
.construction-template .ct-cols {\r
  display: flex;\r
  gap: clamp(6px, 0.6cqi, 12px);\r
  height: clamp(520px, 42cqi, 800px);\r
}\r
.construction-template .ct-col {\r
  position: relative;\r
  flex: 1 1 0;\r
  min-width: 0;\r
  overflow: hidden;\r
  background: #1a1a1a;\r
  color: var(--ct-photo-ink);\r
  cursor: pointer;\r
  outline-offset: -3px;\r
  transition: flex-grow 0.9s var(--ct-ease);\r
}\r
.construction-template .ct-col[data-active] {\r
  flex-grow: 3.6;\r
  cursor: default;\r
}\r
.construction-template .ct-col > .ct-pic {\r
  position: absolute;\r
  inset: 0;\r
  filter: grayscale(1) contrast(1.05) brightness(0.82);\r
  scale: 1.06;\r
  transition:\r
    filter 0.8s ease,\r
    scale 1.4s var(--ct-ease);\r
}\r
.construction-template .ct-col[data-active] > .ct-pic {\r
  filter: none;\r
  scale: 1;\r
}\r
.construction-template .ct-col__shade {\r
  position: absolute;\r
  inset: 0;\r
  background: linear-gradient(to top, rgb(8 8 8 / 0.82), rgb(8 8 8 / 0.15) 55%, rgb(8 8 8 / 0.25));\r
}\r
.construction-template .ct-col__num {\r
  position: absolute;\r
  top: 18px;\r
  left: 18px;\r
  font: 500 12px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
}\r
.construction-template .ct-col__spine {\r
  position: absolute;\r
  left: 50%;\r
  bottom: 26px;\r
  writing-mode: vertical-rl;\r
  rotate: 180deg;\r
  translate: -50% 0;\r
  font: 650 clamp(22px, 1.8cqi, 30px) / 1 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
  white-space: nowrap;\r
  transition: opacity 0.4s;\r
}\r
.construction-template .ct-col[data-active] .ct-col__spine {\r
  opacity: 0;\r
}\r
.construction-template .ct-col__body {\r
  position: absolute;\r
  left: 0;\r
  bottom: 0;\r
  width: min(600px, 100%);\r
  min-width: 360px;\r
  padding: clamp(22px, 2.2cqi, 36px);\r
  opacity: 0;\r
  translate: 0 20px;\r
  transition:\r
    opacity 0.3s,\r
    translate 0.3s;\r
}\r
.construction-template .ct-col[data-active] .ct-col__body {\r
  opacity: 1;\r
  translate: 0 0;\r
  transition:\r
    opacity 0.7s 0.35s,\r
    translate 0.9s var(--ct-ease) 0.35s;\r
}\r
.construction-template .ct-col__body h3 {\r
  font: 650 clamp(34px, 3.4cqi, 64px) / 0.9 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-col__body p {\r
  max-width: 42ch;\r
  margin-top: 14px;\r
  font-size: 16px;\r
  opacity: 0.86;\r
}\r
.construction-template .ct-col__body ul {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
  margin-top: 20px;\r
}\r
.construction-template .ct-col__body li {\r
  padding: 7px 10px;\r
  border: 1px solid rgb(244 242 238 / 0.36);\r
  font: 500 10.5px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
}\r
\r
/* ---------- Projects ---------- */\r
\r
.construction-template .ct-work {\r
  padding: 0 var(--ct-pad) var(--ct-space);\r
}\r
.construction-template .ct-feature {\r
  position: relative;\r
}\r
.construction-template .ct-feature__photo {\r
  position: relative;\r
  height: clamp(480px, 50cqi, 980px);\r
  overflow: hidden;\r
  background: var(--ct-panel);\r
}\r
.construction-template .ct-feature__photo .ct-pic {\r
  scale: 1.12;\r
  translate: 0 calc((var(--ct-p, 0.5) - 0.5) * 10%);\r
}\r
/* A drawing title block in the corner of the photo. */\r
.construction-template .ct-block {\r
  position: absolute;\r
  right: 0;\r
  bottom: 0;\r
  z-index: 3;\r
  width: min(600px, 46%);\r
  background: var(--ct-bg);\r
  border-top: 1px solid var(--ct-line-strong);\r
  border-left: 1px solid var(--ct-line-strong);\r
}\r
.construction-template .ct-block__title {\r
  padding: 22px 22px 24px;\r
}\r
.construction-template .ct-block__title h3 {\r
  margin-top: 12px;\r
  font: 650 clamp(32px, 3cqi, 56px) / 0.9 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-block__title p {\r
  max-width: 46ch;\r
  margin-top: 12px;\r
  font-size: 15px;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-block__rows,\r
.construction-template .ct-plan__rows {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
}\r
.construction-template .ct-block__rows > div {\r
  padding: 12px 16px 14px;\r
  border-top: 1px solid var(--ct-line-strong);\r
}\r
.construction-template .ct-block__rows > div:not(:nth-child(3n + 1)) {\r
  border-left: 1px solid var(--ct-line-strong);\r
}\r
.construction-template .ct-block__rows dt,\r
.construction-template .ct-plan__rows dt {\r
  font: 500 10.5px/1.2 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-block__rows dd,\r
.construction-template .ct-plan__rows dd {\r
  margin-top: 6px;\r
  font-size: 15px;\r
  font-weight: 500;\r
}\r
\r
.construction-template .ct-filter {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  margin: clamp(48px, 5cqi, 88px) 0 clamp(24px, 2.4cqi, 40px);\r
}\r
.construction-template .ct-filter button,\r
.construction-template .ct-seg button {\r
  height: 44px;\r
  padding: 0 18px;\r
  border: 1px solid var(--ct-line-strong);\r
  border-radius: 0;\r
  background: none;\r
  font-size: 14px;\r
  font-weight: 500;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.3s,\r
    color 0.3s,\r
    border-color 0.3s;\r
}\r
.construction-template .ct-filter button:hover,\r
.construction-template .ct-seg button:hover {\r
  border-color: var(--ct-fg);\r
}\r
.construction-template .ct-filter button[aria-pressed='true'],\r
.construction-template .ct-seg button[aria-pressed='true'] {\r
  border-color: var(--ct-fg);\r
  background: var(--ct-fg);\r
  color: var(--ct-bg);\r
}\r
.construction-template .ct-filter sup {\r
  margin-left: 6px;\r
  font: 500 10px/1 var(--ct-mono);\r
  opacity: 0.6;\r
}\r
.construction-template .ct-grid {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  gap: clamp(40px, 4cqi, 72px) var(--ct-gap);\r
}\r
.construction-template .ct-card {\r
  grid-column: span 4;\r
  animation: ct-in 0.8s var(--ct-ease) both;\r
  animation-delay: calc(var(--ct-i) * 70ms);\r
}\r
.construction-template .ct-card[data-size='l'] {\r
  grid-column: span 7;\r
}\r
.construction-template .ct-card[data-size='m'] {\r
  grid-column: span 5;\r
}\r
.construction-template .ct-card__photo {\r
  position: relative;\r
  display: block;\r
  height: clamp(320px, 32cqi, 640px);\r
  overflow: hidden;\r
  background: var(--ct-panel);\r
}\r
.construction-template .ct-card[data-size='s'] .ct-card__photo {\r
  height: clamp(260px, 24cqi, 460px);\r
}\r
.construction-template .ct-card__photo .ct-pic {\r
  transition: scale 1.2s var(--ct-ease);\r
}\r
.construction-template .ct-card__photo:hover .ct-pic {\r
  scale: 1.05;\r
}\r
.construction-template .ct-card__code {\r
  position: absolute;\r
  top: 14px;\r
  left: 14px;\r
  padding: 6px 8px;\r
  background: var(--ct-bg);\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.04em;\r
}\r
.construction-template .ct-card__view {\r
  position: absolute;\r
  right: 14px;\r
  bottom: 14px;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 11px 14px;\r
  background: var(--ct-accent);\r
  color: var(--ct-on-accent);\r
  font-size: 14px;\r
  font-weight: 500;\r
  opacity: 0;\r
  translate: 0 10px;\r
  transition:\r
    opacity 0.4s,\r
    translate 0.5s var(--ct-ease);\r
}\r
.construction-template .ct-card__photo:hover .ct-card__view,\r
.construction-template .ct-card__photo:focus-visible .ct-card__view {\r
  opacity: 1;\r
  translate: 0 0;\r
}\r
.construction-template .ct-card h3 {\r
  margin-top: 18px;\r
  font: 650 clamp(26px, 2.3cqi, 42px) / 0.95 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-card__meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px 0;\r
  margin-top: 10px;\r
  font: 500 11px/1.3 var(--ct-mono);\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-card__meta span + span::before {\r
  content: '·';\r
  margin: 0 10px;\r
  color: var(--ct-faint);\r
}\r
\r
/* ---------- Method: the tower that rises ---------- */\r
\r
.construction-template .ct-rise {\r
  position: relative;\r
  background-color: var(--ct-paper);\r
  background-image:\r
    var(--cg-decoration, linear-gradient(var(--ct-line) 1px, transparent 1px)),\r
    var(--cg-decoration, linear-gradient(90deg, var(--ct-line) 1px, transparent 1px));\r
  background-size: 32px 32px;\r
  border-top: 1px solid var(--ct-line);\r
  border-bottom: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-rise__stage {\r
  position: sticky;\r
  top: 0;\r
  display: flex;\r
  flex-direction: column;\r
  gap: clamp(16px, 2cqi, 32px);\r
  height: var(--ct-vh);\r
  padding: 88px var(--ct-pad) clamp(20px, 2.4cqi, 40px);\r
  overflow: hidden;\r
}\r
.construction-template .ct-rise:not([data-pinned='true']) .ct-rise__stage {\r
  position: static;\r
  height: auto;\r
  padding: var(--ct-space) var(--ct-pad);\r
}\r
.construction-template .ct-rise__head {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
  align-items: start;\r
}\r
.construction-template .ct-rise__head > .ct-label {\r
  grid-column: 1 / 3;\r
  padding-top: 0.6em;\r
}\r
.construction-template .ct-rise__head > .ct-h2 {\r
  grid-column: 3 / -1;\r
  font-size: clamp(38px, 4.6cqi, 92px);\r
}\r
.construction-template .ct-rise__body {\r
  flex: 1;\r
  min-height: 0;\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
}\r
.construction-template .ct-rise__drawing {\r
  grid-column: 1 / 7;\r
  display: flex;\r
  flex-direction: column;\r
  min-height: 0;\r
}\r
.construction-template .ct-tower {\r
  flex: 1;\r
  width: 100%;\r
  min-height: 0;\r
  overflow: visible;\r
}\r
.construction-template .ct-rise:not([data-pinned='true']) .ct-tower {\r
  flex: none;\r
  height: auto;\r
  max-height: 72svh;\r
  aspect-ratio: 420 / 600;\r
}\r
.construction-template .ct-tower line,\r
.construction-template .ct-tower rect {\r
  vector-effect: non-scaling-stroke;\r
}\r
.construction-template .ct-tower__survey line {\r
  stroke: var(--ct-line-strong);\r
  stroke-dasharray: 4 6;\r
}\r
.construction-template .ct-tower__survey circle {\r
  fill: var(--ct-paper);\r
  stroke: var(--ct-line-strong);\r
}\r
.construction-template .ct-tower__survey text {\r
  fill: var(--ct-muted);\r
  font: 500 11px var(--ct-mono);\r
  text-anchor: middle;\r
}\r
.construction-template .ct-tower__ground {\r
  stroke: var(--ct-fg);\r
  stroke-width: 1.5;\r
}\r
.construction-template .ct-tower__footing {\r
  fill: var(--ct-panel);\r
  stroke: var(--ct-fg);\r
}\r
.construction-template .ct-tower__hatch {\r
  stroke: var(--ct-fg);\r
  stroke-width: 0.8;\r
  opacity: 0.55;\r
}\r
.construction-template .ct-tower__column {\r
  stroke: var(--ct-fg);\r
  stroke-width: 2.4;\r
}\r
.construction-template .ct-tower__slab {\r
  fill: var(--ct-fg);\r
}\r
.construction-template .ct-tower__glass {\r
  fill: color-mix(in srgb, var(--ct-fg) 16%, transparent);\r
}\r
.construction-template .ct-tower__light {\r
  fill: #ffcf87;\r
}\r
.construction-template .ct-tower__crane line {\r
  stroke: var(--ct-accent);\r
  stroke-width: 1.4;\r
}\r
.construction-template .ct-tower__crane .ct-tower__jib {\r
  stroke-width: 3;\r
}\r
.construction-template .ct-tower__crane .ct-tower__cable {\r
  stroke: var(--ct-fg);\r
  stroke-width: 0.8;\r
}\r
.construction-template .ct-tower__load {\r
  fill: var(--ct-accent);\r
}\r
.construction-template .ct-tower__dim line {\r
  stroke: var(--ct-accent-ink);\r
}\r
.construction-template .ct-tower__dim text {\r
  fill: var(--ct-accent-ink);\r
  font: 500 12px var(--ct-mono);\r
  text-anchor: middle;\r
}\r
.construction-template .ct-tower__trees circle {\r
  fill: none;\r
  stroke: var(--ct-fg);\r
  stroke-width: 1.2;\r
}\r
.construction-template .ct-rise__meter {\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  padding-top: 12px;\r
  border-top: 1px solid var(--ct-line-strong);\r
  font: 500 12px/1 var(--ct-mono);\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-rise__meter b {\r
  font-weight: 500;\r
  color: var(--ct-fg);\r
  font-variant-numeric: tabular-nums;\r
}\r
.construction-template .ct-rise__meter .ct-meter {\r
  flex: 1;\r
}\r
.construction-template .ct-steps {\r
  grid-column: 8 / -1;\r
  align-self: start;\r
  margin-top: clamp(24px, 6vh, 96px);\r
  border-bottom: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-steps li {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: 72px minmax(0, 1fr);\r
  column-gap: 16px;\r
  padding: clamp(10px, 1.1cqi, 18px) 0;\r
  border-top: 1px solid var(--ct-line);\r
  color: var(--ct-faint);\r
  transition: color 0.4s;\r
}\r
.construction-template .ct-steps li[data-done],\r
.construction-template .ct-steps li[data-current] {\r
  color: var(--ct-fg);\r
}\r
.construction-template .ct-steps li::before {\r
  content: '';\r
  position: absolute;\r
  left: -14px;\r
  top: -1px;\r
  bottom: 0;\r
  width: 3px;\r
  background: var(--ct-accent);\r
  scale: 1 0;\r
  transform-origin: top;\r
  transition: scale 0.5s var(--ct-ease);\r
}\r
.construction-template .ct-steps li[data-current]::before {\r
  scale: 1 1;\r
}\r
.construction-template .ct-steps__week {\r
  padding-top: 0.5em;\r
  font: 500 12px/1 var(--ct-mono);\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-steps h3 {\r
  font: 650 clamp(22px, 2cqi, 36px) / 1 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-steps p {\r
  grid-column: 2;\r
  max-width: 46ch;\r
  max-height: 0;\r
  overflow: hidden;\r
  font-size: 15px;\r
  color: var(--ct-muted);\r
  opacity: 0;\r
  transition:\r
    max-height 0.6s var(--ct-ease),\r
    opacity 0.5s,\r
    margin 0.6s var(--ct-ease);\r
}\r
.construction-template .ct-steps li[data-current] p,\r
.construction-template .ct-rise:not([data-pinned='true']) .ct-steps p {\r
  max-height: 8em;\r
  margin-top: 8px;\r
  opacity: 1;\r
}\r
\r
/* ---------- Drawing to keys ---------- */\r
\r
.construction-template .ct-plan {\r
  padding: var(--ct-space) var(--ct-pad);\r
}\r
.construction-template .ct-plan__frame {\r
  position: relative;\r
  height: clamp(420px, 50cqi, 940px);\r
  overflow: hidden;\r
  background: var(--ct-panel);\r
  cursor: ew-resize;\r
  touch-action: pan-y;\r
  -webkit-user-select: none;\r
  user-select: none;\r
}\r
.construction-template .ct-plan__frame > .ct-pic,\r
.construction-template .ct-plan__drawing {\r
  position: absolute;\r
  inset: 0;\r
}\r
.construction-template .ct-plan__drawing {\r
  background: var(--ct-blueprint);\r
}\r
.construction-template .ct-plan__drawing .ct-pic {\r
  filter: grayscale(1) invert(1) contrast(1.9) brightness(0.85);\r
  mix-blend-mode: screen;\r
  opacity: 0.62;\r
}\r
.construction-template .ct-plan__grid {\r
  position: absolute;\r
  inset: 0;\r
  background-image:\r
    var(--cg-decoration, linear-gradient(rgb(230 238 255 / 0.12) 1px, transparent 1px)),\r
    var(--cg-decoration, linear-gradient(90deg, rgb(230 238 255 / 0.12) 1px, transparent 1px));\r
  background-size: 32px 32px;\r
}\r
.construction-template .ct-plan__note {\r
  position: absolute;\r
  padding: 6px 9px;\r
  border: 1px solid rgb(230 238 255 / 0.6);\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: #e6eeff;\r
  white-space: nowrap;\r
}\r
.construction-template .ct-plan__note--a {\r
  top: 16%;\r
  left: 16%;\r
}\r
.construction-template .ct-plan__note--b {\r
  top: 46%;\r
  left: 30%;\r
}\r
.construction-template .ct-plan__note--c {\r
  bottom: 14%;\r
  left: 8%;\r
}\r
.construction-template .ct-plan__tag {\r
  position: absolute;\r
  top: 18px;\r
  z-index: 2;\r
  padding: 8px 11px;\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  pointer-events: none;\r
}\r
.construction-template .ct-plan__tag--l {\r
  left: 18px;\r
  background: var(--ct-blueprint);\r
  color: #fff;\r
}\r
.construction-template .ct-plan__tag--r {\r
  right: 18px;\r
  background: var(--ct-bg);\r
}\r
.construction-template .ct-plan__handle {\r
  position: absolute;\r
  top: 0;\r
  bottom: 0;\r
  z-index: 3;\r
  width: 2px;\r
  translate: -1px 0;\r
  background: var(--ct-accent);\r
  outline: none;\r
}\r
.construction-template .ct-plan__handle span {\r
  position: absolute;\r
  top: 50%;\r
  left: 50%;\r
  display: grid;\r
  place-items: center;\r
  width: 52px;\r
  height: 52px;\r
  translate: -50% -50%;\r
  background: var(--ct-accent);\r
  color: var(--ct-on-accent);\r
  transition: scale 0.3s var(--ct-ease);\r
}\r
.construction-template .ct-plan__handle:focus-visible span {\r
  outline: 2px solid var(--ct-fg);\r
  outline-offset: 3px;\r
}\r
.construction-template .ct-plan__frame:active .ct-plan__handle span {\r
  scale: 0.92;\r
}\r
.construction-template .ct-plan__handle svg {\r
  width: 22px;\r
  height: 22px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.8;\r
}\r
.construction-template .ct-plan__rows {\r
  grid-template-columns: repeat(4, minmax(0, 1fr));\r
  border-bottom: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-plan__rows > div {\r
  padding: 16px 16px 18px 0;\r
}\r
.construction-template .ct-plan__rows > div + div {\r
  padding-left: 16px;\r
  border-left: 1px solid var(--ct-line);\r
}\r
\r
/* ---------- Safety ---------- */\r
\r
.construction-template .ct-safety {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
  align-items: center;\r
  padding: 0 var(--ct-pad) var(--ct-space);\r
}\r
.construction-template .ct-safety__photo {\r
  position: relative;\r
  grid-column: 1 / 6;\r
  aspect-ratio: 4 / 5;\r
  overflow: hidden;\r
  background: var(--ct-panel);\r
}\r
.construction-template .ct-safety__body {\r
  grid-column: 7 / -1;\r
}\r
.construction-template .ct-safety__count {\r
  margin-top: clamp(20px, 2.4cqi, 40px);\r
  font: 680 clamp(120px, 15cqi, 300px) / 0.8 var(--ct-display);\r
  font-stretch: 62.5%;\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: -0.015em;\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-safety__line {\r
  margin-top: 18px;\r
  font: 650 clamp(24px, 2.4cqi, 42px) / 1 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-safety__line span {\r
  display: block;\r
  margin-top: 12px;\r
  font: 500 12px/1.3 var(--ct-mono);\r
  letter-spacing: 0.04em;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-safety__list {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
  margin-top: clamp(36px, 4cqi, 64px);\r
}\r
.construction-template .ct-safety__list li {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  padding: 16px 0 18px;\r
  border-top: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-safety__list b {\r
  font: 500 12px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-safety__list span {\r
  font-size: 15px;\r
  color: var(--ct-muted);\r
}\r
\r
/* ---------- Client words ---------- */\r
\r
.construction-template .ct-words {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
  padding: var(--ct-space) var(--ct-pad);\r
  background: var(--ct-panel);\r
}\r
.construction-template .ct-words__mark {\r
  grid-column: 1 / 3;\r
  grid-row: 1 / 3;\r
  font: 700 clamp(140px, 16cqi, 300px) / 0.7 var(--ct-display);\r
  font-stretch: 62.5%;\r
  color: var(--ct-accent);\r
}\r
.construction-template .ct-words__stack {\r
  grid-column: 3 / 9;\r
  grid-row: 1;\r
  display: grid;\r
}\r
.construction-template .ct-quote {\r
  grid-area: 1 / 1;\r
  opacity: 0;\r
  translate: 0 18px;\r
  pointer-events: none;\r
  transition:\r
    opacity 0.6s ease,\r
    translate 0.9s var(--ct-ease);\r
}\r
.construction-template .ct-quote[data-on] {\r
  opacity: 1;\r
  translate: 0 0;\r
  pointer-events: auto;\r
}\r
.construction-template .ct-quote p {\r
  max-width: 26ch;\r
  font: 400 clamp(28px, 3.2cqi, 60px) / 1.1 var(--ct-sans);\r
  letter-spacing: -0.025em;\r
  text-wrap: pretty;\r
}\r
.construction-template .ct-quote figcaption {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  gap: 6px 14px;\r
  margin-top: 28px;\r
}\r
.construction-template .ct-quote b {\r
  font-size: 16px;\r
  font-weight: 600;\r
}\r
.construction-template .ct-quote figcaption span {\r
  font: 500 12px/1 var(--ct-mono);\r
  letter-spacing: 0.04em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-words__photo {\r
  position: relative;\r
  grid-column: 10 / -1;\r
  grid-row: 1 / 3;\r
  aspect-ratio: 4 / 5;\r
  overflow: hidden;\r
  background: var(--ct-bg);\r
}\r
.construction-template .ct-words__photo .ct-pic {\r
  position: absolute;\r
  inset: 0;\r
  opacity: 0;\r
  scale: 1.08;\r
  transition:\r
    opacity 0.8s ease,\r
    scale 1.6s var(--ct-ease);\r
}\r
.construction-template .ct-words__photo .ct-pic.ct-is-on {\r
  opacity: 1;\r
  scale: 1;\r
}\r
.construction-template .ct-words__tag {\r
  position: absolute;\r
  left: 28px;\r
  bottom: 28px;\r
  z-index: 3;\r
  padding: 8px 11px;\r
  background: color-mix(in srgb, var(--ct-bg) 88%, transparent);\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-words__nav {\r
  grid-column: 3 / 9;\r
  grid-row: 2;\r
  align-self: end;\r
  display: flex;\r
  gap: 12px;\r
  margin-top: clamp(32px, 4cqi, 56px);\r
}\r
.construction-template .ct-words__nav button {\r
  display: grid;\r
  gap: 8px;\r
  width: 72px;\r
  padding: 6px 0;\r
  border: 0;\r
  background: none;\r
  text-align: left;\r
  cursor: pointer;\r
}\r
.construction-template .ct-words__nav span {\r
  font: 500 11px/1 var(--ct-mono);\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-words__nav [aria-pressed='true'] span {\r
  color: var(--ct-fg);\r
}\r
.construction-template .ct-words__nav i {\r
  position: relative;\r
  display: block;\r
  height: 2px;\r
  overflow: hidden;\r
  background: var(--ct-line-strong);\r
}\r
.construction-template .ct-words__nav [aria-pressed='true'] i::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: var(--ct-accent);\r
  transform-origin: left;\r
  animation: ct-fill 8s linear forwards;\r
}\r
\r
/* ---------- Quote sheet ---------- */\r
\r
.construction-template .ct-estimate {\r
  display: grid;\r
  grid-template-columns: repeat(12, minmax(0, 1fr));\r
  column-gap: var(--ct-gap);\r
  align-items: start;\r
  padding: var(--ct-space) var(--ct-pad);\r
}\r
.construction-template .ct-estimate__intro {\r
  grid-column: 1 / 6;\r
  position: sticky;\r
  top: 96px;\r
}\r
.construction-template .ct-estimate__intro .ct-h2 {\r
  margin-top: 24px;\r
  font-size: clamp(44px, 5.2cqi, 104px);\r
}\r
.construction-template .ct-estimate__lead {\r
  max-width: 40ch;\r
  margin-top: 24px;\r
  font-size: clamp(16px, 1.3cqi, 19px);\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-estimate__contact {\r
  margin-top: clamp(32px, 4cqi, 64px);\r
  border-bottom: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-estimate__contact li {\r
  display: flex;\r
  justify-content: space-between;\r
  align-items: baseline;\r
  gap: 16px;\r
  padding: 16px 0;\r
  border-top: 1px solid var(--ct-line);\r
  font-size: 17px;\r
  font-weight: 500;\r
}\r
.construction-template .ct-estimate__contact span {\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-sheet {\r
  position: relative;\r
  grid-column: 7 / -1;\r
  display: grid;\r
  gap: 28px;\r
  padding: clamp(26px, 3cqi, 52px);\r
  background: var(--ct-paper);\r
  border: 1px solid var(--ct-line-strong);\r
}\r
.construction-template .ct-sheet .ct-corners {\r
  inset: 8px;\r
  color: var(--ct-accent);\r
}\r
.construction-template .ct-sheet__head {\r
  display: flex;\r
  justify-content: space-between;\r
  gap: 16px;\r
  padding-bottom: 14px;\r
  border-bottom: 1px solid var(--ct-line);\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-field legend,\r
.construction-template .ct-field__label {\r
  display: flex;\r
  justify-content: space-between;\r
  align-items: baseline;\r
  gap: 12px;\r
  width: 100%;\r
  font-size: 15px;\r
  font-weight: 600;\r
}\r
.construction-template .ct-field legend {\r
  justify-content: flex-start;\r
  gap: 0;\r
}\r
.construction-template .ct-field legend i,\r
.construction-template .ct-field__label i {\r
  display: inline-grid;\r
  place-items: center;\r
  width: 20px;\r
  height: 20px;\r
  margin-right: 8px;\r
  border: 1px solid var(--ct-accent-ink);\r
  border-radius: 50%;\r
  font: 500 10px/1 var(--ct-mono);\r
  font-style: normal;\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-field__label b {\r
  font: 500 14px/1 var(--ct-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.construction-template .ct-seg {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
  margin-top: 12px;\r
}\r
.construction-template .ct-seg button {\r
  height: 42px;\r
  padding: 0 16px;\r
}\r
.construction-template .ct-range {\r
  width: 100%;\r
  height: 28px;\r
  margin: 14px 0 0;\r
  background: transparent;\r
  -webkit-appearance: none;\r
  appearance: none;\r
  cursor: pointer;\r
}\r
.construction-template .ct-range::-webkit-slider-runnable-track {\r
  height: 2px;\r
  background: linear-gradient(to right, var(--ct-accent) var(--ct-fill), var(--ct-line-strong) var(--ct-fill));\r
}\r
.construction-template .ct-range::-moz-range-track {\r
  height: 2px;\r
  background: linear-gradient(to right, var(--ct-accent) var(--ct-fill), var(--ct-line-strong) var(--ct-fill));\r
}\r
.construction-template .ct-range::-webkit-slider-thumb {\r
  width: 20px;\r
  height: 20px;\r
  margin-top: -9px;\r
  border: 3px solid var(--ct-paper);\r
  background: var(--ct-accent);\r
  -webkit-appearance: none;\r
  appearance: none;\r
}\r
.construction-template .ct-range::-moz-range-thumb {\r
  width: 14px;\r
  height: 14px;\r
  border: 3px solid var(--ct-paper);\r
  border-radius: 0;\r
  background: var(--ct-accent);\r
}\r
.construction-template .ct-ruler {\r
  display: flex;\r
  justify-content: space-between;\r
  padding-top: 10px;\r
  background: repeating-linear-gradient(to right, var(--ct-line-strong) 0 1px, transparent 1px 10%) top / 100% 6px\r
    no-repeat;\r
  font: 500 10px/1 var(--ct-mono);\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-calc {\r
  display: grid;\r
  gap: 10px;\r
  padding-top: 20px;\r
  border-top: 1px dashed var(--ct-line-strong);\r
}\r
.construction-template .ct-calc > div {\r
  display: flex;\r
  justify-content: space-between;\r
  align-items: baseline;\r
  gap: 16px;\r
}\r
.construction-template .ct-calc dt {\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-calc dd {\r
  font: 500 14px/1.2 var(--ct-mono);\r
  font-variant-numeric: tabular-nums;\r
  text-align: right;\r
}\r
.construction-template .ct-calc__total {\r
  margin-top: 6px;\r
}\r
.construction-template .ct-calc__total dd {\r
  font: 680 clamp(34px, 3.2cqi, 60px) / 1 var(--ct-display);\r
  font-stretch: 62.5%;\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-inputs {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  gap: 14px;\r
}\r
.construction-template .ct-inputs span {\r
  display: block;\r
  margin-bottom: 4px;\r
  font: 500 10.5px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-inputs input {\r
  width: 100%;\r
  height: 44px;\r
  padding: 0;\r
  border: 0;\r
  border-bottom: 1px solid var(--ct-line-strong);\r
  border-radius: 0;\r
  background: transparent;\r
  font-size: 16px;\r
  outline: none;\r
  transition: border-color 0.3s;\r
}\r
.construction-template .ct-inputs input:focus {\r
  border-bottom-color: var(--ct-accent);\r
}\r
.construction-template .ct-sheet__send {\r
  justify-self: start;\r
}\r
.construction-template .ct-sheet__note {\r
  margin-top: -12px;\r
  font: 500 10.5px/1.5 var(--ct-mono);\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-sheet--done {\r
  align-content: start;\r
  gap: 18px;\r
}\r
.construction-template .ct-sheet--done h3 {\r
  font: 650 clamp(36px, 3.6cqi, 64px) / 0.92 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-sheet--done p {\r
  max-width: 44ch;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-sheet--done .ct-btn {\r
  justify-self: start;\r
  margin-top: 8px;\r
}\r
\r
/* ---------- Footer ---------- */\r
\r
.construction-template .ct-foot {\r
  position: relative;\r
  z-index: 1;\r
  border-top: 1px solid var(--ct-line);\r
}\r
.construction-template .ct-foot__cta {\r
  position: relative;\r
  display: grid;\r
  align-items: end;\r
  height: clamp(440px, 44cqi, 780px);\r
  overflow: hidden;\r
  background: #151515;\r
  color: var(--ct-photo-ink);\r
}\r
.construction-template .ct-foot__cta > .ct-pic {\r
  position: absolute;\r
  inset: 0;\r
  scale: 1.12;\r
  translate: 0 calc((var(--ct-p, 0.5) - 0.5) * 10%);\r
}\r
.construction-template .ct-foot__cta::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: linear-gradient(to top, rgb(10 10 10 / 0.8), rgb(10 10 10 / 0.1) 70%);\r
}\r
.construction-template .ct-foot__cta-body {\r
  position: relative;\r
  z-index: 1;\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  align-items: flex-end;\r
  gap: 24px;\r
  padding: 0 var(--ct-pad) clamp(32px, 4cqi, 64px);\r
}\r
.construction-template .ct-foot__cta h2 {\r
  max-width: 18ch;\r
  font: 680 clamp(52px, 8cqi, 170px) / 0.86 var(--ct-display);\r
  font-stretch: 62.5%;\r
  text-transform: uppercase;\r
  padding-bottom: 0.06em;\r
}\r
.construction-template .ct-foot__cta h2 em {\r
  display: block;\r
  font-style: normal;\r
  color: var(--ct-accent);\r
}\r
.construction-template .ct-foot__grid {\r
  display: grid;\r
  grid-template-columns: 1.4fr 2fr 1fr 1fr;\r
  gap: 40px var(--ct-gap);\r
  padding: clamp(56px, 6cqi, 104px) var(--ct-pad) clamp(40px, 4cqi, 72px);\r
}\r
.construction-template .ct-foot__about p {\r
  max-width: 34ch;\r
  margin-top: 20px;\r
  font-size: 15px;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-foot__offices {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  gap: var(--ct-gap);\r
}\r
.construction-template .ct-foot__offices li {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  padding-top: 14px;\r
  border-top: 1px solid var(--ct-line-strong);\r
}\r
.construction-template .ct-foot__offices b {\r
  font-size: 16px;\r
  font-weight: 600;\r
}\r
.construction-template .ct-foot__offices span {\r
  font-size: 14px;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-foot__time {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  margin-top: 6px;\r
  font: 500 12px/1 var(--ct-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.construction-template .ct-foot__col b {\r
  font: 500 11px/1 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-foot__col ul {\r
  display: grid;\r
  gap: 10px;\r
  margin-top: 16px;\r
}\r
.construction-template .ct-foot__col a {\r
  font-size: 15px;\r
  transition: color 0.3s;\r
}\r
.construction-template .ct-foot__col a:hover {\r
  color: var(--ct-accent-ink);\r
}\r
.construction-template .ct-wordmark {\r
  display: block;\r
  width: calc(100% - var(--ct-pad) * 2);\r
  margin: 0 var(--ct-pad);\r
  overflow: visible;\r
}\r
.construction-template .ct-wordmark text {\r
  fill: var(--ct-fg);\r
  font: 800 100px/1 var(--ct-display);\r
  font-stretch: 125%;\r
  letter-spacing: -0.02em;\r
  text-transform: uppercase;\r
}\r
.construction-template .ct-foot__base {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 12px 24px;\r
  margin-top: clamp(20px, 2.4cqi, 40px);\r
  padding: 20px var(--ct-pad) 28px;\r
  border-top: 1px solid var(--ct-line);\r
  font: 500 11px/1.3 var(--ct-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
.construction-template .ct-foot__base a {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  transition: color 0.3s;\r
}\r
.construction-template .ct-foot__base a:hover {\r
  color: var(--ct-fg);\r
}\r
\r
/* ---------- Keyframes ---------- */\r
\r
@keyframes ct-rise {\r
  to {\r
    translate: 0 0;\r
  }\r
}\r
@keyframes ct-wipe {\r
  to {\r
    clip-path: inset(0 0 0 0);\r
  }\r
}\r
@keyframes ct-in {\r
  from {\r
    opacity: 0;\r
    translate: 0 24px;\r
  }\r
  to {\r
    opacity: 1;\r
    translate: 0 0;\r
  }\r
}\r
@keyframes ct-ping {\r
  0% {\r
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--ct-accent) 60%, transparent);\r
  }\r
  80%,\r
  100% {\r
    box-shadow: 0 0 0 8px transparent;\r
  }\r
}\r
@keyframes ct-fill {\r
  from {\r
    scale: 0 1;\r
  }\r
  to {\r
    scale: 1 1;\r
  }\r
}\r
\r
/* ---------- Tablet ---------- */\r
\r
@container ct (max-width: 1099px) {\r
  .construction-template .ct-nav__el {\r
    display: none;\r
  }\r
  .construction-template .ct-creds {\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
  }\r
  .construction-template .ct-creds li:nth-child(4) {\r
    border-left: 0;\r
  }\r
  .construction-template .ct-creds li:nth-child(n + 4) {\r
    border-top: 1px solid var(--ct-line);\r
  }\r
  .construction-template .ct-foot__grid {\r
    grid-template-columns: 2fr 1fr 1fr;\r
  }\r
  .construction-template .ct-foot__offices {\r
    grid-column: 1 / -1;\r
    grid-row: 2;\r
  }\r
}\r
\r
@container ct (max-width: 899px) {\r
  .construction-template .ct-nav {\r
    grid-template-columns: 1fr auto;\r
  }\r
  .construction-template .ct-nav__links {\r
    display: none;\r
  }\r
  .construction-template .ct-nav__toggle {\r
    display: inline-flex;\r
  }\r
  .construction-template .ct-head,\r
  .construction-template .ct-rise__head {\r
    grid-template-columns: minmax(0, 1fr);\r
    row-gap: 18px;\r
  }\r
  .construction-template .ct-head > .ct-label,\r
  .construction-template .ct-head > .ct-h2,\r
  .construction-template .ct-rise__head > .ct-label,\r
  .construction-template .ct-rise__head > .ct-h2 {\r
    grid-column: 1;\r
  }\r
  .construction-template .ct-axes {\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
  }\r
  .construction-template .ct-axes span:nth-child(n + 4) {\r
    display: none;\r
  }\r
  .construction-template .ct-axes span:nth-child(3) {\r
    border-right: 1px dashed var(--ct-line);\r
  }\r
  .construction-template .ct-hero__body,\r
  .construction-template .ct-hero__media {\r
    grid-column: 1 / -1;\r
  }\r
  .construction-template .ct-hero__media {\r
    grid-row: 2;\r
    margin-top: clamp(36px, 6cqi, 56px);\r
  }\r
  .construction-template .ct-hero__frame {\r
    height: auto;\r
    aspect-ratio: 5 / 4;\r
  }\r
  .construction-template .ct-hero__title {\r
    font-size: clamp(60px, 15.5cqi, 160px);\r
  }\r
  .construction-template .ct-hero__stats {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .construction-template .ct-hero__stats > div:nth-child(3) {\r
    padding-left: 0;\r
    border-left: 0;\r
  }\r
  .construction-template .ct-hero__stats > div:nth-child(n + 3) {\r
    padding-top: 28px;\r
  }\r
  .construction-template .ct-practice > .ct-label,\r
  .construction-template .ct-practice__text,\r
  .construction-template .ct-practice__photo,\r
  .construction-template .ct-facts {\r
    grid-column: 1 / -1;\r
  }\r
  .construction-template .ct-practice__text {\r
    margin-top: 22px;\r
  }\r
  .construction-template .ct-practice__photo {\r
    aspect-ratio: 4 / 3;\r
  }\r
  .construction-template .ct-facts {\r
    margin-top: 36px;\r
  }\r
  .construction-template .ct-cols {\r
    flex-direction: column;\r
    height: auto;\r
  }\r
  .construction-template .ct-col {\r
    flex: none;\r
    height: 96px;\r
    transition: height 0.8s var(--ct-ease);\r
  }\r
  .construction-template .ct-col[data-active] {\r
    height: clamp(420px, 90cqi, 560px);\r
  }\r
  .construction-template .ct-col__num {\r
    top: 50%;\r
    translate: 0 -50%;\r
  }\r
  .construction-template .ct-col[data-active] .ct-col__num {\r
    top: 18px;\r
    translate: 0 0;\r
  }\r
  .construction-template .ct-col__spine {\r
    left: 64px;\r
    top: 50%;\r
    bottom: auto;\r
    writing-mode: horizontal-tb;\r
    rotate: 0deg;\r
    translate: 0 -50%;\r
  }\r
  .construction-template .ct-col__body {\r
    min-width: 0;\r
  }\r
  .construction-template .ct-block {\r
    position: static;\r
    width: 100%;\r
    border-left: 0;\r
    border-top: 0;\r
  }\r
  .construction-template .ct-block__title {\r
    padding: 22px 0 24px;\r
  }\r
  .construction-template .ct-block__rows {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .construction-template .ct-block__rows > div {\r
    padding-left: 0;\r
  }\r
  .construction-template .ct-block__rows > div:not(:nth-child(3n + 1)) {\r
    border-left: 0;\r
  }\r
  .construction-template .ct-block__rows > div:nth-child(even) {\r
    padding-left: 16px;\r
    border-left: 1px solid var(--ct-line-strong);\r
  }\r
  .construction-template .ct-feature__photo {\r
    height: clamp(320px, 70cqi, 560px);\r
  }\r
  .construction-template .ct-card,\r
  .construction-template .ct-card[data-size='l'],\r
  .construction-template .ct-card[data-size='m'] {\r
    grid-column: span 6;\r
  }\r
  .construction-template .ct-card__photo,\r
  .construction-template .ct-card[data-size='s'] .ct-card__photo {\r
    height: auto;\r
    aspect-ratio: 4 / 3;\r
  }\r
  .construction-template .ct-card__view {\r
    opacity: 1;\r
    translate: 0 0;\r
  }\r
  .construction-template .ct-rise__body {\r
    display: flex;\r
    flex-direction: column;\r
    gap: 36px;\r
  }\r
  .construction-template .ct-rise__drawing {\r
    align-items: center;\r
  }\r
  .construction-template .ct-rise__meter {\r
    align-self: stretch;\r
  }\r
  .construction-template .ct-steps li::before {\r
    display: none;\r
  }\r
  .construction-template .ct-card__meta span:nth-child(3) {\r
    display: none;\r
  }\r
  .construction-template .ct-steps {\r
    align-self: stretch;\r
    margin-top: 0;\r
  }\r
  .construction-template .ct-topbar {\r
    grid-template-columns: auto 1fr;\r
  }\r
  .construction-template .ct-topbar > span:first-child {\r
    display: none;\r
  }\r
  .construction-template .ct-topbar__end {\r
    white-space: nowrap;\r
  }\r
  .construction-template .ct-plan__frame {\r
    height: clamp(360px, 80cqi, 620px);\r
  }\r
  .construction-template .ct-plan__rows {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .construction-template .ct-plan__rows > div:nth-child(3) {\r
    padding-left: 0;\r
    border-left: 0;\r
  }\r
  .construction-template .ct-plan__rows > div:nth-child(n + 3) {\r
    border-top: 1px solid var(--ct-line);\r
  }\r
  .construction-template .ct-safety {\r
    row-gap: 40px;\r
  }\r
  .construction-template .ct-safety__photo,\r
  .construction-template .ct-safety__body {\r
    grid-column: 1 / -1;\r
  }\r
  .construction-template .ct-safety__photo {\r
    aspect-ratio: 4 / 3;\r
  }\r
  .construction-template .ct-words__mark {\r
    grid-column: 1 / -1;\r
    grid-row: auto;\r
    height: 0.5em;\r
  }\r
  .construction-template .ct-words__stack,\r
  .construction-template .ct-words__nav,\r
  .construction-template .ct-words__photo {\r
    grid-column: 1 / -1;\r
    grid-row: auto;\r
  }\r
  .construction-template .ct-words__photo {\r
    aspect-ratio: 4 / 3;\r
    margin-top: 40px;\r
    order: 3;\r
  }\r
  .construction-template .ct-practice__side {\r
    grid-column: 1 / -1;\r
    margin-top: 40px;\r
  }\r
  .construction-template .ct-estimate {\r
    row-gap: 40px;\r
  }\r
  .construction-template .ct-estimate__intro,\r
  .construction-template .ct-sheet {\r
    grid-column: 1 / -1;\r
  }\r
  .construction-template .ct-estimate__intro {\r
    position: static;\r
  }\r
  .construction-template .ct-menu {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .construction-template .ct-menu__photo {\r
    display: none;\r
  }\r
}\r
\r
/* ---------- Phone ---------- */\r
\r
@container ct (max-width: 599px) {\r
  .construction-template .ct-eyebrow span:nth-child(3) {\r
    flex-basis: 100%;\r
  }\r
  .construction-template .ct-eyebrow span:nth-child(3)::before {\r
    content: none;\r
  }\r
}\r
@container ct (max-width: 599px) {\r
  .construction-template .ct-topbar {\r
    grid-template-columns: 1fr;\r
    justify-items: center;\r
  }\r
  .construction-template .ct-topbar > span:first-child,\r
  .construction-template .ct-topbar__end {\r
    display: none;\r
  }\r
  .construction-template .ct-nav__cta {\r
    display: none;\r
  }\r
  .construction-template .ct-brand {\r
    font-size: 16px;\r
  }\r
  .construction-template .ct-hero__title {\r
    font-size: clamp(56px, 18cqi, 120px);\r
  }\r
  .construction-template .ct-hero__foot {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .construction-template .ct-hero__actions .ct-btn {\r
    flex: 1;\r
    justify-content: center;\r
  }\r
  .construction-template .ct-hero__media {\r
    padding: 0 0 30px 30px;\r
  }\r
  .construction-template .ct-hero__frame {\r
    aspect-ratio: 4 / 5;\r
  }\r
  .construction-template .ct-hero__media figcaption {\r
    left: 40px;\r
    right: 10px;\r
    bottom: 40px;\r
  }\r
  .construction-template .ct-hero__media figcaption .ct-meter {\r
    display: none;\r
  }\r
  .construction-template .ct-dim--v {\r
    left: 10px;\r
    bottom: 30px;\r
  }\r
  .construction-template .ct-dim--h {\r
    left: 30px;\r
    bottom: 10px;\r
  }\r
  .construction-template .ct-creds {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .construction-template .ct-creds li:nth-child(n) {\r
    border-left: 0;\r
    border-top: 1px solid var(--ct-line);\r
  }\r
  .construction-template .ct-creds li:nth-child(-n + 2) {\r
    border-top: 0;\r
  }\r
  .construction-template .ct-creds li:nth-child(even) {\r
    border-left: 1px solid var(--ct-line);\r
  }\r
  .construction-template .ct-creds li {\r
    padding: 18px 14px;\r
  }\r
  .construction-template .ct-fact:nth-child(even) {\r
    padding-left: 14px;\r
  }\r
  .construction-template .ct-card,\r
  .construction-template .ct-card[data-size='l'],\r
  .construction-template .ct-card[data-size='m'] {\r
    grid-column: 1 / -1;\r
  }\r
  .construction-template .ct-safety__list {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .construction-template .ct-inputs {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .construction-template .ct-sheet__send {\r
    justify-self: stretch;\r
    justify-content: center;\r
  }\r
  .construction-template .ct-calc > div {\r
    flex-direction: column;\r
    align-items: flex-start;\r
    gap: 6px;\r
  }\r
  .construction-template .ct-calc dd {\r
    text-align: left;\r
  }\r
  .construction-template .ct-plan__note--b {\r
    display: none;\r
  }\r
  .construction-template .ct-foot__grid {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .construction-template .ct-foot__about {\r
    grid-column: 1 / -1;\r
  }\r
  .construction-template .ct-foot__offices {\r
    grid-template-columns: minmax(0, 1fr);\r
    grid-row: auto;\r
  }\r
  .construction-template .ct-foot__cta-body .ct-btn {\r
    width: 100%;\r
    justify-content: center;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .construction-template *,\r
  .construction-template *::before,\r
  .construction-template *::after {\r
    animation-duration: 0.01ms !important;\r
    animation-iteration-count: 1 !important;\r
    transition-duration: 0.01ms !important;\r
  }\r
  .construction-template [data-reveal] {\r
    opacity: 1;\r
    translate: none;\r
  }\r
}\r
`;export{e as default};