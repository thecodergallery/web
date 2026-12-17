var e=`.contact-section {\r
  --cs-bg: var(--cg-bg, #24142c);\r
  --cs-fg: var(--cg-fg, #fff2fb);\r
  --cs-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --cs-line: var(--cg-border, rgba(236, 232, 223, 0.16));\r
  --cs-panel: var(--cg-card, #1c1c19);\r
  container-type: inline-size;\r
  background: var(--cs-bg);\r
  color: var(--cs-fg);\r
}\r
\r
.contact-section[data-theme='light'] {\r
  --cs-bg: var(--cg-bg, #f4f1ea);\r
  --cs-fg: var(--cg-fg, #121210);\r
  --cs-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --cs-line: var(--cg-border, rgba(18, 18, 16, 0.14));\r
  --cs-panel: var(--cg-card, #ffffff);\r
}\r
\r
.contact-section__inner {\r
  display: grid;\r
  gap: clamp(40px, 6cqi, 72px);\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.contact-section__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--cs-muted);\r
}\r
\r
.contact-section__title {\r
  max-width: 10em;\r
  margin: 18px 0 0;\r
  font-size: clamp(2.2rem, 5.6cqi, 4rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.contact-section__text {\r
  max-width: 26em;\r
  margin: 18px 0 0;\r
  color: var(--cs-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.contact-section__details {\r
  margin: clamp(32px, 5cqi, 56px) 0 0;\r
  border-top: 1px solid var(--cs-line);\r
}\r
\r
.contact-section__detail {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 6px 20px;\r
  padding: 18px 0;\r
  border-bottom: 1px solid var(--cs-line);\r
}\r
\r
.contact-section__detail-label {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  color: var(--cs-muted);\r
}\r
\r
.contact-section__detail-value {\r
  margin: 0;\r
  font-size: 16px;\r
}\r
\r
.contact-section__link {\r
  display: inline-flex;\r
  gap: 8px;\r
  color: inherit;\r
  text-decoration: none;\r
  transition: color 0.2s;\r
}\r
\r
.contact-section__link span {\r
  transition: transform 0.25s;\r
}\r
\r
.contact-section__link:hover {\r
  color: var(--cs-accent);\r
}\r
\r
.contact-section__link:hover span {\r
  transform: translate(2px, -2px);\r
}\r
\r
.contact-section__panel {\r
  padding: clamp(24px, 4cqi, 44px);\r
  border: 1px solid var(--cs-line);\r
  border-radius: 24px;\r
  background: var(--cs-panel);\r
}\r
\r
.contact-section__form {\r
  display: grid;\r
  gap: 26px;\r
}\r
\r
.contact-section__topics {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  min-width: 0;\r
  margin: 0;\r
  padding: 0;\r
  border: 0;\r
}\r
\r
.contact-section__legend {\r
  width: 100%;\r
  margin-bottom: 12px;\r
  padding: 0;\r
  color: var(--cs-muted);\r
  font-size: 14px;\r
}\r
\r
.contact-section__pill {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: center;\r
  height: 38px;\r
  padding: 0 16px;\r
  border: 1px solid var(--cs-line);\r
  border-radius: 999px;\r
  font-size: 14px;\r
  cursor: pointer;\r
  user-select: none;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.contact-section__pill:hover {\r
  border-color: var(--cs-fg);\r
}\r
\r
.contact-section__pill[data-on] {\r
  border-color: var(--cs-accent);\r
  background: var(--cs-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.contact-section__pill:has(:focus-visible) {\r
  outline: 2px solid var(--cg-focus,var(--cs-fg));\r
  outline-offset: 3px;\r
}\r
\r
.contact-section__radio {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  opacity: 0;\r
  pointer-events: none;\r
}\r
\r
.contact-section__row {\r
  display: grid;\r
  gap: 26px;\r
}\r
\r
.contact-section__field {\r
  position: relative;\r
  display: block;\r
  padding-top: 16px;\r
}\r
\r
.contact-section__input {\r
  display: block;\r
  width: 100%;\r
  padding: 10px 0 12px;\r
  border: 0;\r
  border-bottom: 1px solid var(--cs-line);\r
  border-radius: 0;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 16px;\r
  outline: none;\r
  resize: vertical;\r
  transition: border-color 0.2s;\r
}\r
\r
.contact-section__input:focus {\r
  outline: 2px solid var(--cg-focus,var(--cs-fg));\r
  outline-offset: 2px;\r
  border-bottom-color: var(--cg-focus,var(--cs-fg));\r
  box-shadow: 0 1px 0 var(--cg-focus,var(--cs-fg));\r
}\r
\r
.contact-section__label {\r
  position: absolute;\r
  left: 0;\r
  top: 26px;\r
  color: var(--cs-muted);\r
  font-size: 16px;\r
  pointer-events: none;\r
  transform-origin: left top;\r
  transition:\r
    transform 0.25s cubic-bezier(0.3, 0.7, 0.2, 1),\r
    color 0.2s;\r
}\r
\r
.contact-section__input:focus + .contact-section__label,\r
.contact-section__input:not(:placeholder-shown) + .contact-section__label {\r
  transform: translateY(-24px) scale(0.8);\r
}\r
\r
.contact-section__input:focus + .contact-section__label {\r
  color: var(--cs-accent);\r
}\r
\r
.contact-section__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 16px;\r
}\r
\r
.contact-section__submit {\r
  position: relative;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 52px;\r
  padding: 0 26px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--cs-fg);\r
  color: var(--cs-bg);\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  cursor: pointer;\r
  transition: background-color 0.2s;\r
}\r
\r
.contact-section__submit:hover {\r
  background: var(--cs-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.contact-section__submit:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--cs-fg));\r
  outline-offset: 3px;\r
}\r
\r
.contact-section__arrow {\r
  transition: transform 0.25s;\r
}\r
\r
.contact-section__submit:hover .contact-section__arrow {\r
  transform: translateX(3px);\r
}\r
\r
.contact-section__spinner {\r
  display: none;\r
  width: 16px;\r
  height: 16px;\r
  border: 2px solid currentColor;\r
  border-right-color: transparent;\r
  border-radius: 50%;\r
  animation: cs-spin 0.7s linear infinite;\r
}\r
\r
.contact-section__submit[data-state='sending'] {\r
  cursor: progress;\r
}\r
\r
.contact-section__submit[data-state='sending'] .contact-section__spinner {\r
  display: block;\r
}\r
\r
.contact-section__submit[data-state='sending'] .contact-section__arrow {\r
  display: none;\r
}\r
\r
.contact-section__error {\r
  margin: 0;\r
  color: #d98e6e;\r
  font-size: 14px;\r
}\r
\r
.contact-section__done {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  justify-content: center;\r
  min-height: 360px;\r
  animation: cs-in 0.5s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.contact-section__done-icon {\r
  width: 60px;\r
  height: 60px;\r
  fill: none;\r
  stroke: var(--cs-accent);\r
  stroke-width: 2.5;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.contact-section__done-icon circle {\r
  stroke-dasharray: 151;\r
  stroke-dashoffset: 151;\r
  animation: cs-draw 0.6s 0.1s cubic-bezier(0.3, 0.7, 0.2, 1) forwards;\r
}\r
\r
.contact-section__done-icon path {\r
  stroke-dasharray: 34;\r
  stroke-dashoffset: 34;\r
  animation: cs-draw 0.4s 0.6s cubic-bezier(0.3, 0.7, 0.2, 1) forwards;\r
}\r
\r
.contact-section__done-title {\r
  margin: 24px 0 0;\r
  font-size: clamp(1.75rem, 3.6cqi, 2.5rem);\r
  font-weight: 600;\r
  letter-spacing: -0.03em;\r
}\r
\r
.contact-section__done-text {\r
  max-width: 24em;\r
  margin: 12px 0 0;\r
  color: var(--cs-muted);\r
  line-height: 1.55;\r
}\r
\r
.contact-section__again {\r
  margin-top: 28px;\r
  padding: 0;\r
  border: 0;\r
  border-bottom: 1px solid currentColor;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 15px;\r
  cursor: pointer;\r
}\r
\r
@container (min-width: 820px) {\r
  .contact-section__inner {\r
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);\r
    align-items: start;\r
  }\r
}\r
\r
@container (min-width: 560px) {\r
  .contact-section__row {\r
    grid-template-columns: 1fr 1fr;\r
  }\r
}\r
\r
@keyframes cs-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
@keyframes cs-draw {\r
  to {\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
@keyframes cs-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(10px);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .contact-section__done,\r
  .contact-section__done-icon circle,\r
  .contact-section__done-icon path {\r
    animation: none;\r
    stroke-dashoffset: 0;\r
  }\r
  .contact-section__label {\r
    transition: none;\r
  }\r
}\r
\r
.contact-section[data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(circle at 6% 21%,#702646,transparent 46%));}\r
.contact-section h2 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}\r
`;export{e as default};