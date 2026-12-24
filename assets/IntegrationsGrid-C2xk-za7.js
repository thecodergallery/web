var e=`.integrations-grid {
  --ig-bg: var(--cg-bg, #0b0b0c);
  --ig-fg: var(--cg-fg, #f4f4f5);
  --ig-muted: var(--cg-muted, #a3a3ab);
  --ig-line: var(--cg-border, #2f2f35);
  --ig-tile: var(--cg-card, #232328);
  container-type: inline-size;
  background: var(--ig-bg);
  color: var(--ig-fg);
}

.integrations-grid[data-theme='light'] {
  --ig-bg: var(--cg-bg, #f0f0ef);
  --ig-fg: var(--cg-fg, #101011);
  --ig-muted: var(--cg-muted, #57575c);
  --ig-line: var(--cg-border, #d2d2d1);
  --ig-tile: var(--cg-card, #ffffff);
}

.integrations-grid__inner {
  display: grid;
  gap: clamp(36px, 5cqi, 64px);
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.integrations-grid__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
}

.integrations-grid__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--ig-muted);
}

.integrations-grid__title {
  max-width: 12em;
  margin: 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.integrations-grid__text {
  max-width: 26em;
  margin: 0;
  color: var(--ig-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.integrations-grid__link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  color: var(--cg-accent-text,color-mix(in srgb,var(--ig-fg) 68%,var(--ig-accent)));
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.integrations-grid__link span {
  transition: transform 0.25s;
}

.integrations-grid__link:hover span {
  transform: translateX(5px);
}

.integrations-grid__stage {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}

.integrations-grid__board {
  position: relative;
  aspect-ratio: 5 / 3;
}

.integrations-grid__wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.integrations-grid__wire {
  fill: none;
  stroke: var(--ig-line);
  stroke-width: 1;
  transition:
    stroke 0.3s,
    stroke-width 0.3s;
}

.integrations-grid__wires g[data-on] .integrations-grid__wire {
  stroke: var(--ig-accent);
  stroke-width: 1.6;
}

.integrations-grid__pulse {
  fill: none;
  stroke: var(--ig-accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 8 200;
  stroke-dashoffset: 8;
  opacity: 0.55;
  animation: integrations-grid-pulse 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite;
}

.integrations-grid__wires g[data-on] .integrations-grid__pulse {
  opacity: 1;
}

@keyframes integrations-grid-pulse {
  from {
    stroke-dashoffset: 8;
  }
  to {
    stroke-dashoffset: -100;
  }
}

.integrations-grid__hub,
.integrations-grid__tile {
  position: absolute;
  display: grid;
  place-items: center;
  transform: translate(-50%, -50%);
}

.integrations-grid__hub {
  width: 18%;
  aspect-ratio: 1;
  border-radius: 24%;
  background: var(--ig-accent);
  color: var(--cg-on-accent, oklch(from var(--ig-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-size: clamp(22px, 5cqi, 48px);
  font-weight: 700;
  letter-spacing: -0.04em;
}

.integrations-grid__hub::before,
.integrations-grid__hub::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--ig-accent);
  border-radius: inherit;
  animation: integrations-grid-ring 2.4s ease-out infinite;
}

.integrations-grid__hub::after {
  animation-delay: 1.2s;
}

@keyframes integrations-grid-ring {
  from {
    opacity: 0.7;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(1.6);
  }
}

.integrations-grid__tile {
  width: 11%;
  aspect-ratio: 1;
  padding: 0;
  border: 1px solid var(--ig-line);
  border-radius: 26%;
  background: var(--ig-tile);
  color: var(--t);
  font: inherit;
  font-size: clamp(14px, 2.8cqi, 26px);
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color 0.3s,
    color 0.3s,
    border-color 0.3s,
    transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.integrations-grid__tile[data-on] {
  border-color: var(--t);
  background: var(--t);
  color: var(--cg-ink, #101011);
  transform: translate(-50%, -50%) scale(1.14);
}

.integrations-grid__tile:focus-visible {
  outline: 2px solid var(--ig-fg);
  outline-offset: 3px;
}

.integrations-grid__icon {
  width: 56%;
  height: 56%;
  object-fit: contain;
}

.integrations-grid__caption {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-height: 72px;
  padding: 18px 20px;
  border: 1px solid var(--ig-line);
  border-radius: 16px;
  animation: integrations-grid-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes integrations-grid-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.integrations-grid__dot {
  flex: none;
  width: 10px;
  height: 10px;
  margin-top: 7px;
  border-radius: 50%;
}

.integrations-grid__caption-name {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
  margin: 0;
  font-size: 17px;
  font-weight: 600;
}

.integrations-grid__caption-cat {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: var(--ig-muted);
}

.integrations-grid__caption-text {
  margin: 6px 0 0;
  color: var(--ig-muted);
  font-size: 15px;
  line-height: 1.5;
}

@container (min-width: 900px) {
  .integrations-grid__inner {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    align-items: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .integrations-grid__pulse,
  .integrations-grid__hub::before,
  .integrations-grid__hub::after,
  .integrations-grid__caption {
    animation: none;
  }

  .integrations-grid__pulse {
    opacity: 0;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='integrations-grid'] {
  --m-a: var(--ig-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='integrations-grid'][data-theme='light'] {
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
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
}
[data-mech='integrations-grid'] [data-m~='hub'] {
  box-shadow: 0 6px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}

/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
[data-mech='integrations-grid'][data-held] *,
[data-mech='integrations-grid'][data-held] *::before,
[data-mech='integrations-grid'][data-held] *::after {
  animation-play-state: paused !important;
}
`;export{e as default};