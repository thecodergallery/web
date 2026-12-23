var e=`.team-grid {
  --tg-bg: var(--cg-bg, #0b0b0c);
  --tg-fg: var(--cg-fg, #f4f4f5);
  --tg-muted: var(--cg-muted, #a3a3ab);
  --tg-line: var(--cg-border, #2f2f35);
  container-type: inline-size;
  background: var(--tg-bg);
  color: var(--tg-fg);
}

.team-grid[data-theme='light'] {
  --tg-bg: var(--cg-bg, #f0f0ef);
  --tg-fg: var(--cg-fg, #101011);
  --tg-muted: var(--cg-muted, #57575c);
  --tg-line: var(--cg-border, #d2d2d1);
}

.team-grid__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.team-grid__head {
  display: grid;
  gap: 28px;
  margin-bottom: clamp(36px, 5cqi, 64px);
}

.team-grid__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--tg-muted);
}

.team-grid__title {
  max-width: 12em;
  margin: 18px 0 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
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
  border-radius: 10px;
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
  border-radius: 16px;
}

.team-grid__tile {
  position: relative;
  display: flex;
  align-items: flex-end;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 16px;
  color: var(--cg-ink, #101011);
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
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
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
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
  background: var(--cg-ink, #101011);
  color: var(--cg-paper, #f4f4f5);
  font-size: 15px;
  opacity: 0;
  transform: translateY(6px) scale(0.8);
  transition:
    opacity 0.3s,
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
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
  border-radius: 16px;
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
  transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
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
  background: var(--cg-ink, #101011);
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

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='team-grid'] {
  --m-a: var(--tg-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='team-grid'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Seam: the split across a flap tile. */
[data-mech] [data-m~='seam'] {
  position: relative;
}
[data-mech] [data-m~='seam']::after {
  content: '';
  position: absolute;
  z-index: 1;
  inset: calc(50% - 1px) 0 auto;
  height: 2px;
  background: var(--m-ground);
  opacity: 0.55;
  pointer-events: none;
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};