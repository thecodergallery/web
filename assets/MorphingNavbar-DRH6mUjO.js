var e=`.morphing-navbar {\r
  --mn-bg: var(--cg-bg, #121210);\r
  --mn-fg: var(--cg-fg, #ece8df);\r
  --mn-muted: var(--cg-muted, rgba(236, 232, 223, 0.66));\r
  --mn-line: var(--cg-border, rgba(236, 232, 223, 0.12));\r
  --mn-card: var(--cg-card, #1c1c19);\r
  --mn-hover: rgba(236, 232, 223, 0.07);\r
  container-type: inline-size;\r
  position: sticky;\r
  top: 0;\r
  z-index: 50;\r
  color: var(--mn-fg);\r
  font-size: 14px;\r
}\r
\r
.morphing-navbar[data-theme='light'] {\r
  --mn-bg: var(--cg-bg, #f4f1ea);\r
  --mn-fg: var(--cg-fg, #121210);\r
  --mn-muted: var(--cg-muted, rgba(18, 18, 16, 0.66));\r
  --mn-line: var(--cg-border, rgba(18, 18, 16, 0.1));\r
  --mn-card: var(--cg-card, #fbfaf6);\r
  --mn-hover: rgba(18, 18, 16, 0.05);\r
}\r
\r
.morphing-navbar__frame {\r
  position: relative;\r
  width: 100%;\r
  max-width: 100%;\r
  margin: 0 auto;\r
  transition:\r
    max-width 0.6s cubic-bezier(0.3, 0.7, 0.2, 1),\r
    transform 0.6s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.morphing-navbar[data-scrolled] .morphing-navbar__frame {\r
  max-width: min(720px, calc(100% - 48px));\r
  transform: translateY(12px);\r
}\r
\r
/* the bar itself: flat and full width, then a floating pill */\r
.morphing-navbar__bar {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  height: 68px;\r
  padding: 0 clamp(16px, 4cqi, 40px);\r
  border: 1px solid transparent;\r
  border-bottom-color: var(--mn-line);\r
  border-radius: 0;\r
  background: var(--mn-bg);\r
  transition:\r
    height 0.6s cubic-bezier(0.3, 0.7, 0.2, 1),\r
    padding 0.6s cubic-bezier(0.3, 0.7, 0.2, 1),\r
    border-radius 0.6s cubic-bezier(0.3, 0.7, 0.2, 1),\r
    border-color 0.4s,\r
    background-color 0.4s;\r
}\r
\r
.morphing-navbar[data-scrolled] .morphing-navbar__bar {\r
  height: 56px;\r
  padding: 0 8px 0 18px;\r
  border-color: var(--mn-line);\r
  border-radius: 999px;\r
  background: var(--mn-card);\r
}\r
\r
.morphing-navbar__brand {\r
  display: inline-flex;\r
  flex: none;\r
  align-items: center;\r
  gap: 10px;\r
  margin-right: auto;\r
  color: inherit;\r
  font-size: 16px;\r
  font-weight: 600;\r
  letter-spacing: -0.01em;\r
  text-decoration: none;\r
}\r
\r
.morphing-navbar__brand i {\r
  display: grid;\r
  place-items: center;\r
  width: 28px;\r
  height: 28px;\r
  border-radius: 8px;\r
  background: var(--mn-accent);\r
  color: var(--cg-ink, #121210);\r
  font-size: 14px;\r
  font-style: normal;\r
}\r
\r
.morphing-navbar__links {\r
  display: none;\r
  align-items: center;\r
  gap: 2px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.morphing-navbar__link {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
  height: 36px;\r
  padding: 0 14px;\r
  border: 0;\r
  border-radius: 999px;\r
  white-space: nowrap;\r
  background: none;\r
  color: var(--mn-muted);\r
  font: inherit;\r
  font-weight: 500;\r
  text-decoration: none;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.morphing-navbar__link:hover,\r
.morphing-navbar__link[data-active] {\r
  background: var(--mn-hover);\r
  color: var(--mn-fg);\r
}\r
\r
.morphing-navbar__link svg {\r
  width: 12px;\r
  height: 12px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.6;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
  transition: transform 0.3s;\r
}\r
\r
.morphing-navbar__link[data-active] svg {\r
  transform: rotate(180deg);\r
}\r
\r
.morphing-navbar__end {\r
  display: flex;\r
  flex: none;\r
  align-items: center;\r
  justify-content: flex-end;\r
  gap: 6px;\r
  margin-left: auto;\r
}\r
\r
.morphing-navbar__signin {\r
  display: none;\r
  padding: 0 12px;\r
  white-space: nowrap;\r
  color: var(--mn-muted);\r
  font-weight: 500;\r
  text-decoration: none;\r
  transition: color 0.2s;\r
}\r
\r
.morphing-navbar__signin:hover {\r
  color: var(--mn-fg);\r
}\r
\r
.morphing-navbar__cta {\r
  display: inline-flex;\r
  align-items: center;\r
  height: 40px;\r
  padding: 0 18px;\r
  border-radius: 999px;\r
  background: var(--mn-fg);\r
  color: var(--mn-bg);\r
  font-weight: 500;\r
  text-decoration: none;\r
  white-space: nowrap;\r
  transition:\r
    background-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.morphing-navbar__cta:hover {\r
  background: var(--mn-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.morphing-navbar :is(a, button):focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--mn-fg));\r
  outline-offset: 2px;\r
}\r
\r
.morphing-navbar__burger {\r
  position: relative;\r
  width: 40px;\r
  height: 40px;\r
  border: 1px solid var(--mn-line);\r
  border-radius: 50%;\r
  background: none;\r
  color: inherit;\r
  cursor: pointer;\r
}\r
\r
.morphing-navbar__burger i {\r
  position: absolute;\r
  left: 12px;\r
  width: 14px;\r
  height: 1.5px;\r
  border-radius: 1px;\r
  background: currentColor;\r
  transition: transform 0.35s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.morphing-navbar__burger i:first-child {\r
  top: 16px;\r
}\r
\r
.morphing-navbar__burger i:last-child {\r
  top: 22px;\r
}\r
\r
.morphing-navbar__burger[data-on] i:first-child {\r
  transform: translateY(3px) rotate(45deg);\r
}\r
\r
.morphing-navbar__burger[data-on] i:last-child {\r
  transform: translateY(-3px) rotate(-45deg);\r
}\r
\r
@container (min-width: 760px) {\r
  [data-mn-layout="auto"] .morphing-navbar__links {\r
    display: flex;\r
  }\r
  [data-mn-layout="auto"] .morphing-navbar__end {\r
    flex: 1 0 0;\r
  }\r
  [data-mn-layout="auto"] .morphing-navbar__brand {\r
    flex: 1 0 0;\r
  }\r
  [data-mn-layout="auto"] .morphing-navbar__signin {\r
    display: inline;\r
  }\r
  [data-mn-layout="auto"] .morphing-navbar__burger,\r
  [data-mn-layout="auto"] .morphing-navbar__sheet {\r
    display: none;\r
  }\r
}\r
\r
  [data-mn-layout="desktop"] .morphing-navbar__links {\r
    display: flex;\r
  }\r
  [data-mn-layout="desktop"] .morphing-navbar__end {\r
    flex: 1 0 0;\r
  }\r
  [data-mn-layout="desktop"] .morphing-navbar__brand {\r
    flex: 1 0 0;\r
  }\r
  [data-mn-layout="desktop"] .morphing-navbar__signin {\r
    display: inline;\r
  }\r
  [data-mn-layout="desktop"] .morphing-navbar__burger,\r
  [data-mn-layout="desktop"] .morphing-navbar__sheet {\r
    display: none;\r
  }\r
\r
\r
/* desktop dropdown */\r
.morphing-navbar__panel {\r
  position: absolute;\r
  top: calc(100% + 8px);\r
  right: clamp(0px, 2cqi, 24px);\r
  left: clamp(0px, 2cqi, 24px);\r
  visibility: hidden;\r
  opacity: 0;\r
  transform: translateY(-8px) scale(0.98);\r
  transform-origin: top center;\r
  transition:\r
    opacity 0.25s,\r
    transform 0.35s cubic-bezier(0.3, 0.7, 0.2, 1),\r
    visibility 0s 0.35s;\r
}\r
\r
.morphing-navbar[data-scrolled] .morphing-navbar__panel {\r
  right: 0;\r
  left: 0;\r
}\r
\r
.morphing-navbar__panel[data-show] {\r
  visibility: visible;\r
  opacity: 1;\r
  transform: none;\r
  transition:\r
    opacity 0.25s,\r
    transform 0.35s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.morphing-navbar__mega {\r
  display: grid;\r
  gap: 8px;\r
  max-width: 860px;\r
  margin: 0 auto;\r
  padding: 8px;\r
  border: 1px solid var(--mn-line);\r
  border-radius: 24px;\r
  background: var(--mn-card);\r
  animation: morphing-navbar-in 0.35s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
@container (min-width: 760px) {\r
  [data-mn-layout="auto"] .morphing-navbar__mega:has(.morphing-navbar__featured) {\r
    grid-template-columns: minmax(0, 1fr) 250px;\r
  }\r
}\r
\r
  [data-mn-layout="desktop"] .morphing-navbar__mega:has(.morphing-navbar__featured) {\r
    grid-template-columns: minmax(0, 1fr) 250px;\r
  }\r
\r
\r
@keyframes morphing-navbar-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(4px);\r
  }\r
}\r
\r
.morphing-navbar__grid {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: 2px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.morphing-navbar__sub {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 12px;\r
  padding: 14px;\r
  border-radius: 16px;\r
  color: inherit;\r
  text-decoration: none;\r
  transition: background-color 0.2s;\r
}\r
\r
.morphing-navbar__sub:hover {\r
  background: var(--mn-hover);\r
}\r
\r
.morphing-navbar__sub i {\r
  display: grid;\r
  flex: none;\r
  place-items: center;\r
  width: 36px;\r
  height: 36px;\r
  border: 1px solid var(--mn-line);\r
  border-radius: 10px;\r
  font-style: normal;\r
  font-weight: 600;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.morphing-navbar__sub:hover i {\r
  border-color: var(--mn-accent);\r
  background: var(--mn-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.morphing-navbar__sub span {\r
  display: grid;\r
  gap: 3px;\r
}\r
\r
.morphing-navbar__sub b {\r
  font-weight: 600;\r
}\r
\r
.morphing-navbar__sub small,\r
.morphing-navbar__featured small {\r
  color: var(--mn-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
\r
.morphing-navbar__featured {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: flex-end;\r
  gap: 6px;\r
  min-height: 150px;\r
  padding: 18px;\r
  border-radius: 18px;\r
  background: var(--mn-accent);\r
  color: var(--cg-ink, #121210);\r
  text-decoration: none;\r
}\r
\r
.morphing-navbar__featured small {\r
  color: rgba(18, 18, 16, 0.7);\r
}\r
\r
.morphing-navbar__featured span {\r
  margin-top: 8px;\r
  font-size: 18px;\r
  transition: transform 0.25s;\r
}\r
\r
.morphing-navbar__featured:hover span {\r
  transform: translateX(4px);\r
}\r
\r
/* phone menu */\r
.morphing-navbar__sheet {\r
  position: absolute;\r
  top: calc(100% + 8px);\r
  right: 12px;\r
  left: 12px;\r
  display: grid;\r
  gap: 18px;\r
  max-height: min(70vh, 560px);\r
  overflow-y: auto;\r
  padding: 20px;\r
  border: 1px solid var(--mn-line);\r
  border-radius: 24px;\r
  background: var(--mn-card);\r
  visibility: hidden;\r
  opacity: 0;\r
  transform: translateY(-8px);\r
  transition:\r
    opacity 0.25s,\r
    transform 0.35s cubic-bezier(0.3, 0.7, 0.2, 1),\r
    visibility 0s 0.35s;\r
}\r
\r
.morphing-navbar[data-scrolled] .morphing-navbar__sheet {\r
  right: 0;\r
  left: 0;\r
}\r
\r
.morphing-navbar__sheet[data-show] {\r
  visibility: visible;\r
  opacity: 1;\r
  transform: none;\r
  transition:\r
    opacity 0.25s,\r
    transform 0.35s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.morphing-navbar__group {\r
  display: grid;\r
  gap: 2px;\r
}\r
\r
.morphing-navbar__group-title {\r
  margin-bottom: 6px;\r
  color: var(--mn-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
\r
.morphing-navbar__group a {\r
  padding: 8px 0;\r
  color: inherit;\r
  font-size: 17px;\r
  font-weight: 500;\r
  text-decoration: none;\r
}\r
\r
.morphing-navbar__cta--wide {\r
  justify-content: center;\r
  height: 48px;\r
  font-size: 15px;\r
}\r
\r
/* On a phone a long brand name, the button and the menu do not fit in one\r
   row, so the button moves into the menu, which already has it. */\r
@container (max-width: 400px) {\r
  .morphing-navbar__end > .morphing-navbar__cta {\r
    display: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .morphing-navbar *,\r
  .morphing-navbar__frame {\r
    transition: none !important;\r
    animation: none !important;\r
  }\r
}\r
`;export{e as default};