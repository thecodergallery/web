var e=`.terminal-hero {
  --th-bg: var(--cg-bg, #071611);
  --th-fg: var(--cg-fg, #eefff7);
  --th-muted: var(--cg-muted, rgba(236, 232, 223, 0.64));
  --th-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --th-term: #1b1b18;
  container-type: inline-size;
  position: relative;
  display: flex;
  align-items: center;
  min-height: var(--th-h, 100svh);
  overflow: hidden;
  background: var(--th-bg);
  color: var(--th-fg);
}

.terminal-hero[data-theme='light'] {
  --th-bg: var(--cg-bg, #f4f1ea);
  --th-fg: var(--cg-fg, #121210);
  --th-muted: var(--cg-muted, rgba(18, 18, 16, 0.64));
  --th-line: var(--cg-border, rgba(18, 18, 16, 0.14));
  --th-term: #161614;
}

.terminal-hero__inner {
  display: grid;
  gap: clamp(44px, 7cqi, 80px);
  align-items: center;
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(56px, 9cqi, 120px) clamp(20px, 6cqi, 72px);
}

@container (min-width: 760px) {
  .terminal-hero__inner {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  }
}

.terminal-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--th-line);
  border-radius: 999px;
  color: var(--th-muted);
  font-size: 13px;
  line-height: 1.4;
}

.terminal-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--th-accent);
}

.terminal-hero__title {
  margin: 26px 0 0;
  font-size: clamp(2.5rem, 7.2cqi, 4.9rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.terminal-hero__text {
  max-width: 34em;
  margin: 22px 0 0;
  color: var(--th-muted);
  font-size: clamp(1rem, 1.7cqi, 1.1875rem);
  line-height: 1.55;
}

.terminal-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;
}

.terminal-hero__btn {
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

.terminal-hero__btn--primary {
  background: var(--th-fg);
  color: var(--th-bg);
}

.terminal-hero__btn--primary:hover {
  background: var(--th-accent);
  color: var(--cg-ink, #121210);
}

.terminal-hero__btn--ghost {
  border-color: var(--th-line);
}

.terminal-hero__btn--ghost:hover {
  border-color: var(--th-fg);
}

.terminal-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--th-fg));
  outline-offset: 3px;
}

.terminal-hero__arrow {
  transition: transform 0.25s;
}

.terminal-hero__btn:hover .terminal-hero__arrow {
  transform: translateX(3px);
}

.terminal-hero__note {
  margin: 22px 0 0;
  color: var(--th-muted);
  font-size: 13px;
}

/* the terminal sits on a flat accent plate, offset like a printed shadow */
.terminal-hero__stage {
  position: relative;
  padding: 0 16px 16px 0;
}

.terminal-hero__stage::before {
  content: '';
  position: absolute;
  inset: 16px 0 0 16px;
  border-radius: 18px;
  background: var(--th-accent);
}

.terminal-hero__term {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(236, 232, 223, 0.1);
  border-radius: 18px;
  background: var(--th-term);
  color: var(--cg-paper, #ece8df);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: clamp(12.5px, 1.5cqi, 14.5px);
  text-align: left;
}

.terminal-hero__bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 46px;
  padding: 0 18px;
  border-bottom: 1px solid rgba(236, 232, 223, 0.08);
}

.terminal-hero__lights {
  display: flex;
  gap: 8px;
}

.terminal-hero__lights i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(236, 232, 223, 0.18);
}

.terminal-hero__name {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(236, 232, 223, 0.45);
  font-size: 12px;
}

.terminal-hero__body {
  padding: 22px 24px 28px;
  line-height: 1.95;
}

.terminal-hero__line {
  display: flex;
  gap: 0.75em;
  min-height: 1.95em;
  overflow-wrap: anywhere;
  animation: terminal-hero-in 0.35s ease both;
}

.terminal-hero__line[data-hidden] {
  visibility: hidden;
  animation: none;
}

.terminal-hero__line--out {
  opacity: 0.72;
}

.terminal-hero__line--dim {
  opacity: 0.42;
}

.terminal-hero__prompt,
.terminal-hero__line--ok {
  color: var(--th-accent);
}

.terminal-hero__caret {
  display: inline-block;
  width: 0.55em;
  height: 1.15em;
  margin: auto 0 auto -0.6em;
  background: var(--th-accent);
  animation: terminal-hero-blink 1s steps(1) infinite;
}

.terminal-hero__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@keyframes terminal-hero-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}

@keyframes terminal-hero-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .terminal-hero__line,
  .terminal-hero__caret {
    animation: none;
  }
}

.terminal-hero {background-image: var(--cg-decoration, linear-gradient(var(--th-line) 1px, transparent 1px)),var(--cg-decoration, linear-gradient(90deg,var(--th-line) 1px,transparent 1px)); background-size: 56px 56px;}
.terminal-hero > div {background: var(--cg-decoration, radial-gradient(ellipse at 32% 50%,var(--th-bg) 13%,transparent 77%));}
.terminal-hero h1 {font-family: ui-monospace,monospace; letter-spacing: -.075em; font-weight: 700;}
.terminal-hero a {border-radius: 8px;}
`;export{e as default};