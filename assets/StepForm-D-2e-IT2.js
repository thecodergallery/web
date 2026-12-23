var e=`.cg-step {
  --step-accent: var(--cg-accent, var(--step-accent-prop, #ff5a1f));
  --step-focus: var(--cg-focus, var(--step-strong));
  --step-ink: var(--cg-on-accent, oklch(from var(--step-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 640px;
  container-type: inline-size;
  isolation: isolate;
  padding: 28px;
  overflow: hidden;
  border: 1px solid var(--step-border);
  border-radius: var(--step-radius);
  background: var(--step-bg);
  color: var(--step-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-step[data-theme='dark'] {
  --step-bg: var(--cg-card, #232328);
  --step-fg: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --step-muted: var(--cg-muted, #a3a3ab);
  --step-border: var(--cg-border, #2f2f35);
  --step-line: #888888;
  --step-field: color-mix(in oklab, var(--step-fg) 4%, var(--step-bg));
  --step-strong: var(--step-accent);
  --step-indigo: #7b6cff;
  --step-danger: #ff9db0;
}
.cg-step[data-theme='light'] {
  --step-bg: var(--cg-card, #ffffff);
  --step-fg: var(--cg-card-fg, var(--cg-fg, #101011));
  --step-muted: var(--cg-muted, #57575c);
  --step-border: var(--cg-border, #d2d2d1);
  --step-line: #777777;
  --step-field: color-mix(in oklab, var(--step-fg) 3%, var(--step-bg));
  --step-strong: color-mix(in oklab, var(--step-accent) 66%, #000);
  --step-indigo: #4b3fd6;
  --step-danger: #c0264f;
}
.cg-step::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 220px;
  z-index: -1;

  pointer-events: none;
}
.cg-step[data-decoration='none']::before {
  display: none;
}

/* Header */
.cg-step__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 22px;
}
.cg-step__title {
  margin: 0;
  min-width: 0;
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: 24px;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.cg-step__sample {
  padding: 4px 10px;
  border: 1px solid var(--step-border);
  border-radius: 10px;
  color: var(--step-muted);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

/* Step list */
.cg-step__steps {
  display: flex;
  margin: 0 0 26px;
  padding: 0;
  list-style: none;
}
.cg-step__item {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
}
.cg-step__line {
  position: absolute;
  top: 21px;
  left: calc(-50% + 24px);
  right: calc(50% + 24px);
  height: 2px;
  border-radius: 2px;
  background: var(--step-border);
  overflow: hidden;
  pointer-events: none;
}
.cg-step__fill {
  position: absolute;
  inset: 0;
  background: var(--step-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-step__item[data-state='done'] .cg-step__fill,
.cg-step__item[data-state='current'] .cg-step__fill {
  transform: scaleX(1);
}
.cg-step__jump {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 4px 4px 2px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--step-muted);
  font: inherit;
  text-align: center;
}
button.cg-step__jump {
  cursor: pointer;
}
button.cg-step__jump:hover .cg-step__name {
  color: var(--step-fg);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.cg-step__dot {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  width: 34px;
  height: 34px;
  border: 1.5px solid var(--step-line);
  border-radius: 50%;
  background: var(--step-bg);
  font-size: 14px;
  font-weight: 650;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}
.cg-step__item[data-state='current'] .cg-step__dot {
  border: 2px solid var(--step-strong);
  color: var(--step-strong);
  box-shadow: 0 0 0 5px color-mix(in oklab, var(--step-accent) 18%, transparent);
}
.cg-step[data-decoration='none'] .cg-step__item[data-state='current'] .cg-step__dot {
  box-shadow: none;
}
.cg-step__item[data-state='done'] .cg-step__dot {
  border-color: var(--step-accent);
  background: var(--step-accent);
  color: var(--cg-on-accent, oklch(from var(--step-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}
.cg-step__name {
  max-width: 100%;
  font-size: 13px;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-step__item[data-state='current'] .cg-step__name {
  color: var(--step-fg);
  font-weight: 650;
}

/* Steps */
.cg-step__form {
  display: block;
  margin: 0;
}
.cg-step__panel[data-dir] {
  transition: opacity 0.32s ease, transform 0.42s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@starting-style {
  .cg-step__panel[data-dir='next'] {
    opacity: 0;
    transform: translateX(24px);
  }
  .cg-step__panel[data-dir='back'] {
    opacity: 0;
    transform: translateX(-24px);
  }
}
.cg-step__set {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.cg-step__legend {
  width: 100%;
  padding: 0;
}
.cg-step__heading {
  margin: 0;
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.015em;
  line-height: 1.25;
  overflow-wrap: anywhere;
}
.cg-step__heading:focus {
  outline: none;
}
.cg-step__count {
  display: block;
  margin-bottom: 4px;
  color: var(--step-strong);
  font: 600 13px/1.3 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
}
.cg-step__desc {
  margin: 6px 0 0;
  color: var(--step-muted);
  font-size: 15px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-step__fields {
  display: grid;
  gap: 18px;
  margin-top: 20px;
}
.cg-step__field {
  display: grid;
  gap: 7px;
  min-width: 0;
}
.cg-step__label {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-step__opt {
  color: var(--step-muted);
  font-weight: 400;
}
.cg-step__control {
  box-sizing: border-box;
  width: 100%;
  min-height: 48px;
  margin: 0;
  padding: 11px 14px;
  border: 1px solid var(--step-line);
  border-radius: 10px;
  background: var(--step-field);
  color: var(--step-fg);
  font: inherit;
  font-size: 16px;
  line-height: 1.4;
  transition: border-color 0.2s ease;
}
.cg-step__control::placeholder {
  color: var(--step-muted);
  opacity: 1;
}
.cg-step__control:hover {
  border-color: var(--step-muted);
}
.cg-step__control:focus-visible {
  border-color: var(--step-strong);
  outline: 2px solid var(--step-focus);
  outline-offset: 1px;
}
.cg-step__control[aria-invalid='true'] {
  border-color: var(--step-danger);
}
.cg-step__area {
  min-height: 116px;
  resize: vertical;
}
.cg-step__select {
  position: relative;
  display: block;
}
.cg-step__select .cg-step__control {
  appearance: none;
  padding-right: 44px;
  cursor: pointer;
}
.cg-step__select option {
  background: var(--step-bg);
  color: var(--step-fg);
}
.cg-step__chev {
  position: absolute;
  top: 50%;
  right: 14px;
  display: grid;
  color: var(--step-muted);
  transform: translateY(-50%);
  pointer-events: none;
}
.cg-step__check {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-height: 44px;
  padding: 10px 0;
  box-sizing: border-box;
  font-size: 15px;
  line-height: 1.45;
  overflow-wrap: anywhere;
  cursor: pointer;
}
.cg-step__box {
  flex: none;
  width: 20px;
  height: 20px;
  margin: 1px 0 0;
  accent-color: var(--step-strong);
  cursor: pointer;
}
.cg-step__box:focus-visible {
  outline: 2px solid var(--step-focus);
  outline-offset: 2px;
}
.cg-step__hint {
  color: var(--step-muted);
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-step__error,
.cg-step__summary,
.cg-step__failed {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  color: var(--step-danger);
  font-size: 13px;
  font-weight: 550;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-step__error svg,
.cg-step__summary svg,
.cg-step__failed svg {
  flex: none;
  margin-top: 1px;
}
.cg-step__summary,
.cg-step__failed {
  margin: 16px 0 0;
  padding: 11px 14px;
  border-left: 3px solid var(--step-danger);
  border-radius: 10px;
  background: color-mix(in oklab, var(--step-danger) 9%, var(--step-bg));
  font-size: 14px;
}

/* Review */
.cg-step__review {
  display: grid;
  gap: 12px;
  margin-top: 18px;
}
.cg-step__group {
  padding: 6px 8px 14px 16px;
  border: 1px solid var(--step-border);
  border-radius: 16px;
  background: var(--step-field);
}
.cg-step__group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.cg-step__group-title {
  min-width: 0;
  font-size: 15px;
  font-weight: 650;
  overflow-wrap: anywhere;
}
.cg-step__edit {
  flex: none;
  min-width: 44px;
  min-height: 44px;
  padding: 0 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--step-strong);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.cg-step__edit:focus-visible,
.cg-step__jump:focus-visible,
.cg-step__btn:focus-visible {
  outline: 2px solid var(--step-focus);
  outline-offset: 2px;
}
.cg-step__list {
  display: grid;
  gap: 8px;
  margin: 2px 8px 0 0;
}
.cg-step__pair {
  display: grid;
  grid-template-columns: minmax(0, 11em) minmax(0, 1fr);
  gap: 2px 14px;
  font-size: 14px;
  line-height: 1.45;
}
.cg-step__pair dt {
  color: var(--step-muted);
  overflow-wrap: anywhere;
}
.cg-step__pair dd {
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
}
.cg-step__none {
  color: var(--step-muted);
  font-style: italic;
}

/* Buttons */
.cg-step__nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 26px;
}
.cg-step__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  box-sizing: border-box;
  min-height: 48px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 10px;
  font: inherit;
  font-size: 15px;
  font-weight: 650;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}
.cg-step__btn:active {
  transform: translateY(1px);
}
.cg-step__btn--primary {
  margin-left: auto;
  background: var(--step-accent);
  color: var(--cg-on-accent, oklch(from var(--step-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}
.cg-step__btn--primary:hover {
  background: color-mix(in oklab, var(--step-accent) 88%, var(--step-fg));
}
.cg-step__btn--primary[aria-disabled='true'] {
  cursor: progress;
}
.cg-step__btn--ghost {
  border-color: var(--step-line);
  background: transparent;
  color: var(--step-fg);
}
.cg-step__btn--ghost:hover {
  border-color: var(--step-fg);
}
.cg-step__btn:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
.cg-step__spin {
  width: 16px;
  height: 16px;
  box-sizing: border-box;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: cg-step-spin 1s linear infinite;
}
@keyframes cg-step-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Done */
.cg-step__done {
  display: grid;
  justify-items: start;
  gap: 12px;
  padding: 8px 0 4px;
}
.cg-step__done .cg-step__desc {
  margin: 0;
}
.cg-step__done-mark {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--step-accent);
  color: var(--cg-on-accent, oklch(from var(--step-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}
.cg-step__sr {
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

@container (max-width: 460px) {
  .cg-step {
    padding: 20px 16px;
    border-radius: var(--step-radius);
  }
  .cg-step__item:not([aria-current]) .cg-step__name {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .cg-step__pair {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-step__btn {
    flex: 1 1 auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-step__panel[data-dir],
  .cg-step__fill,
  .cg-step__dot,
  .cg-step__control,
  .cg-step__btn {
    transition: none;
  }
  .cg-step__btn:active {
    transform: none;
  }
  .cg-step__spin {
    animation-duration: 2.4s;
  }
}

@media (forced-colors: active) {
  .cg-step::before {
    display: none;
  }
  .cg-step__line {
    background: CanvasText;
  }
  .cg-step__fill,
  .cg-step__item[data-state='done'] .cg-step__dot,
  .cg-step__done-mark {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
  .cg-step__item[data-state='current'] .cg-step__dot {
    border-color: Highlight;
  }
  .cg-step__btn {
    border-color: ButtonText;
  }
  .cg-step__control[aria-invalid='true'],
  .cg-step__summary,
  .cg-step__failed {
    border-color: Mark;
  }
}

/* Key: a solid edge that presses down. */
.cg-step__btn--primary,
.cg-step__btn--primary:hover {
  border-color: transparent;
  background: var(--step-accent);
  color: var(--cg-on-accent, oklch(from var(--step-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--step-accent), #000 48%);
}
.cg-step__btn--primary:hover {
  background: color-mix(in oklab, var(--step-accent), #fff 10%);
}
.cg-step__btn--primary:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--step-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='step-form'] {
  --m-a: var(--step-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='step-form'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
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
/* Socket: a checkbox whose block snaps in. */
[data-mech] [data-m~='socket'] {
  -webkit-appearance: none;
  appearance: none;
  position: relative;
  flex: none;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-well);
  box-shadow: inset 0 2px 4px rgb(0 0 0 / 0.35);
  cursor: pointer;
}
[data-mech] [data-m~='socket']::before {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 3px;
  background: var(--m-a);
  transform: scale(0);
  transition: transform 0.24s var(--m-snap);
}
[data-mech] [data-m~='socket']:checked::before {
  transform: none;
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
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
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
}
[data-mech='step-form'] [data-state='current'] [data-m~='cap'],
[data-mech='step-form'] [data-state='done'] [data-m~='cap'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: none;
  translate: 0 2px;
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