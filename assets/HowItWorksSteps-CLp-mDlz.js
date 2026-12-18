var e=`.how-it-works {\r
  --hw-bg: var(--cg-bg, #121210);\r
  --hw-fg: var(--cg-fg, #ece8df);\r
  --hw-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --hw-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --hw-card: var(--cg-card, #1b1b18);\r
  container-type: inline-size;\r
  background: var(--hw-bg);\r
  color: var(--hw-fg);\r
}\r
\r
.how-it-works[data-theme='light'] {\r
  --hw-bg: var(--cg-bg, #f4f1ea);\r
  --hw-fg: var(--cg-fg, #121210);\r
  --hw-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --hw-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --hw-card: var(--cg-card, #ffffff);\r
}\r
\r
.how-it-works__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.how-it-works__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 16px;\r
  max-width: 720px;\r
  margin-bottom: clamp(40px, 6cqi, 72px);\r
}\r
\r
.how-it-works__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--hw-muted);\r
}\r
\r
.how-it-works__title {\r
  margin: 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.how-it-works__text {\r
  max-width: 32em;\r
  margin: 0;\r
  color: var(--hw-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.how-it-works__list {\r
  --hw-p: 0;\r
  position: relative;\r
  display: grid;\r
  gap: 28px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.how-it-works__track {\r
  position: absolute;\r
  top: 24px;\r
  bottom: 24px;\r
  left: 23px;\r
  width: 2px;\r
  border-radius: 2px;\r
  background: var(--hw-line);\r
  overflow: hidden;\r
}\r
\r
.how-it-works__fill {\r
  position: absolute;\r
  inset: 0;\r
  background: var(--hw-accent);\r
  transform: scaleY(var(--hw-p));\r
  transform-origin: top;\r
}\r
\r
.how-it-works__step {\r
  position: relative;\r
  display: grid;\r
  grid-template-columns: 48px minmax(0, 1fr);\r
  gap: 20px;\r
  align-items: start;\r
}\r
\r
.how-it-works__node {\r
  position: relative;\r
  z-index: 1;\r
  display: grid;\r
  place-items: center;\r
  width: 48px;\r
  height: 48px;\r
  border: 1px solid var(--hw-line);\r
  border-radius: 50%;\r
  background: var(--hw-bg);\r
  color: var(--hw-muted);\r
  transition:\r
    background 0.4s,\r
    border-color 0.4s,\r
    color 0.4s,\r
    transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);\r
}\r
\r
.how-it-works__num {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 13px;\r
  font-weight: 600;\r
  transition:\r
    opacity 0.3s,\r
    transform 0.3s;\r
}\r
\r
.how-it-works__check {\r
  position: absolute;\r
  width: 22px;\r
  height: 22px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 2.4;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
  stroke-dasharray: 20;\r
  stroke-dashoffset: 20;\r
  transition: stroke-dashoffset 0.45s 0.15s;\r
}\r
\r
.how-it-works__step[data-on] .how-it-works__node {\r
  border-color: var(--hw-accent);\r
  background: var(--hw-accent);\r
  color: var(--cg-ink, #121210);\r
  transform: scale(1.06);\r
}\r
\r
.how-it-works__step[data-on] .how-it-works__num {\r
  opacity: 0;\r
  transform: scale(0.6);\r
}\r
\r
.how-it-works__step[data-on] .how-it-works__check {\r
  stroke-dashoffset: 0;\r
}\r
\r
.how-it-works__card {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 10px;\r
  padding: 22px;\r
  border: 1px solid var(--hw-line);\r
  border-radius: 22px;\r
  background: var(--hw-card);\r
  opacity: 0.55;\r
  transform: translateY(10px);\r
  transition:\r
    opacity 0.5s,\r
    transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),\r
    border-color 0.5s;\r
}\r
\r
.how-it-works__step[data-on] .how-it-works__card {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
.how-it-works__step:hover .how-it-works__card {\r
  border-color: var(--hw-accent);\r
}\r
\r
.how-it-works__card-top {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
  min-height: 28px;\r
}\r
\r
.how-it-works__icon {\r
  width: 26px;\r
  height: 26px;\r
  fill: none;\r
  stroke: var(--hw-accent);\r
  stroke-width: 1.6;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.how-it-works__detail {\r
  padding: 5px 10px;\r
  border: 1px solid var(--hw-line);\r
  border-radius: 999px;\r
  color: var(--hw-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  white-space: nowrap;\r
}\r
\r
.how-it-works__step-title {\r
  margin: 4px 0 0;\r
  font-size: 20px;\r
  font-weight: 600;\r
  line-height: 1.2;\r
  letter-spacing: -0.02em;\r
}\r
\r
.how-it-works__step-text {\r
  margin: 0;\r
  color: var(--hw-muted);\r
  font-size: 15px;\r
  line-height: 1.55;\r
}\r
\r
.how-it-works__foot {\r
  display: flex;\r
  justify-content: center;\r
  margin-top: clamp(36px, 5cqi, 56px);\r
}\r
\r
.how-it-works__button {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 14px 24px;\r
  border-radius: 999px;\r
  background: var(--hw-accent);\r
  color: var(--cg-ink, #121210);\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
  transition: transform 0.2s;\r
}\r
\r
.how-it-works__button:hover {\r
  transform: translateY(-2px);\r
}\r
\r
.how-it-works__button:focus-visible {\r
  outline: 2px solid var(--hw-fg);\r
  outline-offset: 3px;\r
}\r
\r
@container (min-width: 760px) {\r
  .how-it-works__list {\r
    grid-template-columns: repeat(var(--hw-n), minmax(0, 1fr));\r
    gap: 20px;\r
  }\r
\r
  .how-it-works__track {\r
    top: 23px;\r
    bottom: auto;\r
    left: 24px;\r
    right: calc(100% / var(--hw-n) - 24px);\r
    width: auto;\r
    height: 2px;\r
  }\r
\r
  .how-it-works__fill {\r
    transform: scaleX(var(--hw-p));\r
    transform-origin: left;\r
  }\r
\r
  .how-it-works__step {\r
    grid-template-columns: minmax(0, 1fr);\r
    gap: 24px;\r
  }\r
\r
  .how-it-works__card {\r
    height: 100%;\r
    transition-delay: calc(var(--hw-i) * 60ms);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .how-it-works__node,\r
  .how-it-works__card,\r
  .how-it-works__num,\r
  .how-it-works__check {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};