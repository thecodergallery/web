var e=`/* dark theme: an accent card with ink lines; light theme: an ink card with accent lines */
.contour-cta {
  --cc-bg: var(--cg-bg, #0b0b0c);
  --cc-card: var(--cg-card, var(--cc-accent));
  --cc-ink: var(--cg-on-accent, oklch(from var(--cc-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --cc-lines: var(--cg-ink, #101011);
  container-type: inline-size;
  /* % resolves against the parent width; cqi here would read an outer container */
  padding: clamp(16px, 4%, 48px);
  background: var(--cc-bg);
}

.contour-cta[data-theme='light'] {
  --cc-bg: var(--cg-bg, #f0f0ef);
  --cc-card: var(--cg-card, var(--cc-accent));
  --cc-ink: var(--cg-on-accent, oklch(from var(--cc-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --cc-lines: var(--cg-ink, #101011);
}

.contour-cta__card {
  position: relative;
  isolation: isolate;
  display: grid;
  gap: 36px;
  align-content: center;
  max-width: var(--cg-section-max, 1240px);
  min-height: clamp(360px, 42cqi, 500px);
  margin: 0 auto;
  padding: clamp(32px, 7cqi, 88px);
  overflow: hidden;
  border-radius: clamp(16px, 3cqi, 16px);
  background: var(--cc-card);
  color: var(--cc-ink);
}

@container (min-width: 760px) {
  .contour-cta__card {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
  }
}

.contour-cta__canvas {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.contour-cta__eyebrow {
  display: inline-block;
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  opacity: 0.7;
}

.contour-cta__title {
  max-width: 12ch;
  margin: 18px 0 0;
  font-size: clamp(2.5rem, 7.4cqi, 5.5rem);
  font-weight: 600;
  line-height: 0.95;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.contour-cta__text {
  max-width: 30em;
  margin: 22px 0 0;
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);
  line-height: 1.55;
  opacity: 0.78;
}

.contour-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.contour-cta__btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 54px;
  padding: 0 26px;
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

.contour-cta__btn--primary {
  background: var(--cc-ink);
  color: var(--cc-card);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--cc-accent), #000 48%);
}
.contour-cta__btn--primary:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--cc-accent), #000 48%);
  translate: 0 3px;
}

.contour-cta__btn--primary:hover {
  border-color: var(--cc-ink);
  background: var(--cc-card);
  color: var(--cc-ink);
}

.contour-cta__btn--ghost {
  border-color: currentColor;
  background: var(--cc-card);
}

.contour-cta__btn--ghost:hover {
  background: var(--cc-ink);
  color: var(--cc-card);
}

.contour-cta__btn:focus-visible {
  outline: 2px solid var(--cc-ink);
  outline-offset: 3px;
}

.contour-cta__arrow {
  transition: transform 0.25s;
}

.contour-cta__btn:hover .contour-cta__arrow {
  transform: translateX(3px);
}

/* when the page sets --cg-card, text and lines follow the shared tokens so they stay readable */
.contour-cta__card[data-cc-shared] {
  --cc-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --cc-lines: var(--cc-accent);
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='contour-cta'] {
  --m-a: var(--cc-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='contour-cta'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
`;export{e as default};