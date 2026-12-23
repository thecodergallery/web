var e=`.contact-section {
  --cs-bg: var(--cg-bg, #0b0b0c);
  --cs-fg: var(--cg-fg, #f4f4f5);
  --cs-muted: var(--cg-muted, #a3a3ab);
  --cs-line: var(--cg-border, #2f2f35);
  --cs-panel: var(--cg-card, #232328);
  container-type: inline-size;
  background: var(--cs-bg);
  color: var(--cs-fg);
}

.contact-section[data-theme='light'] {
  --cs-bg: var(--cg-bg, #f0f0ef);
  --cs-fg: var(--cg-fg, #101011);
  --cs-muted: var(--cg-muted, #57575c);
  --cs-line: var(--cg-border, #d2d2d1);
  --cs-panel: var(--cg-card, #ffffff);
}

.contact-section__inner {
  display: grid;
  gap: clamp(40px, 6cqi, 72px);
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.contact-section__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--cs-muted);
}

.contact-section__title {
  max-width: 10em;
  margin: 18px 0 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.contact-section__text {
  max-width: 26em;
  margin: 18px 0 0;
  color: var(--cs-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.contact-section__details {
  margin: clamp(32px, 5cqi, 56px) 0 0;
  border-top: 1px solid var(--cs-line);
}

.contact-section__detail {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 20px;
  padding: 18px 0;
  border-bottom: 1px solid var(--cs-line);
}

.contact-section__detail-label {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--cs-muted);
}

.contact-section__detail-value {
  margin: 0;
  font-size: 16px;
}

.contact-section__link {
  display: inline-flex;
  gap: 8px;
  color: inherit;
  text-decoration: none;
  transition: color 0.2s;
}

.contact-section__link span {
  transition: transform 0.25s;
}

.contact-section__link:hover {
  color: var(--cs-accent);
}

.contact-section__link:hover span {
  transform: translate(2px, -2px);
}

.contact-section__panel {
  padding: clamp(24px, 4cqi, 44px);
  border: 1px solid var(--cs-line);
  border-radius: 16px;
  background: var(--cs-panel);
}

.contact-section__form {
  display: grid;
  gap: 26px;
}

.contact-section__topics {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.contact-section__legend {
  width: 100%;
  margin-bottom: 12px;
  padding: 0;
  color: var(--cs-muted);
  font-size: 14px;
}

.contact-section__pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  height: 38px;
  padding: 0 16px;
  border: 1px solid var(--cs-line);
  border-radius: 10px;
  font-size: 14px;
  cursor: pointer;
  user-select: none;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.contact-section__pill:hover {
  border-color: var(--cs-fg);
}

.contact-section__pill[data-on] {
  border-color: var(--cs-accent);
  background: var(--cs-accent);
  color: var(--cg-on-accent, oklch(from var(--cs-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.contact-section__pill:has(:focus-visible) {
  outline: 2px solid var(--cg-focus,var(--cs-fg));
  outline-offset: 3px;
}

.contact-section__radio {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

.contact-section__row {
  display: grid;
  gap: 26px;
}

.contact-section__field {
  position: relative;
  display: block;
  padding-top: 16px;
}

.contact-section__input {
  display: block;
  width: 100%;
  padding: 10px 0 12px;
  border: 0;
  border-bottom: 1px solid var(--cs-line);
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 16px;
  outline: none;
  resize: vertical;
  transition: border-color 0.2s;
}

.contact-section__input:focus {
  outline: 2px solid var(--cg-focus,var(--cs-fg));
  outline-offset: 2px;
  border-bottom-color: var(--cg-focus,var(--cs-fg));
  box-shadow: 0 1px 0 var(--cg-focus,var(--cs-fg));
}

.contact-section__label {
  position: absolute;
  left: 0;
  top: 26px;
  color: var(--cs-muted);
  font-size: 16px;
  pointer-events: none;
  transform-origin: left top;
  transition:
    transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1),
    color 0.2s;
}

.contact-section__input:focus + .contact-section__label,
.contact-section__input:not(:placeholder-shown) + .contact-section__label {
  transform: translateY(-24px) scale(0.8);
}

.contact-section__input:focus + .contact-section__label {
  color: var(--cs-accent);
}

.contact-section__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.contact-section__submit {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  padding: 0 26px;
  border: 0;
  border-radius: 10px;
  background: var(--cs-accent);
  color: var(--cg-on-accent, oklch(from var(--cs-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.contact-section__submit:hover {
  background: var(--cs-accent);
  color: var(--cg-on-accent, oklch(from var(--cs-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.contact-section__submit:focus-visible {
  outline: 2px solid var(--cg-focus,var(--cs-fg));
  outline-offset: 3px;
}

.contact-section__arrow {
  transition: transform 0.25s;
}

.contact-section__submit:hover .contact-section__arrow {
  transform: translateX(3px);
}

.contact-section__spinner {
  display: none;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: cs-spin 0.7s linear infinite;
}

.contact-section__submit[data-state='sending'] {
  cursor: progress;
}

.contact-section__submit[data-state='sending'] .contact-section__spinner {
  display: block;
}

.contact-section__submit[data-state='sending'] .contact-section__arrow {
  display: none;
}

.contact-section__error {
  margin: 0;
  color: #c9c9cc;
  font-size: 14px;
}

.contact-section__done {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: 360px;
  animation: cs-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.contact-section__done-icon {
  width: 60px;
  height: 60px;
  fill: none;
  stroke: var(--cs-accent);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.contact-section__done-icon circle {
  stroke-dasharray: 151;
  stroke-dashoffset: 151;
  animation: cs-draw 0.6s 0.1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.contact-section__done-icon path {
  stroke-dasharray: 34;
  stroke-dashoffset: 34;
  animation: cs-draw 0.4s 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

.contact-section__done-title {
  margin: 24px 0 0;
  font-size: clamp(1.75rem, 3.6cqi, 2.5rem);
  font-weight: 600;
  letter-spacing: -0.03em;
}

.contact-section__done-text {
  max-width: 24em;
  margin: 12px 0 0;
  color: var(--cs-muted);
  line-height: 1.55;
}

.contact-section__again {
  margin-top: 28px;
  padding: 0;
  border: 0;
  border-bottom: 1px solid currentColor;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 15px;
  cursor: pointer;
}

@container (min-width: 820px) {
  .contact-section__inner {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: start;
  }
}

@container (min-width: 560px) {
  .contact-section__row {
    grid-template-columns: 1fr 1fr;
  }
}

@keyframes cs-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes cs-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes cs-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-section__done,
  .contact-section__done-icon circle,
  .contact-section__done-icon path {
    animation: none;
    stroke-dashoffset: 0;
  }
  .contact-section__label {
    transition: none;
  }
}

.contact-section[data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(circle at 6% 21%,#702646,transparent 46%));}
.contact-section h2 {font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif; font-weight: 600;}

/* Key: a solid edge that presses down. */
.contact-section__submit,
.contact-section__submit:hover {
  border-color: transparent;
  background: var(--cs-accent);
  color: var(--cg-on-accent, oklch(from var(--cs-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--cs-accent), #000 48%);
}
.contact-section__submit:hover {
  background: color-mix(in oklab, var(--cs-accent), #fff 10%);
}
.contact-section__submit:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--cs-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='contact-section'] {
  --m-a: var(--cs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='contact-section'][data-theme='light'] {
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
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};