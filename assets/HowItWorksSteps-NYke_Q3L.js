var e=`.how-it-works {
  --hw-bg: var(--cg-bg, #121210);
  --hw-fg: var(--cg-fg, #ece8df);
  --hw-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --hw-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --hw-card: var(--cg-card, #1b1b18);
  container-type: inline-size;
  background: var(--hw-bg);
  color: var(--hw-fg);
}

.how-it-works[data-theme='light'] {
  --hw-bg: var(--cg-bg, #f4f1ea);
  --hw-fg: var(--cg-fg, #121210);
  --hw-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --hw-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --hw-card: var(--cg-card, #ffffff);
}

.how-it-works__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.how-it-works__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 720px;
  margin-bottom: clamp(40px, 6cqi, 72px);
}

.how-it-works__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--hw-muted);
}

.how-it-works__title {
  margin: 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.how-it-works__text {
  max-width: 32em;
  margin: 0;
  color: var(--hw-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.how-it-works__list {
  --hw-p: 0;
  position: relative;
  display: grid;
  gap: 28px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.how-it-works__track {
  position: absolute;
  top: 24px;
  bottom: 24px;
  left: 23px;
  width: 2px;
  border-radius: 2px;
  background: var(--hw-line);
  overflow: hidden;
}

.how-it-works__fill {
  position: absolute;
  inset: 0;
  background: var(--hw-accent);
  transform: scaleY(var(--hw-p));
  transform-origin: top;
}

.how-it-works__step {
  position: relative;
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

.how-it-works__node {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--hw-line);
  border-radius: 50%;
  background: var(--hw-bg);
  color: var(--hw-muted);
  transition:
    background 0.4s,
    border-color 0.4s,
    color 0.4s,
    transform 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);
}

.how-it-works__num {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  font-weight: 600;
  transition:
    opacity 0.3s,
    transform 0.3s;
}

.how-it-works__check {
  position: absolute;
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  transition: stroke-dashoffset 0.45s 0.15s;
}

.how-it-works__step[data-on] .how-it-works__node {
  border-color: var(--hw-accent);
  background: var(--hw-accent);
  color: var(--cg-ink, #121210);
  transform: scale(1.06);
}

.how-it-works__step[data-on] .how-it-works__num {
  opacity: 0;
  transform: scale(0.6);
}

.how-it-works__step[data-on] .how-it-works__check {
  stroke-dashoffset: 0;
}

.how-it-works__card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px;
  border: 1px solid var(--hw-line);
  border-radius: 22px;
  background: var(--hw-card);
  opacity: 0.55;
  transform: translateY(10px);
  transition:
    opacity 0.5s,
    transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 0.5s;
}

.how-it-works__step[data-on] .how-it-works__card {
  opacity: 1;
  transform: none;
}

.how-it-works__step:hover .how-it-works__card {
  border-color: var(--hw-accent);
}

.how-it-works__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 28px;
}

.how-it-works__icon {
  width: 26px;
  height: 26px;
  fill: none;
  stroke: var(--hw-accent);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.how-it-works__detail {
  padding: 5px 10px;
  border: 1px solid var(--hw-line);
  border-radius: 999px;
  color: var(--hw-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}

.how-it-works__step-title {
  margin: 4px 0 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.how-it-works__step-text {
  margin: 0;
  color: var(--hw-muted);
  font-size: 15px;
  line-height: 1.55;
}

.how-it-works__foot {
  display: flex;
  justify-content: center;
  margin-top: clamp(36px, 5cqi, 56px);
}

.how-it-works__button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 24px;
  border-radius: 999px;
  background: var(--hw-accent);
  color: var(--cg-ink, #121210);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s;
}

.how-it-works__button:hover {
  transform: translateY(-2px);
}

.how-it-works__button:focus-visible {
  outline: 2px solid var(--hw-fg);
  outline-offset: 3px;
}

@container (min-width: 760px) {
  .how-it-works__list {
    grid-template-columns: repeat(var(--hw-n), minmax(0, 1fr));
    gap: 20px;
  }

  .how-it-works__track {
    top: 23px;
    bottom: auto;
    left: 24px;
    right: calc(100% / var(--hw-n) - 24px);
    width: auto;
    height: 2px;
  }

  .how-it-works__fill {
    transform: scaleX(var(--hw-p));
    transform-origin: left;
  }

  .how-it-works__step {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .how-it-works__card {
    height: 100%;
    transition-delay: calc(var(--hw-i) * 60ms);
  }
}

@media (prefers-reduced-motion: reduce) {
  .how-it-works__node,
  .how-it-works__card,
  .how-it-works__num,
  .how-it-works__check {
    transition: none;
  }
}
`;export{e as default};