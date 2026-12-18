var e=`.integrations-grid {\r
  --ig-bg: var(--cg-bg, #081829);\r
  --ig-fg: var(--cg-fg, #f1f9ff);\r
  --ig-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --ig-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --ig-tile: var(--cg-card, #1b1b18);\r
  container-type: inline-size;\r
  background: var(--ig-bg);\r
  color: var(--ig-fg);\r
}\r
\r
.integrations-grid[data-theme='light'] {\r
  --ig-bg: var(--cg-bg, #f4f1ea);\r
  --ig-fg: var(--cg-fg, #121210);\r
  --ig-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --ig-line: var(--cg-border, rgba(18, 18, 16, 0.14));\r
  --ig-tile: var(--cg-card, #ffffff);\r
}\r
\r
.integrations-grid__inner {\r
  display: grid;\r
  gap: clamp(36px, 5cqi, 64px);\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.integrations-grid__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 18px;\r
}\r
\r
.integrations-grid__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--ig-muted);\r
}\r
\r
.integrations-grid__title {\r
  max-width: 12em;\r
  margin: 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.integrations-grid__text {\r
  max-width: 26em;\r
  margin: 0;\r
  color: var(--ig-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.integrations-grid__link {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  margin-top: 6px;\r
  color: var(--cg-accent-text,color-mix(in srgb,var(--ig-fg) 68%,var(--ig-accent)));\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
}\r
\r
.integrations-grid__link span {\r
  transition: transform 0.25s;\r
}\r
\r
.integrations-grid__link:hover span {\r
  transform: translateX(5px);\r
}\r
\r
.integrations-grid__stage {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 24px;\r
  min-width: 0;\r
}\r
\r
.integrations-grid__board {\r
  position: relative;\r
  aspect-ratio: 5 / 3;\r
}\r
\r
.integrations-grid__wires {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  overflow: visible;\r
}\r
\r
.integrations-grid__wire {\r
  fill: none;\r
  stroke: var(--ig-line);\r
  stroke-width: 1;\r
  transition:\r
    stroke 0.3s,\r
    stroke-width 0.3s;\r
}\r
\r
.integrations-grid__wires g[data-on] .integrations-grid__wire {\r
  stroke: var(--ig-accent);\r
  stroke-width: 1.6;\r
}\r
\r
.integrations-grid__pulse {\r
  fill: none;\r
  stroke: var(--ig-accent);\r
  stroke-width: 2;\r
  stroke-linecap: round;\r
  stroke-dasharray: 8 200;\r
  stroke-dashoffset: 8;\r
  opacity: 0.55;\r
  animation: integrations-grid-pulse 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite;\r
}\r
\r
.integrations-grid__wires g[data-on] .integrations-grid__pulse {\r
  opacity: 1;\r
}\r
\r
@keyframes integrations-grid-pulse {\r
  from {\r
    stroke-dashoffset: 8;\r
  }\r
  to {\r
    stroke-dashoffset: -100;\r
  }\r
}\r
\r
.integrations-grid__hub,\r
.integrations-grid__tile {\r
  position: absolute;\r
  display: grid;\r
  place-items: center;\r
  transform: translate(-50%, -50%);\r
}\r
\r
.integrations-grid__hub {\r
  width: 18%;\r
  aspect-ratio: 1;\r
  border-radius: 24%;\r
  background: var(--ig-accent);\r
  color: var(--cg-ink, #121210);\r
  font-size: clamp(22px, 5cqi, 48px);\r
  font-weight: 700;\r
  letter-spacing: -0.04em;\r
}\r
\r
.integrations-grid__hub::before,\r
.integrations-grid__hub::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  border: 1px solid var(--ig-accent);\r
  border-radius: inherit;\r
  animation: integrations-grid-ring 2.4s ease-out infinite;\r
}\r
\r
.integrations-grid__hub::after {\r
  animation-delay: 1.2s;\r
}\r
\r
@keyframes integrations-grid-ring {\r
  from {\r
    opacity: 0.7;\r
    transform: scale(1);\r
  }\r
  to {\r
    opacity: 0;\r
    transform: scale(1.6);\r
  }\r
}\r
\r
.integrations-grid__tile {\r
  width: 11%;\r
  aspect-ratio: 1;\r
  padding: 0;\r
  border: 1px solid var(--ig-line);\r
  border-radius: 26%;\r
  background: var(--ig-tile);\r
  color: var(--t);\r
  font: inherit;\r
  font-size: clamp(14px, 2.8cqi, 26px);\r
  font-weight: 700;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.3s,\r
    color 0.3s,\r
    border-color 0.3s,\r
    transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.integrations-grid__tile[data-on] {\r
  border-color: var(--t);\r
  background: var(--t);\r
  color: var(--cg-ink, #121210);\r
  transform: translate(-50%, -50%) scale(1.14);\r
}\r
\r
.integrations-grid__tile:focus-visible {\r
  outline: 2px solid var(--ig-fg);\r
  outline-offset: 3px;\r
}\r
\r
.integrations-grid__icon {\r
  width: 56%;\r
  height: 56%;\r
  object-fit: contain;\r
}\r
\r
.integrations-grid__caption {\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 14px;\r
  min-height: 72px;\r
  padding: 18px 20px;\r
  border: 1px solid var(--ig-line);\r
  border-radius: 18px;\r
  animation: integrations-grid-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
@keyframes integrations-grid-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(6px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.integrations-grid__dot {\r
  flex: none;\r
  width: 10px;\r
  height: 10px;\r
  margin-top: 7px;\r
  border-radius: 50%;\r
}\r
\r
.integrations-grid__caption-name {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: baseline;\r
  gap: 10px;\r
  margin: 0;\r
  font-size: 17px;\r
  font-weight: 600;\r
}\r
\r
.integrations-grid__caption-cat {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  font-weight: 400;\r
  letter-spacing: 0.12em;\r
  text-transform: uppercase;\r
  color: var(--ig-muted);\r
}\r
\r
.integrations-grid__caption-text {\r
  margin: 6px 0 0;\r
  color: var(--ig-muted);\r
  font-size: 15px;\r
  line-height: 1.5;\r
}\r
\r
@container (min-width: 900px) {\r
  .integrations-grid__inner {\r
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);\r
    align-items: center;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .integrations-grid__pulse,\r
  .integrations-grid__hub::before,\r
  .integrations-grid__hub::after,\r
  .integrations-grid__caption {\r
    animation: none;\r
  }\r
\r
  .integrations-grid__pulse {\r
    opacity: 0;\r
  }\r
}\r
`;export{e as default};