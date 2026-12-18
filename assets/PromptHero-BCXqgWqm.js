var e=`.cg-ph {
  display: grid;
  align-content: center;
  --ph-accent: var(--cg-accent, var(--ph-accent-prop, #ff4d5e));
  --ph-focus: var(--cg-focus, var(--ph-accent));
  --ph-on-accent: var(--cg-accent-text, var(--cg-ink, #170b0d));
  position: relative;
  isolation: isolate;
  overflow: clip;
  box-sizing: border-box;
  width: 100%;
  padding: clamp(40px, 8vw, 104px) clamp(16px, 5vw, 64px);
  background: var(--ph-bg);
  color: var(--ph-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-ph[data-theme='dark'] {
  --ph-bg: var(--cg-bg, #120c0d);
  --ph-fg: var(--cg-fg, #f7efed);
  --ph-muted: var(--cg-muted, #b5a3a1);
  --ph-card: var(--cg-card, #1c1415);
  --ph-card-fg: var(--cg-card-fg, var(--ph-fg));
  --ph-border: var(--cg-border, #3a2b2d);
  --ph-mark: var(--ph-accent);
  --ph-shadow: 0 40px 80px -40px rgb(0 0 0 / 0.8);
}
.cg-ph[data-theme='light'] {
  --ph-bg: var(--cg-bg, #fbf6f3);
  --ph-fg: var(--cg-fg, #1e1214);
  --ph-muted: var(--cg-muted, #6b5856);
  --ph-card: var(--cg-card, #ffffff);
  --ph-card-fg: var(--cg-card-fg, var(--ph-fg));
  --ph-border: var(--cg-border, #eadbd7);
  --ph-mark: var(--ph-fg);
  --ph-shadow: 0 40px 80px -48px rgb(60 20 24 / 0.35);
}
.cg-ph *,
.cg-ph *::before,
.cg-ph *::after {
  box-sizing: border-box;
}

/* Decoration: a crimson bloom behind the box and faint ruled lines */
.cg-ph__glow {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(42% 38% at 30% 62%, color-mix(in oklab, var(--ph-accent) 20%, transparent), transparent 70%),
    repeating-linear-gradient(to bottom, transparent 0 39px, color-mix(in oklab, var(--ph-fg) 5%, transparent) 39px 40px);
  mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent);
}
.cg-ph[data-decoration='none'] .cg-ph__glow {
  display: none;
}

.cg-ph__inner {
  width: 100%;
  container-type: inline-size;
  max-width: 1200px;
  margin: 0 auto;
}
.cg-ph__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
}

/* Headline */
.cg-ph__head {
  min-width: 0;
  margin-bottom: 8px;
}
.cg-ph__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 20px;
  color: var(--ph-muted);
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-ph__eyebrow::before {
  content: '';
  flex: none;
  width: 22px;
  height: 2px;
  background: var(--ph-accent);
}
.cg-ph__title {
  margin: 0;
  max-width: 15ch;
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(38px, 8.4cqi, 100px);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-ph__caret {
  display: inline-block;
  width: 0.09em;
  height: 0.78em;
  margin-left: 0.08em;
  vertical-align: -0.04em;
  background: var(--ph-accent);
}
.cg-ph__text {
  max-width: 54ch;
  margin: 22px 0 0;
  color: var(--ph-muted);
  font-size: clamp(16px, 2.1cqi, 19px);
  line-height: 1.6;
  overflow-wrap: anywhere;
}

/* Prompt box */
.cg-ph__form {
  min-width: 0;
  padding: 14px;
  border: 1px solid var(--ph-border);
  border-radius: 22px;
  background: var(--ph-card);
  color: var(--ph-card-fg);
  box-shadow: var(--ph-shadow);
}
.cg-ph__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 12px;
  min-height: 44px;
  padding: 0 4px 6px 8px;
}
.cg-ph__label {
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-ph__state {
  color: var(--ph-muted);
  font-size: 13px;
}
.cg-ph__pause {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 12px;
  background: transparent;
  color: var(--ph-muted);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.cg-ph__pause:hover {
  color: var(--ph-card-fg);
  border-color: var(--ph-border);
}
.cg-ph__pause[data-paused] {
  color: var(--ph-card-fg);
}

.cg-ph__field {
  position: relative;
  contain: inline-size;
  border: 1px solid color-mix(in oklab, var(--ph-card-fg) 48%, var(--ph-card));
  border-radius: 14px;
  background: color-mix(in oklab, var(--ph-card-fg) 3%, var(--ph-card));
  transition: border-color 0.2s ease;
}
.cg-ph__field:focus-within {
  border-color: var(--ph-accent);
  outline: 2px solid var(--ph-focus);
  outline-offset: 3px;
}
.cg-ph__input,
.cg-ph__ghost {
  padding: 16px 18px;
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(17px, 2.4cqi, 21px);
  line-height: 1.5;
  letter-spacing: -0.005em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.cg-ph__input {
  display: block;
  width: 100%;
  min-height: calc(3 * 1.5em + 32px);
  max-height: 18em;
  field-sizing: content;
  margin: 0;
  border: 0;
  border-radius: inherit;
  outline: 0;
  background: transparent;
  color: var(--ph-card-fg);
  resize: vertical;
}
.cg-ph__input::placeholder {
  color: var(--ph-muted);
  opacity: 1;
}
.cg-ph__field[data-ghost] .cg-ph__input::placeholder {
  color: transparent;
}
.cg-ph__ghost {
  position: absolute;
  inset: 0;
  overflow: hidden;
  color: var(--ph-muted);
  pointer-events: none;
}
.cg-ph__cursor {
  display: inline-block;
  width: 2px;
  height: 1.15em;
  margin-left: 2px;
  vertical-align: -0.2em;
  background: var(--ph-accent);
}

.cg-ph__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding: 12px 2px 2px 8px;
}
.cg-ph__hint {
  flex: 1 1 14em;
  margin: 0;
  color: var(--ph-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-ph__hint[data-error] {
  color: var(--ph-card-fg);
  font-weight: 600;
}
.cg-ph__hint[data-error]::before {
  content: '! ';
  color: var(--ph-mark);
}
.cg-ph__send {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 112px;
  min-height: 48px;
  margin-left: auto;
  padding: 0 20px;
  border: 1px solid transparent;
  border-radius: 14px;
  background: var(--ph-accent);
  color: var(--ph-on-accent);
  font: inherit;
  font-size: 16px;
  font-weight: 650;
  cursor: pointer;
  transition: transform 0.2s ease, filter 0.2s ease;
}
.cg-ph__send:hover {
  filter: brightness(1.08);
}
.cg-ph__send:active {
  transform: translateY(1px);
}
.cg-ph__send:focus-visible,
.cg-ph__pause:focus-visible,
.cg-ph__chip:focus-visible {
  outline: 2px solid var(--ph-focus);
  outline-offset: 2px;
}

/* Examples: a numbered index, not pills */
.cg-ph__chips {
  min-width: 0;
}
.cg-ph__chips-title {
  margin: 0 0 6px;
  color: var(--ph-muted);
  font: 600 12px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.cg-ph__chip-list {
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-ph__chip-list li {
  border-top: 1px solid var(--ph-border);
}
.cg-ph__chip-list li:last-child {
  border-bottom: 1px solid var(--ph-border);
}
.cg-ph__chip {
  display: flex;
  align-items: baseline;
  gap: 14px;
  width: 100%;
  min-height: 48px;
  padding: 12px 6px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--ph-fg);
  font: inherit;
  font-size: 15px;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
}
.cg-ph__num {
  flex: none;
  color: var(--ph-mark);
  font: 600 12px/1 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.06em;
}
.cg-ph__chip-text {
  min-width: 0;
  overflow-wrap: anywhere;
  transition: transform 0.25s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-ph__chip:hover .cg-ph__chip-text {
  transform: translateX(4px);
  text-decoration: underline;
  text-decoration-color: var(--ph-accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

/* Sample reply, joined to the box by an elbow line */
.cg-ph__preview {
  position: relative;
  min-width: 0;
  margin: 0 0 0 22px;
  padding: 20px 22px 24px;
  border-left: 2px solid var(--ph-accent);
  border-radius: 0 18px 18px 0;
  background: color-mix(in oklab, var(--ph-card) 70%, var(--ph-bg));
}
.cg-ph__preview::before {
  content: '';
  position: absolute;
  right: 100%;
  top: -24px;
  width: 22px;
  height: 52px;
  border-left: 2px solid var(--ph-accent);
  border-bottom: 2px solid var(--ph-accent);
  border-bottom-left-radius: 14px;
}
.cg-ph__cap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  margin-bottom: 14px;
}
.cg-ph__badge {
  padding: 4px 10px;
  border: 1px dashed var(--ph-accent);
  border-radius: 999px;
  color: var(--ph-fg);
  font: 600 11px/1.3 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-ph__note {
  color: var(--ph-muted);
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-ph__replies {
  display: grid;
}
.cg-ph__replies > * {
  grid-area: 1 / 1;
  min-width: 0;
}
.cg-ph__reply {
  visibility: hidden;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.3s ease, transform 0.45s cubic-bezier(0.2, 0.9, 0.2, 1), visibility 0s linear 0.45s;
}
.cg-ph__reply[data-on] {
  visibility: visible;
  opacity: 1;
  transform: none;
  transition-delay: 0s;
}
.cg-ph__replies[data-phase='thinking'] .cg-ph__reply[data-on],
.cg-ph__replies[data-phase='clear'] .cg-ph__reply[data-on] {
  visibility: hidden;
  opacity: 0;
  transform: translateY(8px);
  transition-delay: 0s, 0s, 0.45s;
}
.cg-ph__ask {
  margin: 0 0 8px;
  color: var(--ph-muted);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-ph__reply-text {
  max-width: 62ch;
  margin: 0;
  font-size: clamp(16px, 2.2cqi, 19px);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-ph__empty {
  color: var(--ph-muted);
}
.cg-ph__thinking {
  display: flex;
  align-items: center;
  gap: 10px;
  align-self: start;
  margin: 0;
  color: var(--ph-muted);
  font-size: 14px;
  opacity: 0;
  transition: opacity 0.25s ease;
}
.cg-ph__replies[data-phase='thinking'] .cg-ph__thinking {
  opacity: 1;
}
.cg-ph__dots {
  width: 26px;
  height: 6px;
  background: radial-gradient(circle, var(--ph-accent) 2.5px, transparent 3px) 0 50% / 10px 6px repeat-x;
}
.cg-ph__sr {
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

/* Wide: a staircase from headline to box to reply */
@container (min-width: 760px) {
  .cg-ph__grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 24px;
    row-gap: 32px;
  }
  .cg-ph__head {
    grid-column: 1 / span 10;
  }
  .cg-ph__form {
    grid-column: 1 / span 8;
  }
  .cg-ph__chips {
    grid-column: 9 / span 4;
    align-self: start;
    padding-top: 6px;
  }
  .cg-ph__preview {
    grid-column: 4 / span 9;
    margin-left: 0;
  }
  .cg-ph__preview::before {
    top: -32px;
    width: calc((100cqi - 264px) / 8 + 48px);
    height: 64px;
    border-bottom-left-radius: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-ph .cg-ph__reply,
  .cg-ph .cg-ph__replies .cg-ph__reply[data-on],
  .cg-ph__thinking,
  .cg-ph__chip-text,
  .cg-ph__send,
  .cg-ph__pause,
  .cg-ph__field {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-ph__glow {
    display: none;
  }
  .cg-ph__send,
  .cg-ph__pause,
  .cg-ph__badge {
    border: 1px solid ButtonText;
  }
  .cg-ph__field {
    border-color: CanvasText;
  }
  .cg-ph__field:focus-within {
    outline-color: Highlight;
  }
  .cg-ph__ghost {
    color: GrayText;
  }
  .cg-ph__caret,
  .cg-ph__cursor,
  .cg-ph__eyebrow::before {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-ph__preview,
  .cg-ph__preview::before {
    border-color: CanvasText;
  }
  .cg-ph__dots {
    forced-color-adjust: none;
    background: radial-gradient(circle, CanvasText 2.5px, transparent 3px) 0 50% / 10px 6px repeat-x;
  }
}
`;export{e as default};