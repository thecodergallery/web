var e=`.cg-mrt {
  --mrt-accent: var(--cg-accent, var(--mrt-accent-prop, #ff5a1f));
  --mrt-focus: var(--cg-focus, var(--mrt-accent));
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
  background: var(--mrt-bg);
  color: var(--mrt-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
/* Every stop below is at least 4.5:1 against the theme background (and the glow over it). */
.cg-mrt[data-theme='dark'] {
  --mrt-bg: var(--cg-bg, #0b0b0c);
  --mrt-fg: var(--cg-fg, #f4f4f5);
  --mrt-muted: var(--cg-muted, #a3a3ab);
  --mrt-line: #6a5d7a;
  --mrt-c1: var(--mrt-accent);
  --mrt-c2: color-mix(in oklab, var(--mrt-accent) 45%, #ffd36b);
  --mrt-c3: color-mix(in oklab, var(--mrt-accent) 30%, #d6bcff);
  --mrt-band: #fff3e6;
  --mrt-dim: #a597b5;
  --mrt-glow: color-mix(in oklab, var(--mrt-accent) 16%, transparent);
}
.cg-mrt[data-theme='light'] {
  --mrt-bg: var(--cg-bg, #f0f0ef);
  --mrt-fg: var(--cg-fg, #101011);
  --mrt-muted: var(--cg-muted, #57575c);
  --mrt-line: #8a8094;
  --mrt-c1: color-mix(in oklab, var(--mrt-accent) 58%, #000);
  --mrt-c2: color-mix(in oklab, var(--mrt-accent) 35%, #5a3a00);
  --mrt-c3: color-mix(in oklab, var(--mrt-accent) 25%, #4a249c);
  --mrt-band: #22132e;
  --mrt-dim: #655b70;
  --mrt-glow: color-mix(in oklab, var(--mrt-accent) 14%, transparent);
}

/* Decoration: a warm wash from the top corner. */
.cg-mrt::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(90% 130% at 0% 0%, var(--mrt-glow), transparent 62%);
  pointer-events: none;
}
.cg-mrt[data-decoration='none']::before {
  display: none;
}

.cg-mrt__title {
  margin: 0;
  min-width: 0;
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: var(--mrt-size-prop, clamp(2rem, 8.5cqi, 5.25rem));
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -0.025em;
  overflow-wrap: break-word;
  text-wrap: balance;
  color: var(--mrt-fg);
}
/* Solid, readable colour: before JavaScript, without gradient text support and in forced colours. */
.cg-mrt__text {
  padding: 0.04em 0.03em;
  color: var(--mrt-fg);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.cg-mrt__text::selection {
  background: var(--mrt-c1);
  color: var(--mrt-bg);
  -webkit-text-fill-color: var(--mrt-bg);
}
@supports (background-clip: text) or (-webkit-background-clip: text) {
  .cg-mrt[data-js] .cg-mrt__text {
    background-image: linear-gradient(100deg, var(--mrt-c1) 0%, var(--mrt-c2) 16%, var(--mrt-c3) 33%, var(--mrt-c3) 36%, var(--mrt-band) 43%, var(--mrt-dim) 50%, var(--mrt-dim) 100%);
    background-size: 250% 100%;
    background-repeat: no-repeat;
    background-position: calc(var(--mrt-pos, 0) * 100%) 50%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
  }
}

.cg-mrt__pause {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--mrt-line);
  border-radius: 10px;
  background: transparent;
  color: var(--mrt-muted);
  font: 500 14px/1 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.cg-mrt__pause:hover {
  color: var(--mrt-fg);
  border-color: var(--mrt-c1);
}
.cg-mrt__pause:focus-visible {
  outline: 2px solid var(--mrt-focus);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .cg-mrt__pause {
    visibility: hidden;
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-mrt::before {
    display: none;
  }
  .cg-mrt .cg-mrt__text,
  .cg-mrt[data-js] .cg-mrt__text {
    background: none;
    color: CanvasText;
    -webkit-text-fill-color: CanvasText;
  }
  .cg-mrt__pause {
    border-color: ButtonText;
    color: ButtonText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='mask-reveal-text'] {
  --m-a: var(--mrt-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='mask-reveal-text'][data-theme='light'] {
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