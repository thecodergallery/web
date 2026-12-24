var e=`.sign-in-panel {
  --si-bg: var(--cg-bg, #0b0b0c);
  --si-fg: var(--cg-fg, #f4f4f5);
  --si-muted: var(--cg-muted, #a3a3ab);
  --si-line: var(--cg-border, #2f2f35);
  --si-card: var(--cg-card, #232328);
  --si-field: var(--cg-ink, #101011);
  --si-bad: #e0876a;
  container-type: inline-size;
  background: var(--si-bg);
  color: var(--si-fg);
}

.sign-in-panel[data-theme='light'] {
  --si-bg: var(--cg-bg, #f0f0ef);
  --si-fg: var(--cg-fg, #101011);
  --si-muted: var(--cg-muted, #57575c);
  --si-line: var(--cg-border, #d2d2d1);
  --si-card: var(--cg-card, #ffffff);
  --si-field: #f0f0ef;
  --si-bad: #b5482a;
}

.sign-in-panel__inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(40px, 7cqi, 96px) clamp(16px, 4cqi, 48px);
}

.sign-in-panel__card {
  display: grid;
  border: 1px solid var(--si-line);
  border-radius: 16px;
  background: var(--si-card);
  overflow: hidden;
}

.sign-in-panel__art {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  min-height: 240px;
  padding: clamp(24px, 4cqi, 44px);
  background: var(--si-accent);
  color: var(--cg-on-accent, oklch(from var(--si-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  overflow: hidden;
}

.sign-in-panel__brand {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.sign-in-panel__brand i {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--cg-ink, #101011);
}

.sign-in-panel__shape {
  position: absolute;
  border-radius: 50%;
  background: var(--cg-ink, #101011);
  opacity: 0.08;
  animation: sign-in-panel-float 14s ease-in-out infinite alternate;
}

.sign-in-panel__shape[data-n='1'] {
  width: 70%;
  aspect-ratio: 1;
  right: -24%;
  top: -18%;
}

.sign-in-panel__shape[data-n='2'] {
  width: 36%;
  aspect-ratio: 1;
  right: 18%;
  top: 34%;
  opacity: 0.1;
  animation-duration: 10s;
  animation-direction: alternate-reverse;
}

@keyframes sign-in-panel-float {
  to {
    transform: translate(-6%, 8%) scale(1.06);
  }
}

.sign-in-panel__quote {
  position: relative;
  z-index: 1;
  margin: 0;
  animation: sign-in-panel-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.sign-in-panel__quote-text {
  margin: 0;
  font-size: clamp(1.25rem, 2.6cqi, 1.9rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.sign-in-panel__quote-by {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 18px;
  font-size: 14px;
}

.sign-in-panel__quote-by span {
  opacity: 0.9;
}

.sign-in-panel__dots {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 6px;
}

.sign-in-panel__dots i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cg-ink, #101011);
  opacity: 0.25;
  transition:
    width 0.4s,
    opacity 0.4s;
}

.sign-in-panel__dots i[data-on] {
  width: 22px;
  opacity: 0.9;
}

.sign-in-panel__panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 22px;
  padding: clamp(24px, 5cqi, 56px);
}

.sign-in-panel__switch {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 4px;
  border: 1px solid var(--si-line);
  border-radius: 10px;
}

.sign-in-panel__thumb {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc(50% - 4px);
  border-radius: 10px;
  background: var(--si-fg);
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.sign-in-panel__switch[data-mode='signup'] .sign-in-panel__thumb {
  transform: translateX(100%);
}

.sign-in-panel__tab {
  position: relative;
  z-index: 1;
  padding: 10px 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--si-muted);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.3s;
}

.sign-in-panel__tab[aria-pressed='true'] {
  color: var(--si-bg);
}

.sign-in-panel__title {
  margin: 0;
  font-size: clamp(1.8rem, 3.6cqi, 2.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.04em;
  animation: sign-in-panel-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes sign-in-panel-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.sign-in-panel__providers {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 10px;
}

.sign-in-panel__provider {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid var(--si-line);
  border-radius: 16px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition:
    border-color 0.2s,
    transform 0.2s;
}

.sign-in-panel__provider:hover {
  border-color: var(--si-fg);
  transform: translateY(-1px);
}

.sign-in-panel__provider svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sign-in-panel__provider-letter {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--si-fg);
  color: var(--si-card);
  font-size: 13px;
  font-weight: 700;
}

.sign-in-panel__or {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--si-muted);
  font-size: 13px;
}

.sign-in-panel__or::before,
.sign-in-panel__or::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--si-line);
}

.sign-in-panel__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.sign-in-panel__collapse {
  display: grid;
  grid-template-rows: 0fr;
  margin-bottom: -14px;
  opacity: 0;
  transition:
    grid-template-rows 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
    margin-bottom 0.4s,
    opacity 0.3s;
}

.sign-in-panel__collapse[data-open] {
  grid-template-rows: 1fr;
  margin-bottom: 0;
  opacity: 1;
}

.sign-in-panel__collapse-inner {
  min-height: 0;
  overflow: hidden;
}

.sign-in-panel__field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sign-in-panel__label-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
}

.sign-in-panel__label {
  font-size: 14px;
  font-weight: 500;
}

.sign-in-panel__forgot,
.sign-in-panel__fine-link {
  color: var(--si-muted);
  font-size: 13px;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.sign-in-panel__forgot:hover,
.sign-in-panel__fine-link:hover {
  color: var(--si-fg);
}

.sign-in-panel__password {
  position: relative;
  display: flex;
}

.sign-in-panel__input {
  width: 100%;
  padding: 13px 16px;
  border: 1px solid var(--si-line);
  border-radius: 16px;
  background: var(--si-field);
  color: inherit;
  font: inherit;
  font-size: 16px;
  outline: none;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.sign-in-panel__input::placeholder {
  color: var(--si-muted);
}

.sign-in-panel__input:focus {
  border-color: var(--si-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--si-accent) 28%, transparent);
}

.sign-in-panel__password .sign-in-panel__input {
  padding-right: 50px;
}

.sign-in-panel__eye {
  position: absolute;
  top: 50%;
  right: 8px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--si-muted);
  cursor: pointer;
  transform: translateY(-50%);
}

.sign-in-panel__eye:hover {
  color: var(--si-fg);
}

.sign-in-panel__eye svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sign-in-panel__error {
  min-height: 0;
  margin: -4px 0 0;
  color: var(--si-bad);
  font-size: 14px;
}

.sign-in-panel__error:empty {
  display: none;
}

.sign-in-panel__error[data-on] {
  animation: sign-in-panel-in 0.3s;
}

.sign-in-panel__submit {
  display: grid;
  place-items: center;
  height: 50px;
  margin-top: 4px;
  border: 0;
  border-radius: 16px;
  background: var(--si-accent);
  color: var(--cg-on-accent, oklch(from var(--si-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.sign-in-panel__submit:hover {
  transform: translateY(-1px);
}

.sign-in-panel__submit[data-sending] {
  cursor: progress;
}

.sign-in-panel__submit:focus-visible,
.sign-in-panel__provider:focus-visible,
.sign-in-panel__tab:focus-visible,
.sign-in-panel__eye:focus-visible {
  outline: 2px solid var(--si-fg);
  outline-offset: 2px;
}

.sign-in-panel__spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(16, 16, 17, 0.25);
  border-top-color: var(--cg-ink, #101011);
  border-radius: 50%;
  animation: sign-in-panel-spin 0.7s linear infinite;
}

@keyframes sign-in-panel-spin {
  to {
    transform: rotate(360deg);
  }
}

.sign-in-panel__fine {
  margin: 0;
  color: var(--si-muted);
  font-size: 13px;
  text-align: center;
}

.sign-in-panel__done {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.sign-in-panel__done-icon {
  width: 56px;
  height: 56px;
  fill: none;
  stroke: var(--si-accent);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sign-in-panel__done-icon circle {
  stroke-dasharray: 151;
  stroke-dashoffset: 151;
  animation: sign-in-panel-draw 0.6s 0.1s forwards;
}

.sign-in-panel__done-icon path {
  stroke-dasharray: 36;
  stroke-dashoffset: 36;
  animation: sign-in-panel-draw 0.35s 0.6s forwards;
}

@keyframes sign-in-panel-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.sign-in-panel__sub {
  max-width: 24em;
  margin: 0;
  color: var(--si-muted);
  font-size: 16px;
  line-height: 1.5;
}

.sign-in-panel__text-button {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--si-fg);
  text-decoration: underline;
  text-underline-offset: 4px;
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

@container (min-width: 780px) {
  .sign-in-panel__card {
    grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
    min-height: 600px;
  }

  .sign-in-panel__art {
    min-height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sign-in-panel__shape,
  .sign-in-panel__quote,
  .sign-in-panel__title,
  .sign-in-panel__error[data-on] {
    animation: none;
  }

  .sign-in-panel__thumb,
  .sign-in-panel__collapse {
    transition: none;
  }

  .sign-in-panel__done-icon circle,
  .sign-in-panel__done-icon path {
    animation: none;
    stroke-dashoffset: 0;
  }
}

.sign-in-panel[data-theme='light'] {--si-field: #f7f6fc; background-image: var(--cg-decoration, linear-gradient(120deg,#ffebfa,transparent));}
.sign-in-panel[data-theme='light'] > div > div {box-shadow: 0 6px 0 rgb(0 0 0 / 0.32);}

/* Key: a solid edge that presses down. */
.sign-in-panel__submit,
.sign-in-panel__submit:hover {
  border-color: transparent;
  background: var(--si-accent);
  color: var(--cg-on-accent, oklch(from var(--si-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--si-accent), #000 48%);
}
.sign-in-panel__submit:hover {
  background: color-mix(in oklab, var(--si-accent), #fff 10%);
}
.sign-in-panel__submit:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--si-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='sign-in-panel'] {
  --m-a: var(--si-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='sign-in-panel'][data-theme='light'] {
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
[data-mech] [data-m~='gone'] {
  display: none;
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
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
/* The password is a lock: each character lifts a pin and the eighth draws the bolt. */
[data-mech='sign-in-panel'] [data-m~='pins'] {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr)) 52px;
  gap: 5px;
  height: 34px;
  margin-top: 10px;
  padding: 5px;
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-well);
}
[data-mech='sign-in-panel'] [data-m~='pins'] > * {
  overflow: hidden;
  border-radius: 4px;
  background: color-mix(in oklab, var(--m-face), #000 25%);
}
[data-mech='sign-in-panel'] [data-m~='pins'] > *::after {
  content: '';
  display: block;
  height: 100%;
  border-radius: 4px;
  background: color-mix(in oklab, var(--m-face), var(--m-ink) 34%);
  transform: translateY(72%);
  transition: transform 0.28s var(--m-snap), background-color 0.2s;
}
[data-mech='sign-in-panel'] [data-m~='pins'] > [data-up]::after {
  background: var(--m-a);
  transform: none;
}
[data-mech='sign-in-panel'] [data-m~='pins'] > b::after {
  height: 40%;
  margin-top: 7px;
  background: var(--m-ink);
  transform: none;
  transition-duration: 0.4s;
}
[data-mech='sign-in-panel'] [data-m~='pins'][data-open] > b::after {
  transform: translateX(74%);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech='sign-in-panel'] [data-m~='pins'] > *::after {
    transition: none;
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
/* Fields show the same ring as the buttons. */
[data-mech='sign-in-panel'] input:focus-visible {
  outline: 2px solid var(--cg-focus, var(--si-fg));
  outline-offset: 2px;
}
[data-mech='sign-in-panel'][data-held] aside * {
  animation-play-state: paused !important;
}
`;export{e as default};