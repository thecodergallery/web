var e=`/* EventTemplate — paper and ink, one accent. Root class .event-template, parts ev-*, variables --of-*. */
.event-template {
  --of-bg: var(--cg-bg, #f1eee7);
  --of-card: var(--cg-card, #f8f6f1);
  --of-panel: #e6e1d6;
  --of-fg: var(--cg-fg, #161514);
  --of-ink: #161514;
  --of-paper: #f1eee7;
  --of-signal: color-mix(in srgb, var(--of-accent) 86%, #000000);
  --of-display: var(--cg-font-display, Anybody, 'Arial Narrow', 'Helvetica Neue', sans-serif);
  --of-sans: var(--cg-font-body, 'Instrument Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif);
  --of-mono: 'Martian Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
  --of-tabs: 58px;
  --of-gutter: clamp(18px, 3.4cqi, 60px);
  --of-pad: max(var(--of-gutter), calc((100cqi - 1600px) / 2));
  --of-pad-r: calc(var(--of-pad) + var(--of-tabs));
  --of-space: clamp(80px, 8.6cqi, 156px);
  --of-ease: cubic-bezier(0.25, 0.7, 0.2, 1);
  container-type: inline-size;
  position: relative;
  overflow-x: clip;
  background: var(--of-bg);
  color: var(--of-fg);
  font-family: var(--of-sans);
  font-size: 16px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.event-template[data-theme='dark'] {
  --of-bg: var(--cg-bg, #141312);
  --of-card: var(--cg-card, #1c1b19);
  --of-panel: #23221f;
  --of-fg: var(--cg-fg, #ece8e0);
  --of-signal: color-mix(in srgb, var(--of-accent) 62%, #ffffff);
}
.event-template {
  --of-muted: var(--cg-muted, color-mix(in srgb, var(--of-fg) 70%, transparent));
  --of-faint: color-mix(in srgb, var(--of-fg) 66%, transparent);
  --of-line: var(--cg-border, color-mix(in srgb, var(--of-fg) 14%, transparent));
  --of-line-strong: color-mix(in srgb, var(--of-fg) 34%, transparent);
  --of-soft: color-mix(in srgb, var(--of-accent) 12%, var(--of-bg));
}
.event-template *,
.event-template *::before,
.event-template *::after {
  box-sizing: border-box;
}
:where(.event-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol) {
  margin: 0;
  padding: 0;
}
:where(.event-template) :where(ul, ol) {
  list-style: none;
}
:where(.event-template) :where(img, svg) {
  display: block;
  max-width: 100%;
}
:where(.event-template) :where(a) {
  color: inherit;
  text-decoration: none;
}
:where(.event-template) :where(button, input, select) {
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
}
:where(.event-template) :where(button) {
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
}
:where(.event-template) :where(h1, h2, h3) {
  font-family: var(--of-display);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.01em;
  text-wrap: balance;
}
.event-template :focus-visible {
  outline: 2px solid var(--of-signal);
  outline-offset: 3px;
}
.event-template [tabindex='-1']:focus {
  outline: none;
}
.event-template .ev-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.event-template .ev-label,
.event-template .ev-kicker {
  font-family: var(--of-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--of-muted);
}
.event-template .ev-kicker {
  color: var(--of-signal);
}
.event-template .ev-arrow {
  width: 18px;
  height: 18px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.3s var(--of-ease);
}
.event-template .ev-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 24px;
  border-radius: 999px;
  background: var(--of-accent);
  color: var(--of-on-accent);
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  transition:
    background-color 0.3s var(--of-ease),
    color 0.3s var(--of-ease);
}
.event-template .ev-button:hover:not(:is(:disabled, [aria-disabled='true'])) {
  background: var(--of-fg);
  color: var(--of-bg);
}
.event-template .ev-button:hover:not(:is(:disabled, [aria-disabled='true'])) .ev-arrow,
.event-template .ev-link:hover .ev-arrow {
  transform: translateX(3px);
}
.event-template .ev-button:is(:disabled, [aria-disabled='true']) {
  opacity: 0.45;
  cursor: not-allowed;
}
.event-template .ev-button[data-wide] {
  width: 100%;
}
.event-template .ev-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}

/* ── Divider tabs ─────────────────────────────────────── */
.event-template .ev-tabs {
  position: sticky;
  top: 0;
  z-index: 40;
  height: 0;
}
.event-template .ev-tabs__row {
  position: absolute;
  top: 22px;
  right: 0;
}
.event-template .ev-tabs__row ol {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}
.event-template .ev-tab {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 46px;
  padding: 12px 0;
  border: 1px solid var(--of-line-strong);
  border-left: 0;
  border-radius: 0 8px 8px 0;
  background: var(--of-card);
  color: var(--of-muted);
  writing-mode: vertical-rl;
  transform: rotate(180deg) translateX(0);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  transition:
    width 0.35s var(--of-ease),
    background-color 0.3s var(--of-ease),
    color 0.3s var(--of-ease),
    border-color 0.3s var(--of-ease);
}
.event-template .ev-tab__n {
  font-family: var(--of-mono);
  font-size: 10px;
  font-weight: 400;
  writing-mode: horizontal-tb;
  transform: rotate(180deg);
}
.event-template .ev-tab:hover {
  color: var(--of-fg);
  border-color: var(--of-fg);
}
.event-template .ev-tab[aria-current='true'] {
  width: 58px;
  background: var(--of-fg);
  border-color: var(--of-fg);
  color: var(--of-bg);
}
.event-template .ev-tab[data-kind='tickets'] {
  background: var(--of-accent);
  border-color: var(--of-accent);
  color: var(--of-on-accent);
}
.event-template .ev-tab[data-kind='tickets'][aria-current='true'] {
  box-shadow: inset -4px 0 0 var(--of-fg);
}

/* ── Hero: lineup poster ─────────────────────────────── */
.event-template .ev-page {
  display: block;
}
.event-template .ev-hero {
  display: grid;
  gap: clamp(28px, 3.4cqi, 56px);
  padding: 22px var(--of-pad-r) 0 var(--of-pad);
}
.event-template .ev-hero__mast {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px 28px;
  padding-bottom: 18px;
  border-bottom: 2px solid var(--of-fg);
}
.event-template .ev-brand {
  font-family: var(--of-display);
  font-size: clamp(30px, 3cqi, 46px);
  font-weight: 800;
  font-stretch: 140%;
  font-variation-settings: 'wdth' 140;
  line-height: 1;
  letter-spacing: -0.02em;
}
.event-template .ev-brand__year {
  color: var(--of-signal);
}
.event-template .ev-hero__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
  font-family: var(--of-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.event-template .ev-hero__meta span + span::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 22px;
  border-radius: 50%;
  background: var(--of-signal);
  vertical-align: 0.1em;
}
.event-template .ev-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(260px, 330px);
  gap: clamp(28px, 4cqi, 80px);
  align-items: start;
}
.event-template .ev-poster {
  display: grid;
  gap: clamp(12px, 1.4cqi, 22px);
  text-align: center;
}
.event-template .ev-poster__title {
  justify-self: center;
  max-width: 30ch;
  font-family: var(--of-sans);
  font-size: clamp(18px, 1.5cqi, 23px);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: 0;
}
.event-template .ev-poster__hint {
  font-family: var(--of-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--of-muted);
}
.event-template .ev-bill {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: baseline;
  gap: 0.05em 0;
}
.event-template .ev-bill li {
  display: inline-flex;
  align-items: baseline;
}
.event-template .ev-bill li + li::before {
  content: '/';
  padding: 0 0.32em;
  color: var(--of-signal);
  font-weight: 400;
}
.event-template .ev-bill__name {
  font-family: var(--of-display);
  line-height: 1;
  text-transform: uppercase;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-decoration-thickness: 0.06em;
  text-underline-offset: 0.12em;
  transition:
    color 0.25s var(--of-ease),
    text-decoration-color 0.25s var(--of-ease);
}
.event-template .ev-bill__name:hover {
  text-decoration-color: currentColor;
}
.event-template .ev-bill__name[aria-pressed='true'] {
  color: var(--of-signal);
  text-decoration-color: currentColor;
}
.event-template .ev-bill[data-tier='1'] {
  font-size: clamp(38px, 5.6cqi, 104px);
  padding-bottom: 0.08em;
  border-bottom: 1px solid var(--of-line);
}
.event-template .ev-bill[data-tier='1'] {
  flex-direction: column;
  align-items: center;
}
.event-template .ev-bill[data-tier='1'] li {
  font-size: inherit;
}
.event-template .ev-bill[data-tier='1'] li + li::before {
  content: none;
}
.event-template .ev-bill[data-tier='1'] .ev-bill__name {
  font-size: 1em;
  font-weight: 800;
  font-stretch: 120%;
  font-variation-settings: 'wdth' 120;
  letter-spacing: -0.025em;
}
.event-template .ev-bill[data-tier='2'] {
  font-size: clamp(24px, 3cqi, 52px);
  padding-bottom: 0.2em;
  border-bottom: 1px solid var(--of-line);
}
.event-template .ev-bill[data-tier='2'] .ev-bill__name {
  font-size: 1em;
  font-weight: 700;
  font-stretch: 85%;
  font-variation-settings: 'wdth' 85;
}
.event-template .ev-bill[data-tier='3'] {
  font-size: clamp(17px, 1.8cqi, 30px);
}
.event-template .ev-bill[data-tier='3'] .ev-bill__name {
  font-size: 1em;
  font-weight: 600;
  font-stretch: 62%;
  font-variation-settings: 'wdth' 62;
  letter-spacing: 0.02em;
}

.event-template .ev-badge {
  position: relative;
  padding-top: 26px;
}
.event-template .ev-badge__clip {
  position: absolute;
  top: 0;
  left: 50%;
  width: 54px;
  height: 34px;
  border: 2px solid var(--of-fg);
  border-bottom: 0;
  border-radius: 8px 8px 0 0;
  transform: translateX(-50%);
}
.event-template .ev-badge__clip::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 22px;
  width: 22px;
  height: 6px;
  border-radius: 3px;
  background: var(--of-bg);
  border: 2px solid var(--of-fg);
  transform: translateX(-50%);
}
.event-template .ev-badge__card {
  position: relative;
  display: grid;
  gap: 6px;
  padding: 16px 16px 14px;
  border: 1px solid var(--of-line-strong);
  border-radius: 12px;
  background: var(--of-card);
}
.event-template .ev-badge__head {
  display: flex;
  justify-content: space-between;
  padding-bottom: 10px;
  font-family: var(--of-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.event-template .ev-badge__head span:last-child {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--of-accent);
  color: var(--of-on-accent);
}
.event-template .ev-badge__photo {
  width: 100%;
  aspect-ratio: 4 / 5;
  height: auto;
  margin-bottom: 8px;
  border-radius: 6px;
  object-fit: cover;
  background: var(--of-panel);
  filter: grayscale(1) contrast(1.05);
  animation: of-fade 0.45s var(--of-ease) both;
}
@keyframes of-fade {
  from {
    opacity: 0;
  }
}
.event-template .ev-badge__name {
  font-family: var(--of-display);
  font-size: 28px;
  font-weight: 800;
  font-stretch: 110%;
  font-variation-settings: 'wdth' 110;
  line-height: 1;
}
.event-template .ev-badge__role {
  font-size: 14px;
  color: var(--of-muted);
}
.event-template .ev-badge__talk {
  padding-top: 8px;
  border-top: 1px dashed var(--of-line-strong);
  font-size: 17px;
  font-weight: 500;
  line-height: 1.3;
}
.event-template .ev-badge__slot {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  font-family: var(--of-mono);
  font-size: 11px;
  color: var(--of-muted);
}

.event-template .ev-hero__foot {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
  align-items: end;
  gap: 20px clamp(24px, 3cqi, 56px);
  padding: 22px 0;
  border-top: 2px solid var(--of-fg);
  border-bottom: 1px solid var(--of-line);
}
.event-template .ev-count {
  display: grid;
  gap: 6px;
}
.event-template .ev-count__parts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 20px;
  font-size: 14px;
  color: var(--of-muted);
}
.event-template .ev-count__parts b {
  font-family: var(--of-display);
  font-size: clamp(30px, 2.8cqi, 44px);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: var(--of-fg);
}
.event-template .ev-early {
  display: grid;
  gap: 10px;
}
.event-template .ev-early strong {
  color: var(--of-fg);
  font-weight: 500;
}
.event-template .ev-early__bar {
  height: 10px;
  border: 1px solid var(--of-fg);
  border-radius: 999px;
  padding: 2px;
}
.event-template .ev-early__bar i {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--of-accent);
}

/* ── Sections ─────────────────────────────────────────── */
.event-template .ev-section {
  padding: var(--of-space) var(--of-pad-r) 0 var(--of-pad);
  scroll-margin-top: 0;
}
.event-template .ev-head {
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr) minmax(0, 0.7fr);
  gap: 14px clamp(20px, 3cqi, 56px);
  align-items: start;
  padding-top: 16px;
  margin-bottom: clamp(32px, 4cqi, 64px);
  border-top: 2px solid var(--of-fg);
}
.event-template .ev-head h2 {
  font-size: clamp(34px, 4.4cqi, 74px);
  font-stretch: 92%;
  font-variation-settings: 'wdth' 92;
}
.event-template .ev-head > p:last-child {
  padding-top: 6px;
  color: var(--of-muted);
  font-size: clamp(16px, 1.15cqi, 18px);
}
.event-template .ev-head > p:last-child a {
  color: var(--of-fg);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.event-template .ev-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 28px;
}
.event-template .ev-chips button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 42px;
  padding: 0 16px;
  border: 1px solid var(--of-line-strong);
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  transition:
    background-color 0.25s var(--of-ease),
    color 0.25s var(--of-ease),
    border-color 0.25s var(--of-ease);
}
.event-template .ev-chips button:hover {
  border-color: var(--of-fg);
}
.event-template .ev-chips button[aria-pressed='true'] {
  background: var(--of-fg);
  border-color: var(--of-fg);
  color: var(--of-bg);
}
.event-template .ev-chips__n {
  font-family: var(--of-mono);
  font-size: 11px;
  opacity: 0.75;
}

/* Speakers */
.event-template .ev-people {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr));
  border-top: 1px solid var(--of-line-strong);
  border-left: 1px solid var(--of-line);
}
.event-template .ev-person {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 18px;
  align-items: start;
  padding: 20px;
  border-right: 1px solid var(--of-line);
  border-bottom: 1px solid var(--of-line);
  animation: of-fade 0.4s var(--of-ease) both;
}
.event-template .ev-person img {
  width: 104px;
  height: 130px;
  border-radius: 4px;
  object-fit: cover;
  background: var(--of-panel);
  filter: grayscale(1);
  transition: filter 0.4s var(--of-ease);
}
.event-template .ev-person:hover img,
.event-template .ev-person[data-open] img {
  filter: none;
}
.event-template .ev-person__text {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.event-template .ev-person__topic {
  font-family: var(--of-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--of-signal);
}
.event-template .ev-person h3 {
  font-size: 24px;
  font-stretch: 100%;
}
.event-template .ev-person__role {
  font-size: 14px;
  color: var(--of-muted);
}
.event-template .ev-person__talk {
  padding-top: 6px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.35;
}
.event-template .ev-person__slot {
  font-family: var(--of-mono);
  font-size: 11px;
  color: var(--of-muted);
}
.event-template .ev-person .ev-link {
  justify-self: start;
  min-height: 36px;
  font-size: 14px;
}
.event-template .ev-person__bio {
  font-size: 15px;
  color: var(--of-muted);
}
.event-template .ev-person__bio[hidden] {
  display: none;
}

/* Agenda board */
.event-template .ev-board-tools {
  display: grid;
  grid-template-columns: minmax(200px, 260px) minmax(0, 1fr);
  gap: 18px clamp(20px, 3cqi, 48px);
  align-items: end;
  margin-bottom: 18px;
}
.event-template .ev-select,
.event-template .ev-scrub {
  display: grid;
  gap: 8px;
}
.event-template .ev-select select {
  min-height: 48px;
  padding: 0 14px;
  border: 1px solid var(--of-line-strong);
  border-radius: 8px;
  background: var(--of-card);
  font-size: 16px;
}
.event-template .ev-scrub__out {
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--of-fg);
  color: var(--of-bg);
  font-variant-numeric: tabular-nums;
}
.event-template .ev-scrub input {
  width: 100%;
  height: 48px;
  margin: 0;
  background: transparent;
  accent-color: var(--of-accent);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
}
.event-template .ev-scrub input::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background: repeating-linear-gradient(90deg, var(--of-line-strong) 0 1px, transparent 1px 10%), var(--of-line);
}
.event-template .ev-scrub input::-moz-range-track {
  height: 4px;
  border-radius: 2px;
  background: var(--of-line);
}
.event-template .ev-scrub input::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 22px;
  height: 22px;
  margin-top: -9px;
  border: 2px solid var(--of-bg);
  border-radius: 50%;
  background: var(--of-accent);
  box-shadow: 0 0 0 1px var(--of-fg);
}
.event-template .ev-scrub input::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border: 2px solid var(--of-bg);
  border-radius: 50%;
  background: var(--of-accent);
  box-shadow: 0 0 0 1px var(--of-fg);
}
.event-template .ev-scrub input:focus-visible {
  outline-offset: 0;
}

.event-template .ev-now {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-bottom: 22px;
  border: 1px solid var(--of-fg);
  border-radius: 10px;
  overflow: hidden;
}
.event-template .ev-now__room {
  display: grid;
  gap: 4px;
  align-content: start;
  padding: 16px 18px;
  background: var(--of-card);
}
.event-template .ev-now__room + .ev-now__room {
  border-left: 1px solid var(--of-line-strong);
}
.event-template .ev-now__title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
}
.event-template .ev-now__room[data-free] .ev-now__title {
  color: var(--of-muted);
}
.event-template .ev-now__meta {
  font-size: 14px;
  color: var(--of-muted);
}

.event-template .ev-board-wrap {
  overflow-x: auto;
  border: 1px solid var(--of-line-strong);
  border-radius: 10px;
  background: var(--of-card);
}
.event-template .ev-board {
  --of-row: 7px;
  position: relative;
  display: grid;
  grid-template-columns: 64px repeat(3, minmax(190px, 1fr));
  grid-template-rows: 44px repeat(var(--of-rows), var(--of-row));
  min-width: 660px;
  padding: 0 12px 12px 0;
  column-gap: 8px;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0 calc(var(--of-row) * 12 - 1px),
    var(--of-line) calc(var(--of-row) * 12 - 1px) calc(var(--of-row) * 12)
  );
  background-position: 0 44px;
  background-repeat: no-repeat;
  background-size: 100% calc(100% - 56px);
}
.event-template .ev-board__room {
  grid-row: 1;
  align-self: center;
  font-family: var(--of-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.event-template .ev-board__hour {
  grid-column: 1;
  align-self: start;
  padding-left: 12px;
  font-family: var(--of-mono);
  font-size: 10.5px;
  color: var(--of-muted);
  transform: translateY(-0.6em);
}
.event-template .ev-board__line {
  position: absolute;
  left: 52px;
  right: 0;
  top: calc(44px + var(--of-at) * var(--of-row));
  z-index: 3;
  height: 0;
  border-top: 2px solid var(--of-accent);
  pointer-events: none;
  transition: top 0.18s var(--of-ease);
}
.event-template .ev-board__line b {
  position: absolute;
  left: -48px;
  top: -10px;
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--of-accent);
  color: var(--of-on-accent);
  font-family: var(--of-mono);
  font-size: 10px;
  font-weight: 500;
}
.event-template .ev-slot {
  position: relative;
  z-index: 1;
  display: grid;
  align-content: start;
  gap: 2px;
  min-width: 0;
  margin: 2px 0;
  padding: 8px 10px;
  overflow: hidden;
  border: 1px solid var(--of-line-strong);
  border-left: 3px solid var(--of-fg);
  border-radius: 4px;
  background: var(--of-bg);
  transition:
    background-color 0.25s var(--of-ease),
    border-color 0.25s var(--of-ease),
    opacity 0.25s var(--of-ease);
}
.event-template .ev-slot[data-all] {
  border: 1px dashed var(--of-line-strong);
  background: transparent;
  text-align: center;
  justify-items: center;
}
.event-template .ev-slot[data-kind='Workshop'] {
  border-left-style: double;
  border-left-width: 4px;
}
.event-template .ev-slot[data-live] {
  border-color: var(--of-accent);
  background: var(--of-soft);
}
.event-template .ev-slot__time {
  font-family: var(--of-mono);
  font-size: 10px;
  color: var(--of-muted);
}
.event-template .ev-slot__title {
  font-family: var(--of-sans);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0;
}
.event-template .ev-slot__time {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.event-template .ev-slot__who {
  font-family: var(--of-sans);
  font-size: 11.5px;
}
.event-template .ev-slot[data-short] {
  grid-auto-flow: column;
  justify-content: start;
  align-items: baseline;
  gap: 10px;
  padding-top: 5px;
  padding-bottom: 5px;
}
.event-template .ev-slot[data-short][data-all] {
  justify-content: center;
}

/* Tickets */
.event-template .ev-tickets {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(290px, 360px);
  gap: clamp(20px, 2.6cqi, 44px);
  align-items: start;
}
.event-template .ev-tiers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.event-template .ev-tier {
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  gap: 14px;
  padding: 20px;
  border: 1px solid var(--of-line-strong);
  border-radius: 12px;
  transition:
    border-color 0.25s var(--of-ease),
    background-color 0.25s var(--of-ease);
}
.event-template .ev-tier[data-picked] {
  border-color: var(--of-fg);
  background: var(--of-card);
}
.event-template .ev-tier__top {
  display: grid;
  gap: 10px;
}
.event-template .ev-tier h3 {
  font-size: 22px;
  font-stretch: 100%;
}
.event-template .ev-tier__price {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.event-template .ev-tier__price strong {
  font-family: var(--of-display);
  font-size: clamp(36px, 3.2cqi, 50px);
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.event-template .ev-tier__price s {
  font-size: 15px;
  color: var(--of-muted);
}
.event-template .ev-tier__line {
  font-size: 15px;
  color: var(--of-muted);
}
.event-template .ev-tier__list {
  display: grid;
  gap: 6px;
  align-content: start;
  padding-top: 12px;
  border-top: 1px dashed var(--of-line-strong);
  font-size: 14.5px;
}
.event-template .ev-tier__list li {
  display: flex;
  gap: 10px;
}
.event-template .ev-tier__list li::before {
  content: '+';
  flex: none;
  font-family: var(--of-mono);
  color: var(--of-signal);
}
.event-template .ev-stepper {
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  border: 1px solid var(--of-line-strong);
  border-radius: 999px;
}
.event-template .ev-stepper button {
  display: grid;
  place-items: center;
  height: 44px;
  border-radius: 999px;
}
.event-template .ev-stepper button:hover:not(:is(:disabled, [aria-disabled='true'])) {
  background: var(--of-fg);
  color: var(--of-bg);
}
.event-template .ev-stepper button:is(:disabled, [aria-disabled='true']) {
  opacity: 0.35;
  cursor: not-allowed;
}
.event-template .ev-stepper svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
}
.event-template .ev-stepper output {
  font-family: var(--of-mono);
  font-size: 16px;
  text-align: center;
}
.event-template .ev-receipt {
  position: sticky;
  top: 24px;
  display: grid;
  gap: 16px;
  padding: 22px;
  border: 1px solid var(--of-fg);
  border-radius: 12px;
  background: var(--of-card);
}
.event-template .ev-receipt__title {
  font-family: var(--of-display);
  font-size: 26px;
  font-weight: 800;
  line-height: 1;
}
.event-template .ev-receipt__empty {
  color: var(--of-muted);
}
.event-template .ev-receipt__lines {
  display: grid;
  font-family: var(--of-mono);
  font-size: 12.5px;
}
.event-template .ev-receipt__lines div {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  padding: 10px 0;
  border-bottom: 1px dashed var(--of-line-strong);
}
.event-template .ev-receipt__lines dd {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.event-template .ev-receipt__lines [data-k='team'] {
  color: var(--of-signal);
}
.event-template .ev-receipt__lines [data-k='total'] {
  padding-top: 14px;
  border-bottom: 0;
  font-family: var(--of-sans);
  font-size: 17px;
  font-weight: 600;
}
.event-template .ev-receipt__lines [data-k='total'] dd {
  font-family: var(--of-display);
  font-size: 28px;
  font-weight: 800;
  line-height: 1;
}
.event-template .ev-receipt__note:empty {
  display: none;
}
.event-template .ev-receipt__note {
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--of-soft);
  font-size: 14px;
}
.event-template .ev-receipt__fine {
  font-size: 13px;
  color: var(--of-muted);
}

/* Venue */
.event-template .ev-venue {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: clamp(24px, 3.4cqi, 64px);
  align-items: start;
}
.event-template .ev-plan {
  display: grid;
  gap: 10px;
  padding: clamp(14px, 1.6cqi, 24px);
  border: 1px solid var(--of-line-strong);
  border-radius: 12px;
  background: var(--of-card);
}
.event-template .ev-plan svg {
  width: 100%;
  height: auto;
}
.event-template .ev-plan__outline {
  fill: none;
  stroke: var(--of-fg);
  stroke-width: 1.2;
}
.event-template .ev-plan__room {
  cursor: pointer;
}
.event-template .ev-plan__room rect {
  fill: transparent;
  stroke: var(--of-fg);
  stroke-width: 0.6;
  transition: fill 0.25s var(--of-ease);
}
.event-template .ev-plan__room:hover rect {
  fill: var(--of-soft);
}
.event-template .ev-plan__room[data-on] rect {
  fill: var(--of-accent);
  stroke: var(--of-accent);
}
.event-template .ev-plan__room text {
  fill: var(--of-fg);
  font-family: var(--of-mono);
  font-size: 4.2px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.event-template .ev-plan__room[data-on] text {
  fill: var(--of-on-accent);
}
.event-template .ev-plan__door {
  stroke: var(--of-signal);
  stroke-width: 3;
}
.event-template .ev-plan figcaption {
  font-size: 13px;
  color: var(--of-muted);
}
.event-template .ev-venue__side {
  display: grid;
  gap: 22px;
}
.event-template .ev-spaces {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.event-template .ev-spaces button {
  display: grid;
  gap: 2px;
  min-height: 54px;
  padding: 8px 12px;
  border: 1px solid var(--of-line-strong);
  border-radius: 8px;
  text-align: left;
  font-size: 15px;
  font-weight: 500;
  transition:
    background-color 0.25s var(--of-ease),
    color 0.25s var(--of-ease),
    border-color 0.25s var(--of-ease);
}
.event-template .ev-spaces button:hover {
  border-color: var(--of-fg);
}
.event-template .ev-spaces button[aria-pressed='true'] {
  background: var(--of-fg);
  border-color: var(--of-fg);
  color: var(--of-bg);
}
.event-template .ev-spaces__seats {
  font-family: var(--of-mono);
  font-size: 10.5px;
  font-weight: 400;
  opacity: 0.8;
}
.event-template .ev-space {
  display: grid;
  gap: 8px;
  padding-top: 18px;
  border-top: 2px solid var(--of-fg);
  animation: of-fade 0.35s var(--of-ease) both;
}
.event-template .ev-space h3 {
  font-size: 30px;
}
.event-template .ev-space__level {
  font-family: var(--of-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--of-signal);
}
.event-template .ev-space ul {
  display: grid;
  gap: 4px;
  font-size: 15px;
  color: var(--of-muted);
}
.event-template .ev-space li::before {
  content: '— ';
}
.event-template .ev-route div {
  display: grid;
  grid-template-columns: 90px minmax(0, 1fr);
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid var(--of-line);
  font-size: 15px;
}
.event-template .ev-route dt {
  font-family: var(--of-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--of-muted);
  padding-top: 3px;
}

/* Sponsors */
.event-template .ev-wall {
  display: grid;
  border-top: 1px solid var(--of-line-strong);
}
.event-template .ev-wall__tier {
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  gap: 16px;
  align-items: center;
  padding: 22px 0;
  border-bottom: 1px solid var(--of-line);
}
.event-template .ev-wall__tier ul {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px clamp(24px, 3.6cqi, 64px);
}
.event-template .ev-wall__tier:first-child li {
  font-size: clamp(40px, 4.6cqi, 76px) !important;
}
.event-template .ev-wall li {
  font-size: clamp(22px, 2cqi, 32px);
  line-height: 1;
}
.event-template .ev-wall li[data-style='wide'] {
  font-family: var(--of-display);
  font-weight: 800;
  font-stretch: 150%;
  font-variation-settings: 'wdth' 150;
  letter-spacing: -0.03em;
}
.event-template .ev-wall li[data-style='tight'] {
  font-family: var(--of-display);
  font-weight: 700;
  font-stretch: 55%;
  font-variation-settings: 'wdth' 55;
}
.event-template .ev-wall li[data-style='mono'] {
  font-family: var(--of-mono);
  font-size: clamp(18px, 1.6cqi, 26px);
  font-weight: 500;
}
.event-template .ev-wall li[data-style='serif'] {
  font-family: Georgia, 'Times New Roman', serif;
  font-style: italic;
}
.event-template .ev-wall li[data-style='caps'] {
  font-family: var(--of-sans);
  font-weight: 600;
  letter-spacing: 0.24em;
  font-size: clamp(16px, 1.4cqi, 22px);
}
.event-template .ev-packs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 28px;
}
.event-template .ev-pack {
  display: grid;
  gap: 8px;
  align-content: start;
  padding: 18px;
  border: 1px solid var(--of-line-strong);
  border-radius: 12px;
}
.event-template .ev-pack__name {
  font-family: var(--of-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--of-muted);
}
.event-template .ev-pack__price {
  font-family: var(--of-display);
  font-size: 32px;
  font-weight: 800;
  line-height: 1;
}
.event-template .ev-pack ul {
  display: grid;
  gap: 4px;
  font-size: 14.5px;
  color: var(--of-muted);
}
.event-template .ev-pack--ask {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  border-color: var(--of-fg);
  background: var(--of-fg);
  color: var(--of-bg);
  font-size: 18px;
  font-weight: 600;
  transition:
    background-color 0.25s var(--of-ease),
    color 0.25s var(--of-ease),
    border-color 0.25s var(--of-ease);
}
.event-template .ev-pack--ask:hover {
  background: var(--of-accent);
  border-color: var(--of-accent);
  color: var(--of-on-accent);
}

/* Questions */
.event-template .ev-index {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(20px, 3.4cqi, 64px);
  align-items: start;
}
.event-template .ev-index__list {
  display: grid;
  border-top: 1px solid var(--of-line-strong);
}
.event-template .ev-index__list button {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  align-items: baseline;
  min-height: 56px;
  padding: 14px 12px 14px 0;
  border-bottom: 1px solid var(--of-line);
  text-align: left;
  font-size: 17px;
  font-weight: 500;
  color: var(--of-muted);
  transition: color 0.25s var(--of-ease);
}
.event-template .ev-index__list button:hover,
.event-template .ev-index__list button[aria-selected='true'] {
  color: var(--of-fg);
}
.event-template .ev-index__list button[aria-selected='true'] .ev-index__n {
  color: var(--of-signal);
}
.event-template .ev-index__n {
  font-family: var(--of-mono);
  font-size: 11px;
}
.event-template .ev-index__answer {
  position: sticky;
  top: 24px;
  display: grid;
  gap: 16px;
  padding: clamp(20px, 2.4cqi, 36px);
  border-radius: 12px;
  background: var(--of-fg);
  color: var(--of-bg);
  font-size: clamp(17px, 1.3cqi, 20px);
  line-height: 1.5;
}
.event-template .ev-index__answer:focus-visible {
  outline-color: var(--of-fg);
  outline-offset: 4px;
}
.event-template .ev-index__answer > p:last-child {
  animation: of-fade 0.35s var(--of-ease) both;
}
.event-template .ev-index__q {
  font-family: var(--of-display);
  font-size: clamp(26px, 2.4cqi, 38px);
  font-weight: 800;
  line-height: 1.05;
}

/* ── Footer: save-the-date stub ──────────────────────── */
.event-template .ev-foot {
  display: grid;
  gap: clamp(36px, 4cqi, 64px);
  padding: var(--of-space) var(--of-pad-r) 28px var(--of-pad);
}
.event-template .ev-stub {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 0 minmax(200px, 260px);
  border: 2px solid var(--of-fg);
  border-radius: 16px;
  background: var(--of-card);
}
.event-template .ev-stub__main {
  display: grid;
  gap: 14px;
  padding: clamp(24px, 3cqi, 48px);
}
.event-template .ev-stub__main h2 {
  font-size: clamp(48px, 7.4cqi, 132px);
  font-weight: 800;
  font-stretch: 120%;
  font-variation-settings: 'wdth' 120;
  letter-spacing: -0.03em;
  line-height: 0.92;
}
.event-template .ev-stub__where {
  max-width: 52ch;
  color: var(--of-muted);
}
.event-template .ev-stub__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 22px;
  padding-top: 6px;
}
.event-template .ev-stub__tear {
  position: relative;
  border-left: 2px dashed var(--of-line-strong);
}
.event-template .ev-stub__tear::before,
.event-template .ev-stub__tear::after {
  content: '';
  position: absolute;
  left: -14px;
  width: 26px;
  height: 26px;
  border: 2px solid var(--of-fg);
  border-radius: 50%;
  background: var(--of-bg);
}
.event-template .ev-stub__tear::before {
  top: -14px;
  clip-path: inset(50% 0 0 0);
}
.event-template .ev-stub__tear::after {
  bottom: -14px;
  clip-path: inset(0 0 50% 0);
}
.event-template .ev-stub__end {
  display: grid;
  align-content: space-between;
  gap: 14px;
  padding: clamp(20px, 2.4cqi, 36px);
}
.event-template .ev-stub__admit {
  font-family: var(--of-display);
  font-size: 30px;
  font-weight: 800;
  font-stretch: 60%;
  font-variation-settings: 'wdth' 60;
  text-transform: uppercase;
  line-height: 1;
}
.event-template .ev-stub__code {
  font-family: var(--of-mono);
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--of-muted);
}
.event-template .ev-stub__bars {
  width: 100%;
  height: 64px;
  fill: var(--of-fg);
}
.event-template .ev-past {
  display: grid;
  gap: 14px;
}
.event-template .ev-past ol {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  border-top: 1px solid var(--of-line-strong);
}
.event-template .ev-past li {
  display: grid;
  gap: 2px;
  padding: 14px 12px 0 0;
  font-size: 14px;
  color: var(--of-muted);
}
.event-template .ev-past li b {
  font-family: var(--of-display);
  font-size: 28px;
  font-weight: 800;
  color: var(--of-fg);
  line-height: 1;
}
.event-template .ev-past li:last-child b {
  color: var(--of-signal);
}
.event-template .ev-legal {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  padding-top: 18px;
  border-top: 1px solid var(--of-line);
  font-size: 13px;
  color: var(--of-muted);
}
.event-template .ev-legal span {
  margin-right: auto;
}
.event-template .ev-legal a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.event-template .ev-legal a:hover {
  color: var(--of-fg);
}

/* ── Narrower containers ─────────────────────────────── */
@container (max-width: 1100px) {
  .event-template .ev-head {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-tickets {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-receipt {
    position: static;
  }
  .event-template .ev-packs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@container (max-width: 860px) {
  .event-template .ev-hero__grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-badge {
    justify-self: center;
    width: min(100%, 340px);
  }
  .event-template .ev-hero__foot {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .event-template .ev-hero__foot .ev-button {
    grid-column: 1 / -1;
  }
  .event-template .ev-tiers,
  .event-template .ev-venue,
  .event-template .ev-index {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-index__answer {
    position: static;
  }
  .event-template .ev-past ol {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    row-gap: 12px;
  }
}

/* Phones: the tabs become one row along the top edge. */
@container (max-width: 760px) {
  .event-template .ev-hero,
  .event-template .ev-section,
  .event-template .ev-foot {
    --of-pad-r: var(--of-pad);
  }
  .event-template .ev-hero__meta span + span::before {
    display: none;
  }
  .event-template .ev-tabs {
    height: auto;
    background: var(--of-bg);
    border-bottom: 1px solid var(--of-line-strong);
  }
  .event-template .ev-tabs__row {
    position: static;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .event-template .ev-tabs__row::-webkit-scrollbar {
    display: none;
  }
  .event-template .ev-tabs__row ol {
    flex-direction: row;
    align-items: flex-start;
    gap: 3px;
    width: max-content;
    padding: 0 var(--of-pad);
  }
  .event-template .ev-tab {
    width: auto;
    height: 40px;
    padding: 0 12px;
    border: 1px solid var(--of-line-strong);
    border-top: 0;
    border-radius: 0 0 8px 8px;
    writing-mode: horizontal-tb;
    transform: none;
    gap: 8px;
    transition:
      height 0.35s var(--of-ease),
      background-color 0.3s var(--of-ease),
      color 0.3s var(--of-ease);
  }
  .event-template .ev-tab__n {
    transform: none;
  }
  .event-template .ev-tab[aria-current='true'] {
    width: auto;
    height: 48px;
  }
  .event-template .ev-tab[data-kind='tickets'][aria-current='true'] {
    box-shadow: inset 0 -4px 0 var(--of-fg);
  }
  .event-template .ev-section,
  .event-template .ev-hero,
  .event-template .ev-foot {
    scroll-margin-top: 56px;
  }
  .event-template .ev-now {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-now__room + .ev-now__room {
    border-left: 0;
    border-top: 1px solid var(--of-line-strong);
  }
  .event-template .ev-board-tools {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-stub {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-stub__tear {
    height: 0;
    border-left: 0;
    border-top: 2px dashed var(--of-line-strong);
  }
  .event-template .ev-stub__tear::before,
  .event-template .ev-stub__tear::after {
    display: none;
  }
  .event-template .ev-wall__tier {
    grid-template-columns: minmax(0, 1fr);
  }
}
@container (max-width: 520px) {
  .event-template .ev-hero__foot {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-person {
    grid-template-columns: 80px minmax(0, 1fr);
    padding: 16px 12px;
  }
  .event-template .ev-person img {
    width: 80px;
    height: 100px;
  }
  .event-template .ev-packs,
  .event-template .ev-spaces {
    grid-template-columns: minmax(0, 1fr);
  }
  .event-template .ev-past ol {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .event-template *,
  .event-template *::before,
  .event-template *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
@media (forced-colors: active) {
  .event-template .ev-tab[aria-current='true'],
  .event-template .ev-bill__name[aria-pressed='true'] {
    outline: 2px solid CanvasText;
  }
  .event-template .ev-board__line {
    border-top-color: Highlight;
  }
}
`;export{e as default};