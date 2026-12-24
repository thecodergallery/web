var e=`.mdk-shell {
  box-sizing: border-box;
  max-width: 100%;
  background: var(--cg-card, #1d1d1f);
  color: var(--cg-card-fg, var(--cg-fg, #fafafa));
  border: 1px solid var(--cg-border, #ffffff24);
  border-radius: 16px;
  box-shadow: none;
  font: 15px/1.45 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
  transition-property: width;
  transition-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1);
}
.mdk-window {
  overflow: auto;
  max-height: 55vh;
  transition-property: height;
  transition-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1);
}
.mdk-bar {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(2px, 2vw, 10px);
  justify-content: center;
  padding: 8px;
}
.mdk-tool {
  display: grid;
  place-items: center;
  background: transparent;
  color: inherit;
  cursor: pointer;
  border: 0;
  border-radius: 50%;
  width: min(46px, 15vw);
  height: min(46px, 15vw);
  padding: 0;
}
.mdk-close {
  border: 0;
  border-radius: 50%;
  background: #ffffff15;
  color: white;
  font: 20px/1 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  width: 30px;
  height: 30px;
  padding: 0;
}
.mdk-note {
  box-sizing: border-box;
  width: 100%;
  height: 110px;
  resize: none;
  background: #161719;
  color: white;
  padding: 12px;
  border-radius: 16px;
  border: 1px solid #ffffff18;
  font: inherit;
}
.mdk-tool:hover {
  background: #ffffff22;
}
@media (prefers-reduced-motion: reduce) {
  .mdk-shell,
  .mdk-window {
    transition: none !important;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='morphing-dock'] {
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
[data-mech='morphing-dock'][data-theme='light'] {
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
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
}
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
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