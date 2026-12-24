var e=`.keycap-cta {
  --kc-bg: var(--cg-bg, #0b0b0c);
  --kc-fg: var(--cg-fg, #f4f4f5);
  --kc-muted: var(--cg-muted, #a3a3ab);
  --kc-key: var(--cg-paper, #f4f4f5);
  --kc-key-text: var(--cg-ink, #101011);
  container-type: inline-size;
  background: var(--kc-bg);
  color: var(--kc-fg);
}

.keycap-cta[data-theme='light'] {
  --kc-bg: var(--cg-bg, #f0f0ef);
  --kc-fg: var(--cg-fg, #101011);
  --kc-muted: var(--cg-muted, #57575c);
  --kc-key: #1b1b1f;
  --kc-key-text: var(--cg-paper, #f4f4f5);
}

.keycap-cta__inner {
  /* one key unit: as big as fits, never over 96px */
  --kc-size: min(96px, calc((100cqi - 40px) / (var(--kc-units) * 1.18)));
  --kc-depth: calc(var(--kc-size) * 0.11);
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: clamp(72px, 11cqi, 140px) 20px;
  text-align: center;
}

.keycap-cta__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--kc-muted);
}

.keycap-cta__keys {
  display: flex;
  gap: calc(var(--kc-size) * 0.16);
  margin: 32px 0 0;
  padding-bottom: var(--kc-depth);
  font-size: calc(var(--kc-size) * 0.42);
  font-weight: 600;
  line-height: 1;
}

.keycap-cta__space {
  width: calc(var(--kc-size) * 0.45);
}

.keycap-cta__key {
  --kc-c: var(--kc-key);
  display: grid;
  place-items: center;
  width: var(--kc-size);
  height: var(--kc-size);
  border-radius: calc(var(--kc-size) * 0.2);
  background: var(--kc-c);
  color: var(--kc-key-text);
  cursor: pointer;
  user-select: none;
  touch-action: manipulation;
  box-shadow: 0 var(--kc-depth) 0 color-mix(in srgb, var(--kc-c) 66%, #000);
  transition:
    transform 90ms cubic-bezier(0.3, 1.5, 0.5, 1),
    box-shadow 90ms cubic-bezier(0.3, 1.5, 0.5, 1);
}

.keycap-cta__key[data-tone='accent'] {
  --kc-c: var(--kc-accent);
  color: var(--cg-ink, #101011);
}

.keycap-cta__key[data-down] {
  transform: translateY(calc(var(--kc-depth) - 1px));
  box-shadow: 0 1px 0 color-mix(in srgb, var(--kc-c) 66%, #000);
  transition-duration: 40ms;
}

.keycap-cta__text {
  max-width: 30em;
  margin: 36px 0 0;
  color: var(--kc-muted);
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);
  line-height: 1.55;
  text-wrap: balance;
}

/* the call to action is an Enter key */
.keycap-cta__enter {
  --kc-c: var(--kc-accent);
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 58px;
  margin-top: 36px;
  padding: 0 28px;
  border-radius: 16px;
  background: var(--kc-c);
  color: var(--cg-ink, #101011);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 7px 0 color-mix(in srgb, var(--kc-c) 66%, #000);
  transition:
    transform 90ms cubic-bezier(0.3, 1.5, 0.5, 1),
    box-shadow 90ms cubic-bezier(0.3, 1.5, 0.5, 1);
}

.keycap-cta__enter:hover {
  transform: translateY(2px);
  box-shadow: 0 5px 0 color-mix(in srgb, var(--kc-c) 66%, #000);
}

.keycap-cta__enter:active,
.keycap-cta__enter[data-down] {
  transform: translateY(6px);
  box-shadow: 0 1px 0 color-mix(in srgb, var(--kc-c) 66%, #000);
  transition-duration: 40ms;
}

.keycap-cta__enter[data-armed] {
  outline: 2px solid var(--kc-accent);
  outline-offset: 6px;
  animation: keycap-cta-ready 1.2s ease-in-out infinite;
}

.keycap-cta__enter:focus-visible {
  outline: 2px solid var(--kc-fg);
  outline-offset: 6px;
}

.keycap-cta__return {
  font-size: 1.25em;
  opacity: 0.7;
}

.keycap-cta__hint {
  margin: 24px 0 0;
  color: var(--kc-muted);
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  letter-spacing: 0.08em;
}

@media (hover: none) {
  .keycap-cta__hint {
    display: none;
  }
}

@container (max-width: 520px) {
  .keycap-cta__hint {
    display: none;
  }
}

.keycap-cta__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes keycap-cta-ready {
  50% {
    outline-offset: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .keycap-cta__key,
  .keycap-cta__enter {
    transition: none;
  }
  .keycap-cta__enter[data-armed] {
    animation: none;
  }
}

/* Key: a solid edge that presses down. */
.keycap-cta__enter,
.keycap-cta__enter:hover {
  border-color: transparent;
  background: var(--kc-accent);
  color: var(--cg-on-accent, oklch(from var(--kc-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--kc-accent), #000 48%);
}
.keycap-cta__enter:hover {
  background: color-mix(in oklab, var(--kc-accent), #fff 10%);
}
.keycap-cta__enter:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--kc-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='keycap-cta'] {
  --m-a: var(--kc-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='keycap-cta'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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