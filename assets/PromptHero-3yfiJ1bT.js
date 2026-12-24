var e=`/* Prompt Hero: flat black and white, one accent used sparingly. */
.cg-ph {
  display: grid;
  align-content: center;
  --ph-accent: var(--cg-accent, var(--ph-accent-prop, #ff5a1f));
  --ph-focus: var(--cg-focus, var(--ph-fg));
  position: relative;
  isolation: isolate;
  overflow: clip;
  box-sizing: border-box;
  width: 100%;
  padding: clamp(40px, 8vw, 104px) var(--cg-section-x, clamp(20px, 5vw, 56px));
  background: var(--ph-bg);
  color: var(--ph-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-ph[data-theme='dark'] {
  --ph-bg: var(--cg-bg, #0b0b0c);
  --ph-fg: var(--cg-fg, #f4f4f5);
  --ph-muted: var(--cg-muted, #a3a3ab);
  --ph-card: var(--cg-bg, #0b0b0c);
  --ph-card-fg: var(--cg-fg, var(--ph-fg));
  --ph-border: var(--cg-border, #2f2f35);
  --ph-control: #5e5e5e;
}
.cg-ph[data-theme='light'] {
  --ph-bg: var(--cg-bg, #f0f0ef);
  --ph-fg: var(--cg-fg, #101011);
  --ph-muted: var(--cg-muted, #57575c);
  --ph-card: var(--cg-bg, #f0f0ef);
  --ph-card-fg: var(--cg-fg, var(--ph-fg));
  --ph-border: var(--cg-border, #d2d2d1);
  --ph-control: #8f8f8f;
}
.cg-ph *,
.cg-ph *::before,
.cg-ph *::after {
  box-sizing: border-box;
}

.cg-ph__inner {
  width: 100%;
  container-type: inline-size;
  max-width: calc(var(--cg-section-max, 1240px) - 2 * var(--cg-section-x, clamp(20px, 5vw, 56px)));
  margin: 0 auto;
}
.cg-ph__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
}

/* Headline */
.cg-ph__head {
  min-width: 0;
  margin-bottom: 8px;
}
.cg-ph__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 20px;
  color: var(--ph-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-ph__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--ph-accent);
}
.cg-ph__title {
  margin: 0;
  max-width: 15ch;
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(38px, 7.6cqi, 88px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-ph__caret {
  display: inline-block;
  width: 0.09em;
  height: 0.78em;
  margin-left: 0.08em;
  vertical-align: -0.04em;
  background: var(--ph-accent);
}
.cg-ph__text {
  max-width: 54ch;
  margin: 22px 0 0;
  color: var(--ph-muted);
  font-size: clamp(16px, 2.1cqi, 19px);
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* Prompt box */
.cg-ph__form {
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--ph-border);
  border-radius: 10px;
  background: var(--ph-card);
  color: var(--ph-card-fg);
}
.cg-ph__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 12px;
  min-height: 44px;
  padding: 0 4px 6px 8px;
}
.cg-ph__label {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-ph__state {
  color: var(--ph-muted);
  font-size: 13px;
}
.cg-ph__pause {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: var(--ph-muted);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.cg-ph__pause:hover {
  color: var(--ph-card-fg);
  border-color: var(--ph-border);
}
.cg-ph__pause[data-paused] {
  color: var(--ph-card-fg);
}

.cg-ph__field {
  position: relative;
  contain: inline-size;
  border: 1px solid var(--ph-control);
  border-radius: 10px;
  background: transparent;
  transition: border-color 0.2s ease;
}
.cg-ph__field:focus-within {
  border-color: var(--ph-fg);
  outline: 2px solid var(--ph-focus);
  outline-offset: 3px;
}
.cg-ph__input,
.cg-ph__ghost {
  padding: 16px 18px;
  font-family: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(17px, 2.4cqi, 21px);
  line-height: 1.5;
  letter-spacing: -0.005em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.cg-ph__input {
  display: block;
  width: 100%;
  min-height: calc(3 * 1.5em + 32px);
  max-height: 18em;
  field-sizing: content;
  margin: 0;
  border: 0;
  border-radius: inherit;
  outline: 0;
  background: transparent;
  color: var(--ph-card-fg);
  resize: vertical;
}
.cg-ph__input::placeholder {
  color: var(--ph-muted);
  opacity: 1;
}
.cg-ph__field[data-ghost] .cg-ph__input::placeholder {
  color: transparent;
}
.cg-ph__ghost {
  position: absolute;
  inset: 0;
  overflow: hidden;
  color: var(--ph-muted);
  pointer-events: none;
}
.cg-ph__cursor {
  display: inline-block;
  width: 2px;
  height: 1.15em;
  margin-left: 2px;
  vertical-align: -0.2em;
  background: var(--ph-accent);
}

.cg-ph__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding: 12px 2px 2px 8px;
}
.cg-ph__hint {
  flex: 1 1 14em;
  margin: 0;
  color: var(--ph-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-ph__hint[data-error] {
  color: var(--ph-card-fg);
  font-weight: 600;
}
.cg-ph__hint[data-error]::before {
  content: '! ';
  color: var(--ph-accent);
}
.cg-ph__send {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 112px;
  min-height: 48px;
  margin-left: auto;
  padding: 0 20px;
  border: 1px solid var(--ph-fg);
  border-radius: 10px;
  background: var(--ph-accent);
  color: var(--cg-on-accent, oklch(from var(--ph-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
}
.cg-ph__send:hover {
  opacity: 0.88;
}
.cg-ph__send:active {
  transform: translateY(1px);
}
.cg-ph__send:focus-visible,
.cg-ph__pause:focus-visible,
.cg-ph__chip:focus-visible {
  outline: 2px solid var(--ph-focus);
  outline-offset: 2px;
}

/* Examples: a numbered index, not pills */
.cg-ph__chips {
  min-width: 0;
}
.cg-ph__chips-title {
  margin: 0 0 6px;
  color: var(--ph-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
}
.cg-ph__chip-list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-ph__chip-list li {
  border-top: 1px solid var(--ph-border);
}
.cg-ph__chip-list li:last-child {
  border-bottom: 1px solid var(--ph-border);
}
.cg-ph__chip {
  display: flex;
  align-items: baseline;
  gap: 14px;
  width: 100%;
  min-height: 48px;
  padding: 12px 6px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--ph-fg);
  font: inherit;
  font-size: 15px;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
}
.cg-ph__num {
  flex: none;
  color: var(--ph-muted);
  font: 500 13px/1 var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.06em;
}
.cg-ph__chip-text {
  min-width: 0;
  overflow-wrap: anywhere;
  transition: transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-ph__chip:hover .cg-ph__chip-text {
  transform: translateX(4px);
  text-decoration: underline;
  text-decoration-color: var(--ph-accent);
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

/* Sample reply, joined to the box by an elbow line */
.cg-ph__preview {
  position: relative;
  min-width: 0;
  margin: 0 0 0 22px;
  padding: 20px 22px 24px;
  border-left: 2px solid var(--ph-accent);
  border-radius: 0;
  background: transparent;
}
.cg-ph__preview::before {
  content: '';
  position: absolute;
  right: 100%;
  top: -24px;
  width: 22px;
  height: 52px;
  border-left: 1px solid var(--ph-control);
  border-bottom: 1px solid var(--ph-control);
  border-bottom-left-radius: 10px;
}
.cg-ph__cap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  margin-bottom: 14px;
}
.cg-ph__badge {
  padding: 3px 10px;
  border: 1px solid var(--ph-border);
  border-radius: 10px;
  color: var(--ph-fg);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
}
.cg-ph__note {
  color: var(--ph-muted);
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-ph__replies {
  display: grid;
}
.cg-ph__replies > * {
  grid-area: 1 / 1;
  min-width: 0;
}
.cg-ph__reply {
  visibility: hidden;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s linear 0.45s;
}
.cg-ph__reply[data-on] {
  visibility: visible;
  opacity: 1;
  transform: none;
  transition-delay: 0s;
}
.cg-ph__replies[data-phase='thinking'] .cg-ph__reply[data-on],
.cg-ph__replies[data-phase='clear'] .cg-ph__reply[data-on] {
  visibility: hidden;
  opacity: 0;
  transform: translateY(8px);
  transition-delay: 0s, 0s, 0.45s;
}
.cg-ph__ask {
  margin: 0 0 8px;
  color: var(--ph-muted);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-ph__reply-text {
  max-width: 62ch;
  margin: 0;
  font-size: clamp(16px, 2.2cqi, 19px);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-ph__empty {
  color: var(--ph-muted);
}
.cg-ph__thinking {
  display: flex;
  align-items: center;
  gap: 10px;
  align-self: start;
  margin: 0;
  color: var(--ph-muted);
  font-size: 14px;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.cg-ph__replies[data-phase='thinking'] .cg-ph__thinking {
  opacity: 1;
}
.cg-ph__dots {
  width: 26px;
  height: 6px;
  background: radial-gradient(circle, var(--ph-accent) 2.5px, transparent 3px) 0 50% / 10px 6px repeat-x;
}
.cg-ph__sr {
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

/* Wide: a staircase from headline to box to reply */
@container (min-width: 760px) {
  .cg-ph__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 24px;
    row-gap: 32px;
  }
  .cg-ph__head {
    grid-column: 1 / span 10;
  }
  .cg-ph__form {
    grid-column: 1 / span 8;
  }
  .cg-ph__chips {
    grid-column: 9 / span 4;
    align-self: start;
    padding-top: 6px;
  }
  .cg-ph__preview {
    grid-column: 4 / span 9;
    margin-left: 0;
  }
  .cg-ph__preview::before {
    top: -32px;
    width: calc((100cqi - 264px) / 8 + 48px);
    height: 64px;
    border-bottom-left-radius: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-ph .cg-ph__reply,
  .cg-ph .cg-ph__replies .cg-ph__reply[data-on],
  .cg-ph__thinking,
  .cg-ph__chip-text,
  .cg-ph__send,
  .cg-ph__pause,
  .cg-ph__field {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-ph__send,
  .cg-ph__pause,
  .cg-ph__badge {
    border: 1px solid ButtonText;
  }
  .cg-ph__field {
    border-color: CanvasText;
  }
  .cg-ph__field:focus-within {
    outline-color: Highlight;
  }
  .cg-ph__ghost {
    color: GrayText;
  }
  .cg-ph__caret,
  .cg-ph__cursor,
  .cg-ph__eyebrow::before {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-ph__preview,
  .cg-ph__preview::before {
    border-color: CanvasText;
  }
  .cg-ph__dots {
    forced-color-adjust: none;
    background: radial-gradient(circle, CanvasText 2.5px, transparent 3px) 0 50% / 10px 6px repeat-x;
  }
}

/* Key: a solid edge that presses down. */
.cg-ph__send,
.cg-ph__send:hover {
  border-color: transparent;
  background: var(--ph-accent);
  color: var(--cg-on-accent, oklch(from var(--ph-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--ph-accent), #000 48%);
}
.cg-ph__send:hover {
  background: color-mix(in oklab, var(--ph-accent), #fff 10%);
}
.cg-ph__send:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--ph-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='prompt-hero'] {
  --m-a: var(--ph-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='prompt-hero'][data-theme='light'] {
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
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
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