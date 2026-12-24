var e=`.how-it-works {
  --hw-bg: var(--cg-bg, #0b0b0c);
  --hw-fg: var(--cg-fg, #f4f4f5);
  --hw-muted: var(--cg-muted, #a3a3ab);
  --hw-line: var(--cg-border, #2f2f35);
  --hw-card: var(--cg-card, #232328);
  container-type: inline-size;
  background: var(--hw-bg);
  color: var(--hw-fg);
}

.how-it-works[data-theme='light'] {
  --hw-bg: var(--cg-bg, #f0f0ef);
  --hw-fg: var(--cg-fg, #101011);
  --hw-muted: var(--cg-muted, #57575c);
  --hw-line: var(--cg-border, #d2d2d1);
  --hw-card: var(--cg-card, #ffffff);
}

.how-it-works__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.how-it-works__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 720px;
  margin-bottom: clamp(40px, 6cqi, 72px);
}

.how-it-works__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--hw-muted);
}

.how-it-works__title {
  margin: 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.how-it-works__text {
  max-width: 32em;
  margin: 0;
  color: var(--hw-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.how-it-works__list {
  --hw-p: 0;
  position: relative;
  display: grid;
  gap: 28px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.how-it-works__track {
  position: absolute;
  top: 24px;
  bottom: 24px;
  left: 23px;
  width: 2px;
  border-radius: 2px;
  background: var(--hw-line);
  overflow: hidden;
}

.how-it-works__fill {
  position: absolute;
  inset: 0;
  background: var(--hw-accent);
  transform: scaleY(var(--hw-p));
  transform-origin: top;
}

.how-it-works__step {
  position: relative;
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.how-it-works__node {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--hw-line);
  border-radius: 50%;
  background: var(--hw-bg);
  color: var(--hw-muted);
  transition:
    background 0.4s,
    border-color 0.4s,
    color 0.4s,
    transform 0.4s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.how-it-works__num {
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  font-weight: 600;
  transition:
    opacity 0.3s,
    transform 0.3s;
}

.how-it-works__check {
  position: absolute;
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  transition: stroke-dashoffset 0.45s 0.15s;
}

.how-it-works__step[data-on] .how-it-works__node {
  border-color: var(--hw-accent);
  background: var(--hw-accent);
  color: var(--cg-on-accent, oklch(from var(--hw-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  transform: scale(1.06);
}

.how-it-works__step[data-on] .how-it-works__num {
  opacity: 0;
  transform: scale(0.6);
}

.how-it-works__step[data-on] .how-it-works__check {
  stroke-dashoffset: 0;
}

.how-it-works__card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px;
  border: 1px solid var(--hw-line);
  border-radius: 16px;
  background: var(--hw-card);
  opacity: 0.85;
  transform: translateY(10px);
  transition:
    opacity 0.5s,
    transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 0.5s;
}

.how-it-works__step[data-on] .how-it-works__card {
  opacity: 1;
  transform: none;
}

.how-it-works__step:hover .how-it-works__card {
  border-color: var(--hw-accent);
}

.how-it-works__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 28px;
}

.how-it-works__icon {
  width: 26px;
  height: 26px;
  fill: none;
  stroke: var(--hw-accent);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.how-it-works__detail {
  padding: 5px 10px;
  border: 1px solid var(--hw-line);
  border-radius: 10px;
  color: var(--hw-muted);
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  white-space: nowrap;
}

.how-it-works__step-title {
  margin: 4px 0 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.how-it-works__step-text {
  margin: 0;
  color: var(--hw-muted);
  font-size: 15px;
  line-height: 1.55;
}

.how-it-works__foot {
  display: flex;
  justify-content: center;
  margin-top: clamp(36px, 5cqi, 56px);
}

.how-it-works__button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 24px;
  border-radius: 10px;
  background: var(--hw-accent);
  color: var(--cg-on-accent, oklch(from var(--hw-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s;
}

.how-it-works__button:hover {
  transform: translateY(-2px);
}

.how-it-works__button:focus-visible {
  outline: 2px solid var(--hw-fg);
  outline-offset: 3px;
}

@container (min-width: 760px) {
  .how-it-works__list {
    grid-template-columns: repeat(var(--hw-n), minmax(0, 1fr));
    gap: 20px;
  }

  .how-it-works__track {
    top: 23px;
    bottom: auto;
    left: 24px;
    right: calc(100% / var(--hw-n) - 24px);
    width: auto;
    height: 2px;
  }

  .how-it-works__fill {
    transform: scaleX(var(--hw-p));
    transform-origin: left;
  }

  .how-it-works__step {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .how-it-works__card {
    height: 100%;
    transition-delay: calc(var(--hw-i) * 60ms);
  }
}

@media (prefers-reduced-motion: reduce) {
  .how-it-works__node,
  .how-it-works__card,
  .how-it-works__num,
  .how-it-works__check {
    transition: none;
  }
}

/* Key: a solid edge that presses down. */
.how-it-works__button,
.how-it-works__button:hover {
  border-color: transparent;
  background: var(--hw-accent);
  color: var(--cg-on-accent, oklch(from var(--hw-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--hw-accent), #000 48%);
}
.how-it-works__button:hover {
  background: color-mix(in oklab, var(--hw-accent), #fff 10%);
}
.how-it-works__button:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--hw-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='how-it-works-steps'] {
  --m-a: var(--hw-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='how-it-works-steps'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
[data-mech='how-it-works-steps'] [data-on] [data-m~='key'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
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