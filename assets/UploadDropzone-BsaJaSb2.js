var e=`.cg-drop {\r
  --drop-accent: var(--cg-accent, var(--drop-accent-prop, #3ee0a1));\r
  --drop-focus: var(--cg-focus, var(--drop-strong));\r
  --drop-ink: var(--cg-ink, #062218);\r
  position: relative;\r
  box-sizing: border-box;\r
  display: grid;\r
  gap: 12px;\r
  width: 100%;\r
  max-width: 640px;\r
  container-type: inline-size;\r
  color: var(--drop-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-drop[data-theme='dark'] {\r
  --drop-bg: var(--cg-card, #0e1613);\r
  --drop-fg: var(--cg-card-fg, var(--cg-fg, #eaf6f0));\r
  --drop-muted: var(--cg-muted, #93a89f);\r
  --drop-border: var(--cg-border, #24352f);\r
  --drop-strong: var(--drop-accent);\r
  --drop-danger: #ff8f8f;\r
  --drop-track: color-mix(in oklab, var(--drop-fg) 12%, var(--drop-bg));\r
}\r
.cg-drop[data-theme='light'] {\r
  --drop-bg: var(--cg-card, #ffffff);\r
  --drop-fg: var(--cg-card-fg, var(--cg-fg, #10201a));\r
  --drop-muted: var(--cg-muted, #55675f);\r
  --drop-border: var(--cg-border, #d5e2dc);\r
  --drop-strong: color-mix(in oklab, var(--drop-accent) 66%, #000);\r
  --drop-danger: #c42b2b;\r
  --drop-track: color-mix(in oklab, var(--drop-fg) 10%, var(--drop-bg));\r
}\r
\r
/* Drop area */\r
.cg-drop__zone {\r
  position: relative;\r
  border-radius: 20px;\r
}\r
.cg-drop__zone::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  border-radius: inherit;\r
  background: radial-gradient(70% 90% at 50% 0%, color-mix(in oklab, var(--drop-accent) 24%, transparent), transparent 70%);\r
  opacity: 0.5;\r
  pointer-events: none;\r
  transition: opacity 0.3s ease;\r
}\r
.cg-drop[data-decoration='none'] .cg-drop__zone::before {\r
  display: none;\r
}\r
.cg-drop__zone[data-dragging]::before {\r
  opacity: 1;\r
}\r
.cg-drop__input {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  margin: -1px;\r
  padding: 0;\r
  overflow: hidden;\r
  clip-path: inset(50%);\r
  white-space: nowrap;\r
  border: 0;\r
  opacity: 0;\r
}\r
.cg-drop__button {\r
  position: relative;\r
  box-sizing: border-box;\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 8px;\r
  width: 100%;\r
  min-height: 200px;\r
  padding: 28px 20px;\r
  border: 1.5px dashed color-mix(in oklab, var(--drop-strong) 55%, var(--drop-border));\r
  border-radius: 20px;\r
  background: color-mix(in oklab, var(--drop-bg) 92%, transparent);\r
  color: var(--drop-fg);\r
  font: inherit;\r
  text-align: center;\r
  cursor: pointer;\r
  transition: border-color 0.2s ease, background-color 0.2s ease;\r
}\r
.cg-drop__button:hover {\r
  border-color: var(--drop-strong);\r
}\r
.cg-drop__button:focus-visible {\r
  outline: 2px solid var(--drop-focus);\r
  outline-offset: 3px;\r
}\r
.cg-drop__button:disabled {\r
  cursor: not-allowed;\r
  border-style: solid;\r
  border-color: var(--drop-border);\r
  color: var(--drop-muted);\r
}\r
.cg-drop__zone[data-dragging] .cg-drop__button {\r
  border-style: solid;\r
  border-color: var(--drop-strong);\r
  background: color-mix(in oklab, var(--drop-accent) 10%, var(--drop-bg));\r
}\r
.cg-drop__badge {\r
  display: grid;\r
  place-items: center;\r
  width: 52px;\r
  height: 52px;\r
  margin-bottom: 4px;\r
  border-radius: 16px;\r
  background: var(--drop-accent);\r
  color: var(--drop-ink);\r
  box-shadow: 0 10px 30px -12px color-mix(in oklab, var(--drop-accent) 80%, transparent);\r
  transition: transform 0.35s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-drop[data-decoration='none'] .cg-drop__badge {\r
  box-shadow: none;\r
}\r
.cg-drop__button:disabled .cg-drop__badge {\r
  background: var(--drop-track);\r
  color: var(--drop-muted);\r
}\r
.cg-drop__zone[data-dragging] .cg-drop__badge {\r
  transform: translateY(-6px) scale(1.06);\r
}\r
.cg-drop__title {\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 18px;\r
  font-weight: 600;\r
  letter-spacing: -0.01em;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
.cg-drop__hint {\r
  max-width: 44ch;\r
  color: var(--drop-muted);\r
  font-size: 14px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-drop__demo {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  margin: 0;\r
  color: var(--drop-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
.cg-drop__dot {\r
  flex: none;\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--drop-strong);\r
}\r
\r
/* File list */\r
.cg-drop__list {\r
  display: grid;\r
  gap: 8px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-drop__row {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  min-height: 72px;\r
  box-sizing: border-box;\r
  padding: 10px 8px 10px 10px;\r
  border: 1px solid var(--drop-border);\r
  border-radius: 16px;\r
  background: var(--drop-bg);\r
}\r
.cg-drop__row[data-status='invalid'],\r
.cg-drop__row[data-status='error'] {\r
  border-color: color-mix(in oklab, var(--drop-danger) 55%, var(--drop-border));\r
}\r
.cg-drop__thumb {\r
  position: relative;\r
  flex: none;\r
  display: grid;\r
  place-items: center;\r
  width: 48px;\r
  height: 48px;\r
  border-radius: 12px;\r
  background: var(--drop-track);\r
  overflow: hidden;\r
}\r
.cg-drop__img {\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
.cg-drop__ext {\r
  color: var(--drop-muted);\r
  font: 600 11px/1 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.04em;\r
}\r
.cg-drop__check {\r
  position: absolute;\r
  right: 3px;\r
  bottom: 3px;\r
  display: grid;\r
  place-items: center;\r
  width: 18px;\r
  height: 18px;\r
  border-radius: 50%;\r
  background: var(--drop-accent);\r
  color: var(--drop-ink);\r
}\r
.cg-drop__info {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
  flex: 1;\r
  min-width: 0;\r
}\r
.cg-drop__name {\r
  display: -webkit-box;\r
  -webkit-box-orient: vertical;\r
  -webkit-line-clamp: 2;\r
  overflow: hidden;\r
  font-size: 15px;\r
  font-weight: 550;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-drop__meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 2px 10px;\r
  color: var(--drop-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
.cg-drop__size {\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-drop__status {\r
  min-width: 0;\r
  overflow-wrap: anywhere;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-drop__row[data-status='done'] .cg-drop__status {\r
  color: var(--drop-strong);\r
  font-weight: 600;\r
}\r
.cg-drop__row[data-status='invalid'] .cg-drop__status,\r
.cg-drop__row[data-status='error'] .cg-drop__status {\r
  color: var(--drop-danger);\r
}\r
.cg-drop__bar {\r
  position: relative;\r
  display: block;\r
  height: 6px;\r
  margin-top: 2px;\r
  border-radius: 6px;\r
  background: var(--drop-track);\r
  overflow: hidden;\r
}\r
.cg-drop__fill {\r
  position: absolute;\r
  inset: 0;\r
  border-radius: inherit;\r
  background: var(--drop-strong);\r
  transform: scaleX(calc(var(--drop-p, 0) / 100));\r
  transform-origin: left;\r
  transition: transform 0.3s ease;\r
}\r
.cg-drop__row[data-status='error'] .cg-drop__fill {\r
  background: var(--drop-danger);\r
}\r
.cg-drop__row[data-status='canceled'] .cg-drop__fill {\r
  background: var(--drop-muted);\r
}\r
.cg-drop__actions {\r
  display: flex;\r
  flex: none;\r
  gap: 2px;\r
}\r
.cg-drop__act {\r
  display: grid;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 12px;\r
  background: transparent;\r
  color: var(--drop-muted);\r
  cursor: pointer;\r
  transition: color 0.2s ease, background-color 0.2s ease;\r
}\r
.cg-drop__act:hover {\r
  color: var(--drop-fg);\r
  background: var(--drop-track);\r
}\r
.cg-drop__act:focus-visible {\r
  outline: 2px solid var(--drop-focus);\r
  outline-offset: 1px;\r
}\r
.cg-drop__sr {\r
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
@container (max-width: 380px) {\r
  .cg-drop__button {\r
    min-height: 170px;\r
    padding: 22px 14px;\r
  }\r
  .cg-drop__thumb {\r
    width: 40px;\r
    height: 40px;\r
  }\r
  .cg-drop__row {\r
    gap: 10px;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-drop__zone::before,\r
  .cg-drop__button,\r
  .cg-drop__badge,\r
  .cg-drop__fill,\r
  .cg-drop__act {\r
    transition: none;\r
  }\r
  .cg-drop__zone[data-dragging] .cg-drop__badge {\r
    transform: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-drop__zone::before {\r
    display: none;\r
  }\r
  .cg-drop__button,\r
  .cg-drop__row {\r
    border-color: CanvasText;\r
  }\r
  .cg-drop__zone[data-dragging] .cg-drop__button {\r
    border-color: Highlight;\r
    border-width: 3px;\r
  }\r
  .cg-drop__badge,\r
  .cg-drop__check,\r
  .cg-drop__dot {\r
    forced-color-adjust: none;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-drop__bar {\r
    border: 1px solid CanvasText;\r
  }\r
  .cg-drop__fill {\r
    forced-color-adjust: none;\r
    background: Highlight;\r
  }\r
  .cg-drop__act {\r
    border: 1px solid ButtonText;\r
  }\r
}\r
`;export{e as default};