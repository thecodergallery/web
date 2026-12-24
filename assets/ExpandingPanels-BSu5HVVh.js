var e=`.expanding-panels {
  display: flex;
  gap: var(--ep-gap);
  width: 100%;
  height: var(--ep-height);
}

.expanding-panels__panel {
  position: relative;
  flex: 1 1 0;
  min-width: 56px;
  overflow: hidden;
  border-radius: 16px;
  cursor: pointer;
  outline-offset: 3px;
  transition: flex-grow var(--ep-duration) cubic-bezier(0.2, 0.8, 0.2, 1);
}

.expanding-panels__panel[data-open] {
  flex-grow: 5;
  cursor: default;
}

/* shade so text stays readable on photos */
.expanding-panels__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(10, 10, 9, 0.82), rgba(10, 10, 9, 0.62) 60%);
}

.expanding-panels__index {
  position: absolute;
  top: 18px;
  left: 18px;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  opacity: 1;
}

.expanding-panels__spine {
  position: absolute;
  left: 50%;
  bottom: 22px;
  writing-mode: vertical-rl;
  transform: translateX(-50%) rotate(180deg);
  white-space: nowrap;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  transition: opacity calc(var(--ep-duration) * 0.5) ease;
}

.expanding-panels__panel[data-open] .expanding-panels__spine {
  opacity: 0;
}

.expanding-panels__body {
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 22px;
  min-width: 240px;
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity calc(var(--ep-duration) * 0.4) ease,
    transform calc(var(--ep-duration) * 0.4) ease;
  pointer-events: none;
}

.expanding-panels__panel[data-open] .expanding-panels__body {
  opacity: 1;
  transform: none;
  transition-delay: calc(var(--ep-duration) * 0.35);
  pointer-events: auto;
}

.expanding-panels__title {
  margin: 0;
  font-size: clamp(22px, 3vw, 30px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.expanding-panels__subtitle {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.5;
  opacity: 0.9;
  max-width: 36ch;
}

.expanding-panels__content {
  margin-top: 14px;
}

@media (max-width: 640px) {
  .expanding-panels {
    flex-direction: column;
  }
  .expanding-panels__panel {
    min-width: 0;
    min-height: 48px;
  }
  .expanding-panels__spine {
    left: 56px;
    bottom: auto;
    top: 50%;
    writing-mode: horizontal-tb;
    transform: translateY(-50%);
  }
  .expanding-panels__index {
    top: 50%;
    transform: translateY(-50%);
  }
  .expanding-panels__panel[data-open] .expanding-panels__index {
    top: 18px;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .expanding-panels__panel,
  .expanding-panels__spine,
  .expanding-panels__body {
    transition: none !important;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='expanding-panels'] {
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
[data-mech='expanding-panels'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Doors slide on their track and stop with a small bounce. */
[data-mech='expanding-panels'] [data-m~='door'] {
  box-shadow: inset 0 -7px 0 rgb(0 0 0 / 0.22);
  transition-timing-function: cubic-bezier(0.3, 1.28, 0.5, 1);
}
[data-mech='expanding-panels'] [data-m~='door']::after {
  content: '';
  position: absolute;
  top: 50%;
  right: 8px;
  width: 7px;
  height: 34px;
  margin-top: -17px;
  background: repeating-linear-gradient(rgb(0 0 0 / 0.38) 0 2px, transparent 2px 5px);
  pointer-events: none;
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