var e=`/* dark theme: an accent card with ink lines; light theme: an ink card with accent lines */
.contour-cta {
  --cc-bg: var(--cg-bg, #151b12);
  --cc-card: var(--cg-card, var(--cc-accent));
  --cc-ink: var(--cg-ink, #121210);
  --cc-lines: var(--cg-ink, #121210);
  container-type: inline-size;
  /* % resolves against the parent width; cqi here would read an outer container */
  padding: clamp(16px, 4%, 48px);
  background: var(--cc-bg);
}

.contour-cta[data-theme='light'] {
  --cc-bg: var(--cg-bg, #f4f1ea);
  --cc-card: var(--cg-card, #121210);
  --cc-ink: var(--cg-paper, #ece8df);
  --cc-lines: var(--cc-accent);
}

.contour-cta__card {
  position: relative;
  isolation: isolate;
  display: grid;
  gap: 36px;
  align-content: center;
  max-width: 1240px;
  min-height: clamp(360px, 42cqi, 500px);
  margin: 0 auto;
  padding: clamp(32px, 7cqi, 88px);
  overflow: hidden;
  border-radius: clamp(20px, 3cqi, 32px);
  background: var(--cc-card);
  color: var(--cc-ink);
}

@container (min-width: 760px) {
  .contour-cta__card {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
  }
}

.contour-cta__canvas {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.contour-cta__eyebrow {
  display: inline-block;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.7;
}

.contour-cta__title {
  max-width: 12ch;
  margin: 18px 0 0;
  font-size: clamp(2.5rem, 7.4cqi, 5.5rem);
  font-weight: 600;
  line-height: 0.95;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.contour-cta__text {
  max-width: 30em;
  margin: 22px 0 0;
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);
  line-height: 1.55;
  opacity: 0.78;
}

.contour-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.contour-cta__btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 54px;
  padding: 0 26px;
  border: 1px solid transparent;
  border-radius: 999px;
  color: inherit;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.contour-cta__btn--primary {
  background: var(--cc-ink);
  color: var(--cc-card);
}

.contour-cta__btn--primary:hover {
  border-color: var(--cc-ink);
  background: var(--cc-card);
  color: var(--cc-ink);
}

.contour-cta__btn--ghost {
  border-color: currentColor;
  background: var(--cc-card);
}

.contour-cta__btn--ghost:hover {
  background: var(--cc-ink);
  color: var(--cc-card);
}

.contour-cta__btn:focus-visible {
  outline: 2px solid var(--cc-ink);
  outline-offset: 3px;
}

.contour-cta__arrow {
  transition: transform 0.25s;
}

.contour-cta__btn:hover .contour-cta__arrow {
  transform: translateX(3px);
}

/* when the page sets --cg-card, text and lines follow the shared tokens so they stay readable */
.contour-cta__card[data-cc-shared] {
  --cc-ink: var(--cg-card-fg, var(--cg-fg, #121210));
  --cc-lines: var(--cc-accent);
}
`;export{e as default};