var e=`.not-found-page {\r
  --nf-bg: var(--cg-bg, #23104c);\r
  --nf-fg: var(--cg-fg, #fff7fb);\r
  --nf-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --nf-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --nf-soft: rgba(236, 232, 223, 0.06);\r
  --nf-x: 0;\r
  --nf-y: 0;\r
  container-type: inline-size;\r
  display: flex;\r
  align-items: center;\r
  background: var(--nf-bg);\r
  color: var(--nf-fg);\r
  overflow: hidden;\r
}\r
\r
.not-found-page[data-theme='light'] {\r
  --nf-bg: var(--cg-bg, #f4f1ea);\r
  --nf-fg: var(--cg-fg, #121210);\r
  --nf-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --nf-line: var(--cg-border, rgba(18, 18, 16, 0.14));\r
  --nf-soft: rgba(18, 18, 16, 0.05);\r
}\r
\r
.not-found-page__inner {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  width: 100%;\r
  max-width: 760px;\r
  margin: 0 auto;\r
  padding: clamp(56px, 8cqi, 96px) clamp(20px, 5cqi, 56px);\r
  text-align: center;\r
}\r
\r
.not-found-page__code {\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 0.04em;\r
  margin: 0 0 clamp(16px, 3cqi, 28px);\r
  font-size: clamp(7rem, 30cqi, 15rem);\r
  font-weight: 700;\r
  line-height: 0.8;\r
  letter-spacing: -0.06em;\r
}\r
\r
.not-found-page__digit {\r
  display: inline-block;\r
  transform: translate(calc(var(--nf-x) * -14px), calc(var(--nf-y) * -10px));\r
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
  animation: not-found-page-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;\r
}\r
\r
.not-found-page__digit[data-last] {\r
  animation-delay: 0.12s;\r
}\r
\r
@keyframes not-found-page-rise {\r
  from {\r
    opacity: 0;\r
    transform: translateY(0.3em);\r
  }\r
}\r
\r
.not-found-page__zero {\r
  display: inline-block;\r
  width: 0.7em;\r
  height: 0.82em;\r
  margin: 0 0.02em;\r
  transform: translate(calc(var(--nf-x) * 18px), calc(var(--nf-y) * 14px)) rotate(calc(var(--nf-x) * 6deg));\r
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.not-found-page__ring {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  overflow: visible;\r
}\r
\r
.not-found-page__o {\r
  fill: none;\r
  stroke: var(--nf-accent);\r
  stroke-width: 16;\r
  stroke-dasharray: 260;\r
  stroke-dashoffset: 260;\r
  animation: not-found-page-draw 1.1s 0.2s cubic-bezier(0.6, 0, 0.2, 1) forwards;\r
}\r
\r
@keyframes not-found-page-draw {\r
  to {\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
.not-found-page__orbit {\r
  fill: none;\r
  stroke: var(--nf-line);\r
  stroke-width: 1.5;\r
  stroke-dasharray: 3 6;\r
}\r
\r
.not-found-page__moon-path {\r
  transform-origin: 60px 70px;\r
  animation: not-found-page-orbit 9s linear infinite;\r
}\r
\r
@keyframes not-found-page-orbit {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
.not-found-page__moon {\r
  fill: var(--nf-fg);\r
}\r
\r
.not-found-page__title {\r
  max-width: 14em;\r
  margin: 0;\r
  font-size: clamp(1.8rem, 5cqi, 3rem);\r
  font-weight: 600;\r
  line-height: 1.05;\r
  letter-spacing: -0.035em;\r
}\r
\r
.not-found-page__text {\r
  max-width: 30em;\r
  margin: 16px 0 0;\r
  color: var(--nf-muted);\r
  font-size: clamp(1rem, 1.6cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.not-found-page__search {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  width: 100%;\r
  max-width: 460px;\r
  margin-top: 28px;\r
  padding: 6px 6px 6px 16px;\r
  border: 1px solid var(--nf-line);\r
  border-radius: 999px;\r
  transition: border-color 0.2s;\r
}\r
\r
.not-found-page__search:focus-within {\r
  outline: 2px solid var(--cg-focus,var(--nf-fg));\r
  outline-offset: 2px;\r
  border-color: var(--cg-focus,var(--nf-fg));\r
}\r
\r
.not-found-page__search-icon {\r
  flex: none;\r
  width: 18px;\r
  height: 18px;\r
  fill: none;\r
  stroke: var(--nf-muted);\r
  stroke-width: 2;\r
  stroke-linecap: round;\r
}\r
\r
.not-found-page__input {\r
  flex: 1;\r
  min-width: 0;\r
  padding: 10px 6px;\r
  border: 0;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 16px;\r
  outline: none;\r
}\r
\r
.not-found-page__input:focus,\r
.not-found-page__input:focus-visible {\r
  outline: none;\r
}\r
\r
.not-found-page__input::placeholder {\r
  color: var(--nf-muted);\r
}\r
\r
.not-found-page__go {\r
  flex: none;\r
  padding: 10px 18px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--nf-soft);\r
  color: inherit;\r
  font: inherit;\r
  font-size: 14px;\r
  font-weight: 600;\r
  cursor: pointer;\r
}\r
\r
.not-found-page__go:hover {\r
  background: var(--nf-line);\r
}\r
\r
.not-found-page__go:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--nf-fg));\r
  outline-offset: 2px;\r
}\r
\r
.not-found-page__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: center;\r
  gap: 12px;\r
  margin-top: 20px;\r
}\r
\r
.not-found-page__primary,\r
.not-found-page__secondary {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 14px 22px;\r
  border-radius: 999px;\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
  transition:\r
    transform 0.2s,\r
    background 0.2s;\r
}\r
\r
.not-found-page__primary {\r
  background: var(--nf-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.not-found-page__primary span {\r
  transition: transform 0.25s;\r
}\r
\r
.not-found-page__primary:hover span {\r
  transform: translateX(-3px);\r
}\r
\r
.not-found-page__secondary {\r
  border: 1px solid var(--nf-line);\r
  color: inherit;\r
}\r
\r
.not-found-page__secondary:hover {\r
  background: var(--nf-soft);\r
}\r
\r
.not-found-page__primary:hover,\r
.not-found-page__secondary:hover {\r
  transform: translateY(-2px);\r
}\r
\r
.not-found-page__primary:focus-visible,\r
.not-found-page__secondary:focus-visible {\r
  outline: 2px solid var(--nf-fg);\r
  outline-offset: 3px;\r
}\r
\r
.not-found-page__links {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  gap: 12px;\r
  margin-top: clamp(36px, 6cqi, 56px);\r
}\r
\r
.not-found-page__links-label {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--nf-muted);\r
}\r
\r
.not-found-page__list {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: center;\r
  gap: 4px 20px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.not-found-page__link {\r
  color: inherit;\r
  font-size: 15px;\r
  text-decoration: underline;\r
  text-decoration-color: var(--nf-line);\r
  text-underline-offset: 5px;\r
  transition: text-decoration-color 0.2s;\r
}\r
\r
.not-found-page__link:hover {\r
  text-decoration-color: var(--nf-accent);\r
}\r
\r
.not-found-page__link:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--nf-fg));\r
  outline-offset: 3px;\r
  border-radius: 4px;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .not-found-page__digit,\r
  .not-found-page__zero {\r
    transform: none;\r
    animation: none;\r
    transition: none;\r
  }\r
\r
  .not-found-page__o {\r
    animation: none;\r
    stroke-dashoffset: 0;\r
  }\r
\r
  .not-found-page__moon-path {\r
    animation: none;\r
  }\r
}\r
\r
.not-found-page[data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(ellipse at bottom,#763599,transparent 75%)),var(--cg-decoration, radial-gradient(#ffa1dd66 1px,transparent 1.5px)); background-size: auto,26px 26px;}\r
`;export{e as default};