var e=`/*
 * HotelTemplate: a whole site for a small boutique hotel.
 * Linen paper and deep green-black ink (night slate in the dark theme), one
 * bottle-green accent, Marcellus for the headings and Figtree for the rest.
 * Hairlines, square corners and slow fades: no glows and no gradients.
 * Every rule is scoped to .hotel-template so nothing leaks into the rest of
 * your page. The page measures itself (container query units), so it fills
 * any width.
 */
.hotel-template {
  --mr-bg: var(--cg-bg, #f3eee5);
  --mr-card: var(--cg-card, #fbf8f2);
  --mr-panel: #e9e2d5;
  --mr-fg: var(--cg-fg, #1b211e);
  --mr-ink: #141a17;
  --mr-paper: #f3eee5;
  --mr-signal: color-mix(in srgb, var(--mr-accent) 88%, #000000);
  --mr-display: var(--cg-font-display, Marcellus, 'Trajan Pro', Optima, Georgia, serif);
  --mr-sans: var(--cg-font-body, Figtree, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif);
  --mr-gutter: clamp(18px, 3.6cqi, 64px);
  --mr-pad: max(var(--mr-gutter), calc((100cqi - 1680px) / 2));
  --mr-space: clamp(84px, 9cqi, 168px);
  --mr-ease: cubic-bezier(0.25, 0.7, 0.2, 1);
  container-type: inline-size;
  position: relative;
  overflow-x: clip;
  background: var(--mr-bg);
  color: var(--mr-fg);
  font-family: var(--mr-sans);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.hotel-template[data-theme='dark'] {
  --mr-bg: var(--cg-bg, #101512);
  --mr-card: var(--cg-card, #171e1a);
  --mr-panel: #1c2520;
  --mr-fg: var(--cg-fg, #ebe6db);
  --mr-signal: color-mix(in srgb, var(--mr-accent) 45%, #ffffff);
}
.hotel-template {
  --mr-muted: var(--cg-muted, color-mix(in srgb, var(--mr-fg) 70%, transparent));
  --mr-faint: color-mix(in srgb, var(--mr-fg) 66%, transparent);
  --mr-line: var(--cg-border, color-mix(in srgb, var(--mr-fg) 14%, transparent));
  --mr-line-strong: color-mix(in srgb, var(--mr-fg) 32%, transparent);
  --mr-soft: color-mix(in srgb, var(--mr-accent) 14%, var(--mr-bg));
}
.hotel-template *,
.hotel-template *::before,
.hotel-template *::after {
  box-sizing: border-box;
}
:where(.hotel-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend, address, table) {
  margin: 0;
  padding: 0;
}
:where(.hotel-template) :where(ul, ol) {
  list-style: none;
}
:where(.hotel-template) :where(img, svg) {
  display: block;
  max-width: 100%;
}
:where(.hotel-template) :where(a) {
  color: inherit;
  text-decoration: none;
}
:where(.hotel-template) :where(button, input, select, textarea) {
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
}
:where(.hotel-template) :where(button) {
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
}
:where(.hotel-template) :where(fieldset) {
  border: 0;
  min-width: 0;
}
:where(.hotel-template) :where(address) {
  font-style: normal;
}
:where(.hotel-template) :where(table) {
  border-collapse: collapse;
}
:where(.hotel-template) :where(h1, h2, h3) {
  font-family: var(--mr-display);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: -0.005em;
  text-wrap: balance;
}
.hotel-template :focus-visible {
  outline: 2px solid var(--mr-signal);
  outline-offset: 3px;
}
.hotel-template [tabindex='-1']:focus {
  outline: none;
}
.hotel-template .ht-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.hotel-template [data-reveal] {
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity 0.9s var(--mr-ease),
    transform 1s var(--mr-ease);
  transition-delay: calc(var(--mr-i, 0) * 0.09s);
}
.hotel-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}
.hotel-template .ht-mark {
  width: 1em;
  height: 1em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
}
.hotel-template .ht-kicker {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--mr-signal);
}
.hotel-template .ht-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 50px;
  padding: 0 24px;
  border-radius: 2px;
  background: var(--mr-accent);
  color: var(--mr-on-accent);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
  white-space: nowrap;
  transition:
    background-color 0.3s var(--mr-ease),
    color 0.3s var(--mr-ease);
}
.hotel-template .ht-button:hover {
  background: var(--mr-fg);
  color: var(--mr-bg);
}
.hotel-template .ht-button[data-wide] {
  width: 100%;
}
.hotel-template .ht-button svg,
.hotel-template .ht-folio__dates svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.3s var(--mr-ease);
}
.hotel-template .ht-button:hover svg {
  transform: translateX(3px);
}

/* ── Concierge card ─────────────────────────────────── */
.hotel-template .ht-concierge {
  position: sticky;
  top: 0;
  z-index: 40;
  height: 0;
}
.hotel-template .ht-bar {
  display: none;
}
.hotel-template .ht-card {
  position: absolute;
  top: 18px;
  right: var(--mr-pad);
  width: 340px;
  color: var(--mr-fg);
}
.hotel-template .ht-card__tag {
  display: none;
}
.hotel-template .ht-card__body {
  display: grid;
  gap: 12px;
  padding: 14px 16px 16px;
  background: var(--mr-card);
  border: 1px solid var(--mr-line-strong);
  border-radius: 3px;
  box-shadow: 0 18px 40px -24px rgb(20 26 23 / 0.45);
}
.hotel-template .ht-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.hotel-template .ht-card__brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-family: var(--mr-display);
  font-size: 22px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  line-height: 1;
}
.hotel-template .ht-card__brand .ht-mark {
  font-size: 20px;
  color: var(--mr-signal);
}
.hotel-template .ht-card__floors {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 36px;
  padding: 0 10px 0 6px;
  border: 1px solid var(--mr-line-strong);
  border-radius: 2px;
  font-size: 13px;
  font-weight: 500;
  transition: border-color 0.3s var(--mr-ease);
}
.hotel-template .ht-card__floors:hover,
.hotel-template .ht-card__floors[aria-expanded='true'] {
  border-color: var(--mr-fg);
}
.hotel-template .ht-card__lamp {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--mr-ink);
  color: #f3eee5;
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.hotel-template[data-theme='dark'] .ht-card__lamp {
  background: var(--mr-paper);
  color: var(--mr-ink);
}
.hotel-template .ht-card__stay {
  display: grid;
  gap: 2px;
  padding: 10px 0;
  border-top: 1px solid var(--mr-line);
  border-bottom: 1px solid var(--mr-line);
  font-size: 14px;
  line-height: 1.4;
}
.hotel-template .ht-card__stay span {
  color: var(--mr-muted);
}
.hotel-template .ht-card__stay strong {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.hotel-template .ht-card__reserve {
  min-height: 44px;
}
.hotel-template .ht-directory {
  padding-top: 4px;
}
/* Once you scroll past the lobby, the card folds into one slim row. */
.hotel-template .ht-card[data-compact] {
  width: auto;
}
.hotel-template .ht-card[data-compact] .ht-card__body {
  grid-template-columns: auto auto auto;
  align-items: center;
  gap: 10px;
  padding: 8px 8px 8px 14px;
}
.hotel-template .ht-card[data-compact] .ht-card__head {
  display: contents;
}
.hotel-template .ht-card[data-compact] .ht-card__stay {
  display: none;
}
.hotel-template .ht-card[data-compact] .ht-card__brand {
  margin-right: 6px;
  font-size: 18px;
}
.hotel-template .ht-card[data-compact] .ht-card__reserve {
  min-height: 36px;
  padding: 0 16px;
}
.hotel-template .ht-directory[hidden] {
  display: none;
}
.hotel-template .ht-directory__title {
  margin-bottom: 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--mr-muted);
}
.hotel-template .ht-directory li {
  animation: mr-rise 0.45s var(--mr-ease) both;
  animation-delay: calc(var(--mr-i) * 30ms);
}
.hotel-template .ht-directory a {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 38px;
  border-bottom: 1px dotted var(--mr-line-strong);
  font-size: 15px;
}
.hotel-template .ht-directory b {
  display: grid;
  place-items: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 1px solid var(--mr-line-strong);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition:
    background-color 0.3s var(--mr-ease),
    color 0.3s var(--mr-ease);
}
.hotel-template .ht-directory a:hover b {
  border-color: var(--mr-fg);
}
.hotel-template .ht-directory a[aria-current] b {
  background: var(--mr-accent);
  border-color: var(--mr-accent);
  color: var(--mr-on-accent);
}
.hotel-template .ht-directory a[aria-current] span {
  font-weight: 600;
}
.hotel-template .ht-directory__desk {
  display: block;
  margin-top: 12px;
  font-size: 13px;
  color: var(--mr-muted);
  text-decoration: underline;
  text-underline-offset: 3px;
}
@keyframes mr-rise {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
}

/* ── Hero: the booking sentence ─────────────────────── */
.hotel-template .ht-hero {
  display: grid;
  gap: clamp(28px, 3.4cqi, 56px);
  padding-top: 22px;
}
.hotel-template .ht-hero__letterhead {
  display: grid;
  gap: 6px;
  min-height: 64px;
  padding: 0 var(--mr-pad);
  padding-right: calc(var(--mr-pad) + 360px);
}
.hotel-template .ht-hero__name {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-family: var(--mr-display);
  font-size: clamp(22px, 1.9cqi, 30px);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  line-height: 1;
}
.hotel-template .ht-hero__name .ht-mark {
  color: var(--mr-signal);
}
.hotel-template .ht-hero__address {
  font-size: 14px;
  color: var(--mr-muted);
}
.hotel-template .ht-ask {
  display: grid;
  gap: clamp(22px, 2.6cqi, 40px);
  padding: max(clamp(28px, 6cqi, 110px), 104px) var(--mr-pad) 0;
}
.hotel-template .ht-ask__line {
  font-family: var(--mr-display);
  font-weight: 400;
  max-width: 25ch;
  font-size: clamp(40px, 6.2cqi, 116px);
  line-height: 1.14;
  letter-spacing: -0.01em;
}
.hotel-template .ht-ask__lead {
  color: var(--mr-faint);
}
.hotel-template .ht-word {
  position: relative;
  display: inline-block;
  white-space: nowrap;
}
.hotel-template .ht-word__shown {
  display: inline-block;
  padding-right: 0.06em;
  border-bottom: 2px solid var(--mr-line-strong);
  color: var(--mr-signal);
  line-height: 1.05;
  transition: border-color 0.3s var(--mr-ease);
}
.hotel-template .ht-word__shown::after {
  content: '';
  display: inline-block;
  width: 0.22em;
  height: 0.22em;
  margin-left: 0.16em;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(-0.22em) rotate(45deg);
  opacity: 0.7;
}
.hotel-template .ht-word:hover .ht-word__shown {
  border-bottom-color: var(--mr-signal);
}
.hotel-template .ht-word select {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  font-size: 16px;
  appearance: none;
  -webkit-appearance: none;
}
.hotel-template .ht-word select:disabled {
  cursor: progress;
}
.hotel-template .ht-word select option {
  background: var(--mr-card);
  color: var(--mr-fg);
}
.hotel-template .ht-word:has(select:focus-visible) .ht-word__shown {
  outline: 2px solid var(--mr-signal);
  outline-offset: 6px;
  border-bottom-color: var(--mr-signal);
}
.hotel-template .ht-ask__stop {
  color: var(--mr-faint);
}
.hotel-template .ht-ask__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px 32px;
  padding-top: 22px;
  border-top: 1px solid var(--mr-line);
}
.hotel-template .ht-ask__price {
  max-width: 60ch;
  font-size: clamp(16px, 1.3cqi, 19px);
  color: var(--mr-muted);
}
.hotel-template .ht-ask__price strong {
  color: var(--mr-fg);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.hotel-template .ht-ask__note {
  font-size: 15px;
  color: var(--mr-signal);
}
.hotel-template .ht-strip {
  position: relative;
  height: clamp(300px, 40cqi, 720px);
  overflow: hidden;
  background: var(--mr-panel);
}
.hotel-template .ht-strip img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 64%;
  opacity: 0;
  transform: scale(1.03);
  transition:
    opacity 1s var(--mr-ease),
    transform 1.6s var(--mr-ease);
}
.hotel-template .ht-strip img[data-on] {
  opacity: 1;
  transform: none;
}
.hotel-template .ht-strip figcaption {
  position: absolute;
  left: var(--mr-pad);
  bottom: 22px;
  display: grid;
  gap: 2px;
  max-width: calc(100% - 2 * var(--mr-pad));
  padding: 12px 16px;
  background: rgb(20 26 23 / 0.82);
  color: #f3eee5;
  font-size: 14px;
}
.hotel-template .ht-strip figcaption span:first-child {
  font-family: var(--mr-display);
  font-size: 20px;
}
.hotel-template .ht-facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: -18px var(--mr-pad) 0;
  border-bottom: 1px solid var(--mr-line);
}
.hotel-template .ht-facts li {
  padding: 18px 0 18px 18px;
  font-size: 15px;
  color: var(--mr-muted);
}
.hotel-template .ht-facts li:first-child {
  padding-left: 0;
}
.hotel-template .ht-facts li + li {
  border-left: 1px solid var(--mr-line);
}
.hotel-template .ht-facts b {
  display: block;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--mr-fg);
}

/* ── Shared section head ────────────────────────────── */
.hotel-template .ht-section {
  padding: var(--mr-space) var(--mr-pad) 0;
}
.hotel-template .ht-head {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
  align-items: end;
  gap: 16px clamp(24px, 5cqi, 96px);
  margin-bottom: clamp(36px, 4.6cqi, 72px);
}
.hotel-template .ht-head .ht-kicker {
  grid-column: 1 / -1;
}
.hotel-template .ht-head h2 {
  font-size: clamp(38px, 4.8cqi, 84px);
}
.hotel-template .ht-head > p:last-child {
  max-width: 46ch;
  justify-self: end;
  color: var(--mr-muted);
  font-size: clamp(16px, 1.2cqi, 18px);
}
.hotel-template .ht-head > p:last-child a {
  color: var(--mr-fg);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.hotel-template .ht-head--stack {
  grid-template-columns: 1fr;
}
.hotel-template .ht-head--stack > p:last-child {
  justify-self: start;
}

/* ── Rooms ──────────────────────────────────────────── */
.hotel-template .ht-rooms__grid {
  display: grid;
  grid-template-columns: minmax(240px, 0.36fr) minmax(0, 1fr);
  gap: clamp(28px, 4cqi, 72px);
  align-items: start;
}
.hotel-template .ht-rooms__list {
  position: sticky;
  top: 24px;
  display: grid;
  border-top: 1px solid var(--mr-line-strong);
}
.hotel-template .ht-rooms__pick {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 14px;
  padding: 20px 0 20px 18px;
  border-bottom: 1px solid var(--mr-line);
  text-align: left;
}
.hotel-template .ht-rooms__pick::before {
  content: '';
  position: absolute;
  left: 0;
  top: 18px;
  bottom: 18px;
  width: 3px;
  background: var(--mr-accent);
  transform: scaleY(0);
  transition: transform 0.4s var(--mr-ease);
}
.hotel-template .ht-rooms__pick[aria-checked='true']::before {
  transform: none;
}
.hotel-template .ht-rooms__pick-name {
  font-family: var(--mr-display);
  font-size: clamp(22px, 1.9cqi, 30px);
  line-height: 1.15;
  color: var(--mr-muted);
  transition: color 0.3s var(--mr-ease);
}
.hotel-template .ht-rooms__pick:hover .ht-rooms__pick-name,
.hotel-template .ht-rooms__pick[aria-checked='true'] .ht-rooms__pick-name {
  color: var(--mr-fg);
}
.hotel-template .ht-rooms__pick-meta {
  grid-column: 1;
  font-size: 14px;
  color: var(--mr-muted);
}
.hotel-template .ht-rooms__pick-rate {
  grid-row: 1 / 3;
  grid-column: 2;
  align-self: center;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--mr-muted);
}
.hotel-template .ht-room {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: clamp(24px, 3.4cqi, 56px);
  animation: mr-fade 0.6s var(--mr-ease) both;
}
@keyframes mr-fade {
  from {
    opacity: 0;
  }
}
.hotel-template .ht-room__photos {
  display: grid;
  gap: 10px;
  align-content: start;
}
.hotel-template .ht-room__main {
  width: 100%;
  aspect-ratio: 7 / 5;
  object-fit: cover;
  background: var(--mr-panel);
}
.hotel-template .ht-room__thumbs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.hotel-template .ht-room__thumbs button {
  position: relative;
  overflow: hidden;
  aspect-ratio: 7 / 5;
  background: var(--mr-panel);
}
.hotel-template .ht-room__thumbs img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.62;
  transition: opacity 0.3s var(--mr-ease);
}
.hotel-template .ht-room__thumbs button:hover img,
.hotel-template .ht-room__thumbs button[aria-pressed='true'] img {
  opacity: 1;
}
.hotel-template .ht-room__thumbs button[aria-pressed='true']::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: var(--mr-accent);
}
.hotel-template .ht-room__text {
  display: grid;
  gap: 18px;
  align-content: start;
}
.hotel-template .ht-room__text h3 {
  font-size: clamp(34px, 3.4cqi, 56px);
}
.hotel-template .ht-room__line {
  font-family: var(--mr-display);
  font-size: 21px;
  line-height: 1.35;
  color: var(--mr-signal);
}
.hotel-template .ht-room__text > p:not([class]) {
  color: var(--mr-muted);
}
.hotel-template .ht-room__specs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--mr-line);
}
.hotel-template .ht-room__specs div {
  padding: 12px 0;
  border-bottom: 1px solid var(--mr-line);
}
.hotel-template .ht-room__specs div:nth-child(odd) {
  padding-right: 14px;
}
.hotel-template .ht-room__specs dt {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--mr-muted);
}
.hotel-template .ht-room__specs dd {
  font-size: 15px;
}
.hotel-template .ht-room__keeps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 14px;
  font-size: 15px;
}
.hotel-template .ht-room__keeps li {
  display: flex;
  gap: 10px;
}
.hotel-template .ht-room__keeps li::before {
  content: '';
  flex: none;
  width: 10px;
  height: 1px;
  margin-top: 0.8em;
  background: var(--mr-signal);
}
.hotel-template .ht-room__plan {
  display: grid;
  gap: 8px;
  padding: 16px;
  border: 1px solid var(--mr-line);
  background: var(--mr-card);
}
.hotel-template .ht-room__plan figcaption {
  font-size: 12px;
  color: var(--mr-muted);
}
.hotel-template .ht-plan {
  width: 100%;
  height: auto;
}
.hotel-template .ht-plan__wall {
  fill: none;
  stroke: var(--mr-fg);
  stroke-width: 1.4;
}
.hotel-template .ht-plan__part {
  fill: none;
  stroke: var(--mr-line-strong);
  stroke-width: 0.5;
}
.hotel-template .ht-plan text {
  fill: var(--mr-muted);
  font-family: var(--mr-sans);
  font-size: 3.6px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.hotel-template .ht-plan__window {
  stroke: var(--mr-signal);
  stroke-width: 2.4;
}
.hotel-template .ht-room__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-top: 6px;
}
.hotel-template .ht-room__foot strong {
  font-family: var(--mr-display);
  font-size: 30px;
  font-weight: 400;
}
.hotel-template .ht-room__foot p {
  color: var(--mr-muted);
}

/* ── Stay calendar and folio ────────────────────────── */
.hotel-template .ht-stay__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(300px, 380px);
  gap: clamp(24px, 3cqi, 56px);
  align-items: start;
}
.hotel-template .ht-cal {
  padding: clamp(16px, 2cqi, 28px);
  border: 1px solid var(--mr-line);
  background: var(--mr-card);
}
.hotel-template .ht-cal__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}
.hotel-template .ht-cal__bar p {
  font-size: 15px;
  font-weight: 500;
}
.hotel-template .ht-cal__bar button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--mr-line-strong);
  border-radius: 50%;
}
.hotel-template .ht-cal__bar button:first-child svg {
  transform: rotate(180deg);
}
.hotel-template .ht-cal__bar button:is(:disabled, [aria-disabled='true']) {
  opacity: 0.35;
  cursor: default;
}
.hotel-template .ht-cal__bar svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.hotel-template .ht-cal__months {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(20px, 2.6cqi, 40px);
}
.hotel-template .ht-cal__wait {
  grid-column: 1 / -1;
  height: 360px;
}
.hotel-template .ht-cal__name {
  margin-bottom: 12px;
  font-family: var(--mr-display);
  font-size: 26px;
}
.hotel-template .ht-cal__name span {
  color: var(--mr-muted);
}
.hotel-template .ht-cal__week,
.hotel-template .ht-cal__days {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
}
.hotel-template .ht-cal__week span {
  padding-bottom: 8px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--mr-muted);
  text-align: center;
}
.hotel-template .ht-cal__days {
  gap: 2px;
}
.hotel-template .ht-day {
  position: relative;
  display: grid;
  align-content: space-between;
  justify-items: start;
  min-height: 56px;
  padding: 6px 7px;
  border: 1px solid transparent;
  text-align: left;
  font-variant-numeric: tabular-nums;
  transition:
    background-color 0.25s var(--mr-ease),
    border-color 0.25s var(--mr-ease),
    color 0.25s var(--mr-ease);
}
.hotel-template .ht-day:hover {
  border-color: var(--mr-line-strong);
}
.hotel-template .ht-day__n {
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
}
.hotel-template .ht-day__rate {
  font-size: 11.5px;
  line-height: 1;
  color: var(--mr-muted);
}
.hotel-template .ht-day[data-state='past'] {
  color: var(--mr-faint);
  cursor: default;
}
.hotel-template .ht-day[data-state='past']:hover {
  border-color: transparent;
}
.hotel-template .ht-day[data-state='full'] {
  border: 1px dashed var(--mr-line);
}
.hotel-template .ht-day[data-state='full'] .ht-day__n {
  color: var(--mr-muted);
  text-decoration: line-through;
}
.hotel-template .ht-day[data-state='in'] {
  background: var(--mr-soft);
}
.hotel-template .ht-day[data-state='start'],
.hotel-template .ht-day[data-state='end'] {
  background: var(--mr-accent);
  color: var(--mr-on-accent);
}
.hotel-template .ht-day[data-state='start'] .ht-day__rate,
.hotel-template .ht-day[data-state='end'] .ht-day__rate {
  color: inherit;
  opacity: 0.85;
}
.hotel-template .ht-day[data-state='end'] .ht-day__rate {
  visibility: hidden;
}
.hotel-template .ht-day[data-state='end-ok'] {
  border-color: var(--mr-line-strong);
}
.hotel-template .ht-day[data-state='short'] .ht-day__n {
  color: var(--mr-faint);
}
.hotel-template .ht-cal__legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-top: 18px;
  font-size: 13px;
  color: var(--mr-muted);
}
.hotel-template .ht-cal__legend span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.hotel-template .ht-cal__legend i {
  width: 14px;
  height: 14px;
}
.hotel-template .ht-cal__legend i[data-k='in'] {
  background: var(--mr-accent);
}
.hotel-template .ht-cal__legend i[data-k='full'] {
  border: 1px dashed var(--mr-line-strong);
}
.hotel-template .ht-cal__note {
  min-height: 1.6em;
  margin-top: 10px;
  font-size: 15px;
  color: var(--mr-signal);
}
.hotel-template .ht-folio {
  position: sticky;
  top: 24px;
  display: grid;
  gap: 14px;
  padding: clamp(20px, 2cqi, 28px);
  background: var(--mr-ink);
  color: #f3eee5;
}
.hotel-template .ht-folio .ht-kicker {
  color: color-mix(in srgb, var(--mr-accent) 40%, #ffffff);
}
.hotel-template .ht-folio__room {
  font-family: var(--mr-display);
  font-size: 32px;
  line-height: 1.1;
}
.hotel-template .ht-folio__dates {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  font-size: 15px;
  color: rgb(243 238 229 / 0.78);
}
.hotel-template .ht-folio__lines {
  width: 100%;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
}
.hotel-template .ht-folio__lines th {
  padding: 9px 12px 9px 0;
  font-weight: 400;
  text-align: left;
  color: rgb(243 238 229 / 0.78);
}
.hotel-template .ht-folio__lines td {
  padding: 9px 0;
  text-align: right;
  white-space: nowrap;
}
.hotel-template .ht-folio__lines tbody tr {
  border-bottom: 1px dotted rgb(243 238 229 / 0.26);
}
.hotel-template .ht-folio__lines tfoot th,
.hotel-template .ht-folio__lines tfoot td {
  padding-top: 14px;
  color: #f3eee5;
  font-family: var(--mr-display);
  font-size: 26px;
}
.hotel-template .ht-folio__extras {
  justify-self: start;
  font-size: 14px;
  text-decoration: underline;
  text-underline-offset: 3px;
  color: rgb(243 238 229 / 0.86);
}
.hotel-template .ht-folio :focus-visible {
  outline-color: #f3eee5;
}
.hotel-template .ht-field {
  display: grid;
  gap: 6px;
  font-size: 13px;
  color: rgb(243 238 229 / 0.78);
}
.hotel-template .ht-field input {
  min-height: 48px;
  padding: 0 14px;
  border: 1px solid rgb(243 238 229 / 0.3);
  border-radius: 2px;
  background: transparent;
  color: #f3eee5;
  font-size: 16px;
}
.hotel-template .ht-field input:focus-visible {
  outline: 2px solid #f3eee5;
  outline-offset: 1px;
}
.hotel-template .ht-folio .ht-button {
  background: #f3eee5;
  color: var(--mr-ink);
}
.hotel-template .ht-folio .ht-button:hover {
  background: var(--mr-accent);
  color: var(--mr-on-accent);
}
.hotel-template .ht-folio__fine {
  font-size: 13px;
  color: rgb(243 238 229 / 0.72);
}
.hotel-template .ht-folio__sent:empty {
  display: none;
}
.hotel-template .ht-folio__sent {
  padding: 12px 14px;
  border: 1px solid rgb(243 238 229 / 0.3);
  font-size: 15px;
}

/* ── In the house ───────────────────────────────────── */
.hotel-template .ht-house__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(28px, 3cqi, 48px) clamp(16px, 2cqi, 32px);
}
.hotel-template .ht-place {
  display: grid;
  gap: 16px;
  align-content: start;
}
.hotel-template .ht-place img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: var(--mr-panel);
}
.hotel-template .ht-place div {
  display: grid;
  gap: 6px;
}
.hotel-template .ht-place h3 {
  font-size: clamp(24px, 2cqi, 32px);
}
.hotel-template .ht-place p {
  color: var(--mr-muted);
}
.hotel-template .ht-place__state {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.hotel-template .ht-place p.ht-place__state[data-open] {
  color: var(--mr-signal);
}
.hotel-template .ht-place__state i {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid currentColor;
}
.hotel-template .ht-place__state[data-open] i {
  background: currentColor;
}
.hotel-template .ht-place__hours {
  font-size: 14px;
  padding-top: 8px;
  border-top: 1px solid var(--mr-line);
}

/* ── Extras ─────────────────────────────────────────── */
.hotel-template .ht-extras {
  padding-left: 0;
  padding-right: 0;
}
.hotel-template .ht-extras__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(28px, 5cqi, 96px);
  padding: clamp(56px, 6cqi, 104px) var(--mr-pad);
  background: var(--mr-panel);
}
.hotel-template .ht-extras__inner .ht-head {
  margin-bottom: 0;
  align-content: start;
}
.hotel-template .ht-extras__list {
  display: grid;
  border-top: 1px solid var(--mr-line-strong);
}
.hotel-template .ht-extra {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 18px 4px;
  border-bottom: 1px solid var(--mr-line);
  cursor: pointer;
}
.hotel-template .ht-extra input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.hotel-template .ht-extra__box {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border: 1.5px solid var(--mr-line-strong);
  border-radius: 2px;
  transition:
    background-color 0.25s var(--mr-ease),
    border-color 0.25s var(--mr-ease);
}
.hotel-template .ht-extra__box svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--mr-on-accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
}
.hotel-template .ht-extra input:checked ~ .ht-extra__box {
  background: var(--mr-accent);
  border-color: var(--mr-accent);
}
.hotel-template .ht-extra input:checked ~ .ht-extra__box svg {
  opacity: 1;
}
.hotel-template .ht-extra input:focus-visible ~ .ht-extra__box {
  outline: 2px solid var(--mr-signal);
  outline-offset: 3px;
}
.hotel-template .ht-extra:hover .ht-extra__box {
  border-color: var(--mr-fg);
}
.hotel-template .ht-extra__text {
  display: grid;
}
.hotel-template .ht-extra__text b {
  font-family: var(--mr-display);
  font-size: clamp(20px, 1.6cqi, 25px);
  font-weight: 400;
  line-height: 1.25;
}
.hotel-template .ht-extra__text small {
  font-size: 14px;
  color: var(--mr-muted);
}
.hotel-template .ht-extra__price {
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.hotel-template .ht-extras__sum {
  padding-top: 16px;
  font-size: 15px;
  color: var(--mr-muted);
}

/* ── Around us ──────────────────────────────────────── */
.hotel-template .ht-around__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(28px, 5cqi, 96px);
  align-items: center;
}
.hotel-template .ht-rings {
  display: grid;
  gap: 18px;
  justify-items: center;
}
.hotel-template .ht-rings svg {
  width: min(100%, 560px);
  height: auto;
  overflow: visible;
}
.hotel-template .ht-rings__ring {
  fill: none;
  stroke: var(--mr-line-strong);
  stroke-width: 0.5;
}
.hotel-template .ht-rings__axis {
  stroke: var(--mr-line);
  stroke-width: 0.4;
  stroke-dasharray: 1.5 2.5;
}
.hotel-template .ht-rings__min,
.hotel-template .ht-rings__n {
  fill: var(--mr-muted);
  font-family: var(--mr-sans);
  font-size: 5px;
  letter-spacing: 0.06em;
}
.hotel-template .ht-rings__n {
  font-weight: 600;
}
.hotel-template .ht-rings__place circle {
  fill: var(--mr-fg);
  transition: r 0.3s var(--mr-ease);
}
.hotel-template .ht-rings__place line {
  stroke: var(--mr-signal);
  stroke-width: 0.7;
}
.hotel-template .ht-rings__place[data-on] circle {
  fill: var(--mr-accent);
  stroke: var(--mr-bg);
  stroke-width: 1.4;
}
.hotel-template .ht-rings__place[data-dim] {
  opacity: 0.2;
}
.hotel-template .ht-rings__door {
  fill: var(--mr-fg);
}
.hotel-template .ht-rings figcaption {
  display: grid;
  gap: 2px;
  max-width: 44ch;
  text-align: center;
}
.hotel-template .ht-rings figcaption b {
  font-family: var(--mr-display);
  font-size: 28px;
  font-weight: 400;
}
.hotel-template .ht-rings figcaption span {
  color: var(--mr-muted);
}
.hotel-template .ht-rings figcaption span:nth-child(2) {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--mr-signal);
}
.hotel-template .ht-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}
.hotel-template .ht-chips button {
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid var(--mr-line-strong);
  border-radius: 2px;
  font-size: 14px;
  transition:
    background-color 0.25s var(--mr-ease),
    color 0.25s var(--mr-ease),
    border-color 0.25s var(--mr-ease);
}
.hotel-template .ht-chips button:hover {
  border-color: var(--mr-fg);
}
.hotel-template .ht-chips button[aria-pressed='true'] {
  background: var(--mr-fg);
  border-color: var(--mr-fg);
  color: var(--mr-bg);
}
.hotel-template .ht-around__list {
  border-top: 1px solid var(--mr-line-strong);
}
.hotel-template .ht-around__list button {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 12px;
  width: 100%;
  padding: 14px 0;
  border-bottom: 1px solid var(--mr-line);
  text-align: left;
}
.hotel-template .ht-around__min {
  font-family: var(--mr-display);
  font-size: 24px;
  font-variant-numeric: tabular-nums;
  color: var(--mr-muted);
}
.hotel-template .ht-around__name {
  font-size: 17px;
}
.hotel-template .ht-around__kind {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--mr-muted);
}
.hotel-template .ht-around__list button:hover .ht-around__name {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.hotel-template .ht-around__list button[aria-pressed='true'] .ht-around__min,
.hotel-template .ht-around__list button[aria-pressed='true'] .ht-around__name {
  color: var(--mr-signal);
}

/* ── Guest book ─────────────────────────────────────── */
.hotel-template .ht-guests__grid {
  display: grid;
  grid-template-columns: minmax(260px, 0.42fr) minmax(0, 1fr);
  gap: clamp(28px, 5cqi, 96px);
  align-items: start;
}
.hotel-template .ht-guests__score {
  position: sticky;
  top: 24px;
  display: grid;
  gap: 14px;
}
.hotel-template .ht-guests__big {
  display: block;
  font-size: clamp(96px, 11cqi, 196px);
  line-height: 0.9;
  font-variant-numeric: tabular-nums;
}
.hotel-template .ht-guests__score > p:not(.ht-kicker) {
  max-width: 32ch;
  color: var(--mr-muted);
}
.hotel-template .ht-scores {
  display: grid;
  gap: 10px;
  margin-top: 10px;
}
.hotel-template .ht-scores div {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  font-size: 14px;
}
.hotel-template .ht-scores dt {
  color: var(--mr-muted);
}
.hotel-template .ht-scores dd {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 30px;
  align-items: center;
  gap: 10px;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.hotel-template .ht-scores__bar {
  height: 2px;
  background: var(--mr-line);
}
.hotel-template .ht-scores__bar i {
  display: block;
  height: 100%;
  background: var(--mr-fg);
}
.hotel-template .ht-stays {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(20px, 3cqi, 48px);
}
.hotel-template .ht-entry {
  display: grid;
  gap: 16px;
  align-content: space-between;
  padding: 24px 0;
  border-top: 1px solid var(--mr-line);
  animation: mr-fade 0.5s var(--mr-ease) both;
}
.hotel-template .ht-entry blockquote p {
  font-family: var(--mr-display);
  font-size: clamp(19px, 1.5cqi, 23px);
  line-height: 1.45;
}
.hotel-template .ht-entry__who {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 12px;
  font-size: 14px;
}
.hotel-template .ht-entry__who > span {
  grid-column: 1;
}
.hotel-template .ht-entry__who .ht-entry__meta {
  color: var(--mr-muted);
}
.hotel-template .ht-entry__who .ht-entry__score {
  grid-column: 2;
  grid-row: 1 / 3;
  align-self: center;
  padding: 4px 9px;
  border: 1px solid var(--mr-line-strong);
  color: var(--mr-fg);
  font-variant-numeric: tabular-nums;
}

/* ── House notes ────────────────────────────────────── */
.hotel-template .ht-notes {
  padding-bottom: var(--mr-space);
}
.hotel-template .ht-notes__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(20px, 3cqi, 56px);
  align-items: start;
}
.hotel-template .ht-note {
  border-top: 1px solid var(--mr-line-strong);
}
.hotel-template .ht-note summary {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) 22px;
  align-items: center;
  gap: 12px;
  min-height: 72px;
  padding: 14px 0;
  list-style: none;
  cursor: pointer;
}
.hotel-template .ht-note summary::-webkit-details-marker {
  display: none;
}
.hotel-template .ht-note__n {
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--mr-muted);
}
.hotel-template .ht-note__q {
  font-family: var(--mr-display);
  font-size: clamp(20px, 1.6cqi, 25px);
  line-height: 1.3;
}
.hotel-template .ht-note__sign {
  position: relative;
  width: 14px;
  height: 14px;
  justify-self: end;
}
.hotel-template .ht-note__sign::before,
.hotel-template .ht-note__sign::after {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 14px;
  height: 1.5px;
  margin-top: -0.75px;
  background: currentColor;
  transition: transform 0.35s var(--mr-ease);
}
.hotel-template .ht-note__sign::after {
  transform: rotate(90deg);
}
.hotel-template .ht-note[open] .ht-note__sign::after {
  transform: rotate(0deg);
}
.hotel-template .ht-note p {
  max-width: 58ch;
  padding: 0 0 22px 52px;
  color: var(--mr-muted);
}

/* ── Footer: arrival guide and front desk ───────────── */
.hotel-template .ht-footer {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.75fr);
  gap: clamp(36px, 5cqi, 96px);
  padding: clamp(64px, 7cqi, 120px) var(--mr-pad) 0;
  background: var(--mr-ink);
  color: #f3eee5;
  --mr-fg: #f3eee5;
  --mr-muted: rgb(243 238 229 / 0.74);
  --mr-line: rgb(243 238 229 / 0.16);
  --mr-line-strong: rgb(243 238 229 / 0.34);
  --mr-signal: color-mix(in srgb, var(--mr-accent) 40%, #ffffff);
}
.hotel-template[data-theme='dark'] .ht-footer {
  background: #0b0f0d;
  border-top: 1px solid var(--mr-line);
}
.hotel-template .ht-footer__guide {
  display: grid;
  gap: 22px;
  align-content: start;
}
.hotel-template .ht-footer h2 {
  max-width: 16ch;
  font-size: clamp(38px, 4.6cqi, 80px);
}
.hotel-template .ht-ways {
  display: inline-flex;
  justify-self: start;
  border: 1px solid var(--mr-line-strong);
}
.hotel-template .ht-ways button {
  min-height: 46px;
  padding: 0 20px;
  font-size: 14px;
  font-weight: 500;
  transition:
    background-color 0.25s var(--mr-ease),
    color 0.25s var(--mr-ease);
}
.hotel-template .ht-ways button + button {
  border-left: 1px solid var(--mr-line-strong);
}
.hotel-template .ht-ways button[aria-selected='true'] {
  background: #f3eee5;
  color: var(--mr-ink);
}
.hotel-template .ht-way {
  display: grid;
  gap: 14px;
  max-width: 720px;
}
.hotel-template .ht-way__total {
  font-family: var(--mr-display);
  font-size: 24px;
}
.hotel-template .ht-way ol {
  border-top: 1px solid var(--mr-line);
}
.hotel-template .ht-way li {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid var(--mr-line);
}
.hotel-template .ht-way__n {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--mr-line-strong);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.hotel-template .ht-way__time {
  font-size: 14px;
  color: var(--mr-muted);
  font-variant-numeric: tabular-nums;
}
.hotel-template .ht-way__tip {
  font-size: 15px;
  color: var(--mr-muted);
}
.hotel-template .ht-desk {
  display: grid;
  gap: 24px;
  align-content: start;
}
.hotel-template .ht-desk__card {
  display: grid;
  gap: 6px;
  padding: 22px;
  border: 1px solid var(--mr-line-strong);
  font-size: 15px;
  color: var(--mr-muted);
}
.hotel-template .ht-desk__card a {
  color: #f3eee5;
}
.hotel-template .ht-desk__card a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.hotel-template .ht-desk__label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--mr-signal);
}
.hotel-template .ht-desk__phone {
  font-family: var(--mr-display);
  font-size: clamp(26px, 2.2cqi, 34px);
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.hotel-template .ht-desk__times {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--mr-line);
  border-bottom: 1px solid var(--mr-line);
}
.hotel-template .ht-desk__times div {
  padding: 14px 0;
}
.hotel-template .ht-desk__times div + div {
  padding-left: 14px;
  border-left: 1px solid var(--mr-line);
}
.hotel-template .ht-desk__times dt {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--mr-muted);
}
.hotel-template .ht-desk__times dd {
  font-size: 15px;
}
.hotel-template .ht-lift {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  justify-self: start;
  font-size: 15px;
  font-weight: 500;
}
.hotel-template .ht-lift__panel {
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid var(--mr-line-strong);
  border-radius: 3px;
}
.hotel-template .ht-lift__floor {
  display: grid;
  place-items: center;
  min-width: 32px;
  height: 34px;
  padding: 0 6px;
  background: #050706;
  color: #f3eee5;
  font-family: var(--mr-display);
  font-size: 22px;
  font-variant-numeric: tabular-nums;
}
.hotel-template .ht-lift__panel svg {
  width: 14px;
  height: 14px;
  fill: currentColor;
}
.hotel-template .ht-lift:hover .ht-lift__panel {
  border-color: #f3eee5;
}
.hotel-template .ht-lift:hover .ht-lift__panel svg {
  transform: translateY(-2px);
  transition: transform 0.3s var(--mr-ease);
}
.hotel-template .ht-footer :focus-visible {
  outline-color: #f3eee5;
}
.hotel-template .ht-footer__base {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  padding: 22px 0 28px;
  border-top: 1px solid var(--mr-line);
  font-size: 13px;
  color: var(--mr-muted);
}
.hotel-template .ht-footer__base a:hover {
  color: #f3eee5;
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* ── Smaller screens ────────────────────────────────── */
@container (max-width: 1100px) {
  .hotel-template .ht-room {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-stay__grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-folio {
    position: static;
  }
  .hotel-template .ht-house__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@container (max-width: 900px) {
  .hotel-template .ht-head,
  .hotel-template .ht-rooms__grid,
  .hotel-template .ht-extras__inner,
  .hotel-template .ht-around__grid,
  .hotel-template .ht-guests__grid,
  .hotel-template .ht-footer {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-head > p:last-child {
    justify-self: start;
  }
  .hotel-template .ht-rooms__list,
  .hotel-template .ht-guests__score {
    position: static;
  }
  .hotel-template .ht-rooms__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 16px;
  }
  .hotel-template .ht-notes__list {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .hotel-template .ht-facts li:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
  .hotel-template .ht-facts li:nth-child(n + 3) {
    border-top: 1px solid var(--mr-line);
  }
}
/* Tablets and phones: the concierge card folds into a key tag in the corner. */
@container (max-width: 900px) {
  .hotel-template .ht-ask {
    padding-top: clamp(24px, 7cqi, 64px);
  }
  /* A slim bar carries the name and the tag, so the page scrolls under it and the tag never covers text. */
  .hotel-template .ht-concierge {
    height: 60px;
    background: var(--mr-bg);
    border-bottom: 1px solid var(--mr-line);
  }
  .hotel-template .ht-bar {
    display: flex;
    align-items: center;
    height: 100%;
    padding: 0 calc(var(--mr-pad) + 60px) 0 var(--mr-pad);
  }
  .hotel-template .ht-hero__name {
    display: none;
  }
  .hotel-template :is(section, header, footer) {
    scroll-margin-top: 60px;
  }
  .hotel-template .ht-card {
    top: 6px;
    width: auto;
    display: grid;
    justify-items: end;
    gap: 10px;
  }
  .hotel-template .ht-card__tag {
    position: relative;
    display: grid;
    justify-items: center;
    align-content: start;
    gap: 1px;
    width: 44px;
    height: 48px;
    padding-top: 6px;
    border-radius: 22px 22px 6px 6px;
    background: var(--mr-ink);
    color: #f3eee5;
    box-shadow: 0 12px 24px -14px rgb(20 26 23 / 0.6);
    transform: rotate(-4deg);
    transition: transform 0.35s var(--mr-ease);
  }
  .hotel-template[data-theme='dark'] .ht-card__tag {
    background: var(--mr-paper);
    color: var(--mr-ink);
  }
  .hotel-template .ht-card[data-open] .ht-card__tag {
    transform: none;
  }
  .hotel-template .ht-card__hole {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: 1.5px solid currentColor;
  }
  .hotel-template .ht-card__tag-floor {
    font-family: var(--mr-display);
    font-size: 22px;
    line-height: 1;
  }
  .hotel-template .ht-card__body {
    display: none;
    width: calc(100cqi - 2 * var(--mr-gutter));
    max-height: calc(100svh - 110px);
    overflow-y: auto;
  }
  .hotel-template .ht-card[data-open] .ht-card__body {
    display: grid;
    animation: mr-rise 0.3s var(--mr-ease) both;
  }
  .hotel-template .ht-card__floors {
    display: none;
  }
  .hotel-template .ht-hero__letterhead {
    min-height: 0;
    padding-right: var(--mr-pad);
  }
}
@container (max-width: 720px) {
  .hotel-template .ht-ask__line {
    font-size: clamp(34px, 10.4cqi, 60px);
  }
  .hotel-template .ht-ask__foot .ht-button {
    width: 100%;
  }
  .hotel-template .ht-cal__months {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-house__grid,
  .hotel-template .ht-stays,
  .hotel-template .ht-rooms__list {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-room__keeps {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-desk__times {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-desk__times div + div {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--mr-line);
  }
  .hotel-template .ht-ways {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    justify-self: stretch;
  }
  .hotel-template .ht-ways button {
    padding: 0 8px;
  }
  .hotel-template .ht-note p {
    padding-left: 0;
  }
  .hotel-template .ht-extra {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .hotel-template .ht-extra__price {
    grid-column: 2;
    text-align: left;
    color: var(--mr-muted);
  }
}
@container (max-width: 420px) {
  .hotel-template .ht-day {
    min-height: 48px;
    padding: 4px;
  }
  .hotel-template .ht-day__rate {
    font-size: 10px;
  }
  .hotel-template .ht-facts {
    grid-template-columns: minmax(0, 1fr);
  }
  .hotel-template .ht-facts li,
  .hotel-template .ht-facts li:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
  .hotel-template .ht-facts li + li {
    border-top: 1px solid var(--mr-line);
  }
}
@media (prefers-reduced-motion: reduce) {
  .hotel-template *,
  .hotel-template *::before,
  .hotel-template *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
    transition-duration: 0.01ms !important;
  }
  .hotel-template [data-reveal] {
    opacity: 1;
    transform: none;
  }
}
@media (forced-colors: active) {
  .hotel-template .ht-day[data-state='start'],
  .hotel-template .ht-day[data-state='end'],
  .hotel-template .ht-day[data-state='in'] {
    border: 2px solid Highlight;
  }
  .hotel-template .ht-word__shown {
    border-bottom-color: CanvasText;
  }
}
`;export{e as default};