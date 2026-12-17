var e=`.cg-poll {
  --poll-accent: var(--cg-accent, var(--poll-accent-prop, #9b4dca));
  --poll-focus: var(--cg-focus, var(--poll-accent));
  --poll-on-accent: var(--cg-accent-text, #ffffff);
  box-sizing: border-box;
  width: min(560px, 100%);
  container-type: inline-size;
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
}
.cg-poll[data-theme='dark'] {
  --poll-bg: var(--cg-card, #141218);
  --poll-fg: var(--cg-card-fg, var(--cg-fg, #f3f1ec));
  --poll-muted: var(--cg-muted, #a39fab);
  --poll-border: var(--cg-border, #2b2733);
  --poll-ink: color-mix(in oklab, var(--poll-accent) 65%, #ffffff);
  --poll-fill: color-mix(in oklab, var(--poll-accent) 24%, var(--poll-bg));
  --poll-fill-mine: color-mix(in oklab, var(--poll-accent) 34%, var(--poll-bg));
  --poll-soft: color-mix(in oklab, var(--poll-fg) 4%, var(--poll-bg));
  --poll-shadow: 0 30px 70px -36px rgb(0 0 0 / 0.8);
}
.cg-poll[data-theme='light'] {
  --poll-bg: var(--cg-card, #ffffff);
  --poll-fg: var(--cg-card-fg, var(--cg-fg, #17171a));
  --poll-muted: var(--cg-muted, #5a5761);
  --poll-border: var(--cg-border, #e4dfe9);
  --poll-ink: color-mix(in oklab, var(--poll-accent) 80%, #000000);
  --poll-fill: color-mix(in oklab, var(--poll-accent) 14%, var(--poll-bg));
  --poll-fill-mine: color-mix(in oklab, var(--poll-accent) 24%, var(--poll-bg));
  --poll-soft: color-mix(in oklab, var(--poll-fg) 3%, var(--poll-bg));
  --poll-shadow: 0 30px 70px -40px rgb(50 30 70 / 0.35);
}

.cg-poll__card {
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  isolation: isolate;
  padding: clamp(18px, 5cqi, 28px);
  border: 1px solid var(--poll-border);
  border-radius: 22px;
  background: var(--poll-bg);
  color: var(--poll-fg);
  box-shadow: var(--poll-shadow);
  text-align: left;
}
.cg-poll__card::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: -40%;
  right: -30%;
  width: 80%;
  height: 90%;
  background: radial-gradient(closest-side, color-mix(in oklab, var(--poll-accent) 26%, transparent), transparent);
  pointer-events: none;
}
.cg-poll__card[data-decoration='none']::before {
  display: none;
}

.cg-poll__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  margin-bottom: 14px;
}
.cg-poll__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: var(--poll-fill);
  color: var(--poll-ink);
}
.cg-poll__eyebrow {
  color: var(--poll-ink);
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-poll__note {
  margin-left: auto;
  padding: 4px 10px;
  border: 1px solid var(--poll-border);
  border-radius: 999px;
  color: var(--poll-muted);
  font-size: 12px;
  line-height: 1.3;
}

.cg-poll__question {
  display: block;
  float: none;
  width: 100%;
  margin: 0 0 18px;
  padding: 0;
  color: var(--poll-fg);
  font-family: var(--cg-font-display, inherit);
  font-size: clamp(19px, 5.2cqi, 24px);
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

/* Voting */
.cg-poll__form {
  margin: 0;
}
.cg-poll__fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.cg-poll__options,
.cg-poll__bars {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-poll__option {
  display: flex;
  align-items: center;
  gap: 14px;
  box-sizing: border-box;
  min-height: 54px;
  padding: 12px 16px;
  border: 1px solid var(--poll-border);
  border-radius: 14px;
  background: var(--poll-soft);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.cg-poll__option:hover:not(:has(:checked)) {
  border-color: color-mix(in oklab, var(--poll-accent) 60%, var(--poll-border));
}
.cg-poll__option:has(:checked) {
  border-color: var(--poll-accent);
  background: var(--poll-fill);
}
.cg-poll__option:has(:focus-visible) {
  outline: 2px solid var(--poll-focus);
  outline-offset: 2px;
}
.cg-poll__radio {
  appearance: none;
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin: 0;
  border: 2px solid var(--poll-muted);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  transition: border-color 0.2s ease;
}
.cg-poll__radio::after {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--poll-accent);
  transform: scale(0);
  transition: transform 0.22s cubic-bezier(0.3, 1.4, 0.5, 1);
}
.cg-poll__radio:checked {
  border-color: var(--poll-accent);
}
.cg-poll__radio:checked::after {
  transform: scale(1);
}
.cg-poll__radio:focus-visible {
  outline: none;
}
.cg-poll__label {
  min-width: 0;
  font-size: 15px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.cg-poll__error {
  margin: 14px 0 0;
  padding: 10px 14px;
  border: 1px solid color-mix(in oklab, var(--poll-fg) 30%, var(--poll-border));
  border-left: 3px solid var(--poll-accent);
  border-radius: 10px;
  background: var(--poll-soft);
  color: var(--poll-fg);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.cg-poll__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  margin-top: 18px;
  color: var(--poll-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-poll__hint,
.cg-poll__state {
  min-width: 0;
  overflow-wrap: anywhere;
}
.cg-poll__total {
  color: var(--poll-fg);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.cg-poll__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-sizing: border-box;
  min-width: 9.5rem;
  min-height: 46px;
  margin-left: auto;
  padding: 0 22px;
  border: 0;
  border-radius: 999px;
  background: var(--poll-accent);
  color: var(--poll-on-accent);
  font-family: inherit;
  font-size: 15px;
  font-weight: 650;
  line-height: 1.2;
  cursor: pointer;
  transition: transform 0.18s ease, background-color 0.2s ease;
}
.cg-poll__button:hover {
  background: color-mix(in oklab, var(--poll-accent) 86%, #000000);
}
.cg-poll__button:active:not([aria-disabled='true']) {
  transform: scale(0.97);
}
.cg-poll__button:focus-visible {
  outline: 2px solid var(--poll-focus);
  outline-offset: 3px;
}
.cg-poll__button[aria-disabled='true'] {
  cursor: progress;
}
.cg-poll__spinner {
  flex: none;
  box-sizing: border-box;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: cg-poll-spin 1s linear infinite;
}
@keyframes cg-poll-spin {
  to {
    transform: rotate(360deg);
  }
}

/* Results */
.cg-poll__results {
  border-radius: 16px;
}
.cg-poll__results:focus-visible {
  outline: 2px solid var(--poll-focus);
  outline-offset: 4px;
}
.cg-poll__bar {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 4px 16px;
  box-sizing: border-box;
  min-height: 54px;
  padding: 10px 16px;
  overflow: hidden;
  isolation: isolate;
  border: 1px solid var(--poll-border);
  border-radius: 14px;
  background: var(--poll-soft);
}
.cg-poll__bar[data-mine] {
  border-color: var(--poll-accent);
}
.cg-poll__fill {
  position: absolute;
  z-index: -1;
  inset: 0;
  background: var(--poll-fill);
  transform: scaleX(var(--poll-p, 0));
  transform-origin: left;
  transition: transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) calc(var(--poll-i, 0) * 70ms);
}
@starting-style {
  .cg-poll__fill {
    transform: scaleX(0);
  }
}
.cg-poll__bar[data-mine] .cg-poll__fill {
  background: var(--poll-fill-mine);
}
.cg-poll__nums {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  white-space: nowrap;
}
.cg-poll__pct {
  color: var(--poll-fg);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.cg-poll__votes {
  color: var(--poll-muted);
  font-size: 12px;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}
.cg-poll__mine {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 5px;
  color: var(--poll-ink);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.02em;
  line-height: 1.3;
}

.cg-poll__empty {
  margin: 0;
  padding: 22px 16px;
  border: 1px dashed var(--poll-border);
  border-radius: 14px;
  color: var(--poll-muted);
  font-size: 14px;
  text-align: center;
}

.cg-poll__sr {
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

@container (max-width: 360px) {
  .cg-poll__bar {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-poll__nums {
    flex-direction: row;
    align-items: baseline;
    gap: 6px;
    text-align: left;
    white-space: normal;
  }
  .cg-poll__note {
    margin-left: 0;
  }
  .cg-poll__button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-poll__option,
  .cg-poll__radio,
  .cg-poll__radio::after,
  .cg-poll__button,
  .cg-poll__fill {
    transition: none;
  }
  .cg-poll__spinner {
    animation: none;
  }
}

@media (forced-colors: active) {
  .cg-poll__card::before {
    display: none;
  }
  .cg-poll__radio {
    appearance: auto;
    width: 20px;
    height: 20px;
  }
  .cg-poll__radio::after {
    display: none;
  }
  .cg-poll__option:has(:checked),
  .cg-poll__bar[data-mine] {
    border: 2px solid Highlight;
  }
  .cg-poll__button {
    border: 1px solid ButtonText;
  }
  .cg-poll__fill {
    forced-color-adjust: none;
    top: auto;
    height: 4px;
    background: Highlight;
  }
  .cg-poll__bar[data-mine] .cg-poll__fill {
    background: Highlight;
  }
}
`;export{e as default};