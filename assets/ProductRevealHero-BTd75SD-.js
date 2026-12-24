var e=`.reveal-hero {
  --rh-bg: var(--cg-bg, #0b0b0c);
  --rh-fg: var(--cg-fg, #f4f4f5);
  --rh-muted: var(--cg-muted, #a3a3ab);
  --rh-line: var(--cg-border, #2f2f35);
  --rh-surface: #1b1b1f;
  --rh-panel: var(--cg-card, #232328);
  position: relative;
  height: 300svh;
  background: var(--rh-bg);
  color: var(--rh-fg);
}

.reveal-hero[data-theme='light'] {
  --rh-bg: var(--cg-bg, #f0f0ef);
  --rh-fg: var(--cg-fg, #101011);
  --rh-muted: var(--cg-muted, #57575c);
  --rh-line: var(--cg-border, #d2d2d1);
  --rh-surface: #ffffff;
  --rh-panel: var(--cg-card, #ffffff);
}

.reveal-hero__stage {
  --rh-x: 7%;
  --rh-y: 62%;
  --rh-s: 0.86;
  --rh-r: 20px;
  --rh-fade: 1;
  --rh-lift: 0px;
  container-type: inline-size;
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
}

.reveal-hero__copy {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 900px;
  margin: 0 auto;
  padding: clamp(48px, 8cqi, 104px) clamp(20px, 6cqi, 48px) 0;
  text-align: center;
  opacity: var(--rh-fade);
  transform: translateY(var(--rh-lift));
}

.reveal-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--rh-line);
  border-radius: 10px;
  color: var(--rh-muted);
  font-size: 13px;
  line-height: 1.4;
}

.reveal-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--rh-accent);
}

.reveal-hero__title {
  margin: 22px 0 0;
  font-size: clamp(2.25rem, 6.6cqi, 4.75rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.reveal-hero__text {
  max-width: 30em;
  margin: 18px 0 0;
  color: var(--rh-muted);
  font-size: clamp(1rem, 1.6cqi, 1.125rem);
  line-height: 1.55;
  text-wrap: balance;
}

.reveal-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}

.reveal-hero__btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 48px;
  padding: 0 22px;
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

.reveal-hero__btn--primary {
  background: var(--rh-accent);
  color: var(--cg-on-accent, oklch(from var(--rh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.reveal-hero__btn--primary:hover {
  background: var(--rh-accent);
  color: var(--cg-on-accent, oklch(from var(--rh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.reveal-hero__btn--ghost {
  border-color: var(--rh-line);
}

.reveal-hero__btn--ghost:hover {
  border-color: var(--rh-fg);
}

.reveal-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--rh-fg));
  outline-offset: 3px;
}

.reveal-hero__arrow {
  transition: transform 0.25s;
}

.reveal-hero__btn:hover .reveal-hero__arrow {
  transform: translateX(3px);
}

/* the screenshot is laid out at full size, then scaled into its frame, so it opens up sharp */
.reveal-hero__frame {
  container-type: inline-size;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--rh-line);
  border-radius: var(--rh-r);
  background: var(--rh-surface);
  transform: translate(var(--rh-x), var(--rh-y)) scale(var(--rh-s));
  transform-origin: 0 0;
  will-change: transform;
}

.reveal-hero__frame > img,
.reveal-hero__frame > video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

/* the sample dashboard */
.reveal-hero__app {
  display: flex;
  height: 100%;
  font-size: 14px;
}

.reveal-hero__side {
  display: none;
  flex-direction: column;
  gap: 4px;
  width: 220px;
  padding: 24px 16px;
  border-right: 1px solid var(--rh-line);
}

@container (min-width: 720px) {
  .reveal-hero__side {
    display: flex;
  }
}

.reveal-hero__logo {
  width: 28px;
  height: 28px;
  margin: 0 0 22px 10px;
  border-radius: 10px;
  background: var(--rh-accent);
}

.reveal-hero__nav {
  padding: 9px 12px;
  border-radius: 10px;
  color: var(--rh-muted);
}

.reveal-hero__nav[data-on] {
  background: var(--rh-panel);
  color: var(--rh-fg);
}

.reveal-hero__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
  padding: clamp(18px, 3cqi, 32px);
}

.reveal-hero__top {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 18px;
}

.reveal-hero__search {
  flex: 1;
  max-width: 280px;
  margin-left: auto;
  padding: 9px 14px;
  border-radius: 10px;
  background: var(--rh-panel);
  color: var(--rh-muted);
  font-size: 13px;
}

.reveal-hero__avatar {
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #c9c9cc;
}

.reveal-hero__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}

.reveal-hero__stat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px;
  border-radius: 16px;
  background: var(--rh-panel);
}

.reveal-hero__stat span {
  color: var(--rh-muted);
  font-size: 13px;
}

.reveal-hero__stat strong {
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.reveal-hero__stat em {
  color: var(--rh-muted);
  font-size: 13px;
  font-style: normal;
}

.reveal-hero__chart {
  display: flex;
  flex: 1;
  align-items: flex-end;
  gap: 2%;
  min-height: 120px;
  padding: 22px;
  border-radius: 16px;
  background: var(--rh-panel);
}

.reveal-hero__chart i {
  flex: 1;
  border-radius: 6px 6px 2px 2px;
  background: var(--rh-line);
}

.reveal-hero__chart i[data-on] {
  background: var(--rh-accent);
}

.reveal-hero {background-image: var(--cg-decoration, radial-gradient(ellipse 70% 410px at 50% 490px,var(--rh-accent),transparent));}

/* Key: a solid edge that presses down. */
.reveal-hero__btn--primary,
.reveal-hero__btn--primary:hover {
  border-color: transparent;
  background: var(--rh-accent);
  color: var(--cg-on-accent, oklch(from var(--rh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--rh-accent), #000 48%);
}
.reveal-hero__btn--primary:hover {
  background: color-mix(in oklab, var(--rh-accent), #fff 10%);
}
.reveal-hero__btn--primary:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--rh-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='product-reveal-hero'] {
  --m-a: var(--rh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='product-reveal-hero'][data-theme='light'] {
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
@media (max-aspect-ratio: 1/1) {
  .reveal-hero__frame > img,
  .reveal-hero__frame > video {
    object-fit: contain;
    object-position: 50% 30%;
  }
}
`;export{e as default};