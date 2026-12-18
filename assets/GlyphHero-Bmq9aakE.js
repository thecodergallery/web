var e=`.glyph-hero {
  --gh-bg: var(--cg-bg, #121210);
  --gh-fg: var(--cg-fg, #ece8df);
  --gh-muted: var(--cg-muted, rgba(236, 232, 223, 0.64));
  --gh-line: var(--cg-border, rgba(236, 232, 223, 0.16));
  --gh-field: #1b1b18;
  --gh-glyph: var(--gh-accent);
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: var(--gh-h, 100svh);
  overflow: hidden;
  background: var(--gh-bg);
  color: var(--gh-fg);
}

.glyph-hero[data-theme='light'] {
  --gh-bg: var(--cg-bg, #ffe5f2);
  --gh-fg: var(--cg-fg, #430d37);
  --gh-muted: var(--cg-muted, rgba(18, 18, 16, 0.64));
  --gh-line: var(--cg-border, rgba(18, 18, 16, 0.16));
  --gh-field: #ffffff;
  --gh-glyph: var(--cg-ink, #121210);
}

.glyph-hero__canvas {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.glyph-hero__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  padding: clamp(64px, 10cqi, 128px) clamp(20px, 6cqi, 48px);
  text-align: center;
}

.glyph-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--gh-line);
  border-radius: 999px;
  background: var(--gh-bg);
  color: var(--gh-muted);
  font-size: 13px;
  line-height: 1.4;
}

.glyph-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gh-accent);
}

.glyph-hero__title {
  margin: 26px 0 0;
  font-size: clamp(2.75rem, 8.4cqi, 6rem);
  font-weight: 600;
  line-height: 0.96;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.glyph-hero__text {
  max-width: 32em;
  margin: 24px 0 0;
  color: var(--gh-muted);
  font-size: clamp(1rem, 1.7cqi, 1.1875rem);
  line-height: 1.55;
  text-wrap: balance;
}

.glyph-hero__form {
  display: flex;
  gap: 6px;
  width: 100%;
  max-width: 460px;
  margin-top: 36px;
  padding: 6px;
  border: 1px solid var(--gh-line);
  border-radius: 999px;
  background: var(--gh-field);
  transition: border-color 0.2s;
}

.glyph-hero__form:focus-within {
  outline: 2px solid var(--cg-focus,var(--gh-fg));
  outline-offset: 2px;
  border-color: var(--cg-focus,var(--gh-fg));
}

.glyph-hero__input {
  flex: 1;
  min-width: 0;
  padding: 0 16px;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
}

.glyph-hero__input::placeholder {
  color: var(--gh-muted);
}

.glyph-hero__btn {
  flex: none;
  height: 46px;
  padding: 0 22px;
  border: 0;
  border-radius: 999px;
  background: var(--gh-fg);
  color: var(--gh-bg);
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.glyph-hero__btn:hover {
  background: var(--gh-accent);
  color: var(--cg-ink, #121210);
}

.glyph-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--gh-fg));
  outline-offset: 2px;
}

/* narrow screens: the field and the button stack */
@container (max-width: 479px) {
  .glyph-hero__form {
    flex-direction: column;
    border-radius: 22px;
  }
  .glyph-hero__input {
    height: 46px;
  }
}

.glyph-hero__note {
  margin: 16px 0 0;
  color: var(--gh-muted);
  font-size: 13px;
}

.glyph-hero__done {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 36px 0 0;
  padding: 14px 22px;
  border-radius: 999px;
  background: var(--gh-field);
  font-size: 15px;
  animation: glyph-hero-in 0.4s ease both;
}

.glyph-hero__tick {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--gh-accent);
  color: var(--cg-ink, #121210);
  font-size: 13px;
}

@keyframes glyph-hero-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .glyph-hero__done {
    animation: none;
  }
}

.glyph-hero[data-theme='light'] {--gh-glyph: #B40065; background-image: var(--cg-decoration, radial-gradient(ellipse at center,#fff9f8,transparent 70%));}
.glyph-hero h1 {font-family: Georgia,serif; font-style: italic; font-weight: 500; letter-spacing: -.065em;}
`;export{e as default};