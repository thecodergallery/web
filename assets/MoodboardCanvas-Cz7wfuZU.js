var e=`.cg-mb {\r
  --mb-accent: var(--cg-accent, var(--mb-accent-prop, #b7be6a));\r
  --mb-focus: var(--cg-focus, var(--mb-strong));\r
  --mb-h: min(var(--mb-h-prop, 520px), 80svh);\r
  --mb-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  --mb-paper: #f1e7c9;\r
  --mb-paper-ink: #2a2418;\r
  --mb-paper-soft: #5a5040;\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: 14px;\r
  width: 100%;\r
  min-width: 0;\r
  padding: clamp(14px, 2.4vw, 28px);\r
  container-type: inline-size;\r
  border: 1px solid var(--mb-line);\r
  border-radius: 24px;\r
  background: var(--mb-bg);\r
  color: var(--mb-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-mb[data-theme='dark'] {\r
  --mb-bg: var(--cg-bg, #10110f);\r
  --mb-fg: var(--cg-fg, #eef0e6);\r
  --mb-muted: var(--cg-muted, #a3a796);\r
  --mb-line: var(--cg-border, #2d3029);\r
  --mb-card: var(--cg-card, #1d1f1a);\r
  --mb-board: color-mix(in srgb, var(--mb-card) 40%, var(--mb-bg));\r
  --mb-sheet: color-mix(in srgb, var(--mb-card) 70%, var(--mb-bg));\r
  --mb-dot: color-mix(in srgb, var(--mb-fg) 15%, transparent);\r
  --mb-strong: var(--mb-accent);\r
  --mb-ink: var(--cg-ink, #131316);\r
  --mb-shadow: 0 2px 5px rgb(0 0 0 / 0.5), 0 24px 44px -20px rgb(0 0 0 / 0.85);\r
  --mb-shadow-lift: 0 10px 14px rgb(0 0 0 / 0.4), 0 34px 54px -18px rgb(0 0 0 / 0.9);\r
  --mb-pin: #d6482f;\r
  --mb-pin-shine: #ff9c84;\r
}\r
.cg-mb[data-theme='light'] {\r
  --mb-bg: var(--cg-bg, #f4f3ec);\r
  --mb-fg: var(--cg-fg, #1a1c16);\r
  --mb-muted: var(--cg-muted, #5d6052);\r
  --mb-line: var(--cg-border, #d9d6c8);\r
  --mb-card: var(--cg-card, #ffffff);\r
  --mb-board: color-mix(in srgb, var(--mb-fg) 6%, var(--mb-bg));\r
  --mb-sheet: color-mix(in srgb, var(--mb-card) 55%, var(--mb-bg));\r
  --mb-dot: color-mix(in srgb, var(--mb-fg) 16%, transparent);\r
  --mb-strong: color-mix(in srgb, var(--mb-accent) 45%, var(--mb-fg));\r
  --mb-ink: var(--cg-ink, #131316);\r
  --mb-shadow: 0 1px 3px rgb(40 40 20 / 0.2), 0 20px 36px -20px rgb(40 40 20 / 0.5);\r
  --mb-shadow-lift: 0 6px 10px rgb(40 40 20 / 0.18), 0 30px 46px -18px rgb(40 40 20 / 0.55);\r
  --mb-pin: #c23f2a;\r
  --mb-pin-shine: #ff9c84;\r
}\r
\r
/* Header and controls */\r
.cg-mb__head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px 20px;\r
  min-width: 0;\r
}\r
.cg-mb__heading {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 12px;\r
  min-width: 0;\r
}\r
.cg-mb__title {\r
  margin: 0;\r
  min-width: 0;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(21px, 3.4cqi, 30px);\r
  font-weight: 560;\r
  letter-spacing: -0.02em;\r
  line-height: 1.15;\r
  overflow-wrap: anywhere;\r
}\r
.cg-mb__pill {\r
  padding: 5px 10px;\r
  border: 1px solid var(--mb-line);\r
  border-radius: 999px;\r
  color: var(--mb-muted);\r
  font: 600 11px/1.2 var(--mb-mono);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-mb__tools {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px;\r
}\r
.cg-mb__btn {\r
  box-sizing: border-box;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 14px;\r
  border: 1px solid var(--mb-line);\r
  border-radius: 12px;\r
  background: var(--mb-card);\r
  color: var(--mb-fg);\r
  font: 600 14px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  cursor: pointer;\r
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;\r
}\r
.cg-mb__btn:hover {\r
  border-color: color-mix(in srgb, var(--mb-strong) 60%, var(--mb-line));\r
}\r
.cg-mb__btn:focus-visible,\r
.cg-mb__viewport:focus-visible {\r
  outline: 2px solid var(--mb-focus);\r
  outline-offset: 2px;\r
}\r
.cg-mb__btn[aria-disabled='true'] {\r
  color: var(--mb-muted);\r
  cursor: not-allowed;\r
}\r
.cg-mb__move[aria-pressed='true'] {\r
  border-color: var(--mb-strong);\r
  background: var(--mb-accent);\r
  color: var(--mb-ink);\r
}\r
.cg-mb__zoom {\r
  display: inline-flex;\r
  align-items: center;\r
  border: 1px solid var(--mb-line);\r
  border-radius: 12px;\r
  background: var(--mb-card);\r
}\r
.cg-mb__zoom .cg-mb__btn {\r
  border-color: transparent;\r
  background: transparent;\r
}\r
.cg-mb__icon-btn {\r
  width: 44px;\r
  padding: 0;\r
}\r
.cg-mb__pct {\r
  min-width: 4.4ch;\r
  color: var(--mb-fg);\r
  font: 600 13px/1 var(--mb-mono);\r
  font-variant-numeric: tabular-nums;\r
  text-align: center;\r
}\r
\r
/* The board */\r
.cg-mb__stage {\r
  position: relative;\r
  min-width: 0;\r
}\r
.cg-mb__viewport {\r
  position: relative;\r
  box-sizing: border-box;\r
  height: var(--mb-h);\r
  overflow: auto;\r
  contain: inline-size;\r
  border: 1px solid var(--mb-line);\r
  border-radius: 18px;\r
  background: var(--mb-board);\r
  cursor: grab;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
.cg-mb[data-decoration='default'] .cg-mb__viewport {\r
  background:\r
    radial-gradient(60% 70% at 0% 0%, color-mix(in srgb, var(--mb-accent) 16%, transparent), transparent 70%),\r
    radial-gradient(50% 60% at 100% 100%, color-mix(in srgb, var(--mb-accent) 9%, transparent), transparent 70%),\r
    var(--mb-board);\r
}\r
/* Until the script runs, the board scrolls natively; after that it pans. */\r
.cg-mb__viewport[data-ready] {\r
  overflow: hidden;\r
  touch-action: pan-y pinch-zoom;\r
}\r
.cg-mb__viewport[data-ready][data-move] {\r
  touch-action: none;\r
}\r
.cg-mb__viewport[data-dragging] {\r
  cursor: grabbing;\r
  user-select: none;\r
  -webkit-user-select: none;\r
}\r
.cg-mb__world {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
  transform-origin: 0 0;\r
  border-radius: 28px;\r
  background-color: var(--mb-sheet);\r
  background-image: radial-gradient(circle, var(--mb-dot) 1.3px, transparent 1.8px);\r
  background-size: 26px 26px;\r
  box-shadow: inset 0 0 0 1px var(--mb-line);\r
}\r
.cg-mb__viewport[data-glide] .cg-mb__world {\r
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
/* Cards */\r
.cg-mb__card {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  box-sizing: border-box;\r
  display: flex;\r
  flex-direction: column;\r
  width: var(--w);\r
  min-height: var(--h);\r
  padding: 10px;\r
  border: 1px solid var(--mb-line);\r
  border-radius: 10px;\r
  background: var(--mb-card);\r
  color: var(--mb-fg);\r
  box-shadow: var(--mb-shadow);\r
  transform: translate(var(--x), var(--y)) rotate(var(--r));\r
  transition: box-shadow 0.25s ease, transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);\r
  will-change: transform;\r
}\r
.cg-mb__viewport:not([data-dragging]) .cg-mb__card:hover {\r
  box-shadow: var(--mb-shadow-lift);\r
  transform: translate(var(--x), var(--y)) rotate(var(--r)) translateY(-5px) scale(1.035);\r
  z-index: 1;\r
}\r
.cg-mb__card[data-kind='note'] {\r
  padding: 0;\r
  border: 0;\r
  background: transparent;\r
}\r
.cg-mb__card:not([data-kind='note'])::before {\r
  content: '';\r
  position: absolute;\r
  top: -7px;\r
  left: 50%;\r
  width: 13px;\r
  height: 13px;\r
  margin-left: -6.5px;\r
  border-radius: 50%;\r
  background: radial-gradient(circle at 32% 30%, var(--mb-pin-shine), var(--mb-pin) 60%, color-mix(in srgb, var(--mb-pin) 60%, #000) 100%);\r
  box-shadow: 0 3px 4px rgb(0 0 0 / 0.45);\r
}\r
.cg-mb__art {\r
  --mb-art-bg: color-mix(in srgb, var(--tone) 16%, var(--mb-card));\r
  display: block;\r
  flex: none;\r
  height: 132px;\r
  overflow: hidden;\r
  border-radius: 9px;\r
  background: var(--mb-art-bg);\r
  color: var(--tone);\r
}\r
.cg-mb__art-svg {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
}\r
.cg-mb__art-cut {\r
  fill: var(--mb-art-bg);\r
}\r
.cg-mb__chip {\r
  display: block;\r
  flex: none;\r
  height: 92px;\r
  border-radius: 9px;\r
  background: var(--tone);\r
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mb-fg) 14%, transparent);\r
}\r
.cg-mb__specimen {\r
  display: grid;\r
  flex: none;\r
  place-items: center;\r
  align-content: center;\r
  gap: 4px;\r
  height: 116px;\r
  border-radius: 9px;\r
  background: color-mix(in srgb, var(--mb-accent) 14%, var(--mb-card));\r
  color: var(--mb-fg);\r
  font-family: var(--cg-font-display, Georgia, serif);\r
  font-size: 58px;\r
  font-weight: 500;\r
  letter-spacing: -0.03em;\r
  line-height: 1;\r
}\r
.cg-mb__glyphs {\r
  color: var(--mb-muted);\r
  font: 500 12px/1 var(--mb-mono);\r
  letter-spacing: 0.18em;\r
}\r
.cg-mb__cap {\r
  display: grid;\r
  gap: 3px;\r
  margin: 10px 4px 2px;\r
}\r
.cg-mb__name,\r
.cg-mb__text,\r
.cg-mb__note-text {\r
  display: -webkit-box;\r
  -webkit-box-orient: vertical;\r
  overflow: hidden;\r
  overflow-wrap: anywhere;\r
}\r
.cg-mb__name {\r
  -webkit-line-clamp: 2;\r
  line-clamp: 2;\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1.3;\r
}\r
.cg-mb__text {\r
  -webkit-line-clamp: 3;\r
  line-clamp: 3;\r
  color: var(--mb-muted);\r
  font-size: 12.5px;\r
  line-height: 1.4;\r
}\r
.cg-mb__note {\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  align-content: start;\r
  gap: 8px;\r
  min-height: var(--h);\r
  padding: 26px 18px 18px;\r
  border-radius: 4px 4px 16px 4px;\r
  background: var(--mb-paper);\r
  color: var(--mb-paper-ink);\r
  box-shadow: var(--mb-shadow);\r
}\r
.cg-mb__tape {\r
  position: absolute;\r
  top: -9px;\r
  left: 50%;\r
  width: 72px;\r
  height: 20px;\r
  border: 1px solid rgb(0 0 0 / 0.06);\r
  background: rgb(255 255 255 / 0.42);\r
  transform: translateX(-50%) rotate(-3deg);\r
}\r
.cg-mb__note-title {\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: 16px;\r
  font-weight: 650;\r
  line-height: 1.25;\r
  overflow-wrap: anywhere;\r
}\r
.cg-mb__note-text {\r
  -webkit-line-clamp: 7;\r
  line-clamp: 7;\r
  color: var(--mb-paper-soft);\r
  font-size: 14px;\r
  line-height: 1.45;\r
}\r
.cg-mb__empty {\r
  position: absolute;\r
  inset: 0;\r
  display: grid;\r
  place-items: center;\r
  margin: 0;\r
  padding: 24px;\r
  color: var(--mb-muted);\r
  font-size: 15px;\r
  text-align: center;\r
  overflow-wrap: anywhere;\r
  pointer-events: none;\r
}\r
\r
/* Mini-map: decorative, the board itself is the control */\r
.cg-mb__mini {\r
  position: absolute;\r
  right: 12px;\r
  bottom: 12px;\r
  box-sizing: border-box;\r
  width: min(168px, 34%);\r
  height: auto;\r
  max-height: 120px;\r
  padding: 6px;\r
  border: 1px solid var(--mb-line);\r
  border-radius: 10px;\r
  background: color-mix(in srgb, var(--mb-card) 90%, transparent);\r
  box-shadow: var(--mb-shadow);\r
  pointer-events: none;\r
}\r
.cg-mb__mini-board {\r
  fill: var(--mb-sheet);\r
}\r
.cg-mb__mini-card {\r
  fill: color-mix(in srgb, var(--mb-fg) 32%, transparent);\r
}\r
.cg-mb__mini-card[data-kind='note'] {\r
  fill: var(--mb-paper);\r
}\r
.cg-mb__mini-view {\r
  fill: color-mix(in srgb, var(--mb-accent) 16%, transparent);\r
  stroke: var(--mb-strong);\r
  stroke-width: 2;\r
}\r
\r
.cg-mb__help {\r
  margin: 0;\r
  color: var(--mb-muted);\r
  font-size: 13px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-mb__sr {\r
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
@container (max-width: 480px) {\r
  .cg-mb__mini {\r
    width: 104px;\r
    max-height: 80px;\r
  }\r
  .cg-mb__tools {\r
    width: 100%;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-mb__btn,\r
  .cg-mb__card,\r
  .cg-mb__viewport[data-glide] .cg-mb__world {\r
    transition: none;\r
  }\r
  .cg-mb__viewport:not([data-dragging]) .cg-mb__card:hover {\r
    transform: translate(var(--x), var(--y)) rotate(var(--r));\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-mb__btn,\r
  .cg-mb__zoom,\r
  .cg-mb__viewport,\r
  .cg-mb__card,\r
  .cg-mb__mini {\r
    border-color: CanvasText;\r
  }\r
  .cg-mb__zoom .cg-mb__btn {\r
    border-color: transparent;\r
  }\r
  .cg-mb__move[aria-pressed='true'] {\r
    forced-color-adjust: none;\r
    border-color: Highlight;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-mb__btn[aria-disabled='true'] {\r
    color: GrayText;\r
  }\r
  .cg-mb__note {\r
    border: 1px solid CanvasText;\r
  }\r
  .cg-mb__card:not([data-kind='note'])::before {\r
    forced-color-adjust: none;\r
    background: CanvasText;\r
  }\r
  .cg-mb__mini-card {\r
    fill: GrayText;\r
  }\r
  .cg-mb__mini-view {\r
    fill: none;\r
    stroke: Highlight;\r
  }\r
}\r
`;export{e as default};