var e=`.team-grid {
  --tg-bg: var(--cg-bg, #121210);
  --tg-fg: var(--cg-fg, #ece8df);
  --tg-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --tg-line: var(--cg-border, rgba(236, 232, 223, 0.16));
  container-type: inline-size;
  background: var(--tg-bg);
  color: var(--tg-fg);
}

.team-grid[data-theme='light'] {
  --tg-bg: var(--cg-bg, #fff5eb);
  --tg-fg: var(--cg-fg, #3a251e);
  --tg-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --tg-line: var(--cg-border, rgba(18, 18, 16, 0.14));
}

.team-grid__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.team-grid__head {
  display: grid;
  gap: 28px;
  margin-bottom: clamp(36px, 5cqi, 64px);
}

.team-grid__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--tg-muted);
}

.team-grid__title {
  max-width: 12em;
  margin: 18px 0 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.team-grid__text {
  max-width: 28em;
  margin: 18px 0 0;
  color: var(--tg-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.team-grid__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.team-grid__filter {
  height: 38px;
  padding: 0 16px;
  border: 1px solid var(--tg-line);
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.team-grid__filter:hover {
  border-color: var(--tg-fg);
}

.team-grid__filter[aria-pressed='true'] {
  border-color: var(--tg-fg);
  background: var(--tg-fg);
  color: var(--tg-bg);
}

.team-grid__filter:focus-visible {
  outline: 2px solid var(--cg-focus,var(--tg-fg));
  outline-offset: 3px;
}

.team-grid__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(24px, 3cqi, 36px) clamp(14px, 2cqi, 24px);
  margin: 0;
  padding: 0;
  list-style: none;
}

.team-grid__card {
  min-width: 0;
}

.team-grid__link,
.team-grid__hiring {
  display: flex;
  flex-direction: column;
  height: 100%;
  color: inherit;
  text-decoration: none;
}

.team-grid__link:focus-visible,
.team-grid__hiring:focus-visible {
  outline: 2px solid var(--cg-focus,var(--tg-fg));
  outline-offset: 4px;
  border-radius: 18px;
}

.team-grid__tile {
  position: relative;
  display: flex;
  align-items: flex-end;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 18px;
  color: var(--cg-ink, #121210);
  transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.team-grid__card:hover .team-grid__tile {
  transform: translateY(-6px);
}

.team-grid__initials {
  padding: 0 0 6% 9%;
  font-size: clamp(3rem, 9cqi, 6rem);
  font-weight: 700;
  line-height: 0.8;
  letter-spacing: -0.06em;
  transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.team-grid__card:hover .team-grid__initials {
  transform: translateY(-6px) scale(1.06);
  transform-origin: left bottom;
}

.team-grid__photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1);
  transition: filter 0.45s;
}

.team-grid__card:hover .team-grid__photo {
  filter: none;
}

.team-grid__badge {
  position: absolute;
  right: 12px;
  top: 12px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--cg-ink, #121210);
  color: var(--cg-paper, #ece8df);
  font-size: 15px;
  opacity: 0;
  transform: translateY(6px) scale(0.8);
  transition:
    opacity 0.3s,
    transform 0.35s cubic-bezier(0.3, 0.7, 0.2, 1);
}

a.team-grid__link:hover .team-grid__badge {
  opacity: 1;
  transform: none;
}

.team-grid__name {
  margin-top: 16px;
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.team-grid__role {
  margin-top: 4px;
  color: var(--tg-muted);
  font-size: 15px;
  line-height: 1.4;
}

.team-grid__hiring {
  box-sizing: border-box;
  /* width set so the 4:5 ratio can't widen the card past its column */
  width: 100%;
  justify-content: flex-end;
  aspect-ratio: 4 / 5;
  padding: 9%;
  border: 1.5px dashed var(--tg-line);
  border-radius: 18px;
  transition:
    border-color 0.3s,
    background-color 0.3s;
}

.team-grid__hiring:hover {
  border-color: var(--tg-accent);
}

.team-grid__plus {
  position: relative;
  width: 44px;
  height: 44px;
  margin-bottom: auto;
  border-radius: 50%;
  background: var(--tg-accent);
  transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.team-grid__plus::before,
.team-grid__plus::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 16px;
  height: 2px;
  margin: -1px 0 0 -8px;
  background: var(--cg-ink, #121210);
}

.team-grid__plus::after {
  transform: rotate(90deg);
}

.team-grid__hiring:hover .team-grid__plus {
  transform: rotate(90deg);
}

.team-grid__hiring .team-grid__name {
  margin-top: 0;
}

@container (min-width: 640px) {
  .team-grid__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@container (min-width: 760px) {
  .team-grid__head {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
  }
}

@container (min-width: 960px) {
  .team-grid__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .team-grid__tile,
  .team-grid__initials,
  .team-grid__badge,
  .team-grid__plus {
    transition: none;
  }
}
`;export{e as default};