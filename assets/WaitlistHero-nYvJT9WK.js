var e=`/* WaitlistHero — particle hero. Colours: your props, then --cg-* theme variables, then the preset. */
.cg-wl {
  --wl-c1: var(--wl-c1-prop, var(--cg-accent, var(--wl-c1-preset, #ff5a1f)));
  --wl-c2: var(--wl-c2-prop, var(--wl-c2-preset, #ffc400));
  --wl-bg: var(--wl-bg-prop, var(--cg-bg, var(--wl-bg-preset, #0b0b0c)));
  --wl-on: var(--cg-on-accent, oklch(from var(--wl-c1) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --wl-focus: var(--cg-focus, var(--wl-c1));
  --wl-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --wl-spring: cubic-bezier(0.3, 1.5, 0.5, 1);
  position: relative;
  isolation: isolate;
  overflow: clip;
  container-type: inline-size;
  display: grid;
  box-sizing: border-box;
  width: 100%;
  min-height: clamp(620px, 100svh, 940px);
  background: var(--wl-bg);
  color: var(--wl-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}
.cg-wl[data-theme='dark'] {
  --wl-fg: var(--cg-fg, #f4f4f5);
  --wl-muted: var(--cg-muted, #a3a3ab);
  --wl-line: color-mix(in oklab, var(--wl-fg) 16%, transparent);
  --wl-error: #ff8f85;
  --wl-glass: color-mix(in oklab, var(--wl-bg) 55%, transparent);
  --wl-shade: 0 22px 60px -26px rgb(0 0 0 / 0.85);
}
.cg-wl[data-theme='light'] {
  --wl-fg: var(--cg-fg, #101011);
  --wl-muted: var(--cg-muted, #57575c);
  --wl-line: color-mix(in oklab, var(--wl-fg) 18%, transparent);
  --wl-error: #b3261e;
  --wl-glass: color-mix(in oklab, var(--wl-bg) 62%, transparent);
  --wl-shade: 0 22px 60px -30px rgb(30 30 40 / 0.35);
}
.cg-wl *,
.cg-wl *::before,
.cg-wl *::after {
  box-sizing: border-box;
}

/* ---- the particle stage ---- */
.cg-wl__stage {
  position: absolute;
  inset: 0;
  z-index: 0;
}
.cg-wl__canvas {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}
.cg-wl__canvas[hidden] {
  display: none;
}
/* Before the renderer starts (and without JavaScript): a still dotted cloud in CSS. */
.cg-wl__still {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 36% 42% at 60% 50%, color-mix(in oklab, var(--wl-c2) 16%, transparent), transparent 70%),
    radial-gradient(circle, color-mix(in oklab, var(--wl-c1) 75%, transparent) 0 1px, transparent 1.6px) 0 0 / 12px 12px;
  -webkit-mask: radial-gradient(ellipse 34% 40% at 60% 50%, #000 15%, transparent 78%);
  mask: radial-gradient(ellipse 34% 40% at 60% 50%, #000 15%, transparent 78%);
  transition: opacity 0.9s var(--wl-ease);
}
.cg-wl[data-renderer='webgl'] .cg-wl__still,
.cg-wl[data-renderer='canvas'] .cg-wl__still {
  opacity: 0;
}

/* ---- layout: copy top left, form docked bottom centre, the effect in between ---- */
.cg-wl__frame {
  position: relative;
  z-index: 1;
  display: grid;
  grid-area: 1 / 1;
  grid-template-rows: auto 1fr auto;
  gap: 24px;
  padding: clamp(28px, 5cqi, 64px) clamp(20px, 5.5cqi, 80px) clamp(24px, 4cqi, 52px);
}
.cg-wl__copy {
  position: relative;
  align-self: start;
  max-width: min(36rem, 100%);
}
/* A soft pool of background colour keeps the copy readable when particles drift behind it. */
.cg-wl__dock {
  position: relative;
}
.cg-wl__copy::before,
.cg-wl__dock::before {
  content: '';
  position: absolute;
  inset: -18% -22% -22% -30%;
  z-index: -1;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--wl-bg) 72%, transparent), transparent);
  pointer-events: none;
}
.cg-wl__dock::before {
  inset: -34% -14% -26%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--wl-bg) 86%, transparent) 55%, transparent);
}
.cg-wl__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  margin: 0;
  color: var(--wl-muted);
  font-size: 0.75rem;
  font-weight: 500;
}
.cg-wl__eyebrow::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--wl-c2);
  box-shadow: none;
}
.cg-wl__title {
  margin: 0.45em 0 0;
  max-width: 12ch;
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: clamp(2.05rem, 1.1rem + 4.3cqi, 4.75rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.042em;
  text-wrap: balance;
  overflow-wrap: normal;
  word-break: normal;
  hyphens: manual;
}
.cg-wl__text {
  margin: 1.1em 0 0;
  max-width: 34ch;
  color: var(--wl-muted);
  font-size: clamp(0.95rem, 0.88rem + 0.3cqi, 1.08rem);
  line-height: 1.55;
  text-wrap: pretty;
}
.cg-wl__text,
.cg-wl__title {
  transition: opacity 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.9s cubic-bezier(0.3, 1.5, 0.5, 1);
}
/* After joining, the number is the hero: the copy steps back so it never sits on top. */
.cg-wl[data-state='success'] .cg-wl__text {
  opacity: 0;
  transform: translateY(-8px);
}
.cg-wl[data-state='success'] .cg-wl__title {
  opacity: 0.38;
}
.cg-wl[data-theme='dark'][data-decoration='default'] .cg-wl__copy {
  text-shadow: 0 1px 28px var(--wl-bg), 0 0 2px var(--wl-bg);
}

.cg-wl__dock {
  align-self: end;
  justify-self: center;
  width: min(100%, 31rem);
  text-align: center;
}
.cg-wl__faces {
  display: grid;
}
.cg-wl__face {
  grid-area: 1 / 1;
  min-width: 0;
  transition:
    opacity 0.55s var(--wl-ease),
    transform 0.8s var(--wl-spring),
    filter 0.55s var(--wl-ease),
    visibility 0s linear 0s;
}
.cg-wl__face--done {
  align-self: end;
  opacity: 0;
  visibility: hidden;
  transform: translateY(16px) scale(0.98);
  filter: blur(6px);
}
.cg-wl[data-state='success'] .cg-wl__face--form {
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px) scale(0.96);
  filter: blur(8px);
  transition-property: opacity, transform, filter, visibility;
  transition-delay: 0s, 0s, 0s, 0.55s;
}
.cg-wl[data-state='success'] .cg-wl__face--done {
  opacity: 1;
  visibility: visible;
  transform: none;
  filter: none;
  /* Visible at once so focus can land on the heading; the fade waits for the particles. */
  transition-delay: 0.9s, 0.9s, 0.9s, 0s;
}

/* ---- the form ---- */
.cg-wl__label {
  display: block;
  margin: 0 0 0.55rem 1.25rem;
  color: var(--wl-muted);
  font-size: 0.72rem;
  font-weight: 500;
  text-align: left;
}
.cg-wl__pill {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  border: 1px solid var(--wl-line);
  border-radius: 10px;
  background: var(--wl-glass);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  backdrop-filter: blur(18px) saturate(150%);
  box-shadow:
    inset 0 1px 0 color-mix(in oklab, var(--wl-fg) 9%, transparent),
    var(--wl-shade);
  transition:
    border-color 0.3s var(--wl-ease),
    box-shadow 0.3s var(--wl-ease);
}
.cg-wl__pill:focus-within {
  border-color: color-mix(in oklab, var(--wl-focus) 70%, transparent);
  box-shadow:
    0 0 0 4px color-mix(in oklab, var(--wl-focus) 22%, transparent),
    var(--wl-shade);
}
.cg-wl__pill[data-problem] {
  border-color: var(--wl-error);
}
.cg-wl__input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 0.78rem 0.4rem 0.78rem 1.15rem;
  border: 0;
  background: transparent;
  color: var(--wl-fg);
  font: inherit;
  font-size: 1rem;
  outline: none;
}
.cg-wl__input::placeholder {
  color: color-mix(in oklab, var(--wl-muted) 85%, transparent);
}
.cg-wl__button {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  padding: 0.82rem 1.3rem;
  border: 0;
  border-radius: 10px;
  background: var(--wl-c1);
  color: var(--wl-on);
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  box-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
  transition:
    transform 0.5s var(--wl-spring),
    box-shadow 0.4s var(--wl-ease);
}
.cg-wl__button:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
}
.cg-wl__button:active {
  transform: scale(0.97);
  transition-duration: 0.12s;
}
.cg-wl__button:focus-visible,
.cg-wl__again:focus-visible,
.cg-wl__done-title:focus-visible {
  outline: 2px solid var(--wl-focus);
  outline-offset: 3px;
}
.cg-wl__button[data-busy] {
  cursor: progress;
}
.cg-wl__spin {
  display: none;
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: cg-wl-spin 0.8s linear infinite;
}
.cg-wl__button[data-busy] .cg-wl__spin {
  display: block;
}
@keyframes cg-wl-spin {
  to {
    transform: rotate(1turn);
  }
}
.cg-wl__msg {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.45em;
  min-height: 1.4em;
  margin: 0.75rem 0 0;
  color: var(--wl-muted);
  font-size: 0.84rem;
  line-height: 1.4;
}
.cg-wl__msg[data-problem] {
  color: var(--wl-error);
}
.cg-wl__bang {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 1.15em;
  height: 1.15em;
  border: 1.5px solid currentColor;
  border-radius: 50%;
  font-size: 0.8em;
  font-weight: 700;
}
.cg-wl__points {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem 1.25rem;
  margin: 1.1rem 0 0;
  padding: 0;
  list-style: none;
  color: var(--wl-muted);
  font-size: 0.78rem;
}
.cg-wl__points li {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
}
.cg-wl__points li::before {
  content: '';
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--wl-c2);
}

/* ---- after joining: the particles form the number, this explains it ---- */
.cg-wl__kicker {
  margin: 0;
  color: var(--wl-c2);
  font-size: 0.72rem;
  font-weight: 600;
}
.cg-wl__done-title {
  margin: 0.45rem 0 0;
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-size: 1.3rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  outline: none;
}
.cg-wl__sr {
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
.cg-wl__for {
  margin: 0.4rem 0 0;
  color: var(--wl-muted);
  font-size: 0.9rem;
  overflow-wrap: anywhere;
}
.cg-wl__for strong {
  color: var(--wl-fg);
  font-weight: 500;
}
.cg-wl__ticket-text {
  max-width: 36ch;
  margin: 0.35rem auto 0;
  color: var(--wl-muted);
  font-size: 0.88rem;
  line-height: 1.5;
}
.cg-wl__after {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.6rem 1rem;
  margin-top: 1rem;
}
.cg-wl__sample {
  padding: 0.3em 0.75em;
  border: 1px solid var(--wl-line);
  border-radius: 10px;
  color: var(--wl-muted);
  font-size: 0.7rem;
}
.cg-wl__again {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 0.2em;
  border: 0;
  background: none;
  color: var(--wl-fg);
  font: inherit;
  font-size: 0.88rem;
  text-decoration: underline;
  text-decoration-color: color-mix(in oklab, var(--wl-fg) 40%, transparent);
  text-underline-offset: 0.25em;
  cursor: pointer;
}

/* ---- small screens ---- */
@container (max-width: 640px) {
  .cg-wl__frame {
    gap: 16px;
  }
  .cg-wl__title {
    max-width: 14ch;
  }
  .cg-wl__text {
    font-size: 0.95rem;
  }
}
@container (max-width: 400px) {
  .cg-wl__pill {
    flex-direction: column;
    align-items: stretch;
    border-radius: 16px;
  }
  .cg-wl__input {
    padding: 0.75rem 0.9rem;
    text-align: center;
  }
  .cg-wl__button {
    border-radius: 16px;
  }
  .cg-wl__label {
    margin-left: 0;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  /* Reduced motion: the particles render one still frame and the page changes state without movement. */
  .cg-wl,
  .cg-wl *,
  .cg-wl *::before,
  .cg-wl *::after {
    transition: none !important;
  }
  .cg-wl__spin {
    animation: none;
    border-style: dotted;
    border-right-color: currentColor;
  }
}
@media (forced-colors: active) {
  .cg-wl__pill,
  .cg-wl__button {
    border: 1px solid CanvasText;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='waitlist-hero'] {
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
[data-mech='waitlist-hero'][data-theme='light'] {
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
[data-mech='waitlist-hero'] [data-m~='key'][data-main] {
  border-color: transparent;
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='waitlist-hero'] [data-m~='key'][data-main]:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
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
/* The particles draw the number. A narrow screen has too few of them to read, so there it is printed as well. */
.cg-wl-number {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
@container (max-width: 640px) {
  .cg-wl-number {
    position: static;
    display: block;
    width: auto;
    height: auto;
    margin: 0.2rem 0 0;
    overflow: visible;
    clip-path: none;
    font-size: 2rem;
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
  }
}
`;export{e as default};