var e=`.not-found-page {
  --nf-bg: var(--cg-bg, #23104c);
  --nf-fg: var(--cg-fg, #fff7fb);
  --nf-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --nf-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --nf-soft: rgba(236, 232, 223, 0.06);
  --nf-x: 0;
  --nf-y: 0;
  container-type: inline-size;
  display: flex;
  align-items: center;
  background: var(--nf-bg);
  color: var(--nf-fg);
  overflow: hidden;
}

.not-found-page[data-theme='light'] {
  --nf-bg: var(--cg-bg, #f4f1ea);
  --nf-fg: var(--cg-fg, #121210);
  --nf-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --nf-line: var(--cg-border, rgba(18, 18, 16, 0.14));
  --nf-soft: rgba(18, 18, 16, 0.05);
}

.not-found-page__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  padding: clamp(56px, 8cqi, 96px) clamp(20px, 5cqi, 56px);
  text-align: center;
}

.not-found-page__code {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.04em;
  margin: 0 0 clamp(16px, 3cqi, 28px);
  font-size: clamp(7rem, 30cqi, 15rem);
  font-weight: 700;
  line-height: 0.8;
  letter-spacing: -0.06em;
}

.not-found-page__digit {
  display: inline-block;
  transform: translate(calc(var(--nf-x) * -14px), calc(var(--nf-y) * -10px));
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  animation: not-found-page-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
}

.not-found-page__digit[data-last] {
  animation-delay: 0.12s;
}

@keyframes not-found-page-rise {
  from {
    opacity: 0;
    transform: translateY(0.3em);
  }
}

.not-found-page__zero {
  display: inline-block;
  width: 0.7em;
  height: 0.82em;
  margin: 0 0.02em;
  transform: translate(calc(var(--nf-x) * 18px), calc(var(--nf-y) * 14px)) rotate(calc(var(--nf-x) * 6deg));
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.not-found-page__ring {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.not-found-page__o {
  fill: none;
  stroke: var(--nf-accent);
  stroke-width: 16;
  stroke-dasharray: 260;
  stroke-dashoffset: 260;
  animation: not-found-page-draw 1.1s 0.2s cubic-bezier(0.6, 0, 0.2, 1) forwards;
}

@keyframes not-found-page-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.not-found-page__orbit {
  fill: none;
  stroke: var(--nf-line);
  stroke-width: 1.5;
  stroke-dasharray: 3 6;
}

.not-found-page__moon-path {
  transform-origin: 60px 70px;
  animation: not-found-page-orbit 9s linear infinite;
}

@keyframes not-found-page-orbit {
  to {
    transform: rotate(360deg);
  }
}

.not-found-page__moon {
  fill: var(--nf-fg);
}

.not-found-page__title {
  max-width: 14em;
  margin: 0;
  font-size: clamp(1.8rem, 5cqi, 3rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.not-found-page__text {
  max-width: 30em;
  margin: 16px 0 0;
  color: var(--nf-muted);
  font-size: clamp(1rem, 1.6cqi, 1.125rem);
  line-height: 1.55;
}

.not-found-page__search {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  max-width: 460px;
  margin-top: 28px;
  padding: 6px 6px 6px 16px;
  border: 1px solid var(--nf-line);
  border-radius: 999px;
  transition: border-color 0.2s;
}

.not-found-page__search:focus-within {
  outline: 2px solid var(--cg-focus,var(--nf-fg));
  outline-offset: 2px;
  border-color: var(--cg-focus,var(--nf-fg));
}

.not-found-page__search-icon {
  flex: none;
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--nf-muted);
  stroke-width: 2;
  stroke-linecap: round;
}

.not-found-page__input {
  flex: 1;
  min-width: 0;
  padding: 10px 6px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 16px;
  outline: none;
}

.not-found-page__input:focus,
.not-found-page__input:focus-visible {
  outline: none;
}

.not-found-page__input::placeholder {
  color: var(--nf-muted);
}

.not-found-page__go {
  flex: none;
  padding: 10px 18px;
  border: 0;
  border-radius: 999px;
  background: var(--nf-soft);
  color: inherit;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.not-found-page__go:hover {
  background: var(--nf-line);
}

.not-found-page__go:focus-visible {
  outline: 2px solid var(--cg-focus,var(--nf-fg));
  outline-offset: 2px;
}

.not-found-page__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 20px;
}

.not-found-page__primary,
.not-found-page__secondary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 22px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s,
    background 0.2s;
}

.not-found-page__primary {
  background: var(--nf-accent);
  color: var(--cg-ink, #121210);
}

.not-found-page__primary span {
  transition: transform 0.25s;
}

.not-found-page__primary:hover span {
  transform: translateX(-3px);
}

.not-found-page__secondary {
  border: 1px solid var(--nf-line);
  color: inherit;
}

.not-found-page__secondary:hover {
  background: var(--nf-soft);
}

.not-found-page__primary:hover,
.not-found-page__secondary:hover {
  transform: translateY(-2px);
}

.not-found-page__primary:focus-visible,
.not-found-page__secondary:focus-visible {
  outline: 2px solid var(--nf-fg);
  outline-offset: 3px;
}

.not-found-page__links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: clamp(36px, 6cqi, 56px);
}

.not-found-page__links-label {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--nf-muted);
}

.not-found-page__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 4px 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.not-found-page__link {
  color: inherit;
  font-size: 15px;
  text-decoration: underline;
  text-decoration-color: var(--nf-line);
  text-underline-offset: 5px;
  transition: text-decoration-color 0.2s;
}

.not-found-page__link:hover {
  text-decoration-color: var(--nf-accent);
}

.not-found-page__link:focus-visible {
  outline: 2px solid var(--cg-focus,var(--nf-fg));
  outline-offset: 3px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  .not-found-page__digit,
  .not-found-page__zero {
    transform: none;
    animation: none;
    transition: none;
  }

  .not-found-page__o {
    animation: none;
    stroke-dashoffset: 0;
  }

  .not-found-page__moon-path {
    animation: none;
  }
}

.not-found-page[data-theme='dark'] {background-image: var(--cg-decoration, radial-gradient(ellipse at bottom,#763599,transparent 75%)),var(--cg-decoration, radial-gradient(#ffa1dd66 1px,transparent 1.5px)); background-size: auto,26px 26px;}
`;export{e as default};