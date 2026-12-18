var e=`.orbit-hero {\r
  --oh-bg: var(--cg-bg, #0c0924);\r
  --oh-fg: var(--cg-fg, #ffffff);\r
  --oh-muted: var(--cg-muted, rgba(236, 232, 223, 0.64));\r
  --oh-line: var(--cg-border, rgba(236, 232, 223, 0.12));\r
  --oh-tile: var(--cg-card, #1c1c19);\r
  container-type: inline-size;\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  min-height: var(--oh-h, 100svh);\r
  overflow: hidden;\r
  background: var(--oh-bg);\r
  color: var(--oh-fg);\r
}\r
\r
.orbit-hero[data-theme='light'] {\r
  --oh-bg: var(--cg-bg, #f4f1ea);\r
  --oh-fg: var(--cg-fg, #121210);\r
  --oh-muted: var(--cg-muted, rgba(18, 18, 16, 0.64));\r
  --oh-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --oh-tile: var(--cg-card, #fbfaf6);\r
}\r
\r
/* the rings, centred on the section */\r
.orbit-hero__stage {\r
  --oh-r0: max(250px, 28cqi);\r
  --oh-gap: max(86px, 11cqi);\r
  --oh-tile-size: clamp(42px, 4.4cqi, 56px);\r
  position: absolute;\r
  inset: 0;\r
  pointer-events: none;\r
}\r
\r
.orbit-hero__ring {\r
  --oh-r: var(--oh-r0);\r
  --oh-spin: var(--oh-turn);\r
  position: absolute;\r
  top: 50%;\r
  left: 50%;\r
  width: calc(var(--oh-r) * 2);\r
  height: calc(var(--oh-r) * 2);\r
  margin: calc(var(--oh-r) * -1) 0 0 calc(var(--oh-r) * -1);\r
  border: 1px solid var(--oh-line);\r
  border-radius: 50%;\r
  animation: orbit-hero-spin var(--oh-spin) linear infinite;\r
}\r
\r
.orbit-hero__ring[data-ring='1'] {\r
  --oh-r: calc(var(--oh-r0) + var(--oh-gap));\r
  --oh-spin: calc(var(--oh-turn) * 1.5);\r
  animation-direction: reverse;\r
}\r
\r
.orbit-hero__ring[data-ring='2'] {\r
  --oh-r: calc(var(--oh-r0) + var(--oh-gap) * 2);\r
  --oh-spin: calc(var(--oh-turn) * 2.2);\r
}\r
\r
/* each icon sits on the ring, upright */\r
.orbit-hero__slot {\r
  position: absolute;\r
  top: 50%;\r
  left: 50%;\r
  width: 0;\r
  height: 0;\r
  transform: rotate(var(--oh-a)) translateY(calc(var(--oh-r) * -1)) rotate(calc(var(--oh-a) * -1));\r
}\r
\r
.orbit-hero__item {\r
  position: absolute;\r
  top: calc(var(--oh-tile-size) / -2);\r
  left: calc(var(--oh-tile-size) / -2);\r
  display: grid;\r
  place-items: center;\r
  width: var(--oh-tile-size);\r
  height: var(--oh-tile-size);\r
  border: 1px solid var(--oh-line);\r
  border-radius: calc(var(--oh-tile-size) * 0.28);\r
  background: var(--oh-tile);\r
  color: var(--oh-fg);\r
  pointer-events: auto;\r
  cursor: default;\r
  animation: orbit-hero-spin var(--oh-spin) linear infinite reverse;\r
  transition:\r
    background-color 0.25s,\r
    color 0.25s,\r
    border-color 0.25s;\r
}\r
\r
.orbit-hero__ring[data-ring='1'] .orbit-hero__item {\r
  animation-direction: normal;\r
}\r
\r
.orbit-hero__item svg {\r
  width: 44%;\r
  height: 44%;\r
}\r
\r
.orbit-hero__item b {\r
  font-size: calc(var(--oh-tile-size) * 0.36);\r
  font-weight: 600;\r
}\r
\r
.orbit-hero__item:hover {\r
  border-color: var(--oh-accent);\r
  background: var(--oh-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.orbit-hero__label {\r
  position: absolute;\r
  top: calc(100% + 10px);\r
  left: 50%;\r
  padding: 5px 10px;\r
  border-radius: 999px;\r
  background: var(--oh-fg);\r
  color: var(--oh-bg);\r
  font-size: 12px;\r
  font-weight: 500;\r
  white-space: nowrap;\r
  opacity: 0;\r
  transform: translate(-50%, -4px);\r
  transition:\r
    opacity 0.2s,\r
    transform 0.2s;\r
}\r
\r
.orbit-hero__item:hover .orbit-hero__label {\r
  opacity: 1;\r
  transform: translate(-50%, 0);\r
}\r
\r
/* point at any icon and the whole system stops */\r
.orbit-hero__stage:has(.orbit-hero__item:hover) :is(.orbit-hero__ring, .orbit-hero__item) {\r
  animation-play-state: paused;\r
}\r
\r
@keyframes orbit-hero-spin {\r
  to {\r
    transform: rotate(360deg);\r
  }\r
}\r
\r
/* the copy */\r
.orbit-hero__inner {\r
  position: relative;\r
  z-index: 1;\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  width: 100%;\r
  max-width: 720px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) 24px;\r
  text-align: center;\r
  pointer-events: none;\r
}\r
\r
.orbit-hero__inner > * {\r
  pointer-events: auto;\r
}\r
\r
.orbit-hero__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 6px 14px 6px 10px;\r
  border: 1px solid var(--oh-line);\r
  border-radius: 999px;\r
  background: var(--oh-bg);\r
  color: var(--oh-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
\r
.orbit-hero__dot {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--oh-accent);\r
}\r
\r
.orbit-hero__title {\r
  max-width: 13em;\r
  margin: 26px 0 0;\r
  font-size: clamp(2.4rem, 6.4cqi, 4.6rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
  text-wrap: balance;\r
}\r
\r
.orbit-hero__text {\r
  max-width: 32em;\r
  margin: 22px 0 0;\r
  color: var(--oh-muted);\r
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);\r
  line-height: 1.55;\r
  text-wrap: balance;\r
}\r
\r
.orbit-hero__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: center;\r
  gap: 12px;\r
  margin-top: 34px;\r
}\r
\r
.orbit-hero__btn {\r
  display: inline-flex;\r
  align-items: center;\r
  height: 50px;\r
  padding: 0 24px;\r
  border: 1px solid transparent;\r
  border-radius: 999px;\r
  color: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  text-decoration: none;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.orbit-hero__btn--primary {\r
  background: var(--oh-fg);\r
  color: var(--oh-bg);\r
}\r
\r
.orbit-hero__btn--primary:hover {\r
  background: var(--oh-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.orbit-hero__btn--ghost {\r
  border-color: var(--oh-line);\r
  background: var(--oh-bg);\r
}\r
\r
.orbit-hero__btn--ghost:hover {\r
  border-color: var(--oh-fg);\r
}\r
\r
.orbit-hero__btn:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--oh-fg));\r
  outline-offset: 3px;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .orbit-hero__ring,\r
  .orbit-hero__item {\r
    animation: none;\r
  }\r
}\r
\r
.orbit-hero[data-theme='dark'] {--oh-tile: var(--cg-card, #272046); --oh-line: var(--cg-border, #ab92ff4a); background-image: var(--cg-decoration, radial-gradient(ellipse at 50% 80%,#492ba3,transparent 67%)),var(--cg-decoration, radial-gradient(#bbafff55 1px,transparent 1.4px)); background-size: 100% 100%,39px 39px;}\r
.orbit-hero .orbit-hero__item {box-shadow: 0 0 28px #8869ff33;}\r
`;export{e as default};