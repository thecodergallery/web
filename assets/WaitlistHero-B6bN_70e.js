var e=`.cg-wl {
  display: grid;
  align-content: center;
  --wl-accent: var(--cg-accent, var(--wl-accent-prop, #c9d3df));
  --wl-on-accent: var(--cg-accent-text, var(--cg-ink, #17191e));
  --wl-focus: var(--cg-focus, var(--wl-accent));
  --wl-paper: var(--cg-paper, #f0ebdf);
  --wl-paper-ink: var(--cg-ink, #17191e);
  --wl-paper-muted: color-mix(in oklab, var(--wl-paper-ink) 70%, var(--wl-paper));
  --wl-paper-line: color-mix(in oklab, var(--wl-paper-ink) 55%, var(--wl-paper));
  --wl-paper-focus: var(--cg-focus, var(--wl-paper-ink));
  --wl-error: #a3221b;
  position: relative;
  isolation: isolate;
  overflow: clip;
  box-sizing: border-box;
  width: 100%;
  padding: clamp(40px, 8vw, 104px) clamp(16px, 5vw, 64px);
  background: var(--wl-bg);
  color: var(--wl-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-wl[data-theme='dark'] {
  --wl-bg: var(--cg-bg, #0c0e12);
  --wl-fg: var(--cg-fg, #eef1f5);
  --wl-muted: var(--cg-muted, #a1a9b4);
  --wl-border: var(--cg-border, #2a3039);
  --wl-shadow: 0 34px 70px -34px rgb(0 0 0 / 0.85);
}
.cg-wl[data-theme='light'] {
  --wl-bg: var(--cg-bg, #eef0f3);
  --wl-fg: var(--cg-fg, #14171c);
  --wl-muted: var(--cg-muted, #555d68);
  --wl-border: var(--cg-border, #cfd5dd);
  --wl-shadow: 0 34px 70px -40px rgb(20 30 50 / 0.4);
}
.cg-wl *,
.cg-wl *::before,
.cg-wl *::after {
  box-sizing: border-box;
}

/* Decoration: a platinum haze and faint rings behind the ticket */
.cg-wl__glow {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(38% 46% at 74% 52%, color-mix(in oklab, var(--wl-accent) 18%, transparent), transparent 72%),
    repeating-radial-gradient(circle at 74% 52%, transparent 0 46px, color-mix(in oklab, var(--wl-fg) 6%, transparent) 46px 47px);
  mask-image: radial-gradient(60% 70% at 74% 52%, #000 30%, transparent 75%);
}
.cg-wl[data-decoration='none'] .cg-wl__glow {
  display: none;
}

.cg-wl__inner {
  width: 100%;
  container: cg-wl / inline-size;
  max-width: 1200px;
  margin: 0 auto;
}
.cg-wl__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 40px;
  align-items: center;
}

/* Copy */
.cg-wl__copy {
  min-width: 0;
}
.cg-wl__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 20px;
  color: var(--wl-muted);
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-wl__eyebrow::before {
  content: '';
  flex: none;
  width: 22px;
  height: 0;
  border-top: 2px dashed var(--wl-accent);
}
.cg-wl__title {
  margin: 0;
  max-width: 13ch;
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(38px, 7.6cqi, 92px);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-wl__text {
  max-width: 48ch;
  margin: 22px 0 0;
  color: var(--wl-muted);
  font-size: clamp(16px, 2cqi, 19px);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-wl__points {
  display: grid;
  gap: 10px;
  margin: 28px 0 0;
  padding: 0;
  list-style: none;
  font-size: 15px;
  line-height: 1.45;
}
.cg-wl__points li {
  display: flex;
  gap: 12px;
  overflow-wrap: anywhere;
  min-width: 0;
}
.cg-wl__points li::before {
  content: '';
  flex: none;
  width: 14px;
  height: 0;
  margin-top: 0.72em;
  border-top: 2px dashed var(--wl-accent);
}

/* Ticket */
.cg-wl__holder {
  container: cg-wl-ticket / inline-size;
  min-width: 0;
}
.cg-wl__ticket {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  color: var(--wl-paper-ink);
}
.cg-wl__main {
  position: relative;
  min-width: 0;
  overflow: hidden;
  padding: 24px clamp(18px, 6cqi, 32px) 28px;
  border: 1px solid var(--wl-paper-line);
  border-bottom: 0;
  border-radius: 18px 18px 0 0;
  background: var(--wl-paper);
  box-shadow: var(--wl-shadow);
}
.cg-wl__stub {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 64px;
  padding: 14px clamp(18px, 6cqi, 32px);
  border: 1px solid var(--wl-paper-line);
  border-top-width: 0;
  border-radius: 0 0 18px 18px;
  background: repeating-linear-gradient(90deg, var(--wl-paper-line) 0 7px, transparent 7px 12px) top / 100% 2px no-repeat, var(--wl-accent);
  color: var(--wl-on-accent);
  box-shadow: var(--wl-shadow);
  transform-origin: 0 0;
  transition: transform 0.7s cubic-bezier(0.3, 1.5, 0.5, 1);
}
.cg-wl__stub::before,
.cg-wl__stub::after {
  content: '';
  position: absolute;
  top: -11px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--wl-bg);
}
.cg-wl__stub::before {
  left: -11px;
}
.cg-wl__stub::after {
  right: -11px;
}
.cg-wl__stub-label {
  font: 700 13px/1.2 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
  min-width: 0;
}
.cg-wl__stub-mark {
  flex: none;
  width: 64px;
  height: 28px;
  background: repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 5px, transparent 5px 9px);
  opacity: 0.85;
}
.cg-wl__ticket[data-state='success'] .cg-wl__stub {
  transform: translate(6px, 12px) rotate(-3deg);
}

/* Two faces share one cell, so the ticket keeps its size when the number prints */
.cg-wl__faces {
  display: grid;
}
.cg-wl__face {
  grid-area: 1 / 1;
  min-width: 0;
  transition: opacity 0.35s ease, transform 0.5s cubic-bezier(0.2, 0.9, 0.2, 1), visibility 0s linear 0s;
}
.cg-wl__ticket[data-state='success'] .cg-wl__face--form,
.cg-wl__ticket:not([data-state='success']) .cg-wl__face--done {
  visibility: hidden;
  opacity: 0;
  transition-delay: 0s, 0s, 0.5s;
}
.cg-wl__ticket[data-state='success'] .cg-wl__face--form {
  transform: translateY(-12px);
}
.cg-wl__ticket:not([data-state='success']) .cg-wl__face--done {
  transform: translateY(12px);
}
.cg-wl__kicker {
  margin: 0 0 14px;
  color: var(--wl-paper-muted);
  font: 600 11px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-wl__no {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.2em;
  margin: 0 0 18px;
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(30px, 9cqi, 52px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
}
.cg-wl__no-mark {
  font-size: 0.42em;
  letter-spacing: 0;
  color: var(--wl-paper-muted);
}
.cg-wl__blank {
  display: inline-block;
  width: 4.2em;
  max-width: 70%;
  height: 0.09em;
  background: repeating-linear-gradient(90deg, var(--wl-paper-line) 0 0.62em, transparent 0.62em 0.9em);
}
.cg-wl__no--big {
  margin: 4px 0 14px;
  font-size: clamp(48px, 17cqi, 112px);
  line-height: 0.92;
}
.cg-wl__digits {
  display: inline-block;
  min-width: 0;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
  transform-origin: 0 80%;
  transition: transform 0.6s cubic-bezier(0.2, 1.4, 0.4, 1) 0.18s, opacity 0.3s ease 0.18s;
}
.cg-wl__ticket:not([data-state='success']) .cg-wl__digits {
  opacity: 0;
  transform: scale(1.35);
}

.cg-wl__label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.cg-wl__row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.cg-wl__input {
  flex: 999 1 13em;
  min-width: 0;
  min-height: 50px;
  padding: 0 16px;
  border: 1px solid var(--wl-paper-line);
  border-radius: 12px;
  background: color-mix(in oklab, var(--wl-paper) 35%, #ffffff);
  color: var(--wl-paper-ink);
  font: inherit;
  font-size: 16px;
}
.cg-wl__input::placeholder {
  color: var(--wl-paper-muted);
  opacity: 1;
}
.cg-wl__input[aria-invalid='true'] {
  border-color: var(--wl-error);
  box-shadow: inset 0 0 0 1px var(--wl-error);
}
.cg-wl__input:focus-visible,
.cg-wl__button:focus-visible,
.cg-wl__again:focus-visible,
.cg-wl__done-title:focus-visible {
  outline: 2px solid var(--wl-paper-focus);
  outline-offset: 2px;
}
.cg-wl__button {
  flex: 1 1 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 50px;
  padding: 0 22px;
  border: 1px solid var(--wl-paper-ink);
  border-radius: 12px;
  background: var(--wl-paper-ink);
  color: var(--wl-paper);
  font: inherit;
  font-size: 16px;
  font-weight: 650;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.cg-wl__button:active {
  transform: translateY(1px);
}
.cg-wl__button[data-busy] {
  cursor: progress;
}
.cg-wl__spin {
  display: none;
  flex: none;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: cg-wl-spin 0.9s linear infinite;
}
.cg-wl__button[data-busy] .cg-wl__spin {
  display: block;
}
@keyframes cg-wl-spin {
  to {
    transform: rotate(360deg);
  }
}
.cg-wl__msg {
  display: flex;
  gap: 8px;
  min-height: 1.45em;
  margin: 12px 0 0;
  color: var(--wl-paper-muted);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-wl__msg[data-problem] {
  color: var(--wl-error);
  font-weight: 600;
}
.cg-wl__bang {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 1.3em;
  height: 1.3em;
  margin-top: 0.08em;
  border-radius: 50%;
  background: var(--wl-error);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}
.cg-wl__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: var(--wl-paper-ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease, opacity 0.3s ease;
}
.cg-wl__ticket[data-state='loading'] .cg-wl__progress {
  transform: scaleX(0.9);
  transition: transform 7s cubic-bezier(0.1, 0.8, 0.2, 1);
}
.cg-wl__ticket[data-state='success'] .cg-wl__progress {
  transform: scaleX(1);
  opacity: 0;
  transition: transform 0.3s ease, opacity 0.3s ease 0.3s;
}

.cg-wl__done-title {
  margin: 0;
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
  border-radius: 4px;
}
.cg-wl__done-title:focus:not(:focus-visible) {
  outline: none;
}
.cg-wl__for {
  margin: 0 0 6px;
  font-size: 15px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-wl__ticket-text {
  margin: 0;
  color: var(--wl-paper-muted);
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-wl__after {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 16px;
  margin-top: 10px;
}
.cg-wl__sample {
  padding: 4px 10px;
  border: 1px dashed var(--wl-paper-ink);
  border-radius: 999px;
  font: 600 11px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-wl__again {
  min-height: 44px;
  padding: 0 4px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--wl-paper-ink);
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
}
.cg-wl__sr {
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

/* Wide ticket: stub on the right, perforation down the middle */
@container cg-wl-ticket (min-width: 500px) {
  .cg-wl__ticket {
    grid-template-columns: minmax(0, 1fr) 96px;
  }
  .cg-wl__main {
    border-bottom: 1px solid var(--wl-paper-line);
    border-right: 0;
    border-radius: 18px 0 0 18px;
  }
  .cg-wl__stub {
    flex-direction: column;
    padding: 24px 0;
    border-top-width: 1px;
    border-left-width: 0;
    border-radius: 0 18px 18px 0;
    background: repeating-linear-gradient(180deg, var(--wl-paper-line) 0 7px, transparent 7px 12px) left / 2px 100% no-repeat, var(--wl-accent);
  }
  .cg-wl__stub::before,
  .cg-wl__stub::after {
    left: -11px;
    right: auto;
  }
  .cg-wl__stub::after {
    top: auto;
    bottom: -11px;
  }
  .cg-wl__stub-label {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
  }
  .cg-wl__stub-mark {
    width: 28px;
    height: 64px;
    background: repeating-linear-gradient(180deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 5px, transparent 5px 9px);
  }
  .cg-wl__ticket[data-state='success'] .cg-wl__stub {
    transform: translate(14px, 6px) rotate(6deg);
  }
}

@container cg-wl (min-width: 860px) {
  .cg-wl__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
    gap: 56px;
  }
  .cg-wl__ticket {
    transform: rotate(-1.2deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-wl .cg-wl__ticket .cg-wl__face,
  .cg-wl .cg-wl__ticket .cg-wl__digits,
  .cg-wl .cg-wl__ticket .cg-wl__stub,
  .cg-wl .cg-wl__ticket .cg-wl__progress,
  .cg-wl__button {
    transition: none;
  }
  .cg-wl__spin {
    animation: none;
    border-right-color: currentColor;
    border-style: dotted;
  }
}

@media (forced-colors: active) {
  .cg-wl__glow,
  .cg-wl__progress {
    display: none;
  }
  .cg-wl__main,
  .cg-wl__stub,
  .cg-wl__input,
  .cg-wl__button {
    border-color: CanvasText;
  }
  .cg-wl__msg[data-problem] {
    color: CanvasText;
  }
  .cg-wl__bang {
    forced-color-adjust: none;
    background: CanvasText;
    color: Canvas;
  }
  .cg-wl__stub-mark,
  .cg-wl__blank {
    forced-color-adjust: none;
    background: repeating-linear-gradient(90deg, CanvasText 0 2px, transparent 2px 5px);
  }
}
`;export{e as default};