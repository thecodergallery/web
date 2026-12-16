var e=`.restaurant-menu {
  --rm-bg: var(--cg-bg, #121210);
  --rm-fg: var(--cg-fg, #ece8df);
  --rm-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --rm-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --rm-soft: rgba(236, 232, 223, 0.06);
  container-type: inline-size;
  background: var(--rm-bg);
  color: var(--rm-fg);
}

.restaurant-menu[data-theme='light'] {
  --rm-bg: var(--cg-bg, #fff3da);
  --rm-fg: var(--cg-fg, #4e1f19);
  --rm-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --rm-line: var(--cg-border, rgba(18, 18, 16, 0.14));
  --rm-soft: rgba(18, 18, 16, 0.05);
}

.restaurant-menu__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.restaurant-menu__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  max-width: 720px;
  margin: 0 auto clamp(36px, 5cqi, 56px);
  text-align: center;
}

.restaurant-menu__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--rm-muted);
}

.restaurant-menu__title {
  margin: 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.restaurant-menu__text {
  max-width: 30em;
  margin: 0;
  color: var(--rm-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.restaurant-menu__bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  margin-bottom: 12px;
}

.restaurant-menu__tabs {
  position: relative;
  display: flex;
  max-width: 100%;
  padding: 5px;
  border: 1px solid var(--rm-line);
  border-radius: 999px;
  overflow-x: auto;
  scrollbar-width: none;
}

.restaurant-menu__tab {
  position: relative;
  z-index: 1;
  padding: 10px 18px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--rm-muted);
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.25s;
}

.restaurant-menu__tab:hover {
  color: var(--rm-fg);
}

.restaurant-menu__tab[data-on] {
  color: var(--cg-ink, #121210);
}

.restaurant-menu__tab:focus-visible {
  outline: 2px solid var(--cg-focus,var(--rm-fg));
  outline-offset: 2px;
}

.restaurant-menu__marker {
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: 0;
  border-radius: 999px;
  background: var(--rm-accent);
  transition:
    transform 0.4s cubic-bezier(0.3, 1.3, 0.5, 1),
    width 0.4s cubic-bezier(0.3, 1.3, 0.5, 1);
}

.restaurant-menu__filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.restaurant-menu__filter {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border: 1px solid var(--rm-line);
  border-radius: 999px;
  background: transparent;
  color: var(--rm-muted);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition:
    color 0.2s,
    border-color 0.2s,
    background 0.2s;
}

.restaurant-menu__filter:hover {
  color: var(--rm-fg);
}

.restaurant-menu__filter[data-on] {
  border-color: var(--rm-accent);
  background: var(--rm-soft);
  color: var(--rm-fg);
}

.restaurant-menu__filter:focus-visible {
  outline: 2px solid var(--cg-focus,var(--rm-fg));
  outline-offset: 2px;
}

.restaurant-menu__filter-dot {
  width: 8px;
  height: 8px;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  transition:
    background 0.2s,
    border-color 0.2s;
}

.restaurant-menu__filter[data-on] .restaurant-menu__filter-dot {
  border-color: var(--rm-accent);
  background: var(--rm-accent);
}

.restaurant-menu__panel {
  min-height: 240px;
}

.restaurant-menu__cat-note {
  margin: 18px 0 0;
  color: var(--rm-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-align: center;
  text-transform: uppercase;
}

.restaurant-menu__list {
  display: grid;
  column-gap: 56px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.restaurant-menu__item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 22px 0;
  border-bottom: 1px solid var(--rm-line);
  animation: restaurant-menu-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
  animation-delay: calc(var(--rm-i) * 45ms);
}

@keyframes restaurant-menu-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.restaurant-menu__line {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.restaurant-menu__name {
  margin: 0;
  font-size: clamp(1.1rem, 2cqi, 1.3rem);
  font-weight: 600;
  letter-spacing: -0.015em;
}

.restaurant-menu__dots {
  flex: 1;
  min-width: 24px;
  border-bottom: 2px dotted var(--rm-line);
  transform: translateY(-4px);
}

.restaurant-menu__price {
  font-size: clamp(1.05rem, 1.8cqi, 1.2rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.restaurant-menu__desc {
  margin: 0;
  color: var(--rm-muted);
  font-size: 15px;
  line-height: 1.5;
}

.restaurant-menu__tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
}

.restaurant-menu__tag {
  padding: 2px 7px;
  border: 1px solid var(--rm-line);
  border-radius: 6px;
  color: var(--rm-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-decoration: none;
  cursor: help;
}

.restaurant-menu__pick {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px 3px 7px;
  border-radius: 999px;
  background: var(--rm-accent);
  color: var(--cg-ink, #121210);
  font-size: 11px;
  font-weight: 600;
}

.restaurant-menu__pick svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}

.restaurant-menu__item[data-featured] .restaurant-menu__name {
  color: var(--rm-accent);
}

.restaurant-menu__empty {
  max-width: 28em;
  margin: 48px auto 0;
  color: var(--rm-muted);
  font-size: 15px;
  line-height: 1.55;
  text-align: center;
  animation: restaurant-menu-in 0.4s;
}

.restaurant-menu__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px 24px;
  margin-top: clamp(36px, 5cqi, 56px);
  text-align: center;
}

.restaurant-menu__note {
  margin: 0;
  color: var(--rm-muted);
  font-size: 14px;
}

.restaurant-menu__button {
  display: inline-flex;
  align-items: center;
  padding: 13px 22px;
  border-radius: 999px;
  background: var(--rm-accent);
  color: var(--cg-ink, #121210);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s;
}

.restaurant-menu__button:hover {
  transform: translateY(-2px);
}

.restaurant-menu__button:focus-visible {
  outline: 2px solid var(--rm-fg);
  outline-offset: 3px;
}

@container (min-width: 760px) {
  .restaurant-menu__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .restaurant-menu__bar {
    flex-direction: row;
    justify-content: space-between;
  }
}

@media (prefers-reduced-motion: reduce) {
  .restaurant-menu__item,
  .restaurant-menu__empty {
    animation: none;
  }

  .restaurant-menu__marker {
    transition: none;
  }
}

.restaurant-menu[data-theme='light'] {background-image: var(--cg-decoration, repeating-linear-gradient(90deg,transparent 0 26px,#bc80400b 26px 52px)); border-block: 6px double var(--rm-fg);}
.restaurant-menu h2, .restaurant-menu h3 {font-family: Georgia,serif; font-weight: 400; font-style: italic;}
.restaurant-menu h2 {letter-spacing: -.05em;}
`;export{e as default};