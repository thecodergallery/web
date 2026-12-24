var e=`.announcement-bar {
  --ab-bg: var(--cg-bg, #0b0b0c);
  --ab-fg: var(--cg-fg, #f4f4f5);
  --ab-muted: var(--cg-muted, #a3a3ab);
  --ab-line: var(--cg-border, #2f2f35);
  --ab-ink: var(--cg-on-accent, oklch(from var(--ab-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  display: grid;
  grid-template-rows: 1fr;
  container-type: inline-size;
  background: var(--ab-bg);
  color: var(--ab-fg);
  transition: grid-template-rows 0.45s cubic-bezier(0.65, 0, 0.25, 1);
}

.announcement-bar[data-theme='light'] {
  --ab-bg: var(--cg-bg, #0b0b0c);
  --ab-fg: var(--cg-fg, #f4f4f5);
  --ab-muted: var(--cg-muted, #a3a3ab);
  --ab-line: var(--cg-border, #2f2f35);
}

.announcement-bar[data-closed] {
  grid-template-rows: 0fr;
}

.announcement-bar__clip {
  min-height: 0;
  overflow: hidden;
  border-bottom: 1px solid var(--ab-line);
  transition: border-color 0.45s;
}

.announcement-bar[data-closed] .announcement-bar__clip {
  border-bottom-color: transparent;
}

.announcement-bar__inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 1320px;
  min-height: 44px;
  margin: 0 auto;
  padding: 0 clamp(12px, 3cqi, 32px);
}

.announcement-bar__track {
  display: grid;
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.announcement-bar__message {
  grid-area: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 0;
  margin: 0;
  padding: 10px 0;
  font-size: 14px;
  line-height: 1.35;
  transition:
    transform 0.6s cubic-bezier(0.65, 0, 0.25, 1),
    opacity 0.6s;
}

.announcement-bar__message[data-state='in'] {
  opacity: 0;
  transform: translateY(100%);
  pointer-events: none;
}

.announcement-bar__message[data-state='out'] {
  opacity: 0;
  transform: translateY(-100%);
  pointer-events: none;
}

.announcement-bar__tag {
  flex: none;
  padding: 3px 9px;
  border-radius: 10px;
  background: var(--ab-accent);
  color: var(--cg-on-accent, oklch(from var(--ab-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  font-weight: 600;
}

.announcement-bar__text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.announcement-bar__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--cg-accent-text,color-mix(in srgb,var(--ab-fg) 68%,var(--ab-accent)));
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.announcement-bar__arrow {
  transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.announcement-bar__link:hover .announcement-bar__arrow {
  transform: translateX(4px);
}

.announcement-bar__count {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.announcement-bar__count-label {
  margin-right: 4px;
  color: var(--ab-muted);
}

.announcement-bar__unit {
  padding: 3px 6px;
  border: 1px solid var(--ab-line);
  border-radius: 6px;
  color: var(--cg-accent-text,color-mix(in srgb,var(--ab-fg) 68%,var(--ab-accent)));
}

.announcement-bar__unit-name {
  margin-left: 1px;
  color: var(--ab-muted);
}

.announcement-bar__close {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: var(--ab-muted);
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.announcement-bar__close:hover {
  background: var(--ab-line);
  color: var(--ab-fg);
}

.announcement-bar__close-icon {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}

@container (max-width: 640px) {
  .announcement-bar__inner {
    flex-wrap: wrap;
    row-gap: 0;
  }
  .announcement-bar__count {
    order: 1;
    width: 100%;
    padding-bottom: 10px;
  }
  .announcement-bar__text {
    white-space: normal;
  }

  .announcement-bar__message {
    justify-content: flex-start;
    font-size: 13px;
  }
}

@container (max-width: 420px) {
  .announcement-bar__tag {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .announcement-bar,
  .announcement-bar__message {
    transition: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='announcement-bar'] {
  --m-a: var(--ab-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='announcement-bar'][data-theme='light'] {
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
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
/* A closed bar keeps nothing in the tab order. */
[data-mech='announcement-bar'][data-closed] > div {
  visibility: hidden;
  transition: visibility 0s 0.45s;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech='announcement-bar'] [data-cg-pause][data-cg-pause] {
    display: inline-grid;
  }
}
`;export{e as default};