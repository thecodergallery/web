var e=`.services-grid {\r
  --sg-bg: var(--cg-bg, #121210);\r
  --sg-fg: var(--cg-fg, #ece8df);\r
  --sg-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --sg-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --sg-card: var(--cg-card, #1b1b18);\r
  --sg-ink: var(--cg-ink, #121210);\r
  container-type: inline-size;\r
  background: var(--sg-bg);\r
  color: var(--sg-fg);\r
}\r
\r
.services-grid[data-theme='light'] {\r
  --sg-bg: var(--cg-bg, #e9f0fb);\r
  --sg-fg: var(--cg-fg, #172a45);\r
  --sg-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --sg-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --sg-card: var(--cg-card, #ffffff);\r
}\r
\r
.services-grid__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.services-grid__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 24px;\r
  margin-bottom: clamp(32px, 5cqi, 56px);\r
}\r
\r
.services-grid__copy {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 16px;\r
  max-width: 720px;\r
}\r
\r
.services-grid__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--sg-muted);\r
}\r
\r
.services-grid__title {\r
  margin: 0;\r
  font-size: clamp(1.9rem, 8cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1.02;\r
  letter-spacing: -0.04em;\r
  text-wrap: balance;\r
}\r
\r
.services-grid__text {\r
  max-width: 34em;\r
  margin: 0;\r
  color: var(--sg-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.services-grid__cta {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  flex: none;\r
  height: 48px;\r
  padding: 0 22px;\r
  border: 1px solid var(--sg-line);\r
  border-radius: 999px;\r
  color: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  text-decoration: none;\r
  white-space: nowrap;\r
  transition:\r
    background-color 0.25s,\r
    border-color 0.25s,\r
    color 0.25s;\r
}\r
\r
.services-grid__cta:hover {\r
  border-color: var(--sg-accent);\r
  background: var(--sg-accent);\r
  color: var(--sg-ink);\r
}\r
\r
.services-grid__filters {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  margin-bottom: 24px;\r
}\r
\r
.services-grid__filter {\r
  height: 38px;\r
  padding: 0 16px;\r
  border: 1px solid var(--sg-line);\r
  border-radius: 999px;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 14px;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.services-grid__filter:hover {\r
  border-color: var(--sg-fg);\r
}\r
\r
.services-grid__filter[aria-pressed='true'] {\r
  border-color: var(--sg-fg);\r
  background: var(--sg-fg);\r
  color: var(--sg-bg);\r
}\r
\r
.services-grid__grid {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: 14px;\r
}\r
\r
.services-grid__card {\r
  --sg-x: 50%;\r
  --sg-y: 0%;\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  padding: clamp(22px, 3cqi, 30px);\r
  border: 1px solid var(--sg-line);\r
  border-radius: 22px;\r
  background: var(--sg-card);\r
  color: inherit;\r
  text-decoration: none;\r
  overflow: hidden;\r
  isolation: isolate;\r
  opacity: 0;\r
  transform: translateY(28px);\r
  transition:\r
    border-color 0.3s,\r
    transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1),\r
    box-shadow 0.45s;\r
}\r
\r
.services-grid[data-in] .services-grid__card {\r
  animation: sg-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both;\r
  animation-delay: calc(var(--sg-i) * 80ms);\r
}\r
\r
@keyframes sg-rise {\r
  from {\r
    opacity: 0;\r
    transform: translateY(28px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.services-grid__card:hover {\r
  border-color: color-mix(in srgb, var(--sg-accent) 55%, transparent);\r
}\r
\r
.services-grid__card:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--sg-fg));\r
  outline-offset: 3px;\r
}\r
\r
.services-grid__card[data-featured] {\r
  border-color: var(--sg-accent);\r
  background: var(--sg-accent);\r
  color: var(--sg-ink);\r
}\r
\r
.services-grid__glow {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  background: var(--cg-decoration, radial-gradient(420px circle at var(--sg-x) var(--sg-y), color-mix(in srgb, var(--sg-accent) 16%, transparent), transparent 60%));\r
  opacity: 0;\r
  transition: opacity 0.35s;\r
  pointer-events: none;\r
}\r
\r
.services-grid__card:hover .services-grid__glow {\r
  opacity: 1;\r
}\r
\r
.services-grid__card[data-featured] .services-grid__glow {\r
  background: var(--cg-decoration, radial-gradient(420px circle at var(--sg-x) var(--sg-y), rgba(255, 255, 255, 0.35), transparent 60%));\r
}\r
\r
.services-grid__top {\r
  display: flex;\r
  align-items: flex-start;\r
  justify-content: space-between;\r
  gap: 12px;\r
  margin-bottom: 28px;\r
}\r
\r
.services-grid__badge {\r
  display: grid;\r
  place-items: center;\r
  width: 48px;\r
  height: 48px;\r
  border: 1px solid var(--sg-line);\r
  border-radius: 14px;\r
  color: var(--sg-accent);\r
  transition:\r
    transform 0.45s cubic-bezier(0.3, 1.6, 0.5, 1),\r
    background-color 0.3s,\r
    color 0.3s;\r
}\r
\r
.services-grid__card:hover .services-grid__badge {\r
  transform: rotate(-8deg) scale(1.06);\r
}\r
\r
.services-grid__card[data-featured] .services-grid__badge {\r
  border-color: rgba(18, 18, 16, 0.2);\r
  background: rgba(18, 18, 16, 0.08);\r
  color: var(--sg-ink);\r
}\r
\r
.services-grid__icon {\r
  width: 24px;\r
  height: 24px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.6;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.services-grid__tag {\r
  padding: 6px 11px;\r
  border-radius: 999px;\r
  background: var(--sg-ink);\r
  color: var(--sg-accent);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  white-space: nowrap;\r
}\r
\r
.services-grid__name {\r
  margin: 0;\r
  font-size: clamp(1.35rem, 2.2cqi, 1.6rem);\r
  font-weight: 600;\r
  line-height: 1.1;\r
  letter-spacing: -0.03em;\r
}\r
\r
.services-grid__desc {\r
  margin: 10px 0 0;\r
  color: var(--sg-muted);\r
  font-size: 15px;\r
  line-height: 1.55;\r
}\r
\r
.services-grid__card[data-featured] .services-grid__desc {\r
  color: rgba(18, 18, 16, 0.72);\r
}\r
\r
.services-grid__includes {\r
  display: grid;\r
  gap: 8px;\r
  margin: 18px 0 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.services-grid__include {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-size: 14px;\r
}\r
\r
.services-grid__tick {\r
  flex: none;\r
  width: 16px;\r
  height: 16px;\r
  fill: none;\r
  stroke: var(--sg-accent);\r
  stroke-width: 2.2;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.services-grid__card[data-featured] .services-grid__tick {\r
  stroke: var(--sg-ink);\r
}\r
\r
.services-grid__foot {\r
  display: flex;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 16px;\r
  margin-top: auto;\r
  padding-top: 26px;\r
}\r
\r
.services-grid__meta {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 4px;\r
  min-width: 0;\r
}\r
\r
.services-grid__price {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 6px;\r
  font-size: clamp(1.25rem, 2cqi, 1.5rem);\r
  font-weight: 600;\r
  letter-spacing: -0.02em;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.services-grid__from {\r
  color: var(--sg-muted);\r
  font-size: 13px;\r
  font-weight: 400;\r
  letter-spacing: 0;\r
}\r
\r
.services-grid__card[data-featured] .services-grid__from {\r
  color:rgba(18,18,16,0.82);\r
}\r
\r
.services-grid__duration {\r
  color: var(--sg-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.04em;\r
}\r
\r
.services-grid__card[data-featured] .services-grid__duration {\r
  color:rgba(18,18,16,0.82);\r
}\r
\r
.services-grid__arrow {\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 44px;\r
  height: 44px;\r
  border: 1px solid var(--sg-line);\r
  border-radius: 50%;\r
  transition:\r
    background-color 0.3s,\r
    border-color 0.3s,\r
    color 0.3s;\r
}\r
\r
.services-grid__arrow-icon {\r
  width: 18px;\r
  height: 18px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 1.8;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
  transition: transform 0.45s cubic-bezier(0.3, 1.6, 0.5, 1);\r
}\r
\r
.services-grid__card:hover .services-grid__arrow {\r
  border-color: var(--sg-accent);\r
  background: var(--sg-accent);\r
  color: var(--sg-ink);\r
}\r
\r
.services-grid__card:hover .services-grid__arrow-icon {\r
  transform: rotate(45deg);\r
}\r
\r
.services-grid__card[data-featured] .services-grid__arrow {\r
  border-color: var(--sg-ink);\r
  background: var(--sg-ink);\r
  color: var(--sg-accent);\r
}\r
\r
.services-grid__card[data-featured]:hover .services-grid__arrow {\r
  background: var(--sg-ink);\r
  color: var(--sg-accent);\r
}\r
\r
@container (min-width: 600px) {\r
  .services-grid__grid {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
}\r
\r
@container (min-width: 760px) {\r
  .services-grid__head {\r
    flex-direction: row;\r
    align-items: flex-end;\r
    justify-content: space-between;\r
  }\r
}\r
\r
@container (min-width: 940px) {\r
  .services-grid__grid {\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .services-grid__card,\r
  .services-grid[data-in] .services-grid__card {\r
    opacity: 1;\r
    transform: none;\r
    animation: none;\r
  }\r
}\r
`;export{e as default};