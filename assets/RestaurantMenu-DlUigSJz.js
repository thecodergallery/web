var e=`.restaurant-menu {\r
  --rm-bg: var(--cg-bg, #121210);\r
  --rm-fg: var(--cg-fg, #ece8df);\r
  --rm-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --rm-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --rm-soft: rgba(236, 232, 223, 0.06);\r
  container-type: inline-size;\r
  background: var(--rm-bg);\r
  color: var(--rm-fg);\r
}\r
\r
.restaurant-menu[data-theme='light'] {\r
  --rm-bg: var(--cg-bg, #fff3da);\r
  --rm-fg: var(--cg-fg, #4e1f19);\r
  --rm-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --rm-line: var(--cg-border, rgba(18, 18, 16, 0.14));\r
  --rm-soft: rgba(18, 18, 16, 0.05);\r
}\r
\r
.restaurant-menu__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.restaurant-menu__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  gap: 16px;\r
  max-width: 720px;\r
  margin: 0 auto clamp(36px, 5cqi, 56px);\r
  text-align: center;\r
}\r
\r
.restaurant-menu__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--rm-muted);\r
}\r
\r
.restaurant-menu__title {\r
  margin: 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.restaurant-menu__text {\r
  max-width: 30em;\r
  margin: 0;\r
  color: var(--rm-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.restaurant-menu__bar {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  gap: 18px;\r
  margin-bottom: 12px;\r
}\r
\r
.restaurant-menu__tabs {\r
  position: relative;\r
  display: flex;\r
  max-width: 100%;\r
  padding: 5px;\r
  border: 1px solid var(--rm-line);\r
  border-radius: 999px;\r
  overflow-x: auto;\r
  scrollbar-width: none;\r
}\r
\r
.restaurant-menu__tab {\r
  position: relative;\r
  z-index: 1;\r
  padding: 10px 18px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--rm-muted);\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  white-space: nowrap;\r
  cursor: pointer;\r
  transition: color 0.25s;\r
}\r
\r
.restaurant-menu__tab:hover {\r
  color: var(--rm-fg);\r
}\r
\r
.restaurant-menu__tab[data-on] {\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.restaurant-menu__tab:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--rm-fg));\r
  outline-offset: 2px;\r
}\r
\r
.restaurant-menu__marker {\r
  position: absolute;\r
  top: 5px;\r
  bottom: 5px;\r
  left: 0;\r
  border-radius: 999px;\r
  background: var(--rm-accent);\r
  transition:\r
    transform 0.4s cubic-bezier(0.3, 1.3, 0.5, 1),\r
    width 0.4s cubic-bezier(0.3, 1.3, 0.5, 1);\r
}\r
\r
.restaurant-menu__filters {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: center;\r
  gap: 8px;\r
}\r
\r
.restaurant-menu__filter {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 7px 14px;\r
  border: 1px solid var(--rm-line);\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--rm-muted);\r
  font: inherit;\r
  font-size: 13px;\r
  cursor: pointer;\r
  transition:\r
    color 0.2s,\r
    border-color 0.2s,\r
    background 0.2s;\r
}\r
\r
.restaurant-menu__filter:hover {\r
  color: var(--rm-fg);\r
}\r
\r
.restaurant-menu__filter[data-on] {\r
  border-color: var(--rm-accent);\r
  background: var(--rm-soft);\r
  color: var(--rm-fg);\r
}\r
\r
.restaurant-menu__filter:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--rm-fg));\r
  outline-offset: 2px;\r
}\r
\r
.restaurant-menu__filter-dot {\r
  width: 8px;\r
  height: 8px;\r
  border: 1.5px solid currentColor;\r
  border-radius: 50%;\r
  transition:\r
    background 0.2s,\r
    border-color 0.2s;\r
}\r
\r
.restaurant-menu__filter[data-on] .restaurant-menu__filter-dot {\r
  border-color: var(--rm-accent);\r
  background: var(--rm-accent);\r
}\r
\r
.restaurant-menu__panel {\r
  min-height: 240px;\r
}\r
\r
.restaurant-menu__cat-note {\r
  margin: 18px 0 0;\r
  color: var(--rm-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.1em;\r
  text-align: center;\r
  text-transform: uppercase;\r
}\r
\r
.restaurant-menu__list {\r
  display: grid;\r
  column-gap: 56px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.restaurant-menu__item {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  padding: 22px 0;\r
  border-bottom: 1px solid var(--rm-line);\r
  animation: restaurant-menu-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;\r
  animation-delay: calc(var(--rm-i) * 45ms);\r
}\r
\r
@keyframes restaurant-menu-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(12px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.restaurant-menu__line {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 12px;\r
}\r
\r
.restaurant-menu__name {\r
  margin: 0;\r
  font-size: clamp(1.1rem, 2cqi, 1.3rem);\r
  font-weight: 600;\r
  letter-spacing: -0.015em;\r
}\r
\r
.restaurant-menu__dots {\r
  flex: 1;\r
  min-width: 24px;\r
  border-bottom: 2px dotted var(--rm-line);\r
  transform: translateY(-4px);\r
}\r
\r
.restaurant-menu__price {\r
  font-size: clamp(1.05rem, 1.8cqi, 1.2rem);\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.restaurant-menu__desc {\r
  margin: 0;\r
  color: var(--rm-muted);\r
  font-size: 15px;\r
  line-height: 1.5;\r
}\r
\r
.restaurant-menu__tags {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px;\r
  margin-top: 4px;\r
}\r
\r
.restaurant-menu__tag {\r
  padding: 2px 7px;\r
  border: 1px solid var(--rm-line);\r
  border-radius: 6px;\r
  color: var(--rm-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 10px;\r
  font-weight: 600;\r
  letter-spacing: 0.06em;\r
  text-decoration: none;\r
  cursor: help;\r
}\r
\r
.restaurant-menu__pick {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  padding: 3px 9px 3px 7px;\r
  border-radius: 999px;\r
  background: var(--rm-accent);\r
  color: var(--cg-ink, #121210);\r
  font-size: 11px;\r
  font-weight: 600;\r
}\r
\r
.restaurant-menu__pick svg {\r
  width: 12px;\r
  height: 12px;\r
  fill: currentColor;\r
}\r
\r
.restaurant-menu__item[data-featured] .restaurant-menu__name {\r
  color: var(--rm-accent);\r
}\r
\r
.restaurant-menu__empty {\r
  max-width: 28em;\r
  margin: 48px auto 0;\r
  color: var(--rm-muted);\r
  font-size: 15px;\r
  line-height: 1.55;\r
  text-align: center;\r
  animation: restaurant-menu-in 0.4s;\r
}\r
\r
.restaurant-menu__foot {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 16px 24px;\r
  margin-top: clamp(36px, 5cqi, 56px);\r
  text-align: center;\r
}\r
\r
.restaurant-menu__note {\r
  margin: 0;\r
  color: var(--rm-muted);\r
  font-size: 14px;\r
}\r
\r
.restaurant-menu__button {\r
  display: inline-flex;\r
  align-items: center;\r
  padding: 13px 22px;\r
  border-radius: 999px;\r
  background: var(--rm-accent);\r
  color: var(--cg-ink, #121210);\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
  transition: transform 0.2s;\r
}\r
\r
.restaurant-menu__button:hover {\r
  transform: translateY(-2px);\r
}\r
\r
.restaurant-menu__button:focus-visible {\r
  outline: 2px solid var(--rm-fg);\r
  outline-offset: 3px;\r
}\r
\r
@container (min-width: 760px) {\r
  .restaurant-menu__list {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
\r
  .restaurant-menu__bar {\r
    flex-direction: row;\r
    justify-content: space-between;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .restaurant-menu__item,\r
  .restaurant-menu__empty {\r
    animation: none;\r
  }\r
\r
  .restaurant-menu__marker {\r
    transition: none;\r
  }\r
}\r
\r
.restaurant-menu[data-theme='light'] {background-image: var(--cg-decoration, repeating-linear-gradient(90deg,transparent 0 26px,#bc80400b 26px 52px)); border-block: 6px double var(--rm-fg);}\r
.restaurant-menu h2, .restaurant-menu h3 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}\r
.restaurant-menu h2 {letter-spacing: -.05em;}\r
`;export{e as default};