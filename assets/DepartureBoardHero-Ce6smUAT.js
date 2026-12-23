var e=`.departure-hero {
  --dh-bg: var(--cg-bg, #0b0b0c);
  --dh-fg: var(--cg-fg, #f4f4f5);
  --dh-muted: var(--cg-muted, #a3a3ab);
  --dh-line: var(--cg-border, #2f2f35);
  --dh-tile: var(--cg-card, #232328);
  --dh-tile-text: var(--cg-paper, #f4f4f5);
  container-type: inline-size;
  position: relative;
  display: flex;
  align-items: center;
  min-height: var(--dh-h, 100svh);
  overflow: hidden;
  background: var(--dh-bg);
  color: var(--dh-fg);
}

.departure-hero[data-theme='light'] {
  --dh-bg: var(--cg-bg, #f0f0ef);
  --dh-fg: var(--cg-fg, #101011);
  --dh-muted: var(--cg-muted, #57575c);
  --dh-line: var(--cg-border, #d2d2d1);
  --dh-tile: var(--cg-card, #232328);
  --dh-tile-text: #f0f0ef;
}

.departure-hero__inner {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(56px, 8cqi, 112px) clamp(20px, 6cqi, 72px);
}

.departure-hero__meta {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--dh-muted);
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
}

.departure-hero__rule {
  flex: 1;
  height: 1px;
  background: var(--dh-line);
}

.departure-hero__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.departure-hero__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dh-accent);
  animation: departure-hero-pulse 2.4s ease-in-out infinite;
}

.departure-hero__time {
  min-width: 5ch;
  color: var(--dh-fg);
  text-align: right;
}

.departure-hero__title {
  margin: clamp(36px, 6cqi, 72px) 0 0;
  font-weight: 600;
}

.departure-hero__lead {
  display: block;
  color: var(--dh-muted);
  font-size: clamp(1.375rem, 3.6cqi, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.1;
}

/* the board fills the width: tile width 0.82em + gap 0.08em per letter */
.departure-hero__board {
  display: inline-flex;
  gap: 0.08em;
  margin-top: 0.22em;
  font-family: Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: min(10.5rem, calc((100cqi - clamp(40px, 12cqi, 144px)) / (var(--dh-size) * 0.9)));
  line-height: 1;
}

.departure-hero__tile {
  position: relative;
  display: inline-block;
  width: 0.82em;
  height: 1.22em;
  perspective: 3em;
}

.departure-hero__tile::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  z-index: 3;
  height: 2px;
  margin-top: -1px;
  background: var(--dh-bg);
}

.departure-hero__half {
  position: absolute;
  left: 0;
  right: 0;
  height: 50%;
  overflow: hidden;
  background: var(--dh-tile);
  color: var(--dh-tile-text);
  backface-visibility: hidden;
}

.departure-hero__half--top {
  top: 0;
  border-radius: 0.07em 0.07em 0 0;
  transform-origin: 50% 100%;
}

.departure-hero__half--bottom {
  bottom: 0;
  border-radius: 0 0 0.07em 0.07em;
  transform-origin: 50% 0;
}

.departure-hero__glyph {
  position: absolute;
  left: 0;
  right: 0;
  height: 1.22em;
  line-height: 1.22em;
  text-align: center;
  white-space: pre;
}

.departure-hero__half--bottom .departure-hero__glyph {
  top: -0.61em;
}

.departure-hero__leaf {
  z-index: 2;
}

.departure-hero__leaf--top {
  animation: departure-hero-fall calc(var(--dh-step) / 2) ease-in both;
}

.departure-hero__leaf--bottom {
  transform: rotateX(90deg);
  animation: departure-hero-land calc(var(--dh-step) / 2) ease-out calc(var(--dh-step) / 2) both;
}

.departure-hero__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.departure-hero__foot {
  display: grid;
  gap: 28px;
  margin-top: clamp(36px, 6cqi, 64px);
  padding-top: 28px;
  border-top: 1px solid var(--dh-line);
}

@container (min-width: 760px) {
  .departure-hero__foot {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
  }
}

.departure-hero__text {
  max-width: 32em;
  margin: 0;
  color: var(--dh-muted);
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);
  line-height: 1.55;
}

.departure-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.departure-hero__btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 50px;
  padding: 0 24px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: inherit;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.departure-hero__btn--primary {
  background: var(--dh-accent);
  color: var(--cg-on-accent, oklch(from var(--dh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.departure-hero__btn--primary:hover {
  background: var(--dh-fg);
  color: var(--dh-bg);
}

.departure-hero__btn--ghost {
  border-color: var(--dh-line);
}

.departure-hero__btn--ghost:hover {
  border-color: var(--dh-fg);
}

.departure-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--dh-fg));
  outline-offset: 3px;
}

.departure-hero__arrow {
  transition: transform 0.25s;
}

.departure-hero__btn:hover .departure-hero__arrow {
  transform: translateX(3px);
}

@keyframes departure-hero-fall {
  from {
    transform: rotateX(0deg);
  }
  to {
    transform: rotateX(-90deg);
  }
}

@keyframes departure-hero-land {
  from {
    transform: rotateX(90deg);
  }
  to {
    transform: rotateX(0deg);
  }
}

@keyframes departure-hero-pulse {
  50% {
    opacity: 0.35;
  }
}

@media (prefers-reduced-motion: reduce) {
  .departure-hero__leaf {
    display: none;
  }
  .departure-hero__dot {
    animation: none;
  }
}

.departure-hero[data-theme='light'] {--dh-tile-text: var(--dh-accent); border-block: 12px solid; border-image: var(--cg-decoration, repeating-linear-gradient(125deg,#161718 0 14px,transparent 14px 28px)) 12;}
.departure-hero a {border-radius: 10px;}

/* Key: a solid edge that presses down. */
.departure-hero__btn--primary,
.departure-hero__btn--primary:hover {
  border-color: transparent;
  background: var(--dh-accent);
  color: var(--cg-on-accent, oklch(from var(--dh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--dh-accent), #000 48%);
}
.departure-hero__btn--primary:hover {
  background: color-mix(in oklab, var(--dh-accent), #fff 10%);
}
.departure-hero__btn--primary:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--dh-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='departure-board-hero'] {
  --m-a: var(--dh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='departure-board-hero'][data-theme='light'] {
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
/* Rail: evenly spaced notches. */
[data-mech] [data-m~='rail'] {
  background: repeating-linear-gradient(90deg, var(--m-rim) 0 2px, transparent 2px 10px);
}
[data-mech] [data-m~='rail-y'] {
  background: repeating-linear-gradient(var(--m-rim) 0 2px, transparent 2px 10px);
}
[data-mech='departure-board-hero'] [data-m~='rail'] {
  height: 8px;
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
[data-mech='departure-board-hero'][data-held] [data-m~='lamp'] {
  animation-play-state: paused;
}
`;export{e as default};