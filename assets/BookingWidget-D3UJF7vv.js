var e=`.booking-widget {
  --bk-bg: var(--cg-bg, #121210);
  --bk-fg: var(--cg-fg, #ece8df);
  --bk-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --bk-faint: rgba(236, 232, 223, 0.26);
  --bk-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --bk-card: var(--cg-card, #1b1b18);
  --bk-soft: rgba(236, 232, 223, 0.06);
  --bk-bad: #e0876a;
  container-type: inline-size;
  background: var(--bk-bg);
  color: var(--bk-fg);
}

.booking-widget[data-theme='light'] {
  --bk-bg: var(--cg-bg, #def6f1);
  --bk-fg: var(--cg-fg, #123733);
  --bk-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --bk-faint: rgba(18, 18, 16, 0.26);
  --bk-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --bk-card: var(--cg-card, #ffffff);
  --bk-soft: rgba(18, 18, 16, 0.05);
  --bk-bad: #b5482a;
}

.booking-widget__inner {
  display: grid;
  gap: clamp(36px, 5cqi, 64px);
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.booking-widget__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  min-width: 0;
}

.booking-widget__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--bk-muted);
}

.booking-widget__title {
  max-width: 11em;
  margin: 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.booking-widget__text {
  max-width: 28em;
  margin: 0;
  color: var(--bk-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.booking-widget__services {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 460px;
  margin-top: 12px;
}

.booking-widget__service {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 16px 18px;
  border: 1px solid var(--bk-line);
  border-radius: 16px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s;
}

.booking-widget__service:hover:not(:disabled) {
  background: var(--bk-soft);
}

.booking-widget__service[data-on] {
  border-color: var(--bk-accent);
  background: var(--bk-soft);
}

.booking-widget__service:disabled {
  cursor: default;
}

.booking-widget__service:focus-visible {
  outline: 2px solid var(--cg-focus,var(--bk-fg));
  outline-offset: 2px;
}

.booking-widget__radio {
  position: relative;
  width: 20px;
  height: 20px;
  border: 1.5px solid var(--bk-faint);
  border-radius: 50%;
  transition: border-color 0.2s;
}

.booking-widget__radio::after {
  content: '';
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  background: var(--bk-accent);
  transform: scale(0);
  transition: transform 0.25s cubic-bezier(0.3, 1.6, 0.5, 1);
}

.booking-widget__service[data-on] .booking-widget__radio {
  border-color: var(--bk-accent);
}

.booking-widget__service[data-on] .booking-widget__radio::after {
  transform: scale(1);
}

.booking-widget__service-name {
  font-size: 16px;
  font-weight: 500;
}

.booking-widget__service-meta {
  color: var(--bk-muted);
  font-size: 14px;
  white-space: nowrap;
}

.booking-widget__note {
  margin: 0 0 0 4px;
  color: var(--bk-muted);
  font-size: 13px;
}

.booking-widget__card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: clamp(20px, 3.4cqi, 32px);
  border: 1px solid var(--bk-line);
  border-radius: 28px;
  background: var(--bk-card);
}

.booking-widget__month {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.booking-widget__month-label {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.booking-widget__arrow {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--bk-line);
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 16px;
  cursor: pointer;
  transition:
    background 0.2s,
    opacity 0.2s;
}

.booking-widget__arrow:hover:not(:disabled) {
  background: var(--bk-soft);
}

.booking-widget__arrow:disabled {
  opacity: 0.3;
  cursor: default;
}

.booking-widget__arrow:focus-visible {
  outline: 2px solid var(--cg-focus,var(--bk-fg));
  outline-offset: 2px;
}

.booking-widget__weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  color: var(--bk-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  text-align: center;
}

.booking-widget__days {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
  animation: booking-widget-fade 0.35s;
}

@keyframes booking-widget-fade {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.booking-widget__day {
  position: relative;
  aspect-ratio: 1;
  max-height: 48px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s,
    transform 0.2s;
}

.booking-widget__day:hover:not(:disabled) {
  background: var(--bk-soft);
}

.booking-widget__day:disabled {
  color: var(--bk-faint);
  cursor: default;
}

.booking-widget__day[data-today]::after {
  content: '';
  position: absolute;
  bottom: 6px;
  left: 50%;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  border-radius: 50%;
  background: var(--bk-accent);
}

.booking-widget__day[data-on] {
  background: var(--bk-accent);
  color: var(--cg-ink, #121210);
  font-weight: 600;
  transform: scale(1.04);
}

.booking-widget__day[data-on]::after {
  background: var(--cg-ink, #121210);
}

.booking-widget__day:focus-visible {
  outline: 2px solid var(--cg-focus,var(--bk-fg));
  outline-offset: 1px;
}

.booking-widget__blank {
  aspect-ratio: 1;
  max-height: 48px;
}

.booking-widget__times {
  min-height: 112px;
  padding-top: 16px;
  border-top: 1px solid var(--bk-line);
}

.booking-widget__times-label {
  margin: 0 0 12px;
  color: var(--bk-muted);
  font-size: 14px;
}

.booking-widget__hint {
  margin: 0;
  padding-top: 28px;
  color: var(--bk-muted);
  font-size: 14px;
  text-align: center;
}

.booking-widget__slots {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
  gap: 8px;
}

.booking-widget__slot {
  padding: 10px 8px;
  border: 1px solid var(--bk-line);
  border-radius: 12px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  animation: booking-widget-fade 0.35s backwards;
  animation-delay: calc(var(--bk-i) * 30ms);
  transition:
    border-color 0.2s,
    background 0.2s,
    color 0.2s;
}

.booking-widget__slot:hover:not(:disabled) {
  border-color: var(--bk-accent);
}

.booking-widget__slot:disabled {
  color: var(--bk-faint);
  text-decoration: line-through;
  cursor: default;
}

.booking-widget__slot[data-on] {
  border-color: var(--bk-accent);
  background: var(--bk-accent);
  color: var(--cg-ink, #121210);
  font-weight: 600;
}

.booking-widget__slot:focus-visible {
  outline: 2px solid var(--cg-focus,var(--bk-fg));
  outline-offset: 2px;
}

.booking-widget__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-top: 16px;
  border-top: 1px solid var(--bk-line);
}

.booking-widget__pick {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  margin: 0;
  color: var(--bk-muted);
  font-size: 14px;
}

.booking-widget__pick strong {
  color: var(--bk-fg);
  font-weight: 600;
}

.booking-widget__error {
  color: var(--bk-bad);
}

.booking-widget__book {
  padding: 14px 22px;
  border: 0;
  border-radius: 999px;
  background: var(--bk-accent);
  color: var(--cg-ink, #121210);
  font: inherit;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.2s,
    opacity 0.2s;
}

.booking-widget__book:hover:not(:disabled) {
  transform: translateY(-1px);
}

.booking-widget__book:disabled {
  opacity: 0.35;
  cursor: default;
}

.booking-widget__book[data-sending] {
  cursor: progress;
  animation: booking-widget-pulse 0.9s infinite alternate;
}

@keyframes booking-widget-pulse {
  to {
    opacity: 0.6;
  }
}

.booking-widget__book:focus-visible {
  outline: 2px solid var(--bk-fg);
  outline-offset: 3px;
}

.booking-widget__done {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 24px 4px;
  text-align: center;
  animation: booking-widget-fade 0.45s;
}

.booking-widget__done-icon {
  width: 64px;
  height: 64px;
  fill: none;
  stroke: var(--bk-accent);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.booking-widget__done-icon circle {
  stroke-dasharray: 151;
  stroke-dashoffset: 151;
  animation: booking-widget-draw 0.6s 0.1s forwards;
}

.booking-widget__done-icon path {
  stroke-dasharray: 36;
  stroke-dashoffset: 36;
  animation: booking-widget-draw 0.35s 0.6s forwards;
}

@keyframes booking-widget-draw {
  to {
    stroke-dashoffset: 0;
  }
}

.booking-widget__done-title {
  margin: 0;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.booking-widget__summary {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 380px;
  margin: 4px 0 0;
  text-align: left;
}

.booking-widget__summary-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid var(--bk-line);
  font-size: 15px;
}

.booking-widget__summary-row dt {
  color: var(--bk-muted);
}

.booking-widget__summary-row dd {
  margin: 0;
  font-weight: 500;
  text-align: right;
}

.booking-widget__ghost {
  margin-top: 6px;
  padding: 12px 20px;
  border: 1px solid var(--bk-line);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}

.booking-widget__ghost:hover {
  background: var(--bk-soft);
}

.booking-widget__ghost:focus-visible {
  outline: 2px solid var(--cg-focus,var(--bk-fg));
  outline-offset: 2px;
}

@container (min-width: 820px) {
  .booking-widget__inner {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    align-items: start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .booking-widget__days,
  .booking-widget__slot,
  .booking-widget__done,
  .booking-widget__book[data-sending] {
    animation: none;
  }

  .booking-widget__done-icon circle,
  .booking-widget__done-icon path {
    animation: none;
    stroke-dashoffset: 0;
  }
}

.booking-widget[data-theme='light'] {background-image: var(--cg-decoration, radial-gradient(ellipse at 30% 0%,#f6fffc,transparent 75%));}
.booking-widget h2 {letter-spacing: -.06em; font-weight: 550;}

.booking-widget:has(canvas){font-family:var(--cg-font-body,system-ui,sans-serif)!important}
.booking-widget__inner:has(canvas){max-width:1500px;align-items:center;padding:clamp(20px,4cqi,60px);gap:24px;grid-template-columns:minmax(0,1fr)}
.booking-widget__dial{width:100%;max-width:560px;margin:auto;text-align:center;min-width:0}
.booking-widget__dial canvas{display:block;width:100%;aspect-ratio:1;color:var(--bk-accent);cursor:pointer;mask-image:radial-gradient(closest-side,#000 94%,transparent 100%)}
.booking-widget__dial figcaption{font-size:13px;color:var(--bk-muted)}
.booking-widget__inner:has(canvas) button{transition:transform .42s cubic-bezier(.2,1.55,.35,1),background-color .25s ease-out}
.booking-widget__inner:has(canvas) .booking-widget__service{padding:14px 10px;gap:8px}
.booking-widget__inner:has(canvas) .booking-widget__card{min-width:0;padding:clamp(14px,2cqi,28px)}
@container(min-width:940px){.booking-widget__inner:has(canvas){grid-template-columns:minmax(235px,.9fr) minmax(0,1.32fr) minmax(325px,1.08fr);gap:12px}}
@media(prefers-reduced-motion:no-preference){.booking-widget__inner:has(canvas) button:enabled:hover{transform:translateY(-2px) scale(1.025)}
.booking-widget__inner:has(canvas) button:enabled:active{transform:scale(.96)}}
@media(prefers-reduced-motion:reduce){.booking-widget__inner:has(canvas) button{transition:none}}
.booking-widget__inner:has(canvas) .booking-widget__day:disabled{color:var(--bk-muted);opacity:.7}.booking-widget__inner:has(canvas) .booking-widget__book:disabled{opacity:.65}.booking-widget__inner:has(canvas) .booking-widget__service-meta{font-size:13px}
`;export{e as default};