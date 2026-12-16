var e=`.odometer-pricing {
  --op-bg: var(--cg-bg, #121210);
  --op-fg: var(--cg-fg, #ece8df);
  --op-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --op-line: var(--cg-border, rgba(236, 232, 223, 0.12));
  --op-card: var(--cg-card, #1a1a17);
  container-type: inline-size;
  background: var(--op-bg);
  color: var(--op-fg);
}

.odometer-pricing[data-theme='light'] {
  --op-bg: var(--cg-bg, #f1ebff);
  --op-fg: var(--cg-fg, #301c42);
  --op-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --op-line: var(--cg-border, rgba(18, 18, 16, 0.1));
  --op-card: var(--cg-card, #fbfaf6);
}

.odometer-pricing__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.odometer-pricing__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.odometer-pricing__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--op-muted);
}

.odometer-pricing__title {
  max-width: 14em;
  margin: 18px 0 0;
  font-size: clamp(2rem, 5cqi, 3.5rem);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.odometer-pricing__text {
  margin: 16px 0 0;
  color: var(--op-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

/* Monthly / Yearly */
.odometer-pricing__switch {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 32px;
  padding: 4px;
  border: 1px solid var(--op-line);
  border-radius: 999px;
}

.odometer-pricing__thumb {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 4px;
  width: calc(50% - 4px);
  border-radius: 999px;
  background: var(--op-fg);
  transition: transform 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);
}

.odometer-pricing__switch[data-yearly] .odometer-pricing__thumb {
  transform: translateX(100%);
}

.odometer-pricing__switch button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 42px;
  padding: 0 20px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--op-muted);
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.3s;
}

.odometer-pricing__switch button[aria-pressed='true'] {
  color: var(--op-bg);
}

.odometer-pricing__switch button:focus-visible {
  outline: 2px solid var(--cg-focus,var(--op-fg));
  outline-offset: 2px;
}

.odometer-pricing__switch small {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--op-accent);
  color: var(--cg-ink, #121210);
  font-size: 11px;
  font-weight: 600;
}

/* plans */
.odometer-pricing__plans {
  display: grid;
  gap: 14px;
  max-width: 460px;
  margin: clamp(40px, 5cqi, 60px) auto 0;
}

@container (min-width: 760px) {
  .odometer-pricing__plans {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: start;
    max-width: none;
  }
}

.odometer-pricing__plan {
  --op-pfg: var(--op-fg);
  --op-pmuted: var(--op-muted);
  --op-pline: var(--op-line);
  display: flex;
  flex-direction: column;
  padding: 28px;
  border: 1px solid var(--op-line);
  border-radius: 24px;
  background: var(--op-card);
  color: var(--op-pfg);
}

.odometer-pricing__plan[data-featured] {
  --op-pfg: var(--cg-ink, #121210);
  --op-pmuted:rgba(18,18,16,0.82);
  --op-pline: rgba(18, 18, 16, 0.14);
  border-color: var(--op-accent);
  background: var(--op-accent);
}

.odometer-pricing__plan-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.odometer-pricing__plan h3 {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
}

.odometer-pricing__badge {
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--cg-ink, #121210);
  color: var(--op-accent);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.odometer-pricing__desc {
  min-height: 3em;
  margin: 10px 0 0;
  color: var(--op-pmuted);
  font-size: 0.9375rem;
  line-height: 1.5;
}

.odometer-pricing__price {
  display: flex;
  align-items: flex-start;
  margin-top: 26px;
  font-size: clamp(3.25rem, 6cqi, 4.25rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.odometer-pricing__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.odometer-pricing__currency {
  margin: 0.12em 0.04em 0 0;
  font-size: 0.42em;
  letter-spacing: 0;
}

.odometer-pricing__number {
  display: inline-flex;
  font-variant-numeric: tabular-nums;
}

.odometer-pricing__col {
  display: inline-block;
  width: 0.6em;
  height: 1em;
  overflow: hidden;
  transition:
    width 0.5s cubic-bezier(0.3, 0.7, 0.2, 1),
    opacity 0.3s;
}

.odometer-pricing__col[data-blank] {
  width: 0;
  opacity: 0;
}

.odometer-pricing__wheel {
  display: flex;
  flex-direction: column;
  transform: translateY(calc(var(--op-d) * -1em));
  transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--op-i) * 70ms);
}

.odometer-pricing__wheel span {
  display: block;
  height: 1em;
  text-align: center;
}

.odometer-pricing__per {
  display: flex;
  flex-direction: column;
  align-self: flex-end;
  margin: 0 0 0.1em 0.2em;
  color: var(--op-pmuted);
  font-size: 0.24em;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0;
}

.odometer-pricing__per small {
  font-size: 0.8em;
}

.odometer-pricing__cta {
  display: grid;
  place-items: center;
  height: 48px;
  margin-top: 26px;
  border: 1px solid var(--op-pline);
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

.odometer-pricing__cta:hover {
  border-color: var(--op-pfg);
}

.odometer-pricing__plan[data-featured] .odometer-pricing__cta {
  border-color: var(--cg-ink, #121210);
  background: var(--cg-ink, #121210);
  color: var(--op-accent);
}

.odometer-pricing__plan[data-featured] .odometer-pricing__cta:hover {
  background: #2a2a26;
}

.odometer-pricing__cta:focus-visible {
  outline: 2px solid var(--op-pfg);
  outline-offset: 3px;
}

.odometer-pricing__features {
  display: grid;
  gap: 12px;
  margin: 26px 0 0;
  padding: 24px 0 0;
  border-top: 1px solid var(--op-pline);
  list-style: none;
  font-size: 0.9375rem;
}

.odometer-pricing__features li {
  display: flex;
  align-items: center;
  gap: 10px;
}

.odometer-pricing__features svg {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--op-accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.odometer-pricing__plan[data-featured] .odometer-pricing__features svg {
  stroke: var(--cg-ink, #121210);
}

@media (prefers-reduced-motion: reduce) {
  .odometer-pricing__wheel,
  .odometer-pricing__col,
  .odometer-pricing__thumb {
    transition: none;
  }
}

.odometer-pricing[data-theme='light'] {background-image: var(--cg-decoration, radial-gradient(ellipse at 25% 0%,#fff,transparent 65%));}
.odometer-pricing h2 {font-weight: 700; letter-spacing: -.06em;}
`;export{e as default};