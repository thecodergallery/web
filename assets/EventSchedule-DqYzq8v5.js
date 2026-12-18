var e=`.cg-evs {\r
  --evs-accent: var(--cg-accent, var(--evs-accent-prop, #7c86ff));\r
  --evs-focus: var(--cg-focus, var(--evs-strong));\r
  --evs-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  --evs-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  --evs-tone: var(--evs-accent);\r
  --evs-glow: color-mix(in oklab, var(--evs-accent) 70%, transparent);\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  container-type: inline-size;\r
  isolation: isolate;\r
  padding: clamp(20px, 4.5vw, 56px);\r
  border: 1px solid var(--evs-border);\r
  border-radius: 28px;\r
  background: var(--evs-bg);\r
  color: var(--evs-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-evs[data-theme='dark'] {\r
  --evs-bg: var(--cg-bg, #0d0e1a);\r
  --evs-fg: var(--cg-fg, #eceefe);\r
  --evs-card: var(--cg-card, #151730);\r
  --evs-card-fg: var(--cg-card-fg, var(--cg-fg, #eceefe));\r
  --evs-muted: var(--cg-muted, #a3a8c9);\r
  --evs-border: var(--cg-border, #262a4a);\r
  --evs-control: #6c72aa;\r
  --evs-strong: var(--cg-accent-text, var(--evs-accent));\r
  --evs-fill: var(--evs-accent);\r
  --evs-on-fill: var(--cg-ink, #0d0e1a);\r
  --evs-warn: #f7c948;\r
  --evs-t0: var(--evs-accent);\r
  --evs-t1: #f7c948;\r
  --evs-t2: #5fd4c4;\r
  --evs-t3: #ff8a9a;\r
  --evs-t4: #b7e36b;\r
  --evs-t5: #d9a6ff;\r
}\r
.cg-evs[data-theme='light'] {\r
  --evs-bg: var(--cg-bg, #f7f7fc);\r
  --evs-fg: var(--cg-fg, #14162b);\r
  --evs-card: var(--cg-card, #ffffff);\r
  --evs-card-fg: var(--cg-card-fg, var(--cg-fg, #14162b));\r
  --evs-muted: var(--cg-muted, #55597a);\r
  --evs-border: var(--cg-border, #dcdff0);\r
  --evs-control: #7d82aa;\r
  --evs-strong: var(--cg-accent-text, color-mix(in oklab, var(--evs-accent) 60%, #10125a));\r
  --evs-fill: var(--evs-strong);\r
  --evs-on-fill: var(--cg-paper, #ffffff);\r
  --evs-warn: #8a6100;\r
  --evs-t0: var(--evs-strong);\r
  --evs-t1: #8a6100;\r
  --evs-t2: #0f7c6e;\r
  --evs-t3: #c2334d;\r
  --evs-t4: #4f7a12;\r
  --evs-t5: #8a3fc4;\r
}\r
.cg-evs [data-tone='0'] {\r
  --evs-tone: var(--evs-t0);\r
}\r
.cg-evs [data-tone='1'] {\r
  --evs-tone: var(--evs-t1);\r
}\r
.cg-evs [data-tone='2'] {\r
  --evs-tone: var(--evs-t2);\r
}\r
.cg-evs [data-tone='3'] {\r
  --evs-tone: var(--evs-t3);\r
}\r
.cg-evs [data-tone='4'] {\r
  --evs-tone: var(--evs-t4);\r
}\r
.cg-evs [data-tone='5'] {\r
  --evs-tone: var(--evs-t5);\r
}\r
.cg-evs::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    radial-gradient(55% 360px at 100% 0%, color-mix(in oklab, var(--evs-accent) 24%, transparent), transparent 70%),\r
    radial-gradient(40% 260px at 0% 100%, color-mix(in oklab, var(--evs-accent) 10%, transparent), transparent 70%);\r
  pointer-events: none;\r
}\r
.cg-evs[data-decoration='none'] {\r
  --evs-glow: transparent;\r
}\r
.cg-evs[data-decoration='none']::before {\r
  display: none;\r
}\r
.cg-evs button {\r
  font-family: inherit;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
.cg-evs button:focus-visible,\r
.cg-evs__panel:focus-visible {\r
  outline: 2px solid var(--evs-focus);\r
  outline-offset: 2px;\r
}\r
\r
/* Heading */\r
.cg-evs__head {\r
  display: grid;\r
  gap: 12px;\r
  max-width: 760px;\r
  margin-bottom: 28px;\r
}\r
.cg-evs__kicker {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 12px;\r
}\r
.cg-evs__eyebrow {\r
  color: var(--evs-strong);\r
  font: 600 12px/1.3 var(--evs-mono);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-evs__note {\r
  padding: 3px 10px;\r
  border: 1px solid var(--evs-border);\r
  border-radius: 999px;\r
  color: var(--evs-muted);\r
  font-size: 12px;\r
  line-height: 1.4;\r
}\r
.cg-evs__title {\r
  margin: 0;\r
  font-family: var(--evs-display);\r
  font-size: clamp(32px, 6.2cqi, 64px);\r
  font-weight: 700;\r
  line-height: 1.02;\r
  letter-spacing: -0.03em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-evs__text {\r
  margin: 0;\r
  max-width: 60ch;\r
  color: var(--evs-muted);\r
  font-size: 16px;\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Day tabs: ticket stubs */\r
.cg-evs__days {\r
  display: flex;\r
  gap: 10px;\r
  margin: 0 -4px 18px;\r
  padding: 6px 4px 10px;\r
  overflow-x: auto;\r
  contain: inline-size;\r
  scrollbar-width: thin;\r
}\r
.cg-evs__day {\r
  flex: none;\r
  min-width: 96px;\r
  min-height: 44px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 14px;\r
  background: none;\r
  color: var(--evs-card-fg);\r
  cursor: pointer;\r
}\r
.cg-evs__ticket {\r
  display: grid;\r
  justify-items: start;\r
  gap: 1px;\r
  height: 100%;\r
  box-sizing: border-box;\r
  padding: 12px 20px 12px 18px;\r
  border-radius: 14px;\r
  background: var(--evs-card);\r
  box-shadow: inset 0 -3px 0 var(--evs-border);\r
  text-align: left;\r
  -webkit-mask:\r
    radial-gradient(circle 7px at 0 50%, #0000 96%, #000) left / 51% 100% no-repeat,\r
    radial-gradient(circle 7px at 100% 50%, #0000 96%, #000) right / 51% 100% no-repeat;\r
  mask:\r
    radial-gradient(circle 7px at 0 50%, #0000 96%, #000) left / 51% 100% no-repeat,\r
    radial-gradient(circle 7px at 100% 50%, #0000 96%, #000) right / 51% 100% no-repeat;\r
  transition: background-color 0.2s, transform 0.25s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-evs__day:hover .cg-evs__ticket {\r
  background: color-mix(in oklab, var(--evs-accent) 14%, var(--evs-card));\r
}\r
.cg-evs__day[aria-selected='true'] .cg-evs__ticket {\r
  box-shadow: none;\r
  background: var(--evs-fill);\r
  color: var(--evs-on-fill);\r
  transform: translateY(-3px);\r
}\r
.cg-evs__wd {\r
  font: 600 12px/1.3 var(--evs-mono);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-evs__dn {\r
  font-family: var(--evs-display);\r
  font-size: 34px;\r
  font-weight: 700;\r
  line-height: 1;\r
  letter-spacing: -0.03em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-evs__mo {\r
  font-size: 13px;\r
  font-weight: 600;\r
}\r
.cg-evs__dl {\r
  margin-top: 4px;\r
  color: var(--evs-muted);\r
  font-size: 12px;\r
}\r
.cg-evs__dstar {\r
  color: var(--evs-strong);\r
  font: 600 11.5px/1.3 var(--evs-mono);\r
}\r
.cg-evs__day[aria-selected='true'] .cg-evs__dl,\r
.cg-evs__day[aria-selected='true'] .cg-evs__dstar {\r
  color: inherit;\r
}\r
\r
/* Filters */\r
.cg-evs__tools {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px 16px;\r
  margin-bottom: 24px;\r
  padding-bottom: 20px;\r
  border-bottom: 1px solid var(--evs-border);\r
}\r
.cg-evs__chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
.cg-evs__chip,\r
.cg-evs__mine {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  box-sizing: border-box;\r
  min-height: 44px;\r
  max-width: 100%;\r
  padding: 0 16px;\r
  border: 1px solid var(--evs-control);\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--evs-fg);\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1.2;\r
  text-align: left;\r
  overflow-wrap: anywhere;\r
  cursor: pointer;\r
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;\r
}\r
.cg-evs__chip .cg-evs__glyph {\r
  flex: none;\r
  color: var(--evs-tone);\r
}\r
.cg-evs__chip:hover,\r
.cg-evs__mine:hover {\r
  border-color: var(--evs-strong);\r
}\r
.cg-evs__chip[aria-pressed='true'],\r
.cg-evs__mine[aria-pressed='true'] {\r
  border-color: var(--evs-fill);\r
  background: var(--evs-fill);\r
  color: var(--evs-on-fill);\r
}\r
.cg-evs__chip[aria-pressed='true'] .cg-evs__glyph {\r
  color: inherit;\r
}\r
.cg-evs__mine .cg-evs__star {\r
  flex: none;\r
  width: 18px;\r
  height: 18px;\r
}\r
.cg-evs__mine[aria-pressed='true'] .cg-evs__star path {\r
  fill: currentColor;\r
}\r
.cg-evs__count {\r
  display: inline-grid;\r
  place-items: center;\r
  min-width: 24px;\r
  height: 24px;\r
  padding: 0 6px;\r
  box-sizing: border-box;\r
  border-radius: 999px;\r
  background: color-mix(in oklab, currentColor 16%, transparent);\r
  font: 700 12.5px/1 var(--evs-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
/* Day panel */\r
.cg-evs__panel {\r
  min-width: 0;\r
  border-radius: 12px;\r
}\r
.cg-evs__dayhead {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  gap: 4px 14px;\r
  margin: 0 0 6px;\r
  font-family: var(--evs-display);\r
  font-size: 22px;\r
  font-weight: 650;\r
  line-height: 1.25;\r
  letter-spacing: -0.01em;\r
}\r
.cg-evs__dayhead span {\r
  color: var(--evs-muted);\r
  font: 500 13px/1.4 var(--evs-mono);\r
  letter-spacing: 0;\r
}\r
.cg-evs__slots {\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-evs__slot {\r
  display: grid;\r
  grid-template-columns: 96px minmax(0, 1fr);\r
  gap: 20px;\r
  padding: 18px 0;\r
  border-top: 1px solid var(--evs-border);\r
}\r
.cg-evs__slot-wrap:first-child .cg-evs__slot {\r
  border-top: 0;\r
}\r
.cg-evs__at {\r
  display: grid;\r
  align-content: start;\r
  gap: 4px;\r
  margin: 0;\r
  padding-top: 4px;\r
}\r
.cg-evs__at time {\r
  font-family: var(--evs-display);\r
  font-size: 26px;\r
  font-weight: 650;\r
  line-height: 1;\r
  letter-spacing: -0.02em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-evs__at span {\r
  color: var(--evs-muted);\r
  font: 500 12px/1.3 var(--evs-mono);\r
}\r
.cg-evs__list {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));\r
  gap: 12px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
  min-width: 0;\r
}\r
\r
/* Session ticket */\r
.cg-evs__session {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) 80px;\r
  min-width: 0;\r
  overflow: clip;\r
  border: 1px solid var(--evs-border);\r
  border-left: 4px solid var(--evs-tone);\r
  border-radius: 16px;\r
  background: var(--evs-card);\r
  color: var(--evs-card-fg);\r
  transition: border-color 0.25s, box-shadow 0.25s;\r
}\r
.cg-evs__session[data-starred] {\r
  border-color: color-mix(in oklab, var(--evs-accent) 60%, var(--evs-border));\r
  border-left-color: var(--evs-tone);\r
  box-shadow: 0 14px 34px -22px var(--evs-glow);\r
}\r
.cg-evs__session[data-live] {\r
  outline: 2px solid var(--evs-fill);\r
  outline-offset: 1px;\r
}\r
.cg-evs__body {\r
  display: grid;\r
  align-content: start;\r
  gap: 9px;\r
  min-width: 0;\r
  padding: 16px 16px 16px 18px;\r
}\r
.cg-evs__meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 12px;\r
  margin: 0;\r
  color: var(--evs-muted);\r
  font: 500 12.5px/1.4 var(--evs-mono);\r
}\r
.cg-evs__track {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  color: var(--evs-card-fg);\r
  font: 650 12.5px/1.3 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  overflow-wrap: anywhere;\r
}\r
.cg-evs__track .cg-evs__glyph {\r
  flex: none;\r
  color: var(--evs-tone);\r
}\r
.cg-evs__room {\r
  overflow-wrap: anywhere;\r
}\r
.cg-evs__live,\r
.cg-evs__ended {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 2px 9px;\r
  border-radius: 999px;\r
  font: 700 11px/1.4 var(--evs-mono);\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
}\r
.cg-evs__live {\r
  background: var(--evs-fill);\r
  color: var(--evs-on-fill);\r
}\r
.cg-evs__live::before {\r
  content: '';\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: currentColor;\r
}\r
.cg-evs__ended {\r
  border: 1px dashed var(--evs-muted);\r
}\r
.cg-evs__name {\r
  margin: 0;\r
  font-family: var(--evs-display);\r
  font-size: 17.5px;\r
  font-weight: 640;\r
  line-height: 1.3;\r
  letter-spacing: -0.01em;\r
  overflow-wrap: anywhere;\r
  text-wrap: pretty;\r
}\r
.cg-evs__people {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px 16px;\r
  margin: 2px 0 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-evs__people li {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 9px;\r
  min-width: 0;\r
  font-size: 13.5px;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
.cg-evs__people li > span:last-child {\r
  display: grid;\r
  min-width: 0;\r
}\r
.cg-evs__people strong {\r
  font-weight: 600;\r
}\r
.cg-evs__avatar {\r
  display: grid;\r
  flex: none;\r
  place-items: center;\r
  width: 30px;\r
  height: 30px;\r
  box-sizing: border-box;\r
  border: 1px solid color-mix(in oklab, var(--evs-tone) 55%, var(--evs-card));\r
  border-radius: 50%;\r
  background: color-mix(in oklab, var(--evs-tone) 20%, var(--evs-card));\r
  font: 700 11px/1 var(--evs-mono);\r
  text-transform: uppercase;\r
}\r
.cg-evs__role {\r
  color: var(--evs-muted);\r
  font-size: 12px;\r
}\r
.cg-evs__desc {\r
  margin: 0;\r
  color: var(--evs-muted);\r
  font-size: 14px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-evs__clash {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 8px;\r
  margin: 2px 0 0;\r
  padding: 8px 10px;\r
  border: 1px solid color-mix(in oklab, var(--evs-warn) 55%, var(--evs-border));\r
  border-radius: 10px;\r
  background: color-mix(in oklab, var(--evs-warn) 12%, var(--evs-card));\r
  font-size: 13px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
.cg-evs__clash svg {\r
  flex: none;\r
  margin-top: 1px;\r
  color: var(--evs-warn);\r
}\r
\r
/* The stub: perforated edge, punch button */\r
.cg-evs__stub {\r
  position: relative;\r
  display: grid;\r
  grid-template-rows: auto 1fr;\r
  justify-items: center;\r
  align-items: end;\r
  gap: 8px;\r
  padding: 14px 8px 12px;\r
  border-left: 2px dashed color-mix(in oklab, var(--evs-muted) 45%, var(--evs-card));\r
  background: color-mix(in oklab, var(--evs-card-fg) 3%, var(--evs-card));\r
  transition: background-color 0.3s;\r
}\r
.cg-evs__stub::before,\r
.cg-evs__stub::after {\r
  content: '';\r
  position: absolute;\r
  left: -10px;\r
  width: 16px;\r
  height: 16px;\r
  box-sizing: border-box;\r
  border: 1px solid var(--evs-border);\r
  border-radius: 50%;\r
  background: var(--evs-bg);\r
}\r
.cg-evs__stub::before {\r
  top: -9px;\r
}\r
.cg-evs__stub::after {\r
  bottom: -9px;\r
}\r
.cg-evs__session[data-starred] .cg-evs__stub {\r
  background: color-mix(in oklab, var(--evs-accent) 15%, var(--evs-card));\r
}\r
.cg-evs__dur {\r
  align-self: start;\r
  color: var(--evs-muted);\r
  font: 500 11.5px/1.3 var(--evs-mono);\r
  text-align: center;\r
}\r
.cg-evs__save {\r
  position: relative;\r
  display: grid;\r
  justify-items: center;\r
  align-content: center;\r
  gap: 3px;\r
  box-sizing: border-box;\r
  width: 60px;\r
  min-height: 64px;\r
  padding: 8px 0 6px;\r
  border: 1px solid var(--evs-control);\r
  border-radius: 14px;\r
  background: var(--evs-card);\r
  color: var(--evs-card-fg);\r
  font-size: 12px;\r
  font-weight: 650;\r
  cursor: pointer;\r
  transition: background-color 0.25s, color 0.25s, border-color 0.25s;\r
}\r
.cg-evs__save:hover {\r
  border-color: var(--evs-strong);\r
}\r
.cg-evs__save[aria-pressed='true'] {\r
  border-color: var(--evs-fill);\r
  background: var(--evs-fill);\r
  color: var(--evs-on-fill);\r
}\r
.cg-evs__star path {\r
  fill: transparent;\r
  stroke: currentColor;\r
  stroke-width: 1.8;\r
  transition: fill 0.25s;\r
}\r
.cg-evs__save .cg-evs__star {\r
  transition: transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);\r
}\r
.cg-evs__save[aria-pressed='true'] .cg-evs__star {\r
  transform: rotate(144deg);\r
}\r
.cg-evs__save[aria-pressed='true'] .cg-evs__star path {\r
  fill: currentColor;\r
}\r
.cg-evs__hole {\r
  position: absolute;\r
  top: 6px;\r
  right: 6px;\r
  width: 11px;\r
  height: 11px;\r
  box-sizing: border-box;\r
  border: 1.5px dashed color-mix(in oklab, var(--evs-muted) 70%, transparent);\r
  border-radius: 50%;\r
  transform: scale(0.8);\r
  transition: transform 0.4s cubic-bezier(0.3, 1.8, 0.5, 1);\r
}\r
.cg-evs__save[aria-pressed='true'] .cg-evs__hole {\r
  border: 1.5px solid color-mix(in oklab, var(--evs-on-fill) 45%, transparent);\r
  background: var(--evs-bg);\r
  box-shadow: inset 0 1px 2px rgb(0 0 0 / 0.45);\r
  transform: scale(1);\r
}\r
.cg-evs__chad {\r
  position: absolute;\r
  inset: 0;\r
  border-radius: 50%;\r
  background: transparent;\r
}\r
.cg-evs__save[aria-pressed='true'] .cg-evs__chad {\r
  background: var(--evs-card);\r
  opacity: 0;\r
  transform: translate(4px, 34px) rotate(150deg) scale(0.9);\r
  transition:\r
    transform 0.65s cubic-bezier(0.45, 0, 0.85, 0.5),\r
    opacity 0.65s ease-in;\r
}\r
.cg-evs__save-text {\r
  line-height: 1.2;\r
}\r
\r
/* Breaks and the now line */\r
.cg-evs__break {\r
  display: flex;\r
  grid-column: 1 / -1;\r
  align-items: center;\r
  gap: 14px;\r
  min-height: 44px;\r
  color: var(--evs-muted);\r
}\r
.cg-evs__break-rule {\r
  flex: 1 1 12px;\r
  min-width: 12px;\r
  border-top: 1px dashed var(--evs-control);\r
}\r
.cg-evs__break-text {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: center;\r
  gap: 2px 10px;\r
  min-width: 0;\r
  text-align: center;\r
  overflow-wrap: anywhere;\r
}\r
.cg-evs__break-text strong {\r
  color: var(--evs-fg);\r
  font-size: 14px;\r
  font-weight: 600;\r
}\r
.cg-evs__break-text span {\r
  font: 500 12.5px/1.5 var(--evs-mono);\r
}\r
.cg-evs__now {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin: 0;\r
  padding: 8px 0;\r
}\r
.cg-evs__now-tag {\r
  display: inline-flex;\r
  flex: none;\r
  gap: 6px;\r
  padding: 4px 11px;\r
  border-radius: 999px;\r
  background: var(--evs-fill);\r
  color: var(--evs-on-fill);\r
  font: 700 12px/1.3 var(--evs-mono);\r
  letter-spacing: 0.06em;\r
  text-transform: uppercase;\r
}\r
.cg-evs__now-line {\r
  flex: 1;\r
  height: 2px;\r
  border-radius: 2px;\r
  background: linear-gradient(90deg, var(--evs-fill), color-mix(in oklab, var(--evs-fill) 0%, transparent));\r
}\r
\r
/* Empty states and footnotes */\r
.cg-evs__empty,\r
.cg-evs__none p {\r
  margin: 0;\r
  color: var(--evs-muted);\r
  font-size: 15px;\r
  line-height: 1.55;\r
}\r
.cg-evs__none {\r
  display: grid;\r
  justify-items: start;\r
  gap: 14px;\r
  margin-top: 14px;\r
  padding: 24px;\r
  border: 1px dashed var(--evs-control);\r
  border-radius: 16px;\r
}\r
.cg-evs__tz {\r
  margin: 20px 0 0;\r
  color: var(--evs-muted);\r
  font-size: 12.5px;\r
  line-height: 1.4;\r
}\r
.cg-evs__sr {\r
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
@container (max-width: 560px) {\r
  .cg-evs__slot {\r
    grid-template-columns: minmax(0, 1fr);\r
    gap: 12px;\r
  }\r
  .cg-evs__at {\r
    display: flex;\r
    flex-wrap: wrap;\r
    align-items: baseline;\r
    gap: 4px 10px;\r
    padding-top: 0;\r
  }\r
  .cg-evs__at time {\r
    font-size: 22px;\r
  }\r
  .cg-evs__session {\r
    grid-template-columns: minmax(0, 1fr) 72px;\r
  }\r
  .cg-evs__body {\r
    padding: 14px 12px 14px 14px;\r
  }\r
  .cg-evs__mine {\r
    width: 100%;\r
    justify-content: center;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-evs__ticket,\r
  .cg-evs__chip,\r
  .cg-evs__mine,\r
  .cg-evs__session,\r
  .cg-evs__stub,\r
  .cg-evs__save,\r
  .cg-evs__save .cg-evs__star,\r
  .cg-evs__star path,\r
  .cg-evs__hole,\r
  .cg-evs__save[aria-pressed='true'] .cg-evs__chad {\r
    transition: none;\r
  }\r
  .cg-evs__day[aria-selected='true'] .cg-evs__ticket,\r
  .cg-evs__save[aria-pressed='true'] .cg-evs__star {\r
    transform: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-evs::before,\r
  .cg-evs__chad,\r
  .cg-evs__stub::before,\r
  .cg-evs__stub::after {\r
    display: none;\r
  }\r
  .cg-evs__ticket {\r
    -webkit-mask: none;\r
    mask: none;\r
    border: 1px solid CanvasText;\r
  }\r
  .cg-evs__day[aria-selected='true'] .cg-evs__ticket,\r
  .cg-evs__chip[aria-pressed='true'],\r
  .cg-evs__mine[aria-pressed='true'],\r
  .cg-evs__save[aria-pressed='true'],\r
  .cg-evs__live,\r
  .cg-evs__now-tag {\r
    forced-color-adjust: none;\r
    border-color: Highlight;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-evs__session {\r
    border-left-width: 4px;\r
  }\r
  .cg-evs__glyph,\r
  .cg-evs__clash svg {\r
    color: CanvasText;\r
  }\r
  .cg-evs__chip[aria-pressed='true'] .cg-evs__glyph {\r
    color: HighlightText;\r
  }\r
  .cg-evs__hole {\r
    border-color: CanvasText;\r
  }\r
  .cg-evs__now-line {\r
    background: CanvasText;\r
  }\r
}\r
\r
.cg-evs:has(canvas){--evs-t0:var(--evs-strong);--evs-t1:color-mix(in srgb,var(--evs-secondary),var(--evs-fg) 36%);--evs-t2:var(--evs-strong);--evs-t3:var(--evs-t1)}\r
.cg-evs[data-theme=dark]:has(canvas){--evs-bg:var(--cg-bg,#101115);--evs-card:var(--cg-card,#1a1b21);--evs-border:var(--cg-border,#35363e);--evs-muted:var(--cg-muted,#bcbcc7)}\r
.cg-evs:has(canvas) .cg-evs__head{max-width:none;gap:9px;margin-bottom:6px}\r
.cg-evs:has(canvas) .cg-evs__title{font-size:clamp(42px,7cqi,100px);letter-spacing:-.065em;font-weight:550}\r
.cg-evs__signal{position:relative;overflow-x:auto;scrollbar-width:thin}\r
.cg-evs__art{display:block;width:100%;height:clamp(145px,19cqi,260px);color:var(--evs-strong)}\r
.cg-evs__stops{position:absolute;inset:0;display:flex}\r
.cg-evs__stops button{flex:1;min-width:0;border:0;background:none;display:flex;align-items:flex-end;justify-content:center;padding:0 0 4px;color:var(--evs-fg);cursor:pointer}\r
.cg-evs__stops button span{background:var(--evs-bg);font:500 clamp(10px,1.2cqi,15px) var(--evs-mono);padding:3px;border-radius:4px}\r
.cg-evs__stops button:is(:hover,[data-current]) span,.cg-evs__readout strong{color:var(--evs-strong)}\r
.cg-evs__readout{margin:12px 0 22px;font-size:14px;min-height:1.6em;color:var(--evs-muted);overflow-wrap:anywhere}\r
.cg-evs__readout strong{margin-right:10px}\r
.cg-evs:has(canvas) .cg-evs__ticket{mask:none;display:flex;align-items:center;gap:8px;flex-wrap:wrap;box-shadow:none;padding:12px;border-radius:8px}\r
.cg-evs:has(canvas) .cg-evs__dn{font-size:22px}\r
.cg-evs:has(canvas) .cg-evs__day{flex:1;min-width:94px}\r
.cg-evs__expand{cursor:pointer;text-align:left;background:none;border:none;padding:8px 0;color:var(--evs-muted);font-size:14px;overflow-wrap:anywhere}\r
.cg-evs__more{display:grid;grid-template-rows:0fr}\r
.cg-evs__more>div{overflow:hidden;min-height:0}\r
.cg-evs__more[aria-hidden=false]{grid-template-rows:1fr}\r
.cg-evs:has(canvas) .cg-evs__slot-wrap{position:relative;padding-left:22px;border-left:1px solid var(--evs-border)}\r
.cg-evs:has(canvas) .cg-evs__slot-wrap:before{content:'';position:absolute;top:30px;left:-5px;border-radius:50%;width:9px;height:9px;background:var(--evs-strong);box-shadow:0 0 14px var(--evs-glow)}\r
.cg-evs:has(canvas) .cg-evs__slot-wrap:focus{outline:2px solid var(--evs-strong);outline-offset:3px}\r
@container(max-width:560px){.cg-evs__stops button:nth-child(even):not([data-current]) span{visibility:hidden}.cg-evs__stops button span{font-size:10px}.cg-evs:has(canvas) .cg-evs__ticket{gap:4px;padding:8px}.cg-evs:has(canvas) .cg-evs__slot-wrap{padding-left:12px}}\r
@media(prefers-reduced-motion:no-preference){\r
.cg-evs:has(canvas) button{transition:transform .42s cubic-bezier(.19,1.55,.32,1)}\r
.cg-evs:has(canvas) button:hover{transform:translateY(-2px)}\r
.cg-evs:has(canvas) button:active{transform:scale(.95)}\r
.cg-evs__more{transition:grid-template-rows .46s cubic-bezier(.18,1.12,.4,1)}\r
.cg-evs:has(canvas) .cg-evs__session{animation:evs-arrive .45s cubic-bezier(.2,1.35,.35,1)}\r
@keyframes evs-arrive{from{opacity:0;transform:translateY(10px)}}}\r
.cg-evs:has(canvas) .cg-evs__list{grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}.cg-evs__art{mask-image:linear-gradient(transparent,#000 14% 86%,transparent)}.cg-evs__signal .cg-evs__stops button span{visibility:visible}.cg-evs__stops button:focus-visible{outline-offset:-3px}.cg-evs__signal .cg-evs__stops button{overflow:hidden}\r
`;export{e as default};