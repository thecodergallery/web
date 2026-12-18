var e=`.comparison-table {\r
  --ct-bg: var(--cg-bg, #121210);\r
  --ct-fg: var(--cg-fg, #ece8df);\r
  --ct-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --ct-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --ct-hover: rgba(236, 232, 223, 0.04);\r
  container-type: inline-size;\r
  background: var(--ct-bg);\r
  color: var(--ct-fg);\r
}\r
\r
.comparison-table[data-theme='light'] {\r
  --ct-bg: var(--cg-bg, #f9faf7);\r
  --ct-fg: var(--cg-fg, #233326);\r
  --ct-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --ct-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --ct-hover: rgba(18, 18, 16, 0.035);\r
}\r
\r
.comparison-table__inner {\r
  max-width: 1120px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.comparison-table__head {\r
  max-width: 680px;\r
  margin: 0 auto clamp(36px, 5cqi, 64px);\r
  text-align: center;\r
}\r
\r
.comparison-table__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
\r
.comparison-table__title {\r
  margin: 18px 0 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.comparison-table__text {\r
  margin: 18px 0 0;\r
  color: var(--ct-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.comparison-table__scroll {\r
  overflow-x: auto;\r
  overscroll-behavior-x: contain;\r
}\r
\r
.comparison-table__table {\r
  width: 100%;\r
  min-width: 600px;\r
  border-collapse: separate;\r
  border-spacing: 0;\r
  font-size: 15px;\r
}\r
\r
.comparison-table__corner,\r
.comparison-table__feature,\r
.comparison-table__blank {\r
  position: sticky;\r
  left: 0;\r
  z-index: 1;\r
  background: var(--ct-bg);\r
}\r
\r
.comparison-table__corner {\r
  padding: 0 16px 18px 0;\r
  text-align: left;\r
  vertical-align: bottom;\r
}\r
\r
.comparison-table__corner span {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  font-weight: 400;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--ct-muted);\r
}\r
\r
.comparison-table__col {\r
  width: 21%;\r
  padding: 22px 12px 18px;\r
  font-size: 16px;\r
  font-weight: 500;\r
  text-align: center;\r
  color: var(--ct-muted);\r
}\r
\r
.comparison-table__col[data-yours] {\r
  border-radius: 18px 18px 0 0;\r
  background: var(--ct-accent);\r
  color: var(--cg-ink, #121210);\r
  font-weight: 600;\r
}\r
\r
.comparison-table__feature {\r
  padding: 18px 16px 18px 0;\r
  border-top: 1px solid var(--ct-line);\r
  font-weight: 500;\r
  text-align: left;\r
  white-space: nowrap;\r
}\r
\r
.comparison-table__cell {\r
  padding: 18px 12px;\r
  border-top: 1px solid var(--ct-line);\r
  color: var(--ct-muted);\r
  text-align: center;\r
  transition: background-color 0.2s;\r
}\r
\r
.comparison-table__cell[data-yours] {\r
  border-top-color: rgba(18, 18, 16, 0.14);\r
  background: var(--ct-accent);\r
  color: var(--cg-ink, #121210);\r
  font-weight: 500;\r
}\r
\r
.comparison-table__row:hover .comparison-table__cell:not([data-yours]),\r
.comparison-table__row:hover .comparison-table__feature {\r
  background: var(--ct-hover);\r
}\r
\r
.comparison-table__tick {\r
  display: inline-block;\r
  width: 22px;\r
  height: 22px;\r
  vertical-align: middle;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 2.2;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
  stroke-dasharray: 16;\r
  stroke-dashoffset: 16;\r
}\r
\r
.comparison-table__no {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 22px;\r
  height: 22px;\r
  vertical-align: middle;\r
  opacity: 0;\r
}\r
\r
.comparison-table__no i {\r
  width: 12px;\r
  height: 2px;\r
  border-radius: 1px;\r
  background: currentColor;\r
  opacity: 0.5;\r
}\r
\r
.comparison-table__note {\r
  display: inline-block;\r
  opacity: 0;\r
}\r
\r
.comparison-table__scroll[data-seen] .comparison-table__tick {\r
  animation: ct-draw 0.45s calc(var(--i) * 80ms + 150ms) cubic-bezier(0.3, 0.7, 0.2, 1) forwards;\r
}\r
\r
.comparison-table__scroll[data-seen] .comparison-table__no,\r
.comparison-table__scroll[data-seen] .comparison-table__note {\r
  animation: ct-fade 0.45s calc(var(--i) * 80ms + 150ms) forwards;\r
}\r
\r
.comparison-table__foot {\r
  padding: 14px 12px 22px;\r
  border-radius: 0 0 18px 18px;\r
  background: var(--ct-accent);\r
  text-align: center;\r
}\r
\r
.comparison-table__cta {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  height: 42px;\r
  padding: 0 20px;\r
  border-radius: 999px;\r
  background: var(--cg-ink, #121210);\r
  color: var(--cg-paper, #ece8df);\r
  font-size: 14px;\r
  font-weight: 500;\r
  text-decoration: none;\r
  white-space: nowrap;\r
}\r
\r
.comparison-table__cta span {\r
  transition: transform 0.25s;\r
}\r
\r
.comparison-table__cta:hover span {\r
  transform: translateX(3px);\r
}\r
\r
.comparison-table__cta:focus-visible {\r
  outline: 2px solid var(--cg-ink, #121210);\r
  outline-offset: 3px;\r
}\r
\r
@keyframes ct-draw {\r
  to {\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
@keyframes ct-fade {\r
  from {\r
    opacity: 0;\r
    transform: translateY(4px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .comparison-table__tick {\r
    stroke-dashoffset: 0;\r
  }\r
  .comparison-table__no,\r
  .comparison-table__note {\r
    opacity: 1;\r
  }\r
  .comparison-table__scroll[data-seen] .comparison-table__tick,\r
  .comparison-table__scroll[data-seen] .comparison-table__no,\r
  .comparison-table__scroll[data-seen] .comparison-table__note {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};