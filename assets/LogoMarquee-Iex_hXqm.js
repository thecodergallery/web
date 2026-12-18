var e=`.logo-marquee {
  --lm-bg: var(--cg-bg, #121210);
  --lm-fg: var(--cg-fg, #ece8df);
  --lm-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --lm-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  container-type: inline-size;
  overflow: hidden;
  background: var(--lm-bg);
  color: var(--lm-fg);
}

.logo-marquee[data-theme='light'] {
  --lm-bg: var(--cg-bg, #f4f1ea);
  --lm-fg: var(--cg-fg, #121210);
  --lm-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --lm-line: var(--cg-border, rgba(18, 18, 16, 0.12));
}

.logo-marquee__inner {
  padding: clamp(56px, 8cqi, 104px) 0;
}

.logo-marquee__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  max-width: 760px;
  margin: 0 auto clamp(36px, 5cqi, 56px);
  padding: 0 24px;
  text-align: center;
}

.logo-marquee__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lm-muted);
}

.logo-marquee__title {
  margin: 0;
  font-size: clamp(1.5rem, 3.4cqi, 2.375rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.logo-marquee__rows {
  border-top: 1px solid var(--lm-line);
}

.logo-marquee__row {
  overflow: hidden;
  border-bottom: 1px solid var(--lm-line);
}

.logo-marquee__track {
  display: flex;
  width: max-content;
  margin: 0;
  padding: 0;
  list-style: none;
  animation: lm-scroll var(--lm-speed) linear infinite;
}

.logo-marquee__row[data-reverse] .logo-marquee__track {
  animation-direction: reverse;
}

.logo-marquee__row:hover .logo-marquee__track {
  animation-play-state: paused;
}

.logo-marquee__logo {
  display: flex;
  flex: none;
  align-items: center;
  gap: 0.45em;
  padding: clamp(22px, 3.2cqi, 34px) clamp(28px, 5cqi, 60px);
  font-size: clamp(1.25rem, 2.6cqi, 1.75rem);
  line-height: 1;
  white-space: nowrap;
  cursor: default;
  transition:
    opacity 0.3s,
    color 0.3s;
}

.logo-marquee__track:hover .logo-marquee__logo {
  opacity: 0.32;
}

.logo-marquee__track .logo-marquee__logo:hover {
  opacity: 1;
  color: var(--lm-accent);
}

.logo-marquee__mark {
  flex: none;
  width: 0.78em;
  height: 0.78em;
  background: currentColor;
  transition: transform 0.4s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.logo-marquee__logo:hover .logo-marquee__mark {
  transform: rotate(90deg) scale(1.1);
}

.logo-marquee__logo[data-look='0'] .logo-marquee__name {
  font-weight: 700;
  letter-spacing: -0.045em;
}
.logo-marquee__logo[data-look='0'] .logo-marquee__mark {
  border-radius: 50%;
}
.logo-marquee__logo[data-look='1'] .logo-marquee__name {
  font-family: Georgia, serif;
  font-style: italic;
  letter-spacing: -0.02em;
}
.logo-marquee__logo[data-look='1'] .logo-marquee__mark {
  width: 0.6em;
  height: 0.6em;
  transform: rotate(45deg);
}
.logo-marquee__logo[data-look='2'] .logo-marquee__name {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.78em;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.logo-marquee__logo[data-look='2'] .logo-marquee__mark {
  border: 0.16em solid currentColor;
  border-radius: 50%;
  background: transparent;
}
.logo-marquee__logo[data-look='3'] .logo-marquee__name {
  font-weight: 300;
  letter-spacing: 0.01em;
}
.logo-marquee__logo[data-look='3'] .logo-marquee__mark {
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
}
.logo-marquee__logo[data-look='4'] .logo-marquee__name {
  font-weight: 800;
  font-size: 0.86em;
  letter-spacing: -0.01em;
  text-transform: uppercase;
}
.logo-marquee__logo[data-look='4'] .logo-marquee__mark {
  border-radius: 0.2em;
}
.logo-marquee__logo[data-look='5'] .logo-marquee__name {
  font-weight: 500;
  letter-spacing: -0.03em;
  text-transform: lowercase;
}
.logo-marquee__logo[data-look='5'] .logo-marquee__mark {
  height: 0.4em;
  border-radius: 1em 1em 0 0;
}

@keyframes lm-scroll {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .logo-marquee__logo,
  .logo-marquee__mark {
    transition: none;
  }
  .logo-marquee__logo:hover .logo-marquee__mark {
    transform: none;
  }
  .logo-marquee__track {
    flex-wrap: wrap;
    justify-content: center;
    width: auto;
    animation: none;
  }
  .logo-marquee__logo[aria-hidden] {
    display: none;
  }
}
`;export{e as default};