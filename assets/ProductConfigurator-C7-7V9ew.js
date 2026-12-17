var e=`.cg-pcf {
  --pcf-accent: var(--cg-accent, var(--pcf-accent-prop, #d99bc6));
  --pcf-on-accent: var(--cg-accent-text, var(--cg-ink, #22101c));
  --pcf-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --pcf-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --pcf-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  --pcf-ctl: color-mix(in oklab, var(--pcf-fg) 46%, var(--pcf-bg));
  position: relative;
  isolation: isolate;
  overflow: clip;
  display: grid;
  align-content: center;
  box-sizing: border-box;
  width: 100%;
  padding: clamp(48px, 8vw, 112px) clamp(16px, 5vw, 64px);
  background: var(--pcf-bg);
  color: var(--pcf-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-pcf[data-theme='dark'] {
  --pcf-bg: var(--cg-bg, #141117);
  --pcf-fg: var(--cg-fg, #f4eef3);
  --pcf-muted: var(--cg-muted, #b5a8b3);
  --pcf-card: var(--cg-card, #1d1920);
  --pcf-border: var(--cg-border, #3a3140);
  --pcf-mark: var(--pcf-accent);
  --pcf-focus: var(--cg-focus, var(--pcf-accent));
  --pcf-wall: #231d27;
  --pcf-floor: #2c2431;
}
.cg-pcf[data-theme='light'] {
  --pcf-bg: var(--cg-bg, #f8f5f7);
  --pcf-fg: var(--cg-fg, #221a21);
  --pcf-muted: var(--cg-muted, #675a65);
  --pcf-card: var(--cg-card, #ffffff);
  --pcf-border: var(--cg-border, #e4d9e1);
  --pcf-mark: color-mix(in oklab, var(--pcf-accent) 52%, #000);
  --pcf-focus: var(--cg-focus, var(--pcf-mark));
  --pcf-wall: #efe7ec;
  --pcf-floor: #e2d6de;
}
.cg-pcf *,
.cg-pcf *::before,
.cg-pcf *::after {
  box-sizing: border-box;
}

/* Decoration: a soft mauve wash in two corners */
.cg-pcf__glow {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(45% 40% at 0% 0%, color-mix(in oklab, var(--pcf-accent) 14%, transparent), transparent 70%),
    radial-gradient(40% 40% at 100% 100%, color-mix(in oklab, var(--pcf-accent) 10%, transparent), transparent 70%);
}
.cg-pcf[data-decoration='none'] .cg-pcf__glow {
  display: none;
}

.cg-pcf__inner {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  container-type: inline-size;
}
.cg-pcf__grid {
  display: grid;
  gap: 32px 56px;
}
@container (min-width: 820px) {
  .cg-pcf__grid {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    align-items: start;
  }
  .cg-pcf__stage-wrap {
    position: sticky;
    top: 24px;
  }
}

/* The preview */
.cg-pcf__stage-wrap {
  display: grid;
  justify-items: start;
  gap: 12px;
  min-width: 0;
}
.cg-pcf__stage {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  max-height: 82vh;
  margin: 0;
  overflow: clip;
  border-radius: 32px;
  background: linear-gradient(180deg, var(--pcf-wall) 0 76%, var(--pcf-floor) 76%);
  box-shadow:
    0 2px 6px rgb(0 0 0 / 0.3),
    0 60px 110px -50px rgb(0 0 0 / 0.75),
    0 20px 44px -28px color-mix(in oklab, var(--pcf-accent) 40%, transparent);
}
.cg-pcf__stage::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 45% at 50% 30%, color-mix(in oklab, var(--pcf-accent) 16%, transparent), transparent 75%);
  pointer-events: none;
}
.cg-pcf__stage::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, color-mix(in oklab, white 5%, transparent), transparent 24%),
    radial-gradient(60% 30% at 50% 100%, rgb(0 0 0 / 0.35), transparent 70%);
  mix-blend-mode: overlay;
  pointer-events: none;
}
.cg-pcf__stage::before {
  box-shadow: inset 0 -1px 0 color-mix(in oklab, white 10%, transparent);
}
.cg-pcf[data-decoration='none'] .cg-pcf__stage::before {
  display: none;
}
.cg-pcf__svg {
  position: absolute;
  inset: 4% 4% 13%;
  width: 92%;
  height: 83%;
  overflow: visible;
}
.cg-pcf__lamp {
  transform-box: view-box;
  transform-origin: 160px 374px;
  transform: scale(var(--pcf-scale, 0.87));
  transition: transform 0.7s var(--pcf-ease);
}
.cg-pcf__shade {
  fill: var(--pcf-shade);
  transition: fill 0.6s ease;
}
.cg-pcf__base {
  fill: var(--pcf-base);
  transition: fill 0.6s ease;
}
.cg-pcf__stem {
  fill: var(--pcf-trim);
  transition: fill 0.6s ease;
}
.cg-pcf__tex {
  opacity: 0;
  transition: opacity 0.5s ease;
}
.cg-pcf__stage[data-finish='wood'] .cg-pcf__tex[data-k='wood'],
.cg-pcf__stage[data-finish='stone'] .cg-pcf__tex[data-k='stone'],
.cg-pcf__stage[data-finish='metal'] .cg-pcf__tex[data-k='metal'] {
  opacity: 1;
}
.cg-pcf__light {
  opacity: 0;
  transition: opacity 0.6s ease;
}
.cg-pcf__stage[data-lit] .cg-pcf__light {
  opacity: 1;
}
.cg-pcf__bulb {
  fill: #fff4dc;
  opacity: 0.3;
  transition: opacity 0.5s ease;
}
.cg-pcf__stage[data-lit] .cg-pcf__bulb {
  opacity: 1;
}
.cg-pcf__rim {
  fill: #1a1418;
  opacity: 0.45;
  transition: fill 0.5s ease, opacity 0.5s ease;
}
.cg-pcf__stage[data-lit] .cg-pcf__rim {
  fill: #ffd9a3;
  opacity: 0.9;
}
.cg-pcf__shadow {
  fill: #000;
  opacity: 0.28;
  filter: blur(6px);
}
.cg-pcf__ruler path {
  fill: none;
  stroke: var(--pcf-muted);
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}
.cg-pcf__caption {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  display: flex;
}
.cg-pcf__caption span {
  max-width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--pcf-border);
  border-radius: 12px;
  background: var(--pcf-card);
  color: var(--pcf-fg);
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.2), 0 14px 28px -18px rgb(0 0 0 / 0.55);
}

.cg-pcf__ghost-btn,
.cg-pcf__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  font: inherit;
  cursor: pointer;
}
.cg-pcf__ghost-btn {
  padding: 0 16px;
  border: 1px solid var(--pcf-ctl);
  border-radius: 999px;
  background: var(--pcf-card);
  color: var(--pcf-fg);
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.18), 0 10px 22px -16px rgb(0 0 0 / 0.5);
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}
.cg-pcf__ghost-btn:hover {
  background: color-mix(in oklab, var(--pcf-accent) 10%, var(--pcf-card));
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgb(0 0 0 / 0.18), 0 14px 26px -16px rgb(0 0 0 / 0.55);
}
.cg-pcf__ghost-btn[aria-pressed='true'] {
  border-color: var(--pcf-mark);
  background: color-mix(in oklab, var(--pcf-accent) 16%, var(--pcf-bg));
}
.cg-pcf__ghost-btn[aria-pressed='true'] svg {
  fill: color-mix(in oklab, var(--pcf-accent) 60%, transparent);
}
.cg-pcf__ghost-btn:focus-visible,
.cg-pcf__cta:focus-visible {
  outline: 3px solid var(--pcf-focus);
  outline-offset: 3px;
}

/* The form */
.cg-pcf__form {
  min-width: 0;
}
.cg-pcf__head {
  margin-bottom: 28px;
}
.cg-pcf__eyebrow {
  display: inline-block;
  margin: 0 0 16px;
  padding: 4px 10px;
  border: 1px dashed var(--pcf-mark);
  border-radius: 999px;
  font: 600 12px/1.3 var(--pcf-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-pcf__title {
  margin: 0;
  font-family: var(--pcf-display);
  font-size: clamp(32px, 5cqi, 60px);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-pcf__text {
  max-width: 54ch;
  margin: 14px 0 0;
  color: var(--pcf-muted);
  font-size: 16px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-pcf__empty {
  margin: 0 0 24px;
  padding: 20px;
  border: 1px dashed var(--pcf-border);
  border-radius: 16px;
  color: var(--pcf-muted);
}
.cg-pcf__group {
  min-width: 0;
  margin: 0 0 26px;
  padding: 0;
  border: 0;
}
.cg-pcf__legend {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
  width: 100%;
  margin: 0 0 12px;
  padding: 0;
}
.cg-pcf__legend-label {
  color: var(--pcf-muted);
  font: 600 12px/1.3 var(--pcf-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-pcf__legend-value {
  font-size: 15px;
  font-weight: 650;
  overflow-wrap: anywhere;
}
.cg-pcf__options {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 190px), 1fr));
  gap: 10px;
}
.cg-pcf__group[data-display='swatch'] .cg-pcf__options {
  display: flex;
  flex-wrap: wrap;
}
.cg-pcf__group[data-display='size'] .cg-pcf__options {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 120px), 1fr));
}

.cg-pcf__opt {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  min-height: 48px;
  padding: 10px 12px 10px 14px;
  border: 1px solid var(--pcf-ctl);
  border-radius: 16px;
  background: var(--pcf-card);
  color: var(--pcf-fg);
  cursor: pointer;
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.14);
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}
.cg-pcf__group[data-display='swatch'] .cg-pcf__opt {
  flex: 0 1 auto;
  max-width: 100%;
  padding: 7px 10px 7px 8px;
  border-radius: 999px;
}
.cg-pcf__group[data-display='tile'] .cg-pcf__opt {
  align-items: flex-start;
  padding: 14px 12px 14px 16px;
}
.cg-pcf__opt:hover:not([data-sold]) {
  background: color-mix(in oklab, var(--pcf-accent) 8%, var(--pcf-card));
  box-shadow: 0 10px 22px -14px rgb(0 0 0 / 0.5);
  transform: translateY(-1px);
}
.cg-pcf__opt:has(.cg-pcf__radio:checked) {
  border-color: var(--pcf-mark);
  box-shadow:
    inset 0 0 0 1px var(--pcf-mark),
    0 10px 24px -14px color-mix(in oklab, var(--pcf-accent) 55%, transparent);
  background: color-mix(in oklab, var(--pcf-accent) 12%, var(--pcf-card));
}
.cg-pcf__opt:has(.cg-pcf__radio:focus-visible) {
  outline: 3px solid var(--pcf-focus);
  outline-offset: 2px;
}
.cg-pcf__opt[data-sold] {
  border-style: dashed;
  background: transparent;
  cursor: not-allowed;
}
.cg-pcf__radio {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: inherit;
}
.cg-pcf__swatch {
  flex: none;
  width: 28px;
  height: 28px;
  border: 1px solid var(--pcf-ctl);
  border-radius: 50%;
  box-shadow:
    inset 0 0 0 2px color-mix(in oklab, var(--pcf-card) 35%, transparent),
    inset 0 -3px 5px rgb(0 0 0 / 0.22),
    inset 0 2px 3px rgb(255 255 255 / 0.3),
    0 2px 4px rgb(0 0 0 / 0.25);
}
.cg-pcf__opt[data-sold] .cg-pcf__swatch {
  background-image: linear-gradient(135deg, transparent 46%, var(--pcf-fg) 46% 54%, transparent 54%) !important;
}
.cg-pcf__opt-body {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.cg-pcf__opt-name {
  font-size: 15px;
  font-weight: 650;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-pcf__opt-detail,
.cg-pcf__opt-price,
.cg-pcf__sold {
  color: var(--pcf-muted);
  font-size: 13px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-pcf__opt-price {
  font-family: var(--pcf-mono);
  font-variant-numeric: tabular-nums;
}
.cg-pcf__sold {
  font-style: italic;
}
.cg-pcf__check {
  display: grid;
  place-items: center;
  flex: none;
  align-self: center;
  width: 22px;
  height: 22px;
  margin-left: auto;
  border-radius: 50%;
  background: var(--pcf-accent);
  color: var(--pcf-on-accent);
  opacity: 0;
  transform: scale(0.5);
  box-shadow: 0 4px 10px -4px color-mix(in oklab, var(--pcf-accent) 70%, transparent);
  transition: opacity 0.2s ease, transform 0.3s var(--pcf-ease);
}
.cg-pcf__group[data-display='tile'] .cg-pcf__check {
  align-self: flex-start;
}
.cg-pcf__opt:has(.cg-pcf__radio:checked) .cg-pcf__check {
  opacity: 1;
  transform: none;
}

/* Total and cart */
.cg-pcf__total {
  margin-top: 8px;
  padding-top: 20px;
  border-top: 1px solid var(--pcf-border);
}
.cg-pcf__lines {
  display: grid;
  gap: 8px;
  margin: 0;
}
.cg-pcf__line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  font-size: 14px;
}
.cg-pcf__line dt {
  display: grid;
  min-width: 0;
  overflow-wrap: anywhere;
}
.cg-pcf__line small {
  color: var(--pcf-muted);
  font-size: 12px;
}
.cg-pcf__line dd {
  margin: 0;
  font-family: var(--pcf-mono);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.cg-pcf__price {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 16px;
  margin: 16px 0 18px;
}
.cg-pcf__price-label {
  color: var(--pcf-muted);
  font: 600 12px/1.3 var(--pcf-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.cg-pcf__price-num {
  font-family: var(--pcf-display);
  font-size: clamp(32px, 5cqi, 48px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.cg-pcf__blocked {
  margin: 0 0 14px;
  padding: 10px 14px;
  border-left: 3px solid var(--pcf-mark);
  border-radius: 4px;
  background: color-mix(in oklab, var(--pcf-accent) 10%, var(--pcf-bg));
  font-size: 14px;
  line-height: 1.5;
}
.cg-pcf__cta {
  flex-wrap: wrap;
  width: 100%;
  min-height: 56px;
  padding: 10px 24px;
  border: 0;
  border-radius: 999px;
  background: linear-gradient(180deg, color-mix(in oklab, white 16%, var(--pcf-accent)), var(--pcf-accent));
  color: var(--pcf-on-accent);
  font-size: 16px;
  font-weight: 700;
  text-align: center;
  box-shadow:
    0 2px 4px rgb(0 0 0 / 0.25),
    0 22px 42px -20px color-mix(in oklab, var(--pcf-accent) 68%, transparent),
    inset 0 1px 0 color-mix(in oklab, white 28%, transparent);
  transition: transform 0.25s var(--pcf-ease), filter 0.2s ease, box-shadow 0.25s ease;
}
.cg-pcf__cta:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow:
    0 2px 4px rgb(0 0 0 / 0.25),
    0 28px 52px -20px color-mix(in oklab, var(--pcf-accent) 72%, transparent),
    inset 0 1px 0 color-mix(in oklab, white 32%, transparent);
}
.cg-pcf__cta:disabled {
  background: color-mix(in oklab, var(--pcf-fg) 12%, var(--pcf-bg));
  color: var(--pcf-muted);
  cursor: not-allowed;
  box-shadow: none;
}
.cg-pcf__cta[aria-disabled='true'] {
  cursor: progress;
}
.cg-pcf__cta-price {
  font-variant-numeric: tabular-nums;
}
.cg-pcf__status {
  min-height: 1.45em;
  margin: 12px 0 0;
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-pcf__status[data-state='error'] {
  padding-left: 12px;
  border-left: 3px solid var(--pcf-mark);
}
.cg-pcf__note {
  margin: 8px 0 0;
  color: var(--pcf-muted);
  font-size: 13px;
  line-height: 1.5;
}
.cg-pcf__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .cg-pcf__lamp,
  .cg-pcf__shade,
  .cg-pcf__base,
  .cg-pcf__stem,
  .cg-pcf__tex,
  .cg-pcf__light,
  .cg-pcf__bulb,
  .cg-pcf__rim,
  .cg-pcf__ghost-btn,
  .cg-pcf__opt,
  .cg-pcf__check,
  .cg-pcf__cta {
    transition: none;
  }
  .cg-pcf__cta:hover:not(:disabled) {
    transform: none;
  }
  .cg-pcf__ghost-btn:hover,
  .cg-pcf__opt:hover:not([data-sold]) {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-pcf__glow,
  .cg-pcf__stage::before,
  .cg-pcf__stage::after {
    display: none;
  }
  .cg-pcf__svg,
  .cg-pcf__swatch {
    forced-color-adjust: none;
  }
  .cg-pcf__stage {
    border: 1px solid CanvasText;
    box-shadow: none;
  }
  .cg-pcf__opt,
  .cg-pcf__ghost-btn,
  .cg-pcf__eyebrow {
    border-color: ButtonText;
  }
  .cg-pcf__opt:has(.cg-pcf__radio:checked) {
    border: 3px solid Highlight;
  }
  .cg-pcf__opt[data-sold] {
    border-color: GrayText;
    color: GrayText;
  }
  .cg-pcf__check {
    border: 2px solid CanvasText;
  }
  .cg-pcf__ghost-btn[aria-pressed='true'] {
    border-width: 3px;
  }
  .cg-pcf__cta {
    border: 2px solid ButtonText;
  }
  .cg-pcf__blocked,
  .cg-pcf__status[data-state='error'] {
    border-color: CanvasText;
  }
}
`;export{e as default};