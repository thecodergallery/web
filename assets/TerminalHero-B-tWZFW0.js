var e=`.terminal-hero {
  --th-bg: var(--cg-bg, #0b0b0c);
  --th-fg: var(--cg-fg, #f4f4f5);
  --th-muted: var(--cg-muted, #a3a3ab);
  --th-line: var(--cg-border, #2f2f35);
  --th-term: #1b1b1f;
  container-type: inline-size;
  position: relative;
  display: flex;
  align-items: center;
  min-height: var(--th-h, 100svh);
  overflow: hidden;
  background: var(--th-bg);
  color: var(--th-fg);
}

.terminal-hero[data-theme='light'] {
  --th-bg: var(--cg-bg, #f0f0ef);
  --th-fg: var(--cg-fg, #101011);
  --th-muted: var(--cg-muted, #57575c);
  --th-line: var(--cg-border, #d2d2d1);
  --th-term: #161614;
}

.terminal-hero__inner {
  display: grid;
  gap: clamp(44px, 7cqi, 80px);
  align-items: center;
  width: 100%;
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: clamp(56px, 9cqi, 120px) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

@container (min-width: 760px) {
  .terminal-hero__inner {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  }
}

.terminal-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--th-line);
  border-radius: 10px;
  color: var(--th-muted);
  font-size: 13px;
  line-height: 1.4;
}

.terminal-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--th-accent);
}

.terminal-hero__title {
  margin: 26px 0 0;
  font-size: clamp(2.5rem, 7.2cqi, 4.9rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.terminal-hero__text {
  max-width: 34em;
  margin: 22px 0 0;
  color: var(--th-muted);
  font-size: clamp(1rem, 1.7cqi, 1.1875rem);
  line-height: 1.55;
}

.terminal-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;
}

.terminal-hero__btn {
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

.terminal-hero__btn--primary {
  background: var(--th-accent);
  color: var(--cg-on-accent, oklch(from var(--th-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.terminal-hero__btn--primary:hover {
  background: var(--th-accent);
  color: var(--cg-on-accent, oklch(from var(--th-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.terminal-hero__btn--ghost {
  border-color: var(--th-line);
}

.terminal-hero__btn--ghost:hover {
  border-color: var(--th-fg);
}

.terminal-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--th-fg));
  outline-offset: 3px;
}

.terminal-hero__arrow {
  transition: transform 0.25s;
}

.terminal-hero__btn:hover .terminal-hero__arrow {
  transform: translateX(3px);
}

.terminal-hero__note {
  margin: 22px 0 0;
  color: var(--th-muted);
  font-size: 13px;
}

/* the terminal sits on a flat accent plate, offset like a printed shadow */
.terminal-hero__stage {
  position: relative;
  padding: 0 16px 16px 0;
}

.terminal-hero__stage::before {
  content: '';
  position: absolute;
  inset: 16px 0 0 16px;
  border-radius: 16px;
  background: var(--th-accent);
}

.terminal-hero__term {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(244,  244,  245, 0.1);
  border-radius: 16px;
  background: var(--th-term);
  color: var(--cg-paper, #f4f4f5);
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: clamp(12.5px, 1.5cqi, 14.5px);
  text-align: left;
}

.terminal-hero__bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 46px;
  padding: 0 18px;
  border-bottom: 1px solid rgba(244,  244,  245, 0.08);
}

.terminal-hero__lights {
  display: flex;
  gap: 8px;
}

.terminal-hero__lights i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(244,  244,  245, 0.18);
}

.terminal-hero__name {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(244,  244,  245, 0.45);
  font-size: 13px;
}

.terminal-hero__body {
  padding: 22px 24px 28px;
  line-height: 1.95;
}

.terminal-hero__line {
  display: flex;
  gap: 0.75em;
  min-height: 1.95em;
  overflow-wrap: anywhere;
  animation: terminal-hero-in 0.35s ease both;
}

.terminal-hero__line[data-hidden] {
  visibility: hidden;
  animation: none;
}

.terminal-hero__line--out {
  opacity: 0.72;
}

.terminal-hero__line--dim {
  opacity: 0.62;
}

.terminal-hero__prompt,
.terminal-hero__line--ok {
  color: var(--th-accent);
}

.terminal-hero__caret {
  display: inline-block;
  width: 0.55em;
  height: 1.15em;
  margin: auto 0 auto -0.6em;
  background: var(--th-accent);
  animation: terminal-hero-blink 1s steps(1) infinite;
}

.terminal-hero__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes terminal-hero-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}

@keyframes terminal-hero-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .terminal-hero__line,
  .terminal-hero__caret {
    animation: none;
  }
}

.terminal-hero {background-image: var(--cg-decoration, linear-gradient(var(--th-line) 1px, transparent 1px)),var(--cg-decoration, linear-gradient(90deg,var(--th-line) 1px,transparent 1px)); background-size: 56px 56px;}
.terminal-hero > div {background: var(--cg-decoration, radial-gradient(ellipse at 32% 50%,var(--th-bg) 13%,transparent 77%));}
.terminal-hero h1 {font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace); letter-spacing: -.075em; font-weight: 700;}
.terminal-hero a {border-radius: 10px;}

/* Key: a solid edge that presses down. */
.terminal-hero__btn--primary,
.terminal-hero__btn--primary:hover {
  border-color: transparent;
  background: var(--th-accent);
  color: var(--cg-on-accent, oklch(from var(--th-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--th-accent), #000 48%);
}
.terminal-hero__btn--primary:hover {
  background: color-mix(in oklab, var(--th-accent), #fff 10%);
}
.terminal-hero__btn--primary:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--th-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='terminal-hero'] {
  --m-a: var(--th-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='terminal-hero'][data-theme='light'] {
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
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
}
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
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
[data-mech='terminal-hero'][data-held] * {
  animation-play-state: paused !important;
}
`;export{e as default};