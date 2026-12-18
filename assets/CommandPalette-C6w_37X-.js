var e=`.cg-cmdk {\r
  --cmdk-accent: var(--cg-accent, var(--cmdk-accent-prop, #e8552f));\r
  --cmdk-focus: var(--cg-focus, var(--cmdk-accent));\r
  --cmdk-ink: var(--cg-ink, #131316);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
}\r
.cg-cmdk[data-theme='dark'] {\r
  --cmdk-bg: var(--cg-card, #131316);\r
  --cmdk-fg: var(--cg-card-fg, var(--cg-fg, #f3f1ec));\r
  --cmdk-muted: var(--cg-muted, #9a978f);\r
  --cmdk-border: var(--cg-border, #2a2a2f);\r
  --cmdk-soft: color-mix(in oklab, var(--cmdk-fg) 7%, var(--cmdk-bg));\r
  --cmdk-shadow: 0 40px 90px -30px rgb(0 0 0 / 0.75);\r
}\r
.cg-cmdk[data-theme='light'] {\r
  --cmdk-bg: var(--cg-card, #ffffff);\r
  --cmdk-fg: var(--cg-card-fg, var(--cg-fg, #17171a));\r
  --cmdk-muted: var(--cg-muted, #5f5c55);\r
  --cmdk-border: var(--cg-border, #e3e0d8);\r
  --cmdk-soft: color-mix(in oklab, var(--cmdk-fg) 5%, var(--cmdk-bg));\r
  --cmdk-shadow: 0 40px 90px -34px rgb(40 30 20 / 0.4);\r
}\r
\r
/* Trigger */\r
.cg-cmdk__trigger {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  min-height: 44px;\r
  max-width: 100%;\r
  padding: 0 8px 0 14px;\r
  border: 1px solid var(--cmdk-border);\r
  border-radius: 12px;\r
  background: var(--cmdk-bg);\r
  color: var(--cmdk-muted);\r
  font: inherit;\r
  font-size: 15px;\r
  cursor: pointer;\r
  transition: border-color 0.2s ease;\r
}\r
.cg-cmdk__trigger:hover {\r
  border-color: color-mix(in oklab, var(--cmdk-accent) 55%, var(--cmdk-border));\r
}\r
.cg-cmdk__trigger:focus-visible,\r
.cg-cmdk__crumb:focus-visible,\r
.cg-cmdk__esc:focus-visible {\r
  outline: 2px solid var(--cmdk-focus);\r
  outline-offset: 2px;\r
}\r
.cg-cmdk__trigger-label {\r
  min-width: 0;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
  margin-right: 12px;\r
}\r
.cg-cmdk__trigger-keys {\r
  min-width: 4.6em;\r
  margin-left: auto;\r
  text-align: center;\r
}\r
\r
/* Dialog */\r
.cg-cmdk__dialog {\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: none;\r
  height: 100%;\r
  max-height: none;\r
  margin: 0;\r
  padding: min(12vh, 120px) 16px 16px;\r
  border: 0;\r
  background: transparent;\r
  color: var(--cmdk-fg);\r
  overflow: auto;\r
  overscroll-behavior: contain;\r
}\r
.cg-cmdk__dialog::backdrop {\r
  background: rgb(8 8 10 / 0.55);\r
  backdrop-filter: blur(3px);\r
}\r
.cg-cmdk__dialog .cg-cmdk__panel {\r
  margin: 0 auto;\r
  transition: opacity 0.22s ease, transform 0.32s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
@starting-style {\r
  .cg-cmdk__dialog[open] .cg-cmdk__panel {\r
    opacity: 0;\r
    transform: translateY(-10px) scale(0.985);\r
  }\r
}\r
\r
/* Inline mode sizes itself, so it also works inside centring grid or flex parents */\r
.cg-cmdk--inline {\r
  width: min(640px, 100%);\r
}\r
\r
/* Panel */\r
.cg-cmdk__panel {\r
  position: relative;\r
  box-sizing: border-box;\r
  display: flex;\r
  flex-direction: column;\r
  width: min(640px, 100%);\r
  max-height: min(560px, 76vh);\r
  container-type: inline-size;\r
  overflow: hidden;\r
  border: 1px solid var(--cmdk-border);\r
  border-radius: 18px;\r
  background: var(--cmdk-bg);\r
  color: var(--cmdk-fg);\r
  box-shadow: var(--cmdk-shadow);\r
  text-align: left;\r
}\r
.cg-cmdk__panel[data-inline] {\r
  box-shadow: none;\r
  max-height: 520px;\r
}\r
.cg-cmdk__panel::before {\r
  content: '';\r
  position: absolute;\r
  inset: -1px -1px auto;\r
  height: 120px;\r
  border-radius: inherit;\r
  background: radial-gradient(60% 100% at 18% 0%, color-mix(in oklab, var(--cmdk-accent) 22%, transparent), transparent 70%);\r
  pointer-events: none;\r
}\r
.cg-cmdk__panel[data-decoration='none']::before {\r
  display: none;\r
}\r
\r
.cg-cmdk__head {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  min-height: 64px;\r
  padding: 0 12px 0 18px;\r
  border-bottom: 1px solid var(--cmdk-border);\r
}\r
.cg-cmdk__head::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  bottom: -1px;\r
  height: 2px;\r
  background: var(--cmdk-accent);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
  transition: transform 0.45s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-cmdk__head:focus-within::after {\r
  transform: scaleX(1);\r
}\r
.cg-cmdk__search {\r
  display: grid;\r
  flex: none;\r
  color: var(--cmdk-muted);\r
}\r
.cg-cmdk__crumb {\r
  flex: none;\r
  display: inline-flex;\r
  align-items: center;\r
  min-height: 44px;\r
  max-width: 40%;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 10px;\r
  background: transparent;\r
  font: inherit;\r
  cursor: pointer;\r
}\r
.cg-cmdk__chip {\r
  display: block;\r
  padding: 7px 10px;\r
  border-radius: 8px;\r
  background: var(--cmdk-accent);\r
  color: var(--cmdk-ink);\r
  font-size: 13px;\r
  font-weight: 600;\r
  line-height: 1.2;\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
.cg-cmdk__input {\r
  flex: 1;\r
  min-width: 0;\r
  min-height: 44px;\r
  padding: 0;\r
  border: 0;\r
  outline: 0;\r
  background: transparent;\r
  color: var(--cmdk-fg);\r
  font-family: var(--cg-font-display, inherit);\r
  font-size: 19px;\r
  letter-spacing: -0.01em;\r
}\r
.cg-cmdk__input::placeholder {\r
  color: var(--cmdk-muted);\r
  opacity: 1;\r
}\r
.cg-cmdk__esc {\r
  flex: none;\r
  min-width: 44px;\r
  min-height: 44px;\r
  padding: 0 6px;\r
  border: 0;\r
  background: transparent;\r
  color: var(--cmdk-muted);\r
  font: 500 12px/1 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  cursor: pointer;\r
  border-radius: 10px;\r
}\r
.cg-cmdk__esc:hover {\r
  color: var(--cmdk-fg);\r
}\r
\r
/* Results */\r
.cg-cmdk__scroller {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  overflow-y: auto;\r
  overscroll-behavior: contain;\r
  padding: 8px;\r
  scrollbar-width: thin;\r
}\r
.cg-cmdk__marker {\r
  position: absolute;\r
  top: 0;\r
  left: 8px;\r
  right: 8px;\r
  height: 0;\r
  opacity: 0;\r
  border-radius: 12px;\r
  background: color-mix(in oklab, var(--cmdk-accent) 15%, var(--cmdk-bg));\r
  pointer-events: none;\r
  transition: transform 0.26s cubic-bezier(0.2, 0.9, 0.2, 1), height 0.26s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-cmdk__marker::before {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  top: 12px;\r
  bottom: 12px;\r
  width: 3px;\r
  border-radius: 3px;\r
  background: var(--cmdk-accent);\r
}\r
.cg-cmdk__list {\r
  position: relative;\r
}\r
.cg-cmdk__group + .cg-cmdk__group {\r
  margin-top: 6px;\r
}\r
.cg-cmdk__heading {\r
  padding: 10px 14px 6px;\r
  color: var(--cmdk-muted);\r
  font: 600 11px/1.2 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-cmdk__option {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  min-height: 48px;\r
  padding: 8px 12px 8px 16px;\r
  border-radius: 12px;\r
  cursor: pointer;\r
  user-select: none;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
.cg-cmdk__option[aria-disabled='true'] {\r
  cursor: not-allowed;\r
}\r
.cg-cmdk__option[aria-disabled='true'] .cg-cmdk__label,\r
.cg-cmdk__option[aria-disabled='true'] .cg-cmdk__icon {\r
  text-decoration: line-through;\r
  text-decoration-thickness: 1px;\r
  color: var(--cmdk-muted);\r
}\r
.cg-cmdk__icon {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 32px;\r
  height: 32px;\r
  border-radius: 9px;\r
  background: var(--cmdk-soft);\r
  color: var(--cmdk-muted);\r
  transition: color 0.2s ease;\r
}\r
.cg-cmdk__option[aria-selected='true'] .cg-cmdk__icon {\r
  color: var(--cmdk-fg);\r
}\r
.cg-cmdk__text {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  flex: 1;\r
  min-width: 0;\r
}\r
.cg-cmdk__label {\r
  font-size: 15px;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-cmdk__hint {\r
  color: var(--cmdk-muted);\r
  font-size: 13px;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-cmdk__match {\r
  font-weight: 650;\r
  text-decoration: underline;\r
  text-decoration-color: var(--cmdk-accent);\r
  text-decoration-thickness: 2px;\r
  text-underline-offset: 3px;\r
}\r
.cg-cmdk__keys {\r
  display: inline-flex;\r
  flex: none;\r
  gap: 4px;\r
}\r
.cg-cmdk__more {\r
  flex: none;\r
  color: var(--cmdk-muted);\r
  font-size: 20px;\r
  line-height: 1;\r
}\r
.cg-cmdk__kbd {\r
  display: inline-grid;\r
  place-items: center;\r
  box-sizing: border-box;\r
  min-width: 22px;\r
  height: 22px;\r
  padding: 0 6px;\r
  border: 1px solid var(--cmdk-border);\r
  border-bottom-width: 2px;\r
  border-radius: 6px;\r
  background: var(--cmdk-bg);\r
  color: var(--cmdk-muted);\r
  font: 500 11px/1 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
}\r
.cg-cmdk__empty {\r
  display: grid;\r
  gap: 4px;\r
  justify-items: center;\r
  padding: 40px 16px 44px;\r
  color: var(--cmdk-muted);\r
  font-size: 14px;\r
  text-align: center;\r
  overflow-wrap: anywhere;\r
}\r
.cg-cmdk__empty strong {\r
  color: var(--cmdk-fg);\r
  font-size: 16px;\r
  font-weight: 600;\r
}\r
\r
.cg-cmdk__foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 18px;\r
  padding: 10px 16px;\r
  border-top: 1px solid var(--cmdk-border);\r
  color: var(--cmdk-muted);\r
  font-size: 12px;\r
}\r
.cg-cmdk__foot > span {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
}\r
.cg-cmdk__count {\r
  margin-left: auto;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-cmdk__sr {\r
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
@container (max-width: 440px) {\r
  .cg-cmdk__keys,\r
  .cg-cmdk__foot > span:not(.cg-cmdk__count) {\r
    display: none;\r
  }\r
  .cg-cmdk__head {\r
    padding-left: 14px;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-cmdk__marker,\r
  .cg-cmdk__icon,\r
  .cg-cmdk__head::after,\r
  .cg-cmdk__dialog .cg-cmdk__panel,\r
  .cg-cmdk__trigger {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-cmdk__marker,\r
  .cg-cmdk__panel::before {\r
    display: none;\r
  }\r
  .cg-cmdk__option[aria-selected='true'] {\r
    forced-color-adjust: none;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-cmdk__option[aria-selected='true'] .cg-cmdk__hint,\r
  .cg-cmdk__option[aria-selected='true'] .cg-cmdk__more {\r
    color: HighlightText;\r
  }\r
  .cg-cmdk__option[aria-selected='true'] .cg-cmdk__icon,\r
  .cg-cmdk__option[aria-selected='true'] .cg-cmdk__kbd {\r
    color: HighlightText;\r
    background: Highlight;\r
    border-color: HighlightText;\r
  }\r
  .cg-cmdk__option[aria-disabled='true'] {\r
    color: GrayText;\r
  }\r
  .cg-cmdk__head::after {\r
    background: Highlight;\r
  }\r
  .cg-cmdk__chip {\r
    border: 1px solid ButtonText;\r
  }\r
}\r
`;export{e as default};