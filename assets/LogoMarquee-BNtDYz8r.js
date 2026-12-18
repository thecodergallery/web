var e=`.logo-marquee {\r
  --lm-bg: var(--cg-bg, #121210);\r
  --lm-fg: var(--cg-fg, #ece8df);\r
  --lm-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --lm-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  container-type: inline-size;\r
  overflow: hidden;\r
  background: var(--lm-bg);\r
  color: var(--lm-fg);\r
}\r
\r
.logo-marquee[data-theme='light'] {\r
  --lm-bg: var(--cg-bg, #f4f1ea);\r
  --lm-fg: var(--cg-fg, #121210);\r
  --lm-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --lm-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
}\r
\r
.logo-marquee__inner {\r
  padding: clamp(56px, 8cqi, 104px) 0;\r
}\r
\r
.logo-marquee__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  gap: 14px;\r
  max-width: 760px;\r
  margin: 0 auto clamp(36px, 5cqi, 56px);\r
  padding: 0 24px;\r
  text-align: center;\r
}\r
\r
.logo-marquee__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--lm-muted);\r
}\r
\r
.logo-marquee__title {\r
  margin: 0;\r
  font-size: clamp(1.5rem, 3.4cqi, 2.375rem);\r
  font-weight: 600;\r
  line-height: 1.1;\r
  letter-spacing: -0.03em;\r
}\r
\r
.logo-marquee__rows {\r
  border-top: 1px solid var(--lm-line);\r
}\r
\r
.logo-marquee__row {\r
  overflow: hidden;\r
  border-bottom: 1px solid var(--lm-line);\r
}\r
\r
.logo-marquee__track {\r
  display: flex;\r
  width: max-content;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
  animation: lm-scroll var(--lm-speed) linear infinite;\r
}\r
\r
.logo-marquee__row[data-reverse] .logo-marquee__track {\r
  animation-direction: reverse;\r
}\r
\r
.logo-marquee__row:hover .logo-marquee__track {\r
  animation-play-state: paused;\r
}\r
\r
.logo-marquee__logo {\r
  display: flex;\r
  flex: none;\r
  align-items: center;\r
  gap: 0.45em;\r
  padding: clamp(22px, 3.2cqi, 34px) clamp(28px, 5cqi, 60px);\r
  font-size: clamp(1.25rem, 2.6cqi, 1.75rem);\r
  line-height: 1;\r
  white-space: nowrap;\r
  cursor: default;\r
  transition:\r
    opacity 0.3s,\r
    color 0.3s;\r
}\r
\r
.logo-marquee__track:hover .logo-marquee__logo {\r
  opacity: 0.32;\r
}\r
\r
.logo-marquee__track .logo-marquee__logo:hover {\r
  opacity: 1;\r
  color: var(--lm-accent);\r
}\r
\r
.logo-marquee__mark {\r
  flex: none;\r
  width: 0.78em;\r
  height: 0.78em;\r
  background: currentColor;\r
  transition: transform 0.4s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.logo-marquee__logo:hover .logo-marquee__mark {\r
  transform: rotate(90deg) scale(1.1);\r
}\r
\r
.logo-marquee__logo[data-look='0'] .logo-marquee__name {\r
  font-weight: 700;\r
  letter-spacing: -0.045em;\r
}\r
.logo-marquee__logo[data-look='0'] .logo-marquee__mark {\r
  border-radius: 50%;\r
}\r
.logo-marquee__logo[data-look='1'] .logo-marquee__name {\r
  font-family: Georgia, serif;\r
  font-style: italic;\r
  letter-spacing: -0.02em;\r
}\r
.logo-marquee__logo[data-look='1'] .logo-marquee__mark {\r
  width: 0.6em;\r
  height: 0.6em;\r
  transform: rotate(45deg);\r
}\r
.logo-marquee__logo[data-look='2'] .logo-marquee__name {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 0.78em;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
}\r
.logo-marquee__logo[data-look='2'] .logo-marquee__mark {\r
  border: 0.16em solid currentColor;\r
  border-radius: 50%;\r
  background: transparent;\r
}\r
.logo-marquee__logo[data-look='3'] .logo-marquee__name {\r
  font-weight: 300;\r
  letter-spacing: 0.01em;\r
}\r
.logo-marquee__logo[data-look='3'] .logo-marquee__mark {\r
  clip-path: polygon(50% 0, 100% 100%, 0 100%);\r
}\r
.logo-marquee__logo[data-look='4'] .logo-marquee__name {\r
  font-weight: 800;\r
  font-size: 0.86em;\r
  letter-spacing: -0.01em;\r
  text-transform: uppercase;\r
}\r
.logo-marquee__logo[data-look='4'] .logo-marquee__mark {\r
  border-radius: 0.2em;\r
}\r
.logo-marquee__logo[data-look='5'] .logo-marquee__name {\r
  font-weight: 500;\r
  letter-spacing: -0.03em;\r
  text-transform: lowercase;\r
}\r
.logo-marquee__logo[data-look='5'] .logo-marquee__mark {\r
  height: 0.4em;\r
  border-radius: 1em 1em 0 0;\r
}\r
\r
@keyframes lm-scroll {\r
  to {\r
    transform: translateX(-50%);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .logo-marquee__logo,\r
  .logo-marquee__mark {\r
    transition: none;\r
  }\r
  .logo-marquee__logo:hover .logo-marquee__mark {\r
    transform: none;\r
  }\r
  .logo-marquee__track {\r
    flex-wrap: wrap;\r
    justify-content: center;\r
    width: auto;\r
    animation: none;\r
  }\r
  .logo-marquee__logo[aria-hidden] {\r
    display: none;\r
  }\r
}\r
`;export{e as default};