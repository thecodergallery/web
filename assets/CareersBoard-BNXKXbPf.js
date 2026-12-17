var e=`.cg-crb {\r
  --crb-accent: var(--cg-accent, var(--crb-accent-prop, #22b07d));\r
  --crb-focus: var(--cg-focus, var(--crb-strong));\r
  --crb-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  --crb-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\r
  position: relative;\r
  box-sizing: border-box;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  container-type: inline-size;\r
  isolation: isolate;\r
  interpolate-size: allow-keywords;\r
  padding: clamp(20px, 4.5vw, 56px);\r
  border: 1px solid var(--crb-border);\r
  border-radius: 28px;\r
  background: var(--crb-bg);\r
  color: var(--crb-fg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
  text-align: left;\r
}\r
.cg-crb[data-theme='dark'] {\r
  --crb-bg: var(--cg-bg, #0f1412);\r
  --crb-fg: var(--cg-fg, #e9f3ee);\r
  --crb-card: var(--cg-card, #161d1a);\r
  --crb-card-fg: var(--cg-card-fg, var(--cg-fg, #e9f3ee));\r
  --crb-muted: var(--cg-muted, #9fb2a9);\r
  --crb-border: var(--cg-border, #26322d);\r
  --crb-control: #7a968a;\r
  --crb-strong: var(--cg-accent-text, var(--crb-accent));\r
  --crb-fill: var(--crb-accent);\r
  --crb-on-fill: var(--cg-ink, #0f1412);\r
  --crb-mark: color-mix(in oklab, var(--crb-accent) 35%, var(--crb-card));\r
  --crb-shadow: 0 24px 50px -28px rgb(0 0 0 / 0.75);\r
  --crb-shadow-lift: 0 20px 40px -18px rgb(0 0 0 / 0.55), 0 0 0 1px color-mix(in oklab, var(--crb-accent) 30%, transparent);\r
}\r
.cg-crb[data-theme='light'] {\r
  --crb-bg: var(--cg-bg, #f5f8f6);\r
  --crb-fg: var(--cg-fg, #12201a);\r
  --crb-card: var(--cg-card, #ffffff);\r
  --crb-card-fg: var(--cg-card-fg, var(--cg-fg, #12201a));\r
  --crb-muted: var(--cg-muted, #4f625a);\r
  --crb-border: var(--cg-border, #d8e3dd);\r
  --crb-control: #7b9187;\r
  --crb-strong: var(--cg-accent-text, color-mix(in oklab, var(--crb-accent) 60%, #062218));\r
  --crb-fill: var(--crb-strong);\r
  --crb-on-fill: var(--cg-paper, #ffffff);\r
  --crb-mark: color-mix(in oklab, var(--crb-accent) 28%, var(--crb-card));\r
  --crb-shadow: 0 20px 44px -26px rgb(20 40 30 / 0.3);\r
  --crb-shadow-lift: 0 18px 36px -16px rgb(20 40 30 / 0.22), 0 0 0 1px color-mix(in oklab, var(--crb-accent) 24%, transparent);\r
}\r
.cg-crb::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    radial-gradient(60% 380px at 0% 0%, color-mix(in oklab, var(--crb-accent) 20%, transparent), transparent 72%),\r
    repeating-linear-gradient(115deg, color-mix(in oklab, var(--crb-accent) 7%, transparent) 0 1px, transparent 1px 16px);\r
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 420px);\r
  mask-image: linear-gradient(to bottom, #000, transparent 420px);\r
  pointer-events: none;\r
}\r
.cg-crb[data-decoration='none']::before {\r
  display: none;\r
}\r
.cg-crb button,\r
.cg-crb input {\r
  font-family: inherit;\r
  -webkit-tap-highlight-color: transparent;\r
}\r
.cg-crb button:focus-visible,\r
.cg-crb a:focus-visible,\r
.cg-crb__input:focus-visible,\r
.cg-crb__sum:focus-visible {\r
  outline: 2px solid var(--crb-focus);\r
  outline-offset: 2px;\r
}\r
\r
/* Heading */\r
.cg-crb__head {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) auto;\r
  align-items: end;\r
  gap: 20px 40px;\r
  margin-bottom: 32px;\r
}\r
.cg-crb__intro {\r
  display: grid;\r
  gap: 12px;\r
  min-width: 0;\r
  max-width: 720px;\r
}\r
.cg-crb__kicker {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 8px 12px;\r
}\r
.cg-crb__eyebrow {\r
  color: var(--crb-strong);\r
  font: 600 12px/1.3 var(--crb-mono);\r
  letter-spacing: 0.16em;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__note {\r
  padding: 3px 10px;\r
  border: 1px solid var(--crb-border);\r
  border-radius: 999px;\r
  color: var(--crb-muted);\r
  font-size: 12px;\r
  line-height: 1.4;\r
}\r
.cg-crb__title {\r
  margin: 0;\r
  font-family: var(--crb-display);\r
  font-size: clamp(34px, 6.4cqi, 68px);\r
  font-weight: 700;\r
  line-height: 1;\r
  letter-spacing: -0.035em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__text {\r
  margin: 0;\r
  max-width: 60ch;\r
  color: var(--crb-muted);\r
  font-size: 16px;\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__total {\r
  display: grid;\r
  justify-items: end;\r
  gap: 2px;\r
  margin: 0;\r
  text-align: right;\r
}\r
.cg-crb__total strong {\r
  color: var(--crb-strong);\r
  font-family: var(--crb-display);\r
  font-size: clamp(48px, 9cqi, 88px);\r
  font-weight: 700;\r
  line-height: 0.95;\r
  letter-spacing: -0.04em;\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-crb__total span {\r
  color: var(--crb-muted);\r
  font-size: 14px;\r
}\r
\r
/* Search and filters */\r
.cg-crb__panel {\r
  display: grid;\r
  gap: 18px;\r
  padding: clamp(16px, 2.6cqi, 24px);\r
  border: 1px solid var(--crb-border);\r
  border-radius: 22px;\r
  background: var(--crb-card);\r
  color: var(--crb-card-fg);\r
  box-shadow: var(--crb-shadow);\r
}\r
.cg-crb__search {\r
  display: grid;\r
  gap: 8px;\r
}\r
.cg-crb__label {\r
  color: var(--crb-muted);\r
  font: 600 12px/1.3 var(--crb-mono);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-crb__field {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
}\r
.cg-crb__field svg {\r
  position: absolute;\r
  left: 14px;\r
  color: var(--crb-muted);\r
  pointer-events: none;\r
}\r
.cg-crb__input {\r
  box-sizing: border-box;\r
  width: 100%;\r
  min-width: 0;\r
  min-height: 50px;\r
  padding: 0 16px 0 44px;\r
  border: 1px solid var(--crb-control);\r
  border-radius: 14px;\r
  background: var(--crb-bg);\r
  color: var(--crb-fg);\r
  font-size: 16px;\r
  transition: border-color 0.2s, box-shadow 0.2s;\r
}\r
.cg-crb__input:focus-visible {\r
  border-color: var(--crb-accent);\r
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--crb-accent) 22%, transparent);\r
}\r
.cg-crb__input::placeholder {\r
  color: var(--crb-muted);\r
  opacity: 1;\r
}\r
.cg-crb__group {\r
  display: grid;\r
  grid-template-columns: 96px minmax(0, 1fr);\r
  align-items: center;\r
  gap: 8px 16px;\r
}\r
.cg-crb__chips {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
.cg-crb__chip {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  box-sizing: border-box;\r
  min-height: 44px;\r
  max-width: 100%;\r
  padding: 0 14px;\r
  border: 1px solid var(--crb-control);\r
  border-radius: 12px;\r
  background: transparent;\r
  color: var(--crb-card-fg);\r
  font-size: 14px;\r
  font-weight: 600;\r
  line-height: 1.2;\r
  text-align: left;\r
  overflow-wrap: anywhere;\r
  cursor: pointer;\r
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;\r
}\r
.cg-crb__chip svg {\r
  flex: none;\r
  color: var(--crb-strong);\r
}\r
.cg-crb__chip:hover {\r
  border-color: var(--crb-strong);\r
}\r
.cg-crb__chip[aria-pressed='true'] {\r
  border-color: var(--crb-fill);\r
  background: var(--crb-fill);\r
  color: var(--crb-on-fill);\r
  box-shadow: 0 10px 22px -12px color-mix(in oklab, var(--crb-accent) 70%, transparent);\r
}\r
.cg-crb__chip[aria-pressed='true']::before {\r
  content: '✓';\r
  font-weight: 800;\r
}\r
.cg-crb__chip[aria-pressed='true'] svg {\r
  color: inherit;\r
}\r
.cg-crb__chip-n {\r
  padding: 1px 7px;\r
  border-radius: 999px;\r
  background: color-mix(in oklab, currentColor 14%, transparent);\r
  font: 600 12px/1.4 var(--crb-mono);\r
  font-variant-numeric: tabular-nums;\r
}\r
.cg-crb__switch {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  justify-self: start;\r
  min-height: 44px;\r
  font-size: 14px;\r
  font-weight: 600;\r
  cursor: pointer;\r
}\r
.cg-crb__check {\r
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
.cg-crb__track {\r
  position: relative;\r
  flex: none;\r
  box-sizing: border-box;\r
  width: 46px;\r
  height: 28px;\r
  border: 1.5px solid var(--crb-control);\r
  border-radius: 999px;\r
  background: var(--crb-bg);\r
  transition: background-color 0.25s, border-color 0.25s;\r
}\r
.cg-crb__thumb {\r
  position: absolute;\r
  top: 3.5px;\r
  left: 3.5px;\r
  width: 18px;\r
  height: 18px;\r
  border-radius: 50%;\r
  background: var(--crb-muted);\r
  transition: transform 0.25s cubic-bezier(0.3, 1.4, 0.5, 1), background-color 0.25s;\r
}\r
.cg-crb__check:checked + .cg-crb__track {\r
  border-color: var(--crb-fill);\r
  background: var(--crb-fill);\r
}\r
.cg-crb__check:checked + .cg-crb__track .cg-crb__thumb {\r
  background: var(--crb-on-fill);\r
  transform: translateX(18px);\r
}\r
.cg-crb__check:focus-visible + .cg-crb__track {\r
  outline: 2px solid var(--crb-focus);\r
  outline-offset: 2px;\r
}\r
\r
/* Count line */\r
.cg-crb__status {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 4px 16px;\r
  margin: 22px 0 6px;\r
}\r
.cg-crb__count {\r
  margin: 0;\r
  color: var(--crb-muted);\r
  font: 500 13px/1.4 var(--crb-mono);\r
}\r
.cg-crb__clear {\r
  min-height: 44px;\r
  padding: 0 4px;\r
  border: 0;\r
  background: transparent;\r
  color: var(--crb-strong);\r
  font-size: 14px;\r
  font-weight: 650;\r
  text-decoration: underline;\r
  text-underline-offset: 3px;\r
  cursor: pointer;\r
}\r
\r
/* Teams and roles */\r
.cg-crb__team {\r
  display: grid;\r
  grid-template-columns: minmax(170px, 250px) minmax(0, 1fr);\r
  gap: 14px 40px;\r
  padding: 28px 0;\r
  border-top: 1px solid var(--crb-border);\r
}\r
.cg-crb__spine {\r
  position: sticky;\r
  top: 16px;\r
  display: grid;\r
  align-self: start;\r
  gap: 6px;\r
  min-width: 0;\r
}\r
.cg-crb__team-name {\r
  margin: 0;\r
  font-family: var(--crb-display);\r
  font-size: 26px;\r
  font-weight: 650;\r
  line-height: 1.15;\r
  letter-spacing: -0.02em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__team-n {\r
  margin: 0;\r
  color: var(--crb-strong);\r
  font: 600 12.5px/1.4 var(--crb-mono);\r
}\r
.cg-crb__team-blurb {\r
  margin: 0;\r
  color: var(--crb-muted);\r
  font-size: 14px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__roles {\r
  display: grid;\r
  gap: 10px;\r
  min-width: 0;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
.cg-crb__item {\r
  min-width: 0;\r
}\r
.cg-crb__role {\r
  border: 1px solid var(--crb-border);\r
  border-radius: 18px;\r
  background: var(--crb-card);\r
  color: var(--crb-card-fg);\r
  box-shadow: var(--crb-shadow);\r
  transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
.cg-crb__role:hover {\r
  box-shadow: var(--crb-shadow-lift);\r
  transform: translateY(-2px);\r
}\r
.cg-crb__role[open] {\r
  border-color: color-mix(in oklab, var(--crb-accent) 55%, var(--crb-border));\r
  box-shadow: var(--crb-shadow-lift);\r
}\r
.cg-crb__role::details-content {\r
  block-size: 0;\r
  overflow-y: clip;\r
  transition:\r
    block-size 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),\r
    content-visibility 0.35s allow-discrete;\r
}\r
.cg-crb__role[open]::details-content {\r
  block-size: auto;\r
}\r
.cg-crb__sum {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) 44px;\r
  align-items: center;\r
  gap: 16px;\r
  min-height: 44px;\r
  padding: 18px 18px 18px 22px;\r
  border-radius: 17px;\r
  list-style: none;\r
  cursor: pointer;\r
}\r
.cg-crb__sum::-webkit-details-marker {\r
  display: none;\r
}\r
.cg-crb__sum-main {\r
  display: grid;\r
  gap: 10px;\r
  min-width: 0;\r
}\r
.cg-crb__role-title {\r
  font-family: var(--crb-display);\r
  font-size: 19px;\r
  font-weight: 640;\r
  line-height: 1.3;\r
  letter-spacing: -0.01em;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__facts {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px 8px;\r
}\r
.cg-crb__fact {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  max-width: 100%;\r
  padding: 4px 10px;\r
  border-radius: 999px;\r
  background: color-mix(in oklab, var(--crb-card-fg) 6%, var(--crb-card));\r
  color: var(--crb-muted);\r
  font-size: 13px;\r
  line-height: 1.35;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__fact svg {\r
  flex: none;\r
  color: var(--crb-strong);\r
}\r
.cg-crb__fact[data-workplace='remote'] {\r
  background: color-mix(in oklab, var(--crb-accent) 18%, var(--crb-card));\r
  color: var(--crb-card-fg);\r
}\r
.cg-crb__plus {\r
  position: relative;\r
  display: block;\r
  box-sizing: border-box;\r
  width: 44px;\r
  height: 44px;\r
  border: 1px solid var(--crb-control);\r
  border-radius: 50%;\r
  transition: transform 0.35s cubic-bezier(0.3, 1.4, 0.5, 1), background-color 0.25s, color 0.25s, border-color 0.25s;\r
}\r
.cg-crb__plus::before,\r
.cg-crb__plus::after {\r
  content: '';\r
  position: absolute;\r
  top: 50%;\r
  left: 50%;\r
  width: 14px;\r
  height: 2px;\r
  margin: -1px 0 0 -7px;\r
  border-radius: 2px;\r
  background: currentColor;\r
}\r
.cg-crb__plus::after {\r
  transform: rotate(90deg);\r
}\r
.cg-crb__sum:hover .cg-crb__plus {\r
  border-color: var(--crb-strong);\r
}\r
.cg-crb__role[open] .cg-crb__plus {\r
  border-color: var(--crb-fill);\r
  background: var(--crb-fill);\r
  color: var(--crb-on-fill);\r
  transform: rotate(135deg);\r
}\r
.cg-crb__detail {\r
  display: grid;\r
  justify-items: start;\r
  gap: 12px;\r
  margin: 0 22px;\r
  padding: 18px 0 22px;\r
  border-top: 1px dashed var(--crb-border);\r
}\r
.cg-crb__summary {\r
  margin: 0;\r
  max-width: 65ch;\r
  font-size: 15px;\r
  line-height: 1.6;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__sub {\r
  margin: 4px 0 0;\r
  color: var(--crb-muted);\r
  font: 600 12px/1.3 var(--crb-mono);\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.cg-crb__duties {\r
  display: grid;\r
  gap: 6px;\r
  margin: 0;\r
  padding-left: 20px;\r
  font-size: 14.5px;\r
  line-height: 1.5;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__duties li::marker {\r
  color: var(--crb-strong);\r
}\r
.cg-crb__apply {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  box-sizing: border-box;\r
  max-width: 100%;\r
  min-height: 46px;\r
  margin-top: 6px;\r
  padding: 10px 20px;\r
  border-radius: 12px;\r
  background: var(--crb-fill);\r
  color: var(--crb-on-fill);\r
  font-size: 15px;\r
  font-weight: 650;\r
  line-height: 1.25;\r
  text-decoration: none;\r
  overflow-wrap: anywhere;\r
  transition: transform 0.2s ease, box-shadow 0.2s ease;\r
}\r
.cg-crb__apply:hover {\r
  box-shadow: 0 14px 28px -14px color-mix(in oklab, var(--crb-accent) 60%, transparent);\r
  transform: translateY(-1px);\r
}\r
.cg-crb__apply svg {\r
  flex: none;\r
  transition: transform 0.25s;\r
}\r
.cg-crb__apply:hover svg {\r
  transform: translateX(3px);\r
}\r
.cg-crb__soon {\r
  margin: 0;\r
  color: var(--crb-muted);\r
  font-size: 14px;\r
  font-style: italic;\r
}\r
.cg-crb__link {\r
  color: var(--crb-strong);\r
  font-weight: 650;\r
  text-decoration: underline;\r
  text-underline-offset: 3px;\r
}\r
.cg-crb__mark {\r
  margin: 0;\r
  padding: 0 1px;\r
  border-radius: 4px;\r
  background: linear-gradient(var(--crb-mark), var(--crb-mark)) no-repeat 0 0 / 100% 100%;\r
  color: inherit;\r
  -webkit-box-decoration-break: clone;\r
  box-decoration-break: clone;\r
  transition: background-size 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
@starting-style {\r
  .cg-crb__mark {\r
    background-size: 0% 100%;\r
  }\r
}\r
\r
/* Empty states */\r
.cg-crb__none {\r
  display: grid;\r
  justify-items: start;\r
  gap: 10px;\r
  margin-top: 16px;\r
  padding: clamp(20px, 4cqi, 32px);\r
  border: 1px dashed var(--crb-control);\r
  border-radius: 20px;\r
}\r
.cg-crb__none-title {\r
  margin: 0;\r
  font-family: var(--crb-display);\r
  font-size: 20px;\r
  font-weight: 650;\r
  line-height: 1.3;\r
  overflow-wrap: anywhere;\r
}\r
.cg-crb__none-text {\r
  margin: 0;\r
  color: var(--crb-muted);\r
  font-size: 15px;\r
  line-height: 1.5;\r
}\r
.cg-crb__none-actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 4px 20px;\r
}\r
.cg-crb__none-actions .cg-crb__link {\r
  display: inline-flex;\r
  align-items: center;\r
  min-height: 44px;\r
}\r
.cg-crb__open {\r
  margin: 28px 0 0;\r
  color: var(--crb-muted);\r
  font-size: 15px;\r
  line-height: 1.6;\r
}\r
.cg-crb__sr {\r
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
@container (max-width: 720px) {\r
  .cg-crb__team {\r
    grid-template-columns: minmax(0, 1fr);\r
    padding: 22px 0;\r
  }\r
  .cg-crb__spine {\r
    position: static;\r
  }\r
}\r
@container (max-width: 560px) {\r
  .cg-crb__head {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .cg-crb__total {\r
    display: flex;\r
    flex-wrap: wrap;\r
    align-items: baseline;\r
    gap: 4px 10px;\r
    text-align: left;\r
  }\r
  .cg-crb__group {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  .cg-crb__sum {\r
    padding: 16px 14px 16px 16px;\r
    gap: 10px;\r
  }\r
  .cg-crb__detail {\r
    margin: 0 16px;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-crb__chip,\r
  .cg-crb__track,\r
  .cg-crb__thumb,\r
  .cg-crb__role,\r
  .cg-crb__role::details-content,\r
  .cg-crb__plus,\r
  .cg-crb__apply,\r
  .cg-crb__apply svg,\r
  .cg-crb__mark {\r
    transition: none;\r
  }\r
  .cg-crb__role:hover {\r
    transform: none;\r
  }\r
  .cg-crb__apply:hover {\r
    transform: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-crb::before {\r
    display: none;\r
  }\r
  .cg-crb__chip[aria-pressed='true'],\r
  .cg-crb__role[open] .cg-crb__plus,\r
  .cg-crb__apply {\r
    forced-color-adjust: none;\r
    border-color: Highlight;\r
    background: Highlight;\r
    color: HighlightText;\r
  }\r
  .cg-crb__check:checked + .cg-crb__track {\r
    forced-color-adjust: none;\r
    border-color: Highlight;\r
    background: Highlight;\r
  }\r
  .cg-crb__thumb {\r
    forced-color-adjust: none;\r
    background: CanvasText;\r
  }\r
  .cg-crb__check:checked + .cg-crb__track .cg-crb__thumb {\r
    background: HighlightText;\r
  }\r
  .cg-crb__mark {\r
    forced-color-adjust: none;\r
    background: Mark;\r
    color: MarkText;\r
  }\r
  .cg-crb__fact {\r
    border: 1px solid CanvasText;\r
  }\r
}\r
`;export{e as default};