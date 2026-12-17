var e=`.sign-in-panel {\r
  --si-bg: var(--cg-bg, #121210);\r
  --si-fg: var(--cg-fg, #ece8df);\r
  --si-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --si-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --si-card: var(--cg-card, #1b1b18);\r
  --si-field: var(--cg-ink, #121210);\r
  --si-bad: #e0876a;\r
  container-type: inline-size;\r
  background: var(--si-bg);\r
  color: var(--si-fg);\r
}\r
\r
.sign-in-panel[data-theme='light'] {\r
  --si-bg: var(--cg-bg, #ece9ff);\r
  --si-fg: var(--cg-fg, #211d3a);\r
  --si-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --si-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --si-card: var(--cg-card, #ffffff);\r
  --si-field: #f4f1ea;\r
  --si-bad: #b5482a;\r
}\r
\r
.sign-in-panel__inner {\r
  max-width: 1120px;\r
  margin: 0 auto;\r
  padding: clamp(40px, 7cqi, 96px) clamp(16px, 4cqi, 48px);\r
}\r
\r
.sign-in-panel__card {\r
  display: grid;\r
  border: 1px solid var(--si-line);\r
  border-radius: 32px;\r
  background: var(--si-card);\r
  overflow: hidden;\r
}\r
\r
.sign-in-panel__art {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: space-between;\r
  gap: 28px;\r
  min-height: 240px;\r
  padding: clamp(24px, 4cqi, 44px);\r
  background: var(--si-accent);\r
  color: var(--cg-ink, #121210);\r
  overflow: hidden;\r
}\r
\r
.sign-in-panel__brand {\r
  position: relative;\r
  z-index: 1;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-size: 18px;\r
  font-weight: 700;\r
  letter-spacing: -0.03em;\r
}\r
\r
.sign-in-panel__brand i {\r
  width: 22px;\r
  height: 22px;\r
  border-radius: 7px;\r
  background: var(--cg-ink, #121210);\r
}\r
\r
.sign-in-panel__shape {\r
  position: absolute;\r
  border-radius: 50%;\r
  background: var(--cg-ink, #121210);\r
  opacity: 0.08;\r
  animation: sign-in-panel-float 14s ease-in-out infinite alternate;\r
}\r
\r
.sign-in-panel__shape[data-n='1'] {\r
  width: 70%;\r
  aspect-ratio: 1;\r
  right: -24%;\r
  top: -18%;\r
}\r
\r
.sign-in-panel__shape[data-n='2'] {\r
  width: 36%;\r
  aspect-ratio: 1;\r
  right: 18%;\r
  top: 34%;\r
  opacity: 0.1;\r
  animation-duration: 10s;\r
  animation-direction: alternate-reverse;\r
}\r
\r
@keyframes sign-in-panel-float {\r
  to {\r
    transform: translate(-6%, 8%) scale(1.06);\r
  }\r
}\r
\r
.sign-in-panel__quote {\r
  position: relative;\r
  z-index: 1;\r
  margin: 0;\r
  animation: sign-in-panel-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.sign-in-panel__quote-text {\r
  margin: 0;\r
  font-size: clamp(1.25rem, 2.6cqi, 1.9rem);\r
  font-weight: 600;\r
  line-height: 1.2;\r
  letter-spacing: -0.025em;\r
}\r
\r
.sign-in-panel__quote-by {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  margin-top: 18px;\r
  font-size: 14px;\r
}\r
\r
.sign-in-panel__quote-by span {\r
  opacity: 0.7;\r
}\r
\r
.sign-in-panel__dots {\r
  position: relative;\r
  z-index: 1;\r
  display: flex;\r
  gap: 6px;\r
}\r
\r
.sign-in-panel__dots i {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 999px;\r
  background: var(--cg-ink, #121210);\r
  opacity: 0.25;\r
  transition:\r
    width 0.4s,\r
    opacity 0.4s;\r
}\r
\r
.sign-in-panel__dots i[data-on] {\r
  width: 22px;\r
  opacity: 0.9;\r
}\r
\r
.sign-in-panel__panel {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: center;\r
  gap: 22px;\r
  padding: clamp(24px, 5cqi, 56px);\r
}\r
\r
.sign-in-panel__switch {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: 1fr 1fr;\r
  padding: 4px;\r
  border: 1px solid var(--si-line);\r
  border-radius: 999px;\r
}\r
\r
.sign-in-panel__thumb {\r
  position: absolute;\r
  top: 4px;\r
  bottom: 4px;\r
  left: 4px;\r
  width: calc(50% - 4px);\r
  border-radius: 999px;\r
  background: var(--si-fg);\r
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.sign-in-panel__switch[data-mode='signup'] .sign-in-panel__thumb {\r
  transform: translateX(100%);\r
}\r
\r
.sign-in-panel__tab {\r
  position: relative;\r
  z-index: 1;\r
  padding: 10px 12px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--si-muted);\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  transition: color 0.3s;\r
}\r
\r
.sign-in-panel__tab[aria-pressed='true'] {\r
  color: var(--si-bg);\r
}\r
\r
.sign-in-panel__title {\r
  margin: 0;\r
  font-size: clamp(1.8rem, 3.6cqi, 2.6rem);\r
  font-weight: 600;\r
  line-height: 1.05;\r
  letter-spacing: -0.04em;\r
  animation: sign-in-panel-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
@keyframes sign-in-panel-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(8px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.sign-in-panel__providers {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));\r
  gap: 10px;\r
}\r
\r
.sign-in-panel__provider {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 10px;\r
  padding: 12px 14px;\r
  border: 1px solid var(--si-line);\r
  border-radius: 14px;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  cursor: pointer;\r
  transition:\r
    border-color 0.2s,\r
    transform 0.2s;\r
}\r
\r
.sign-in-panel__provider:hover {\r
  border-color: var(--si-fg);\r
  transform: translateY(-1px);\r
}\r
\r
.sign-in-panel__provider svg {\r
  width: 18px;\r
  height: 18px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 2;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.sign-in-panel__provider-letter {\r
  display: grid;\r
  place-items: center;\r
  width: 20px;\r
  height: 20px;\r
  border-radius: 50%;\r
  background: var(--si-fg);\r
  color: var(--si-card);\r
  font-size: 12px;\r
  font-weight: 700;\r
}\r
\r
.sign-in-panel__or {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  color: var(--si-muted);\r
  font-size: 13px;\r
}\r
\r
.sign-in-panel__or::before,\r
.sign-in-panel__or::after {\r
  content: '';\r
  flex: 1;\r
  height: 1px;\r
  background: var(--si-line);\r
}\r
\r
.sign-in-panel__form {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 14px;\r
}\r
\r
.sign-in-panel__collapse {\r
  display: grid;\r
  grid-template-rows: 0fr;\r
  margin-bottom: -14px;\r
  opacity: 0;\r
  transition:\r
    grid-template-rows 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),\r
    margin-bottom 0.4s,\r
    opacity 0.3s;\r
}\r
\r
.sign-in-panel__collapse[data-open] {\r
  grid-template-rows: 1fr;\r
  margin-bottom: 0;\r
  opacity: 1;\r
}\r
\r
.sign-in-panel__collapse-inner {\r
  min-height: 0;\r
  overflow: hidden;\r
}\r
\r
.sign-in-panel__field {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
}\r
\r
.sign-in-panel__label-row {\r
  display: flex;\r
  align-items: baseline;\r
  justify-content: space-between;\r
}\r
\r
.sign-in-panel__label {\r
  font-size: 14px;\r
  font-weight: 500;\r
}\r
\r
.sign-in-panel__forgot,\r
.sign-in-panel__fine-link {\r
  color: var(--si-muted);\r
  font-size: 13px;\r
  text-decoration: underline;\r
  text-underline-offset: 3px;\r
}\r
\r
.sign-in-panel__forgot:hover,\r
.sign-in-panel__fine-link:hover {\r
  color: var(--si-fg);\r
}\r
\r
.sign-in-panel__password {\r
  position: relative;\r
  display: flex;\r
}\r
\r
.sign-in-panel__input {\r
  width: 100%;\r
  padding: 13px 16px;\r
  border: 1px solid var(--si-line);\r
  border-radius: 14px;\r
  background: var(--si-field);\r
  color: inherit;\r
  font: inherit;\r
  font-size: 16px;\r
  outline: none;\r
  transition:\r
    border-color 0.2s,\r
    box-shadow 0.2s;\r
}\r
\r
.sign-in-panel__input::placeholder {\r
  color: var(--si-muted);\r
}\r
\r
.sign-in-panel__input:focus {\r
  border-color: var(--si-accent);\r
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--si-accent) 28%, transparent);\r
}\r
\r
.sign-in-panel__password .sign-in-panel__input {\r
  padding-right: 50px;\r
}\r
\r
.sign-in-panel__eye {\r
  position: absolute;\r
  top: 50%;\r
  right: 8px;\r
  display: grid;\r
  place-items: center;\r
  width: 36px;\r
  height: 36px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 10px;\r
  background: transparent;\r
  color: var(--si-muted);\r
  cursor: pointer;\r
  transform: translateY(-50%);\r
}\r
\r
.sign-in-panel__eye:hover {\r
  color: var(--si-fg);\r
}\r
\r
.sign-in-panel__eye svg {\r
  width: 20px;\r
  height: 20px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.8;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.sign-in-panel__error {\r
  min-height: 0;\r
  margin: -4px 0 0;\r
  color: var(--si-bad);\r
  font-size: 14px;\r
}\r
\r
.sign-in-panel__error:empty {\r
  display: none;\r
}\r
\r
.sign-in-panel__error[data-on] {\r
  animation: sign-in-panel-in 0.3s;\r
}\r
\r
.sign-in-panel__submit {\r
  display: grid;\r
  place-items: center;\r
  height: 50px;\r
  margin-top: 4px;\r
  border: 0;\r
  border-radius: 14px;\r
  background: var(--si-accent);\r
  color: var(--cg-ink, #121210);\r
  font: inherit;\r
  font-size: 16px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  transition: transform 0.2s;\r
}\r
\r
.sign-in-panel__submit:hover {\r
  transform: translateY(-1px);\r
}\r
\r
.sign-in-panel__submit[data-sending] {\r
  cursor: progress;\r
}\r
\r
.sign-in-panel__submit:focus-visible,\r
.sign-in-panel__provider:focus-visible,\r
.sign-in-panel__tab:focus-visible,\r
.sign-in-panel__eye:focus-visible {\r
  outline: 2px solid var(--si-fg);\r
  outline-offset: 2px;\r
}\r
\r
.sign-in-panel__spinner {\r
  width: 20px;\r
  height: 20px;\r
  border: 2px solid rgba(18, 18, 16, 0.25);\r
  border-top-color: var(--cg-ink, #121210);\r
  border-radius: 50%;\r
  animation: sign-in-panel-spin 0.7s linear infinite;\r
}\r
\r
@keyframes sign-in-panel-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
.sign-in-panel__fine {\r
  margin: 0;\r
  color: var(--si-muted);\r
  font-size: 13px;\r
  text-align: center;\r
}\r
\r
.sign-in-panel__done {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 14px;\r
}\r
\r
.sign-in-panel__done-icon {\r
  width: 56px;\r
  height: 56px;\r
  fill: none;\r
  stroke: var(--si-accent);\r
  stroke-width: 2.5;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.sign-in-panel__done-icon circle {\r
  stroke-dasharray: 151;\r
  stroke-dashoffset: 151;\r
  animation: sign-in-panel-draw 0.6s 0.1s forwards;\r
}\r
\r
.sign-in-panel__done-icon path {\r
  stroke-dasharray: 36;\r
  stroke-dashoffset: 36;\r
  animation: sign-in-panel-draw 0.35s 0.6s forwards;\r
}\r
\r
@keyframes sign-in-panel-draw {\r
  to {\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
.sign-in-panel__sub {\r
  max-width: 24em;\r
  margin: 0;\r
  color: var(--si-muted);\r
  font-size: 16px;\r
  line-height: 1.5;\r
}\r
\r
.sign-in-panel__text-button {\r
  padding: 0;\r
  border: 0;\r
  background: transparent;\r
  color: var(--si-accent);\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 600;\r
  cursor: pointer;\r
}\r
\r
@container (min-width: 780px) {\r
  .sign-in-panel__card {\r
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);\r
    min-height: 600px;\r
  }\r
\r
  .sign-in-panel__art {\r
    min-height: 0;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .sign-in-panel__shape,\r
  .sign-in-panel__quote,\r
  .sign-in-panel__title,\r
  .sign-in-panel__error[data-on] {\r
    animation: none;\r
  }\r
\r
  .sign-in-panel__thumb,\r
  .sign-in-panel__collapse {\r
    transition: none;\r
  }\r
\r
  .sign-in-panel__done-icon circle,\r
  .sign-in-panel__done-icon path {\r
    animation: none;\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
.sign-in-panel[data-theme='light'] {--si-field: #f7f6fc; background-image: var(--cg-decoration, linear-gradient(120deg,#ffebfa,transparent));}\r
.sign-in-panel[data-theme='light'] > div > div {box-shadow: 0 24px 75px -26px #3c279550;}\r
`;export{e as default};