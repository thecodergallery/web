var e=`/*
 * DentalClinicTemplate: a whole dental clinic site, set up like a calm modern
 * studio. Porcelain white and one cobalt accent, Funnel Display for the big
 * words, Funnel Sans for the rest, soft round corners and real photos.
 * Every class starts with .dental-template so nothing leaks into the rest of
 * your page. The page measures itself (container query units), so it fills
 * any width.
 */
.dental-template {
  --dc-bg: var(--cg-bg, #f4f2ed);
  --dc-panel: var(--cg-card, #e9e6de);
  --dc-card: var(--cg-card, #fcfbf8);
  --dc-fg: var(--cg-fg, #0d1626);
  --dc-stage: #0d1626;
  --dc-ok: #2f8a57;
  --dc-accent-ink: var(--dc-accent);
  --dc-display: 'Funnel Display', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
  --dc-sans: 'Funnel Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
  --dc-gutter: clamp(18px, 3.2cqi, 56px);
  --dc-pad: max(var(--dc-gutter), calc((100cqi - 1760px) / 2));
  --dc-space: clamp(96px, 10cqi, 184px);
  --dc-radius: clamp(20px, 2.2cqi, 36px);
  --dc-ease: cubic-bezier(0.2, 0.7, 0.1, 1);
  container-type: inline-size;
  position: relative;
  overflow-x: clip;
  background: var(--dc-bg);
  color: var(--dc-fg);
  font-family: var(--dc-sans);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.dental-template[data-theme='dark'] {
  --dc-bg: var(--cg-bg, #0a101c);
  --dc-panel: var(--cg-card, #111a2b);
  --dc-card: var(--cg-card, #152038);
  --dc-fg: var(--cg-fg, #edf0f5);
  --dc-stage: #060b14;
  --dc-ok: #5fc48a;
  --dc-accent-ink: color-mix(in srgb, var(--dc-accent) 55%, #ffffff);
}
/* Colours worked out from the text colour. */
.dental-template {
  --dc-muted: var(--cg-muted, color-mix(in srgb, var(--dc-fg) 64%, transparent));
  --dc-faint: color-mix(in srgb, var(--dc-fg) 66%, transparent);
  --dc-line: var(--cg-border, color-mix(in srgb, var(--dc-fg) 12%, transparent));
  --dc-line-strong: color-mix(in srgb, var(--dc-fg) 26%, transparent);
}
.dental-template *,
.dental-template *::before,
.dental-template *::after {
  box-sizing: border-box;
}
:where(.dental-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend) {
  margin: 0;
  padding: 0;
}
:where(.dental-template) :where(ul, ol) {
  list-style: none;
}
:where(.dental-template) :where(img, svg) {
  display: block;
  max-width: 100%;
}
:where(.dental-template) :where(a) {
  color: inherit;
  text-decoration: none;
}
:where(.dental-template) :where(button, input, select) {
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
}
:where(.dental-template) :where(button) {
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
}
:where(.dental-template) :where(h1, h2, h3) {
  font-weight: 400;
}
.dental-template :focus-visible {
  outline: 2px solid var(--dc-accent-ink);
  outline-offset: 3px;
}
.dental-template ::selection {
  background: var(--dc-accent);
  color: var(--dc-on-accent);
}
.dental-template em {
  font-style: normal;
  color: var(--dc-accent-ink);
}
.dental-template__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* ── Shared bits ───────────────────────────────────────────── */
.dental-template__section {
  padding: var(--dc-space) var(--dc-pad) 0;
}
.dental-template__head {
  display: grid;
  gap: 18px;
  margin-bottom: clamp(40px, 5cqi, 84px);
}
.dental-template__head--split {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 64px;
}
.dental-template__head--split > div {
  display: grid;
  gap: 18px;
}
.dental-template__head-note {
  max-width: 36ch;
  color: var(--dc-muted);
  font-size: clamp(16px, 1.15cqi, 19px);
}
.dental-template__kicker,
.dental-template__info-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dc-muted);
}
.dental-template__kicker::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dc-accent);
}
.dental-template__h2 {
  font-family: var(--dc-display);
  font-size: clamp(42px, 5.6cqi, 108px);
  line-height: 1.02;
  letter-spacing: -0.03em;
  max-width: 16ch;
  padding-bottom: 0.06em;
}
.dental-template__fine {
  font-size: 13.5px;
  color: var(--dc-muted);
}
.dental-template__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 15px 24px;
  border-radius: 999px;
  background: var(--dc-accent);
  color: var(--dc-on-accent);
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  transition:
    transform 0.4s var(--dc-ease),
    box-shadow 0.4s var(--dc-ease),
    opacity 0.3s;
}
.dental-template__button span {
  transition: transform 0.4s var(--dc-ease);
}
.dental-template__button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 18px 34px -18px var(--dc-accent);
}
.dental-template__button:hover:not(:disabled) span {
  transform: translateX(4px);
}
.dental-template__button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.dental-template__button--big {
  padding: 20px 32px;
  font-size: 17px;
}
.dental-template__ghost {
  display: inline-flex;
  align-items: center;
  padding: 14px 22px;
  border-radius: 999px;
  border: 1px solid var(--dc-line-strong);
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  transition:
    background 0.3s,
    border-color 0.3s;
}
.dental-template__ghost:hover {
  background: var(--dc-panel);
  border-color: var(--dc-fg);
}
.dental-template__status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 500;
  color: var(--dc-muted);
  white-space: nowrap;
  text-transform: none;
  letter-spacing: 0;
}
.dental-template__status i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dc-faint);
}
.dental-template__status[data-open] i {
  background: var(--dc-ok);
  box-shadow: 0 0 0 0 var(--dc-ok);
  animation: dc-ping 2.4s var(--dc-ease) infinite;
}
@keyframes dc-ping {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--dc-ok) 60%, transparent);
  }
  70%,
  100% {
    box-shadow: 0 0 0 8px transparent;
  }
}
.dental-template [data-reveal] {
  opacity: 0;
  transform: translateY(26px);
  transition:
    opacity 0.9s var(--dc-ease),
    transform 0.9s var(--dc-ease);
  transition-delay: calc(var(--dc-i, 0) * 80ms);
}
.dental-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}
.dental-template__mark {
  width: 1em;
  height: 1em;
  fill: var(--dc-accent);
}

/* ── Navbar ────────────────────────────────────────────────── */
.dental-template__nav {
  position: sticky;
  top: 0;
  z-index: 20;
  padding: 14px var(--dc-pad);
}
.dental-template__nav-pill {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 8px 8px 8px 20px;
  border-radius: 999px;
  border: 1px solid var(--dc-line);
  background: color-mix(in srgb, var(--dc-card) 70%, transparent);
  -webkit-backdrop-filter: blur(18px) saturate(1.3);
  backdrop-filter: blur(18px) saturate(1.3);
  transition:
    box-shadow 0.5s var(--dc-ease),
    background 0.5s;
}
.dental-template__nav[data-scrolled] .dental-template__nav-pill,
.dental-template__nav[data-open] .dental-template__nav-pill {
  background: color-mix(in srgb, var(--dc-card) 92%, transparent);
  box-shadow: 0 18px 40px -28px color-mix(in srgb, var(--dc-stage) 70%, transparent);
}
.dental-template__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-right: auto;
  font-family: var(--dc-display);
  font-size: 21px;
  font-weight: 500;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.dental-template__brand .dental-template__mark {
  width: 22px;
  height: 22px;
}
.dental-template__nav-links {
  display: flex;
  gap: 4px;
}
.dental-template__nav-links a {
  display: block;
  padding: 9px 14px;
  border-radius: 999px;
  font-size: 14.5px;
  font-weight: 500;
  color: var(--dc-muted);
  transition:
    color 0.3s,
    background 0.3s;
}
.dental-template__nav-links a:hover {
  color: var(--dc-fg);
  background: var(--dc-panel);
}
.dental-template__nav-cta {
  padding: 12px 20px;
  border-radius: 999px;
  background: var(--dc-fg);
  color: var(--dc-bg);
  font-size: 14.5px;
  font-weight: 600;
  white-space: nowrap;
  transition: background 0.3s;
}
.dental-template__nav-cta:hover {
  background: var(--dc-accent);
  color: var(--dc-on-accent);
}
.dental-template__burger {
  display: none;
  position: relative;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--dc-panel);
}
.dental-template__burger-lines,
.dental-template__burger-lines::before {
  position: absolute;
  left: 14px;
  right: 14px;
  height: 1.6px;
  background: currentColor;
  transition: transform 0.4s var(--dc-ease);
}
.dental-template__burger-lines {
  top: 19px;
}
.dental-template__burger-lines::before {
  content: '';
  left: 0;
  right: 0;
  top: 7px;
}
.dental-template__nav[data-open] .dental-template__burger-lines {
  transform: translateY(3.5px) rotate(45deg);
}
.dental-template__nav[data-open] .dental-template__burger-lines::before {
  transform: translateY(-7px) rotate(-90deg);
}
.dental-template__sheet {
  position: absolute;
  left: var(--dc-pad);
  right: var(--dc-pad);
  top: calc(100% - 4px);
  padding: 28px 24px 22px;
  border-radius: var(--dc-radius);
  background: var(--dc-card);
  border: 1px solid var(--dc-line);
  box-shadow: 0 30px 60px -30px color-mix(in srgb, var(--dc-stage) 60%, transparent);
  clip-path: inset(0 0 100% 0 round var(--dc-radius));
  visibility: hidden;
  transition:
    clip-path 0.55s var(--dc-ease),
    visibility 0s 0.55s;
}
.dental-template__nav[data-open] .dental-template__sheet {
  clip-path: inset(0 0 0 0 round var(--dc-radius));
  visibility: visible;
  transition:
    clip-path 0.55s var(--dc-ease),
    visibility 0s;
}
.dental-template__sheet li {
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity 0.45s var(--dc-ease),
    transform 0.45s var(--dc-ease);
}
.dental-template__nav[data-open] .dental-template__sheet li {
  opacity: 1;
  transform: none;
  transition-delay: calc(0.1s + var(--dc-i, 0) * 55ms);
}
.dental-template__sheet a {
  display: block;
  padding: 8px 0;
  font-family: var(--dc-display);
  font-size: clamp(30px, 8cqi, 44px);
  line-height: 1.15;
  letter-spacing: -0.03em;
}
.dental-template__sheet-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--dc-line);
  font-size: 14px;
  color: var(--dc-muted);
}
.dental-template__sheet-foot a {
  color: var(--dc-fg);
  font-weight: 600;
}

/* ── Hero ──────────────────────────────────────────────────── */
.dental-template__hero {
  padding: clamp(36px, 5.5cqi, 96px) var(--dc-pad) 0;
}
.dental-template__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px 8px 10px;
  border-radius: 999px;
  border: 1px solid var(--dc-line);
  font-size: 14px;
  font-weight: 500;
  color: var(--dc-muted);
}
.dental-template__eyebrow span {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--dc-accent);
  box-shadow: inset 0 0 0 5px color-mix(in srgb, var(--dc-on-accent) 85%, transparent);
}
.dental-template__title {
  margin-top: clamp(22px, 3cqi, 44px);
  font-family: var(--dc-display);
  font-size: clamp(46px, 9.4cqi, 200px);
  font-weight: 400;
  line-height: 0.98;
  letter-spacing: -0.04em;
}
.dental-template__line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.22em;
  margin-bottom: -0.22em;
}
.dental-template__line > span {
  display: block;
  animation: dc-line 1.2s var(--dc-ease) both;
  animation-delay: calc(0.1s + var(--dc-i, 0) * 0.11s);
}
@keyframes dc-line {
  from {
    transform: translateY(115%);
  }
}
.dental-template__title em {
  position: relative;
  display: inline-block;
  white-space: nowrap;
}
.dental-template__arc {
  position: absolute;
  left: 0;
  width: 100%;
  bottom: -0.1em;
  height: 0.2em;
  overflow: visible;
}
.dental-template__arc path {
  fill: none;
  stroke: var(--dc-accent-ink);
  stroke-width: 3;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
.dental-template__arc {
  animation: dc-draw 1.3s var(--dc-ease) 1s both;
}
@keyframes dc-draw {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}
.dental-template__rise {
  animation: dc-rise 1s var(--dc-ease) both;
  animation-delay: calc(0.15s + var(--dc-i, 0) * 0.1s);
}
@keyframes dc-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
.dental-template__hero-foot {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) auto minmax(0, 1fr);
  align-items: end;
  gap: 28px clamp(28px, 4cqi, 80px);
  margin-top: clamp(28px, 3.6cqi, 60px);
}
.dental-template__lede {
  max-width: 44ch;
  font-size: clamp(17px, 1.3cqi, 21px);
  line-height: 1.55;
  color: var(--dc-muted);
}
.dental-template__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.dental-template__proof {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
  font-size: 14px;
  line-height: 1.4;
}
.dental-template__proof strong {
  font-family: var(--dc-display);
  font-size: 22px;
  font-weight: 500;
}
.dental-template__proof span {
  color: var(--dc-muted);
}
.dental-template__faces {
  display: flex;
}
.dental-template__faces img {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--dc-bg);
  margin-left: -12px;
  background: var(--dc-panel);
}
.dental-template__faces img:first-child {
  margin-left: 0;
}
.dental-template__hero-media {
  --e: clamp(0, calc((var(--dc-p, 0) - 0.16) * 3.2), 1);
  position: relative;
  margin: clamp(36px, 4.6cqi, 76px) calc(var(--dc-pad) * -1) 0;
}
.dental-template__hero-frame {
  aspect-ratio: 16 / 7.2;
  overflow: hidden;
  background: var(--dc-panel);
  clip-path: inset(0 calc(var(--dc-pad) * (1 - var(--e))) round calc(var(--dc-radius) * (1 - var(--e))));
}
.dental-template__hero-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 40%;
  transform: scale(calc(1.14 - var(--e) * 0.14));
  transform-origin: 50% 30%;
}
.dental-template__slot {
  position: absolute;
  right: calc(var(--dc-pad) + clamp(14px, 2cqi, 34px));
  bottom: clamp(14px, 2cqi, 34px);
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  gap: 2px 22px;
  padding: 16px 18px 16px 22px;
  border-radius: 22px;
  background: color-mix(in srgb, var(--dc-card) 88%, transparent);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  color: var(--dc-fg);
  box-shadow: 0 20px 50px -24px rgba(5, 10, 20, 0.5);
}
.dental-template__slot > span {
  grid-column: 1;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--dc-muted);
}
.dental-template__slot > strong {
  grid-column: 1;
  font-family: var(--dc-display);
  font-size: clamp(18px, 1.6cqi, 24px);
  font-weight: 500;
  letter-spacing: -0.02em;
}
.dental-template__slot a {
  grid-column: 2;
  grid-row: 1 / 3;
  padding: 12px 18px;
  border-radius: 999px;
  background: var(--dc-accent);
  color: var(--dc-on-accent);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}

/* ── Insurers ticker ───────────────────────────────────────── */
.dental-template__ticker {
  display: flex;
  align-items: center;
  gap: clamp(20px, 3cqi, 56px);
  padding: 26px var(--dc-pad);
  border-bottom: 1px solid var(--dc-line);
}
.dental-template__ticker > p {
  flex: none;
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--dc-muted);
}
.dental-template__ticker-track {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.dental-template__ticker ul {
  display: flex;
  width: max-content;
  animation: dc-ticker 44s linear infinite;
}
.dental-template__ticker:hover ul {
  animation-play-state: paused;
}
.dental-template__ticker li {
  padding-right: clamp(36px, 4cqi, 72px);
  font-family: var(--dc-display);
  font-size: clamp(20px, 2cqi, 30px);
  letter-spacing: -0.02em;
  color: var(--dc-faint);
  white-space: nowrap;
}
@keyframes dc-ticker {
  to {
    transform: translateX(-50%);
  }
}

/* ── Treatment finder ──────────────────────────────────────── */
.dental-template__finder-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  align-items: start;
  gap: clamp(32px, 5cqi, 110px);
}
.dental-template__reasons {
  border-top: 1px solid var(--dc-line);
}
.dental-template__reasons button {
  display: grid;
  grid-template-columns: 3.2em 1fr auto;
  align-items: center;
  width: 100%;
  padding: clamp(14px, 1.5cqi, 24px) 0;
  border-bottom: 1px solid var(--dc-line);
  text-align: left;
  color: var(--dc-faint);
  transition: color 0.35s;
}
.dental-template__reasons button:hover,
.dental-template__reasons button[aria-selected='true'] {
  color: var(--dc-fg);
}
.dental-template__reason-no {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  font-variant-numeric: tabular-nums;
}
.dental-template__reasons button[aria-selected='true'] .dental-template__reason-no {
  color: var(--dc-accent-ink);
}
.dental-template__reason-label {
  font-family: var(--dc-display);
  font-size: clamp(24px, 2.6cqi, 46px);
  line-height: 1.12;
  letter-spacing: -0.03em;
  transition: transform 0.5s var(--dc-ease);
}
.dental-template__reasons button[aria-selected='true'] .dental-template__reason-label {
  transform: translateX(8px);
}
.dental-template__reason-arrow {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  font-size: 17px;
  opacity: 0;
  transform: translateX(-10px);
  transition:
    opacity 0.4s,
    transform 0.5s var(--dc-ease);
}
.dental-template__reasons button[aria-selected='true'] .dental-template__reason-arrow {
  opacity: 1;
  transform: none;
  background: var(--dc-accent);
  color: var(--dc-on-accent);
}
.dental-template__answer {
  position: sticky;
  top: 104px;
  overflow: hidden;
  border-radius: var(--dc-radius);
  background: var(--dc-card);
  border: 1px solid var(--dc-line);
}
.dental-template__answer-photos {
  position: relative;
  aspect-ratio: 16 / 10;
  background: var(--dc-panel);
  overflow: hidden;
}
.dental-template__answer-photos img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.06);
  transition:
    opacity 0.7s var(--dc-ease),
    transform 1.2s var(--dc-ease);
}
.dental-template__answer-photos img[data-on] {
  opacity: 1;
  transform: none;
}
.dental-template__answer-body {
  display: grid;
  gap: 16px;
  justify-items: start;
  padding: clamp(24px, 2.6cqi, 44px);
  animation: dc-rise 0.7s var(--dc-ease) both;
}
.dental-template__answer-body h3 {
  font-family: var(--dc-display);
  font-size: clamp(28px, 2.6cqi, 44px);
  line-height: 1.08;
  letter-spacing: -0.03em;
}
.dental-template__answer-body > p {
  max-width: 48ch;
  color: var(--dc-muted);
  font-size: 16.5px;
}
.dental-template__answer-body dl {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
  margin: 6px 0 10px;
  border-block: 1px solid var(--dc-line);
}
.dental-template__answer-body dl > div {
  padding: 16px 16px 16px 0;
}
.dental-template__answer-body dl > div + div {
  padding-left: 16px;
  border-left: 1px solid var(--dc-line);
}
.dental-template__answer-body dt {
  font-size: 12.5px;
  color: var(--dc-muted);
}
.dental-template__answer-body dd {
  margin: 4px 0 0;
  font-family: var(--dc-display);
  font-size: clamp(18px, 1.6cqi, 24px);
  letter-spacing: -0.02em;
}

/* ── The studio ────────────────────────────────────────────── */
.dental-template__studio-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(32px, 5cqi, 110px);
}
.dental-template__studio-pin {
  position: sticky;
  top: 104px;
  height: clamp(360px, 36cqi, 700px);
  overflow: hidden;
  border-radius: var(--dc-radius);
  background: var(--dc-panel);
}
.dental-template__studio-pin img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.08);
  transition:
    opacity 0.8s var(--dc-ease),
    transform 1.6s var(--dc-ease);
}
.dental-template__studio-pin img[data-on] {
  opacity: 1;
  transform: none;
}
.dental-template__studio-count {
  position: absolute;
  left: 18px;
  bottom: 18px;
  padding: 8px 14px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dc-card) 86%, transparent);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--dc-fg);
}
.dental-template__comforts li {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
  min-height: clamp(280px, 30cqi, 480px);
  border-top: 1px solid var(--dc-line);
  opacity: 0.3;
  transition: opacity 0.6s var(--dc-ease);
}
.dental-template__comforts li[data-on] {
  opacity: 1;
}
.dental-template__comfort-photo {
  display: none !important;
}
.dental-template__comfort-no {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--dc-accent-ink);
}
.dental-template__comforts h3 {
  font-family: var(--dc-display);
  font-size: clamp(30px, 3.2cqi, 58px);
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.dental-template__comforts p {
  max-width: 40ch;
  color: var(--dc-muted);
  font-size: clamp(16px, 1.2cqi, 19px);
}

/* ── Shade guide ───────────────────────────────────────────── */
.dental-template__shade {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: stretch;
  gap: clamp(28px, 4cqi, 80px);
  padding: clamp(24px, 4.4cqi, 84px);
  border-radius: calc(var(--dc-radius) * 1.3);
  background: var(--dc-panel);
}
.dental-template__shade-copy {
  display: grid;
  align-content: start;
  gap: 22px;
}
.dental-template__shade-text {
  max-width: 44ch;
  color: var(--dc-muted);
  font-size: 17px;
}
.dental-template__swatches,
.dental-template__days,
.dental-template__times {
  border: 0;
  min-width: 0;
}
.dental-template__swatches legend,
.dental-template__days legend,
.dental-template__times legend,
.dental-template__range > span,
.dental-template__field > span {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--dc-muted);
}
.dental-template__swatches > div {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 8px;
}
.dental-template__swatches button {
  aspect-ratio: 3 / 4;
  display: grid;
  place-items: end center;
  padding-bottom: 8px;
  border-radius: 10px 10px 45% 45%;
  background: var(--dc-swatch);
  border: 1px solid rgba(20, 16, 8, 0.1);
  color: #5b4a2e;
  font-size: 11.5px;
  font-weight: 600;
  transition:
    transform 0.35s var(--dc-ease),
    box-shadow 0.35s;
}
.dental-template__swatches button:hover {
  transform: translateY(-3px);
}
.dental-template__swatches button[aria-pressed='true'] {
  transform: translateY(-5px);
  box-shadow:
    0 0 0 2px var(--dc-panel),
    0 0 0 4px var(--dc-accent);
}
.dental-template__range {
  display: block;
}
.dental-template__range output {
  font-family: var(--dc-display);
  font-size: 22px;
  color: var(--dc-fg);
}
.dental-template__range input {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: var(--cg-decoration, linear-gradient(90deg, var(--dc-accent) var(--dc-fill, 50%), var(--dc-line-strong) var(--dc-fill, 50%)));
  cursor: pointer;
}
.dental-template__range input::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--dc-card);
  border: 2px solid var(--dc-accent);
  box-shadow: 0 6px 16px -6px rgba(5, 10, 20, 0.5);
}
.dental-template__range input::-moz-range-thumb {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--dc-card);
  border: 2px solid var(--dc-accent);
}
.dental-template__shade-view {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: clamp(20px, 2.6cqi, 40px);
  padding: clamp(28px, 4cqi, 72px) clamp(20px, 3cqi, 56px);
  border-radius: var(--dc-radius);
  background: var(--dc-stage);
  color: #f2f4f8;
}
.dental-template__teeth {
  width: min(100%, 520px);
  overflow: visible;
}
.dental-template__gum {
  fill: #d4908e;
}
.dental-template__edge {
  fill: none;
  stroke: rgba(150, 175, 200, 0.2);
  stroke-width: 6;
  stroke-linecap: round;
}
.dental-template__tooth {
  stroke: rgba(40, 28, 10, 0.18);
  stroke-width: 1;
  transition: fill 0.7s var(--dc-ease);
}
.dental-template__shine {
  fill: none;
  stroke: rgba(255, 255, 255, 0.6);
  stroke-width: 3.5;
  stroke-linecap: round;
}
.dental-template__shade-result {
  display: grid;
  justify-items: center;
  gap: 6px;
  text-align: center;
}
.dental-template__shade-names {
  display: flex;
  align-items: baseline;
  gap: 16px;
  font-family: var(--dc-display);
  font-size: clamp(36px, 4.2cqi, 76px);
  line-height: 1;
  letter-spacing: -0.03em;
}
.dental-template__shade-names span {
  color: rgba(242, 244, 248, 0.45);
}
.dental-template__shade-result > p:last-child {
  color: rgba(242, 244, 248, 0.7);
  font-size: 15px;
}

/* ── Numbers ───────────────────────────────────────────────── */
.dental-template__facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: var(--dc-space) var(--dc-pad) 0;
  border-block: 1px solid var(--dc-line);
}
.dental-template__facts > div {
  display: grid;
  align-content: space-between;
  gap: 18px;
  min-height: clamp(170px, 15cqi, 260px);
  padding: clamp(22px, 2.4cqi, 40px) clamp(16px, 2cqi, 34px);
}
.dental-template__facts > div + div {
  border-left: 1px solid var(--dc-line);
}
.dental-template__fact {
  font-family: var(--dc-display);
  font-size: clamp(48px, 5.6cqi, 108px);
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
}
.dental-template__fact-label {
  max-width: 24ch;
  color: var(--dc-muted);
  font-size: 15px;
}

/* ── Team ──────────────────────────────────────────────────── */
.dental-template__team {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(14px, 1.6cqi, 28px);
}
.dental-template__team figure {
  display: grid;
  gap: 16px;
}
.dental-template__portrait {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--dc-radius);
  background: var(--dc-panel);
}
.dental-template__portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.04);
  transform: scale(1.02);
  transition:
    filter 0.8s var(--dc-ease),
    transform 1.2s var(--dc-ease);
}
.dental-template__team li:hover .dental-template__portrait img {
  filter: none;
  transform: scale(1.06);
}
.dental-template__team figcaption {
  display: grid;
  gap: 2px;
}
.dental-template__team strong {
  font-family: var(--dc-display);
  font-size: clamp(21px, 1.7cqi, 28px);
  font-weight: 500;
  letter-spacing: -0.02em;
}
.dental-template__team figcaption span {
  color: var(--dc-muted);
  font-size: 15px;
}
.dental-template__team figcaption em {
  margin-top: 8px;
  font-size: 14px;
}

/* ── Fees ──────────────────────────────────────────────────── */
.dental-template__fees-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(24px, 4cqi, 80px);
}
.dental-template__toggle {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  margin-bottom: 18px;
  border-radius: 999px;
  background: var(--dc-panel);
}
.dental-template__toggle button {
  padding: 10px 18px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  color: var(--dc-muted);
  transition:
    background 0.35s,
    color 0.35s;
}
.dental-template__toggle button[aria-pressed='true'] {
  background: var(--dc-fg);
  color: var(--dc-bg);
}
.dental-template__fee-table ul {
  border-top: 1px solid var(--dc-line);
  margin-bottom: 16px;
}
.dental-template__fee-table li {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: clamp(15px, 1.5cqi, 22px) 0;
  border-bottom: 1px solid var(--dc-line);
}
.dental-template__fee-table li > span:first-child {
  font-family: var(--dc-display);
  font-size: clamp(18px, 1.6cqi, 26px);
  letter-spacing: -0.02em;
}
.dental-template__fee-dots {
  flex: 1;
  min-width: 20px;
  border-bottom: 1px dotted var(--dc-line-strong);
  transform: translateY(-5px);
}
.dental-template__fee-table s {
  color: var(--dc-faint);
  font-size: 14px;
}
.dental-template__fee-table strong {
  font-family: var(--dc-display);
  font-size: clamp(18px, 1.6cqi, 26px);
  font-weight: 500;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.dental-template__fee-table strong[data-free] {
  color: var(--dc-accent-ink);
}
.dental-template__plan {
  display: grid;
  gap: 20px;
  padding: clamp(26px, 3cqi, 48px);
  border-radius: var(--dc-radius);
  background: var(--dc-accent);
  color: var(--dc-on-accent);
}
.dental-template__plan-name {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.8;
}
.dental-template__plan-price {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.dental-template__plan-price strong {
  font-family: var(--dc-display);
  font-size: clamp(64px, 7cqi, 128px);
  font-weight: 300;
  line-height: 0.95;
  letter-spacing: -0.05em;
}
.dental-template__plan ul {
  display: grid;
  gap: 10px;
  padding-top: 18px;
  border-top: 1px solid color-mix(in srgb, currentColor 25%, transparent);
}
.dental-template__plan li {
  display: flex;
  gap: 12px;
  font-size: 16px;
}
.dental-template__plan li::before {
  content: '';
  flex: none;
  width: 14px;
  height: 8px;
  margin-top: 7px;
  border-left: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(-45deg);
}
.dental-template__plan-cta {
  justify-self: start;
  padding: 13px 20px;
  border-radius: 999px;
  background: var(--dc-on-accent);
  color: var(--dc-accent);
  font-size: 14.5px;
  font-weight: 600;
  transition: transform 0.4s var(--dc-ease);
}
.dental-template__plan-cta:hover {
  transform: translateY(-2px);
}

/* ── Reviews ───────────────────────────────────────────────── */
.dental-template__reviews {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr);
  align-items: start;
  gap: clamp(32px, 5cqi, 110px);
}
.dental-template__score {
  display: grid;
  gap: 14px;
}
.dental-template__score-big {
  font-family: var(--dc-display);
  font-size: clamp(120px, 15cqi, 290px);
  font-weight: 300;
  line-height: 0.88;
  letter-spacing: -0.06em;
}
.dental-template__score-note {
  color: var(--dc-muted);
}
.dental-template__bars {
  display: grid;
  gap: 8px;
  margin-top: 12px;
  max-width: 380px;
}
.dental-template__bars li {
  display: grid;
  grid-template-columns: 54px 1fr 40px;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--dc-muted);
  font-variant-numeric: tabular-nums;
}
.dental-template__bars li span:last-child {
  text-align: right;
}
.dental-template__bar {
  height: 6px;
  border-radius: 999px;
  background: var(--dc-line);
  overflow: hidden;
}
.dental-template__bar i {
  display: block;
  height: 100%;
  width: var(--dc-w);
  border-radius: inherit;
  background: var(--dc-accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 1.4s var(--dc-ease) 0.3s;
}
.dental-template__score[data-shown] .dental-template__bar i {
  transform: none;
}
.dental-template__quotes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(14px, 1.6cqi, 28px);
}
.dental-template__quotes li {
  display: grid;
  align-content: space-between;
  gap: 28px;
  padding: clamp(24px, 2.6cqi, 44px);
  border-radius: var(--dc-radius);
  background: var(--dc-card);
  border: 1px solid var(--dc-line);
}
.dental-template__quotes li:first-child {
  grid-column: 1 / -1;
}
.dental-template__quotes blockquote p {
  font-family: var(--dc-display);
  font-size: clamp(20px, 1.8cqi, 30px);
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.dental-template__quotes li:first-child blockquote p {
  font-size: clamp(24px, 2.6cqi, 44px);
  line-height: 1.18;
}
.dental-template__who {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 14px;
  color: var(--dc-muted);
  line-height: 1.4;
}
.dental-template__who strong {
  color: var(--dc-fg);
}
.dental-template__who img,
.dental-template__who > span {
  flex: none;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--dc-panel);
}
.dental-template__who > span {
  display: grid;
  place-items: center;
  background: var(--dc-accent);
  color: var(--dc-on-accent);
  font-family: var(--dc-display);
  font-size: 20px;
}

/* ── Booking and visit ─────────────────────────────────────── */
.dental-template__visit {
  scroll-margin-top: 80px;
}
.dental-template__visit-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(24px, 4cqi, 80px);
}
.dental-template__book {
  padding: clamp(22px, 3cqi, 48px);
  border-radius: calc(var(--dc-radius) * 1.2);
  background: var(--dc-panel);
}
.dental-template__book form {
  display: grid;
  gap: 26px;
}
.dental-template__field {
  display: block;
  min-width: 0;
}
.dental-template__field select,
.dental-template__field input {
  width: 100%;
  padding: 15px 16px;
  border-radius: 14px;
  border: 1px solid var(--dc-line);
  background: var(--dc-card);
  font-size: 16px;
  outline: none;
  transition: border-color 0.3s;
}
.dental-template__field select {
  -webkit-appearance: none;
  appearance: none;
  background-image:
    var(--cg-decoration, linear-gradient(45deg, transparent 50%, currentColor 50%)), var(--cg-decoration, linear-gradient(135deg, currentColor 50%, transparent 50%));
  background-position:
    calc(100% - 22px) 52%,
    calc(100% - 16px) 52%;
  background-size: 6px 6px;
  background-repeat: no-repeat;
  padding-right: 44px;
}
.dental-template__field select:focus,
.dental-template__field input:focus {
  border-color: var(--dc-accent-ink);
}
.dental-template__field input::placeholder {
  color: var(--dc-faint);
}
.dental-template__days > div {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 2px 2px 8px;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(90deg, #000 85%, transparent);
  mask-image: linear-gradient(90deg, #000 85%, transparent);
}
.dental-template__days > div::-webkit-scrollbar {
  display: none;
}
.dental-template__days button,
.dental-template__day-ghost {
  flex: none;
  display: grid;
  justify-items: center;
  gap: 2px;
  width: 78px;
  padding: 12px 6px;
  border-radius: 18px;
  border: 1px solid var(--dc-line);
  background: var(--dc-card);
  scroll-snap-align: start;
  transition:
    background 0.3s,
    color 0.3s,
    border-color 0.3s;
}
.dental-template__day-ghost {
  height: 88px;
  opacity: 0.6;
}
.dental-template__days button span {
  font-size: 12px;
  font-weight: 600;
  color: var(--dc-muted);
}
.dental-template__days button strong {
  font-family: var(--dc-display);
  font-size: 26px;
  font-weight: 500;
  line-height: 1.1;
}
.dental-template__days button:hover {
  border-color: var(--dc-line-strong);
}
.dental-template__days button[aria-pressed='true'] {
  background: var(--dc-fg);
  border-color: var(--dc-fg);
  color: var(--dc-bg);
}
.dental-template__days button[aria-pressed='true'] span {
  color: color-mix(in srgb, var(--dc-bg) 70%, transparent);
}
.dental-template__times > div {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 8px;
  min-height: 48px;
}
.dental-template__times button {
  padding: 12px 8px;
  border-radius: 999px;
  border: 1px solid var(--dc-line);
  background: var(--dc-card);
  font-size: 14.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition:
    background 0.3s,
    color 0.3s,
    border-color 0.3s;
}
.dental-template__times button:hover:not(:disabled) {
  border-color: var(--dc-accent-ink);
}
.dental-template__times button:disabled {
  color: var(--dc-faint);
  text-decoration: line-through;
  background: transparent;
  cursor: not-allowed;
}
.dental-template__times button[aria-pressed='true'] {
  background: var(--dc-accent);
  border-color: var(--dc-accent);
  color: var(--dc-on-accent);
}
.dental-template__pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.dental-template__submit {
  width: 100%;
  padding-block: 18px;
  font-size: 16px;
}
.dental-template__done {
  display: grid;
  justify-items: start;
  gap: 14px;
  padding: clamp(10px, 2cqi, 30px) 0;
  animation: dc-rise 0.7s var(--dc-ease) both;
}
.dental-template__done .dental-template__mark {
  width: 56px;
  height: 56px;
}
.dental-template__done h3 {
  font-family: var(--dc-display);
  font-size: clamp(34px, 3.6cqi, 60px);
  line-height: 1.05;
  letter-spacing: -0.035em;
}
.dental-template__done > p:nth-of-type(1) {
  font-size: 18px;
}
.dental-template__info {
  display: grid;
  gap: 0;
}
.dental-template__info-block {
  display: grid;
  gap: 12px;
  padding: 24px 0;
  border-top: 1px solid var(--dc-line);
  font-size: 17px;
}
.dental-template__info-block:first-child {
  padding-top: 0;
  border-top: 0;
}
.dental-template__info-label {
  justify-content: space-between;
}
.dental-template__hours {
  display: grid;
  gap: 2px;
  font-size: 15.5px;
}
.dental-template__hours li {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 6px 12px;
  margin-inline: -12px;
  border-radius: 10px;
  color: var(--dc-muted);
}
.dental-template__hours li[data-today] {
  background: var(--dc-panel);
  color: var(--dc-fg);
  font-weight: 600;
}
.dental-template__emergency {
  display: grid;
  gap: 4px;
  margin-top: 8px;
  padding: clamp(22px, 2.4cqi, 34px);
  border-radius: var(--dc-radius);
  background: var(--dc-stage);
  color: #f2f4f8;
  transition: transform 0.4s var(--dc-ease);
}
.dental-template__emergency:hover {
  transform: translateY(-3px);
}
.dental-template__emergency span {
  font-size: 14px;
  color: rgba(242, 244, 248, 0.68);
}
.dental-template__emergency strong {
  font-family: var(--dc-display);
  font-size: clamp(26px, 2.6cqi, 40px);
  font-weight: 400;
  letter-spacing: -0.03em;
}

/* ── Questions ─────────────────────────────────────────────── */
.dental-template__faq {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
  align-items: start;
  gap: clamp(28px, 5cqi, 110px);
}
.dental-template__faq-list {
  border-top: 1px solid var(--dc-line);
}
.dental-template__faq details {
  border-bottom: 1px solid var(--dc-line);
}
.dental-template__faq summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: clamp(18px, 1.8cqi, 28px) 0;
  font-family: var(--dc-display);
  font-size: clamp(20px, 1.9cqi, 32px);
  line-height: 1.2;
  letter-spacing: -0.025em;
  list-style: none;
  cursor: pointer;
}
.dental-template__faq summary::-webkit-details-marker {
  display: none;
}
.dental-template__faq summary span {
  position: relative;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--dc-line-strong);
  transition:
    transform 0.5s var(--dc-ease),
    background 0.3s;
}
.dental-template__faq summary span::before,
.dental-template__faq summary span::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 12px;
  height: 1.6px;
  background: currentColor;
  transform: translate(-50%, -50%);
}
.dental-template__faq summary span::after {
  transform: translate(-50%, -50%) rotate(90deg);
}
.dental-template__faq details[open] summary span {
  transform: rotate(45deg);
  background: var(--dc-accent);
  border-color: var(--dc-accent);
  color: var(--dc-on-accent);
}
.dental-template__faq details p {
  max-width: 62ch;
  padding-bottom: 26px;
  color: var(--dc-muted);
  font-size: 17px;
}

/* ── Footer ────────────────────────────────────────────────── */
.dental-template__footer {
  margin-top: var(--dc-space);
  padding: clamp(56px, 7cqi, 120px) var(--dc-pad) 28px;
  background: var(--dc-stage);
  color: #eef1f6;
  border-radius: calc(var(--dc-radius) * 1.4) calc(var(--dc-radius) * 1.4) 0 0;
  --dc-line: rgba(238, 241, 246, 0.14);
  --dc-muted: rgba(238, 241, 246, 0.62);
}
.dental-template__footer em {
  color: color-mix(in srgb, var(--dc-accent) 55%, #ffffff);
}
.dental-template__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
  padding-bottom: clamp(48px, 6cqi, 100px);
}
.dental-template__cta h2 {
  font-family: var(--dc-display);
  font-size: clamp(48px, 8cqi, 164px);
  line-height: 1;
  letter-spacing: -0.025em;
  padding-bottom: 0.06em;
}
.dental-template__footer-cols {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px;
  padding-top: 32px;
  border-top: 1px solid var(--dc-line);
  font-size: 15.5px;
}
.dental-template__footer-cols > div {
  display: grid;
  align-content: start;
  gap: 12px;
}
.dental-template__footer-cols ul {
  display: grid;
  gap: 4px;
}
.dental-template__footer-cols a {
  color: rgba(238, 241, 246, 0.86);
  transition: color 0.3s;
}
.dental-template__footer-cols a:hover {
  color: #ffffff;
}
.dental-template__wordmark {
  width: 100%;
  height: auto;
  margin-top: clamp(48px, 6cqi, 110px);
  overflow: visible;
}
.dental-template__wordmark text {
  font-family: var(--dc-display);
  font-size: 100px;
  font-weight: 500;
  letter-spacing: -0.025em;
  fill: color-mix(in srgb, var(--dc-accent) 55%, #ffffff);
}
.dental-template__legal {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 24px;
  margin-top: 26px;
  font-size: 13px;
  color: var(--dc-muted);
}

/* ── Smaller screens ───────────────────────────────────────── */
@container (max-width: 1180px) {
  .dental-template__nav-links {
    display: none;
  }
  .dental-template__burger {
    display: block;
  }
  .dental-template__hero-foot {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .dental-template__proof {
    grid-column: 1 / -1;
    justify-content: flex-start;
  }
  .dental-template__team {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .dental-template__reviews {
    grid-template-columns: 1fr;
  }
}
@container (max-width: 900px) {
  .dental-template__hero-foot,
  .dental-template__finder-grid,
  .dental-template__fees-grid,
  .dental-template__visit-grid,
  .dental-template__faq,
  .dental-template__shade {
    grid-template-columns: minmax(0, 1fr);
  }
  .dental-template__hero-frame {
    aspect-ratio: 4 / 3.6;
  }
  .dental-template__answer {
    position: relative;
    top: 0;
  }
  .dental-template__studio-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .dental-template__studio-pin {
    display: none;
  }
  .dental-template__comforts {
    display: grid;
    gap: 48px;
  }
  .dental-template__comforts li {
    min-height: 0;
    opacity: 1;
    padding-top: 0;
    border-top: 0;
  }
  .dental-template__comfort-photo {
    display: block !important;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: var(--dc-radius);
    margin-bottom: 6px;
    background: var(--dc-panel);
  }
  .dental-template__facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .dental-template__facts > div:nth-child(3) {
    border-left: 0;
  }
  .dental-template__facts > div:nth-child(n + 3) {
    border-top: 1px solid var(--dc-line);
  }
  .dental-template__footer-cols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@container (max-width: 720px) {
  .dental-template__status {
    display: none;
  }
  .dental-template__sheet-foot span,
  .dental-template__info-label .dental-template__status {
    display: inline-flex;
  }
  .dental-template__quotes {
    grid-template-columns: minmax(0, 1fr);
  }
  .dental-template__team {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    margin-inline: calc(var(--dc-pad) * -1);
    padding-inline: var(--dc-pad);
    scroll-padding-inline: var(--dc-pad);
    scrollbar-width: none;
  }
  .dental-template__team li {
    flex: none;
    width: 72%;
    scroll-snap-align: start;
  }
  .dental-template__portrait img {
    filter: none;
  }
  .dental-template__swatches > div {
    grid-template-columns: repeat(8, minmax(0, 1fr));
    gap: 5px;
  }
  .dental-template__swatches button {
    font-size: 10px;
    padding-bottom: 5px;
  }
  .dental-template__pair {
    grid-template-columns: minmax(0, 1fr);
  }
  .dental-template__answer-body dl {
    grid-template-columns: minmax(0, 1fr);
  }
  .dental-template__answer-body dl > div + div {
    padding-left: 0;
    border-left: 0;
    border-top: 1px solid var(--dc-line);
  }
  .dental-template__answer-body dl > div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 12px 0;
  }
  .dental-template__answer-body dd {
    margin: 0;
  }
  .dental-template__ticker {
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
  }
}
@container (max-width: 520px) {
  .dental-template__nav {
    padding-top: 10px;
  }
  .dental-template__nav-cta {
    display: none;
  }
  .dental-template__nav-pill {
    padding-left: 16px;
  }
  .dental-template__hero-frame {
    aspect-ratio: 4 / 4.6;
  }
  .dental-template__slot {
    left: calc(var(--dc-pad) + 12px);
    right: calc(var(--dc-pad) + 12px);
    bottom: 12px;
    padding: 14px 14px 14px 18px;
  }
  .dental-template__actions > * {
    flex: 1 1 auto;
  }
  .dental-template__fee-table li {
    flex-wrap: wrap;
  }
  .dental-template__fee-dots {
    display: none;
  }
  .dental-template__fee-table li > span:first-child {
    flex: 1 1 60%;
  }
  .dental-template__footer-cols {
    grid-template-columns: minmax(0, 1fr);
  }
  .dental-template__cta .dental-template__button--big {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dental-template *,
  .dental-template *::before,
  .dental-template *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .dental-template [data-reveal] {
    opacity: 1;
    transform: none;
  }
  .dental-template__ticker ul {
    animation: none;
  }
}

/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
`;export{e as default};