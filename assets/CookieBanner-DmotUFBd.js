var e=`.cookie-banner {\r
  --ck-bg: var(--cg-bg, #1b1b18);\r
  --ck-fg: var(--cg-fg, #ece8df);\r
  --ck-muted: var(--cg-muted, rgba(236, 232, 223, 0.66));\r
  --ck-line: var(--cg-border, rgba(236, 232, 223, 0.16));\r
  --ck-soft: rgba(236, 232, 223, 0.07);\r
  --ck-off: rgba(236, 232, 223, 0.22);\r
  container-type: inline-size;\r
  position: absolute;\r
  left: 16px;\r
  right: 16px;\r
  bottom: 16px;\r
  z-index: 1000;\r
  display: flex;\r
  flex-direction: column;\r
  align-items: stretch;\r
  color: var(--ck-fg);\r
  pointer-events: none;\r
}\r
\r
.cookie-banner[data-fixed] {\r
  position: fixed;\r
}\r
\r
.cookie-banner[data-theme='light'] {\r
  --ck-bg: var(--cg-bg, #ffffff);\r
  --ck-fg: var(--cg-fg, #121210);\r
  --ck-muted: var(--cg-muted, rgba(18, 18, 16, 0.64));\r
  --ck-line: var(--cg-border, rgba(18, 18, 16, 0.14));\r
  --ck-soft: rgba(18, 18, 16, 0.05);\r
  --ck-off: rgba(18, 18, 16, 0.2);\r
}\r
\r
.cookie-banner[data-layout='card'] {\r
  align-items: flex-start;\r
}\r
\r
.cookie-banner__panel {\r
  width: 100%;\r
  max-width: 1120px;\r
  margin: 0 auto;\r
  border: 1px solid var(--ck-line);\r
  border-radius: 24px;\r
  background: var(--ck-bg);\r
  box-shadow: 0 24px 60px -20px rgba(0, 0, 0, 0.45);\r
  pointer-events: auto;\r
  animation: cookie-banner-in 0.5s cubic-bezier(0.2, 0.9, 0.2, 1.1);\r
}\r
\r
.cookie-banner[data-layout='card'] .cookie-banner__panel {\r
  max-width: 420px;\r
  margin: 0;\r
}\r
\r
.cookie-banner__panel[data-state='out'] {\r
  animation: cookie-banner-out 0.38s cubic-bezier(0.5, 0, 0.75, 0) forwards;\r
}\r
\r
@keyframes cookie-banner-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(40px) scale(0.98);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
@keyframes cookie-banner-out {\r
  to {\r
    opacity: 0;\r
    transform: translateY(40px) scale(0.98);\r
  }\r
}\r
\r
.cookie-banner__main {\r
  display: grid;\r
  grid-template-columns: 28px minmax(0, 1fr);\r
  gap: 14px 16px;\r
  padding: 20px;\r
}\r
\r
.cookie-banner__icon {\r
  width: 28px;\r
  height: 28px;\r
  fill: none;\r
  stroke: var(--ck-accent);\r
  stroke-width: 1.7;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
  animation: cookie-banner-wobble 1.2s 0.5s;\r
}\r
\r
@keyframes cookie-banner-wobble {\r
  20% {\r
    transform: rotate(-14deg);\r
  }\r
  45% {\r
    transform: rotate(10deg);\r
  }\r
  70% {\r
    transform: rotate(-5deg);\r
  }\r
}\r
\r
.cookie-banner__copy {\r
  min-width: 0;\r
}\r
\r
.cookie-banner__title {\r
  margin: 2px 0 4px;\r
  font-size: 16px;\r
  font-weight: 600;\r
}\r
\r
.cookie-banner__text {\r
  margin: 0;\r
  color: var(--ck-muted);\r
  font-size: 14px;\r
  line-height: 1.5;\r
}\r
\r
.cookie-banner__link {\r
  color: var(--ck-fg);\r
  text-decoration: underline;\r
  text-underline-offset: 3px;\r
}\r
\r
.cookie-banner__buttons {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  grid-column: 1 / -1;\r
}\r
\r
.cookie-banner__ghost,\r
.cookie-banner__accept {\r
  flex: 1 1 auto;\r
  padding: 11px 18px;\r
  border-radius: 999px;\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
  cursor: pointer;\r
  transition:\r
    background 0.2s,\r
    transform 0.2s;\r
}\r
\r
.cookie-banner__ghost {\r
  border: 1px solid var(--ck-line);\r
  background: transparent;\r
  color: inherit;\r
}\r
\r
.cookie-banner__ghost:hover {\r
  background: var(--ck-soft);\r
}\r
\r
.cookie-banner__ghost[aria-expanded='true'] {\r
  border-color: var(--ck-accent);\r
}\r
\r
.cookie-banner__accept {\r
  border: 0;\r
  background: var(--ck-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.cookie-banner__accept:hover {\r
  transform: translateY(-1px);\r
}\r
\r
.cookie-banner__ghost:focus-visible,\r
.cookie-banner__accept:focus-visible,\r
.cookie-banner__link:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--ck-fg));\r
  outline-offset: 2px;\r
}\r
\r
.cookie-banner__prefs {\r
  display: grid;\r
  grid-template-rows: 0fr;\r
  transition: grid-template-rows 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.cookie-banner__prefs[data-open] {\r
  grid-template-rows: 1fr;\r
}\r
\r
.cookie-banner__prefs-inner {\r
  min-height: 0;\r
  overflow: hidden;\r
}\r
\r
.cookie-banner__list {\r
  display: grid;\r
  gap: 0 28px;\r
  margin: 0 20px;\r
  padding: 0;\r
  border-top: 1px solid var(--ck-line);\r
  list-style: none;\r
}\r
\r
.cookie-banner__row {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 16px;\r
  padding: 14px 0;\r
  border-bottom: 1px solid var(--ck-line);\r
}\r
\r
.cookie-banner__row-label {\r
  margin: 0;\r
  font-size: 14px;\r
  font-weight: 600;\r
}\r
\r
.cookie-banner__row-text {\r
  margin: 2px 0 0;\r
  color: var(--ck-muted);\r
  font-size: 13px;\r
  line-height: 1.45;\r
}\r
\r
.cookie-banner__switch {\r
  position: relative;\r
  flex: none;\r
  width: 44px;\r
  height: 26px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--ck-off);\r
  cursor: pointer;\r
  transition: background 0.25s;\r
}\r
\r
.cookie-banner__switch[data-on] {\r
  background: var(--ck-accent);\r
}\r
\r
.cookie-banner__switch:disabled {\r
  opacity: 0.55;\r
  cursor: not-allowed;\r
}\r
\r
.cookie-banner__switch:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--ck-fg));\r
  outline-offset: 2px;\r
}\r
\r
.cookie-banner__knob {\r
  position: absolute;\r
  top: 3px;\r
  left: 3px;\r
  width: 20px;\r
  height: 20px;\r
  border-radius: 50%;\r
  background: #ffffff;\r
  transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);\r
}\r
\r
.cookie-banner__switch[data-on] .cookie-banner__knob {\r
  transform: translateX(18px);\r
}\r
\r
.cookie-banner__save-row {\r
  display: flex;\r
  justify-content: flex-end;\r
  padding: 16px 20px 20px;\r
}\r
\r
.cookie-banner__save-row .cookie-banner__accept {\r
  flex: 0 0 auto;\r
}\r
\r
.cookie-banner__reopen {\r
  display: grid;\r
  place-items: center;\r
  align-self: flex-start;\r
  width: 46px;\r
  height: 46px;\r
  padding: 0;\r
  border: 1px solid var(--ck-line);\r
  border-radius: 50%;\r
  background: var(--ck-bg);\r
  color: var(--ck-accent);\r
  box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.5);\r
  cursor: pointer;\r
  pointer-events: auto;\r
  animation: cookie-banner-pop 0.4s cubic-bezier(0.3, 1.5, 0.5, 1);\r
  transition: transform 0.2s;\r
}\r
\r
.cookie-banner__reopen:hover {\r
  transform: rotate(-12deg) scale(1.06);\r
}\r
\r
.cookie-banner__reopen:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--ck-fg));\r
  outline-offset: 2px;\r
}\r
\r
.cookie-banner__reopen svg {\r
  width: 22px;\r
  height: 22px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.8;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
@keyframes cookie-banner-pop {\r
  from {\r
    opacity: 0;\r
    transform: scale(0.5);\r
  }\r
}\r
\r
@container (min-width: 760px) {\r
  .cookie-banner__main {\r
    grid-template-columns: 28px minmax(0, 1fr) auto;\r
    align-items: center;\r
    padding: 20px 24px;\r
  }\r
\r
  .cookie-banner__buttons {\r
    grid-column: auto;\r
    flex-wrap: nowrap;\r
  }\r
\r
  .cookie-banner__list {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
    margin: 0 24px;\r
  }\r
\r
  .cookie-banner__save-row {\r
    padding: 16px 24px 22px;\r
  }\r
\r
  .cookie-banner[data-layout='card'] .cookie-banner__main {\r
    grid-template-columns: 28px minmax(0, 1fr);\r
  }\r
\r
  .cookie-banner[data-layout='card'] .cookie-banner__buttons {\r
    grid-column: 1 / -1;\r
    flex-wrap: wrap;\r
  }\r
\r
  .cookie-banner[data-layout='card'] .cookie-banner__list {\r
    grid-template-columns: minmax(0, 1fr);\r
    margin: 0 20px;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cookie-banner__panel,\r
  .cookie-banner__panel[data-state='out'],\r
  .cookie-banner__icon,\r
  .cookie-banner__reopen {\r
    animation: none;\r
  }\r
\r
  .cookie-banner__prefs,\r
  .cookie-banner__knob {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};