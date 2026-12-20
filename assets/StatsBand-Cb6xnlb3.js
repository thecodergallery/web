var e=`.stats-band {
  --sb-bg: var(--cg-bg, #0a0a0a);
  --sb-fg: var(--cg-fg, #ffffff);
  --sb-muted: var(--cg-muted, #a3a3a3);
  --sb-line: var(--cg-border, #262626);
  container-type: inline-size;
  background: var(--sb-bg);
  color: var(--sb-fg);
}

.stats-band[data-theme='light'] {
  --sb-bg: var(--cg-bg, #ffffff);
  --sb-fg: var(--cg-fg, #0a0a0a);
  --sb-muted: var(--cg-muted, #525252);
  --sb-line: var(--cg-border, #e5e5e5);
}

.stats-band__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.stats-band__head {
  display: grid;
  gap: 20px;
  margin-bottom: clamp(40px, 6cqi, 80px);
}

.stats-band__eyebrow::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 2px;
  background: var(--sb-accent);
}
.stats-band__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--sb-muted);
}

.stats-band__title {
  max-width: 14em;
  margin: 18px 0 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.stats-band__text {
  max-width: 26em;
  margin: 0;
  color: var(--sb-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.stats-band__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(32px, 4cqi, 48px) clamp(20px, 3cqi, 40px);
  margin: 0;
}

.stats-band__stat {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 14px;
  padding-top: 22px;
  border-top: 1px solid var(--sb-line);
}

.stats-band__label {
  color: var(--sb-muted);
  font-size: 15px;
  line-height: 1.4;
}

.stats-band__value {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin: 0;
}

.stats-band__number {
  font-size: clamp(2.5rem, 6.4cqi, 5rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  letter-spacing: -0.05em;
  white-space: nowrap;
}

.stats-band__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.stats-band__ticks {
  display: flex;
  gap: 3px;
}

.stats-band__ticks i {
  flex: 1;
  height: 12px;
  border-radius: 1px;
  background: var(--sb-line);
  transition:
    background-color 0.25s,
    transform 0.25s;
}

.stats-band__ticks i[data-on] {
  background: var(--sb-accent);
  transform: scaleY(1.35);
}

@container (min-width: 760px) {
  .stats-band__head {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    align-items: end;
  }
}

@container (min-width: 920px) {
  .stats-band__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.stats-band h2 {font-weight: 600; letter-spacing: -.04em;}
.stats-band[data-theme='dark'] {--sb-muted: var(--cg-muted, #a3a3a3); --sb-line: var(--cg-border, #262626);}
`;export{e as default};