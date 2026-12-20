var e=`.scroll-timeline {
  --st-bg: var(--cg-bg, #0a0a0a);
  --st-fg: var(--cg-fg, #f5f5f5);
  --st-muted: var(--cg-muted, #a3a3a3);
  --st-line: var(--cg-border, #262626);
  --st-card: var(--cg-card, #0a0a0a);
  container-type: inline-size;
  background: var(--st-bg);
  color: var(--st-fg);
}

.scroll-timeline[data-theme='light'] {
  --st-bg: var(--cg-bg, #ffffff);
  --st-fg: var(--cg-fg, #0a0a0a);
  --st-muted: var(--cg-muted, #525252);
  --st-line: var(--cg-border, #e5e5e5);
  --st-card: var(--cg-card, #ffffff);
}

.scroll-timeline__inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.scroll-timeline__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 680px;
  margin: 0 auto;
  text-align: center;
}

.scroll-timeline__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--st-accent);
}
.scroll-timeline__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--st-muted);
}

.scroll-timeline__title {
  margin: 18px 0 0;
  font-size: clamp(2rem, 5cqi, 3.5rem);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.scroll-timeline__text {
  margin: 16px 0 0;
  color: var(--st-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

/* phones: the line on the left, steps to its right */
.scroll-timeline__list {
  --st-x: 11px; /* where the line runs */
  --st-p: 0;
  position: relative;
  display: grid;
  gap: clamp(28px, 4cqi, 44px);
  margin: clamp(48px, 7cqi, 88px) 0 0;
  padding: 0;
  list-style: none;
}

.scroll-timeline__rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--st-x);
  width: 2px;
  margin-left: -1px;
  border-radius: 2px;
  background: var(--st-line);
}

.scroll-timeline__rail i {
  position: absolute;
  inset: 0;
  border-radius: 2px;
  background: var(--st-accent);
  transform: scaleY(var(--st-p));
  transform-origin: top;
}

.scroll-timeline__entry {
  position: relative;
  box-sizing: border-box;
  padding-left: calc(var(--st-x) + 28px);
}

.scroll-timeline__dot {
  position: absolute;
  top: 26px;
  left: var(--st-x);
  width: 14px;
  height: 14px;
  margin: -7px 0 0 -7px;
  border: 2px solid var(--st-line);
  border-radius: 50%;
  background: var(--st-bg);
  transition:
    background-color 0.35s,
    border-color 0.35s,
    transform 0.35s cubic-bezier(0.3, 0.7, 0.4, 1.5);
}

.scroll-timeline__entry[data-on] .scroll-timeline__dot {
  border-color: var(--st-accent);
  background: var(--st-accent);
  transform: scale(1.2);
}

.scroll-timeline__card {
  padding: 20px 24px 22px;
  border: 1px solid var(--st-line);
  border-radius: 10px;
  background: var(--st-card);
  opacity:1;
  transform: translateY(10px);
  transition:
    opacity 0.5s,
    transform 0.6s cubic-bezier(0.3, 0.7, 0.2, 1),
    border-color 0.4s;
}

.scroll-timeline__entry[data-on] .scroll-timeline__card {
  opacity: 1;
  transform: none;
}

.scroll-timeline__entry:last-child[data-on] .scroll-timeline__card {
  border-color: var(--st-accent);
}

.scroll-timeline__date {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--st-muted);
}

.scroll-timeline__entry[data-on] .scroll-timeline__date {
  color: var(--cg-accent-text,color-mix(in srgb,var(--st-fg) 68%,var(--st-accent)));
}

.scroll-timeline__entry-title {
  margin: 8px 0 0;
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.scroll-timeline__entry-text {
  margin: 8px 0 0;
  color: var(--st-muted);
  font-size: 0.9375rem;
  line-height: 1.55;
}

/* wide: the line in the middle, steps on either side */
@container (min-width: 760px) {
  .scroll-timeline__list {
    --st-x: 50%;
  }
  .scroll-timeline__entry {
    width: 50%;
    padding: 0 44px 0 0;
  }
  .scroll-timeline__entry[data-side='right'] {
    margin-left: 50%;
    padding: 0 0 0 44px;
  }
  .scroll-timeline__dot {
    left: 100%;
  }
  .scroll-timeline__entry[data-side='right'] .scroll-timeline__dot {
    left: 0;
  }
  .scroll-timeline__entry[data-side='left'] .scroll-timeline__card {
    text-align: right;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scroll-timeline__card,
  .scroll-timeline__dot {
    transition: none;
  }
}
`;export{e as default};