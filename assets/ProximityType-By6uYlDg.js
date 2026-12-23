var e=`.cg-pxt {
  --pxt-accent: var(--cg-accent, var(--pxt-accent-prop, #ff5a1f));
  --pxt-focus: var(--cg-focus, var(--pxt-accent));
  --pxt-font: var(--pxt-font-prop, var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  position: relative;
  box-sizing: border-box;
  display: grid;
  gap: 14px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  padding: clamp(18px, 4vw, 44px);
  border-radius: 16px;
  overflow: hidden;
  isolation: isolate;
  background: var(--pxt-bg);
  color: var(--pxt-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
  touch-action: pan-y pinch-zoom;
}
.cg-pxt[data-theme='dark'] {
  --pxt-bg: var(--cg-bg, #0b0b0c);
  --pxt-fg: var(--cg-fg, #f4f4f5);
  --pxt-muted: var(--cg-muted, #a3a3ab);
  --pxt-line: #5b6884;
  --pxt-hot: var(--pxt-accent);
  --pxt-halo: color-mix(in oklab, var(--pxt-accent) 55%, transparent);
  --pxt-glow: color-mix(in oklab, var(--pxt-accent) 20%, transparent);
}
.cg-pxt[data-theme='light'] {
  --pxt-bg: var(--cg-bg, #f0f0ef);
  --pxt-fg: var(--cg-fg, #101011);
  --pxt-muted: var(--cg-muted, #57575c);
  --pxt-line: #7b8597;
  --pxt-hot: color-mix(in oklab, var(--pxt-accent) 52%, #000);
  --pxt-halo: transparent;
  --pxt-glow: color-mix(in oklab, var(--pxt-accent) 22%, transparent);
}

/* Decoration: a soft glow that follows the pointer, and a faint corner wash. */
.cg-pxt::before,
.cg-pxt::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.cg-pxt::before {
  background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), var(--pxt-glow), transparent 70%);
  opacity: var(--glow, 0);
}
.cg-pxt::after {
  background: radial-gradient(60% 90% at 0% 100%, color-mix(in oklab, var(--pxt-accent) 8%, transparent), transparent 70%);
}
.cg-pxt[data-decoration='none']::before,
.cg-pxt[data-decoration='none']::after {
  display: none;
}

.cg-pxt__title {
  margin: 0;
  min-width: 0;
  font-family: var(--pxt-font);
  font-size: var(--pxt-size-prop, clamp(2.25rem, 10.5cqi, 6.5rem));
  font-weight: var(--pxt-wmin);
  font-optical-sizing: auto;
  line-height: 1.06;
  letter-spacing: 0;
  color: var(--pxt-fg);
}
.cg-pxt__word {
  display: inline-flex;
  flex-wrap: wrap;
  max-width: 100%;
}
.cg-pxt__ch {
  position: relative;
  display: block;
}
/* Invisible copy at the boldest, widest state: it sizes the box, so letters never push each other. */
.cg-pxt__ghost {
  display: block;
  visibility: hidden;
  font-weight: var(--pxt-wmax);
  font-variation-settings: 'wght' var(--pxt-wmax), 'wdth' var(--pxt-smax);
  white-space: pre;
  user-select: none;
  -webkit-user-select: none;
}
.cg-pxt__glyph {
  position: absolute;
  inset: 0;
  display: block;
  text-align: center;
  white-space: pre;
  color: color-mix(in oklab, var(--pxt-hot) var(--pp, 0%), var(--pxt-fg));
  font-variation-settings: 'wght' var(--w, var(--pxt-wmin)), 'wdth' var(--s, 100);
  text-shadow: 0 0 0.32em color-mix(in oklab, var(--pxt-halo) var(--pp, 0%), transparent);
  transform-origin: 50% 78%;
}
.cg-pxt[data-decoration='none'] .cg-pxt__glyph {
  text-shadow: none;
}
/* Fonts without a wght axis: swell with scale, a hairline stroke and colour instead. */
.cg-pxt[data-mode='fallback'] .cg-pxt__glyph {
  transform: translateY(calc(var(--p, 0) * -0.045em)) scale(calc(1 + var(--p, 0) * 0.08));
  -webkit-text-stroke: calc(var(--p, 0) * 0.03em) currentColor;
}

.cg-pxt__pause {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--pxt-line);
  border-radius: 10px;
  background: transparent;
  color: var(--pxt-muted);
  font: 500 14px/1 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.cg-pxt__pause:hover {
  color: var(--pxt-fg);
  border-color: var(--pxt-hot);
}
.cg-pxt__pause:focus-visible {
  outline: 2px solid var(--pxt-focus);
  outline-offset: 2px;
}

.cg-pxt__probe {
  position: absolute;
  top: 0;
  left: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
  font-family: var(--pxt-font);
  font-size: 48px;
  font-weight: 400;
  line-height: 1;
}
.cg-pxt__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .cg-pxt[data-mode='fallback'] .cg-pxt__glyph {
    transform: none;
  }
  .cg-pxt__pause {
    visibility: hidden;
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-pxt::before,
  .cg-pxt::after {
    display: none;
  }
  .cg-pxt__glyph {
    color: CanvasText;
    text-shadow: none;
    -webkit-text-stroke: 0;
  }
  .cg-pxt__pause {
    border-color: ButtonText;
    color: ButtonText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='proximity-type'] {
  --m-a: var(--pxt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='proximity-type'][data-theme='light'] {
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};