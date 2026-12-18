var e=`.cg-ph {\r
  display: grid;\r
  align-content: center;\r
  --ph-accent: var(--cg-accent, var(--ph-accent-prop, #ff4d5e));\r
  --ph-focus: var(--cg-focus, var(--ph-accent));\r
  --ph-on-accent: var(--cg-accent-text, var(--cg-ink, #170b0d));\r
  position: relative;\r
  isolation: isolate;\r
  overflow: clip;\r
  box-sizing: border-box;\r
  width: 100%;\r
  padding: clamp(40px, 8vw, 104px) clamp(16px, 5vw, 64px);\r
  background: var(--ph-bg);\r
  color: var(--ph-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-ph[data-theme='dark'] {\r
  --ph-bg: var(--cg-bg, #120c0d);\r
  --ph-fg: var(--cg-fg, #f7efed);\r
  --ph-muted: var(--cg-muted, #b5a3a1);\r
  --ph-card: var(--cg-card, #1c1415);\r
  --ph-card-fg: var(--cg-card-fg, var(--ph-fg));\r
  --ph-border: var(--cg-border, #3a2b2d);\r
  --ph-mark: var(--ph-accent);\r
  --ph-shadow: 0 40px 80px -40px rgb(0 0 0 / 0.8);\r
}\r
.cg-ph[data-theme='light'] {\r
  --ph-bg: var(--cg-bg, #fbf6f3);\r
  --ph-fg: var(--cg-fg, #1e1214);\r
  --ph-muted: var(--cg-muted, #6b5856);\r
  --ph-card: var(--cg-card, #ffffff);\r
  --ph-card-fg: var(--cg-card-fg, var(--ph-fg));\r
  --ph-border: var(--cg-border, #eadbd7);\r
  --ph-mark: var(--ph-fg);\r
  --ph-shadow: 0 40px 80px -48px rgb(60 20 24 / 0.35);\r
}\r
.cg-ph *,\r
.cg-ph *::before,\r
.cg-ph *::after {\r
  box-sizing: border-box;\r
}\r
\r
/* Decoration: a crimson bloom behind the box and faint ruled lines */\r
.cg-ph__glow {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  pointer-events: none;\r
  background:\r
    radial-gradient(42% 38% at 30% 62%, color-mix(in oklab, var(--ph-accent) 20%, transparent), transparent 70%),\r
    repeating-linear-gradient(to bottom, transparent 0 39px, color-mix(in oklab, var(--ph-fg) 5%, transparent) 39px 40px);\r
  mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent);\r
}\r
.cg-ph[data-decoration='none'] .cg-ph__glow {\r
  display: none;\r
}\r
\r
.cg-ph__inner {\r
  width: 100%;\r
  container-type: inline-size;\r
  max-width: 1200px;\r
  margin: 0 auto;\r
}\r
.cg-ph__grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: 24px;\r
}\r
\r
/* Headline */\r
.cg-ph__head {\r
  min-width: 0;\r
  margin-bottom: 8px;\r
}\r
.cg-ph__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin: 0 0 20px;\r
  color: var(--ph-muted);\r
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ph__eyebrow::before {\r
  content: '';\r
  flex: none;\r
  width: 22px;\r
  height: 2px;\r
  background: var(--ph-accent);\r
}\r
.cg-ph__title {\r
  margin: 0;\r
  max-width: 15ch;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(38px, 8.4cqi, 100px);\r
  font-weight: 700;\r
  line-height: 0.98;\r
  letter-spacing: -0.04em;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ph__caret {\r
  display: inline-block;\r
  width: 0.09em;\r
  height: 0.78em;\r
  margin-left: 0.08em;\r
  vertical-align: -0.04em;\r
  background: var(--ph-accent);\r
}\r
.cg-ph__text {\r
  max-width: 54ch;\r
  margin: 22px 0 0;\r
  color: var(--ph-muted);\r
  font-size: clamp(16px, 2.1cqi, 19px);\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
\r
/* Prompt box */\r
.cg-ph__form {\r
  min-width: 0;\r
  padding: 14px;\r
  border: 1px solid var(--ph-border);\r
  border-radius: 22px;\r
  background: var(--ph-card);\r
  color: var(--ph-card-fg);\r
  box-shadow: var(--ph-shadow);\r
}\r
.cg-ph__bar {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 4px 12px;\r
  min-height: 44px;\r
  padding: 0 4px 6px 8px;\r
}\r
.cg-ph__label {\r
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ph__state {\r
  color: var(--ph-muted);\r
  font-size: 13px;\r
}\r
.cg-ph__pause {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  min-height: 44px;\r
  padding: 0 12px;\r
  border: 1px solid transparent;\r
  border-radius: 12px;\r
  background: transparent;\r
  color: var(--ph-muted);\r
  font: inherit;\r
  font-size: 13px;\r
  cursor: pointer;\r
  transition: color 0.2s ease, border-color 0.2s ease;\r
}\r
.cg-ph__pause:hover {\r
  color: var(--ph-card-fg);\r
  border-color: var(--ph-border);\r
}\r
.cg-ph__pause[data-paused] {\r
  color: var(--ph-card-fg);\r
}\r
\r
.cg-ph__field {\r
  position: relative;\r
  contain: inline-size;\r
  border: 1px solid color-mix(in oklab, var(--ph-card-fg) 48%, var(--ph-card));\r
  border-radius: 14px;\r
  background: color-mix(in oklab, var(--ph-card-fg) 3%, var(--ph-card));\r
  transition: border-color 0.2s ease;\r
}\r
.cg-ph__field:focus-within {\r
  border-color: var(--ph-accent);\r
  outline: 2px solid var(--ph-focus);\r
  outline-offset: 3px;\r
}\r
.cg-ph__input,\r
.cg-ph__ghost {\r
  padding: 16px 18px;\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(17px, 2.4cqi, 21px);\r
  line-height: 1.5;\r
  letter-spacing: -0.005em;\r
  white-space: pre-wrap;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ph__input {\r
  display: block;\r
  width: 100%;\r
  min-height: calc(3 * 1.5em + 32px);\r
  max-height: 18em;\r
  field-sizing: content;\r
  margin: 0;\r
  border: 0;\r
  border-radius: inherit;\r
  outline: 0;\r
  background: transparent;\r
  color: var(--ph-card-fg);\r
  resize: vertical;\r
}\r
.cg-ph__input::placeholder {\r
  color: var(--ph-muted);\r
  opacity: 1;\r
}\r
.cg-ph__field[data-ghost] .cg-ph__input::placeholder {\r
  color: transparent;\r
}\r
.cg-ph__ghost {\r
  position: absolute;\r
  inset: 0;\r
  overflow: hidden;\r
  color: var(--ph-muted);\r
  pointer-events: none;\r
}\r
.cg-ph__cursor {\r
  display: inline-block;\r
  width: 2px;\r
  height: 1.15em;\r
  margin-left: 2px;\r
  vertical-align: -0.2em;\r
  background: var(--ph-accent);\r
}\r
\r
.cg-ph__foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 10px 16px;\r
  padding: 12px 2px 2px 8px;\r
}\r
.cg-ph__hint {\r
  flex: 1 1 14em;\r
  margin: 0;\r
  color: var(--ph-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
.cg-ph__hint[data-error] {\r
  color: var(--ph-card-fg);\r
  font-weight: 600;\r
}\r
.cg-ph__hint[data-error]::before {\r
  content: '! ';\r
  color: var(--ph-mark);\r
}\r
.cg-ph__send {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 10px;\r
  min-width: 112px;\r
  min-height: 48px;\r
  margin-left: auto;\r
  padding: 0 20px;\r
  border: 1px solid transparent;\r
  border-radius: 14px;\r
  background: var(--ph-accent);\r
  color: var(--ph-on-accent);\r
  font: inherit;\r
  font-size: 16px;\r
  font-weight: 650;\r
  cursor: pointer;\r
  transition: transform 0.2s ease, filter 0.2s ease;\r
}\r
.cg-ph__send:hover {\r
  filter: brightness(1.08);\r
}\r
.cg-ph__send:active {\r
  transform: translateY(1px);\r
}\r
.cg-ph__send:focus-visible,\r
.cg-ph__pause:focus-visible,\r
.cg-ph__chip:focus-visible {\r
  outline: 2px solid var(--ph-focus);\r
  outline-offset: 2px;\r
}\r
\r
/* Examples: a numbered index, not pills */\r
.cg-ph__chips {\r
  min-width: 0;\r
}\r
.cg-ph__chips-title {\r
  margin: 0 0 6px;\r
  color: var(--ph-muted);\r
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-ph__chip-list {\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-ph__chip-list li {\r
  border-top: 1px solid var(--ph-border);\r
}\r
.cg-ph__chip-list li:last-child {\r
  border-bottom: 1px solid var(--ph-border);\r
}\r
.cg-ph__chip {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 14px;\r
  width: 100%;\r
  min-height: 48px;\r
  padding: 12px 6px;\r
  border: 0;\r
  border-radius: 8px;\r
  background: transparent;\r
  color: var(--ph-fg);\r
  font: inherit;\r
  font-size: 15px;\r
  line-height: 1.4;\r
  text-align: left;\r
  cursor: pointer;\r
}\r
.cg-ph__num {\r
  flex: none;\r
  color: var(--ph-mark);\r
  font: 600 12px/1 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.06em;\r
}\r
.cg-ph__chip-text {\r
  min-width: 0;\r
  overflow-wrap: anywhere;\r
  transition: transform 0.25s cubic-bezier(0.2, 0.9, 0.2, 1);\r
}\r
.cg-ph__chip:hover .cg-ph__chip-text {\r
  transform: translateX(4px);\r
  text-decoration: underline;\r
  text-decoration-color: var(--ph-accent);\r
  text-decoration-thickness: 2px;\r
  text-underline-offset: 4px;\r
}\r
\r
/* Sample reply, joined to the box by an elbow line */\r
.cg-ph__preview {\r
  position: relative;\r
  min-width: 0;\r
  margin: 0 0 0 22px;\r
  padding: 20px 22px 24px;\r
  border-left: 2px solid var(--ph-accent);\r
  border-radius: 0 18px 18px 0;\r
  background: color-mix(in oklab, var(--ph-card) 70%, var(--ph-bg));\r
}\r
.cg-ph__preview::before {\r
  content: '';\r
  position: absolute;\r
  right: 100%;\r
  top: -24px;\r
  width: 22px;\r
  height: 52px;\r
  border-left: 2px solid var(--ph-accent);\r
  border-bottom: 2px solid var(--ph-accent);\r
  border-bottom-left-radius: 14px;\r
}\r
.cg-ph__cap {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 12px;\r
  margin-bottom: 14px;\r
}\r
.cg-ph__badge {\r
  padding: 4px 10px;\r
  border: 1px dashed var(--ph-accent);\r
  border-radius: 999px;\r
  color: var(--ph-fg);\r
  font: 600 11px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-ph__note {\r
  color: var(--ph-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ph__replies {\r
  display: grid;\r
}\r
.cg-ph__replies > * {\r
  grid-area: 1 / 1;\r
  min-width: 0;\r
}\r
.cg-ph__reply {\r
  visibility: hidden;\r
  opacity: 0;\r
  transform: translateY(8px);\r
  transition: opacity 0.3s ease, transform 0.45s cubic-bezier(0.2, 0.9, 0.2, 1), visibility 0s linear 0.45s;\r
}\r
.cg-ph__reply[data-on] {\r
  visibility: visible;\r
  opacity: 1;\r
  transform: none;\r
  transition-delay: 0s;\r
}\r
.cg-ph__replies[data-phase='thinking'] .cg-ph__reply[data-on],\r
.cg-ph__replies[data-phase='clear'] .cg-ph__reply[data-on] {\r
  visibility: hidden;\r
  opacity: 0;\r
  transform: translateY(8px);\r
  transition-delay: 0s, 0s, 0.45s;\r
}\r
.cg-ph__ask {\r
  margin: 0 0 8px;\r
  color: var(--ph-muted);\r
  font-size: 14px;\r
  line-height: 1.45;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ph__reply-text {\r
  max-width: 62ch;\r
  margin: 0;\r
  font-size: clamp(16px, 2.2cqi, 19px);\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
.cg-ph__empty {\r
  color: var(--ph-muted);\r
}\r
.cg-ph__thinking {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  align-self: start;\r
  margin: 0;\r
  color: var(--ph-muted);\r
  font-size: 14px;\r
  opacity: 0;\r
  transition: opacity 0.25s ease;\r
}\r
.cg-ph__replies[data-phase='thinking'] .cg-ph__thinking {\r
  opacity: 1;\r
}\r
.cg-ph__dots {\r
  width: 26px;\r
  height: 6px;\r
  background: radial-gradient(circle, var(--ph-accent) 2.5px, transparent 3px) 0 50% / 10px 6px repeat-x;\r
}\r
.cg-ph__sr {\r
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
/* Wide: a staircase from headline to box to reply */\r
@container (min-width: 760px) {\r
  .cg-ph__grid {\r
    grid-template-columns: repeat(12, minmax(0, 1fr));\r
    column-gap: 24px;\r
    row-gap: 32px;\r
  }\r
  .cg-ph__head {\r
    grid-column: 1 / span 10;\r
  }\r
  .cg-ph__form {\r
    grid-column: 1 / span 8;\r
  }\r
  .cg-ph__chips {\r
    grid-column: 9 / span 4;\r
    align-self: start;\r
    padding-top: 6px;\r
  }\r
  .cg-ph__preview {\r
    grid-column: 4 / span 9;\r
    margin-left: 0;\r
  }\r
  .cg-ph__preview::before {\r
    top: -32px;\r
    width: calc((100cqi - 264px) / 8 + 48px);\r
    height: 64px;\r
    border-bottom-left-radius: 22px;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-ph .cg-ph__reply,\r
  .cg-ph .cg-ph__replies .cg-ph__reply[data-on],\r
  .cg-ph__thinking,\r
  .cg-ph__chip-text,\r
  .cg-ph__send,\r
  .cg-ph__pause,\r
  .cg-ph__field {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-ph__glow {\r
    display: none;\r
  }\r
  .cg-ph__send,\r
  .cg-ph__pause,\r
  .cg-ph__badge {\r
    border: 1px solid ButtonText;\r
  }\r
  .cg-ph__field {\r
    border-color: CanvasText;\r
  }\r
  .cg-ph__field:focus-within {\r
    outline-color: Highlight;\r
  }\r
  .cg-ph__ghost {\r
    color: GrayText;\r
  }\r
  .cg-ph__caret,\r
  .cg-ph__cursor,\r
  .cg-ph__eyebrow::before {\r
    forced-color-adjust: none;\r
    background: CanvasText;\r
  }\r
  .cg-ph__preview,\r
  .cg-ph__preview::before {\r
    border-color: CanvasText;\r
  }\r
  .cg-ph__dots {\r
    forced-color-adjust: none;\r
    background: radial-gradient(circle, CanvasText 2.5px, transparent 3px) 0 50% / 10px 6px repeat-x;\r
  }\r
}\r
`;export{e as default};