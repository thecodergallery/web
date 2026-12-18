var e=`.departure-hero {
  --dh-bg: var(--cg-bg, #121210);
  --dh-fg: var(--cg-fg, #ece8df);
  --dh-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --dh-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --dh-tile: var(--cg-card, #262622);
  --dh-tile-text: var(--cg-paper, #ece8df);
  container-type: inline-size;
  position: relative;
  display: flex;
  align-items: center;
  min-height: var(--dh-h, 100svh);
  overflow: hidden;
  background: var(--dh-bg);
  color: var(--dh-fg);
}

.departure-hero[data-theme='light'] {
  --dh-bg: var(--cg-bg, #ffbe37);
  --dh-fg: var(--cg-fg, #191716);
  --dh-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --dh-line: var(--cg-border, rgba(18, 18, 16, 0.14));
  --dh-tile: var(--cg-card, #1b1b18);
  --dh-tile-text: #f4f1ea;
}

.departure-hero__inner {
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(56px, 8cqi, 112px) clamp(20px, 6cqi, 72px);
}

.departure-hero__meta {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--dh-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.departure-hero__rule {
  flex: 1;
  height: 1px;
  background: var(--dh-line);
}

.departure-hero__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.departure-hero__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dh-accent);
  animation: departure-hero-pulse 2.4s ease-in-out infinite;
}

.departure-hero__time {
  min-width: 5ch;
  color: var(--dh-fg);
  text-align: right;
}

.departure-hero__title {
  margin: clamp(36px, 6cqi, 72px) 0 0;
  font-weight: 600;
}

.departure-hero__lead {
  display: block;
  color: var(--dh-muted);
  font-size: clamp(1.375rem, 3.6cqi, 2.75rem);
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.1;
}

/* the board fills the width: tile width 0.82em + gap 0.08em per letter */
.departure-hero__board {
  display: inline-flex;
  gap: 0.08em;
  margin-top: 0.22em;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: min(10.5rem, calc((100cqi - clamp(40px, 12cqi, 144px)) / (var(--dh-size) * 0.9)));
  line-height: 1;
}

.departure-hero__tile {
  position: relative;
  display: inline-block;
  width: 0.82em;
  height: 1.22em;
  perspective: 3em;
}

.departure-hero__tile::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  z-index: 3;
  height: 2px;
  margin-top: -1px;
  background: var(--dh-bg);
}

.departure-hero__half {
  position: absolute;
  left: 0;
  right: 0;
  height: 50%;
  overflow: hidden;
  background: var(--dh-tile);
  color: var(--dh-tile-text);
  backface-visibility: hidden;
}

.departure-hero__half--top {
  top: 0;
  border-radius: 0.07em 0.07em 0 0;
  transform-origin: 50% 100%;
}

.departure-hero__half--bottom {
  bottom: 0;
  border-radius: 0 0 0.07em 0.07em;
  transform-origin: 50% 0;
}

.departure-hero__glyph {
  position: absolute;
  left: 0;
  right: 0;
  height: 1.22em;
  line-height: 1.22em;
  text-align: center;
  white-space: pre;
}

.departure-hero__half--bottom .departure-hero__glyph {
  top: -0.61em;
}

.departure-hero__leaf {
  z-index: 2;
}

.departure-hero__leaf--top {
  animation: departure-hero-fall calc(var(--dh-step) / 2) ease-in both;
}

.departure-hero__leaf--bottom {
  transform: rotateX(90deg);
  animation: departure-hero-land calc(var(--dh-step) / 2) ease-out calc(var(--dh-step) / 2) both;
}

.departure-hero__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.departure-hero__foot {
  display: grid;
  gap: 28px;
  margin-top: clamp(36px, 6cqi, 64px);
  padding-top: 28px;
  border-top: 1px solid var(--dh-line);
}

@container (min-width: 760px) {
  .departure-hero__foot {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
  }
}

.departure-hero__text {
  max-width: 32em;
  margin: 0;
  color: var(--dh-muted);
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);
  line-height: 1.55;
}

.departure-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.departure-hero__btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 50px;
  padding: 0 24px;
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

.departure-hero__btn--primary {
  background: var(--dh-accent);
  color: var(--cg-ink, #121210);
}

.departure-hero__btn--primary:hover {
  background: var(--dh-fg);
  color: var(--dh-bg);
}

.departure-hero__btn--ghost {
  border-color: var(--dh-line);
}

.departure-hero__btn--ghost:hover {
  border-color: var(--dh-fg);
}

.departure-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--dh-fg));
  outline-offset: 3px;
}

.departure-hero__arrow {
  transition: transform 0.25s;
}

.departure-hero__btn:hover .departure-hero__arrow {
  transform: translateX(3px);
}

@keyframes departure-hero-fall {
  from {
    transform: rotateX(0deg);
  }
  to {
    transform: rotateX(-90deg);
  }
}

@keyframes departure-hero-land {
  from {
    transform: rotateX(90deg);
  }
  to {
    transform: rotateX(0deg);
  }
}

@keyframes departure-hero-pulse {
  50% {
    opacity: 0.35;
  }
}

@media (prefers-reduced-motion: reduce) {
  .departure-hero__leaf {
    display: none;
  }
  .departure-hero__dot {
    animation: none;
  }
}

.departure-hero[data-theme='light'] {--dh-tile-text: var(--dh-accent); border-block: 12px solid; border-image: var(--cg-decoration, repeating-linear-gradient(125deg,#161718 0 14px,transparent 14px 28px)) 12;}
.departure-hero a {border-radius: 3px; font-family: ui-monospace,monospace;}
`;export{e as default};