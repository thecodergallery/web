var e=`.cg-pp {\r
  --pp-accent: var(--cg-accent, var(--pp-accent-prop, #f08a50));\r
  --pp-on-accent: var(--cg-accent-text, var(--cg-ink, #1c0d05));\r
  --pp-ease: cubic-bezier(0.2, 0.8, 0.2, 1);\r
  --pp-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  --pp-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  --pp-art: #1a120c;\r
  --pp-art-fg: #f6ede4;\r
  position: relative;\r
  isolation: isolate;\r
  overflow: clip;\r
  display: grid;\r
  align-content: center;\r
  box-sizing: border-box;\r
  width: 100%;\r
  padding: clamp(48px, 8vw, 112px) clamp(16px, 5vw, 64px);\r
  background: var(--pp-bg);\r
  color: var(--pp-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-pp[data-theme='dark'] {\r
  --pp-bg: var(--cg-bg, #14100d);\r
  --pp-fg: var(--cg-fg, #f6ede4);\r
  --pp-muted: var(--cg-muted, #b9a898);\r
  --pp-card: var(--cg-card, #1d1712);\r
  --pp-card-fg: var(--cg-card-fg, var(--pp-fg));\r
  --pp-border: var(--cg-border, #3a2e25);\r
  --pp-mark: var(--pp-accent);\r
  --pp-played: var(--pp-accent);\r
  --pp-bar: color-mix(in oklab, var(--pp-card-fg) 38%, var(--pp-card));\r
  --pp-focus: var(--cg-focus, var(--pp-accent));\r
}\r
.cg-pp[data-theme='light'] {\r
  --pp-bg: var(--cg-bg, #fbf6f1);\r
  --pp-fg: var(--cg-fg, #24170e);\r
  --pp-muted: var(--cg-muted, #6d5b4d);\r
  --pp-card: var(--cg-card, #ffffff);\r
  --pp-card-fg: var(--cg-card-fg, var(--pp-fg));\r
  --pp-border: var(--cg-border, #e8dacd);\r
  --pp-mark: color-mix(in oklab, var(--pp-accent) 58%, #000);\r
  --pp-played: color-mix(in oklab, var(--pp-accent) 78%, #000);\r
  --pp-bar: color-mix(in oklab, var(--pp-card-fg) 24%, var(--pp-card));\r
  --pp-focus: var(--cg-focus, var(--pp-mark));\r
}\r
.cg-pp *,\r
.cg-pp *::before,\r
.cg-pp *::after {\r
  box-sizing: border-box;\r
}\r
\r
/* Decoration: a warm copper studio glow behind the deck */\r
.cg-pp__glow {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  pointer-events: none;\r
  background:\r
    radial-gradient(55% 45% at 78% 58%, color-mix(in oklab, var(--pp-accent) 16%, transparent), transparent 70%),\r
    radial-gradient(35% 30% at 6% 8%, color-mix(in oklab, var(--pp-accent) 10%, transparent), transparent 70%);\r
}\r
.cg-pp[data-decoration='none'] .cg-pp__glow {\r
  display: none;\r
}\r
\r
.cg-pp__inner {\r
  width: 100%;\r
  max-width: 1180px;\r
  margin: 0 auto;\r
  container-type: inline-size;\r
}\r
\r
/* Episode heading */\r
.cg-pp__head {\r
  display: grid;\r
  gap: 24px 40px;\r
  margin-bottom: clamp(28px, 4cqi, 48px);\r
}\r
@container (min-width: 640px) {\r
  .cg-pp__head {\r
    grid-template-columns: clamp(150px, 22cqi, 230px) minmax(0, 1fr);\r
    align-items: end;\r
  }\r
}\r
.cg-pp__cover {\r
  position: relative;\r
  width: min(100%, 230px);\r
  aspect-ratio: 1;\r
  overflow: clip;\r
  border-radius: 22px;\r
  background: var(--pp-art);\r
  container-type: inline-size;\r
  box-shadow:\r
    0 2px 4px rgb(0 0 0 / 0.35),\r
    0 30px 54px -26px rgb(0 0 0 / 0.65),\r
    0 12px 24px -16px color-mix(in oklab, var(--pp-accent) 45%, transparent);\r
}\r
@container (min-width: 640px) {\r
  .cg-pp__cover {\r
    width: 100%;\r
  }\r
}\r
.cg-pp__img {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
.cg-pp__art {\r
  position: absolute;\r
  inset: 0;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: space-between;\r
  padding: 11cqi;\r
  color: var(--pp-art-fg);\r
  background: radial-gradient(90% 90% at 0% 100%, color-mix(in oklab, var(--pp-accent) 55%, var(--pp-art)), var(--pp-art) 72%);\r
}\r
.cg-pp[data-decoration='none'] .cg-pp__art {\r
  background: color-mix(in oklab, var(--pp-accent) 22%, var(--pp-art));\r
}\r
.cg-pp__art::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  background: linear-gradient(125deg, color-mix(in oklab, white 22%, transparent) 0%, transparent 36%);\r
  mix-blend-mode: overlay;\r
  pointer-events: none;\r
}\r
.cg-pp__art::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  box-shadow: inset 0 0 0 1px color-mix(in oklab, white 10%, transparent), inset 0 -40px 50px -30px rgb(0 0 0 / 0.55);\r
  pointer-events: none;\r
}\r
.cg-pp__rings {\r
  position: absolute;\r
  inset: 0;\r
  background: repeating-radial-gradient(circle at 0% 100%, transparent 0 9cqi, color-mix(in oklab, var(--pp-accent) 45%, transparent) 9cqi calc(9cqi + 1.5px));\r
  opacity: 0.55;\r
}\r
.cg-pp[data-decoration='none'] .cg-pp__rings {\r
  display: none;\r
}\r
.cg-pp__art-show {\r
  position: relative;\r
  font: 600 8cqi/1.15 var(--pp-mono);\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__art-ep {\r
  position: relative;\r
  align-self: flex-end;\r
  max-width: 100%;\r
  font-family: var(--pp-display);\r
  font-size: 17cqi;\r
  font-weight: 800;\r
  line-height: 0.9;\r
  letter-spacing: -0.04em;\r
  text-align: right;\r
  overflow-wrap: anywhere;\r
}\r
\r
.cg-pp__intro {\r
  min-width: 0;\r
}\r
.cg-pp__kicker {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 14px;\r
  margin: 0 0 16px;\r
}\r
.cg-pp__eyebrow {\r
  padding: 4px 10px;\r
  border: 1px dashed var(--pp-mark);\r
  border-radius: 999px;\r
  color: var(--pp-fg);\r
  font: 600 12px/1.3 var(--pp-mono);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__show {\r
  color: var(--pp-muted);\r
  font: 600 13px/1.3 var(--pp-mono);\r
  letter-spacing: 0.1em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__title {\r
  margin: 0;\r
  max-width: 20ch;\r
  font-family: var(--pp-display);\r
  font-size: clamp(34px, 6.2cqi, 74px);\r
  font-weight: 700;\r
  line-height: 1;\r
  letter-spacing: -0.035em;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 4px 0;\r
  margin: 18px 0 0;\r
  color: var(--pp-muted);\r
  font: 500 14px/1.4 var(--pp-mono);\r
}\r
.cg-pp__meta > span + span::before {\r
  content: '·';\r
  margin: 0 10px;\r
  color: var(--pp-mark);\r
}\r
.cg-pp__people {\r
  margin: 10px 0 0;\r
  font-size: 16px;\r
  font-weight: 600;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__desc {\r
  max-width: 62ch;\r
  margin: 10px 0 0;\r
  color: var(--pp-muted);\r
  font-size: 16px;\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* The deck */\r
.cg-pp__deck {\r
  position: relative;\r
  display: grid;\r
  gap: 18px;\r
  padding: clamp(18px, 3cqi, 32px);\r
  border: 1px solid var(--pp-border);\r
  border-radius: 28px;\r
  background: var(--pp-card);\r
  color: var(--pp-card-fg);\r
  box-shadow:\r
    0 2px 5px rgb(0 0 0 / 0.3),\r
    0 50px 110px -56px rgb(0 0 0 / 0.78),\r
    inset 0 1px 0 color-mix(in oklab, white 7%, transparent);\r
}\r
.cg-pp__top {\r
  display: flex;\r
  align-items: center;\r
  gap: 18px;\r
  min-width: 0;\r
}\r
.cg-pp__play {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 72px;\r
  height: 72px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 50%;\r
  background: radial-gradient(circle at 32% 26%, color-mix(in oklab, white 32%, var(--pp-accent)), var(--pp-accent) 68%);\r
  color: var(--pp-on-accent);\r
  cursor: pointer;\r
  box-shadow:\r
    0 0 0 0 color-mix(in oklab, var(--pp-accent) 30%, transparent),\r
    0 2px 4px rgb(0 0 0 / 0.3),\r
    0 16px 30px -14px color-mix(in oklab, var(--pp-accent) 65%, transparent),\r
    inset 0 1px 0 color-mix(in oklab, white 30%, transparent);\r
  transition: transform 0.25s var(--pp-ease), box-shadow 0.4s ease;\r
}\r
.cg-pp__play:hover:not(:disabled) {\r
  transform: scale(1.06) translateY(-1px);\r
}\r
.cg-pp[data-playing] .cg-pp__play {\r
  box-shadow:\r
    0 0 0 9px color-mix(in oklab, var(--pp-accent) 24%, transparent),\r
    0 2px 4px rgb(0 0 0 / 0.3),\r
    0 16px 30px -14px color-mix(in oklab, var(--pp-accent) 65%, transparent),\r
    inset 0 1px 0 color-mix(in oklab, white 30%, transparent);\r
}\r
.cg-pp__play:focus-visible {\r
  outline: 3px solid var(--pp-focus);\r
  outline-offset: 4px;\r
}\r
.cg-pp__play:disabled {\r
  background: color-mix(in oklab, var(--pp-card-fg) 14%, var(--pp-card));\r
  color: var(--pp-muted);\r
  cursor: not-allowed;\r
}\r
.cg-pp__now {\r
  display: grid;\r
  gap: 4px;\r
  min-width: 0;\r
}\r
.cg-pp__onair {\r
  display: block;\r
  margin: 0;\r
  color: var(--pp-muted);\r
  font-size: 14px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__dot {\r
  display: inline-block;\r
  width: 9px;\r
  height: 9px;\r
  margin-right: 8px;\r
  border: 1.5px solid var(--pp-muted);\r
  border-radius: 50%;\r
  vertical-align: 1px;\r
  transition: background-color 0.3s ease, border-color 0.3s ease;\r
}\r
.cg-pp[data-playing] .cg-pp__dot {\r
  border-color: var(--pp-accent);\r
  background: var(--pp-accent);\r
}\r
.cg-pp__chap-now {\r
  color: var(--pp-card-fg);\r
}\r
.cg-pp__clock {\r
  margin: 0;\r
  font-family: var(--pp-mono);\r
  font-variant-numeric: tabular-nums;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__cur {\r
  font-size: clamp(24px, 4cqi, 34px);\r
  font-weight: 600;\r
  letter-spacing: -0.02em;\r
}\r
.cg-pp__of {\r
  color: var(--pp-muted);\r
  font-size: 15px;\r
}\r
\r
/* Waveform: drawn twice, the played copy clipped by --pp-p */\r
.cg-pp__wave {\r
  position: relative;\r
  height: clamp(92px, 15cqi, 160px);\r
  margin-top: 26px;\r
  overflow-x: clip;\r
  overflow-clip-margin: 12px;\r
  border-radius: 14px;\r
  background: linear-gradient(180deg, color-mix(in oklab, var(--pp-card-fg) 7%, var(--pp-card)), color-mix(in oklab, var(--pp-card-fg) 2.5%, var(--pp-card)));\r
  box-shadow:\r
    inset 0 2px 10px rgb(0 0 0 / 0.3),\r
    inset 0 -1px 0 color-mix(in oklab, white 7%, transparent);\r
  touch-action: pan-y;\r
}\r
.cg-pp__wave:has(.cg-pp__seek:focus-visible) {\r
  outline: 3px solid var(--pp-focus);\r
  outline-offset: 8px;\r
}\r
.cg-pp__layer {\r
  position: absolute;\r
  inset: 0;\r
  pointer-events: none;\r
}\r
.cg-pp__layer--base {\r
  fill: var(--pp-bar);\r
}\r
.cg-pp__layer--played {\r
  fill: var(--pp-played);\r
  clip-path: inset(0 calc((1 - var(--pp-p, 0)) * 100%) 0 0);\r
  filter: drop-shadow(0 0 7px color-mix(in oklab, var(--pp-played) 65%, transparent));\r
}\r
.cg-pp__svg {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
}\r
.cg-pp__tick {\r
  position: absolute;\r
  top: -10px;\r
  bottom: -10px;\r
  width: 2px;\r
  margin-left: -1px;\r
  border-radius: 1px;\r
  background: color-mix(in oklab, var(--pp-card-fg) 55%, var(--pp-card));\r
  pointer-events: none;\r
}\r
.cg-pp__head-line,\r
.cg-pp__ghost {\r
  position: absolute;\r
  top: -14px;\r
  bottom: -14px;\r
  left: 0;\r
  width: 100%;\r
  pointer-events: none;\r
  transform: translateX(calc(var(--pp-p, 0) * 100%));\r
}\r
.cg-pp__head-line::before {\r
  content: '';\r
  position: absolute;\r
  top: 0;\r
  bottom: 0;\r
  left: -1.5px;\r
  width: 3px;\r
  border-radius: 2px;\r
  background: var(--pp-card-fg);\r
}\r
.cg-pp__head-line::after {\r
  content: '';\r
  position: absolute;\r
  top: -5px;\r
  left: -7px;\r
  width: 14px;\r
  height: 14px;\r
  border-radius: 50%;\r
  background: var(--pp-card-fg);\r
  box-shadow:\r
    0 0 0 3px var(--pp-card),\r
    0 3px 8px rgb(0 0 0 / 0.4),\r
    0 0 0 6px color-mix(in oklab, var(--pp-accent) 30%, transparent);\r
}\r
.cg-pp__ghost {\r
  transform: translateX(calc(var(--pp-h, 0) * 100%));\r
  opacity: 0;\r
  transition: opacity 0.15s ease;\r
}\r
.cg-pp__wave[data-hover] .cg-pp__ghost {\r
  opacity: 1;\r
}\r
.cg-pp__ghost::before {\r
  content: '';\r
  position: absolute;\r
  top: 14px;\r
  bottom: 14px;\r
  left: -1px;\r
  width: 2px;\r
  background: color-mix(in oklab, var(--pp-card-fg) 70%, transparent);\r
}\r
.cg-pp__ghost-time {\r
  position: absolute;\r
  bottom: calc(100% - 6px);\r
  left: 0;\r
  padding: 3px 8px;\r
  border-radius: 6px;\r
  background: var(--pp-card-fg);\r
  color: var(--pp-card);\r
  font: 600 12px/1.3 var(--pp-mono);\r
  white-space: nowrap;\r
  transform: translateX(calc(var(--pp-h, 0) * -100%));\r
}\r
.cg-pp__seek {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  margin: 0;\r
  opacity: 0;\r
  cursor: pointer;\r
  touch-action: pan-y;\r
}\r
.cg-pp__seek:disabled {\r
  cursor: default;\r
}\r
\r
/* Buttons */\r
.cg-pp__controls {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.cg-pp__btn,\r
.cg-pp__select,\r
.cg-pp__follow {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 16px;\r
  border: 1px solid color-mix(in oklab, var(--pp-card-fg) 46%, var(--pp-card));\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--pp-card-fg);\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 650;\r
  font-variant-numeric: tabular-nums;\r
  cursor: pointer;\r
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.18);\r
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;\r
}\r
.cg-pp__btn:hover:not(:disabled),\r
.cg-pp__follow:hover,\r
.cg-pp__select:hover:not(:disabled) {\r
  background: color-mix(in oklab, var(--pp-card-fg) 8%, var(--pp-card));\r
  box-shadow: 0 8px 18px -12px rgb(0 0 0 / 0.5);\r
  transform: translateY(-1px);\r
}\r
.cg-pp__btn:focus-visible,\r
.cg-pp__select:focus-visible,\r
.cg-pp__follow:focus-visible {\r
  outline: 3px solid var(--pp-focus);\r
  outline-offset: 2px;\r
}\r
.cg-pp__btn:disabled,\r
.cg-pp__select:disabled {\r
  opacity: 0.55;\r
  cursor: not-allowed;\r
}\r
.cg-pp__speed {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin-left: auto;\r
}\r
.cg-pp__speed-label {\r
  color: var(--pp-muted);\r
  font-size: 14px;\r
}\r
.cg-pp__select {\r
  padding: 0 14px;\r
  background: var(--pp-card);\r
  appearance: auto;\r
}\r
.cg-pp__note {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 10px;\r
  margin: 0;\r
  padding: 12px 14px;\r
  border: 1px solid var(--pp-mark);\r
  border-radius: 14px;\r
  font-size: 15px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__note svg {\r
  flex: none;\r
  margin-top: 2px;\r
  color: var(--pp-mark);\r
}\r
\r
/* Chapters and transcript */\r
.cg-pp__below {\r
  display: grid;\r
  gap: 32px 40px;\r
  margin-top: clamp(28px, 4cqi, 44px);\r
}\r
@container (min-width: 760px) {\r
  .cg-pp__below {\r
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.4fr);\r
    align-items: start;\r
  }\r
}\r
.cg-pp__chapters,\r
.cg-pp__transcript {\r
  min-width: 0;\r
}\r
.cg-pp__h3 {\r
  margin: 0;\r
  color: var(--pp-muted);\r
  font: 600 12px/1.3 var(--pp-mono);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
}\r
.cg-pp__chapters .cg-pp__h3 {\r
  margin-bottom: 12px;\r
}\r
.cg-pp__chap-list {\r
  max-height: 30rem;\r
  margin: 0;\r
  padding: 0 4px 0 0;\r
  overflow: auto;\r
  contain: inline-size;\r
  list-style: none;\r
  border-top: 1px solid var(--pp-border);\r
}\r
.cg-pp__chap {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: auto minmax(0, 1fr) auto;\r
  align-items: baseline;\r
  gap: 14px;\r
  width: 100%;\r
  min-height: 52px;\r
  padding: 12px 10px 12px 16px;\r
  border: 0;\r
  border-bottom: 1px solid var(--pp-border);\r
  background: transparent;\r
  color: var(--pp-fg);\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: background-color 0.2s ease;\r
}\r
.cg-pp__chap::before {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  top: 10px;\r
  bottom: 10px;\r
  width: 3px;\r
  border-radius: 2px;\r
  background: var(--pp-mark);\r
  transform: scaleY(0);\r
  transition: transform 0.3s var(--pp-ease);\r
}\r
.cg-pp__chap[aria-current='true']::before {\r
  transform: scaleY(1);\r
}\r
.cg-pp__chap[aria-current='true'] {\r
  background: color-mix(in oklab, var(--pp-accent) 9%, transparent);\r
}\r
.cg-pp__chap:hover {\r
  background: color-mix(in oklab, var(--pp-fg) 5%, transparent);\r
}\r
.cg-pp__chap:focus-visible {\r
  outline: 3px solid var(--pp-focus);\r
  outline-offset: -3px;\r
}\r
.cg-pp__chap-n {\r
  display: inline-grid;\r
  place-items: center;\r
  width: 26px;\r
  height: 26px;\r
  border-radius: 50%;\r
  background: color-mix(in oklab, var(--pp-card-fg) 8%, var(--pp-card));\r
  color: var(--pp-muted);\r
  font: 600 12px/1.3 var(--pp-mono);\r
  transition: background-color 0.25s ease, color 0.25s ease, box-shadow 0.25s ease;\r
}\r
.cg-pp__chap[aria-current='true'] .cg-pp__chap-n {\r
  background: var(--pp-accent);\r
  color: var(--pp-on-accent);\r
  box-shadow: 0 6px 14px -8px color-mix(in oklab, var(--pp-accent) 70%, transparent);\r
}\r
.cg-pp__chap-title {\r
  font-size: 15px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__chap[aria-current='true'] .cg-pp__chap-title {\r
  font-weight: 700;\r
}\r
.cg-pp__chap-time {\r
  color: var(--pp-muted);\r
  font: 500 13px/1.3 var(--pp-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.cg-pp__tr-head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 8px 16px;\r
  margin-bottom: 12px;\r
}\r
.cg-pp__follow {\r
  gap: 10px;\r
  padding: 0 14px;\r
}\r
.cg-pp__follow-box {\r
  position: relative;\r
  flex: none;\r
  width: 16px;\r
  height: 16px;\r
  border: 1.5px solid currentColor;\r
  border-radius: 4px;\r
}\r
.cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box {\r
  border-color: var(--pp-mark);\r
  background: var(--pp-mark);\r
}\r
.cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box::after {\r
  content: '';\r
  position: absolute;\r
  left: 4px;\r
  top: 0.5px;\r
  width: 5px;\r
  height: 9px;\r
  border: solid var(--pp-card);\r
  border-width: 0 2px 2px 0;\r
  transform: rotate(45deg);\r
}\r
.cg-pp__box {\r
  position: relative;\r
  max-height: clamp(280px, 52vh, 460px);\r
  overflow: auto;\r
  contain: inline-size;\r
  border: 1px solid var(--pp-border);\r
  border-radius: 20px;\r
  background: var(--pp-card);\r
  color: var(--pp-card-fg);\r
  box-shadow:\r
    0 2px 4px rgb(0 0 0 / 0.22),\r
    0 30px 60px -36px rgb(0 0 0 / 0.6);\r
}\r
.cg-pp__lines {\r
  margin: 0;\r
  padding: 8px;\r
  list-style: none;\r
}\r
.cg-pp__line-btn {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: 4.2em minmax(0, 1fr);\r
  gap: 14px;\r
  width: 100%;\r
  min-height: 44px;\r
  padding: 12px 14px;\r
  border: 0;\r
  border-radius: 14px;\r
  background: transparent;\r
  color: var(--pp-card-fg);\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: background-color 0.25s ease, color 0.25s ease;\r
}\r
.cg-pp__line[data-state='past'] .cg-pp__line-btn {\r
  color: color-mix(in oklab, var(--pp-card-fg) 72%, var(--pp-card));\r
}\r
.cg-pp__line-btn[aria-current='true'] {\r
  background: color-mix(in oklab, var(--pp-accent) 16%, var(--pp-card));\r
  color: var(--pp-card-fg);\r
}\r
.cg-pp__line-btn[aria-current='true']::before {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  top: 12px;\r
  bottom: 12px;\r
  width: 3px;\r
  border-radius: 2px;\r
  background: var(--pp-mark);\r
}\r
.cg-pp__line-btn:hover {\r
  background: color-mix(in oklab, var(--pp-card-fg) 6%, var(--pp-card));\r
}\r
.cg-pp__line-btn[aria-current='true']:hover {\r
  background: color-mix(in oklab, var(--pp-accent) 20%, var(--pp-card));\r
}\r
.cg-pp__line-btn:focus-visible {\r
  outline: 3px solid var(--pp-focus);\r
  outline-offset: -3px;\r
}\r
.cg-pp__line-time {\r
  padding-top: 2px;\r
  color: var(--pp-muted);\r
  font: 500 13px/1.4 var(--pp-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-pp__line-btn[aria-current='true'] .cg-pp__line-time {\r
  color: var(--pp-card-fg);\r
  font-weight: 700;\r
}\r
.cg-pp__line-body {\r
  display: grid;\r
  gap: 2px;\r
  min-width: 0;\r
}\r
.cg-pp__speaker {\r
  display: inline-block;\r
  padding: 2px 9px;\r
  border-radius: 999px;\r
  background: color-mix(in oklab, var(--pp-accent) 16%, transparent);\r
  color: var(--pp-mark);\r
  font-size: 12px;\r
  font-weight: 700;\r
  letter-spacing: 0.02em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__line-text {\r
  font-size: 16px;\r
  line-height: 1.55;\r
  overflow-wrap: anywhere;\r
}\r
.cg-pp__hint {\r
  margin: 10px 0 0;\r
  color: var(--pp-muted);\r
  font-size: 13px;\r
  line-height: 1.45;\r
}\r
.cg-pp__empty {\r
  margin: 0;\r
  padding: 24px 18px;\r
  border: 1px dashed var(--pp-border);\r
  border-radius: 16px;\r
  color: var(--pp-muted);\r
  font-size: 15px;\r
}\r
.cg-pp__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  margin: -1px;\r
  padding: 0;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
  border: 0;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-pp__play,\r
  .cg-pp__dot,\r
  .cg-pp__ghost,\r
  .cg-pp__btn,\r
  .cg-pp__select,\r
  .cg-pp__follow,\r
  .cg-pp__chap,\r
  .cg-pp__chap::before,\r
  .cg-pp__chap-n,\r
  .cg-pp__line-btn {\r
    transition: none;\r
  }\r
  .cg-pp__play:hover:not(:disabled) {\r
    transform: none;\r
  }\r
  .cg-pp__btn:hover:not(:disabled),\r
  .cg-pp__follow:hover,\r
  .cg-pp__select:hover:not(:disabled) {\r
    transform: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-pp__glow,\r
  .cg-pp__rings,\r
  .cg-pp__art::after,\r
  .cg-pp__art::before {\r
    display: none;\r
  }\r
  .cg-pp__deck,\r
  .cg-pp__box,\r
  .cg-pp__cover,\r
  .cg-pp__note,\r
  .cg-pp__eyebrow {\r
    border-color: CanvasText;\r
  }\r
  .cg-pp__cover {\r
    border: 1px solid CanvasText;\r
    box-shadow: none;\r
  }\r
  .cg-pp__wave {\r
    background: Canvas;\r
    box-shadow: none;\r
    border: 1px solid CanvasText;\r
  }\r
  .cg-pp__chap-n {\r
    border: 1px solid ButtonText;\r
    background: Canvas;\r
  }\r
  .cg-pp__chap[aria-current='true'] .cg-pp__chap-n {\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-pp__speaker {\r
    border: 1px solid ButtonText;\r
    background: Canvas;\r
    color: CanvasText;\r
  }\r
  .cg-pp__play {\r
    border: 2px solid ButtonText;\r
  }\r
  .cg-pp__btn,\r
  .cg-pp__select,\r
  .cg-pp__follow {\r
    border-color: ButtonText;\r
  }\r
  .cg-pp__svg,\r
  .cg-pp__tick,\r
  .cg-pp__head-line,\r
  .cg-pp__dot,\r
  .cg-pp__chap::before,\r
  .cg-pp__line-btn::before,\r
  .cg-pp__follow-box {\r
    forced-color-adjust: none;\r
  }\r
  .cg-pp__layer--base {\r
    fill: GrayText;\r
  }\r
  .cg-pp__layer--played {\r
    fill: Highlight;\r
    filter: none;\r
  }\r
  .cg-pp__tick,\r
  .cg-pp__head-line::before,\r
  .cg-pp__head-line::after,\r
  .cg-pp__chap::before,\r
  .cg-pp__line-btn::before {\r
    background: CanvasText;\r
  }\r
  .cg-pp__head-line::after {\r
    box-shadow: 0 0 0 3px Canvas;\r
  }\r
  .cg-pp[data-playing] .cg-pp__dot {\r
    border-color: CanvasText;\r
    background: CanvasText;\r
  }\r
  .cg-pp__follow-box {\r
    border-color: ButtonText;\r
  }\r
  .cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box {\r
    border-color: ButtonText;\r
    background: ButtonText;\r
  }\r
  .cg-pp__follow[aria-pressed='true'] .cg-pp__follow-box::after {\r
    border-color: ButtonFace;\r
  }\r
  .cg-pp__line-btn[aria-current='true'],\r
  .cg-pp__chap[aria-current='true'] {\r
    outline: 2px solid Highlight;\r
    outline-offset: -2px;\r
  }\r
  .cg-pp__ghost-time {\r
    border: 1px solid CanvasText;\r
  }\r
}\r
`;export{e as default};