var e=`.faq-stack {
  --fs-bg: var(--cg-bg, #121210);
  --fs-fg: var(--cg-fg, #ece8df);
  --fs-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --fs-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  container-type: inline-size;
  background: var(--fs-bg);
  color: var(--fs-fg);
}

.faq-stack[data-theme='light'] {
  --fs-bg: var(--cg-bg, #f1f6ef);
  --fs-fg: var(--cg-fg, #172b1a);
  --fs-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --fs-line: var(--cg-border, rgba(18, 18, 16, 0.12));
}

.faq-stack__inner {
  display: grid;
  gap: clamp(36px, 5cqi, 64px);
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

@container (min-width: 720px) {
  .faq-stack__inner {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    align-items: start;
  }
  .faq-stack__head {
    position: sticky;
    top: 40px;
  }
  .faq-stack__title {
    font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  }
}

.faq-stack__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--fs-muted);
}

.faq-stack__title {
  margin: 18px 0 0;
  font-size: clamp(1.75rem, 9cqi, 2.6rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.faq-stack__text {
  max-width: 26em;
  margin: 18px 0 0;
  color: var(--fs-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.faq-stack__contact {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 46px;
  margin-top: 28px;
  padding: 0 22px;
  border-radius: 999px;
  background: var(--fs-fg);
  color: var(--fs-bg);
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.faq-stack__contact span {
  transition: transform 0.25s;
}

.faq-stack__contact:hover {
  background: var(--fs-accent);
  color: var(--cg-ink, #121210);
}

.faq-stack__contact:hover span {
  transform: translateX(3px);
}

.faq-stack__contact:focus-visible {
  outline: 2px solid var(--cg-focus,var(--fs-fg));
  outline-offset: 3px;
}

.faq-stack__list {
  border-top: 1px solid var(--fs-line);
}

.faq-stack__item {
  border-bottom: 1px solid var(--fs-line);
}

.faq-stack__q {
  margin: 0;
  font: inherit;
}

.faq-stack__q button {
  display: flex;
  align-items: center;
  gap: 18px;
  width: 100%;
  padding: 24px 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: clamp(1.0625rem, 1.8cqi, 1.3125rem);
  font-weight: 500;
  letter-spacing: -0.01em;
  text-align: left;
  cursor: pointer;
}

.faq-stack__q button:focus-visible {
  outline: 2px solid var(--cg-focus,var(--fs-fg));
  outline-offset: 4px;
  border-radius: 6px;
}

.faq-stack__num {
  flex: none;
  width: 2.2em;
  color: var(--fs-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.7em;
  letter-spacing: 0.06em;
  transition: color 0.3s;
}

.faq-stack__item[data-open] .faq-stack__num {
  color: var(--cg-accent-text,color-mix(in srgb,var(--fs-fg) 68%,var(--fs-accent)));
}

.faq-stack__question {
  flex: 1;
  transition: transform 0.4s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.faq-stack__q button:hover .faq-stack__question {
  transform: translateX(4px);
}

/* the plus: its upright bar folds flat to make a minus */
.faq-stack__icon {
  position: relative;
  flex: none;
  width: 36px;
  height: 36px;
  border: 1px solid var(--fs-line);
  border-radius: 50%;
  transition:
    background-color 0.3s,
    border-color 0.3s,
    transform 0.4s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.faq-stack__icon i {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 12px;
  height: 1.5px;
  margin: -0.75px 0 0 -6px;
  border-radius: 1px;
  background: currentColor;
  transition: transform 0.4s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.faq-stack__icon i + i {
  transform: rotate(90deg);
}

.faq-stack__item[data-open] .faq-stack__icon {
  border-color: var(--fs-accent);
  background: var(--fs-accent);
  color: var(--cg-ink, #121210);
  transform: rotate(180deg);
}

.faq-stack__item[data-open] .faq-stack__icon i + i {
  transform: rotate(0deg);
}

/* the answer grows from 0 to its own height */
.faq-stack__a {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.faq-stack__item[data-open] .faq-stack__a {
  grid-template-rows: 1fr;
}

.faq-stack__a > div {
  min-height: 0;
  overflow: hidden;
}

.faq-stack__a p {
  max-width: 38em;
  margin: 0;
  padding: 0 54px 26px calc(clamp(1.0625rem, 1.8cqi, 1.3125rem) * 1.54 + 18px);
  color: var(--fs-muted);
  font-size: 1rem;
  line-height: 1.6;
  opacity: 0;
  transform: translateY(-6px);
  transition:
    opacity 0.3s,
    transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.faq-stack__item[data-open] .faq-stack__a p {
  opacity: 1;
  transform: none;
  transition-delay: 0.08s;
}

@media (prefers-reduced-motion: reduce) {
  .faq-stack__a,
  .faq-stack__a p,
  .faq-stack__icon,
  .faq-stack__icon i,
  .faq-stack__question {
    transition: none;
  }
}
`;export{e as default};