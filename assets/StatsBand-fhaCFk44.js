var e=`.stats-band {\r
  --sb-bg: var(--cg-bg, #163bcd);\r
  --sb-fg: var(--cg-fg, #ffffff);\r
  --sb-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --sb-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  container-type: inline-size;\r
  background: var(--sb-bg);\r
  color: var(--sb-fg);\r
}\r
\r
.stats-band[data-theme='light'] {\r
  --sb-bg: var(--cg-bg, #f4f1ea);\r
  --sb-fg: var(--cg-fg, #121210);\r
  --sb-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --sb-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
}\r
\r
.stats-band__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.stats-band__head {\r
  display: grid;\r
  gap: 20px;\r
  margin-bottom: clamp(40px, 6cqi, 80px);\r
}\r
\r
.stats-band__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--sb-muted);\r
}\r
\r
.stats-band__title {\r
  max-width: 14em;\r
  margin: 18px 0 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.stats-band__text {\r
  max-width: 26em;\r
  margin: 0;\r
  color: var(--sb-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.stats-band__grid {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: clamp(32px, 4cqi, 48px) clamp(20px, 3cqi, 40px);\r
  margin: 0;\r
}\r
\r
.stats-band__stat {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  justify-content: flex-end;\r
  gap: 14px;\r
  padding-top: 22px;\r
  border-top: 1px solid var(--sb-line);\r
}\r
\r
.stats-band__label {\r
  color: var(--sb-muted);\r
  font-size: 15px;\r
  line-height: 1.4;\r
}\r
\r
.stats-band__value {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 18px;\r
  margin: 0;\r
}\r
\r
.stats-band__number {\r
  font-size: clamp(2.5rem, 6.4cqi, 5rem);\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
  line-height: 1;\r
  letter-spacing: -0.05em;\r
  white-space: nowrap;\r
}\r
\r
.stats-band__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip-path: inset(50%);\r
  white-space: nowrap;\r
}\r
\r
.stats-band__ticks {\r
  display: flex;\r
  gap: 3px;\r
}\r
\r
.stats-band__ticks i {\r
  flex: 1;\r
  height: 12px;\r
  border-radius: 1px;\r
  background: var(--sb-line);\r
  transition:\r
    background-color 0.25s,\r
    transform 0.25s;\r
}\r
\r
.stats-band__ticks i[data-on] {\r
  background: var(--sb-accent);\r
  transform: scaleY(1.35);\r
}\r
\r
@container (min-width: 760px) {\r
  .stats-band__head {\r
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);\r
    align-items: end;\r
  }\r
}\r
\r
@container (min-width: 920px) {\r
  .stats-band__grid {\r
    grid-template-columns: repeat(4, minmax(0, 1fr));\r
  }\r
}\r
\r
.stats-band h2 {font-weight: 750; letter-spacing: -.065em;}\r
.stats-band[data-theme='dark'] {--sb-muted: var(--cg-muted, #c6d8ff); --sb-line: var(--cg-border, #ffffff40);}\r
`;export{e as default};