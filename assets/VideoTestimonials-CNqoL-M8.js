var e=`.cg-vt {\r
  --vt-accent: var(--cg-accent, var(--vt-accent-prop, #f26be8));\r
  --vt-on-accent: var(--cg-accent-text, var(--cg-ink, #1d0a1b));\r
  --vt-film: #0d080e;\r
  --vt-film-fg: #f8eef6;\r
  --vt-film-muted: #bfaebd;\r
  --vt-ease: cubic-bezier(0.2, 0.8, 0.2, 1);\r
  --vt-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  --vt-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  position: relative;\r
  isolation: isolate;\r
  overflow: clip;\r
  display: grid;\r
  align-content: center;\r
  box-sizing: border-box;\r
  width: 100%;\r
  padding: clamp(48px, 8vw, 112px) clamp(16px, 5vw, 64px);\r
  background: var(--vt-bg);\r
  color: var(--vt-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-vt[data-theme='dark'] {\r
  --vt-bg: var(--cg-bg, #0f0a10);\r
  --vt-fg: var(--cg-fg, #f8eef6);\r
  --vt-muted: var(--cg-muted, #b7a3b3);\r
  --vt-card: var(--cg-card, #1a121b);\r
  --vt-card-fg: var(--cg-card-fg, var(--vt-fg));\r
  --vt-border: var(--cg-border, #3b2a3a);\r
  --vt-mark: var(--vt-accent);\r
  --vt-focus: var(--cg-focus, var(--vt-accent));\r
  --vt-shadow: 0 50px 120px -40px rgb(0 0 0 / 0.8);\r
}\r
.cg-vt[data-theme='light'] {\r
  --vt-bg: var(--cg-bg, #fbf6f9);\r
  --vt-fg: var(--cg-fg, #1f1020);\r
  --vt-muted: var(--cg-muted, #6c5869);\r
  --vt-card: var(--cg-card, #ffffff);\r
  --vt-card-fg: var(--cg-card-fg, var(--vt-fg));\r
  --vt-border: var(--cg-border, #ead8e6);\r
  --vt-mark: color-mix(in oklab, var(--vt-accent) 55%, #000);\r
  --vt-focus: var(--cg-focus, var(--vt-mark));\r
  --vt-shadow: 0 50px 120px -50px rgb(40 10 36 / 0.45);\r
}\r
.cg-vt *,\r
.cg-vt *::before,\r
.cg-vt *::after {\r
  box-sizing: border-box;\r
}\r
\r
/* Decoration: a soft fuchsia projector glow in two corners */\r
.cg-vt__glow {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  pointer-events: none;\r
  background:\r
    radial-gradient(48% 40% at 88% 0%, color-mix(in oklab, var(--vt-accent) 18%, transparent), transparent 70%),\r
    radial-gradient(40% 36% at 0% 100%, color-mix(in oklab, var(--vt-accent) 10%, transparent), transparent 70%);\r
}\r
.cg-vt[data-decoration='none'] .cg-vt__glow {\r
  display: none;\r
}\r
\r
.cg-vt__inner {\r
  width: 100%;\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  container-type: inline-size;\r
}\r
\r
/* Heading */\r
.cg-vt__head {\r
  display: grid;\r
  gap: 24px;\r
  margin-bottom: clamp(32px, 5cqi, 64px);\r
}\r
@container (min-width: 760px) {\r
  .cg-vt__head {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
    align-items: end;\r
  }\r
}\r
.cg-vt__intro {\r
  min-width: 0;\r
}\r
.cg-vt__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin: 0 0 18px;\r
  color: var(--vt-muted);\r
  font: 600 12px/1.3 var(--vt-mono);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-vt__eyebrow::before {\r
  content: '';\r
  flex: none;\r
  width: 9px;\r
  height: 9px;\r
  border-radius: 50%;\r
  background: var(--vt-mark);\r
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--vt-accent) 22%, transparent);\r
}\r
.cg-vt__title {\r
  margin: 0;\r
  max-width: 16ch;\r
  font-family: var(--vt-display);\r
  font-size: clamp(34px, 6.4cqi, 78px);\r
  font-weight: 700;\r
  line-height: 1;\r
  letter-spacing: -0.035em;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-vt__text {\r
  max-width: 52ch;\r
  margin: 20px 0 0;\r
  color: var(--vt-muted);\r
  font-size: clamp(16px, 2cqi, 18px);\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
.cg-vt__count {\r
  display: grid;\r
  gap: 4px;\r
  margin: 0;\r
  padding-left: 16px;\r
  border-left: 2px solid var(--vt-mark);\r
}\r
.cg-vt__count-n {\r
  font-family: var(--vt-display);\r
  font-size: 24px;\r
  font-weight: 650;\r
  letter-spacing: -0.02em;\r
}\r
.cg-vt__count-v {\r
  color: var(--vt-muted);\r
  font-size: 14px;\r
}\r
\r
/* The wall: portrait film frames, every other one dropped half a step */\r
.cg-vt__wall {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 228px), 1fr));\r
  gap: 40px clamp(16px, 2.4cqi, 28px);\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
@container (min-width: 520px) {\r
  .cg-vt__wall {\r
    row-gap: 56px;\r
    padding-bottom: 32px;\r
  }\r
  .cg-vt__item:nth-child(even) {\r
    transform: translateY(32px);\r
  }\r
}\r
.cg-vt__item {\r
  min-width: 0;\r
}\r
.cg-vt__tile {\r
  display: grid;\r
  gap: 16px;\r
  min-width: 0;\r
}\r
\r
.cg-vt__poster {\r
  --vt-chip-bg: var(--vt-film);\r
  --vt-chip-fg: var(--vt-film-fg);\r
  --vt-perf: rgb(255 255 255 / 0.16);\r
  position: relative;\r
  display: block;\r
  width: 100%;\r
  aspect-ratio: 4 / 5;\r
  margin: 0;\r
  padding: 0;\r
  overflow: clip;\r
  container-type: inline-size;\r
  border: 1px solid transparent;\r
  border-radius: 18px;\r
  background: var(--vt-film);\r
  color: var(--vt-film-fg);\r
  font: inherit;\r
  text-align: left;\r
  transition: transform 0.45s var(--vt-ease), opacity 0.2s ease;\r
}\r
button.cg-vt__poster {\r
  cursor: pointer;\r
}\r
button.cg-vt__poster:hover {\r
  transform: translateY(-4px);\r
}\r
button.cg-vt__poster:focus-visible {\r
  outline: 3px solid var(--vt-focus);\r
  outline-offset: 4px;\r
}\r
.cg-vt__poster[data-lifted] {\r
  opacity: 0;\r
}\r
\r
/* Poster art (also used by the player stage) */\r
.cg-vt__art {\r
  position: absolute;\r
  inset: 0;\r
  display: block;\r
  background:\r
    radial-gradient(110% 75% at 18% 8%, color-mix(in oklab, var(--vt-accent) 62%, transparent), transparent 62%),\r
    linear-gradient(165deg, color-mix(in oklab, var(--vt-accent) 30%, #1b0c1c), var(--vt-film) 78%);\r
  transition: transform 0.7s var(--vt-ease);\r
}\r
.cg-vt__art[data-tone='1'] {\r
  background:\r
    radial-gradient(90% 70% at 92% 88%, color-mix(in oklab, var(--vt-accent) 58%, transparent), transparent 66%),\r
    linear-gradient(200deg, #2a1230, var(--vt-film) 80%);\r
}\r
.cg-vt__art[data-tone='2'] {\r
  background:\r
    radial-gradient(70% 50% at 50% 34%, color-mix(in oklab, var(--vt-accent) 45%, #ffe3c4), transparent 72%),\r
    linear-gradient(180deg, #1c0e1d, var(--vt-film));\r
}\r
.cg-vt__art[data-tone='3'] {\r
  background:\r
    linear-gradient(120deg, transparent 38%, color-mix(in oklab, var(--vt-accent) 40%, transparent) 50%, transparent 62%),\r
    linear-gradient(160deg, #301633, var(--vt-film) 70%);\r
}\r
.cg-vt__art[data-tone='4'] {\r
  background:\r
    radial-gradient(120% 60% at 0% 100%, color-mix(in oklab, var(--vt-accent) 52%, #ffb38a), transparent 60%),\r
    linear-gradient(20deg, #24102a, var(--vt-film) 72%);\r
}\r
.cg-vt[data-decoration='none'] .cg-vt__art {\r
  background: color-mix(in oklab, var(--vt-accent) 16%, var(--vt-film));\r
}\r
button.cg-vt__poster:hover .cg-vt__art {\r
  transform: scale(1.05);\r
}\r
.cg-vt__img {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
.cg-vt__mono {\r
  position: absolute;\r
  left: 9%;\r
  top: 16%;\r
  color: transparent;\r
  font-family: var(--vt-display);\r
  font-size: 44cqi;\r
  font-weight: 800;\r
  line-height: 0.9;\r
  letter-spacing: -0.06em;\r
  -webkit-text-stroke: 1.5px rgb(255 255 255 / 0.5);\r
  white-space: nowrap;\r
}\r
\r
/* Sprocket marks down both edges */\r
.cg-vt__perf {\r
  position: absolute;\r
  inset: 0;\r
  pointer-events: none;\r
  background-image:\r
    repeating-linear-gradient(to bottom, var(--vt-perf) 0 7px, transparent 7px 16px),\r
    repeating-linear-gradient(to bottom, var(--vt-perf) 0 7px, transparent 7px 16px);\r
  background-size: 5px 100%, 5px 100%;\r
  background-position: 6px 0, calc(100% - 6px) 0;\r
  background-repeat: no-repeat;\r
}\r
.cg-vt[data-decoration='none'] .cg-vt__perf {\r
  display: none;\r
}\r
\r
.cg-vt__tags {\r
  position: absolute;\r
  top: 14px;\r
  left: 20px;\r
  right: 20px;\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 6px;\r
}\r
.cg-vt__code,\r
.cg-vt__tag {\r
  padding: 4px 8px;\r
  border-radius: 6px;\r
  background: var(--vt-chip-bg);\r
  color: var(--vt-chip-fg);\r
  font: 600 11px/1.3 var(--vt-mono);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-vt__tag {\r
  border: 1px dashed var(--vt-mark);\r
}\r
\r
/* Decorative poster text is drawn by CSS so it stays out of the button's accessible name */\r
.cg-vt__pt::before {\r
  content: attr(data-t);\r
}\r
\r
.cg-vt__play {\r
  position: absolute;\r
  left: 20px;\r
  right: 20px;\r
  bottom: 18px;\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 10px;\r
}\r
.cg-vt__disc {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 52px;\r
  height: 52px;\r
  border-radius: 50%;\r
  background: var(--vt-accent);\r
  color: var(--vt-on-accent);\r
  box-shadow: 0 0 0 6px color-mix(in oklab, var(--vt-accent) 24%, transparent);\r
  transition: transform 0.35s var(--vt-ease);\r
}\r
.cg-vt__disc svg {\r
  margin-left: 3px;\r
}\r
button.cg-vt__poster:hover .cg-vt__disc {\r
  transform: scale(1.08);\r
}\r
.cg-vt__play-text {\r
  padding: 6px 10px;\r
  border-radius: 8px;\r
  background: var(--vt-film);\r
  color: var(--vt-film-fg);\r
  font-size: 14px;\r
  font-weight: 650;\r
}\r
.cg-vt__dur {\r
  color: var(--vt-film-muted);\r
  font-weight: 500;\r
}\r
\r
/* Quote card: an item with no video */\r
.cg-vt__card {\r
  --vt-chip-bg: color-mix(in oklab, var(--vt-card-fg) 8%, var(--vt-card));\r
  --vt-chip-fg: var(--vt-card-fg);\r
  --vt-perf: color-mix(in oklab, var(--vt-card-fg) 14%, transparent);\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: flex-end;\r
  padding: 64px 24px 26px;\r
  border-color: var(--vt-border);\r
  background:\r
    radial-gradient(80% 60% at 100% 0%, color-mix(in oklab, var(--vt-accent) 14%, transparent), transparent 70%),\r
    var(--vt-card);\r
  color: var(--vt-card-fg);\r
}\r
.cg-vt__card[data-tone='1'],\r
.cg-vt__card[data-tone='3'] {\r
  background:\r
    radial-gradient(80% 60% at 0% 100%, color-mix(in oklab, var(--vt-accent) 12%, transparent), transparent 70%),\r
    var(--vt-card);\r
}\r
.cg-vt[data-decoration='none'] .cg-vt__card {\r
  background: var(--vt-card);\r
}\r
.cg-vt__mark {\r
  display: block;\r
  height: 0.5em;\r
  color: var(--vt-mark);\r
  font-family: Georgia, 'Times New Roman', serif;\r
  font-size: 88px;\r
  line-height: 0.9;\r
}\r
.cg-vt__card-quote {\r
  margin: 12px 0 0;\r
}\r
.cg-vt__card-quote p {\r
  margin: 0;\r
  font-family: var(--vt-display);\r
  font-size: clamp(18px, 8cqi, 22px);\r
  font-weight: 550;\r
  line-height: 1.35;\r
  letter-spacing: -0.01em;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Text under the frame */\r
.cg-vt__meta {\r
  display: grid;\r
  gap: 4px;\r
  min-width: 0;\r
  padding: 0 4px;\r
}\r
.cg-vt__quote {\r
  margin: 0 0 8px;\r
}\r
.cg-vt__quote p {\r
  margin: 0;\r
  font-family: var(--vt-display);\r
  font-size: 17px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-vt__name {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 10px;\r
  margin: 0;\r
  font-size: 15px;\r
  font-weight: 650;\r
  overflow-wrap: anywhere;\r
}\r
.cg-vt__name::before {\r
  content: '';\r
  flex: none;\r
  width: 18px;\r
  height: 2px;\r
  align-self: center;\r
  background: var(--vt-mark);\r
}\r
.cg-vt__role {\r
  margin: 0;\r
  color: var(--vt-muted);\r
  font-size: 14px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-vt__meta .cg-vt__role {\r
  padding-left: 28px;\r
}\r
.cg-vt__details {\r
  margin-top: 4px;\r
}\r
.cg-vt__summary {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-height: 44px;\r
  padding: 0 4px;\r
  border-radius: 8px;\r
  font-size: 14px;\r
  font-weight: 600;\r
  text-decoration: underline;\r
  text-decoration-color: var(--vt-mark);\r
  text-decoration-thickness: 2px;\r
  text-underline-offset: 5px;\r
  list-style: none;\r
  cursor: pointer;\r
}\r
.cg-vt__summary::-webkit-details-marker {\r
  display: none;\r
}\r
.cg-vt__summary::after {\r
  content: '+';\r
  font-family: var(--vt-mono);\r
  transition: transform 0.25s var(--vt-ease);\r
}\r
.cg-vt__details[open] .cg-vt__summary::after {\r
  transform: rotate(45deg);\r
}\r
.cg-vt__summary:focus-visible {\r
  outline: 3px solid var(--vt-focus);\r
  outline-offset: 2px;\r
}\r
.cg-vt__transcript-text {\r
  margin: 4px 0 0;\r
  color: var(--vt-muted);\r
  font-size: 15px;\r
  line-height: 1.6;\r
  white-space: pre-line;\r
  overflow-wrap: anywhere;\r
}\r
\r
.cg-vt__empty {\r
  margin: 0;\r
  padding: 48px 24px;\r
  border: 1px dashed var(--vt-border);\r
  border-radius: 18px;\r
  color: var(--vt-muted);\r
  text-align: center;\r
}\r
\r
/* The player */\r
.cg-vt__dialog {\r
  position: fixed;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  max-width: none;\r
  max-height: none;\r
  margin: 0;\r
  padding: clamp(12px, 3vw, 40px);\r
  overflow: auto;\r
  overscroll-behavior: contain;\r
  border: 0;\r
  background: transparent;\r
  color: var(--vt-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
}\r
.cg-vt__dialog[open] {\r
  display: grid;\r
  place-items: center;\r
}\r
.cg-vt__dialog::backdrop {\r
  background: transparent;\r
}\r
.cg-vt__scrim {\r
  position: fixed;\r
  inset: 0;\r
  background: rgb(10 5 11 / 0.84);\r
  backdrop-filter: blur(6px);\r
}\r
.cg-vt__panel {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: 18px 32px;\r
  isolation: isolate;\r
  width: min(1080px, 100%);\r
  padding: clamp(14px, 2.4vw, 28px);\r
  color: var(--vt-card-fg);\r
}\r
.cg-vt__sheet {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border: 1px solid var(--vt-border);\r
  border-radius: 26px;\r
  background: var(--vt-card);\r
  box-shadow: var(--vt-shadow);\r
}\r
@media (min-width: 820px) {\r
  .cg-vt__panel {\r
    grid-template-columns: auto minmax(0, 1fr);\r
  }\r
  .cg-vt__bar {\r
    grid-column: 1 / -1;\r
  }\r
}\r
.cg-vt__bar {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 8px 16px;\r
}\r
.cg-vt__bar-code {\r
  --vt-chip-bg: transparent;\r
  --vt-chip-fg: var(--vt-card-fg);\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  color: var(--vt-muted);\r
  font: 600 12px/1.3 var(--vt-mono);\r
  letter-spacing: 0.14em;\r
}\r
.cg-vt__stage {\r
  position: relative;\r
  justify-self: center;\r
  width: min(100%, 520px, calc((100dvh - 160px) * 0.8));\r
  min-width: min(100%, 240px);\r
  aspect-ratio: 4 / 5;\r
  overflow: clip;\r
  container-type: inline-size;\r
  border-radius: 18px;\r
  background: var(--vt-film);\r
  color: var(--vt-film-fg);\r
  transform-origin: 0 0;\r
}\r
@media (min-width: 820px) {\r
  .cg-vt__stage {\r
    width: min(460px, 44vw, calc((100dvh - 160px) * 0.8));\r
  }\r
}\r
.cg-vt__video {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: contain;\r
  background: transparent;\r
}\r
.cg-vt__stage[data-ready] .cg-vt__video {\r
  background: var(--vt-film);\r
}\r
.cg-vt__error {\r
  position: absolute;\r
  left: 14px;\r
  right: 14px;\r
  bottom: 14px;\r
  margin: 0;\r
  padding: 12px 14px;\r
  border: 1px solid var(--vt-accent);\r
  border-radius: 12px;\r
  background: var(--vt-film);\r
  color: var(--vt-film-fg);\r
  font-size: 15px;\r
  line-height: 1.45;\r
}\r
.cg-vt__aside {\r
  display: grid;\r
  align-content: start;\r
  gap: 10px;\r
  min-width: 0;\r
}\r
.cg-vt__d-name {\r
  margin: 0;\r
  font-family: var(--vt-display);\r
  font-size: clamp(26px, 3.4vw, 40px);\r
  font-weight: 700;\r
  line-height: 1.05;\r
  letter-spacing: -0.03em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-vt__d-quote {\r
  margin: 10px 0 0;\r
  padding-left: 16px;\r
  border-left: 3px solid var(--vt-mark);\r
}\r
.cg-vt__d-quote p {\r
  margin: 0;\r
  font-family: var(--vt-display);\r
  font-size: clamp(19px, 2vw, 24px);\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-vt__tools {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px;\r
  margin-top: 8px;\r
}\r
.cg-vt__nav {\r
  display: inline-flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
}\r
.cg-vt__note {\r
  flex: 1 1 16em;\r
  margin: 0;\r
  color: var(--vt-muted);\r
  font-size: 14px;\r
  line-height: 1.45;\r
}\r
.cg-vt__btn {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 16px;\r
  border: 1px solid color-mix(in oklab, var(--vt-card-fg) 46%, var(--vt-card));\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--vt-card-fg);\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  transition: background-color 0.2s ease, border-color 0.2s ease;\r
}\r
.cg-vt__btn:hover {\r
  background: color-mix(in oklab, var(--vt-card-fg) 8%, var(--vt-card));\r
}\r
.cg-vt__btn:focus-visible {\r
  outline: 3px solid var(--vt-focus);\r
  outline-offset: 2px;\r
}\r
.cg-vt__btn:disabled {\r
  opacity: 0.55;\r
  cursor: not-allowed;\r
}\r
.cg-vt__cc[aria-pressed='true'] {\r
  border-color: var(--vt-accent);\r
  background: var(--vt-accent);\r
  color: var(--vt-on-accent);\r
}\r
.cg-vt__cc-icon {\r
  padding: 1px 4px;\r
  border: 1.5px solid currentColor;\r
  border-radius: 4px;\r
  font: 700 10px/1.2 var(--vt-mono);\r
}\r
.cg-vt__transcript {\r
  margin-top: 8px;\r
  padding-top: 14px;\r
  border-top: 1px solid var(--vt-border);\r
}\r
.cg-vt__label {\r
  margin: 0;\r
  color: var(--vt-muted);\r
  font: 600 11px/1.3 var(--vt-mono);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-vt__aside .cg-vt__transcript-text {\r
  font-size: 16px;\r
}\r
.cg-vt__sr {\r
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
  .cg-vt__poster,\r
  .cg-vt__art,\r
  .cg-vt__disc,\r
  .cg-vt__btn,\r
  .cg-vt__summary::after {\r
    transition: none;\r
  }\r
  button.cg-vt__poster:hover,\r
  button.cg-vt__poster:hover .cg-vt__art,\r
  button.cg-vt__poster:hover .cg-vt__disc {\r
    transform: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-vt__glow,\r
  .cg-vt__perf,\r
  .cg-vt__mono {\r
    display: none;\r
  }\r
  .cg-vt__poster {\r
    border-color: CanvasText;\r
  }\r
  button.cg-vt__poster {\r
    border-color: ButtonText;\r
  }\r
  .cg-vt__eyebrow::before,\r
  .cg-vt__name::before {\r
    forced-color-adjust: none;\r
    background: CanvasText;\r
  }\r
  .cg-vt__count,\r
  .cg-vt__d-quote,\r
  .cg-vt__tag,\r
  .cg-vt__error {\r
    border-color: CanvasText;\r
  }\r
  .cg-vt__disc {\r
    border: 2px solid ButtonText;\r
  }\r
  .cg-vt__btn {\r
    border-color: ButtonText;\r
  }\r
  .cg-vt__cc[aria-pressed='true'] {\r
    border-width: 3px;\r
  }\r
  .cg-vt__sheet {\r
    border-color: CanvasText;\r
  }\r
  .cg-vt__scrim {\r
    backdrop-filter: none;\r
  }\r
}\r
`;export{e as default};