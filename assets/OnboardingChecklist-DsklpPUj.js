var e=`.cg-onb {
  --onb-accent: var(--cg-accent, var(--onb-accent-prop, #ffdd33));
  --onb-focus: var(--cg-focus, var(--onb-accent));
  --onb-ink: var(--cg-ink, #131316);
  --onb-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  box-sizing: border-box;
  width: min(620px, 100%);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-onb:focus {
  outline: none;
}
.cg-onb[data-theme='dark'] {
  --onb-bg: var(--cg-card, #15140f);
  --onb-fg: var(--cg-card-fg, var(--cg-fg, #f5f2e9));
  --onb-muted: var(--cg-muted, #a29d8f);
  --onb-border: var(--cg-border, #2d2a22);
  --onb-fill: var(--onb-accent);
  --onb-on-fill: var(--onb-ink);
  --onb-strong: var(--onb-accent);
  --onb-soft: color-mix(in oklab, var(--onb-accent) 7%, var(--onb-bg));
  --onb-shadow: 0 34px 80px -40px rgb(0 0 0 / 0.8);
}
.cg-onb[data-theme='light'] {
  --onb-bg: var(--cg-card, #ffffff);
  --onb-fg: var(--cg-card-fg, var(--cg-fg, #1b1912));
  --onb-muted: var(--cg-muted, #615c50);
  --onb-border: var(--cg-border, #e7e1d1);
  --onb-fill: color-mix(in oklab, var(--onb-accent) 50%, #000);
  --onb-on-fill: #ffffff;
  --onb-strong: color-mix(in oklab, var(--onb-accent) 50%, #000);
  --onb-soft: color-mix(in oklab, var(--onb-accent) 12%, var(--onb-bg));
  --onb-shadow: 0 34px 80px -46px rgb(60 46 10 / 0.35);
}

.cg-onb__card {
  position: relative;
  isolation: isolate;
  box-sizing: border-box;
  container-type: inline-size;
  overflow: hidden;
  padding: 20px;
  border: 1px solid var(--onb-border);
  border-radius: 20px;
  background: var(--onb-bg);
  color: var(--onb-fg);
  box-shadow: var(--onb-shadow);
  transition: opacity 0.34s ease, transform 0.38s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-onb__card[hidden] {
  display: none;
}
.cg-onb__card[data-leaving] {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}
.cg-onb__card::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(160px 140px at 58px 58px, color-mix(in oklab, var(--onb-accent) 20%, transparent), transparent 75%),
    linear-gradient(90deg, color-mix(in oklab, var(--onb-accent) 70%, transparent), transparent 55%) top / 100% 2px no-repeat;
  pointer-events: none;
}
.cg-onb[data-decoration='none'] .cg-onb__card::before {
  display: none;
}

/* Head */
.cg-onb__head {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-areas: 'ring intro dismiss';
  align-items: start;
  gap: 16px;
}
.cg-onb__ring {
  grid-area: ring;
  position: relative;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
}
.cg-onb__svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.cg-onb__track,
.cg-onb__seg {
  fill: none;
  stroke-width: 7;
}
.cg-onb__track {
  stroke: color-mix(in oklab, var(--onb-fg) 14%, transparent);
}
.cg-onb__seg {
  stroke: var(--onb-fill);
  opacity: 0;
  transition: opacity 0.4s ease;
}
.cg-onb__seg[data-on] {
  opacity: 1;
}
.cg-onb__count {
  position: relative;
  font-family: var(--cg-font-display, inherit);
  font-size: 21px;
  font-weight: 650;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  transition: opacity 0.3s ease, transform 0.4s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-onb__of {
  color: var(--onb-muted);
  font-size: 13px;
  font-weight: 500;
}
.cg-onb__badge {
  position: absolute;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--onb-fill);
  color: var(--onb-on-fill);
  opacity: 0;
  transform: scale(0.55);
  transition: opacity 0.3s ease, transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);
}
.cg-onb__card[data-complete] .cg-onb__badge {
  opacity: 1;
  transform: scale(1);
}
.cg-onb__card[data-complete] .cg-onb__count {
  opacity: 0;
  transform: scale(0.7);
}
.cg-onb__spark {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 3px;
  height: 10px;
  margin: -5px 0 0 -1.5px;
  border-radius: 3px;
  background: var(--onb-fill);
  opacity: 0;
  pointer-events: none;
}

.cg-onb__intro {
  grid-area: intro;
  min-width: 0;
}
.cg-onb__eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin: 2px 0 6px;
  color: var(--onb-strong);
  font: 600 11.5px/1.3 var(--onb-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.cg-onb__note {
  padding: 3px 8px;
  border: 1px solid var(--onb-border);
  border-radius: 999px;
  color: var(--onb-muted);
  letter-spacing: 0.06em;
  text-transform: none;
  font-size: 11px;
}
.cg-onb__title {
  margin: 0;
  font-family: var(--cg-font-display, inherit);
  font-size: 21px;
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;
}
.cg-onb__text {
  margin: 6px 0 0;
  color: var(--onb-muted);
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-onb__progress {
  margin: 8px 0 0;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.cg-onb__dismiss {
  grid-area: dismiss;
  justify-self: end;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--onb-border);
  border-radius: 12px;
  background: transparent;
  color: var(--onb-fg);
  font: 600 13px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  visibility: hidden;
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0s linear 0.3s, border-color 0.2s ease;
}
.cg-onb__dismiss[data-ready] {
  visibility: visible;
  opacity: 1;
  transform: none;
  transition: opacity 0.3s ease 0.25s, transform 0.3s ease 0.25s, visibility 0s, border-color 0.2s ease;
}
.cg-onb__dismiss:hover {
  border-color: var(--onb-strong);
}

/* Steps */
.cg-onb__list {
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--onb-border);
}
.cg-onb__step {
  border-bottom: 1px solid var(--onb-border);
}
.cg-onb__step:last-child {
  border-bottom: 0;
}
.cg-onb__row {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 0;
}
.cg-onb__check {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  cursor: pointer;
}
.cg-onb__box {
  appearance: none;
  box-sizing: border-box;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 2px solid var(--onb-muted);
  border-radius: 7px;
  background: transparent;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.cg-onb__box:checked {
  border-color: var(--onb-fill);
  background: var(--onb-fill);
}
.cg-onb__box:focus-visible {
  outline: 2px solid var(--onb-focus);
  outline-offset: 3px;
}
.cg-onb__tick {
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -8px 0 0 -8px;
  color: var(--onb-on-fill);
  opacity: 0;
  transform: scale(0.5);
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
}
.cg-onb__box:checked + .cg-onb__tick {
  opacity: 1;
  transform: scale(1);
}
.cg-onb__toggle {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 10px;
  min-width: 0;
  min-height: 44px;
  padding: 6px 8px 6px 6px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.cg-onb__toggle[data-static] {
  cursor: default;
}
.cg-onb__toggle:focus-visible,
.cg-onb__dismiss:focus-visible,
.cg-onb__action:focus-visible {
  outline: 2px solid var(--onb-focus);
  outline-offset: 2px;
}
.cg-onb__name {
  flex: 1;
  min-width: 0;
  font-size: 15px;
  font-weight: 550;
  line-height: 1.4;
  overflow-wrap: anywhere;
  text-decoration: line-through;
  text-decoration-color: transparent;
  text-decoration-thickness: 1.5px;
  transition: color 0.2s ease, text-decoration-color 0.2s ease;
}
.cg-onb__step[data-done] .cg-onb__name {
  color: var(--onb-muted);
  text-decoration-color: currentColor;
}
.cg-onb__meta {
  flex: none;
  color: var(--onb-muted);
  font: 500 12px/1 var(--onb-mono);
  white-space: nowrap;
}
.cg-onb__chev {
  flex: none;
  color: var(--onb-muted);
  transition: transform 0.3s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-onb__toggle[aria-expanded='true'] .cg-onb__chev {
  transform: rotate(180deg);
}
.cg-onb__toggle:hover .cg-onb__chev {
  color: var(--onb-fg);
}
.cg-onb__panel {
  margin: 0 0 12px 48px;
  padding: 12px 14px 14px;
  border-radius: 12px;
  background: var(--onb-soft);
  transition: opacity 0.28s ease, transform 0.32s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-onb__panel[hidden] {
  display: none;
}
@starting-style {
  .cg-onb__panel {
    opacity: 0;
    transform: translateY(-6px);
  }
}
.cg-onb__how {
  margin: 0 0 12px;
  color: var(--onb-fg);
  font-size: 14px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.cg-onb__action {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-height: 44px;
  padding: 0 16px;
  border: 0;
  border-radius: 11px;
  background: var(--onb-fill);
  color: var(--onb-on-fill);
  font: 650 14px/1.2 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-decoration: none;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.cg-onb__action:hover {
  transform: translateY(-1px);
}
.cg-onb__action:active {
  transform: translateY(0) scale(0.98);
}
.cg-onb__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@container (max-width: 440px) {
  .cg-onb__head {
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-areas: 'ring dismiss' 'intro intro';
    gap: 12px;
  }
  .cg-onb__ring {
    width: 60px;
    height: 60px;
  }
  .cg-onb__count {
    font-size: 17px;
  }
  .cg-onb__badge {
    width: 36px;
    height: 36px;
  }
  .cg-onb__title {
    font-size: 18px;
  }
  .cg-onb__panel {
    margin-left: 0;
  }
  .cg-onb__meta {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-onb__card,
  .cg-onb__seg,
  .cg-onb__count,
  .cg-onb__badge,
  .cg-onb__dismiss,
  .cg-onb__dismiss[data-ready],
  .cg-onb__box,
  .cg-onb__tick,
  .cg-onb__name,
  .cg-onb__chev,
  .cg-onb__panel,
  .cg-onb__action {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-onb__card::before,
  .cg-onb__spark {
    display: none;
  }
  .cg-onb__seg {
    stroke: Highlight;
  }
  .cg-onb__track {
    stroke: GrayText;
  }
  .cg-onb__box {
    border-color: ButtonText;
  }
  .cg-onb__box:checked {
    border-color: Highlight;
  }
  .cg-onb__badge,
  .cg-onb__action {
    border: 1px solid ButtonText;
  }
}
`;export{e as default};