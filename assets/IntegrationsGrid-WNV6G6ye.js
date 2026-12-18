var e=`.integrations-grid {
  --ig-bg: var(--cg-bg, #081829);
  --ig-fg: var(--cg-fg, #f1f9ff);
  --ig-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --ig-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --ig-tile: var(--cg-card, #1b1b18);
  container-type: inline-size;
  background: var(--ig-bg);
  color: var(--ig-fg);
}

.integrations-grid[data-theme='light'] {
  --ig-bg: var(--cg-bg, #f4f1ea);
  --ig-fg: var(--cg-fg, #121210);
  --ig-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --ig-line: var(--cg-border, rgba(18, 18, 16, 0.14));
  --ig-tile: var(--cg-card, #ffffff);
}

.integrations-grid__inner {
  display: grid;
  gap: clamp(36px, 5cqi, 64px);
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.integrations-grid__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
}

.integrations-grid__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ig-muted);
}

.integrations-grid__title {
  max-width: 12em;
  margin: 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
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
  color: var(--cg-ink, #121210);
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
  color: var(--cg-ink, #121210);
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
  border-radius: 18px;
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
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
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
`;export{e as default};