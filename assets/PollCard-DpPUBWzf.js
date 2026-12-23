var e=`.cg-poll {
  --poll-accent: var(--cg-accent, var(--poll-accent-prop, #ff5a1f));
  --poll-focus: var(--cg-focus, var(--poll-accent));
  --poll-on-accent: var(--cg-on-accent, oklch(from var(--poll-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-sizing: border-box;
  width: min(560px, 100%);
  container-type: inline-size;
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
}
.cg-poll[data-theme='dark'] {
  --poll-bg: var(--cg-card, #232328);
  --poll-fg: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --poll-muted: var(--cg-muted, #a3a3ab);
  --poll-border: var(--cg-border, #2f2f35);
  --poll-ink: color-mix(in oklab, var(--poll-accent) 65%, #ffffff);
  --poll-fill: color-mix(in oklab, var(--poll-accent) 24%, var(--poll-bg));
  --poll-fill-mine: color-mix(in oklab, var(--poll-accent) 34%, var(--poll-bg));
  --poll-soft: color-mix(in oklab, var(--poll-fg) 4%, var(--poll-bg));
  --poll-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
}
.cg-poll[data-theme='light'] {
  --poll-bg: var(--cg-card, #ffffff);
  --poll-fg: var(--cg-card-fg, var(--cg-fg, #101011));
  --poll-muted: var(--cg-muted, #57575c);
  --poll-border: var(--cg-border, #d2d2d1);
  --poll-ink: color-mix(in oklab, var(--poll-accent) 50%, #000000);
  --poll-fill: color-mix(in oklab, var(--poll-accent) 14%, var(--poll-bg));
  --poll-fill-mine: color-mix(in oklab, var(--poll-accent) 24%, var(--poll-bg));
  --poll-soft: color-mix(in oklab, var(--poll-fg) 3%, var(--poll-bg));
  --poll-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
}

.cg-poll__card {
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  isolation: isolate;
  padding: clamp(18px, 5cqi, 28px);
  border: 1px solid var(--poll-border);
  border-radius: 16px;
  background: var(--poll-bg);
  color: var(--poll-fg);
  box-shadow: var(--poll-shadow);
  text-align: left;
}
.cg-poll__card::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: -40%;
  right: -30%;
  width: 80%;
  height: 90%;
  background: radial-gradient(closest-side, color-mix(in oklab, var(--poll-accent) 26%, transparent), transparent);
  pointer-events: none;
}
.cg-poll__card[data-decoration='none']::before {
  display: none;
}

.cg-poll__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  margin-bottom: 14px;
}
.cg-poll__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: var(--poll-fill);
  color: var(--poll-ink);
}
.cg-poll__eyebrow {
  color: var(--poll-ink);
  font: 600 13px/1.3 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
}
.cg-poll__note {
  margin-left: auto;
  padding: 4px 10px;
  border: 1px solid var(--poll-border);
  border-radius: 10px;
  color: var(--poll-muted);
  font-size: 13px;
  line-height: 1.3;
}

.cg-poll__question {
  display: block;
  float: none;
  width: 100%;
  margin: 0 0 18px;
  padding: 0;
  color: var(--poll-fg);
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: clamp(19px, 5.2cqi, 24px);
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

/* Voting */
.cg-poll__form {
  margin: 0;
}
.cg-poll__fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.cg-poll__options,
.cg-poll__bars {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-poll__option {
  display: flex;
  align-items: center;
  gap: 14px;
  box-sizing: border-box;
  min-height: 54px;
  padding: 12px 16px;
  border: 1px solid var(--poll-border);
  border-radius: 16px;
  background: var(--poll-soft);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.cg-poll__option:hover:not(:has(:checked)) {
  border-color: color-mix(in oklab, var(--poll-accent) 60%, var(--poll-border));
}
.cg-poll__option:has(:checked) {
  border-color: var(--poll-accent);
  background: var(--poll-fill);
}
.cg-poll__option:has(:focus-visible) {
  outline: 2px solid var(--poll-focus);
  outline-offset: 2px;
}
.cg-poll__radio {
  appearance: none;
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 2px solid var(--poll-muted);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  transition: border-color 0.2s ease;
}
.cg-poll__radio::after {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--poll-accent);
  transform: scale(0);
  transition: transform 0.22s cubic-bezier(0.3, 1.5, 0.5, 1);
}
.cg-poll__radio:checked {
  border-color: var(--poll-accent);
}
.cg-poll__radio:checked::after {
  transform: scale(1);
}
.cg-poll__radio:focus-visible {
  outline: none;
}
.cg-poll__label {
  min-width: 0;
  font-size: 15px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.cg-poll__error {
  margin: 14px 0 0;
  padding: 10px 14px;
  border: 1px solid color-mix(in oklab, var(--poll-fg) 30%, var(--poll-border));
  border-left: 3px solid var(--poll-accent);
  border-radius: 10px;
  background: var(--poll-soft);
  color: var(--poll-fg);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.cg-poll__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  margin-top: 18px;
  color: var(--poll-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-poll__hint,
.cg-poll__state {
  min-width: 0;
  overflow-wrap: anywhere;
}
.cg-poll__total {
  color: var(--poll-fg);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cg-poll__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-sizing: border-box;
  min-width: 9.5rem;
  min-height: 46px;
  margin-left: auto;
  padding: 0 22px;
  border: 0;
  border-radius: 10px;
  background: var(--poll-accent);
  color: var(--cg-on-accent, oklch(from var(--poll-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-family: inherit;
  font-size: 15px;
  font-weight: 650;
  line-height: 1.2;
  cursor: pointer;
  transition: transform 0.18s ease, background-color 0.2s ease;
}
.cg-poll__button:hover {
  background: color-mix(in oklab, var(--poll-accent) 86%, #000000);
}
.cg-poll__button:active:not([aria-disabled='true']) {
  transform: scale(0.97);
}
.cg-poll__button:focus-visible {
  outline: 2px solid var(--poll-focus);
  outline-offset: 3px;
}
.cg-poll__button[aria-disabled='true'] {
  cursor: progress;
}
.cg-poll__spinner {
  flex: none;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: cg-poll-spin 1s linear infinite;
}
@keyframes cg-poll-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Results */
.cg-poll__results {
  border-radius: 16px;
}
.cg-poll__results:focus-visible {
  outline: 2px solid var(--poll-focus);
  outline-offset: 4px;
}
.cg-poll__bar {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 4px 16px;
  box-sizing: border-box;
  min-height: 54px;
  padding: 10px 16px;
  overflow: hidden;
  isolation: isolate;
  border: 1px solid var(--poll-border);
  border-radius: 16px;
  background: var(--poll-soft);
}
.cg-poll__bar[data-mine] {
  border-color: var(--poll-accent);
}
.cg-poll__fill {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--poll-fill);
  transform: scaleX(var(--poll-p, 0));
  transform-origin: left;
  transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--poll-i, 0) * 70ms);
}
@starting-style {
  .cg-poll__fill {
    transform: scaleX(0);
  }
}
.cg-poll__bar[data-mine] .cg-poll__fill {
  background: var(--poll-fill-mine);
}
.cg-poll__nums {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  white-space: nowrap;
}
.cg-poll__pct {
  color: var(--poll-fg);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.cg-poll__votes {
  color: var(--poll-muted);
  font-size: 13px;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}
.cg-poll__mine {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 5px;
  color: var(--poll-ink);
  font-size: 13px;
  font-weight: 650;
  letter-spacing: 0.02em;
  line-height: 1.3;
}

.cg-poll__empty {
  margin: 0;
  padding: 22px 16px;
  border: 1px dashed var(--poll-border);
  border-radius: 16px;
  color: var(--poll-muted);
  font-size: 14px;
  text-align: center;
}

.cg-poll__sr {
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

@container (max-width: 360px) {
  .cg-poll__bar {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-poll__nums {
    flex-direction: row;
    align-items: baseline;
    gap: 6px;
    text-align: left;
    white-space: normal;
  }
  .cg-poll__note {
    margin-left: 0;
  }
  .cg-poll__button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-poll__option,
  .cg-poll__radio,
  .cg-poll__radio::after,
  .cg-poll__button,
  .cg-poll__fill {
    transition: none;
  }
  .cg-poll__spinner {
    animation: none;
  }
}

@media (forced-colors: active) {
  .cg-poll__card::before {
    display: none;
  }
  .cg-poll__radio {
    appearance: auto;
    width: 20px;
    height: 20px;
  }
  .cg-poll__radio::after {
    display: none;
  }
  .cg-poll__option:has(:checked),
  .cg-poll__bar[data-mine] {
    border: 2px solid Highlight;
  }
  .cg-poll__button {
    border: 1px solid ButtonText;
  }
  .cg-poll__fill {
    forced-color-adjust: none;
    top: auto;
    height: 4px;
    background: Highlight;
  }
  .cg-poll__bar[data-mine] .cg-poll__fill {
    background: Highlight;
  }
}

/* Key: a solid edge that presses down. */
.cg-poll__button,
.cg-poll__button:hover {
  border-color: transparent;
  background: var(--poll-accent);
  color: var(--cg-on-accent, oklch(from var(--poll-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--poll-accent), #000 48%);
}
.cg-poll__button:hover {
  background: color-mix(in oklab, var(--poll-accent), #fff 10%);
}
.cg-poll__button:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--poll-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='poll-card'] {
  --m-a: var(--poll-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='poll-card'][data-theme='light'] {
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
/* Gauge: progress shown as separate ticks. */
[data-mech] [data-m~='gauge'] {
  min-height: 8px;
  border-radius: 2px;
  -webkit-mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
  mask: repeating-linear-gradient(90deg, #000 0 5px, transparent 5px 8px);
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
`;export{e as default};