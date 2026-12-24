var e=`.mm-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 14px;
  width: 100%;
  max-width: 840px;
  margin: auto;
}
.mm-tile {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  aspect-ratio: 4/5;
  background: #182332;
  border: 0;
  padding: 0;
  cursor: pointer;
  color: white;
  text-align: left;
  font: inherit;
}
.mm-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.55s;
}
.mm-caption {
  position: absolute;
  inset: auto 0 0;
  padding: 75px 18px 20px;
  background: linear-gradient(transparent, #080f19ed);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.03em;
}
.mm-label {
  display: block;
  font: 600 13px/2 Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
}
.mm-panel {
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(92vw, 490px);
  max-height: 90dvh;
  overflow: auto;
  overscroll-behavior: contain;
  transform-origin: top left;
  border: 0;
  padding: 0;
  background: var(--cg-card, #fffaf1);
  color: var(--cg-card-fg, var(--cg-fg, #182332));
  text-align: left;
}
.mm-hero {
  display: block;
  width: 100%;
  height: min(45dvh, 360px);
  object-fit: cover;
}
.mm-plus {
  position: absolute;
  right: 14px;
  top: 14px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  color: white;
  background: #10182299;
  border: 1px solid #ffffff66;
  font: 24px/1 sans-serif;
  cursor: pointer;
  padding: 0;
}
.mm-close {
  position: absolute;
  right: 14px;
  top: 14px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  color: white;
  background: #10182299;
  border: 1px solid #ffffff66;
  font: 24px/1 sans-serif;
  cursor: pointer;
  padding: 0;
}
.mm-panel::backdrop {
  background: #0009;
  backdrop-filter: blur(var(--mm-blur));
}
@media (prefers-reduced-motion: no-preference) {
  .mm-tile:hover .mm-photo {
    transform: scale(1.05);
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='morphing-modal-cards'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='morphing-modal-cards'][data-theme='light'] {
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