var e=`.glyph-hero {
  --gh-bg: var(--cg-bg, #0b0b0c);
  --gh-fg: var(--cg-fg, #f4f4f5);
  --gh-muted: var(--cg-muted, #a3a3ab);
  --gh-line: var(--cg-border, #2f2f35);
  --gh-field: var(--cg-card, #1b1b1f);
  --gh-glyph: var(--gh-accent);
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: var(--gh-h, 100svh);
  overflow: hidden;
  background: var(--gh-bg);
  color: var(--gh-fg);
}

.glyph-hero[data-theme='light'] {
  --gh-bg: var(--cg-bg, #f0f0ef);
  --gh-fg: var(--cg-fg, #101011);
  --gh-muted: var(--cg-muted, #57575c);
  --gh-line: var(--cg-border, #d2d2d1);
  --gh-field: var(--cg-card, #ffffff);
  --gh-glyph: var(--cg-ink, #101011);
}

.glyph-hero__canvas {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.glyph-hero__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  padding: clamp(64px, 10cqi, 128px) clamp(20px, 6cqi, 48px);
  text-align: center;
}

.glyph-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--gh-line);
  border-radius: 10px;
  background: var(--gh-bg);
  color: var(--gh-muted);
  font-size: 13px;
  line-height: 1.4;
}

.glyph-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gh-accent);
}

.glyph-hero__title {
  margin: 26px 0 0;
  font-size: clamp(2.75rem, 8.4cqi, 6rem);
  font-weight: 600;
  line-height: 0.96;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.glyph-hero__text {
  max-width: 32em;
  margin: 24px 0 0;
  color: var(--gh-muted);
  font-size: clamp(1rem, 1.7cqi, 1.1875rem);
  line-height: 1.55;
  text-wrap: balance;
}

.glyph-hero__form {
  display: flex;
  gap: 6px;
  width: 100%;
  max-width: 460px;
  margin-top: 36px;
  padding: 6px;
  border: 1px solid var(--gh-line);
  border-radius: 10px;
  background: var(--gh-field);
  transition: border-color 0.2s;
}

.glyph-hero__form:focus-within {
  outline: 2px solid var(--cg-focus,var(--gh-fg));
  outline-offset: 2px;
  border-color: var(--cg-focus,var(--gh-fg));
}

.glyph-hero__input {
  flex: 1;
  min-width: 0;
  padding: 0 16px;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
}

.glyph-hero__input::placeholder {
  color: var(--gh-muted);
}

.glyph-hero__btn {
  flex: none;
  height: 46px;
  padding: 0 22px;
  border: 0;
  border-radius: 10px;
  background: var(--gh-accent);
  color: var(--cg-on-accent, oklch(from var(--gh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.glyph-hero__btn:hover {
  background: var(--gh-accent);
  color: var(--cg-on-accent, oklch(from var(--gh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.glyph-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--gh-fg));
  outline-offset: 2px;
}

/* narrow screens: the field and the button stack */
@container (max-width: 479px) {
  .glyph-hero__form {
    flex-direction: column;
    border-radius: 16px;
  }
  .glyph-hero__input {
    flex: none;
    height: 46px;
  }
}

.glyph-hero__note {
  margin: 16px 0 0;
  color: var(--gh-muted);
  font-size: 13px;
}

.glyph-hero__done {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 36px 0 0;
  padding: 14px 22px;
  border-radius: 10px;
  background: var(--gh-field);
  font-size: 15px;
  animation: glyph-hero-in 0.4s ease both;
}

.glyph-hero__tick {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--gh-accent);
  color: var(--cg-on-accent, oklch(from var(--gh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-size: 13px;
}

@keyframes glyph-hero-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .glyph-hero__done {
    animation: none;
  }
}

.glyph-hero[data-theme='light'] {--gh-glyph: #B40065; background-image: var(--cg-decoration, radial-gradient(ellipse at center,#fff9f8,transparent 70%));}
.glyph-hero h1 {font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif; font-weight: 500; letter-spacing: -.065em;}

/* Key: a solid edge that presses down. */
.glyph-hero__btn,
.glyph-hero__btn:hover {
  border-color: transparent;
  background: var(--gh-accent);
  color: var(--cg-on-accent, oklch(from var(--gh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--gh-accent), #000 48%);
}
.glyph-hero__btn:hover {
  background: color-mix(in oklab, var(--gh-accent), #fff 10%);
}
.glyph-hero__btn:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--gh-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='glyph-hero'] {
  --m-a: var(--gh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='glyph-hero'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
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