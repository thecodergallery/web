var e=`.cg-step {\r
  --step-accent: var(--cg-accent, var(--step-accent-prop, #ff7a5c));\r
  --step-focus: var(--cg-focus, var(--step-strong));\r
  --step-ink: var(--cg-ink, #1c1030);\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 640px;\r
  container-type: inline-size;\r
  isolation: isolate;\r
  padding: 28px;\r
  overflow: hidden;\r
  border: 1px solid var(--step-border);\r
  border-radius: 24px;\r
  background: var(--step-bg);\r
  color: var(--step-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-step[data-theme='dark'] {\r
  --step-bg: var(--cg-card, #16132e);\r
  --step-fg: var(--cg-card-fg, var(--cg-fg, #f1effb));\r
  --step-muted: var(--cg-muted, #a9a4c9);\r
  --step-border: var(--cg-border, #2e2a57);\r
  --step-line: #6e68a6;\r
  --step-field: color-mix(in oklab, var(--step-fg) 4%, var(--step-bg));\r
  --step-strong: var(--step-accent);\r
  --step-indigo: #7b6cff;\r
  --step-danger: #ff9db0;\r
}\r
.cg-step[data-theme='light'] {\r
  --step-bg: var(--cg-card, #ffffff);\r
  --step-fg: var(--cg-card-fg, var(--cg-fg, #1b1838));\r
  --step-muted: var(--cg-muted, #5c5880);\r
  --step-border: var(--cg-border, #e3e0f1);\r
  --step-line: #8a85ad;\r
  --step-field: color-mix(in oklab, var(--step-fg) 3%, var(--step-bg));\r
  --step-strong: color-mix(in oklab, var(--step-accent) 66%, #000);\r
  --step-indigo: #4b3fd6;\r
  --step-danger: #c0264f;\r
}\r
.cg-step::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0 0 auto;\r
  height: 220px;\r
  z-index: -1;\r
  background:\r
    radial-gradient(55% 100% at 0% 0%, color-mix(in oklab, var(--step-indigo) 30%, transparent), transparent 70%),\r
    radial-gradient(40% 80% at 100% 0%, color-mix(in oklab, var(--step-accent) 16%, transparent), transparent 70%);\r
  pointer-events: none;\r
}\r
.cg-step[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
/* Header */\r
.cg-step__top {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 8px 16px;\r
  margin-bottom: 22px;\r
}\r
.cg-step__title {\r
  margin: 0;\r
  min-width: 0;\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 24px;\r
  font-weight: 650;\r
  letter-spacing: -0.02em;\r
  line-height: 1.2;\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__sample {\r
  padding: 4px 10px;\r
  border: 1px solid var(--step-border);\r
  border-radius: 999px;\r
  color: var(--step-muted);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.02em;\r
}\r
\r
/* Step list */\r
.cg-step__steps {\r
  display: flex;\r
  margin: 0 0 26px;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-step__item {\r
  position: relative;\r
  flex: 1 1 0;\r
  min-width: 0;\r
}\r
.cg-step__line {\r
  position: absolute;\r
  top: 21px;\r
  left: calc(-50% + 24px);\r
  right: calc(50% + 24px);\r
  height: 2px;\r
  border-radius: 2px;\r
  background: var(--step-border);\r
  overflow: hidden;\r
  pointer-events: none;\r
}\r
.cg-step__fill {\r
  position: absolute;\r
  inset: 0;\r
  background: var(--step-accent);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
  transition: transform 0.5s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-step__item[data-state='done'] .cg-step__fill,\r
.cg-step__item[data-state='current'] .cg-step__fill {\r
  transform: scaleX(1);\r
}\r
.cg-step__jump {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  gap: 6px;\r
  box-sizing: border-box;\r
  width: 100%;\r
  min-height: 44px;\r
  padding: 4px 4px 2px;\r
  border: 0;\r
  border-radius: 12px;\r
  background: transparent;\r
  color: var(--step-muted);\r
  font: inherit;\r
  text-align: center;\r
}\r
button.cg-step__jump {\r
  cursor: pointer;\r
}\r
button.cg-step__jump:hover .cg-step__name {\r
  color: var(--step-fg);\r
  text-decoration: underline;\r
  text-underline-offset: 3px;\r
}\r
.cg-step__dot {\r
  display: grid;\r
  place-items: center;\r
  box-sizing: border-box;\r
  width: 34px;\r
  height: 34px;\r
  border: 1.5px solid var(--step-line);\r
  border-radius: 50%;\r
  background: var(--step-bg);\r
  font-size: 14px;\r
  font-weight: 650;\r
  font-variant-numeric: tabular-nums;\r
  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;\r
}\r
.cg-step__item[data-state='current'] .cg-step__dot {\r
  border: 2px solid var(--step-strong);\r
  color: var(--step-strong);\r
  box-shadow: 0 0 0 5px color-mix(in oklab, var(--step-accent) 18%, transparent);\r
}\r
.cg-step[data-decoration='none'] .cg-step__item[data-state='current'] .cg-step__dot {\r
  box-shadow: none;\r
}\r
.cg-step__item[data-state='done'] .cg-step__dot {\r
  border-color: var(--step-accent);\r
  background: var(--step-accent);\r
  color: var(--step-ink);\r
}\r
.cg-step__name {\r
  max-width: 100%;\r
  font-size: 13px;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__item[data-state='current'] .cg-step__name {\r
  color: var(--step-fg);\r
  font-weight: 650;\r
}\r
\r
/* Steps */\r
.cg-step__form {\r
  display: block;\r
  margin: 0;\r
}\r
.cg-step__panel[data-dir] {\r
  transition: opacity 0.32s ease, transform 0.42s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
@starting-style {\r
  .cg-step__panel[data-dir='next'] {\r
    opacity: 0;\r
    transform: translateX(24px);\r
  }\r
  .cg-step__panel[data-dir='back'] {\r
    opacity: 0;\r
    transform: translateX(-24px);\r
  }\r
}\r
.cg-step__set {\r
  min-width: 0;\r
  margin: 0;\r
  padding: 0;\r
  border: 0;\r
}\r
.cg-step__legend {\r
  width: 100%;\r
  padding: 0;\r
}\r
.cg-step__heading {\r
  margin: 0;\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 22px;\r
  font-weight: 650;\r
  letter-spacing: -0.015em;\r
  line-height: 1.25;\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__heading:focus {\r
  outline: none;\r
}\r
.cg-step__count {\r
  display: block;\r
  margin-bottom: 4px;\r
  color: var(--step-strong);\r
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-step__desc {\r
  margin: 6px 0 0;\r
  color: var(--step-muted);\r
  font-size: 15px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__fields {\r
  display: grid;\r
  gap: 18px;\r
  margin-top: 20px;\r
}\r
.cg-step__field {\r
  display: grid;\r
  gap: 7px;\r
  min-width: 0;\r
}\r
.cg-step__label {\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__opt {\r
  color: var(--step-muted);\r
  font-weight: 400;\r
}\r
.cg-step__control {\r
  box-sizing: border-box;\r
  width: 100%;\r
  min-height: 48px;\r
  margin: 0;\r
  padding: 11px 14px;\r
  border: 1px solid var(--step-line);\r
  border-radius: 12px;\r
  background: var(--step-field);\r
  color: var(--step-fg);\r
  font: inherit;\r
  font-size: 16px;\r
  line-height: 1.4;\r
  transition: border-color 0.2s ease;\r
}\r
.cg-step__control::placeholder {\r
  color: var(--step-muted);\r
  opacity: 1;\r
}\r
.cg-step__control:hover {\r
  border-color: var(--step-muted);\r
}\r
.cg-step__control:focus-visible {\r
  border-color: var(--step-strong);\r
  outline: 2px solid var(--step-focus);\r
  outline-offset: 1px;\r
}\r
.cg-step__control[aria-invalid='true'] {\r
  border-color: var(--step-danger);\r
}\r
.cg-step__area {\r
  min-height: 116px;\r
  resize: vertical;\r
}\r
.cg-step__select {\r
  position: relative;\r
  display: block;\r
}\r
.cg-step__select .cg-step__control {\r
  appearance: none;\r
  padding-right: 44px;\r
  cursor: pointer;\r
}\r
.cg-step__select option {\r
  background: var(--step-bg);\r
  color: var(--step-fg);\r
}\r
.cg-step__chev {\r
  position: absolute;\r
  top: 50%;\r
  right: 14px;\r
  display: grid;\r
  color: var(--step-muted);\r
  transform: translateY(-50%);\r
  pointer-events: none;\r
}\r
.cg-step__check {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 12px;\r
  min-height: 44px;\r
  padding: 10px 0;\r
  box-sizing: border-box;\r
  font-size: 15px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
  cursor: pointer;\r
}\r
.cg-step__box {\r
  flex: none;\r
  width: 20px;\r
  height: 20px;\r
  margin: 1px 0 0;\r
  accent-color: var(--step-strong);\r
  cursor: pointer;\r
}\r
.cg-step__box:focus-visible {\r
  outline: 2px solid var(--step-focus);\r
  outline-offset: 2px;\r
}\r
.cg-step__hint {\r
  color: var(--step-muted);\r
  font-size: 13px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__error,\r
.cg-step__summary,\r
.cg-step__failed {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 7px;\r
  color: var(--step-danger);\r
  font-size: 13px;\r
  font-weight: 550;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__error svg,\r
.cg-step__summary svg,\r
.cg-step__failed svg {\r
  flex: none;\r
  margin-top: 1px;\r
}\r
.cg-step__summary,\r
.cg-step__failed {\r
  margin: 16px 0 0;\r
  padding: 11px 14px;\r
  border-left: 3px solid var(--step-danger);\r
  border-radius: 10px;\r
  background: color-mix(in oklab, var(--step-danger) 9%, var(--step-bg));\r
  font-size: 14px;\r
}\r
\r
/* Review */\r
.cg-step__review {\r
  display: grid;\r
  gap: 12px;\r
  margin-top: 18px;\r
}\r
.cg-step__group {\r
  padding: 6px 8px 14px 16px;\r
  border: 1px solid var(--step-border);\r
  border-radius: 16px;\r
  background: var(--step-field);\r
}\r
.cg-step__group-head {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
}\r
.cg-step__group-title {\r
  min-width: 0;\r
  font-size: 15px;\r
  font-weight: 650;\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__edit {\r
  flex: none;\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 12px;\r
  border: 0;\r
  border-radius: 10px;\r
  background: transparent;\r
  color: var(--step-strong);\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  text-decoration: underline;\r
  text-underline-offset: 3px;\r
  cursor: pointer;\r
}\r
.cg-step__edit:focus-visible,\r
.cg-step__jump:focus-visible,\r
.cg-step__btn:focus-visible {\r
  outline: 2px solid var(--step-focus);\r
  outline-offset: 2px;\r
}\r
.cg-step__list {\r
  display: grid;\r
  gap: 8px;\r
  margin: 2px 8px 0 0;\r
}\r
.cg-step__pair {\r
  display: grid;\r
  grid-template-columns: minmax(0, 11em) minmax(0, 1fr);\r
  gap: 2px 14px;\r
  font-size: 14px;\r
  line-height: 1.45;\r
}\r
.cg-step__pair dt {\r
  color: var(--step-muted);\r
  overflow-wrap: anywhere;\r
}\r
.cg-step__pair dd {\r
  margin: 0;\r
  overflow-wrap: anywhere;\r
  white-space: pre-line;\r
}\r
.cg-step__none {\r
  color: var(--step-muted);\r
  font-style: italic;\r
}\r
\r
/* Buttons */\r
.cg-step__nav {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: flex-end;\r
  gap: 12px;\r
  margin-top: 26px;\r
}\r
.cg-step__btn {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 9px;\r
  box-sizing: border-box;\r
  min-height: 48px;\r
  padding: 0 22px;\r
  border: 1px solid transparent;\r
  border-radius: 12px;\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 650;\r
  cursor: pointer;\r
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;\r
}\r
.cg-step__btn:active {\r
  transform: translateY(1px);\r
}\r
.cg-step__btn--primary {\r
  margin-left: auto;\r
  background: var(--step-accent);\r
  color: var(--step-ink);\r
}\r
.cg-step__btn--primary:hover {\r
  background: color-mix(in oklab, var(--step-accent) 88%, var(--step-fg));\r
}\r
.cg-step__btn--primary[aria-disabled='true'] {\r
  cursor: progress;\r
}\r
.cg-step__btn--ghost {\r
  border-color: var(--step-line);\r
  background: transparent;\r
  color: var(--step-fg);\r
}\r
.cg-step__btn--ghost:hover {\r
  border-color: var(--step-fg);\r
}\r
.cg-step__btn:disabled {\r
  cursor: not-allowed;\r
  opacity: 0.6;\r
}\r
.cg-step__spin {\r
  width: 16px;\r
  height: 16px;\r
  box-sizing: border-box;\r
  border: 2px solid currentColor;\r
  border-right-color: transparent;\r
  border-radius: 50%;\r
  animation: cg-step-spin 1s linear infinite;\r
}\r
@keyframes cg-step-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
/* Done */\r
.cg-step__done {\r
  display: grid;\r
  justify-items: start;\r
  gap: 12px;\r
  padding: 8px 0 4px;\r
}\r
.cg-step__done .cg-step__desc {\r
  margin: 0;\r
}\r
.cg-step__done-mark {\r
  display: grid;\r
  place-items: center;\r
  width: 56px;\r
  height: 56px;\r
  border-radius: 50%;\r
  background: var(--step-accent);\r
  color: var(--step-ink);\r
}\r
.cg-step__sr {\r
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
@container (max-width: 460px) {\r
  .cg-step {\r
    padding: 20px 16px;\r
    border-radius: 20px;\r
  }\r
  .cg-step__item:not([aria-current]) .cg-step__name {\r
    position: absolute;\r
    width: 1px;\r
    height: 1px;\r
    margin: -1px;\r
    overflow: hidden;\r
    clip-path: inset(50%);\r
    white-space: nowrap;\r
  }\r
  .cg-step__pair {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .cg-step__btn {\r
    flex: 1 1 auto;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-step__panel[data-dir],\r
  .cg-step__fill,\r
  .cg-step__dot,\r
  .cg-step__control,\r
  .cg-step__btn {\r
    transition: none;\r
  }\r
  .cg-step__btn:active {\r
    transform: none;\r
  }\r
  .cg-step__spin {\r
    animation-duration: 2.4s;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-step::before {\r
    display: none;\r
  }\r
  .cg-step__line {\r
    background: CanvasText;\r
  }\r
  .cg-step__fill,\r
  .cg-step__item[data-state='done'] .cg-step__dot,\r
  .cg-step__done-mark {\r
    forced-color-adjust: none;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-step__item[data-state='current'] .cg-step__dot {\r
    border-color: Highlight;\r
  }\r
  .cg-step__btn {\r
    border-color: ButtonText;\r
  }\r
  .cg-step__control[aria-invalid='true'],\r
  .cg-step__summary,\r
  .cg-step__failed {\r
    border-color: Mark;\r
  }\r
}\r
`;export{e as default};