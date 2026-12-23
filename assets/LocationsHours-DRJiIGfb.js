var e=`.locations-hours {
  --lh-bg: var(--cg-bg, #0b0b0c);
  --lh-fg: var(--cg-fg, #f4f4f5);
  --lh-muted: var(--cg-muted, #a3a3ab);
  --lh-line: var(--cg-border, #2f2f35);
  --lh-card: var(--cg-card, #232328);
  --lh-land: #1d1d1a;
  --lh-street: rgba(244,  244,  245, 0.07);
  --lh-road: rgba(244,  244,  245, 0.16);
  --lh-park: rgba(140, 170, 120, 0.14);
  --lh-water: rgba(120, 160, 200, 0.2);
  --lh-ink: var(--cg-on-accent, oklch(from var(--lh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  container-type: inline-size;
  background: var(--lh-bg);
  color: var(--lh-fg);
}

.locations-hours[data-theme='light'] {
  --lh-bg: var(--cg-bg, #f0f0ef);
  --lh-fg: var(--cg-fg, #101011);
  --lh-muted: var(--cg-muted, #57575c);
  --lh-line: var(--cg-border, #d2d2d1);
  --lh-card: var(--cg-card, #ffffff);
  --lh-land: #ebe6db;
  --lh-street: rgba(16, 16, 17, 0.06);
  --lh-road: rgba(255, 255, 255, 0.95);
  --lh-park: rgba(120, 160, 100, 0.22);
  --lh-water: rgba(110, 160, 205, 0.32);
}

.locations-hours__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.locations-hours__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 720px;
  margin-bottom: clamp(32px, 5cqi, 56px);
}

.locations-hours__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--lh-muted);
}

.locations-hours__title {
  margin: 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.locations-hours__text {
  max-width: 32em;
  margin: 0;
  color: var(--lh-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.locations-hours__layout {
  display: grid;
  gap: 18px;
}

.locations-hours__map {
  position: relative;
  aspect-ratio: 4 / 3;
  border: 1px solid var(--lh-line);
  border-radius: 16px;
  background: var(--lh-land);
  overflow: hidden;
}

.locations-hours__svg {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

.locations-hours__pan {
  transition: transform 0.9s cubic-bezier(0.65, 0, 0.25, 1);
}

.locations-hours__land {
  fill: var(--lh-land);
}

.locations-hours__park {
  fill: var(--lh-park);
}

.locations-hours__water {
  fill: none;
  stroke: var(--lh-water);
  stroke-width: 22;
  stroke-linecap: round;
}

.locations-hours__street {
  fill: none;
  stroke: var(--lh-street);
  stroke-width: 5;
}

.locations-hours__road {
  fill: none;
  stroke: var(--lh-road);
  stroke-width: 7;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.locations-hours__pin {
  cursor: pointer;
}

.locations-hours__marker {
  fill: var(--lh-card);
  stroke: var(--lh-muted);
  stroke-width: 1.4;
  transition:
    fill 0.3s,
    stroke 0.3s;
}

.locations-hours__dot {
  fill: var(--lh-muted);
}

.locations-hours__pin[data-on] .locations-hours__marker {
  fill: var(--lh-accent);
  stroke: var(--lh-ink);
}

.locations-hours__pin[data-on] .locations-hours__dot {
  fill: var(--lh-ink);
}

.locations-hours__pin:hover .locations-hours__marker {
  stroke: var(--lh-fg);
}

.locations-hours__pulse {
  fill: var(--lh-accent);
  opacity: 0.4;
  transform-box: fill-box;
  transform-origin: center;
  animation: lh-pulse 2s ease-out infinite;
}

@keyframes lh-pulse {
  from {
    opacity: 0.45;
    transform: scale(0.6);
  }
  to {
    opacity: 0;
    transform: scale(2.6);
  }
}

.locations-hours__label {
  fill: var(--lh-fg);
  font-size: 13px;
  font-weight: 600;
  paint-order: stroke;
  stroke: var(--lh-land);
  stroke-width: 4px;
  stroke-linejoin: round;
  animation: lh-in 0.5s 0.5s both;
}

.locations-hours__side {
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
}

.locations-hours__tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
}

.locations-hours__tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  flex: none;
  padding: 10px 16px;
  border: 1px solid var(--lh-line);
  border-radius: 16px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.locations-hours__tab:hover {
  border-color: var(--lh-fg);
}

.locations-hours__tab[aria-selected='true'] {
  border-color: var(--lh-fg);
  background: var(--lh-fg);
  color: var(--lh-bg);
}

.locations-hours__tab-name {
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
}

.locations-hours__tab-area {
  font-size: 13px;
  opacity: 0.65;
  white-space: nowrap;
}

.locations-hours__card {
  display: flex;
  flex-direction: column;
  padding: clamp(22px, 3cqi, 32px);
  border: 1px solid var(--lh-line);
  border-radius: 16px;
  background: var(--lh-card);
  animation: lh-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes lh-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.locations-hours__status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  align-self: flex-start;
  padding: 7px 12px;
  border-radius: 10px;
  background: var(--lh-street);
  color: var(--lh-muted);
  font-size: 13px;
}

.locations-hours__status[data-open] {
  background: color-mix(in srgb, var(--lh-accent) 18%, transparent);
  color: var(--lh-fg);
}

.locations-hours__led {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--lh-muted);
}

.locations-hours__status[data-open] .locations-hours__led {
  background: var(--lh-accent);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--lh-accent) 25%, transparent);
  animation: lh-blink 2s ease-in-out infinite;
}

@keyframes lh-blink {
  50% {
    box-shadow: 0 0 0 7px color-mix(in srgb, var(--lh-accent) 0%, transparent);
  }
}

.locations-hours__name {
  margin: 18px 0 0;
  font-size: clamp(1.5rem, 3cqi, 2rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.locations-hours__address {
  margin: 8px 0 0;
  color: var(--lh-muted);
  font-size: 15px;
  line-height: 1.5;
}

.locations-hours__contact {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  margin-top: 10px;
}

.locations-hours__link {
  color: inherit;
  font-size: 15px;
  text-decoration: underline;
  text-decoration-color: var(--lh-line);
  text-underline-offset: 4px;
  transition: text-decoration-color 0.2s;
}

.locations-hours__link:hover {
  text-decoration-color: var(--lh-accent);
}

.locations-hours__week {
  display: grid;
  margin: 22px 0 0;
  padding: 0;
  border-top: 1px solid var(--lh-line);
  list-style: none;
}

.locations-hours__day {
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid var(--lh-line);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.locations-hours__day[data-closed] {
  color: var(--lh-muted);
}

.locations-hours__day[data-today] {
  font-weight: 600;
}

.locations-hours__day[data-today]::before {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: -14px;
  width: 3px;
  border-radius: 3px;
  background: var(--lh-accent);
}

.locations-hours__day-name {
  min-width: 0;
}

.locations-hours__day-time {
  white-space: nowrap;
}

.locations-hours__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 18px;
  margin-top: 22px;
}

.locations-hours__button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 46px;
  padding: 0 20px;
  border-radius: 10px;
  background: var(--lh-accent);
  color: var(--cg-on-accent, oklch(from var(--lh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.locations-hours__button:hover {
  transform: translateY(-2px);
}

.locations-hours__note {
  color: var(--lh-muted);
  font-size: 13px;
}

@container (min-width: 860px) {
  .locations-hours__layout {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  }

  .locations-hours__map {
    aspect-ratio: auto;
    min-height: 520px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .locations-hours__pan {
    transition: none;
  }

  .locations-hours__label,
  .locations-hours__card,
  .locations-hours__pulse,
  .locations-hours__status[data-open] .locations-hours__led {
    animation: none;
  }
}

/* Key: a solid edge that presses down. */
.locations-hours__button,
.locations-hours__button:hover {
  border-color: transparent;
  background: var(--lh-accent);
  color: var(--cg-on-accent, oklch(from var(--lh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--lh-accent), #000 48%);
}
.locations-hours__button:hover {
  background: color-mix(in oklab, var(--lh-accent), #fff 10%);
}
.locations-hours__button:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--lh-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='locations-hours'] {
  --m-a: var(--lh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='locations-hours'][data-theme='light'] {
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
[data-mech='locations-hours'] [data-m~='key'][aria-selected='true'] span {
  opacity: 1;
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