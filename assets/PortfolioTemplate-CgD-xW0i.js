var e=`/*
 * PortfolioTemplate: a whole personal site for an independent designer and
 * developer. Soft lilac paper and ink (or ink and lilac in the dark), one
 * accent colour, Bricolage Grotesque for everything big and IBM Plex Mono
 * for the small labels, real photos.
 * Every class starts with .portfolio-template so nothing leaks into the rest
 * of your page. The page measures itself (container query units), so it
 * fills any width.
 */
@property --pf-lr {
  syntax: '<length>';
  inherits: true;
  initial-value: 0px;
}

.portfolio-template {
  --pf-bg: var(--cg-bg, #efeef2);
  --pf-card: var(--cg-card, #f8f7fa);
  --pf-panel: #e4e2ea;
  --pf-fg: var(--cg-fg, #141218);
  --pf-accent-ink: color-mix(in srgb, var(--pf-accent) 62%, #141218);
  /* Shared typography: --cg-font-display sets headings and large figures, --cg-font-body everything else. */
  --pf-body: var(--cg-font-body, 'Bricolage Grotesque', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif);
  --pf-display: var(
    --cg-font-display,
    var(--cg-font-body, 'Bricolage Grotesque', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif)
  );
  --pf-mono: var(--cg-font-body, 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace);
  --pf-gutter: clamp(18px, 3cqi, 56px);
  --pf-pad: max(var(--pf-gutter), calc((100cqi - 1800px) / 2));
  --pf-space: clamp(96px, 11cqi, 200px);
  --pf-radius: clamp(16px, 1.7cqi, 30px);
  --pf-nav-h: 72px;
  --pf-ease: cubic-bezier(0.2, 0.7, 0.1, 1);
  container-type: inline-size;
  position: relative;
  overflow-x: clip;
  background: var(--pf-bg);
  color: var(--pf-fg);
  font-family: var(--pf-body);
  font-size: 16px;
  line-height: 1.55;
  font-optical-sizing: auto;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.portfolio-template[data-theme='dark'] {
  --pf-bg: var(--cg-bg, #0e0d12);
  --pf-card: var(--cg-card, #18161f);
  --pf-panel: #24212d;
  --pf-fg: var(--cg-fg, #eeecf4);
  --pf-accent-ink: color-mix(in srgb, var(--pf-accent) 78%, #ffffff);
}
/* Colours worked out from the text colour. */
.portfolio-template {
  --pf-muted: var(--cg-muted, color-mix(in srgb, var(--pf-fg) 62%, transparent));
  --pf-faint: color-mix(in srgb, var(--pf-fg) 66%, transparent);
  --pf-line: var(--cg-border, color-mix(in srgb, var(--pf-fg) 12%, transparent));
  --pf-line-strong: color-mix(in srgb, var(--pf-fg) 28%, transparent);
}
.portfolio-template *,
.portfolio-template *::before,
.portfolio-template *::after {
  box-sizing: border-box;
}
:where(.portfolio-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend) {
  margin: 0;
  padding: 0;
}
:where(.portfolio-template) :where(ul, ol) {
  list-style: none;
}
:where(.portfolio-template) :where(h1, h2, h3) {
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
}
:where(.portfolio-template) :where(h1, h2, h3, blockquote, dd),
:where(.portfolio-template) :where(.portfolio-template__name-line, .portfolio-template__sheet a, .portfolio-template__intro, .portfolio-template__row-name, .portfolio-template__process b, .portfolio-template__email > span) {
  font-family: var(--pf-display);
}
:where(.portfolio-template) :where(a) {
  color: inherit;
  text-decoration: none;
}
:where(.portfolio-template) :where(button, input, textarea) {
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
  margin: 0;
}
:where(.portfolio-template) :where(button) {
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
}
:where(.portfolio-template) :where(img) {
  display: block;
  max-width: 100%;
}
.portfolio-template svg {
  display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.portfolio-template :focus-visible {
  outline: 2px solid var(--pf-accent);
  outline-offset: 3px;
}
.portfolio-template ::selection {
  background: var(--pf-accent);
  color: var(--pf-on-accent);
}
.portfolio-template__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.portfolio-template small {
  font-size: inherit;
}

/* Small mono label used above headings. */
.portfolio-template__head > small,
.portfolio-template__about-text > small,
.portfolio-template__lab-head small,
.portfolio-template__words > small,
.portfolio-template__contact-top > small {
  display: block;
  font-family: var(--pf-mono);
  font-size: 12.5px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--pf-muted);
  margin-bottom: clamp(18px, 2cqi, 30px);
}
.portfolio-template em {
  font-style: normal;
  font-weight: 300;
  font-stretch: 100%;
}

/* Reveal on scroll. */
.portfolio-template [data-reveal] {
  opacity: 0;
  translate: 0 26px;
  transition:
    opacity 0.9s var(--pf-ease),
    translate 0.9s var(--pf-ease);
  transition-delay: calc(var(--i, 0) * 90ms);
}
.portfolio-template [data-reveal][data-shown] {
  opacity: 1;
  translate: 0 0;
}

/* ── Buttons and links ─────────────────────────────────── */
.portfolio-template__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 50px;
  padding: 0 24px;
  border-radius: 999px;
  background: var(--pf-fg);
  color: var(--pf-bg);
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  transition:
    background 0.3s,
    color 0.3s,
    scale 0.3s var(--pf-ease);
}
.portfolio-template__button svg {
  width: 15px;
  height: 15px;
}
.portfolio-template__button:hover {
  background: var(--pf-accent);
  color: var(--pf-on-accent);
}
.portfolio-template__button:active {
  scale: 0.97;
}
.portfolio-template__button--ghost {
  background: transparent;
  color: var(--pf-fg);
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);
}
.portfolio-template__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 4px;
  font-size: 15px;
  font-weight: 500;
  box-shadow: inset 0 -1px 0 currentColor;
}
.portfolio-template__link svg {
  width: 13px;
  height: 13px;
  transition: translate 0.35s var(--pf-ease);
}
.portfolio-template__link:hover svg {
  translate: 2px -2px;
}

/* ── Navbar ────────────────────────────────────────────── */
.portfolio-template__nav {
  position: sticky;
  top: 0;
  z-index: 40;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 20px;
  height: var(--pf-nav-h);
  padding: 0 var(--pf-pad);
  transition:
    background 0.4s,
    box-shadow 0.4s;
}
.portfolio-template__nav[data-scrolled],
.portfolio-template__nav[data-open] {
  background: color-mix(in srgb, var(--pf-bg) 84%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(1.3);
  backdrop-filter: blur(16px) saturate(1.3);
  box-shadow: 0 1px 0 var(--pf-line);
}
.portfolio-template__brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  justify-self: start;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.portfolio-template__monogram {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 11px;
  background: var(--pf-fg);
  color: var(--pf-bg);
  font-family: var(--pf-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.02em;
  transition:
    background 0.3s,
    color 0.3s,
    rotate 0.5s var(--pf-ease);
}
.portfolio-template__brand:hover .portfolio-template__monogram {
  background: var(--pf-accent);
  color: var(--pf-on-accent);
  rotate: -8deg;
}
.portfolio-template__nav-links {
  display: flex;
  gap: clamp(14px, 2.2cqi, 36px);
}
.portfolio-template__nav-links a {
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  gap: 4px;
  padding: 6px 0;
  font-size: 15px;
  font-weight: 500;
}
.portfolio-template__nav-links small,
.portfolio-template__sheet small {
  font-family: var(--pf-mono);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0;
  color: var(--pf-faint);
}
.portfolio-template__nav-links a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 2px;
  height: 1px;
  background: currentColor;
  scale: 0 1;
  transform-origin: right;
  transition: scale 0.45s var(--pf-ease);
}
.portfolio-template__nav-links a:hover::after {
  scale: 1 1;
  transform-origin: left;
}
.portfolio-template__nav-end {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 18px;
}
.portfolio-template__clock {
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
  white-space: nowrap;
}
.portfolio-template__clock b {
  font-weight: 500;
  color: var(--pf-fg);
  font-variant-numeric: tabular-nums;
}
.portfolio-template__status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  transition:
    background 0.3s,
    color 0.3s;
}
.portfolio-template__status:hover {
  background: var(--pf-fg);
  color: var(--pf-bg);
}
.portfolio-template__status i {
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--pf-accent);
}
.portfolio-template__status i::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--pf-accent);
  animation: pf-ping 2.2s var(--pf-ease) infinite;
}
@keyframes pf-ping {
  from {
    opacity: 0.7;
    scale: 1;
  }
  to {
    opacity: 0;
    scale: 3.2;
  }
}
.portfolio-template__burger {
  display: none;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);
}
.portfolio-template__burger > span:first-child {
  position: relative;
  width: 16px;
  height: 8px;
}
.portfolio-template__burger > span:first-child::before,
.portfolio-template__burger > span:first-child::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 1.5px;
  border-radius: 2px;
  background: currentColor;
  transition:
    translate 0.35s var(--pf-ease),
    rotate 0.35s var(--pf-ease);
}
.portfolio-template__burger > span:first-child::before {
  top: 0;
}
.portfolio-template__burger > span:first-child::after {
  bottom: 0;
}
.portfolio-template__nav[data-open] .portfolio-template__burger > span:first-child::before {
  translate: 0 3.25px;
  rotate: 45deg;
}
.portfolio-template__nav[data-open] .portfolio-template__burger > span:first-child::after {
  translate: 0 -3.25px;
  rotate: -45deg;
}
.portfolio-template__sheet {
  position: fixed;
  inset: var(--pf-nav-h) 0 0;
  z-index: 39;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px var(--pf-pad) 36px;
  background: var(--pf-bg);
}
.portfolio-template__sheet[hidden] {
  display: none;
}
.portfolio-template__sheet li {
  border-bottom: 1px solid var(--pf-line);
  animation: pf-sheet-in 0.6s var(--pf-ease) both;
  animation-delay: calc(var(--i) * 60ms);
}
.portfolio-template__sheet a {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px 0;
  font-size: clamp(36px, 11cqi, 56px);
  font-weight: 600;
  font-stretch: 85%;
  line-height: 1;
  letter-spacing: -0.03em;
}
.portfolio-template__sheet-mail {
  font-family: var(--pf-mono);
  font-size: 14px;
  text-align: left;
  color: var(--pf-muted);
}
@keyframes pf-sheet-in {
  from {
    opacity: 0;
    translate: 0 20px;
  }
}

/* ── Hero ──────────────────────────────────────────────── */
.portfolio-template__hero {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(28px, 3.4cqi, 56px);
  min-height: calc(min(100svh, 1040px) - var(--pf-nav-h));
  padding: clamp(18px, 2.4cqi, 40px) var(--pf-pad) 0;
}
.portfolio-template__hero::before {
  content: '';
  position: absolute;
  top: -30%;
  right: -10%;
  width: 60cqi;
  height: 60cqi;
  pointer-events: none;
  background: var(--cg-decoration, radial-gradient(closest-side, color-mix(in srgb, var(--pf-accent) 28%, transparent), transparent));
}
.portfolio-template__hero-meta {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--pf-line);
  font-family: var(--pf-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--pf-muted);
  animation: pf-fade 1s var(--pf-ease) 0.6s both;
}
.portfolio-template__hero-meta span:nth-child(2) {
  text-align: center;
}
.portfolio-template__hero-meta span:nth-child(3) {
  text-align: right;
}
@keyframes pf-fade {
  from {
    opacity: 0;
    translate: 0 14px;
  }
}
.portfolio-template__stage {
  position: relative;
}

/* The big name: one line, sized by script to fill its box. */
.portfolio-template__name {
  position: relative;
  width: 100%;
}
.portfolio-template__name-line {
  display: flex;
  width: max-content;
  padding: 0.05em 0.02em 0.24em 0;
  margin: -0.05em 0 -0.06em;
  overflow: hidden;
  white-space: nowrap;
  font-size: var(--pf-name-size, 18cqi);
  font-weight: 700;
  font-stretch: 78%;
  font-variation-settings: 'opsz' 96;
  line-height: 0.84;
  letter-spacing: -0.045em;
}
.portfolio-template__name-line > span {
  display: inline-block;
  animation: pf-rise 1.15s var(--pf-ease) both;
  animation-delay: calc(var(--i) * 50ms + 120ms);
}
@keyframes pf-rise {
  from {
    translate: 0 110%;
  }
}

/* The lens: the portrait shows through a circle that drifts or follows the mouse. */
.portfolio-template__lens {
  --pf-lr: clamp(64px, 10cqi, 190px);
  position: absolute;
  inset: 0;
  pointer-events: none;
  clip-path: circle(var(--pf-lr) at var(--pf-lx, 66%) var(--pf-ly, 50%));
  transition: --pf-lr 0.6s var(--pf-ease);
  animation: pf-lens-in 1.4s var(--pf-ease) 0.9s both;
}
.portfolio-template__lens[data-near] {
  --pf-lr: clamp(80px, 13cqi, 250px);
}
@keyframes pf-lens-in {
  from {
    opacity: 0;
  }
}
.portfolio-template__lens > img {
  position: absolute;
  left: var(--pf-lx, 66%);
  top: var(--pf-ly, 50%);
  width: calc(var(--pf-lr) * 2.3);
  height: calc(var(--pf-lr) * 2.3);
  max-width: none;
  translate: -50% -50%;
  object-fit: cover;
  object-position: 50% 30%;
  filter: saturate(0.85) contrast(1.05);
}
.portfolio-template__lens::after {
  content: '';
  position: absolute;
  left: var(--pf-lx, 66%);
  top: var(--pf-ly, 50%);
  width: calc(var(--pf-lr) * 2);
  height: calc(var(--pf-lr) * 2);
  translate: -50% -50%;
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px var(--pf-accent);
}
.portfolio-template__name--lens {
  position: absolute;
  inset: 0;
}
.portfolio-template__name--lens .portfolio-template__name-line {
  color: transparent;
  -webkit-text-stroke: max(1px, 0.008em) rgb(255 255 255 / 0.9);
}

.portfolio-template__hero-foot {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: end;
  gap: clamp(20px, 2.4cqi, 40px);
  animation: pf-fade 1s var(--pf-ease) 0.8s both;
}
.portfolio-template__intro {
  grid-column: span 6;
  max-width: 24ch;
  font-size: clamp(26px, 2.7cqi, 48px);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.025em;
}
.portfolio-template__word {
  display: inline-grid;
  vertical-align: bottom;
  padding: 0 0.2em;
  border-radius: 0.2em;
  background: var(--pf-accent);
  color: var(--pf-on-accent);
  overflow: hidden;
}
.portfolio-template__word > span {
  grid-area: 1 / 1;
  text-align: center;
  opacity: 0;
  translate: 0 70%;
  transition:
    opacity 0.5s var(--pf-ease),
    translate 0.6s var(--pf-ease);
}
.portfolio-template__word > span[data-on] {
  opacity: 1;
  translate: 0 0;
}
.portfolio-template__now-card {
  grid-column: span 3;
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 12px 16px 12px 12px;
  border-radius: 18px;
  background: var(--pf-card);
  box-shadow: 0 0 0 1px var(--pf-line);
  font-size: 14px;
  line-height: 1.4;
}
.portfolio-template__now-card img {
  width: 56px;
  height: 56px;
  flex: none;
  border-radius: 12px;
  object-fit: cover;
}
.portfolio-template__now-card small {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--pf-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--pf-muted);
}
.portfolio-template__now-card small::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--pf-accent);
}
.portfolio-template__hero-actions {
  grid-column: span 3;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}
.portfolio-template__clients {
  position: relative;
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.6cqi, 48px);
  padding: 22px 0;
  border-top: 1px solid var(--pf-line);
  animation: pf-fade 1s var(--pf-ease) 1s both;
}
.portfolio-template__clients > span {
  flex: none;
  font-family: var(--pf-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--pf-muted);
}
.portfolio-template__clients ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  flex: 1;
  gap: 10px clamp(16px, 2.4cqi, 40px);
}
.portfolio-template__clients li {
  font-size: clamp(16px, 1.4cqi, 22px);
  font-weight: 600;
  font-stretch: 85%;
  letter-spacing: -0.02em;
  color: var(--pf-faint);
  transition: color 0.3s;
}
.portfolio-template__clients li:hover {
  color: var(--pf-fg);
}

/* ── Section heads ─────────────────────────────────────── */
.portfolio-template__head {
  margin-bottom: clamp(40px, 5cqi, 88px);
}
.portfolio-template__head h2,
.portfolio-template__index-head h2,
.portfolio-template__lab-head h2 {
  max-width: 18ch;
  font-size: clamp(40px, 6.2cqi, 116px);
  font-weight: 600;
  font-stretch: 84%;
  line-height: 0.94;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

/* ── Case studies ──────────────────────────────────────── */
.portfolio-template__cases {
  padding: var(--pf-space) var(--pf-pad) 0;
}
.portfolio-template__stack {
  display: grid;
  gap: clamp(20px, 3cqi, 48px);
}
.portfolio-template__case {
  --pf-cover: 0;
  position: sticky;
  top: calc(var(--pf-nav-h) + 12px + var(--i) * 14px);
}
.portfolio-template__case article {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  height: min(calc(100svh - var(--pf-nav-h) - 72px), clamp(540px, 46cqi, 780px));
  min-height: 520px;
  border-radius: var(--pf-radius);
  overflow: hidden;
  background: var(--pf-card);
  box-shadow:
    0 0 0 1px var(--pf-line),
    0 -18px 50px -30px rgb(0 0 0 / 0.35);
  transform-origin: 50% 0;
  scale: calc(1 - var(--pf-cover) * 0.07);
}
.portfolio-template__case article::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: #000;
  opacity: calc(var(--pf-cover) * 0.4);
}
.portfolio-template__case-text {
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 1.6cqi, 26px);
  padding: clamp(24px, 3cqi, 56px);
  min-width: 0;
}
.portfolio-template__case-top {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  font-family: var(--pf-mono);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--pf-muted);
}
.portfolio-template__case h3 {
  margin-top: auto;
  font-size: clamp(30px, 3.4cqi, 64px);
  font-weight: 600;
  font-stretch: 86%;
  line-height: 0.98;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.portfolio-template__case h3 small {
  display: block;
  margin-bottom: 12px;
  font-family: var(--pf-mono);
  font-size: 13px;
  font-weight: 500;
  font-stretch: 100%;
  letter-spacing: 0.02em;
  color: var(--pf-accent-ink);
}
.portfolio-template__case-text > p {
  max-width: 46ch;
  color: var(--pf-muted);
  font-size: clamp(15px, 1.1cqi, 18px);
}
.portfolio-template__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid var(--pf-line);
}
.portfolio-template__stats div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 4px;
}
.portfolio-template__stats dd {
  font-size: clamp(26px, 2.4cqi, 44px);
  font-weight: 600;
  font-stretch: 84%;
  line-height: 1;
  letter-spacing: -0.03em;
}
.portfolio-template__stats dt {
  font-family: var(--pf-mono);
  font-size: 11.5px;
  line-height: 1.35;
  color: var(--pf-muted);
}
.portfolio-template__case-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}
.portfolio-template__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.portfolio-template__tags li,
.portfolio-template__tools li {
  padding: 5px 11px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);
  font-family: var(--pf-mono);
  font-size: 11.5px;
  color: var(--pf-muted);
}
.portfolio-template__case-photo {
  position: relative;
  overflow: hidden;
  margin: 10px 10px 10px 0;
  border-radius: calc(var(--pf-radius) - 6px);
  background: var(--pf-panel);
}
.portfolio-template__case-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  scale: calc(1.02 + var(--pf-cover) * 0.08);
  transition: scale 1.2s var(--pf-ease);
}
.portfolio-template__case-photo figcaption {
  position: absolute;
  left: 14px;
  bottom: 14px;
  padding: 7px 13px;
  border-radius: 999px;
  background: rgb(20 18 24 / 0.55);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  color: #fff;
  font-family: var(--pf-mono);
  font-size: 11.5px;
}

/* ── Work index ────────────────────────────────────────── */
.portfolio-template__index {
  padding: var(--pf-space) var(--pf-pad) 0;
}
.portfolio-template__index-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: clamp(28px, 3.4cqi, 56px);
}
.portfolio-template__index-head sup {
  font-family: var(--pf-mono);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0;
  vertical-align: top;
  color: var(--pf-accent-ink);
}
.portfolio-template__filters,
.portfolio-template__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.portfolio-template__filters button,
.portfolio-template__chips button {
  height: 38px;
  padding: 0 16px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);
  font-size: 14px;
  font-weight: 500;
  transition:
    background 0.25s,
    color 0.25s,
    box-shadow 0.25s;
}
.portfolio-template__filters button:hover,
.portfolio-template__chips button:hover {
  box-shadow: inset 0 0 0 1px var(--pf-fg);
}
.portfolio-template__filters button[aria-pressed='true'],
.portfolio-template__chips button[aria-pressed='true'] {
  background: var(--pf-fg);
  color: var(--pf-bg);
  box-shadow: none;
}
.portfolio-template__rows {
  position: relative;
}
.portfolio-template__rows > ul {
  border-top: 1px solid var(--pf-line);
}
.portfolio-template__row {
  position: relative;
  border-bottom: 1px solid var(--pf-line);
}
.portfolio-template__row > button {
  position: relative;
  display: grid;
  grid-template-columns: 90px minmax(0, 1.7fr) minmax(0, 1fr) minmax(0, 1fr) 28px;
  align-items: center;
  gap: 20px;
  width: 100%;
  padding: clamp(18px, 1.9cqi, 30px) 0;
  text-align: left;
  isolation: isolate;
}
.portfolio-template__row > button::before {
  content: '';
  position: absolute;
  inset: 0 calc(var(--pf-gutter) * -0.5);
  z-index: -1;
  border-radius: 14px;
  background: var(--pf-accent);
  scale: 1 0;
  transform-origin: 50% 100%;
  transition: scale 0.5s var(--pf-ease);
}
.portfolio-template__row-year,
.portfolio-template__row-kind,
.portfolio-template__row-role {
  font-family: var(--pf-mono);
  font-size: 12.5px;
  color: var(--pf-muted);
  transition: color 0.3s;
}
.portfolio-template__row-name {
  font-size: clamp(28px, 3.4cqi, 60px);
  font-weight: 600;
  font-stretch: 84%;
  line-height: 1;
  letter-spacing: -0.035em;
  transition: translate 0.5s var(--pf-ease);
}
.portfolio-template__row-thumb {
  display: none;
  width: 64px;
  height: 48px;
  border-radius: 8px;
  object-fit: cover;
}
.portfolio-template__row-plus {
  position: relative;
  width: 18px;
  height: 18px;
  justify-self: end;
  transition: rotate 0.45s var(--pf-ease);
}
.portfolio-template__row-plus::before,
.portfolio-template__row-plus::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1.5px;
  margin-top: -0.75px;
  background: currentColor;
}
.portfolio-template__row-plus::after {
  rotate: 90deg;
}
.portfolio-template__row[data-open] .portfolio-template__row-plus {
  rotate: 45deg;
}
.portfolio-template__row-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.6s var(--pf-ease);
}
.portfolio-template__row-body > div {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: end;
  gap: clamp(20px, 3cqi, 56px);
  min-height: 0;
  overflow: hidden;
}
.portfolio-template__row-body img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 14px;
}
.portfolio-template__row-body p {
  max-width: 40ch;
  margin-bottom: 18px;
  font-size: clamp(18px, 1.5cqi, 24px);
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.portfolio-template__row[data-open] .portfolio-template__row-body {
  grid-template-rows: 1fr;
}
.portfolio-template__row[data-open] .portfolio-template__row-body > div {
  padding-bottom: clamp(20px, 2.4cqi, 36px);
}
.portfolio-template__follow {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 3;
  width: clamp(220px, 21cqi, 380px);
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 14px;
  pointer-events: none;
  translate: calc(var(--pf-fx, 50%) - 50%) calc(var(--pf-fy, 0px) - 50%);
  scale: 0.4;
  opacity: 0;
  rotate: -4deg;
  box-shadow: 0 30px 60px -24px rgb(0 0 0 / 0.45);
  transition:
    translate 0.55s var(--pf-ease),
    scale 0.45s var(--pf-ease),
    opacity 0.3s,
    rotate 0.6s var(--pf-ease);
}
.portfolio-template__follow[data-on] {
  scale: 1;
  opacity: 1;
  rotate: 0deg;
}
.portfolio-template__follow img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  scale: 1.1;
  transition:
    opacity 0.35s,
    scale 0.6s var(--pf-ease);
}
.portfolio-template__follow img[data-on] {
  opacity: 1;
  scale: 1;
}
@media (hover: hover) and (pointer: fine) {
  .portfolio-template__row:not([data-open]) > button:hover::before {
    scale: 1 1;
  }
  .portfolio-template__row:not([data-open]) > button:hover {
    color: var(--pf-on-accent);
  }
  .portfolio-template__row:not([data-open]) > button:hover span {
    color: inherit;
  }
  .portfolio-template__row:not([data-open]) > button:hover .portfolio-template__row-name {
    translate: 14px 0;
  }
}
@media (hover: none), (pointer: coarse) {
  .portfolio-template__follow {
    display: none;
  }
  .portfolio-template__row > button {
    grid-template-columns: 64px minmax(0, 1fr) 64px 24px;
  }
  .portfolio-template__row-kind,
  .portfolio-template__row-role {
    display: none;
  }
  .portfolio-template__row-thumb {
    display: block;
  }
}

/* ── About ─────────────────────────────────────────────── */
.portfolio-template__about {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(32px, 6cqi, 120px);
  padding: var(--pf-space) var(--pf-pad) 0;
}
.portfolio-template__desk {
  position: relative;
  border-radius: var(--pf-radius);
  overflow: hidden;
  background: var(--pf-panel);
}
.portfolio-template__desk > img {
  width: 100%;
  aspect-ratio: 4 / 4.4;
  object-fit: cover;
}
.portfolio-template__pin {
  position: absolute;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  translate: -50% -50%;
  border-radius: 50%;
  background: var(--pf-accent);
  color: var(--pf-on-accent);
  font-family: var(--pf-mono);
  font-size: 12px;
  font-weight: 500;
  box-shadow: 0 6px 20px -6px rgb(0 0 0 / 0.5);
  transition:
    scale 0.35s var(--pf-ease),
    background 0.3s,
    color 0.3s;
}
.portfolio-template__pin::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  box-shadow: 0 0 0 1.5px var(--pf-accent);
  opacity: 0;
  animation: pf-pin 2.4s var(--pf-ease) infinite;
}
.portfolio-template__pin[aria-pressed='true'] {
  background: #fff;
  color: #141218;
  scale: 1.15;
}
@keyframes pf-pin {
  0% {
    opacity: 0.9;
    scale: 0.7;
  }
  100% {
    opacity: 0;
    scale: 1.5;
  }
}
.portfolio-template__desk figcaption {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  padding: 14px 18px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--pf-card) 88%, transparent);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  font-size: 15px;
  line-height: 1.4;
  color: var(--pf-muted);
}
.portfolio-template__desk figcaption b {
  display: block;
  margin-bottom: 2px;
  font-weight: 600;
  color: var(--pf-fg);
}
.portfolio-template__about-text h2 {
  font-size: clamp(32px, 3.8cqi, 70px);
  font-weight: 600;
  font-stretch: 88%;
  line-height: 1.02;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.portfolio-template__about-text > p {
  max-width: 52ch;
  margin-top: clamp(20px, 2cqi, 32px);
  font-size: clamp(16px, 1.2cqi, 19px);
  color: var(--pf-muted);
}
.portfolio-template__facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: clamp(28px, 3cqi, 48px);
  padding-top: 20px;
  border-top: 1px solid var(--pf-line);
}
.portfolio-template__facts div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 4px;
}
.portfolio-template__facts dd {
  font-size: clamp(22px, 2cqi, 36px);
  font-weight: 600;
  font-stretch: 84%;
  line-height: 1.05;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
}
.portfolio-template__facts dt {
  font-family: var(--pf-mono);
  font-size: 11.5px;
  color: var(--pf-muted);
}
.portfolio-template__now {
  margin-top: clamp(24px, 2.6cqi, 40px);
}
.portfolio-template__now li {
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--pf-line);
  font-size: 15px;
}
.portfolio-template__now span {
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
  padding-top: 2px;
}

/* ── Services ──────────────────────────────────────────── */
.portfolio-template__services {
  padding: var(--pf-space) var(--pf-pad) 0;
}
.portfolio-template__offers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(12px, 1.2cqi, 20px);
}
.portfolio-template__offers > li {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: clamp(22px, 2.4cqi, 40px);
  border-radius: var(--pf-radius);
  background: var(--pf-card);
  box-shadow: 0 0 0 1px var(--pf-line);
}
.portfolio-template__offer-n {
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-accent-ink);
}
.portfolio-template__offers h3 {
  font-size: clamp(26px, 2.4cqi, 42px);
  font-weight: 600;
  font-stretch: 86%;
  line-height: 1;
  letter-spacing: -0.03em;
}
.portfolio-template__offers p {
  color: var(--pf-muted);
}
.portfolio-template__offers ul {
  display: grid;
  gap: 8px;
  margin-bottom: auto;
  padding: 18px 0 8px;
  border-top: 1px solid var(--pf-line);
}
.portfolio-template__offers ul li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
}
.portfolio-template__offers ul li::before {
  content: '';
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 2px;
  background: var(--pf-accent);
}
.portfolio-template__offer-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
  padding-top: 18px;
  border-top: 1px solid var(--pf-line);
}
.portfolio-template__offer-foot > span {
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
}
.portfolio-template__offer-foot b {
  display: block;
  font-family: var(--pf-display);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--pf-fg);
}
.portfolio-template__offer-foot button {
  height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);
  font-size: 14px;
  font-weight: 500;
  transition:
    background 0.3s,
    color 0.3s,
    box-shadow 0.3s;
}
.portfolio-template__offer-foot button:hover {
  background: var(--pf-fg);
  color: var(--pf-bg);
  box-shadow: none;
}
.portfolio-template__process {
  --pf-p: 0;
  margin-top: clamp(64px, 7cqi, 120px);
}
.portfolio-template__process h3 {
  margin-bottom: 24px;
  font-family: var(--pf-mono);
  font-size: 12.5px;
  font-weight: 400;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--pf-muted);
}
.portfolio-template__process ol {
  --pf-col-gap: clamp(16px, 2cqi, 36px);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--pf-col-gap);
}
.portfolio-template__process ol li {
  --pf-fill: clamp(0, calc((var(--pf-p) - 0.25) / 0.3 * 4 - var(--i)), 1);
  position: relative;
  padding-top: 26px;
  opacity: clamp(0.3, calc(0.3 + var(--pf-fill) * 1.4), 1);
}
.portfolio-template__process ol li::before,
.portfolio-template__process ol li::after {
  content: '';
  position: absolute;
  left: 0;
  right: calc(var(--pf-col-gap) * -1);
  top: 0;
  height: 2px;
  background: var(--pf-line);
}
.portfolio-template__process ol li:last-child::before,
.portfolio-template__process ol li:last-child::after {
  right: 0;
}
.portfolio-template__process ol li::after {
  background: var(--pf-accent);
  scale: var(--pf-fill) 1;
  transform-origin: left;
}
.portfolio-template__process small {
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
}
.portfolio-template__process b {
  display: block;
  margin: 6px 0 8px;
  font-size: clamp(26px, 2.4cqi, 42px);
  font-weight: 600;
  font-stretch: 84%;
  line-height: 1;
  letter-spacing: -0.03em;
}
.portfolio-template__process p {
  max-width: 30ch;
  color: var(--pf-muted);
  font-size: 15px;
}
.portfolio-template__tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: clamp(40px, 4cqi, 64px);
}

/* ── Lab ───────────────────────────────────────────────── */
.portfolio-template__lab {
  padding: var(--pf-space) 0 0;
}
.portfolio-template__lab-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 0 var(--pf-pad);
  margin-bottom: clamp(28px, 3.4cqi, 56px);
}
.portfolio-template__lab-nav {
  display: flex;
  gap: 8px;
}
.portfolio-template__lab-nav button {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);
  transition:
    background 0.3s,
    color 0.3s,
    opacity 0.3s;
}
.portfolio-template__lab-nav button:hover:not(:is(:disabled, [aria-disabled='true'])) {
  background: var(--pf-fg);
  color: var(--pf-bg);
}
.portfolio-template__lab-nav button:is(:disabled, [aria-disabled='true']) {
  opacity: 0.3;
  cursor: default;
}
.portfolio-template__lab-nav svg {
  width: 18px;
  height: 18px;
}
.portfolio-template__rail {
  display: flex;
  gap: 16px;
  padding: 0 var(--pf-pad);
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--pf-pad);
  scrollbar-width: none;
  overscroll-behavior-x: contain;
  cursor: grab;
}
.portfolio-template__rail::-webkit-scrollbar {
  display: none;
}
.portfolio-template__rail[data-dragging] {
  cursor: grabbing;
  scroll-snap-type: none;
  user-select: none;
}
.portfolio-template__rail > li {
  flex: 0 0 clamp(250px, 25cqi, 440px);
  scroll-snap-align: start;
}
.portfolio-template__rail figure > img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: var(--pf-radius);
  background: var(--pf-panel);
  transition: border-radius 0.5s var(--pf-ease);
}
.portfolio-template__rail figure:hover > img {
  border-radius: calc(var(--pf-radius) * 2.4);
}
.portfolio-template__rail figcaption {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 4px 0;
}
.portfolio-template__rail figcaption b {
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.02em;
}
.portfolio-template__rail figcaption span {
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
}
.portfolio-template__rail-bar {
  height: 2px;
  margin: clamp(24px, 2.6cqi, 40px) var(--pf-pad) 0;
  background: var(--pf-line);
  overflow: hidden;
}
.portfolio-template__rail-bar span {
  display: block;
  height: 100%;
  background: var(--pf-fg);
  scale: calc(0.16 + var(--pf-rail) * 0.84) 1;
  transform-origin: left;
  transition: scale 0.2s;
}

/* ── Kind words (an inverted band in both themes) ──────── */
.portfolio-template__words {
  --pf-muted: color-mix(in srgb, var(--pf-bg) 62%, transparent);
  margin-top: var(--pf-space);
  padding: var(--pf-space) var(--pf-pad);
  background: var(--pf-fg);
  color: var(--pf-bg);
}
.portfolio-template__words {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  grid-template-rows: auto 1fr;
  column-gap: clamp(32px, 5cqi, 96px);
}
.portfolio-template__words > small {
  grid-column: 1;
  grid-row: 1;
}
.portfolio-template__quotes {
  display: grid;
  grid-column: 2;
  grid-row: 1 / span 2;
}
.portfolio-template__quote-nav {
  grid-column: 1;
  grid-row: 2;
  align-self: end;
}
.portfolio-template__quotes figure {
  grid-area: 1 / 1;
  opacity: 0;
  visibility: hidden;
  translate: 0 18px;
  transition:
    opacity 0.7s var(--pf-ease),
    translate 0.8s var(--pf-ease),
    visibility 0.7s;
}
.portfolio-template__quotes figure[data-on] {
  opacity: 1;
  visibility: visible;
  translate: 0 0;
}
.portfolio-template__quotes blockquote p {
  max-width: 24ch;
  font-size: clamp(28px, 4.2cqi, 80px);
  font-weight: 500;
  font-stretch: 90%;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.portfolio-template__quotes figcaption {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: clamp(28px, 3cqi, 48px);
  font-family: var(--pf-mono);
  font-size: 13px;
  color: var(--pf-muted);
}
.portfolio-template__quotes figcaption img {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
}
.portfolio-template__quotes figcaption b {
  display: block;
  font-family: var(--pf-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--pf-bg);
}
.portfolio-template__quote-nav {
  display: flex;
  gap: 8px;
  margin-top: clamp(32px, 3.4cqi, 56px);
}
.portfolio-template__quote-nav button {
  display: flex;
  align-items: center;
  width: 72px;
  height: 24px;
}
.portfolio-template__quote-nav span {
  position: relative;
  display: block;
  width: 100%;
  height: 2px;
  overflow: hidden;
  background: color-mix(in srgb, var(--pf-bg) 22%, transparent);
}
.portfolio-template__quote-nav button[aria-pressed='true'] span::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--pf-accent);
  transform-origin: left;
  animation: pf-fill 7s linear both;
}
.portfolio-template__quote-nav[data-paused] span::after {
  animation-play-state: paused;
}
@keyframes pf-fill {
  from {
    scale: 0 1;
  }
}

/* ── Recognition + writing ─────────────────────────────── */
.portfolio-template__notes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(40px, 6cqi, 120px);
  padding: var(--pf-space) var(--pf-pad) 0;
}
.portfolio-template__notes h2 {
  margin-bottom: 18px;
  font-size: clamp(28px, 2.4cqi, 44px);
  font-weight: 600;
  font-stretch: 86%;
  letter-spacing: -0.03em;
}
.portfolio-template__awards,
.portfolio-template__posts {
  border-top: 1px solid var(--pf-line);
}
.portfolio-template__awards li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr) auto;
  gap: 16px;
  align-items: baseline;
  padding: 16px 0;
  border-bottom: 1px solid var(--pf-line);
}
.portfolio-template__awards b {
  font-weight: 600;
}
.portfolio-template__awards span {
  color: var(--pf-muted);
  font-size: 15px;
}
.portfolio-template__awards small,
.portfolio-template__posts small {
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
}
.portfolio-template__posts a {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 16px;
  gap: 16px;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid var(--pf-line);
}
.portfolio-template__posts span {
  font-size: 17px;
  font-weight: 500;
  transition: translate 0.45s var(--pf-ease);
}
.portfolio-template__posts svg {
  width: 14px;
  height: 14px;
  color: var(--pf-muted);
  transition:
    translate 0.45s var(--pf-ease),
    color 0.3s;
}
.portfolio-template__posts a:hover span {
  translate: 8px 0;
}
.portfolio-template__posts a:hover svg {
  translate: 2px -2px;
  color: var(--pf-accent-ink);
}

/* ── Contact ───────────────────────────────────────────── */
.portfolio-template__contact {
  padding: var(--pf-space) var(--pf-pad) clamp(64px, 7cqi, 120px);
}
.portfolio-template__contact-top h2 {
  font-size: clamp(52px, 9.4cqi, 190px);
  font-weight: 700;
  font-stretch: 78%;
  line-height: 0.88;
  letter-spacing: -0.05em;
}
.portfolio-template__contact-top h2 em {
  display: block;
  color: var(--pf-accent-ink);
}
.portfolio-template__email {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  margin-top: clamp(32px, 4cqi, 64px);
  padding: clamp(18px, 2cqi, 30px) 0;
  border-top: 1px solid var(--pf-line);
  border-bottom: 1px solid var(--pf-line);
  text-align: left;
}
.portfolio-template__email > span {
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: clamp(24px, 3.6cqi, 66px);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.035em;
  transition:
    translate 0.5s var(--pf-ease),
    color 0.3s;
}
.portfolio-template__email:hover > span {
  translate: 12px 0;
  color: var(--pf-accent-ink);
}
.portfolio-template__email small {
  flex: none;
  padding: 8px 14px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--pf-line-strong);
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
}
.portfolio-template__contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(20px, 3cqi, 56px);
  margin-top: clamp(32px, 4cqi, 64px);
}
.portfolio-template__calendar h3 {
  margin-bottom: 14px;
  font-family: var(--pf-mono);
  font-size: 12.5px;
  font-weight: 400;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--pf-muted);
}
.portfolio-template__calendar ol {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 6px;
  min-height: 112px;
}
.portfolio-template__calendar li {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-family: var(--pf-mono);
  font-size: 11.5px;
  color: var(--pf-muted);
}
.portfolio-template__calendar li > span {
  color: var(--pf-fg);
  white-space: nowrap;
}
.portfolio-template__calendar li i {
  height: 64px;
  border-radius: 10px;
  background-color: var(--pf-panel);
}
.portfolio-template__calendar li[data-room='booked'] i {
  background-image: var(--cg-decoration, repeating-linear-gradient(-45deg, var(--pf-line-strong) 0 1px, transparent 1px 7px));
}
.portfolio-template__calendar li[data-room='few'] i {
  background-color: color-mix(in srgb, var(--pf-accent) 45%, var(--pf-panel));
}
.portfolio-template__calendar li[data-room='open'] i {
  background-color: var(--pf-accent);
}
.portfolio-template__city {
  position: relative;
  margin-top: 16px;
  border-radius: var(--pf-radius);
  overflow: hidden;
  background: var(--pf-panel);
}
.portfolio-template__city img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}
.portfolio-template__city figcaption {
  position: absolute;
  left: 14px;
  bottom: 14px;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgb(20 18 24 / 0.55);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  color: #fff;
  font-family: var(--pf-mono);
  font-size: 12px;
}
.portfolio-template__form {
  display: grid;
  align-content: start;
  gap: 24px;
  padding: clamp(22px, 2.6cqi, 44px);
  border-radius: var(--pf-radius);
  background: var(--pf-card);
  box-shadow: 0 0 0 1px var(--pf-line);
}
.portfolio-template__form fieldset {
  border: 0;
  min-width: 0;
}
.portfolio-template__form legend,
.portfolio-template__form label > span {
  display: block;
  margin-bottom: 10px;
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
}
.portfolio-template__form label > span {
  margin-bottom: 2px;
}
.portfolio-template__fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}
.portfolio-template__form input,
.portfolio-template__form textarea {
  display: block;
  width: 100%;
  padding: 10px 0;
  border: 0;
  border-bottom: 1px solid var(--pf-line-strong);
  border-radius: 0;
  background: transparent;
  font-size: 18px;
  outline: none;
  transition: border-color 0.3s;
}
.portfolio-template__form textarea {
  resize: vertical;
  min-height: 96px;
}
.portfolio-template__form input:focus,
.portfolio-template__form textarea:focus {
  border-bottom-color: var(--pf-accent);
}
.portfolio-template__form ::placeholder {
  color: var(--pf-faint);
}
.portfolio-template__form .portfolio-template__button {
  justify-self: start;
}
.portfolio-template__sent {
  min-height: 1.5em;
  font-family: var(--pf-mono);
  font-size: 13px;
  color: var(--pf-accent-ink);
}

/* ── Footer ────────────────────────────────────────────── */
.portfolio-template__footer {
  padding: clamp(40px, 5cqi, 80px) var(--pf-pad) 28px;
  border-top: 1px solid var(--pf-line);
}
.portfolio-template__footer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.portfolio-template__footer-row ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}
.portfolio-template__footer-row a {
  font-size: 15px;
  font-weight: 500;
}
.portfolio-template__footer-row ul a:hover {
  color: var(--pf-accent-ink);
}
.portfolio-template__top {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.portfolio-template__top svg {
  width: 14px;
  height: 14px;
  transition: translate 0.4s var(--pf-ease);
}
.portfolio-template__top:hover svg {
  translate: 0 -3px;
}
.portfolio-template__footer-name {
  margin-top: clamp(40px, 6cqi, 110px);
}
.portfolio-template [data-reveal].portfolio-template__footer-name {
  opacity: 1;
  translate: none;
}
.portfolio-template__name--footer .portfolio-template__name-line > span {
  animation: none;
  translate: 0 110%;
  transition: translate 1.1s var(--pf-ease);
  transition-delay: calc(var(--i) * 45ms);
}
.portfolio-template__footer-name[data-shown] .portfolio-template__name-line > span {
  translate: 0 0;
}
.portfolio-template__legal {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  margin-top: 24px;
  font-family: var(--pf-mono);
  font-size: 12px;
  color: var(--pf-muted);
}

/* ── Widths ────────────────────────────────────────────── */
@container (max-width: 1180px) {
  .portfolio-template__clock {
    display: none;
  }
  .portfolio-template__intro {
    grid-column: span 12;
  }
  .portfolio-template__now-card {
    grid-column: span 6;
  }
  .portfolio-template__hero-actions {
    grid-column: span 6;
  }
  .portfolio-template__facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .portfolio-template__row > button {
    grid-template-columns: 70px minmax(0, 1.6fr) minmax(0, 1fr) 28px;
  }
  .portfolio-template__row-role {
    display: none;
  }
}
@container (max-width: 900px) {
  .portfolio-template {
    --pf-nav-h: 64px;
  }
  .portfolio-template__nav {
    grid-template-columns: 1fr auto;
  }
  .portfolio-template__nav-links {
    display: none;
  }
  .portfolio-template__burger {
    display: grid;
  }
  .portfolio-template__hero-meta {
    grid-template-columns: 1fr 1fr;
  }
  .portfolio-template__hero-meta span:nth-child(2) {
    text-align: right;
  }
  .portfolio-template__hero-meta span:nth-child(3) {
    display: none;
  }
  .portfolio-template__now-card,
  .portfolio-template__hero-actions {
    grid-column: span 12;
  }
  .portfolio-template__hero-actions {
    justify-content: flex-start;
  }
  .portfolio-template__clients {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .portfolio-template__clients ul {
    justify-content: flex-start;
  }
  .portfolio-template__case {
    position: relative;
    top: 0;
  }
  .portfolio-template__case article {
    grid-template-columns: 1fr;
    height: auto;
    min-height: 0;
    scale: none;
  }
  .portfolio-template__case article::after {
    display: none;
  }
  .portfolio-template__case-photo {
    order: -1;
    aspect-ratio: 16 / 11;
    margin: 8px 8px 0;
  }
  .portfolio-template__case h3 {
    margin-top: 8px;
  }
  .portfolio-template__row-kind {
    display: none;
  }
  .portfolio-template__row > button {
    grid-template-columns: 56px minmax(0, 1fr) 28px;
  }
  .portfolio-template__row-body > div {
    grid-template-columns: 1fr;
  }
  .portfolio-template__about {
    grid-template-columns: 1fr;
  }
  .portfolio-template__offers {
    grid-template-columns: 1fr;
  }
  .portfolio-template__process ol {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 36px;
  }
  .portfolio-template__process ol li:nth-child(2)::before,
  .portfolio-template__process ol li:nth-child(2)::after {
    right: 0;
  }
  .portfolio-template__notes {
    grid-template-columns: 1fr;
  }
  .portfolio-template__words {
    grid-template-columns: 1fr;
  }
  .portfolio-template__quotes,
  .portfolio-template__quote-nav {
    grid-column: 1;
    grid-row: auto;
  }
  .portfolio-template__contact-grid {
    grid-template-columns: 1fr;
  }
  @media (hover: none), (pointer: coarse) {
    .portfolio-template__row > button {
      grid-template-columns: 48px minmax(0, 1fr) 64px 24px;
    }
  }
}
@container (max-width: 560px) {
  .portfolio-template__status {
    height: 36px;
    padding: 0 12px;
    font-size: 13px;
  }
  .portfolio-template__brand > span:last-child {
    display: none;
  }
  .portfolio-template__hero-meta {
    grid-template-columns: 1fr;
  }
  .portfolio-template__hero-meta span:nth-child(2) {
    display: none;
  }
  .portfolio-template__stats {
    gap: 10px;
  }
  .portfolio-template__stats dd {
    font-size: 24px;
  }
  .portfolio-template__process ol {
    grid-template-columns: 1fr;
  }
  .portfolio-template__process ol li::before,
  .portfolio-template__process ol li::after {
    right: 0;
  }
  .portfolio-template__fields {
    grid-template-columns: 1fr;
  }
  .portfolio-template__calendar ol {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .portfolio-template__awards li {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .portfolio-template__awards span {
    grid-column: 1 / -1;
    grid-row: 2;
  }
  .portfolio-template__email small {
    display: none;
  }
  .portfolio-template__now li {
    grid-template-columns: 1fr;
    gap: 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .portfolio-template *,
  .portfolio-template *::before,
  .portfolio-template *::after {
    animation: none !important;
    transition: none !important;
  }
  .portfolio-template [data-reveal] {
    opacity: 1;
    translate: none;
  }
  .portfolio-template__name-line > span {
    translate: none !important;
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