var e=`.wordmark-footer {
  --wf-bg: var(--cg-bg, #0b0b0c);
  --wf-fg: var(--cg-fg, #f4f4f5);
  --wf-muted: var(--cg-muted, #a3a3ab);
  --wf-line: var(--cg-border, #2f2f35);
  container-type: inline-size;
  overflow: hidden;
  background: var(--wf-bg);
  color: var(--wf-fg);
}

.wordmark-footer[data-theme='light'] {
  --wf-bg: var(--cg-bg, #f0f0ef);
  --wf-fg: var(--cg-fg, #101011);
  --wf-muted: var(--cg-muted, #57575c);
  --wf-line: var(--cg-border, #d2d2d1);
}

.wordmark-footer__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: clamp(56px, 8cqi, 100px) var(--cg-section-x, clamp(20px, 5cqi, 56px)) 0;
}

.wordmark-footer__top {
  display: grid;
  gap: 44px;
}

@container (min-width: 720px) {
  .wordmark-footer__top {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
  }
}

.wordmark-footer__tagline {
  max-width: 22em;
  margin: 0;
  font-size: clamp(1.25rem, 2.2cqi, 1.625rem);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.015em;
  text-wrap: balance;
}

.wordmark-footer__cols {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 32px 24px;
}

.wordmark-footer__col-title {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--wf-muted);
}

.wordmark-footer__col ul {
  display: grid;
  gap: 10px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.wordmark-footer a {
  color: inherit;
  font-size: 15px;
  text-decoration: none;
  transition: color 0.2s;
}

.wordmark-footer a:hover {
  color: var(--wf-accent);
}

.wordmark-footer a:focus-visible {
  outline: 2px solid var(--cg-focus,var(--wf-fg));
  outline-offset: 3px;
  border-radius: 3px;
}

.wordmark-footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  margin-top: clamp(44px, 6cqi, 72px);
  padding-top: 22px;
  border-top: 1px solid var(--wf-line);
  color: var(--wf-muted);
  font-size: 13px;
}

.wordmark-footer__links {
  display: flex;
  gap: 20px;
}

.wordmark-footer__links a {
  font-size: 13px;
}

/* the giant word: JS sets the exact size, this is the first guess */
.wordmark-footer__word {
  margin: clamp(12px, 2cqi, 28px) clamp(12px, 2.5cqi, 36px) 0;
  font-size: min(calc((100cqi - 5cqi) / (var(--wf-n) * 0.58)), max(32cqi, 160px));
  font-weight: 700;
  line-height: 0.78;
  letter-spacing: -0.055em;
  white-space: nowrap;
  user-select: none;
  touch-action: pan-y;
}

.wordmark-footer__ink {
  /* Tall letters reach over the row above: they must not take its clicks. */
  pointer-events: none;
  display: inline-flex;
  padding-top: 0.14em;
}

.wordmark-footer__word [data-wf-letter] {
  display: inline-block;
  color: color-mix(in srgb, var(--wf-accent) var(--wf-t, 0%), var(--wf-fg));
  transform: translateY(calc(var(--wf-up, 0) * -1em));
  will-change: transform;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='wordmark-footer'] {
  --m-a: var(--wf-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='wordmark-footer'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='wordmark-footer'] [data-wf-letter] {
  transform-origin: bottom;
  animation: m-stand 0.7s var(--m-snap) backwards;
}
[data-mech='wordmark-footer'] [data-wf-letter]:nth-child(2n) {
  animation-delay: 0.08s;
}
[data-mech='wordmark-footer'] [data-wf-letter]:nth-child(3n) {
  animation-delay: 0.16s;
}
@keyframes m-stand {
  from {
    transform: perspective(900px) rotateX(-88deg);
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech='wordmark-footer'] [data-wf-letter] {
    animation: none;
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