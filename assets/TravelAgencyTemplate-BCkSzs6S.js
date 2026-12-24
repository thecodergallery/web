var e=`/* TravelAgencyTemplate: chalk paper and ink, one accent, hairlines. No glow, no gradients. */
.travel-template {
  --md-bg: var(--cg-bg, #f3f1ea);
  --md-paper: var(--cg-card, #faf8f3);
  --md-fg: var(--cg-fg, #121618);
  --md-muted: var(--cg-muted, #545c5f);
  --md-line: color-mix(in srgb, var(--md-fg) 14%, transparent);
  --md-line-strong: color-mix(in srgb, var(--md-fg) 42%, transparent);
  --md-tint: color-mix(in srgb, var(--md-accent) 9%, transparent);
  --md-accent-text: color-mix(in srgb, var(--md-accent) 82%, var(--md-fg));
  --md-serif: var(--cg-font-display, 'Newsreader', 'Iowan Old Style', Georgia, serif);
  --md-sans: var(--cg-font-body, 'Schibsted Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif);
  --md-mono: 'Spline Sans Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  --md-pad: clamp(20px, 4.2vw, 72px);
  --md-rail: 176px;
  --md-ease: cubic-bezier(0.22, 0.7, 0.18, 1);
  position: relative;
  display: grid;
  grid-template-columns: var(--md-rail) minmax(0, 1fr);
  background: var(--md-bg);
  color: var(--md-fg);
  font-family: var(--md-sans);
  font-size: 16px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.travel-template[data-theme='dark'] {
  --md-bg: var(--cg-bg, #0f1314);
  --md-paper: var(--cg-card, #171c1e);
  --md-fg: var(--cg-fg, #ece9e1);
  --md-muted: var(--cg-muted, #a3abae);
  --md-line: color-mix(in srgb, var(--md-fg) 15%, transparent);
  --md-tint: color-mix(in srgb, var(--md-accent) 18%, transparent);
  --md-accent-text: color-mix(in srgb, var(--md-accent) 45%, var(--md-fg));
  color-scheme: dark;
}
.travel-template *,
.travel-template *::before,
.travel-template *::after {
  box-sizing: border-box;
}
.travel-template img {
  display: block;
  max-width: 100%;
}
.travel-template :where(h1, h2, h3, p, ol, ul, dl, dd, figure, blockquote, fieldset) {
  margin: 0;
  padding: 0;
}
.travel-template :where(ol, ul) {
  list-style: none;
}
.travel-template :where(button, input, select, textarea) {
  font: inherit;
  color: inherit;
}
.travel-template :where(a) {
  color: inherit;
}
.travel-template :where(a, button, input, select, textarea, [tabindex]):focus-visible {
  outline: 2px solid var(--cg-focus, var(--md-accent-text));
  outline-offset: 3px;
}
.travel-template em {
  font-style: italic;
  font-family: var(--md-serif);
  color: var(--md-accent-text);
}
.travel-template__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
  white-space: nowrap;
}
.travel-template__mark {
  flex: none;
}
.travel-template__arrow {
  flex: none;
}

/* ── Buttons ───────────────────────────────────────── */
.travel-template__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 20px;
  border: 1px solid transparent;
  border-radius: 2px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background-color 0.2s,
    color 0.2s,
    border-color 0.2s;
}
.travel-template__btn--solid {
  background: var(--md-accent);
  color: var(--md-on-accent);
}
.travel-template__btn--solid:hover {
  background: color-mix(in srgb, var(--md-accent) 86%, var(--md-fg));
}
.travel-template__btn--line {
  border-color: var(--md-line-strong);
  background: transparent;
}
.travel-template__btn--line:hover:not(:is(:disabled, [aria-disabled='true'])) {
  border-color: var(--md-fg);
}
.travel-template__btn:is(:disabled, [aria-disabled='true']) {
  opacity: 0.4;
  cursor: default;
}
.travel-template__text-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  border: 0;
  background: none;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
  text-decoration-color: var(--md-line-strong);
  cursor: pointer;
}
.travel-template__text-btn:hover {
  text-decoration-color: currentColor;
}
.travel-template__text-btn .travel-template__arrow {
  transition: transform 0.25s var(--md-ease);
}
.travel-template__text-btn:hover .travel-template__arrow {
  transform: translateX(3px);
}
.travel-template__icon-btn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--md-line-strong);
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
}
.travel-template__icon-btn:is(:disabled, [aria-disabled='true']) {
  opacity: 0.35;
  cursor: default;
}
.travel-template__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.travel-template__chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 38px;
  padding: 0 16px;
  border: 1px solid var(--md-line-strong);
  border-radius: 999px;
  background: transparent;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s,
    border-color 0.2s;
}
.travel-template__chip:hover {
  border-color: var(--md-fg);
}
.travel-template__chip[aria-pressed='true'] {
  border-color: var(--md-fg);
  background: var(--md-fg);
  color: var(--md-bg);
}
.travel-template__chip--clear {
  border-style: dashed;
}

/* ── Route rail ─────────────────────────────────────── */
.travel-template__rail {
  grid-row: 1 / span 1;
  border-right: 1px solid var(--md-line);
}
.travel-template__rail-inner {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: var(--md-view, 100vh);
  max-height: 100vh;
  padding: 24px 0 24px 28px;
}
.travel-template__stops {
  display: flex;
  flex-direction: column;
}
.travel-template__stops li {
  position: relative;
  padding-bottom: clamp(10px, 2.6vh, 26px);
}
.travel-template__stops li:not(:last-child)::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 16px;
  bottom: 2px;
  width: 1px;
  background: var(--md-line-strong);
  transform-origin: top;
}
.travel-template__stops li[data-state='passed']::after {
  width: 2px;
  left: 4.5px;
  background: var(--md-accent);
}
.travel-template__stops a {
  display: grid;
  grid-template-columns: 11px auto 1fr;
  align-items: center;
  gap: 10px;
  padding: 2px 8px 2px 0;
  text-decoration: none;
  font-size: 13px;
  color: var(--md-muted);
  transition: color 0.2s;
}
.travel-template__stops a:hover {
  color: var(--md-fg);
}
.travel-template__stop-dot {
  width: 11px;
  height: 11px;
  border: 1.5px solid var(--md-line-strong);
  border-radius: 50%;
  background: var(--md-bg);
  transition:
    background-color 0.25s,
    border-color 0.25s,
    transform 0.25s var(--md-ease);
}
.travel-template__stops li[data-state='passed'] .travel-template__stop-dot {
  border-color: var(--md-accent);
  background: var(--md-accent);
}
.travel-template__stops li[data-state='here'] .travel-template__stop-dot {
  border-color: var(--md-accent);
  border-width: 3px;
  transform: scale(1.25);
}
.travel-template__stop-no {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
}
.travel-template__stops li[data-state='here'] a {
  color: var(--md-fg);
  font-weight: 600;
}
.travel-template__rail-count {
  margin-top: 8px;
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
}

.travel-template__main {
  min-width: 0;
}

/* ── Top line ───────────────────────────────────────── */
.travel-template__top {
  display: flex;
  align-items: center;
  gap: 28px;
  min-height: 68px;
  padding: 0 var(--md-pad);
  border-bottom: 1px solid var(--md-line);
}
.travel-template__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-right: auto;
  text-decoration: none;
  font-family: var(--md-serif);
  font-size: 22px;
  letter-spacing: -0.01em;
}
.travel-template__top-note {
  font-size: 13px;
  color: var(--md-muted);
}
.travel-template__top-call {
  font-family: var(--md-mono);
  font-size: 13px;
  text-decoration: none;
}
.travel-template__top-call:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* ── Hero ───────────────────────────────────────────── */
.travel-template__hero {
  display: grid;
  grid-template-columns: minmax(340px, 0.9fr) minmax(0, 1.5fr);
  gap: clamp(28px, 3.6vw, 64px);
  padding: clamp(28px, 4vw, 56px) var(--md-pad) clamp(40px, 5vw, 72px);
  scroll-margin-top: 0;
}
.travel-template__hero-copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 28px;
  padding-bottom: 4px;
}
.travel-template__eyebrow,
.travel-template__kicker {
  font-family: var(--md-mono);
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--md-muted);
}
.travel-template__kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.travel-template__kicker::before {
  content: '';
  width: 28px;
  height: 1px;
  background: var(--md-accent);
}
.travel-template__hero-title {
  margin-top: 18px;
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: clamp(42px, 4.3vw, 76px);
  line-height: 1;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.travel-template__lede {
  margin-top: 22px;
  max-width: 44ch;
  font-size: 17px;
  color: var(--md-muted);
}
.travel-template__search {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 1px solid var(--md-line-strong);
  background: var(--md-paper);
}
.travel-template__search label {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px 10px;
  border-right: 1px solid var(--md-line);
  min-width: 0;
}
.travel-template__search label:nth-child(3) {
  border-right: 0;
}
.travel-template__search label > span {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
}
.travel-template__search select {
  width: 100%;
  padding: 2px 0;
  border: 0;
  background: transparent;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  text-overflow: ellipsis;
}
.travel-template__search select option {
  background: var(--md-paper);
  color: var(--md-fg);
}
.travel-template__search .travel-template__btn {
  grid-column: 1 / -1;
  min-height: 52px;
  border-radius: 0;
}
.travel-template__search-count {
  grid-column: 1 / -1;
  padding: 10px 14px;
  border-top: 1px solid var(--md-line);
  font-size: 13px;
  color: var(--md-muted);
}

.travel-template__panels {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-content: stretch;
}
.travel-template__panel {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: clamp(420px, calc(var(--md-view, 100vh) - 300px), 680px);
  overflow: hidden;
  background: var(--md-paper);
  transition: flex-grow 0.7s var(--md-ease);
}
.travel-template__panel[data-active] {
  flex-grow: 5.2;
}
.travel-template__panel img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.88);
  transition:
    transform 1.1s var(--md-ease),
    filter 0.6s;
}
.travel-template__panel:not([data-active]) img {
  filter: saturate(0.3) brightness(0.82);
}
.travel-template__panel[data-active] img {
  transform: scale(1.03);
}
.travel-template__panel-button {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  padding: 14px;
  border: 0;
  background: transparent;
  color: #fff;
  text-align: left;
  cursor: pointer;
}
.travel-template__panel-button:focus-visible {
  outline-offset: -5px;
  outline-color: #fff;
}
.travel-template__panel-no {
  padding: 3px 7px;
  background: rgba(10, 12, 13, 0.72);
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
}
.travel-template__panel-name {
  display: flex;
  flex-direction: column;
  max-width: 100%;
  padding: 10px 12px;
  background: rgba(10, 12, 13, 0.72);
  font-family: var(--md-serif);
  font-size: clamp(18px, 1.7vw, 26px);
  line-height: 1.1;
  white-space: nowrap;
}
.travel-template__panel-name span {
  margin-top: 3px;
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.82;
}
.travel-template__panel:not([data-active]) .travel-template__panel-name {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  padding: 12px 8px;
}
.travel-template__panel:not([data-active]) .travel-template__panel-name span {
  display: none;
}
/* Slim panels: keep the 01-06 tag inside even when the template sits in a narrow box. */
.travel-template__panel {
  min-width: 26px;
}
.travel-template__panel:not([data-active]) .travel-template__panel-button {
  align-items: center;
  padding: 10px 3px;
}
.travel-template__panel:not([data-active]) .travel-template__panel-no {
  padding: 3px 2px;
}
.travel-template__panel-card {
  flex: 1 1 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: end;
  gap: 8px 32px;
  margin-top: 6px;
  padding: 16px 18px;
  border: 1px solid var(--md-line);
  background: var(--md-paper);
}
.travel-template__coords {
  grid-column: 1 / -1;
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--md-muted);
}
.travel-template__panel-title {
  font-family: var(--md-serif);
  font-size: 26px;
  line-height: 1.1;
}
.travel-template__panel-card dl {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 32px;
}
.travel-template__panel-card dt,
.travel-template__day-facts dt,
.travel-template__planner-facts dt,
.travel-template__summary dt {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
}
.travel-template__panel-card dd {
  font-size: 15px;
  font-weight: 500;
}

/* ── Sections ───────────────────────────────────────── */
.travel-template__section {
  padding: clamp(64px, 8vw, 128px) var(--md-pad);
  border-top: 1px solid var(--md-line);
  scroll-margin-top: 0;
}
.travel-template__head {
  margin-bottom: clamp(32px, 4vw, 56px);
}
.travel-template__head--row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 48px;
}
.travel-template__h2 {
  max-width: 22ch;
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: clamp(34px, 4vw, 64px);
  line-height: 1.02;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.travel-template__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
}
.travel-template__field > span {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
}
.travel-template__field > span strong {
  color: var(--md-fg);
  font-weight: 500;
}
.travel-template__field :where(select, input[type='text'], input[type='email'], textarea) {
  width: 100%;
  min-height: 46px;
  padding: 10px 12px;
  border: 1px solid var(--md-line-strong);
  border-radius: 2px;
  background: var(--md-paper);
  font-size: 15px;
}
.travel-template__field select option {
  background: var(--md-paper);
  color: var(--md-fg);
}
.travel-template__field textarea {
  resize: vertical;
}
.travel-template__field input[type='range'] {
  width: 100%;
  accent-color: var(--md-accent);
}
.travel-template__field--inline {
  min-width: min(100%, 340px);
}
.travel-template__field--row {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid var(--md-line);
}
.travel-template__field--row > span {
  font-family: var(--md-sans);
  font-size: 16px;
  letter-spacing: 0;
  text-transform: none;
  color: var(--md-fg);
}
.travel-template__stepper {
  display: inline-grid;
  grid-template-columns: 44px 48px 44px;
  align-items: center;
  border: 1px solid var(--md-line-strong);
  border-radius: 2px;
  width: max-content;
}
.travel-template__stepper button {
  height: 44px;
  border: 0;
  background: transparent;
  font-size: 18px;
  cursor: pointer;
}
.travel-template__stepper button:is(:disabled, [aria-disabled='true']) {
  opacity: 0.35;
  cursor: default;
}
.travel-template__stepper output {
  text-align: center;
  font-family: var(--md-mono);
  font-size: 15px;
  border-inline: 1px solid var(--md-line);
  line-height: 44px;
}

/* ── Trips ──────────────────────────────────────────── */
.travel-template__filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  margin-bottom: 32px;
}
.travel-template__count {
  margin-left: auto;
  font-family: var(--md-mono);
  font-size: 12px;
  color: var(--md-muted);
}
.travel-template__empty {
  padding: 48px 0;
  font-size: 18px;
}
.travel-template__trip-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: clamp(28px, 3vw, 44px) clamp(18px, 2vw, 28px);
}
.travel-template__trip {
  display: flex;
  flex-direction: column;
}
.travel-template__trip-photo {
  position: relative;
  aspect-ratio: 5 / 6;
  overflow: hidden;
  background: var(--md-paper);
}
.travel-template__trip-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s var(--md-ease);
}
.travel-template__trip:hover .travel-template__trip-photo img {
  transform: scale(1.035);
}
.travel-template__trip-days {
  position: absolute;
  left: 0;
  bottom: 0;
  padding: 7px 12px;
  background: var(--md-bg);
  font-family: var(--md-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
}
.travel-template__trip-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding-top: 18px;
}
.travel-template__trip-where {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
}
.travel-template__trip-title {
  margin-top: 8px;
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: 28px;
  line-height: 1.08;
  letter-spacing: -0.01em;
}
.travel-template__trip-summary {
  margin: 10px 0 18px;
  color: var(--md-muted);
  font-size: 15px;
}
.travel-template__trip-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: auto;
  padding: 16px 0 14px;
  border-bottom: 1px solid var(--md-line);
  font-size: 14px;
}
.travel-template__trip-meta strong {
  font-weight: 600;
}
.travel-template__pace {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--md-muted);
}
.travel-template__pace-bars {
  display: inline-flex;
  gap: 2px;
  align-items: flex-end;
}
.travel-template__pace-bars i {
  width: 4px;
  background: var(--md-line-strong);
}
.travel-template__pace-bars i:nth-child(1) {
  height: 6px;
}
.travel-template__pace-bars i:nth-child(2) {
  height: 9px;
}
.travel-template__pace-bars i:nth-child(3) {
  height: 12px;
}
.travel-template__pace-bars i[data-on] {
  background: var(--md-accent);
}
.travel-template__trip-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 14px;
}

/* ── Day by day ─────────────────────────────────────── */
.travel-template__plan-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(28px, 4vw, 72px);
  align-items: start;
}
.travel-template__map-wrap {
  border: 1px solid var(--md-line);
  background: var(--md-paper);
}
.travel-template__map {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  overflow: visible;
}
.travel-template__map-grid line {
  stroke: var(--md-line);
  stroke-width: 0.2;
}
.travel-template__map-line {
  fill: none;
  stroke: var(--md-line-strong);
  stroke-width: 0.4;
  stroke-dasharray: 1 1.2;
}
.travel-template__map-done {
  fill: none;
  stroke: var(--md-accent);
  stroke-width: 0.9;
  stroke-dasharray: 1 1;
  stroke-linejoin: round;
  transition: stroke-dashoffset 0.9s var(--md-ease);
}
.travel-template__map-stop circle {
  fill: var(--md-paper);
  stroke: var(--md-line-strong);
  stroke-width: 0.5;
  transition: r 0.3s;
}
.travel-template__map-stop[data-state='done'] circle {
  fill: var(--md-accent);
  stroke: var(--md-accent);
}
.travel-template__map-stop[data-state='now'] circle {
  fill: var(--md-paper);
  stroke: var(--md-accent);
  stroke-width: 1.1;
}
.travel-template__map-stop text {
  fill: var(--md-muted);
  font-family: var(--md-mono);
  font-size: 2.6px;
  letter-spacing: 0.02em;
}
.travel-template__map-stop[data-state='now'] text {
  fill: var(--md-fg);
  font-weight: 500;
}
.travel-template__map-note {
  padding: 12px 16px;
  border-top: 1px solid var(--md-line);
  font-size: 12px;
  color: var(--md-muted);
}
.travel-template__day-tabs {
  display: flex;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--md-line);
}
.travel-template__day-tabs button {
  position: relative;
  min-width: 56px;
  min-height: 48px;
  padding: 0 14px;
  border: 0;
  background: transparent;
  font-family: var(--md-mono);
  font-size: 13px;
  color: var(--md-muted);
  cursor: pointer;
}
.travel-template__day-tabs button::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--md-accent);
  transform: scaleX(0);
  transition: transform 0.3s var(--md-ease);
}
.travel-template__day-tabs button[aria-selected='true'] {
  color: var(--md-fg);
}
.travel-template__day-tabs button[aria-selected='true']::after {
  transform: scaleX(1);
}
.travel-template__day {
  padding: clamp(28px, 3vw, 44px) 0;
  min-height: 300px;
  animation: md-rise 0.5s var(--md-ease) both;
}
.travel-template__day-when {
  font-family: var(--md-mono);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--md-accent-text);
}
.travel-template__day-title {
  margin-top: 12px;
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: clamp(30px, 3vw, 44px);
  line-height: 1.05;
  letter-spacing: -0.015em;
}
.travel-template__day-text {
  margin-top: 16px;
  max-width: 48ch;
  font-size: 17px;
  color: var(--md-muted);
}
.travel-template__day-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 40px;
  margin-top: 28px;
}
.travel-template__day-facts dd {
  margin-top: 4px;
  font-weight: 500;
}
.travel-template__day-nav {
  display: flex;
  align-items: center;
  gap: 16px;
}
.travel-template__day-bar {
  flex: 1;
  height: 2px;
  background: var(--md-line);
  overflow: hidden;
}
.travel-template__day-bar i {
  display: block;
  height: 100%;
  background: var(--md-accent);
  transform-origin: left;
  transition: transform 0.5s var(--md-ease);
}

/* ── When to go ─────────────────────────────────────── */
.travel-template__when-key {
  display: flex;
  gap: 20px;
  font-size: 13px;
  color: var(--md-muted);
}
.travel-template__when-key span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.travel-template__table-wrap {
  position: relative; /* keeps the hidden labels inside the scroller */
  overflow-x: auto;
  border: 1px solid var(--md-line);
  background: var(--md-paper);
}
.travel-template__table {
  width: 100%;
  min-width: 760px;
  border-collapse: collapse;
  font-size: 14px;
}
.travel-template__table th,
.travel-template__table td {
  border-bottom: 1px solid var(--md-line);
  text-align: center;
}
.travel-template__table tbody tr:last-child > * {
  border-bottom: 0;
}
.travel-template__table thead th {
  padding: 0;
}
.travel-template__table thead th button {
  width: 100%;
  min-height: 48px;
  border: 0;
  background: transparent;
  font-family: var(--md-mono);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--md-muted);
  cursor: pointer;
}
.travel-template__table thead th button[aria-pressed='true'] {
  color: var(--md-fg);
  font-weight: 500;
  box-shadow: inset 0 -2px 0 var(--md-accent);
}
.travel-template__table tbody th {
  padding: 14px 18px;
  text-align: left;
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: 18px;
  white-space: nowrap;
}
.travel-template__table tbody th span {
  display: block;
  font-family: var(--md-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
}
.travel-template__table [data-picked] {
  background: var(--md-tint);
}
.travel-template__table i,
.travel-template__when-key i {
  display: inline-block;
  vertical-align: middle;
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
.travel-template i[data-v='2'] {
  background: var(--md-accent);
}
.travel-template i[data-v='1'] {
  border: 1.5px solid var(--md-accent);
}
.travel-template i[data-v='0'] {
  width: 10px;
  height: 1.5px;
  border-radius: 0;
  background: var(--md-line-strong);
}
.travel-template__when-say {
  margin-top: 22px;
  max-width: 70ch;
  font-size: 17px;
}

/* ── Cost ───────────────────────────────────────────── */
.travel-template__cost-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(300px, 1fr);
  gap: clamp(28px, 4vw, 72px);
  align-items: start;
}
.travel-template__cost-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 28px;
}
.travel-template__cost-form fieldset {
  grid-column: 1 / -1;
  border: 0;
}
.travel-template__cost-form legend,
.travel-template__steps legend {
  margin-bottom: 14px;
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
}
.travel-template__levels {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.travel-template__levels legend {
  grid-column: 1 / -1;
}
.travel-template__levels label,
.travel-template__budgets label {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  border: 1px solid var(--md-line-strong);
  border-radius: 2px;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background-color 0.2s;
}
.travel-template__levels label[data-on],
.travel-template__budgets label[data-on] {
  border-color: var(--md-accent);
  background: var(--md-tint);
  box-shadow: inset 0 0 0 1px var(--md-accent);
}
.travel-template__levels input,
.travel-template__budgets input {
  position: absolute;
  opacity: 0;
  inset: 0;
  margin: 0;
  cursor: pointer;
}
.travel-template__levels label:has(input:focus-visible),
.travel-template__budgets label:has(input:focus-visible),
.travel-template__extras label:has(input:focus-visible) {
  outline: 2px solid var(--cg-focus, var(--md-accent-text));
  outline-offset: 3px;
}
.travel-template__level-name {
  font-family: var(--md-serif);
  font-size: 22px;
}
.travel-template__level-note {
  font-size: 13px;
  color: var(--md-muted);
}
.travel-template__extras label {
  display: grid;
  grid-template-columns: 20px 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px solid var(--md-line);
  cursor: pointer;
}
.travel-template__extras label:first-of-type {
  border-top: 1px solid var(--md-line);
}
.travel-template__extras input {
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--md-accent);
}
.travel-template__extra-price {
  font-family: var(--md-mono);
  font-size: 13px;
  color: var(--md-muted);
}
.travel-template__receipt {
  position: sticky;
  top: 24px;
  padding: 26px;
  border: 1px solid var(--md-line-strong);
  background: var(--md-paper);
  font-size: 14px;
}
.travel-template__receipt-head {
  display: flex;
  justify-content: space-between;
  padding-bottom: 14px;
  border-bottom: 1px dashed var(--md-line-strong);
  font-family: var(--md-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.travel-template__receipt ul {
  padding: 8px 0;
}
.travel-template__receipt li,
.travel-template__receipt-line {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
}
.travel-template__receipt li span:last-child,
.travel-template__receipt-line span:last-child {
  font-family: var(--md-mono);
  white-space: nowrap;
}
.travel-template__receipt li em {
  color: var(--md-muted);
  font-family: var(--md-sans);
  font-style: normal;
}
.travel-template__receipt-total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 16px 0 8px;
  border-top: 1px dashed var(--md-line-strong);
}
.travel-template__receipt-total strong {
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: clamp(32px, 3vw, 44px);
  letter-spacing: -0.01em;
}
.travel-template__receipt-line {
  color: var(--md-muted);
}
.travel-template__receipt-fine {
  margin: 12px 0 20px;
  font-size: 13px;
  color: var(--md-muted);
}
.travel-template__receipt .travel-template__btn {
  width: 100%;
}

/* ── Planners ───────────────────────────────────────── */
.travel-template__planner-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(18px, 2vw, 32px);
}
.travel-template__planner img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  background: var(--md-paper);
  filter: saturate(0.8);
}
.travel-template__planner > div {
  padding-top: 18px;
}
.travel-template__planner-role {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-accent-text);
}
.travel-template__planner-name {
  margin-top: 6px;
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: 26px;
  line-height: 1.1;
}
.travel-template__planner-line {
  margin-top: 8px;
  font-size: 15px;
  color: var(--md-muted);
}
.travel-template__planner-facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 16px;
  margin: 18px 0 8px;
  padding-top: 16px;
  border-top: 1px solid var(--md-line);
}
.travel-template__planner-facts dd {
  margin-top: 2px;
  font-size: 14px;
}

/* ── Journal ────────────────────────────────────────── */
.travel-template__journal-score {
  display: flex;
  align-items: baseline;
  gap: 14px;
  max-width: 340px;
}
.travel-template__journal-score strong {
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: 56px;
  line-height: 1;
}
.travel-template__journal-score span {
  font-size: 14px;
  color: var(--md-muted);
}
.travel-template__journal-grid {
  display: grid;
  grid-template-columns: minmax(240px, 0.85fr) minmax(0, 2fr);
  border: 1px solid var(--md-line);
}
.travel-template__entries {
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--md-line);
}
.travel-template__entries button {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 22px;
  border: 0;
  border-bottom: 1px solid var(--md-line);
  background: transparent;
  text-align: left;
  cursor: pointer;
  color: var(--md-muted);
  box-shadow: inset 0 0 0 0 var(--md-accent);
  transition:
    box-shadow 0.25s var(--md-ease),
    color 0.2s,
    background-color 0.2s;
}
.travel-template__entries button:last-child {
  border-bottom: 0;
}
.travel-template__entries button:hover {
  color: var(--md-fg);
}
.travel-template__entries button[aria-selected='true'] {
  color: var(--md-fg);
  background: var(--md-paper);
  box-shadow: inset 3px 0 0 var(--md-accent);
}
.travel-template__entry-when {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.travel-template__entry-trip {
  font-family: var(--md-serif);
  font-size: 19px;
  line-height: 1.2;
}
.travel-template__page {
  display: flex;
  flex-direction: column;
  padding: clamp(28px, 4vw, 60px);
  background: var(--md-paper);
  animation: md-rise 0.5s var(--md-ease) both;
}
.travel-template__page-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
}
.travel-template__stars {
  display: inline-flex;
  gap: 3px;
}
.travel-template__stars svg {
  fill: var(--md-line-strong);
}
.travel-template__stars svg[data-on] {
  fill: var(--md-accent);
}
.travel-template__page blockquote {
  margin: clamp(24px, 3vw, 40px) 0;
}
.travel-template__page blockquote p {
  max-width: 34ch;
  font-family: var(--md-serif);
  font-size: clamp(24px, 2.4vw, 36px);
  line-height: 1.25;
  letter-spacing: -0.01em;
}
.travel-template__page blockquote p::before {
  content: '“';
}
.travel-template__page blockquote p::after {
  content: '”';
}
.travel-template__page-by {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-weight: 500;
}
.travel-template__page-by span {
  font-weight: 400;
  font-size: 14px;
  color: var(--md-muted);
}

/* ── Protections ────────────────────────────────────── */
.travel-template__promises {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2.4fr);
  gap: clamp(28px, 4vw, 72px);
  background: var(--md-paper);
}
.travel-template__promises-title {
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: clamp(30px, 3vw, 46px);
  line-height: 1.05;
  letter-spacing: -0.015em;
}
.travel-template__promises ul {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(24px, 3vw, 48px);
}
.travel-template__promises li {
  display: grid;
  grid-template-columns: 44px 1fr;
  column-gap: 12px;
  padding: 24px 0;
  border-top: 1px solid var(--md-line);
}
.travel-template__promise-no {
  grid-row: span 2;
  font-family: var(--md-serif);
  font-size: 22px;
  color: var(--md-accent-text);
}
.travel-template__promises h3 {
  font-size: 17px;
  font-weight: 600;
}
.travel-template__promises li p {
  margin-top: 6px;
  font-size: 15px;
  color: var(--md-muted);
}

/* ── Questions ──────────────────────────────────────── */
.travel-template__faq {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.5fr);
  gap: clamp(28px, 4vw, 72px);
  align-items: start;
}
.travel-template__faq-ask {
  margin-top: 22px;
  max-width: 36ch;
  color: var(--md-muted);
}
.travel-template__faq-ask a {
  color: var(--md-fg);
  text-underline-offset: 4px;
}
.travel-template__faq-list li {
  border-top: 1px solid var(--md-line);
}
.travel-template__faq-list li:last-child {
  border-bottom: 1px solid var(--md-line);
}
.travel-template__faq-list h3 {
  font-weight: inherit;
  font-size: inherit;
}
.travel-template__faq-list button {
  display: grid;
  grid-template-columns: 44px 1fr 20px;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 64px;
  padding: 16px 0;
  border: 0;
  background: transparent;
  text-align: left;
  font-family: var(--md-serif);
  font-size: clamp(19px, 1.6vw, 24px);
  line-height: 1.25;
  cursor: pointer;
}
.travel-template__q-no {
  font-family: var(--md-mono);
  font-size: 12px;
  color: var(--md-muted);
}
.travel-template__q-sign {
  position: relative;
  width: 14px;
  height: 14px;
}
.travel-template__q-sign::before,
.travel-template__q-sign::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1.5px;
  background: currentColor;
  transition: transform 0.3s var(--md-ease);
}
.travel-template__q-sign::after {
  transform: rotate(90deg);
}
.travel-template__faq-list li[data-open] .travel-template__q-sign::after {
  transform: rotate(0deg);
}
.travel-template__a {
  padding: 0 32px 22px 56px;
}
.travel-template__a p {
  max-width: 60ch;
  color: var(--md-muted);
}

/* ── Enquire ────────────────────────────────────────── */
.travel-template__enquire-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(280px, 0.9fr);
  gap: clamp(28px, 4vw, 72px);
  align-items: start;
}
.travel-template__steps {
  display: flex;
  flex-direction: column;
  gap: 28px;
}
.travel-template__step-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  border-bottom: 1px solid var(--md-line);
}
.travel-template__step-list button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding: 0 16px 0 0;
  border: 0;
  background: transparent;
  font-size: 15px;
  color: var(--md-muted);
  cursor: pointer;
}
.travel-template__step-list button span {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--md-line-strong);
  border-radius: 50%;
  font-family: var(--md-mono);
  font-size: 12px;
}
.travel-template__step-list li[data-state='done'] button span {
  border-color: var(--md-accent);
  background: var(--md-accent);
  color: var(--md-on-accent);
}
.travel-template__step-list li[data-state='now'] button {
  color: var(--md-fg);
  font-weight: 600;
}
.travel-template__step-list li[data-state='now'] button span {
  border: 2px solid var(--md-accent);
}
.travel-template__step {
  min-height: 260px;
  animation: md-rise 0.45s var(--md-ease) both;
}
.travel-template__step fieldset {
  display: flex;
  flex-direction: column;
  gap: 18px;
  border: 0;
}
.travel-template__step legend {
  font-family: var(--md-serif);
  font-size: clamp(26px, 2.4vw, 34px);
  letter-spacing: -0.01em;
  text-transform: none;
  color: var(--md-fg);
  margin-bottom: 18px;
}
.travel-template__hint {
  margin-top: -10px;
  color: var(--md-muted);
}
.travel-template__budgets {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.travel-template__budgets span {
  font-family: var(--md-mono);
  font-size: 15px;
}
.travel-template__error {
  padding: 12px 14px;
  border-left: 3px solid #b3261e;
  background: color-mix(in srgb, #b3261e 10%, transparent);
  font-size: 15px;
}
.travel-template[data-theme='dark'] .travel-template__error {
  border-left-color: #f2b8b5;
  background: color-mix(in srgb, #f2b8b5 12%, transparent);
}
.travel-template__step-nav {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.travel-template__sent {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  padding: clamp(28px, 4vw, 48px);
  border: 1px solid var(--md-accent);
  background: var(--md-tint);
}
.travel-template__sent p {
  max-width: 40ch;
  font-family: var(--md-serif);
  font-size: clamp(24px, 2.2vw, 32px);
  line-height: 1.2;
}
.travel-template__summary {
  position: sticky;
  top: 24px;
  padding: 26px;
  border: 1px solid var(--md-line);
  background: var(--md-paper);
}
.travel-template__summary-head {
  padding-bottom: 14px;
  border-bottom: 1px solid var(--md-line);
  font-family: var(--md-serif);
  font-size: 22px;
}
.travel-template__summary dl div {
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--md-line);
}
.travel-template__summary dd {
  font-size: 15px;
}
.travel-template__summary-fine {
  margin-top: 14px;
  font-size: 13px;
  color: var(--md-muted);
}

/* ── Footer: the postcard ───────────────────────────── */
.travel-template__footer {
  padding: clamp(48px, 6vw, 96px) var(--md-pad) 0;
  border-top: 1px solid var(--md-line);
}
.travel-template__postcard {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  max-width: 1280px;
  margin: 0 auto;
  border: 1px solid var(--md-line-strong);
  background: var(--md-paper);
  box-shadow: 0 1px 0 var(--md-line);
}
.travel-template__card-left {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: clamp(24px, 3.4vw, 52px);
  border-right: 1px solid var(--md-line);
}
.travel-template__card-note {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.travel-template__card-note span {
  font-family: var(--md-serif);
  font-style: italic;
  font-size: clamp(26px, 2.6vw, 40px);
}
.travel-template__card-note textarea,
.travel-template__card-from input {
  width: 100%;
  padding: 8px 2px;
  border: 0;
  border-bottom: 1px solid var(--md-line-strong);
  border-radius: 0;
  background: transparent;
  font-family: var(--md-serif);
  font-size: 20px;
  line-height: 1.6;
  resize: none;
}
.travel-template__card-note textarea::placeholder,
.travel-template__card-from input::placeholder {
  color: var(--md-muted);
  opacity: 0.85;
}
.travel-template__card-from {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: end;
  gap: 14px;
}
.travel-template__card-from span {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
  padding-bottom: 12px;
}
.travel-template__card-left .travel-template__btn {
  align-self: flex-start;
}
.travel-template__card-status {
  min-height: 1.5em;
  font-size: 14px;
  color: var(--md-muted);
}
.travel-template__card-right {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding: clamp(24px, 3.4vw, 52px);
}
.travel-template__card-marks {
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  gap: 18px;
}
.travel-template__postmark {
  position: relative;
  width: 118px;
  height: 118px;
  color: var(--md-fg);
  opacity: 0.32;
  transform: rotate(-14deg);
  transition:
    opacity 0.4s,
    color 0.4s;
}
.travel-template__postmark[data-posted] {
  opacity: 0.9;
  color: var(--md-accent-text);
  animation: md-stamp 0.5s var(--md-ease) both;
}
.travel-template__postmark svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}
.travel-template__postmark circle {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
}
.travel-template__postmark text {
  fill: currentColor;
  font-family: var(--md-mono);
  font-size: 8px;
  letter-spacing: 0.1em;
}
.travel-template__postmark-date {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding-top: 6px;
  text-align: center;
  font-family: var(--md-mono);
  font-size: 12px;
  line-height: 1.25;
  letter-spacing: 0.06em;
}
.travel-template__postmark-waves {
  position: absolute;
  top: 46px;
  left: calc(100% - 8px);
  width: 70px;
  height: 1.5px;
  background: currentColor;
  box-shadow:
    0 8px 0 currentColor,
    0 16px 0 currentColor,
    0 24px 0 currentColor;
}
.travel-template__stamp {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 96px;
  height: 116px;
  border: 1px solid var(--md-accent);
  outline: 4px dotted var(--md-paper);
  outline-offset: -2px;
  background: var(--md-accent);
  color: var(--md-on-accent);
  box-shadow: 0 0 0 5px var(--md-paper), 0 0 0 6px var(--md-line-strong);
}
.travel-template__stamp span:nth-of-type(1) {
  margin-top: 6px;
  font-family: var(--md-serif);
  font-size: 17px;
}
.travel-template__stamp span:nth-of-type(2) {
  font-family: var(--md-mono);
  font-size: 9px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.travel-template__address {
  display: flex;
  flex-direction: column;
  margin-top: auto;
  font-style: normal;
}
.travel-template__address > * {
  padding: 9px 0;
  border-bottom: 1px solid var(--md-line);
  font-size: 16px;
}
.travel-template__address > span:first-child {
  font-family: var(--md-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--md-muted);
  border-bottom: 0;
}
.travel-template__address strong {
  font-family: var(--md-serif);
  font-weight: 400;
  font-size: 26px;
}
.travel-template__address a {
  text-decoration: none;
}
.travel-template__address a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.travel-template__legal {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 28px 0 32px;
  font-size: 13px;
  color: var(--md-muted);
}
.travel-template__legal a {
  text-underline-offset: 4px;
}
.travel-template__legal span:last-child {
  margin-left: auto;
}

/* ── Phone dock ─────────────────────────────────────── */
.travel-template__dock {
  display: none;
}

/* ── Reveal and motion ──────────────────────────────── */
.travel-template [data-reveal] {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity 0.8s var(--md-ease),
    transform 0.8s var(--md-ease);
  transition-delay: calc(var(--md-i, 0) * 70ms);
}
.travel-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}
@keyframes md-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes md-stamp {
  from {
    opacity: 0;
    transform: rotate(-30deg) scale(1.5);
  }
  to {
    opacity: 0.9;
    transform: rotate(-14deg) scale(1);
  }
}

/* ── Responsive ─────────────────────────────────────── */
@media (max-width: 1279px) {
  .travel-template {
    --md-rail: 64px;
  }
  .travel-template__rail-inner {
    padding-left: 22px;
  }
  .travel-template__stops a {
    grid-template-columns: 11px;
  }
  .travel-template__stop-no,
  .travel-template__rail-count {
    display: none;
  }
  .travel-template__stop-label {
    position: absolute;
    left: 28px;
    top: 50%;
    z-index: 5;
    padding: 4px 10px;
    border: 1px solid var(--md-line-strong);
    background: var(--md-paper);
    color: var(--md-fg);
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transform: translate(-4px, -50%);
    transition:
      opacity 0.2s,
      transform 0.2s;
  }
  .travel-template__stops li {
    padding-bottom: clamp(14px, 3vh, 28px);
  }
  .travel-template__stops li > a {
    position: relative;
  }
  .travel-template__stops a:hover .travel-template__stop-label,
  .travel-template__stops a:focus-visible .travel-template__stop-label {
    opacity: 1;
    transform: translate(0, -50%);
  }
  .travel-template__planner-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .travel-template__top-note {
    display: none;
  }
}
@media (max-width: 1080px) {
  .travel-template__hero {
    grid-template-columns: 1fr;
  }
  .travel-template__panel {
    height: clamp(380px, 58vw, 560px);
  }
  .travel-template__plan-grid,
  .travel-template__cost-grid,
  .travel-template__enquire-grid,
  .travel-template__faq,
  .travel-template__promises {
    grid-template-columns: 1fr;
  }
  .travel-template__receipt,
  .travel-template__summary {
    position: static;
  }
}
@media (max-width: 899px) {
  .travel-template {
    grid-template-columns: minmax(0, 1fr);
  }
  .travel-template__rail {
    display: none;
  }
  /* Focused controls stop above the fixed bar. */
  .travel-template :is(a, button, input, select, textarea, summary) {
    scroll-margin-bottom: 96px;
  }
  .travel-template__dock {
    position: sticky;
    bottom: 0;
    z-index: 20;
    display: block;
  }
  .travel-template__dock-bar {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px var(--md-pad);
    border-top: 1px solid var(--md-line-strong);
    background: var(--md-bg);
  }
  .travel-template__dock-progress {
    position: absolute;
    left: 0;
    top: -1px;
    width: 100%;
    height: 2px;
    background: var(--md-accent);
    transform-origin: left;
    transform: scaleX(var(--md-progress, 0));
  }
  .travel-template__dock-toggle {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    min-width: 0;
    min-height: 44px;
    padding: 0 4px;
    border: 0;
    background: transparent;
    text-align: left;
    cursor: pointer;
  }
  .travel-template__dock-label {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-family: var(--md-serif);
    font-size: 18px;
    line-height: 1.15;
  }
  .travel-template__dock-label span {
    font-family: var(--md-mono);
    font-size: 10px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--md-muted);
  }
  .travel-template__drawer {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 100%;
    max-height: 70vh;
    overflow-y: auto;
    padding: 18px var(--md-pad) 10px;
    border-top: 1px solid var(--md-line-strong);
    background: var(--md-paper);
    animation: md-drawer 0.35s var(--md-ease) both;
  }
  .travel-template__drawer ol {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 16px;
  }
  .travel-template__drawer a {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 48px;
    border-bottom: 1px solid var(--md-line);
    text-decoration: none;
    font-size: 16px;
  }
  .travel-template__drawer a span {
    font-family: var(--md-mono);
    font-size: 11px;
    color: var(--md-muted);
  }
  .travel-template__drawer li[data-state='passed'] a span,
  .travel-template__drawer li[data-state='here'] a span {
    color: var(--md-accent-text);
  }
  .travel-template__drawer li[data-state='here'] a {
    font-weight: 600;
  }
  .travel-template__top .travel-template__btn {
    display: none;
  }
  .travel-template__trip-list {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  }
}
@keyframes md-drawer {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (max-width: 720px) {
  .travel-template__top-call {
    display: none;
  }
  .travel-template__search {
    grid-template-columns: 1fr;
  }
  .travel-template__search label {
    border-right: 0;
    border-bottom: 1px solid var(--md-line);
  }
  .travel-template__panels {
    flex-direction: column;
    flex-wrap: nowrap;
  }
  .travel-template__panel {
    flex: none;
    height: 60px;
    transition: height 0.6s var(--md-ease);
  }
  .travel-template__panel[data-active] {
    height: 340px;
  }
  .travel-template__panel-button {
    flex-direction: row;
    align-items: flex-end;
  }
  .travel-template__panel:not([data-active]) .travel-template__panel-button {
    align-items: center;
    padding: 8px 10px;
  }
  .travel-template__panel:not([data-active]) .travel-template__panel-name {
    writing-mode: horizontal-tb;
    transform: none;
    padding: 6px 10px;
    font-size: 18px;
  }
  .travel-template__panel:not([data-active]) .travel-template__panel-no {
    order: 2;
    padding: 3px 7px;
  }
  .travel-template__panel-card {
    grid-template-columns: 1fr;
  }
  .travel-template__levels,
  .travel-template__budgets {
    grid-template-columns: 1fr !important;
  }
  .travel-template__cost-form {
    grid-template-columns: 1fr;
  }
  .travel-template__planner-list,
  .travel-template__promises ul {
    grid-template-columns: 1fr;
  }
  .travel-template__planner {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 18px;
  }
  .travel-template__planner > div {
    padding-top: 0;
  }
  .travel-template__journal-grid {
    grid-template-columns: 1fr;
  }
  .travel-template__entries {
    flex-direction: row;
    overflow-x: auto;
    border-right: 0;
    border-bottom: 1px solid var(--md-line);
  }
  .travel-template__entries button {
    flex: 0 0 auto;
    max-width: 220px;
    border-bottom: 0;
    border-right: 1px solid var(--md-line);
  }
  .travel-template__entries button[aria-selected='true'] {
    box-shadow: inset 0 -3px 0 var(--md-accent);
  }
  .travel-template__postcard {
    grid-template-columns: 1fr;
  }
  .travel-template__card-left {
    order: 2;
    border-right: 0;
    border-top: 1px solid var(--md-line);
  }
  .travel-template__a {
    padding: 0 0 20px 56px;
  }
  .travel-template__legal span:last-child {
    margin-left: 0;
  }
  .travel-template__drawer ol {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 420px) {
  .travel-template__planner {
    grid-template-columns: 1fr;
  }
  .travel-template__step-nav .travel-template__btn {
    padding: 0 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .travel-template *,
  .travel-template *::before,
  .travel-template *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0ms !important;
  }
  .travel-template [data-reveal] {
    opacity: 1;
    transform: none;
  }
}
@media (forced-colors: active) {
  .travel-template__chip[aria-pressed='true'],
  .travel-template__day-tabs button[aria-selected='true'],
  .travel-template__entries button[aria-selected='true'] {
    outline: 2px solid CanvasText;
  }
  .travel-template i[data-v] {
    forced-color-adjust: none;
    background: CanvasText;
  }
}
`;export{e as default};