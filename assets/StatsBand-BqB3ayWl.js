var e=`.stats-band {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--sb-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.stats-band[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
}
.stats-band * {
  box-sizing: border-box;
}
.stats-band :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.stats-band :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.stats-band :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.stats-band__inner {
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.stats-band h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.stats-band header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.stats-band__eyebrow,
.stats-band .fs-imprint,
.stats-band header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
  margin-bottom: 20px;
}
.stats-band__eyebrow:before,
.stats-band .fs-imprint:before,
.stats-band header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.stats-band__head {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 4cqw;
}
.stats-band .stats-band__head p {
  max-width: 34ch;
}
.stats-band .stats-band__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 5cqw;
  gap: 1px;
  background: var(--line);
  border-block: 1px solid var(--line);
}
.stats-band__stat {
  padding: 3cqw;
  background: var(--paper);
  min-width: 0;
  container-type: inline-size;
}
.stats-band__label {
  font-size: 15px;
  font-weight: 500;
  color: var(--muted);
}
.stats-band__number {
  font-size: clamp(34px, 20cqw, 100px);
  font-weight: 600;
  letter-spacing: -0.07em;
  font-variant-numeric: tabular-nums;
}
.stats-band__ticks {
  height: 56px;
  display: flex;
  gap: 1%;
  align-items: end;
}
.stats-band__ticks i {
  flex: 1;
  background: var(--line);
}
.stats-band__ticks [data-on] {
  background: var(--a);
}
.stats-band__sr {
  position: absolute;
  clip-path: inset(50%);
  width: 1px;
  height: 1px;
  overflow: hidden;
}
@container (max-width:660px) {
  .stats-band__head {
    display: block;
  }
  .stats-band__head p {
    max-width: none;
  }
  .stats-band__label {
    font-size: 13px;
    min-height: 42px;
  }
  .stats-band__ticks {
    height: 34px;
  }
  .stats-band__stat {
    padding-block: 20px;
  }
}
`;export{e as default};