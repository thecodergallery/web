var e=`.locations-hours {\r
  --lh-bg: var(--cg-bg, #121210);\r
  --lh-fg: var(--cg-fg, #ece8df);\r
  --lh-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --lh-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --lh-card: var(--cg-card, #1b1b18);\r
  --lh-land: #1d1d1a;\r
  --lh-street: rgba(236, 232, 223, 0.07);\r
  --lh-road: rgba(236, 232, 223, 0.16);\r
  --lh-park: rgba(140, 170, 120, 0.14);\r
  --lh-water: rgba(120, 160, 200, 0.2);\r
  --lh-ink: var(--cg-ink, #121210);\r
  container-type: inline-size;\r
  background: var(--lh-bg);\r
  color: var(--lh-fg);\r
}\r
\r
.locations-hours[data-theme='light'] {\r
  --lh-bg: var(--cg-bg, #ebf7ed);\r
  --lh-fg: var(--cg-fg, #184028);\r
  --lh-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --lh-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --lh-card: var(--cg-card, #ffffff);\r
  --lh-land: #ebe6db;\r
  --lh-street: rgba(18, 18, 16, 0.06);\r
  --lh-road: rgba(255, 255, 255, 0.95);\r
  --lh-park: rgba(120, 160, 100, 0.22);\r
  --lh-water: rgba(110, 160, 205, 0.32);\r
}\r
\r
.locations-hours__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.locations-hours__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 16px;\r
  max-width: 720px;\r
  margin-bottom: clamp(32px, 5cqi, 56px);\r
}\r
\r
.locations-hours__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--lh-muted);\r
}\r
\r
.locations-hours__title {\r
  margin: 0;\r
  font-size: clamp(1.9rem, 8cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1.02;\r
  letter-spacing: -0.04em;\r
  text-wrap: balance;\r
}\r
\r
.locations-hours__text {\r
  max-width: 32em;\r
  margin: 0;\r
  color: var(--lh-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.locations-hours__layout {\r
  display: grid;\r
  gap: 18px;\r
}\r
\r
.locations-hours__map {\r
  position: relative;\r
  aspect-ratio: 4 / 3;\r
  border: 1px solid var(--lh-line);\r
  border-radius: 24px;\r
  background: var(--lh-land);\r
  overflow: hidden;\r
}\r
\r
.locations-hours__svg {\r
  position: absolute;\r
  inset: 0;\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
}\r
\r
.locations-hours__pan {\r
  transition: transform 0.9s cubic-bezier(0.65, 0, 0.25, 1);\r
}\r
\r
.locations-hours__land {\r
  fill: var(--lh-land);\r
}\r
\r
.locations-hours__park {\r
  fill: var(--lh-park);\r
}\r
\r
.locations-hours__water {\r
  fill: none;\r
  stroke: var(--lh-water);\r
  stroke-width: 22;\r
  stroke-linecap: round;\r
}\r
\r
.locations-hours__street {\r
  fill: none;\r
  stroke: var(--lh-street);\r
  stroke-width: 5;\r
}\r
\r
.locations-hours__road {\r
  fill: none;\r
  stroke: var(--lh-road);\r
  stroke-width: 7;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.locations-hours__pin {\r
  cursor: pointer;\r
}\r
\r
.locations-hours__marker {\r
  fill: var(--lh-card);\r
  stroke: var(--lh-muted);\r
  stroke-width: 1.4;\r
  transition:\r
    fill 0.3s,\r
    stroke 0.3s;\r
}\r
\r
.locations-hours__dot {\r
  fill: var(--lh-muted);\r
}\r
\r
.locations-hours__pin[data-on] .locations-hours__marker {\r
  fill: var(--lh-accent);\r
  stroke: var(--lh-ink);\r
}\r
\r
.locations-hours__pin[data-on] .locations-hours__dot {\r
  fill: var(--lh-ink);\r
}\r
\r
.locations-hours__pin:hover .locations-hours__marker {\r
  stroke: var(--lh-fg);\r
}\r
\r
.locations-hours__pulse {\r
  fill: var(--lh-accent);\r
  opacity: 0.4;\r
  transform-box: fill-box;\r
  transform-origin: center;\r
  animation: lh-pulse 2s ease-out infinite;\r
}\r
\r
@keyframes lh-pulse {\r
  from {\r
    opacity: 0.45;\r
    transform: scale(0.6);\r
  }\r
  to {\r
    opacity: 0;\r
    transform: scale(2.6);\r
  }\r
}\r
\r
.locations-hours__label {\r
  fill: var(--lh-fg);\r
  font-size: 11px;\r
  font-weight: 600;\r
  paint-order: stroke;\r
  stroke: var(--lh-land);\r
  stroke-width: 4px;\r
  stroke-linejoin: round;\r
  animation: lh-in 0.5s 0.5s both;\r
}\r
\r
.locations-hours__side {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 14px;\r
  min-width: 0;\r
}\r
\r
.locations-hours__tabs {\r
  display: flex;\r
  gap: 8px;\r
  overflow-x: auto;\r
  scrollbar-width: none;\r
}\r
\r
.locations-hours__tab {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 2px;\r
  flex: none;\r
  padding: 10px 16px;\r
  border: 1px solid var(--lh-line);\r
  border-radius: 16px;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.locations-hours__tab:hover {\r
  border-color: var(--lh-fg);\r
}\r
\r
.locations-hours__tab[aria-selected='true'] {\r
  border-color: var(--lh-fg);\r
  background: var(--lh-fg);\r
  color: var(--lh-bg);\r
}\r
\r
.locations-hours__tab-name {\r
  font-size: 15px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
}\r
\r
.locations-hours__tab-area {\r
  font-size: 12px;\r
  opacity: 0.65;\r
  white-space: nowrap;\r
}\r
\r
.locations-hours__card {\r
  display: flex;\r
  flex-direction: column;\r
  padding: clamp(22px, 3cqi, 32px);\r
  border: 1px solid var(--lh-line);\r
  border-radius: 24px;\r
  background: var(--lh-card);\r
  animation: lh-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;\r
}\r
\r
@keyframes lh-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(10px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.locations-hours__status {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  align-self: flex-start;\r
  padding: 7px 12px;\r
  border-radius: 999px;\r
  background: var(--lh-street);\r
  color: var(--lh-muted);\r
  font-size: 13px;\r
}\r
\r
.locations-hours__status[data-open] {\r
  background: color-mix(in srgb, var(--lh-accent) 18%, transparent);\r
  color: var(--lh-fg);\r
}\r
\r
.locations-hours__led {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--lh-muted);\r
}\r
\r
.locations-hours__status[data-open] .locations-hours__led {\r
  background: var(--lh-accent);\r
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--lh-accent) 25%, transparent);\r
  animation: lh-blink 2s ease-in-out infinite;\r
}\r
\r
@keyframes lh-blink {\r
  50% {\r
    box-shadow: 0 0 0 7px color-mix(in srgb, var(--lh-accent) 0%, transparent);\r
  }\r
}\r
\r
.locations-hours__name {\r
  margin: 18px 0 0;\r
  font-size: clamp(1.5rem, 3cqi, 2rem);\r
  font-weight: 600;\r
  line-height: 1.05;\r
  letter-spacing: -0.03em;\r
}\r
\r
.locations-hours__address {\r
  margin: 8px 0 0;\r
  color: var(--lh-muted);\r
  font-size: 15px;\r
  line-height: 1.5;\r
}\r
\r
.locations-hours__contact {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px 18px;\r
  margin-top: 10px;\r
}\r
\r
.locations-hours__link {\r
  color: inherit;\r
  font-size: 15px;\r
  text-decoration: underline;\r
  text-decoration-color: var(--lh-line);\r
  text-underline-offset: 4px;\r
  transition: text-decoration-color 0.2s;\r
}\r
\r
.locations-hours__link:hover {\r
  text-decoration-color: var(--lh-accent);\r
}\r
\r
.locations-hours__week {\r
  display: grid;\r
  margin: 22px 0 0;\r
  padding: 0;\r
  border-top: 1px solid var(--lh-line);\r
  list-style: none;\r
}\r
\r
.locations-hours__day {\r
  position: relative;\r
  display: flex;\r
  justify-content: space-between;\r
  gap: 12px;\r
  padding: 10px 0;\r
  border-bottom: 1px solid var(--lh-line);\r
  font-size: 14px;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.locations-hours__day[data-closed] {\r
  color: var(--lh-muted);\r
}\r
\r
.locations-hours__day[data-today] {\r
  font-weight: 600;\r
}\r
\r
.locations-hours__day[data-today]::before {\r
  content: '';\r
  position: absolute;\r
  top: 8px;\r
  bottom: 8px;\r
  left: -14px;\r
  width: 3px;\r
  border-radius: 3px;\r
  background: var(--lh-accent);\r
}\r
\r
.locations-hours__day-name {\r
  min-width: 0;\r
}\r
\r
.locations-hours__day-time {\r
  white-space: nowrap;\r
}\r
\r
.locations-hours__foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 12px 18px;\r
  margin-top: 22px;\r
}\r
\r
.locations-hours__button {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 46px;\r
  padding: 0 20px;\r
  border-radius: 999px;\r
  background: var(--lh-accent);\r
  color: var(--lh-ink);\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
  white-space: nowrap;\r
  transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);\r
}\r
\r
.locations-hours__button:hover {\r
  transform: translateY(-2px);\r
}\r
\r
.locations-hours__note {\r
  color: var(--lh-muted);\r
  font-size: 13px;\r
}\r
\r
@container (min-width: 860px) {\r
  .locations-hours__layout {\r
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);\r
  }\r
\r
  .locations-hours__map {\r
    aspect-ratio: auto;\r
    min-height: 520px;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .locations-hours__pan {\r
    transition: none;\r
  }\r
\r
  .locations-hours__label,\r
  .locations-hours__card,\r
  .locations-hours__pulse,\r
  .locations-hours__status[data-open] .locations-hours__led {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};