var e=`.before-after {
  --ba-bg: var(--cg-bg, #0b0b0c);
  --ba-fg: var(--cg-fg, #f4f4f5);
  --ba-muted: var(--cg-muted, #a3a3ab);
  --ba-line: var(--cg-border, #2f2f35);
  container-type: inline-size;
  background: var(--ba-bg);
  color: var(--ba-fg);
}

.before-after[data-theme='light'] {
  --ba-bg: var(--cg-bg, #f0f0ef);
  --ba-fg: var(--cg-fg, #101011);
  --ba-muted: var(--cg-muted, #57575c);
  --ba-line: var(--cg-border, #d2d2d1);
}

.before-after__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.before-after__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  margin-bottom: clamp(32px, 5cqi, 56px);
  text-align: center;
}

.before-after__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--ba-muted);
}

.before-after__title {
  max-width: 14em;
  margin: 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.before-after__text {
  max-width: 30em;
  margin: 0;
  color: var(--ba-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.before-after__frame {
  position: relative;
  container-type: inline-size;
  aspect-ratio: 4 / 5;
  border: 1px solid var(--ba-line);
  border-radius: 16px;
  overflow: hidden;
  cursor: ew-resize;
  user-select: none;
  touch-action: pan-y;
}

.before-after__layer {
  position: absolute;
  inset: 0;
}

.before-after__layer[data-before] {
  clip-path: inset(0 calc(100% - var(--pos)) 0 0);
}

.before-after__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  pointer-events: none;
}

.before-after__label {
  position: absolute;
  bottom: 16px;
  padding: 6px 12px;
  border-radius: 10px;
  background: rgba(16, 16, 17, 0.72);
  color: var(--cg-paper, #f4f4f5);
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  pointer-events: none;
  transition: opacity 0.2s;
}

.before-after__label[data-side='before'] {
  left: 16px;
}

.before-after__label[data-side='after'] {
  right: 16px;
}

.before-after__label[data-hide] {
  opacity: 0;
}

.before-after__divider {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--pos);
  width: 2px;
  margin-left: -1px;
  background: var(--ba-accent);
}

.before-after__handle {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--ba-accent);
  color: var(--cg-on-accent, oklch(from var(--ba-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  cursor: ew-resize;
  transform: translate(-50%, -50%);
  transition: transform 0.2s;
}

.before-after__frame[data-dragging] .before-after__handle {
  transform: translate(-50%, -50%) scale(1.12);
}

.before-after__handle:focus-visible {
  outline: 2px solid var(--cg-focus,var(--cg-ink,#101011)); box-shadow:0 0 0 6px #fff;
  outline-offset: 3px;
}

.before-after__handle svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.before-after__changes {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px 28px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
}

.before-after__change {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
}

.before-after__tick {
  flex: none;
  width: 22px;
  height: 22px;
  padding: 3px;
  border-radius: 50%;
  background: var(--ba-accent);
  fill: none;
  stroke: var(--cg-ink, #101011);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* The drawn old site */
.before-after__old {
  height: 100%;
  background: #ffffff;
  color: #000000;
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 3.2cqi;
  overflow: hidden;
}

.before-after__old-banner {
  padding: 4cqi 3cqi;
  background: #1f3f9a;
  color: #ffff66;
  font-size: 5.4cqi;
  font-weight: 700;
  text-align: center;
}

.before-after__old-links {
  padding: 1.6cqi 2cqi;
  background: #c8c8c8;
  color: #0000ee;
  font-size: 2.8cqi;
  text-align: center;
}

.before-after__old-body {
  display: flex;
  flex-direction: column;
  gap: 3cqi;
  padding: 4cqi;
}

.before-after__old-photo {
  display: grid;
  place-items: center;
  height: 30cqi;
  border: 2px dashed #888888;
  background: #e5e5e5;
  color: #666666;
}

.before-after__old-copy p {
  margin: 0 0 2.4cqi;
  line-height: 1.3;
}

.before-after__old-copy .before-after__old-call {
  color: #cc0000;
  font-weight: 700;
  font-size: 4cqi;
  text-align: center;
}

.before-after__old-foot {
  padding: 2cqi;
  color: #777777;
  font-size: 2.2cqi;
  text-align: center;
}

/* The drawn redesign */
.before-after__new {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #1b1b1f;
  color: var(--cg-paper, #f4f4f5);
  font-family: inherit;
  overflow: hidden;
}

.before-after__new-nav {
  display: flex;
  align-items: center;
  gap: 4cqi;
  padding: 4cqi 5cqi;
  font-size: 2.8cqi;
}

.before-after__new-nav b {
  margin-right: auto;
  font-size: 3.6cqi;
  letter-spacing: -0.03em;
}

.before-after__new-nav span {
  display: none;
  opacity: 0.6;
}

.before-after__new-nav em,
.before-after__new-copy em {
  padding: 1.6cqi 3.4cqi;
  border-radius: 10px;
  background: var(--ba-accent);
  color: var(--cg-on-accent, oklch(from var(--ba-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-style: normal;
  font-weight: 600;
}

.before-after__new-hero {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6cqi;
  padding: 4cqi 5cqi 6cqi;
}

.before-after__new-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3cqi;
}

.before-after__new-chip {
  padding: 1.2cqi 2.6cqi;
  border: 1px solid rgba(244,  244,  245, 0.2);
  border-radius: 10px;
  font-size: 2.6cqi;
}

.before-after__new-copy strong {
  font-size: 9cqi;
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.05em;
}

.before-after__new-copy p {
  max-width: 24em;
  margin: 0;
  opacity: 0.65;
  font-size: 3.2cqi;
  line-height: 1.4;
}

.before-after__new-copy em {
  font-size: 3cqi;
}

.before-after__new-art {
  position: relative;
  flex: 1;
  min-height: 24cqi;
  border-radius: 4cqi;
  background: var(--ba-accent);
  overflow: hidden;
}

.before-after__new-art i {
  position: absolute;
  border-radius: 50%;
  background: var(--cg-ink, #101011);
  opacity: 0.12;
}

.before-after__new-art i:first-child {
  width: 60%;
  aspect-ratio: 1;
  right: -12%;
  bottom: -30%;
}

.before-after__new-art i:last-child {
  width: 28%;
  aspect-ratio: 1;
  left: 10%;
  top: 14%;
  opacity: 0.2;
}

@container (min-width: 640px) {
  .before-after__frame {
    aspect-ratio: 16 / 10;
  }

  .before-after__old {
    font-size: 1.7cqi;
  }

  .before-after__old-banner {
    padding: 2.2cqi;
    font-size: 3.2cqi;
  }

  .before-after__old-links {
    padding: 0.9cqi;
    font-size: 1.6cqi;
  }

  .before-after__old-body {
    flex-direction: row;
    gap: 2.4cqi;
    padding: 2.4cqi 3cqi;
  }

  .before-after__old-photo {
    flex: none;
    width: 34%;
    height: 20cqi;
  }

  .before-after__old-copy p {
    margin-bottom: 1.4cqi;
  }

  .before-after__old-copy .before-after__old-call {
    font-size: 2.4cqi;
  }

  .before-after__old-foot {
    font-size: 1.3cqi;
  }

  .before-after__new-nav {
    gap: 2.6cqi;
    padding: 2.4cqi 3.4cqi;
    font-size: 1.5cqi;
  }

  .before-after__new-nav b {
    font-size: 2cqi;
  }

  .before-after__new-nav span {
    display: inline;
  }

  .before-after__new-nav em,
  .before-after__new-copy em {
    padding: 0.9cqi 2cqi;
  }

  .before-after__new-hero {
    flex-direction: row;
    align-items: stretch;
    gap: 3.4cqi;
    padding: 2.4cqi 3.4cqi 3.4cqi;
  }

  .before-after__new-copy {
    flex: 1;
    justify-content: center;
    gap: 1.8cqi;
  }

  .before-after__new-chip {
    padding: 0.6cqi 1.4cqi;
    font-size: 1.3cqi;
  }

  .before-after__new-copy strong {
    font-size: 5.6cqi;
  }

  .before-after__new-copy p {
    font-size: 1.7cqi;
  }

  .before-after__new-copy em {
    font-size: 1.6cqi;
  }

  .before-after__new-art {
    flex: 0.9;
    border-radius: 2cqi;
  }
}

@media (prefers-reduced-motion: reduce) {
  .before-after__handle,
  .before-after__label {
    transition: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='before-after-slider'] {
  --m-a: var(--ba-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='before-after-slider'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Grip: ridges for the thumb. */
[data-mech] [data-m~='grip'] {
  background-image: repeating-linear-gradient(90deg, transparent 0 3px, rgb(0 0 0 / 0.28) 3px 5px);
  background-position: center;
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
[data-mech='before-after-slider'] [data-m~='knurl'] {
  border-radius: 10px;
  box-shadow: 0 4px 0 color-mix(in oklab, var(--m-a), #000 48%);
}
[data-mech='before-after-slider'] [data-dragging] [data-m~='knurl'] {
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
`;export{e as default};