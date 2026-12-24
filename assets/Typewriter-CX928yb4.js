var e=`.typewriter {
  white-space: pre-wrap;
}

/* visible to screen readers only */
.typewriter__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.typewriter__caret {
  display: inline-block;
  margin-left: 0.06em;
  vertical-align: baseline;
  background: currentColor;
  animation: typewriter-blink 1.05s steps(1) infinite;
}

/* solid while letters are moving, blinking while it waits */
.typewriter__caret[data-typing] {
  animation: none;
}

.typewriter__caret--bar {
  width: 0.08em;
  height: 0.9em;
  transform: translateY(0.1em);
}

.typewriter__caret--block {
  width: 0.55em;
  height: 0.9em;
  transform: translateY(0.1em);
  opacity: 0.85;
}

.typewriter__caret--underscore {
  width: 0.55em;
  height: 0.08em;
}

@keyframes typewriter-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .typewriter__caret {
    animation: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='typewriter'] {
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
[data-mech='typewriter'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* The type bar strikes while letters are printed. */
[data-mech='typewriter'] [data-m~='type'][data-typing] {
  animation: m-strike 0.14s steps(2) infinite;
}
@keyframes m-strike {
  50% {
    translate: 0 -0.12em;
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
@media (prefers-reduced-motion: no-preference) and (scripting: enabled) {
  [data-mech='typewriter'] [data-wait] {
    visibility: hidden;
  }
}
`;export{e as default};