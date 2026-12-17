var e=`.newsletter-signup {\r
  --nl-bg: var(--cg-bg, #121210);\r
  --nl-fg: var(--cg-fg, #ece8df);\r
  --nl-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --nl-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --nl-card: var(--cg-card, #1b1b18);\r
  --nl-field: var(--cg-ink, #121210);\r
  --nl-bad: #e0876a;\r
  container-type: inline-size;\r
  background: var(--nl-bg);\r
  color: var(--nl-fg);\r
}\r
\r
.newsletter-signup[data-theme='light'] {\r
  --nl-bg: var(--cg-bg, #ffe3b7);\r
  --nl-fg: var(--cg-fg, #4b301f);\r
  --nl-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --nl-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --nl-card: var(--cg-card, #ffffff);\r
  --nl-field: #f4f1ea;\r
  --nl-bad: #b5482a;\r
}\r
\r
.newsletter-signup__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.newsletter-signup__card {\r
  display: grid;\r
  gap: clamp(32px, 5cqi, 64px);\r
  padding: clamp(24px, 5cqi, 64px);\r
  border: 1px solid var(--nl-line);\r
  border-radius: 32px;\r
  background: var(--nl-card);\r
}\r
\r
.newsletter-signup__main {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 18px;\r
  min-width: 0;\r
}\r
\r
.newsletter-signup__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--nl-muted);\r
}\r
\r
.newsletter-signup__title {\r
  max-width: 11em;\r
  margin: 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.newsletter-signup__text {\r
  max-width: 28em;\r
  margin: 0;\r
  color: var(--nl-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.newsletter-signup__form {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 10px;\r
  width: 100%;\r
  max-width: 480px;\r
  margin-top: 8px;\r
}\r
\r
.newsletter-signup__field {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 6px;\r
  border: 1px solid var(--nl-line);\r
  border-radius: 999px;\r
  background: var(--nl-field);\r
  transition: border-color 0.2s;\r
}\r
\r
.newsletter-signup__field:focus-within {\r
  outline: 2px solid var(--cg-focus,var(--nl-fg));\r
  outline-offset: 2px;\r
  border-color: var(--cg-focus,var(--nl-fg));\r
}\r
\r
.newsletter-signup__field[data-bad] {\r
  border-color: var(--nl-bad);\r
}\r
\r
.newsletter-signup__field[data-shake='a'] {\r
  animation: newsletter-signup-shake-a 0.4s;\r
}\r
\r
.newsletter-signup__field[data-shake='b'] {\r
  animation: newsletter-signup-shake-b 0.4s;\r
}\r
\r
@keyframes newsletter-signup-shake-a {\r
  20%,\r
  60% {\r
    transform: translateX(-6px);\r
  }\r
  40%,\r
  80% {\r
    transform: translateX(6px);\r
  }\r
}\r
\r
@keyframes newsletter-signup-shake-b {\r
  20%,\r
  60% {\r
    transform: translateX(-6px);\r
  }\r
  40%,\r
  80% {\r
    transform: translateX(6px);\r
  }\r
}\r
\r
.newsletter-signup__input {\r
  flex: 1;\r
  min-width: 0;\r
  padding: 10px 14px;\r
  border: 0;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 16px;\r
  outline: none;\r
}\r
\r
.newsletter-signup__input:focus,\r
.newsletter-signup__input:focus-visible {\r
  outline: none;\r
}\r
\r
.newsletter-signup__input::placeholder {\r
  color: var(--nl-muted);\r
}\r
\r
.newsletter-signup__button {\r
  position: relative;\r
  display: inline-flex;\r
  flex: none;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 12px 18px 12px 20px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--nl-accent);\r
  color: var(--cg-ink, #121210);\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  overflow: hidden;\r
  transition: transform 0.2s;\r
}\r
\r
.newsletter-signup__button:hover {\r
  transform: translateY(-1px);\r
}\r
\r
.newsletter-signup__button:focus-visible {\r
  outline: 2px solid var(--nl-fg);\r
  outline-offset: 3px;\r
}\r
\r
.newsletter-signup__plane {\r
  width: 18px;\r
  height: 18px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.8;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
  transition: transform 0.3s;\r
}\r
\r
.newsletter-signup__button:hover .newsletter-signup__plane {\r
  transform: translate(2px, -2px) rotate(-8deg);\r
}\r
\r
.newsletter-signup__button[data-sending] {\r
  cursor: progress;\r
}\r
\r
.newsletter-signup__button[data-sending] .newsletter-signup__plane {\r
  animation: newsletter-signup-fly 1s cubic-bezier(0.5, 0, 0.75, 0) infinite;\r
}\r
\r
@keyframes newsletter-signup-fly {\r
  0% {\r
    transform: none;\r
    opacity: 1;\r
  }\r
  60% {\r
    transform: translate(26px, -26px) rotate(-12deg);\r
    opacity: 0;\r
  }\r
  61% {\r
    transform: translate(-22px, 22px);\r
    opacity: 0;\r
  }\r
  100% {\r
    transform: none;\r
    opacity: 1;\r
  }\r
}\r
\r
.newsletter-signup__note {\r
  margin: 0 0 0 18px;\r
  color: var(--nl-muted);\r
  font-size: 13px;\r
}\r
\r
.newsletter-signup__note[data-bad] {\r
  color: var(--nl-bad);\r
}\r
\r
.newsletter-signup__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip-path: inset(50%);\r
  white-space: nowrap;\r
}\r
\r
.newsletter-signup__done {\r
  display: flex;\r
  align-items: center;\r
  gap: 16px;\r
  width: 100%;\r
  max-width: 480px;\r
  margin-top: 8px;\r
  padding: 16px 18px;\r
  border: 1px solid var(--nl-line);\r
  border-radius: 22px;\r
  animation: newsletter-signup-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
@keyframes newsletter-signup-in {\r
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
.newsletter-signup__done-icon {\r
  flex: none;\r
  width: 44px;\r
  height: 44px;\r
  fill: none;\r
  stroke: var(--nl-accent);\r
  stroke-width: 2.5;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.newsletter-signup__done-icon circle {\r
  stroke-dasharray: 151;\r
  stroke-dashoffset: 151;\r
  animation: newsletter-signup-draw 0.6s 0.1s forwards;\r
}\r
\r
.newsletter-signup__done-icon path {\r
  stroke-dasharray: 36;\r
  stroke-dashoffset: 36;\r
  animation: newsletter-signup-draw 0.35s 0.6s forwards;\r
}\r
\r
@keyframes newsletter-signup-draw {\r
  to {\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
.newsletter-signup__done-title {\r
  margin: 0;\r
  font-size: 18px;\r
  font-weight: 600;\r
}\r
\r
.newsletter-signup__done-text {\r
  margin: 4px 0 0;\r
  color: var(--nl-muted);\r
  font-size: 14px;\r
  line-height: 1.5;\r
}\r
\r
.newsletter-signup__proof {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  margin-top: 6px;\r
  color: var(--nl-muted);\r
  font-size: 14px;\r
}\r
\r
.newsletter-signup__proof strong {\r
  color: var(--nl-fg);\r
  font-weight: 600;\r
}\r
\r
.newsletter-signup__faces {\r
  display: flex;\r
}\r
\r
.newsletter-signup__faces i {\r
  display: grid;\r
  place-items: center;\r
  width: 30px;\r
  height: 30px;\r
  margin-left: -8px;\r
  border: 2px solid var(--nl-card);\r
  border-radius: 50%;\r
  color: var(--cg-ink, #121210);\r
  font-size: 10px;\r
  font-style: normal;\r
  font-weight: 700;\r
}\r
\r
.newsletter-signup__faces i:first-child {\r
  margin-left: 0;\r
}\r
\r
.newsletter-signup__issues {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 14px;\r
  min-width: 0;\r
}\r
\r
.newsletter-signup__issues-label {\r
  margin: 0;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--nl-muted);\r
}\r
\r
.newsletter-signup__list {\r
  display: flex;\r
  flex-direction: column;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.newsletter-signup__issue {\r
  border-top: 1px solid var(--nl-line);\r
}\r
\r
.newsletter-signup__issue:last-child {\r
  border-bottom: 1px solid var(--nl-line);\r
}\r
\r
.newsletter-signup__issue-link {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) auto;\r
  gap: 6px 16px;\r
  padding: 18px 4px;\r
  color: inherit;\r
  text-decoration: none;\r
}\r
\r
.newsletter-signup__issue-meta {\r
  display: flex;\r
  gap: 12px;\r
  grid-column: 1 / -1;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  letter-spacing: 0.1em;\r
  text-transform: uppercase;\r
  color: var(--nl-muted);\r
}\r
\r
.newsletter-signup__issue-title {\r
  font-size: 17px;\r
  font-weight: 500;\r
  line-height: 1.35;\r
  letter-spacing: -0.01em;\r
}\r
\r
.newsletter-signup__issue-arrow {\r
  align-self: center;\r
  color: var(--nl-accent);\r
  opacity: 0;\r
  transform: translateX(-8px);\r
  transition:\r
    opacity 0.25s,\r
    transform 0.25s;\r
}\r
\r
.newsletter-signup__issue-link:hover .newsletter-signup__issue-arrow,\r
.newsletter-signup__issue-link:focus-visible .newsletter-signup__issue-arrow {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
@container (min-width: 720px) {\r
  .newsletter-signup__card {\r
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);\r
    align-items: center;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .newsletter-signup__field[data-shake],\r
  .newsletter-signup__done,\r
  .newsletter-signup__button[data-sending] .newsletter-signup__plane {\r
    animation: none;\r
  }\r
\r
  .newsletter-signup__done-icon circle,\r
  .newsletter-signup__done-icon path {\r
    animation: none;\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
.newsletter-signup[data-theme='light'] {--nl-card: var(--cg-card, #fffaf1); --nl-field: #fff;}\r
.newsletter-signup h2 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}\r
.newsletter-signup[data-theme='light'] > div > div {border: 2px solid var(--nl-fg); border-radius: 8px; box-shadow: 7px 7px var(--nl-fg);}\r
`;export{e as default};