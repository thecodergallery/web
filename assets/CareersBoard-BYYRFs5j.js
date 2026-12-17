var e=`.cg-crb {
  --crb-accent: var(--cg-accent, var(--crb-accent-prop, #22b07d));
  --crb-focus: var(--cg-focus, var(--crb-strong));
  --crb-display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --crb-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  isolation: isolate;
  interpolate-size: allow-keywords;
  padding: clamp(20px, 4.5vw, 56px);
  border: 1px solid var(--crb-border);
  border-radius: 28px;
  background: var(--crb-bg);
  color: var(--crb-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-crb[data-theme='dark'] {
  --crb-bg: var(--cg-bg, #0f1412);
  --crb-fg: var(--cg-fg, #e9f3ee);
  --crb-card: var(--cg-card, #161d1a);
  --crb-card-fg: var(--cg-card-fg, var(--cg-fg, #e9f3ee));
  --crb-muted: var(--cg-muted, #9fb2a9);
  --crb-border: var(--cg-border, #26322d);
  --crb-control: #7a968a;
  --crb-strong: var(--cg-accent-text, var(--crb-accent));
  --crb-fill: var(--crb-accent);
  --crb-on-fill: var(--cg-ink, #0f1412);
  --crb-mark: color-mix(in oklab, var(--crb-accent) 35%, var(--crb-card));
  --crb-shadow: 0 24px 50px -28px rgb(0 0 0 / 0.75);
  --crb-shadow-lift: 0 20px 40px -18px rgb(0 0 0 / 0.55), 0 0 0 1px color-mix(in oklab, var(--crb-accent) 30%, transparent);
}
.cg-crb[data-theme='light'] {
  --crb-bg: var(--cg-bg, #f5f8f6);
  --crb-fg: var(--cg-fg, #12201a);
  --crb-card: var(--cg-card, #ffffff);
  --crb-card-fg: var(--cg-card-fg, var(--cg-fg, #12201a));
  --crb-muted: var(--cg-muted, #4f625a);
  --crb-border: var(--cg-border, #d8e3dd);
  --crb-control: #7b9187;
  --crb-strong: var(--cg-accent-text, color-mix(in oklab, var(--crb-accent) 60%, #062218));
  --crb-fill: var(--crb-strong);
  --crb-on-fill: var(--cg-paper, #ffffff);
  --crb-mark: color-mix(in oklab, var(--crb-accent) 28%, var(--crb-card));
  --crb-shadow: 0 20px 44px -26px rgb(20 40 30 / 0.3);
  --crb-shadow-lift: 0 18px 36px -16px rgb(20 40 30 / 0.22), 0 0 0 1px color-mix(in oklab, var(--crb-accent) 24%, transparent);
}
.cg-crb::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(60% 380px at 0% 0%, color-mix(in oklab, var(--crb-accent) 20%, transparent), transparent 72%),
    repeating-linear-gradient(115deg, color-mix(in oklab, var(--crb-accent) 7%, transparent) 0 1px, transparent 1px 16px);
  -webkit-mask-image: linear-gradient(to bottom, #000, transparent 420px);
  mask-image: linear-gradient(to bottom, #000, transparent 420px);
  pointer-events: none;
}
.cg-crb[data-decoration='none']::before {
  display: none;
}
.cg-crb button,
.cg-crb input {
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.cg-crb button:focus-visible,
.cg-crb a:focus-visible,
.cg-crb__input:focus-visible,
.cg-crb__sum:focus-visible {
  outline: 2px solid var(--crb-focus);
  outline-offset: 2px;
}

/* Heading */
.cg-crb__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 20px 40px;
  margin-bottom: 32px;
}
.cg-crb__intro {
  display: grid;
  gap: 12px;
  min-width: 0;
  max-width: 720px;
}
.cg-crb__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}
.cg-crb__eyebrow {
  color: var(--crb-strong);
  font: 600 12px/1.3 var(--crb-mono);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-crb__note {
  padding: 3px 10px;
  border: 1px solid var(--crb-border);
  border-radius: 999px;
  color: var(--crb-muted);
  font-size: 12px;
  line-height: 1.4;
}
.cg-crb__title {
  margin: 0;
  font-family: var(--crb-display);
  font-size: clamp(34px, 6.4cqi, 68px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.035em;
  overflow-wrap: anywhere;
}
.cg-crb__text {
  margin: 0;
  max-width: 60ch;
  color: var(--crb-muted);
  font-size: 16px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-crb__total {
  display: grid;
  justify-items: end;
  gap: 2px;
  margin: 0;
  text-align: right;
}
.cg-crb__total strong {
  color: var(--crb-strong);
  font-family: var(--crb-display);
  font-size: clamp(48px, 9cqi, 88px);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}
.cg-crb__total span {
  color: var(--crb-muted);
  font-size: 14px;
}

/* Search and filters */
.cg-crb__panel {
  display: grid;
  gap: 18px;
  padding: clamp(16px, 2.6cqi, 24px);
  border: 1px solid var(--crb-border);
  border-radius: 22px;
  background: var(--crb-card);
  color: var(--crb-card-fg);
  box-shadow: var(--crb-shadow);
}
.cg-crb__search {
  display: grid;
  gap: 8px;
}
.cg-crb__label {
  color: var(--crb-muted);
  font: 600 12px/1.3 var(--crb-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-crb__field {
  position: relative;
  display: flex;
  align-items: center;
}
.cg-crb__field svg {
  position: absolute;
  left: 14px;
  color: var(--crb-muted);
  pointer-events: none;
}
.cg-crb__input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 50px;
  padding: 0 16px 0 44px;
  border: 1px solid var(--crb-control);
  border-radius: 14px;
  background: var(--crb-bg);
  color: var(--crb-fg);
  font-size: 16px;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.cg-crb__input:focus-visible {
  border-color: var(--crb-accent);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--crb-accent) 22%, transparent);
}
.cg-crb__input::placeholder {
  color: var(--crb-muted);
  opacity: 1;
}
.cg-crb__group {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  align-items: center;
  gap: 8px 16px;
}
.cg-crb__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
.cg-crb__chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  min-height: 44px;
  max-width: 100%;
  padding: 0 14px;
  border: 1px solid var(--crb-control);
  border-radius: 12px;
  background: transparent;
  color: var(--crb-card-fg);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}
.cg-crb__chip svg {
  flex: none;
  color: var(--crb-strong);
}
.cg-crb__chip:hover {
  border-color: var(--crb-strong);
}
.cg-crb__chip[aria-pressed='true'] {
  border-color: var(--crb-fill);
  background: var(--crb-fill);
  color: var(--crb-on-fill);
  box-shadow: 0 10px 22px -12px color-mix(in oklab, var(--crb-accent) 70%, transparent);
}
.cg-crb__chip[aria-pressed='true']::before {
  content: '✓';
  font-weight: 800;
}
.cg-crb__chip[aria-pressed='true'] svg {
  color: inherit;
}
.cg-crb__chip-n {
  padding: 1px 7px;
  border-radius: 999px;
  background: color-mix(in oklab, currentColor 14%, transparent);
  font: 600 12px/1.4 var(--crb-mono);
  font-variant-numeric: tabular-nums;
}
.cg-crb__switch {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  justify-self: start;
  min-height: 44px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
.cg-crb__check {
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
.cg-crb__track {
  position: relative;
  flex: none;
  box-sizing: border-box;
  width: 46px;
  height: 28px;
  border: 1.5px solid var(--crb-control);
  border-radius: 999px;
  background: var(--crb-bg);
  transition: background-color 0.25s, border-color 0.25s;
}
.cg-crb__thumb {
  position: absolute;
  top: 3.5px;
  left: 3.5px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--crb-muted);
  transition: transform 0.25s cubic-bezier(0.3, 1.4, 0.5, 1), background-color 0.25s;
}
.cg-crb__check:checked + .cg-crb__track {
  border-color: var(--crb-fill);
  background: var(--crb-fill);
}
.cg-crb__check:checked + .cg-crb__track .cg-crb__thumb {
  background: var(--crb-on-fill);
  transform: translateX(18px);
}
.cg-crb__check:focus-visible + .cg-crb__track {
  outline: 2px solid var(--crb-focus);
  outline-offset: 2px;
}

/* Count line */
.cg-crb__status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 16px;
  margin: 22px 0 6px;
}
.cg-crb__count {
  margin: 0;
  color: var(--crb-muted);
  font: 500 13px/1.4 var(--crb-mono);
}
.cg-crb__clear {
  min-height: 44px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: var(--crb-strong);
  font-size: 14px;
  font-weight: 650;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

/* Teams and roles */
.cg-crb__team {
  display: grid;
  grid-template-columns: minmax(170px, 250px) minmax(0, 1fr);
  gap: 14px 40px;
  padding: 28px 0;
  border-top: 1px solid var(--crb-border);
}
.cg-crb__spine {
  position: sticky;
  top: 16px;
  display: grid;
  align-self: start;
  gap: 6px;
  min-width: 0;
}
.cg-crb__team-name {
  margin: 0;
  font-family: var(--crb-display);
  font-size: 26px;
  font-weight: 650;
  line-height: 1.15;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
.cg-crb__team-n {
  margin: 0;
  color: var(--crb-strong);
  font: 600 12.5px/1.4 var(--crb-mono);
}
.cg-crb__team-blurb {
  margin: 0;
  color: var(--crb-muted);
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-crb__roles {
  display: grid;
  gap: 10px;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-crb__item {
  min-width: 0;
}
.cg-crb__role {
  border: 1px solid var(--crb-border);
  border-radius: 18px;
  background: var(--crb-card);
  color: var(--crb-card-fg);
  box-shadow: var(--crb-shadow);
  transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-crb__role:hover {
  box-shadow: var(--crb-shadow-lift);
  transform: translateY(-2px);
}
.cg-crb__role[open] {
  border-color: color-mix(in oklab, var(--crb-accent) 55%, var(--crb-border));
  box-shadow: var(--crb-shadow-lift);
}
.cg-crb__role::details-content {
  block-size: 0;
  overflow-y: clip;
  transition:
    block-size 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    content-visibility 0.35s allow-discrete;
}
.cg-crb__role[open]::details-content {
  block-size: auto;
}
.cg-crb__sum {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 44px;
  align-items: center;
  gap: 16px;
  min-height: 44px;
  padding: 18px 18px 18px 22px;
  border-radius: 17px;
  list-style: none;
  cursor: pointer;
}
.cg-crb__sum::-webkit-details-marker {
  display: none;
}
.cg-crb__sum-main {
  display: grid;
  gap: 10px;
  min-width: 0;
}
.cg-crb__role-title {
  font-family: var(--crb-display);
  font-size: 19px;
  font-weight: 640;
  line-height: 1.3;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.cg-crb__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 8px;
}
.cg-crb__fact {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  padding: 4px 10px;
  border-radius: 999px;
  background: color-mix(in oklab, var(--crb-card-fg) 6%, var(--crb-card));
  color: var(--crb-muted);
  font-size: 13px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-crb__fact svg {
  flex: none;
  color: var(--crb-strong);
}
.cg-crb__fact[data-workplace='remote'] {
  background: color-mix(in oklab, var(--crb-accent) 18%, var(--crb-card));
  color: var(--crb-card-fg);
}
.cg-crb__plus {
  position: relative;
  display: block;
  box-sizing: border-box;
  width: 44px;
  height: 44px;
  border: 1px solid var(--crb-control);
  border-radius: 50%;
  transition: transform 0.35s cubic-bezier(0.3, 1.4, 0.5, 1), background-color 0.25s, color 0.25s, border-color 0.25s;
}
.cg-crb__plus::before,
.cg-crb__plus::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 14px;
  height: 2px;
  margin: -1px 0 0 -7px;
  border-radius: 2px;
  background: currentColor;
}
.cg-crb__plus::after {
  transform: rotate(90deg);
}
.cg-crb__sum:hover .cg-crb__plus {
  border-color: var(--crb-strong);
}
.cg-crb__role[open] .cg-crb__plus {
  border-color: var(--crb-fill);
  background: var(--crb-fill);
  color: var(--crb-on-fill);
  transform: rotate(135deg);
}
.cg-crb__detail {
  display: grid;
  justify-items: start;
  gap: 12px;
  margin: 0 22px;
  padding: 18px 0 22px;
  border-top: 1px dashed var(--crb-border);
}
.cg-crb__summary {
  margin: 0;
  max-width: 65ch;
  font-size: 15px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-crb__sub {
  margin: 4px 0 0;
  color: var(--crb-muted);
  font: 600 12px/1.3 var(--crb-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.cg-crb__duties {
  display: grid;
  gap: 6px;
  margin: 0;
  padding-left: 20px;
  font-size: 14.5px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-crb__duties li::marker {
  color: var(--crb-strong);
}
.cg-crb__apply {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  max-width: 100%;
  min-height: 46px;
  margin-top: 6px;
  padding: 10px 20px;
  border-radius: 12px;
  background: var(--crb-fill);
  color: var(--crb-on-fill);
  font-size: 15px;
  font-weight: 650;
  line-height: 1.25;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.cg-crb__apply:hover {
  box-shadow: 0 14px 28px -14px color-mix(in oklab, var(--crb-accent) 60%, transparent);
  transform: translateY(-1px);
}
.cg-crb__apply svg {
  flex: none;
  transition: transform 0.25s;
}
.cg-crb__apply:hover svg {
  transform: translateX(3px);
}
.cg-crb__soon {
  margin: 0;
  color: var(--crb-muted);
  font-size: 14px;
  font-style: italic;
}
.cg-crb__link {
  color: var(--crb-strong);
  font-weight: 650;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.cg-crb__mark {
  margin: 0;
  padding: 0 1px;
  border-radius: 4px;
  background: linear-gradient(var(--crb-mark), var(--crb-mark)) no-repeat 0 0 / 100% 100%;
  color: inherit;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  transition: background-size 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@starting-style {
  .cg-crb__mark {
    background-size: 0% 100%;
  }
}

/* Empty states */
.cg-crb__none {
  display: grid;
  justify-items: start;
  gap: 10px;
  margin-top: 16px;
  padding: clamp(20px, 4cqi, 32px);
  border: 1px dashed var(--crb-control);
  border-radius: 20px;
}
.cg-crb__none-title {
  margin: 0;
  font-family: var(--crb-display);
  font-size: 20px;
  font-weight: 650;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-crb__none-text {
  margin: 0;
  color: var(--crb-muted);
  font-size: 15px;
  line-height: 1.5;
}
.cg-crb__none-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 20px;
}
.cg-crb__none-actions .cg-crb__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
.cg-crb__open {
  margin: 28px 0 0;
  color: var(--crb-muted);
  font-size: 15px;
  line-height: 1.6;
}
.cg-crb__sr {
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

@container (max-width: 720px) {
  .cg-crb__team {
    grid-template-columns: minmax(0, 1fr);
    padding: 22px 0;
  }
  .cg-crb__spine {
    position: static;
  }
}
@container (max-width: 560px) {
  .cg-crb__head {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-crb__total {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    text-align: left;
  }
  .cg-crb__group {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-crb__sum {
    padding: 16px 14px 16px 16px;
    gap: 10px;
  }
  .cg-crb__detail {
    margin: 0 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-crb__chip,
  .cg-crb__track,
  .cg-crb__thumb,
  .cg-crb__role,
  .cg-crb__role::details-content,
  .cg-crb__plus,
  .cg-crb__apply,
  .cg-crb__apply svg,
  .cg-crb__mark {
    transition: none;
  }
  .cg-crb__role:hover {
    transform: none;
  }
  .cg-crb__apply:hover {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-crb::before {
    display: none;
  }
  .cg-crb__chip[aria-pressed='true'],
  .cg-crb__role[open] .cg-crb__plus,
  .cg-crb__apply {
    forced-color-adjust: none;
    border-color: Highlight;
    background: Highlight;
    color: HighlightText;
  }
  .cg-crb__check:checked + .cg-crb__track {
    forced-color-adjust: none;
    border-color: Highlight;
    background: Highlight;
  }
  .cg-crb__thumb {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-crb__check:checked + .cg-crb__track .cg-crb__thumb {
    background: HighlightText;
  }
  .cg-crb__mark {
    forced-color-adjust: none;
    background: Mark;
    color: MarkText;
  }
  .cg-crb__fact {
    border: 1px solid CanvasText;
  }
}
`;export{e as default};