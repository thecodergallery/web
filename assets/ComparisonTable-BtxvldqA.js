var e=`.comparison-table {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--ct-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.comparison-table[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
}
.comparison-table * {
  box-sizing: border-box;
}
.comparison-table :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.comparison-table :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.comparison-table :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.comparison-table__inner {
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.comparison-table h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.comparison-table header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.comparison-table__eyebrow,
.comparison-table .fs-imprint,
.comparison-table header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
  margin-bottom: 20px;
}
.comparison-table__eyebrow:before,
.comparison-table .fs-imprint:before,
.comparison-table header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.comparison-table .comparison-table__diff {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 24px 0 16px;
  font-size: 14px;
}
.comparison-table__diff:before {
  content: '';
  width: 32px;
  height: 18px;
  border-radius: 16px;
  background: var(--line);
}
.comparison-table__diff:after {
  content: '';
  position: absolute;
  width: 12px;
  height: 12px;
  margin-left: 3px;
  background: var(--ink);
  border-radius: 50%;
}
.comparison-table__diff[aria-pressed='true']:before {
  background: var(--a);
}
.comparison-table__diff[aria-pressed='true']:after {
  margin-left: 17px;
  background: #111;
}
.comparison-table__scroll {
  overflow: auto;
}
.comparison-table__table {
  width: 100%;
  min-width: 560px;
  border-spacing: 0;
  table-layout: fixed;
  font-size: 14px;
  text-align: center;
}
.comparison-table :is(th, td) {
  padding: 12px 6px;
  border-bottom: 1px solid var(--line);
  font-weight: 500;
}
.comparison-table th:first-child {
  position: sticky;
  left: 0;
  background: var(--paper);
  text-align: left;
  width: 29%;
  z-index: 1;
}
.comparison-table .comparison-table__col {
  font-size: 17px;
  font-weight: 650;
}
.comparison-table .comparison-table__col[data-yours] {
  background: var(--a);
  color: #111;
  border-radius: 10px 10px 0 0;
}
.comparison-table td[data-yours] {
  background: var(--ink);
  color: var(--paper);
  border-color: color-mix(in srgb, var(--paper) 20%, var(--ink));
}
.comparison-table__tick {
  width: 22px;
  height: 22px;
  display: block;
  margin: auto;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}
.comparison-table__no i {
  display: block;
  width: 12px;
  height: 2px;
  background: var(--muted);
  margin: auto;
}
.comparison-table__cta {
  display: block;
  padding: 9px;
  background: var(--a);
  color: var(--cg-accent-text, #101010);
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
}
.comparison-table__scroll[data-seen] .comparison-table__row {
  animation: ct-enter 0.26s calc(var(--i) * 45ms) backwards;
}
@keyframes ct-enter {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .comparison-table__scroll[data-seen] .comparison-table__row {
    animation: none;
  }
}
@container (max-width:580px) {
  .comparison-table__table {
    min-width: 460px;
    font-size: 12px;
  }
  .comparison-table .comparison-table__col {
    font-size: 13px;
  }
  .comparison-table th:first-child {
    width: 25%;
  }
}
`;export{e as default};