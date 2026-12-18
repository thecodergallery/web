var e=`.team-grid {\r
  --tg-bg: var(--cg-bg, #121210);\r
  --tg-fg: var(--cg-fg, #ece8df);\r
  --tg-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --tg-line: var(--cg-border, rgba(236, 232, 223, 0.16));\r
  container-type: inline-size;\r
  background: var(--tg-bg);\r
  color: var(--tg-fg);\r
}\r
\r
.team-grid[data-theme='light'] {\r
  --tg-bg: var(--cg-bg, #fff5eb);\r
  --tg-fg: var(--cg-fg, #3a251e);\r
  --tg-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --tg-line: var(--cg-border, rgba(18, 18, 16, 0.14));\r
}\r
\r
.team-grid__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.team-grid__head {\r
  display: grid;\r
  gap: 28px;\r
  margin-bottom: clamp(36px, 5cqi, 64px);\r
}\r
\r
.team-grid__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--tg-muted);\r
}\r
\r
.team-grid__title {\r
  max-width: 12em;\r
  margin: 18px 0 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.team-grid__text {\r
  max-width: 28em;\r
  margin: 18px 0 0;\r
  color: var(--tg-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.team-grid__filters {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
}\r
\r
.team-grid__filter {\r
  height: 38px;\r
  padding: 0 16px;\r
  border: 1px solid var(--tg-line);\r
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
.team-grid__filter:hover {\r
  border-color: var(--tg-fg);\r
}\r
\r
.team-grid__filter[aria-pressed='true'] {\r
  border-color: var(--tg-fg);\r
  background: var(--tg-fg);\r
  color: var(--tg-bg);\r
}\r
\r
.team-grid__filter:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--tg-fg));\r
  outline-offset: 3px;\r
}\r
\r
.team-grid__grid {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: clamp(24px, 3cqi, 36px) clamp(14px, 2cqi, 24px);\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.team-grid__card {\r
  min-width: 0;\r
}\r
\r
.team-grid__link,\r
.team-grid__hiring {\r
  display: flex;\r
  flex-direction: column;\r
  height: 100%;\r
  color: inherit;\r
  text-decoration: none;\r
}\r
\r
.team-grid__link:focus-visible,\r
.team-grid__hiring:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--tg-fg));\r
  outline-offset: 4px;\r
  border-radius: 18px;\r
}\r
\r
.team-grid__tile {\r
  position: relative;\r
  display: flex;\r
  align-items: flex-end;\r
  aspect-ratio: 4 / 5;\r
  overflow: hidden;\r
  border-radius: 18px;\r
  color: var(--cg-ink, #121210);\r
  transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.team-grid__card:hover .team-grid__tile {\r
  transform: translateY(-6px);\r
}\r
\r
.team-grid__initials {\r
  padding: 0 0 6% 9%;\r
  font-size: clamp(3rem, 9cqi, 6rem);\r
  font-weight: 700;\r
  line-height: 0.8;\r
  letter-spacing: -0.06em;\r
  transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.team-grid__card:hover .team-grid__initials {\r
  transform: translateY(-6px) scale(1.06);\r
  transform-origin: left bottom;\r
}\r
\r
.team-grid__photo {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  filter: grayscale(1);\r
  transition: filter 0.45s;\r
}\r
\r
.team-grid__card:hover .team-grid__photo {\r
  filter: none;\r
}\r
\r
.team-grid__badge {\r
  position: absolute;\r
  right: 12px;\r
  top: 12px;\r
  display: grid;\r
  place-items: center;\r
  width: 34px;\r
  height: 34px;\r
  border-radius: 50%;\r
  background: var(--cg-ink, #121210);\r
  color: var(--cg-paper, #ece8df);\r
  font-size: 15px;\r
  opacity: 0;\r
  transform: translateY(6px) scale(0.8);\r
  transition:\r
    opacity 0.3s,\r
    transform 0.35s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
a.team-grid__link:hover .team-grid__badge {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
.team-grid__name {\r
  margin-top: 16px;\r
  font-size: 17px;\r
  font-weight: 500;\r
  letter-spacing: -0.01em;\r
}\r
\r
.team-grid__role {\r
  margin-top: 4px;\r
  color: var(--tg-muted);\r
  font-size: 15px;\r
  line-height: 1.4;\r
}\r
\r
.team-grid__hiring {\r
  box-sizing: border-box;\r
  /* width set so the 4:5 ratio can't widen the card past its column */\r
  width: 100%;\r
  justify-content: flex-end;\r
  aspect-ratio: 4 / 5;\r
  padding: 9%;\r
  border: 1.5px dashed var(--tg-line);\r
  border-radius: 18px;\r
  transition:\r
    border-color 0.3s,\r
    background-color 0.3s;\r
}\r
\r
.team-grid__hiring:hover {\r
  border-color: var(--tg-accent);\r
}\r
\r
.team-grid__plus {\r
  position: relative;\r
  width: 44px;\r
  height: 44px;\r
  margin-bottom: auto;\r
  border-radius: 50%;\r
  background: var(--tg-accent);\r
  transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.team-grid__plus::before,\r
.team-grid__plus::after {\r
  content: '';\r
  position: absolute;\r
  left: 50%;\r
  top: 50%;\r
  width: 16px;\r
  height: 2px;\r
  margin: -1px 0 0 -8px;\r
  background: var(--cg-ink, #121210);\r
}\r
\r
.team-grid__plus::after {\r
  transform: rotate(90deg);\r
}\r
\r
.team-grid__hiring:hover .team-grid__plus {\r
  transform: rotate(90deg);\r
}\r
\r
.team-grid__hiring .team-grid__name {\r
  margin-top: 0;\r
}\r
\r
@container (min-width: 640px) {\r
  .team-grid__grid {\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
  }\r
}\r
\r
@container (min-width: 760px) {\r
  .team-grid__head {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
    align-items: end;\r
  }\r
}\r
\r
@container (min-width: 960px) {\r
  .team-grid__grid {\r
    grid-template-columns: repeat(4, minmax(0, 1fr));\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .team-grid__tile,\r
  .team-grid__initials,\r
  .team-grid__badge,\r
  .team-grid__plus {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};