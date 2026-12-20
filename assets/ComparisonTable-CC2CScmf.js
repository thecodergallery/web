var e=`.comparison-table {
  --ct-bg: var(--cg-bg, #0a0a0a);
  --ct-fg: var(--cg-fg, #f5f5f5);
  --ct-muted: var(--cg-muted, #a3a3a3);
  --ct-line: var(--cg-border, #262626);
  --ct-hover: rgba(255, 255, 255, 0.04);
  --ct-panel: rgba(255, 255, 255, 0.05);
  container-type: inline-size;
  background: var(--ct-bg);
  color: var(--ct-fg);
}

.comparison-table[data-theme='light'] {
  --ct-bg: var(--cg-bg, #ffffff);
  --ct-fg: var(--cg-fg, #0a0a0a);
  --ct-muted: var(--cg-muted, #525252);
  --ct-line: var(--cg-border, #e5e5e5);
  --ct-hover: rgba(0, 0, 0, 0.03);
  --ct-panel: rgba(0, 0, 0, 0.035);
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

.comparison-table__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--ct-accent);
}
.comparison-table__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 500;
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
  font-size: 14px;
  font-weight: 500;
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
  border-radius: 10px 10px 0 0;
  box-shadow: inset 0 2px 0 var(--ct-accent);
  background: var(--ct-panel);
  color: var(--ct-fg);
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
  background: var(--ct-panel);
  color: var(--ct-fg);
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
  border-radius: 0 0 10px 10px;
  background: var(--ct-panel);
  text-align: center;
}

.comparison-table__cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 0 20px;
  border-radius: 8px;
  background: var(--ct-fg);
  color: var(--ct-bg);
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
  outline: 2px solid var(--cg-focus, var(--ct-fg));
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