var e=`.comparison-table {
  --ct-bg: var(--cg-bg, #121210);
  --ct-fg: var(--cg-fg, #ece8df);
  --ct-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --ct-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --ct-hover: rgba(236, 232, 223, 0.04);
  container-type: inline-size;
  background: var(--ct-bg);
  color: var(--ct-fg);
}

.comparison-table[data-theme='light'] {
  --ct-bg: var(--cg-bg, #f9faf7);
  --ct-fg: var(--cg-fg, #233326);
  --ct-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --ct-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --ct-hover: rgba(18, 18, 16, 0.035);
}

.comparison-table__inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.comparison-table__head {
  max-width: 680px;
  margin: 0 auto clamp(36px, 5cqi, 64px);
  text-align: center;
}

.comparison-table__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ct-muted);
}

.comparison-table__title {
  margin: 18px 0 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.comparison-table__text {
  margin: 18px 0 0;
  color: var(--ct-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.comparison-table__scroll {
  overflow-x: auto;
  overscroll-behavior-x: contain;
}

.comparison-table__table {
  width: 100%;
  min-width: 600px;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 15px;
}

.comparison-table__corner,
.comparison-table__feature,
.comparison-table__blank {
  position: sticky;
  left: 0;
  z-index: 1;
  background: var(--ct-bg);
}

.comparison-table__corner {
  padding: 0 16px 18px 0;
  text-align: left;
  vertical-align: bottom;
}

.comparison-table__corner span {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ct-muted);
}

.comparison-table__col {
  width: 21%;
  padding: 22px 12px 18px;
  font-size: 16px;
  font-weight: 500;
  text-align: center;
  color: var(--ct-muted);
}

.comparison-table__col[data-yours] {
  border-radius: 18px 18px 0 0;
  background: var(--ct-accent);
  color: var(--cg-ink, #121210);
  font-weight: 600;
}

.comparison-table__feature {
  padding: 18px 16px 18px 0;
  border-top: 1px solid var(--ct-line);
  font-weight: 500;
  text-align: left;
  white-space: nowrap;
}

.comparison-table__cell {
  padding: 18px 12px;
  border-top: 1px solid var(--ct-line);
  color: var(--ct-muted);
  text-align: center;
  transition: background-color 0.2s;
}

.comparison-table__cell[data-yours] {
  border-top-color: rgba(18, 18, 16, 0.14);
  background: var(--ct-accent);
  color: var(--cg-ink, #121210);
  font-weight: 500;
}

.comparison-table__row:hover .comparison-table__cell:not([data-yours]),
.comparison-table__row:hover .comparison-table__feature {
  background: var(--ct-hover);
}

.comparison-table__tick {
  display: inline-block;
  width: 22px;
  height: 22px;
  vertical-align: middle;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 16;
  stroke-dashoffset: 16;
}

.comparison-table__no {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  vertical-align: middle;
  opacity: 0;
}

.comparison-table__no i {
  width: 12px;
  height: 2px;
  border-radius: 1px;
  background: currentColor;
  opacity: 0.5;
}

.comparison-table__note {
  display: inline-block;
  opacity: 0;
}

.comparison-table__scroll[data-seen] .comparison-table__tick {
  animation: ct-draw 0.45s calc(var(--i) * 80ms + 150ms) cubic-bezier(0.3, 0.7, 0.2, 1) forwards;
}

.comparison-table__scroll[data-seen] .comparison-table__no,
.comparison-table__scroll[data-seen] .comparison-table__note {
  animation: ct-fade 0.45s calc(var(--i) * 80ms + 150ms) forwards;
}

.comparison-table__foot {
  padding: 14px 12px 22px;
  border-radius: 0 0 18px 18px;
  background: var(--ct-accent);
  text-align: center;
}

.comparison-table__cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--cg-ink, #121210);
  color: var(--cg-paper, #ece8df);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
}

.comparison-table__cta span {
  transition: transform 0.25s;
}

.comparison-table__cta:hover span {
  transform: translateX(3px);
}

.comparison-table__cta:focus-visible {
  outline: 2px solid var(--cg-ink, #121210);
  outline-offset: 3px;
}

@keyframes ct-draw {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes ct-fade {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .comparison-table__tick {
    stroke-dashoffset: 0;
  }
  .comparison-table__no,
  .comparison-table__note {
    opacity: 1;
  }
  .comparison-table__scroll[data-seen] .comparison-table__tick,
  .comparison-table__scroll[data-seen] .comparison-table__no,
  .comparison-table__scroll[data-seen] .comparison-table__note {
    animation: none;
  }
}
`;export{e as default};