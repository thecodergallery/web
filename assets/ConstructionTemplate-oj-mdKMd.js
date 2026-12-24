var e=`/* ConstructionTemplate: a general contractor's site, drawn like a set of building plans. */

.construction-template {
  --ct-bg: var(--cg-bg, #e8e5df);
  --ct-fg: var(--cg-fg, #121212);
  --ct-panel: var(--cg-card, #dedad2);
  --ct-paper: #f3f1ec;
  --ct-muted: var(--cg-muted, color-mix(in srgb, var(--ct-fg) 62%, var(--ct-bg)));
  --ct-faint: color-mix(in srgb, var(--ct-fg) 66%, var(--ct-bg));
  --ct-line: var(--cg-border, color-mix(in srgb, var(--ct-fg) 14%, transparent));
  --ct-line-strong: color-mix(in srgb, var(--ct-fg) 32%, transparent);
  --ct-accent-ink: color-mix(in srgb, var(--ct-accent) 82%, #000);
  --ct-photo-ink: #f4f2ee;
  --ct-blueprint: #0f2f5c;
  /* Shared typography: --cg-font-display sets headings and large figures, --cg-font-body everything else. */
  --ct-sans: var(--cg-font-body, 'Archivo', 'Helvetica Neue', Arial, ui-sans-serif, system-ui, sans-serif);
  --ct-display: var(
    --cg-font-display,
    var(--cg-font-body, 'Archivo', 'Helvetica Neue', Arial, ui-sans-serif, system-ui, sans-serif)
  );
  --ct-mono: var(--cg-font-body, 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace);
  --ct-gutter: clamp(16px, 2.6cqi, 48px);
  --ct-max: 1840px;
  --ct-pad: max(var(--ct-gutter), calc((100cqi - var(--ct-max)) / 2));
  --ct-gap: clamp(12px, 1.6cqi, 28px);
  --ct-space: clamp(84px, 9cqi, 168px);
  --ct-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --ct-vh: 100svh;
  position: relative;
  container: ct / inline-size;
  overflow-x: clip;
  background: var(--ct-bg);
  color: var(--ct-fg);
  font-family: var(--ct-sans);
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  color-scheme: light;
}

.construction-template[data-theme='dark'] {
  --ct-bg: var(--cg-bg, #0e0f10);
  --ct-fg: var(--cg-fg, #e9e6e0);
  --ct-panel: var(--cg-card, #16181a);
  --ct-paper: #121416;
  --ct-line: var(--cg-border, color-mix(in srgb, var(--ct-fg) 12%, transparent));
  --ct-line-strong: color-mix(in srgb, var(--ct-fg) 28%, transparent);
  --ct-accent-ink: var(--ct-accent);
  color-scheme: dark;
}

.construction-template :where(h1, h2, h3, h4, p, figure, dl, dd, ul, ol, blockquote, fieldset) {
  margin: 0;
  padding: 0;
}
.construction-template :where(ul, ol) {
  list-style: none;
}
.construction-template :where(p) {
  text-wrap: pretty;
}
.construction-template :where(fieldset) {
  border: 0;
  min-width: 0;
}
.construction-template :where(legend) {
  padding: 0;
}
.construction-template :where(img) {
  display: block;
  max-width: 100%;
}
.construction-template :where(a) {
  color: inherit;
  text-decoration: none;
}
.construction-template :where(button, input) {
  font: inherit;
  color: inherit;
}
.construction-template *,
.construction-template *::before,
.construction-template *::after {
  box-sizing: border-box;
}
.construction-template :focus-visible {
  outline: 2px solid var(--ct-accent);
  outline-offset: 3px;
}
.construction-template ::selection {
  background: var(--ct-accent);
  color: var(--ct-on-accent);
}
.construction-template section[id] {
  scroll-margin-top: 72px;
}

.construction-template .ct-main {
  position: relative;
  z-index: 1;
  isolation: isolate;
}
.construction-template .ct-pic {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* ---------- Shared pieces ---------- */

.construction-template .ct-arrow {
  width: 1.15em;
  height: 1.15em;
  flex-shrink: 0;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: square;
  transition: translate 0.4s var(--ct-ease);
}
.construction-template .ct-arrow--up {
  rotate: -90deg;
}

.construction-template .ct-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.7em;
  height: 50px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 0;
  background: none;
  font: 500 15px/1 var(--ct-sans);
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.3s,
    color 0.3s,
    border-color 0.3s;
}
.construction-template .ct-btn:hover .ct-arrow {
  translate: 4px 0;
}
.construction-template .ct-btn--accent {
  background: var(--ct-accent);
  color: var(--ct-on-accent);
}
.construction-template .ct-btn--accent:hover {
  background: var(--ct-fg);
  color: var(--ct-bg);
}
.construction-template .ct-btn--line {
  border-color: var(--ct-line-strong);
}
.construction-template .ct-btn--line:hover {
  border-color: var(--ct-fg);
  background: var(--ct-fg);
  color: var(--ct-bg);
}

.construction-template .ct-label {
  display: flex;
  align-items: center;
  gap: 0.9em;
  font: 500 12px/1 var(--ct-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-label span {
  padding: 4px 6px;
  border: 1px solid currentColor;
  color: var(--ct-accent-ink);
}

.construction-template .ct-h2 {
  font: 650 clamp(44px, 6.6cqi, 128px) / 0.88 var(--ct-display);
  font-stretch: 62.5%;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  text-wrap: balance;
  padding-bottom: 0.06em;
}
.construction-template .ct-h2 em {
  font-style: normal;
  font-weight: 250;
  color: var(--ct-muted);
}

.construction-template .ct-head {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--ct-gap);
  align-items: start;
  margin-bottom: clamp(36px, 4.6cqi, 80px);
}
.construction-template .ct-head > .ct-label {
  grid-column: 1 / 3;
  padding-top: 0.6em;
}
.construction-template .ct-head > .ct-h2 {
  grid-column: 3 / -1;
}

.construction-template .ct-tag {
  display: inline-block;
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ct-accent-ink);
}

.construction-template .ct-meter {
  display: inline-block;
  width: 72px;
  height: 3px;
  background: var(--ct-line-strong);
}
.construction-template .ct-meter i {
  display: block;
  height: 100%;
  background: var(--ct-accent);
}

/* Crosshair brackets in the corners of photos and sheets. */
.construction-template .ct-corners {
  position: absolute;
  inset: 12px;
  z-index: 2;
  pointer-events: none;
  color: var(--ct-photo-ink);
}
.construction-template .ct-corners i {
  position: absolute;
  width: 16px;
  height: 16px;
  border: 0 solid currentColor;
}
.construction-template .ct-corners i:nth-child(1) {
  top: 0;
  left: 0;
  border-width: 1.5px 0 0 1.5px;
}
.construction-template .ct-corners i:nth-child(2) {
  top: 0;
  right: 0;
  border-width: 1.5px 1.5px 0 0;
}
.construction-template .ct-corners i:nth-child(3) {
  bottom: 0;
  left: 0;
  border-width: 0 0 1.5px 1.5px;
}
.construction-template .ct-corners i:nth-child(4) {
  bottom: 0;
  right: 0;
  border-width: 0 1.5px 1.5px 0;
}

.construction-template .ct-chip {
  position: absolute;
  left: 14px;
  bottom: 14px;
}

.construction-template [data-reveal] {
  opacity: 0;
  translate: 0 28px;
  transition:
    opacity 0.9s var(--ct-ease),
    translate 1.1s var(--ct-ease);
  transition-delay: calc(var(--ct-i, 0) * 80ms);
}
.construction-template [data-reveal][data-shown] {
  opacity: 1;
  translate: 0 0;
}

/* ---------- Licence bar ---------- */

.construction-template .ct-topbar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  padding: 10px var(--ct-pad);
  border-bottom: 1px solid var(--ct-line);
  font: 500 11px/1.2 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-topbar__live {
  display: inline-flex;
  align-items: center;
  gap: 0.7em;
  color: var(--ct-fg);
}
.construction-template .ct-topbar__live i,
.construction-template .ct-foot__time i {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  background: var(--ct-accent);
  animation: ct-ping 2.4s ease-out infinite;
}
.construction-template .ct-topbar__end {
  text-align: right;
  transition: color 0.3s;
}
.construction-template .ct-topbar__end:hover {
  color: var(--ct-fg);
}

/* ---------- Navbar ---------- */

.construction-template .ct-nav {
  position: sticky;
  top: 0;
  z-index: 40;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  height: 72px;
  padding: 0 var(--ct-pad);
  border-bottom: 1px solid var(--ct-line);
  transition:
    background-color 0.4s,
    height 0.4s var(--ct-ease);
}
.construction-template .ct-nav[data-scrolled] {
  height: 62px;
  background: color-mix(in srgb, var(--ct-bg) 86%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
}
.construction-template .ct-nav[data-open] {
  background: transparent;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  border-bottom-color: transparent;
}
.construction-template .ct-brand {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  justify-self: start;
  font: 700 18px/1 var(--ct-display);
  font-stretch: 112%;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  white-space: nowrap;
}
.construction-template .ct-mark {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
}
.construction-template .ct-mark circle {
  fill: var(--ct-accent);
  stroke: none;
}
.construction-template .ct-nav__links {
  display: flex;
  gap: clamp(18px, 2.4cqi, 40px);
}
.construction-template .ct-nav__link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 500;
  transition: color 0.3s;
}
.construction-template .ct-nav__link i,
.construction-template .ct-menu__links i,
.construction-template .ct-axes i {
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 1px solid var(--ct-line-strong);
  border-radius: 50%;
  font: 500 10px/1 var(--ct-mono);
  font-style: normal;
  color: var(--ct-muted);
  transition:
    background-color 0.3s,
    color 0.3s,
    border-color 0.3s;
}
.construction-template .ct-nav__link:hover i {
  background: var(--ct-accent);
  border-color: var(--ct-accent);
  color: var(--ct-on-accent);
}
.construction-template .ct-nav__end {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 22px;
}
.construction-template .ct-nav__el {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  font: 500 12px/1 var(--ct-mono);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.construction-template .ct-nav__el b {
  font-weight: 500;
  color: var(--ct-accent-ink);
}
.construction-template .ct-nav__el span {
  min-width: 6ch;
  text-align: right;
}
.construction-template .ct-nav__cta {
  height: 44px;
  padding: 0 18px;
  font-size: 14px;
}
.construction-template .ct-nav__toggle {
  display: none;
  align-items: center;
  gap: 12px;
  height: 44px;
  padding: 0 16px;
  border: 1px solid var(--ct-line-strong);
  border-radius: 0;
  background: var(--ct-bg);
  font: 500 14px/1 var(--ct-sans);
  cursor: pointer;
}
.construction-template .ct-nav__toggle-icon {
  position: relative;
  width: 18px;
  height: 8px;
}
.construction-template .ct-nav__toggle-icon::before,
.construction-template .ct-nav__toggle-icon::after {
  content: '';
  position: absolute;
  left: 0;
  width: 100%;
  height: 1.5px;
  background: currentColor;
  transition:
    translate 0.5s var(--ct-ease),
    rotate 0.5s var(--ct-ease);
}
.construction-template .ct-nav__toggle-icon::before {
  top: 0;
}
.construction-template .ct-nav__toggle-icon::after {
  bottom: 0;
}
.construction-template .ct-nav[data-open] .ct-nav__toggle-icon::before {
  translate: 0 3.25px;
  rotate: 45deg;
}
.construction-template .ct-nav[data-open] .ct-nav__toggle-icon::after {
  translate: 0 -3.25px;
  rotate: -45deg;
}

.construction-template .ct-menu {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.7fr);
  grid-template-rows: 1fr auto;
  gap: 24px 40px;
  height: calc(var(--ct-vh) - var(--ct-menu-top, 0px));
  padding: 104px var(--ct-pad) 28px;
  background: var(--ct-panel);
  clip-path: inset(0 0 100% 0);
  visibility: hidden;
  transition:
    clip-path 0.7s var(--ct-ease),
    visibility 0s 0.7s;
}
.construction-template .ct-nav[data-open] .ct-menu {
  clip-path: inset(0);
  visibility: visible;
  transition: clip-path 0.7s var(--ct-ease);
}
.construction-template .ct-menu__links {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.construction-template .ct-menu__links a {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 4px 0;
  border-bottom: 1px solid var(--ct-line);
  font: 650 clamp(44px, 9cqi, 112px) / 1 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
  opacity: 0;
  translate: 0 28px;
  transition:
    opacity 0.6s var(--ct-ease),
    translate 0.8s var(--ct-ease),
    color 0.3s;
}
.construction-template .ct-nav[data-open] .ct-menu__links a {
  opacity: 1;
  translate: 0 0;
  transition-delay: calc(0.2s + var(--ct-i) * 60ms);
}
.construction-template .ct-menu__links a:hover {
  color: var(--ct-accent-ink);
}
.construction-template .ct-menu__photo {
  position: relative;
  overflow: hidden;
  background: var(--ct-bg);
}
.construction-template .ct-menu__foot {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  font: 500 12px/1.4 var(--ct-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ct-muted);
}

/* ---------- Hero ---------- */

.construction-template .ct-hero {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--ct-gap);
  padding: clamp(56px, 5cqi, 96px) var(--ct-pad) clamp(40px, 4cqi, 72px);
}
/* The structural grid behind the hero, with lettered grid lines. */
.construction-template .ct-axes {
  position: absolute;
  inset: 0 var(--ct-pad);
  z-index: 0;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  pointer-events: none;
}
.construction-template .ct-axes span {
  position: relative;
  border-left: 1px dashed var(--ct-line);
}
.construction-template .ct-axes span:last-child {
  border-right: 1px dashed var(--ct-line);
}
.construction-template .ct-axes i {
  position: absolute;
  top: 16px;
  left: -11px;
  width: 22px;
  height: 22px;
  background: var(--ct-bg);
}
.construction-template .ct-axes span:last-child::after {
  content: 'G';
  position: absolute;
  top: 16px;
  right: -11px;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 1px solid var(--ct-line-strong);
  border-radius: 50%;
  background: var(--ct-bg);
  font: 500 10px/1 var(--ct-mono);
  color: var(--ct-muted);
}
.construction-template .ct-hero__body {
  position: relative;
  z-index: 1;
  grid-column: 1 / 8;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(28px, 3cqi, 56px);
  padding-top: clamp(8px, 1cqi, 24px);
}
.construction-template .ct-eyebrow {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  font: 500 11.5px/1.3 var(--ct-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-eyebrow span + span::before {
  content: '/';
  margin-right: 14px;
  color: var(--ct-faint);
}
.construction-template .ct-hero__title {
  display: flex;
  flex-direction: column;
  font: 680 clamp(56px, 10.4cqi, 240px) / 0.84 var(--ct-display);
  font-stretch: 62.5%;
  letter-spacing: -0.012em;
  text-transform: uppercase;
}
.construction-template .ct-hero__line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.1em;
  margin-bottom: -0.1em;
}
.construction-template .ct-hero__line > span {
  display: inline-block;
  translate: 0 115%;
  animation: ct-rise 1.2s var(--ct-ease) forwards;
  animation-delay: calc(0.1s + var(--ct-i) * 0.12s);
}
.construction-template .ct-hero__title em {
  font-style: normal;
  color: var(--ct-accent-ink);
}
.construction-template .ct-hero__foot {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 24px 40px;
}
.construction-template .ct-hero__foot p {
  max-width: 40ch;
  font-size: clamp(16px, 1.3cqi, 20px);
  line-height: 1.5;
  color: var(--ct-muted);
}
.construction-template .ct-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.construction-template .ct-hero__media {
  position: relative;
  z-index: 1;
  grid-column: 8 / -1;
  grid-row: 1;
  padding: 0 0 36px 36px;
}
.construction-template .ct-hero__frame {
  position: relative;
  height: clamp(460px, 46cqi, 880px);
  overflow: hidden;
  background: var(--ct-panel);
  clip-path: inset(100% 0 0 0);
  animation: ct-wipe 1.4s var(--ct-ease) 0.3s forwards;
}
.construction-template .ct-hero__frame .ct-pic {
  scale: 1.14;
  translate: 0 calc((var(--ct-p, 0.5) - 0.5) * 10%);
}
.construction-template .ct-hero__media figcaption {
  position: absolute;
  left: 50px;
  bottom: 50px;
  z-index: 3;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px 16px;
  padding: 12px 14px;
  background: color-mix(in srgb, var(--ct-bg) 88%, transparent);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  font: 500 11px/1.2 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* Dimension lines: a line with end ticks and a measurement. */
.construction-template .ct-dim {
  position: absolute;
  color: var(--ct-accent-ink);
  pointer-events: none;
}
.construction-template .ct-dim::before,
.construction-template .ct-dim::after {
  content: '';
  position: absolute;
  background: currentColor;
}
.construction-template .ct-dim b {
  position: absolute;
  padding: 3px 6px;
  background: var(--ct-bg);
  font: 500 10.5px/1 var(--ct-mono);
  letter-spacing: 0.04em;
  white-space: nowrap;
}
.construction-template .ct-dim--v {
  top: 0;
  bottom: 36px;
  left: 14px;
  width: 1px;
  background: currentColor;
}
.construction-template .ct-dim--v::before,
.construction-template .ct-dim--v::after {
  left: -6px;
  width: 13px;
  height: 1px;
}
.construction-template .ct-dim--v::before {
  top: 0;
}
.construction-template .ct-dim--v::after {
  bottom: 0;
}
.construction-template .ct-dim--v b {
  top: 50%;
  left: 0;
  translate: -50% -50%;
  rotate: -90deg;
}
.construction-template .ct-dim--h {
  left: 36px;
  right: 0;
  bottom: 14px;
  height: 1px;
  background: currentColor;
}
.construction-template .ct-dim--h::before,
.construction-template .ct-dim--h::after {
  top: -6px;
  width: 1px;
  height: 13px;
}
.construction-template .ct-dim--h::before {
  left: 0;
}
.construction-template .ct-dim--h::after {
  right: 0;
}
.construction-template .ct-dim--h b {
  left: 50%;
  top: 0;
  translate: -50% -50%;
}

.construction-template .ct-hero__stats {
  position: relative;
  background: var(--ct-bg);
  z-index: 1;
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-top: clamp(40px, 5cqi, 88px);
  border-top: 1px solid var(--ct-line-strong);
}
.construction-template .ct-hero__stats::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 7px;
  background: repeating-linear-gradient(to right, var(--ct-line-strong) 0 1px, transparent 1px 14px);
}
.construction-template .ct-hero__stats > div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 10px;
  padding: 22px 20px 0 0;
}
.construction-template .ct-hero__stats > div + div {
  padding-left: 20px;
  border-left: 1px solid var(--ct-line);
}
.construction-template .ct-hero__stats dd {
  font: 650 clamp(40px, 4.8cqi, 92px) / 0.9 var(--ct-display);
  font-stretch: 62.5%;
  font-variant-numeric: tabular-nums;
}
.construction-template .ct-hero__stats dt {
  font: 500 11px/1.3 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}

/* ---------- Credentials ---------- */

.construction-template .ct-creds {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  margin: 0 var(--ct-pad);
  border-top: 1px solid var(--ct-line);
  border-bottom: 1px solid var(--ct-line);
}
.construction-template .ct-creds li {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 22px 20px;
}
.construction-template .ct-creds li + li {
  border-left: 1px solid var(--ct-line);
}
.construction-template .ct-creds b {
  font: 700 22px/1 var(--ct-display);
  font-stretch: 85%;
  letter-spacing: 0.01em;
}
.construction-template .ct-creds span {
  font-size: 13.5px;
  color: var(--ct-muted);
}

/* ---------- Practice ---------- */

.construction-template .ct-practice {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--ct-gap);
  padding: var(--ct-space) var(--ct-pad);
}
.construction-template .ct-practice > .ct-label {
  grid-column: 1 / 3;
  padding-top: 0.9em;
}
.construction-template .ct-practice__text {
  grid-column: 3 / -1;
  font: 400 clamp(28px, 3.7cqi, 70px) / 1.12 var(--ct-sans);
  letter-spacing: -0.025em;
  text-wrap: pretty;
}
.construction-template .ct-practice__text em {
  font-style: normal;
  color: var(--ct-accent-ink);
}
.construction-template .ct-practice__photo {
  position: relative;
  grid-column: 1 / 6;
  aspect-ratio: 4 / 5;
  margin-top: var(--ct-space);
  overflow: hidden;
  background: var(--ct-panel);
}
.construction-template .ct-practice__photo .ct-pic,
.construction-template .ct-safety__photo .ct-pic {
  scale: 1.16;
  translate: 0 calc((var(--ct-p, 0.5) - 0.5) * -12%);
}
.construction-template .ct-practice__photo figcaption,
.construction-template .ct-safety__photo figcaption {
  position: absolute;
  left: 28px;
  bottom: 28px;
  z-index: 3;
  padding: 8px 11px;
  background: color-mix(in srgb, var(--ct-bg) 88%, transparent);
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.construction-template .ct-practice__side {
  grid-column: 7 / -1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 48px;
  margin-top: var(--ct-space);
}
.construction-template .ct-practice__note {
  max-width: 44ch;
  padding-top: 18px;
  border-top: 1px solid var(--ct-line-strong);
  font-size: clamp(16px, 1.3cqi, 20px);
  color: var(--ct-muted);
}
.construction-template .ct-facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--ct-line-strong);
}
.construction-template .ct-fact {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 12px;
  padding: 24px 20px 32px 0;
  border-bottom: 1px solid var(--ct-line);
}
.construction-template .ct-fact:nth-child(even) {
  padding-left: 20px;
  border-left: 1px solid var(--ct-line);
}
.construction-template .ct-fact dd {
  font: 650 clamp(56px, 6.8cqi, 140px) / 0.86 var(--ct-display);
  font-stretch: 62.5%;
  font-variant-numeric: tabular-nums;
}
.construction-template .ct-fact dt {
  max-width: 24ch;
  font-size: 14px;
  color: var(--ct-muted);
}

/* ---------- Services ---------- */

.construction-template .ct-services {
  padding: 0 var(--ct-pad) var(--ct-space);
}
.construction-template .ct-cols {
  display: flex;
  gap: clamp(6px, 0.6cqi, 12px);
  height: clamp(520px, 42cqi, 800px);
}
.construction-template .ct-col {
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  background: #1a1a1a;
  color: var(--ct-photo-ink);
  cursor: pointer;
  outline-offset: -3px;
  transition: flex-grow 0.9s var(--ct-ease);
}
.construction-template .ct-col[data-active] {
  flex-grow: 3.6;
  cursor: default;
}
.construction-template .ct-col > .ct-pic {
  position: absolute;
  inset: 0;
  filter: grayscale(1) contrast(1.05) brightness(0.82);
  scale: 1.06;
  transition:
    filter 0.8s ease,
    scale 1.4s var(--ct-ease);
}
.construction-template .ct-col[data-active] > .ct-pic {
  filter: none;
  scale: 1;
}
.construction-template .ct-col__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgb(8 8 8 / 0.82), rgb(8 8 8 / 0.15) 55%, rgb(8 8 8 / 0.25));
}
.construction-template .ct-col__num {
  position: absolute;
  top: 18px;
  left: 18px;
  font: 500 12px/1 var(--ct-mono);
  letter-spacing: 0.06em;
}
.construction-template .ct-col__spine {
  position: absolute;
  left: 50%;
  bottom: 26px;
  writing-mode: vertical-rl;
  rotate: 180deg;
  translate: -50% 0;
  font: 650 clamp(22px, 1.8cqi, 30px) / 1 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
  white-space: nowrap;
  transition: opacity 0.4s;
}
.construction-template .ct-col[data-active] .ct-col__spine {
  opacity: 0;
}
.construction-template .ct-col__body {
  position: absolute;
  left: 0;
  bottom: 0;
  width: min(600px, 100%);
  min-width: 360px;
  padding: clamp(22px, 2.2cqi, 36px);
  opacity: 0;
  translate: 0 20px;
  transition:
    opacity 0.3s,
    translate 0.3s;
}
.construction-template .ct-col[data-active] .ct-col__body {
  opacity: 1;
  translate: 0 0;
  transition:
    opacity 0.7s 0.35s,
    translate 0.9s var(--ct-ease) 0.35s;
}
.construction-template .ct-col__body h3 {
  font: 650 clamp(34px, 3.4cqi, 64px) / 0.9 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
}
.construction-template .ct-col__body p {
  max-width: 42ch;
  margin-top: 14px;
  font-size: 16px;
  opacity: 0.86;
}
.construction-template .ct-col__body ul {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 20px;
}
.construction-template .ct-col__body li {
  padding: 7px 10px;
  border: 1px solid rgb(244 242 238 / 0.36);
  font: 500 10.5px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* ---------- Projects ---------- */

.construction-template .ct-work {
  padding: 0 var(--ct-pad) var(--ct-space);
}
.construction-template .ct-feature {
  position: relative;
}
.construction-template .ct-feature__photo {
  position: relative;
  height: clamp(480px, 50cqi, 980px);
  overflow: hidden;
  background: var(--ct-panel);
}
.construction-template .ct-feature__photo .ct-pic {
  scale: 1.12;
  translate: 0 calc((var(--ct-p, 0.5) - 0.5) * 10%);
}
/* A drawing title block in the corner of the photo. */
.construction-template .ct-block {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 3;
  width: min(600px, 46%);
  background: var(--ct-bg);
  border-top: 1px solid var(--ct-line-strong);
  border-left: 1px solid var(--ct-line-strong);
}
.construction-template .ct-block__title {
  padding: 22px 22px 24px;
}
.construction-template .ct-block__title h3 {
  margin-top: 12px;
  font: 650 clamp(32px, 3cqi, 56px) / 0.9 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
}
.construction-template .ct-block__title p {
  max-width: 46ch;
  margin-top: 12px;
  font-size: 15px;
  color: var(--ct-muted);
}
.construction-template .ct-block__rows,
.construction-template .ct-plan__rows {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.construction-template .ct-block__rows > div {
  padding: 12px 16px 14px;
  border-top: 1px solid var(--ct-line-strong);
}
.construction-template .ct-block__rows > div:not(:nth-child(3n + 1)) {
  border-left: 1px solid var(--ct-line-strong);
}
.construction-template .ct-block__rows dt,
.construction-template .ct-plan__rows dt {
  font: 500 10.5px/1.2 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-block__rows dd,
.construction-template .ct-plan__rows dd {
  margin-top: 6px;
  font-size: 15px;
  font-weight: 500;
}

.construction-template .ct-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: clamp(48px, 5cqi, 88px) 0 clamp(24px, 2.4cqi, 40px);
}
.construction-template .ct-filter button,
.construction-template .ct-seg button {
  height: 44px;
  padding: 0 18px;
  border: 1px solid var(--ct-line-strong);
  border-radius: 0;
  background: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.3s,
    color 0.3s,
    border-color 0.3s;
}
.construction-template .ct-filter button:hover,
.construction-template .ct-seg button:hover {
  border-color: var(--ct-fg);
}
.construction-template .ct-filter button[aria-pressed='true'],
.construction-template .ct-seg button[aria-pressed='true'] {
  border-color: var(--ct-fg);
  background: var(--ct-fg);
  color: var(--ct-bg);
}
.construction-template .ct-filter sup {
  margin-left: 6px;
  font: 500 10px/1 var(--ct-mono);
  opacity: 0.6;
}
.construction-template .ct-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(40px, 4cqi, 72px) var(--ct-gap);
}
.construction-template .ct-card {
  grid-column: span 4;
  animation: ct-in 0.8s var(--ct-ease) both;
  animation-delay: calc(var(--ct-i) * 70ms);
}
.construction-template .ct-card[data-size='l'] {
  grid-column: span 7;
}
.construction-template .ct-card[data-size='m'] {
  grid-column: span 5;
}
.construction-template .ct-card__photo {
  position: relative;
  display: block;
  height: clamp(320px, 32cqi, 640px);
  overflow: hidden;
  background: var(--ct-panel);
}
.construction-template .ct-card[data-size='s'] .ct-card__photo {
  height: clamp(260px, 24cqi, 460px);
}
.construction-template .ct-card__photo .ct-pic {
  transition: scale 1.2s var(--ct-ease);
}
.construction-template .ct-card__photo:hover .ct-pic {
  scale: 1.05;
}
.construction-template .ct-card__code {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 6px 8px;
  background: var(--ct-bg);
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.04em;
}
.construction-template .ct-card__view {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 14px;
  background: var(--ct-accent);
  color: var(--ct-on-accent);
  font-size: 14px;
  font-weight: 500;
  opacity: 0;
  translate: 0 10px;
  transition:
    opacity 0.4s,
    translate 0.5s var(--ct-ease);
}
.construction-template .ct-card__photo:hover .ct-card__view,
.construction-template .ct-card__photo:focus-visible .ct-card__view {
  opacity: 1;
  translate: 0 0;
}
.construction-template .ct-card h3 {
  margin-top: 18px;
  font: 650 clamp(26px, 2.3cqi, 42px) / 0.95 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
}
.construction-template .ct-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 0;
  margin-top: 10px;
  font: 500 11px/1.3 var(--ct-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-card__meta span + span::before {
  content: '·';
  margin: 0 10px;
  color: var(--ct-faint);
}

/* ---------- Method: the tower that rises ---------- */

.construction-template .ct-rise {
  position: relative;
  background-color: var(--ct-paper);
  background-image:
    var(--cg-decoration, linear-gradient(var(--ct-line) 1px, transparent 1px)),
    var(--cg-decoration, linear-gradient(90deg, var(--ct-line) 1px, transparent 1px));
  background-size: 32px 32px;
  border-top: 1px solid var(--ct-line);
  border-bottom: 1px solid var(--ct-line);
}
.construction-template .ct-rise__stage {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 2cqi, 32px);
  height: var(--ct-vh);
  padding: 88px var(--ct-pad) clamp(20px, 2.4cqi, 40px);
  overflow: hidden;
}
.construction-template .ct-rise:not([data-pinned='true']) .ct-rise__stage {
  position: static;
  height: auto;
  padding: var(--ct-space) var(--ct-pad);
}
.construction-template .ct-rise__head {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--ct-gap);
  align-items: start;
}
.construction-template .ct-rise__head > .ct-label {
  grid-column: 1 / 3;
  padding-top: 0.6em;
}
.construction-template .ct-rise__head > .ct-h2 {
  grid-column: 3 / -1;
  font-size: clamp(38px, 4.6cqi, 92px);
}
.construction-template .ct-rise__body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--ct-gap);
}
.construction-template .ct-rise__drawing {
  grid-column: 1 / 7;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.construction-template .ct-tower {
  flex: 1;
  width: 100%;
  min-height: 0;
  overflow: visible;
}
.construction-template .ct-rise:not([data-pinned='true']) .ct-tower {
  flex: none;
  height: auto;
  max-height: 72svh;
  aspect-ratio: 420 / 600;
}
.construction-template .ct-tower line,
.construction-template .ct-tower rect {
  vector-effect: non-scaling-stroke;
}
.construction-template .ct-tower__survey line {
  stroke: var(--ct-line-strong);
  stroke-dasharray: 4 6;
}
.construction-template .ct-tower__survey circle {
  fill: var(--ct-paper);
  stroke: var(--ct-line-strong);
}
.construction-template .ct-tower__survey text {
  fill: var(--ct-muted);
  font: 500 11px var(--ct-mono);
  text-anchor: middle;
}
.construction-template .ct-tower__ground {
  stroke: var(--ct-fg);
  stroke-width: 1.5;
}
.construction-template .ct-tower__footing {
  fill: var(--ct-panel);
  stroke: var(--ct-fg);
}
.construction-template .ct-tower__hatch {
  stroke: var(--ct-fg);
  stroke-width: 0.8;
  opacity: 0.55;
}
.construction-template .ct-tower__column {
  stroke: var(--ct-fg);
  stroke-width: 2.4;
}
.construction-template .ct-tower__slab {
  fill: var(--ct-fg);
}
.construction-template .ct-tower__glass {
  fill: color-mix(in srgb, var(--ct-fg) 16%, transparent);
}
.construction-template .ct-tower__light {
  fill: #ffcf87;
}
.construction-template .ct-tower__crane line {
  stroke: var(--ct-accent);
  stroke-width: 1.4;
}
.construction-template .ct-tower__crane .ct-tower__jib {
  stroke-width: 3;
}
.construction-template .ct-tower__crane .ct-tower__cable {
  stroke: var(--ct-fg);
  stroke-width: 0.8;
}
.construction-template .ct-tower__load {
  fill: var(--ct-accent);
}
.construction-template .ct-tower__dim line {
  stroke: var(--ct-accent-ink);
}
.construction-template .ct-tower__dim text {
  fill: var(--ct-accent-ink);
  font: 500 12px var(--ct-mono);
  text-anchor: middle;
}
.construction-template .ct-tower__trees circle {
  fill: none;
  stroke: var(--ct-fg);
  stroke-width: 1.2;
}
.construction-template .ct-rise__meter {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-top: 12px;
  border-top: 1px solid var(--ct-line-strong);
  font: 500 12px/1 var(--ct-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-rise__meter b {
  font-weight: 500;
  color: var(--ct-fg);
  font-variant-numeric: tabular-nums;
}
.construction-template .ct-rise__meter .ct-meter {
  flex: 1;
}
.construction-template .ct-steps {
  grid-column: 8 / -1;
  align-self: start;
  margin-top: clamp(24px, 6vh, 96px);
  border-bottom: 1px solid var(--ct-line);
}
.construction-template .ct-steps li {
  position: relative;
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  column-gap: 16px;
  padding: clamp(10px, 1.1cqi, 18px) 0;
  border-top: 1px solid var(--ct-line);
  color: var(--ct-faint);
  transition: color 0.4s;
}
.construction-template .ct-steps li[data-done],
.construction-template .ct-steps li[data-current] {
  color: var(--ct-fg);
}
.construction-template .ct-steps li::before {
  content: '';
  position: absolute;
  left: -14px;
  top: -1px;
  bottom: 0;
  width: 3px;
  background: var(--ct-accent);
  scale: 1 0;
  transform-origin: top;
  transition: scale 0.5s var(--ct-ease);
}
.construction-template .ct-steps li[data-current]::before {
  scale: 1 1;
}
.construction-template .ct-steps__week {
  padding-top: 0.5em;
  font: 500 12px/1 var(--ct-mono);
  color: var(--ct-accent-ink);
}
.construction-template .ct-steps h3 {
  font: 650 clamp(22px, 2cqi, 36px) / 1 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
}
.construction-template .ct-steps p {
  grid-column: 2;
  max-width: 46ch;
  max-height: 0;
  overflow: hidden;
  font-size: 15px;
  color: var(--ct-muted);
  opacity: 0;
  transition:
    max-height 0.6s var(--ct-ease),
    opacity 0.5s,
    margin 0.6s var(--ct-ease);
}
.construction-template .ct-steps li[data-current] p,
.construction-template .ct-rise:not([data-pinned='true']) .ct-steps p {
  max-height: 8em;
  margin-top: 8px;
  opacity: 1;
}

/* ---------- Drawing to keys ---------- */

.construction-template .ct-plan {
  padding: var(--ct-space) var(--ct-pad);
}
.construction-template .ct-plan__frame {
  position: relative;
  height: clamp(420px, 50cqi, 940px);
  overflow: hidden;
  background: var(--ct-panel);
  cursor: ew-resize;
  touch-action: pan-y;
  -webkit-user-select: none;
  user-select: none;
}
.construction-template .ct-plan__frame > .ct-pic,
.construction-template .ct-plan__drawing {
  position: absolute;
  inset: 0;
}
.construction-template .ct-plan__drawing {
  background: var(--ct-blueprint);
}
.construction-template .ct-plan__drawing .ct-pic {
  filter: grayscale(1) invert(1) contrast(1.9) brightness(0.85);
  mix-blend-mode: screen;
  opacity: 0.62;
}
.construction-template .ct-plan__grid {
  position: absolute;
  inset: 0;
  background-image:
    var(--cg-decoration, linear-gradient(rgb(230 238 255 / 0.12) 1px, transparent 1px)),
    var(--cg-decoration, linear-gradient(90deg, rgb(230 238 255 / 0.12) 1px, transparent 1px));
  background-size: 32px 32px;
}
.construction-template .ct-plan__note {
  position: absolute;
  padding: 6px 9px;
  border: 1px solid rgb(230 238 255 / 0.6);
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #e6eeff;
  white-space: nowrap;
}
.construction-template .ct-plan__note--a {
  top: 16%;
  left: 16%;
}
.construction-template .ct-plan__note--b {
  top: 46%;
  left: 30%;
}
.construction-template .ct-plan__note--c {
  bottom: 14%;
  left: 8%;
}
.construction-template .ct-plan__tag {
  position: absolute;
  top: 18px;
  z-index: 2;
  padding: 8px 11px;
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  pointer-events: none;
}
.construction-template .ct-plan__tag--l {
  left: 18px;
  background: var(--ct-blueprint);
  color: #fff;
}
.construction-template .ct-plan__tag--r {
  right: 18px;
  background: var(--ct-bg);
}
.construction-template .ct-plan__handle {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  width: 2px;
  translate: -1px 0;
  background: var(--ct-accent);
  outline: none;
}
.construction-template .ct-plan__handle span {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  translate: -50% -50%;
  background: var(--ct-accent);
  color: var(--ct-on-accent);
  transition: scale 0.3s var(--ct-ease);
}
.construction-template .ct-plan__handle:focus-visible span {
  outline: 2px solid var(--ct-fg);
  outline-offset: 3px;
}
.construction-template .ct-plan__frame:active .ct-plan__handle span {
  scale: 0.92;
}
.construction-template .ct-plan__handle svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
}
.construction-template .ct-plan__rows {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-bottom: 1px solid var(--ct-line);
}
.construction-template .ct-plan__rows > div {
  padding: 16px 16px 18px 0;
}
.construction-template .ct-plan__rows > div + div {
  padding-left: 16px;
  border-left: 1px solid var(--ct-line);
}

/* ---------- Safety ---------- */

.construction-template .ct-safety {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--ct-gap);
  align-items: center;
  padding: 0 var(--ct-pad) var(--ct-space);
}
.construction-template .ct-safety__photo {
  position: relative;
  grid-column: 1 / 6;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--ct-panel);
}
.construction-template .ct-safety__body {
  grid-column: 7 / -1;
}
.construction-template .ct-safety__count {
  margin-top: clamp(20px, 2.4cqi, 40px);
  font: 680 clamp(120px, 15cqi, 300px) / 0.8 var(--ct-display);
  font-stretch: 62.5%;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.015em;
  color: var(--ct-accent-ink);
}
.construction-template .ct-safety__line {
  margin-top: 18px;
  font: 650 clamp(24px, 2.4cqi, 42px) / 1 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
}
.construction-template .ct-safety__line span {
  display: block;
  margin-top: 12px;
  font: 500 12px/1.3 var(--ct-mono);
  letter-spacing: 0.04em;
  color: var(--ct-muted);
}
.construction-template .ct-safety__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: var(--ct-gap);
  margin-top: clamp(36px, 4cqi, 64px);
}
.construction-template .ct-safety__list li {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 0 18px;
  border-top: 1px solid var(--ct-line);
}
.construction-template .ct-safety__list b {
  font: 500 12px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.construction-template .ct-safety__list span {
  font-size: 15px;
  color: var(--ct-muted);
}

/* ---------- Client words ---------- */

.construction-template .ct-words {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--ct-gap);
  padding: var(--ct-space) var(--ct-pad);
  background: var(--ct-panel);
}
.construction-template .ct-words__mark {
  grid-column: 1 / 3;
  grid-row: 1 / 3;
  font: 700 clamp(140px, 16cqi, 300px) / 0.7 var(--ct-display);
  font-stretch: 62.5%;
  color: var(--ct-accent);
}
.construction-template .ct-words__stack {
  grid-column: 3 / 9;
  grid-row: 1;
  display: grid;
}
.construction-template .ct-quote {
  grid-area: 1 / 1;
  opacity: 0;
  translate: 0 18px;
  pointer-events: none;
  transition:
    opacity 0.6s ease,
    translate 0.9s var(--ct-ease);
}
.construction-template .ct-quote[data-on] {
  opacity: 1;
  translate: 0 0;
  pointer-events: auto;
}
.construction-template .ct-quote p {
  max-width: 26ch;
  font: 400 clamp(28px, 3.2cqi, 60px) / 1.1 var(--ct-sans);
  letter-spacing: -0.025em;
  text-wrap: pretty;
}
.construction-template .ct-quote figcaption {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 14px;
  margin-top: 28px;
}
.construction-template .ct-quote b {
  font-size: 16px;
  font-weight: 600;
}
.construction-template .ct-quote figcaption span {
  font: 500 12px/1 var(--ct-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-words__photo {
  position: relative;
  grid-column: 10 / -1;
  grid-row: 1 / 3;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--ct-bg);
}
.construction-template .ct-words__photo .ct-pic {
  position: absolute;
  inset: 0;
  opacity: 0;
  scale: 1.08;
  transition:
    opacity 0.8s ease,
    scale 1.6s var(--ct-ease);
}
.construction-template .ct-words__photo .ct-pic.ct-is-on {
  opacity: 1;
  scale: 1;
}
.construction-template .ct-words__tag {
  position: absolute;
  left: 28px;
  bottom: 28px;
  z-index: 3;
  padding: 8px 11px;
  background: color-mix(in srgb, var(--ct-bg) 88%, transparent);
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.construction-template .ct-words__nav {
  grid-column: 3 / 9;
  grid-row: 2;
  align-self: end;
  display: flex;
  gap: 12px;
  margin-top: clamp(32px, 4cqi, 56px);
}
.construction-template .ct-words__nav button {
  display: grid;
  gap: 8px;
  width: 72px;
  padding: 6px 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}
.construction-template .ct-words__nav span {
  font: 500 11px/1 var(--ct-mono);
  color: var(--ct-muted);
}
.construction-template .ct-words__nav [aria-pressed='true'] span {
  color: var(--ct-fg);
}
.construction-template .ct-words__nav i {
  position: relative;
  display: block;
  height: 2px;
  overflow: hidden;
  background: var(--ct-line-strong);
}
.construction-template .ct-words__nav [aria-pressed='true'] i::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--ct-accent);
  transform-origin: left;
  animation: ct-fill 8s linear forwards;
}

/* ---------- Quote sheet ---------- */

.construction-template .ct-estimate {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: var(--ct-gap);
  align-items: start;
  padding: var(--ct-space) var(--ct-pad);
}
.construction-template .ct-estimate__intro {
  grid-column: 1 / 6;
  position: sticky;
  top: 96px;
}
.construction-template .ct-estimate__intro .ct-h2 {
  margin-top: 24px;
  font-size: clamp(44px, 5.2cqi, 104px);
}
.construction-template .ct-estimate__lead {
  max-width: 40ch;
  margin-top: 24px;
  font-size: clamp(16px, 1.3cqi, 19px);
  color: var(--ct-muted);
}
.construction-template .ct-estimate__contact {
  margin-top: clamp(32px, 4cqi, 64px);
  border-bottom: 1px solid var(--ct-line);
}
.construction-template .ct-estimate__contact li {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid var(--ct-line);
  font-size: 17px;
  font-weight: 500;
}
.construction-template .ct-estimate__contact span {
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-sheet {
  position: relative;
  grid-column: 7 / -1;
  display: grid;
  gap: 28px;
  padding: clamp(26px, 3cqi, 52px);
  background: var(--ct-paper);
  border: 1px solid var(--ct-line-strong);
}
.construction-template .ct-sheet .ct-corners {
  inset: 8px;
  color: var(--ct-accent);
}
.construction-template .ct-sheet__head {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ct-line);
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-field legend,
.construction-template .ct-field__label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  width: 100%;
  font-size: 15px;
  font-weight: 600;
}
.construction-template .ct-field legend {
  justify-content: flex-start;
  gap: 0;
}
.construction-template .ct-field legend i,
.construction-template .ct-field__label i {
  display: inline-grid;
  place-items: center;
  width: 20px;
  height: 20px;
  margin-right: 8px;
  border: 1px solid var(--ct-accent-ink);
  border-radius: 50%;
  font: 500 10px/1 var(--ct-mono);
  font-style: normal;
  color: var(--ct-accent-ink);
}
.construction-template .ct-field__label b {
  font: 500 14px/1 var(--ct-mono);
  font-variant-numeric: tabular-nums;
}
.construction-template .ct-seg {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.construction-template .ct-seg button {
  height: 42px;
  padding: 0 16px;
}
.construction-template .ct-range {
  width: 100%;
  height: 28px;
  margin: 14px 0 0;
  background: transparent;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
}
.construction-template .ct-range::-webkit-slider-runnable-track {
  height: 2px;
  background: linear-gradient(to right, var(--ct-accent) var(--ct-fill), var(--ct-line-strong) var(--ct-fill));
}
.construction-template .ct-range::-moz-range-track {
  height: 2px;
  background: linear-gradient(to right, var(--ct-accent) var(--ct-fill), var(--ct-line-strong) var(--ct-fill));
}
.construction-template .ct-range::-webkit-slider-thumb {
  width: 20px;
  height: 20px;
  margin-top: -9px;
  border: 3px solid var(--ct-paper);
  background: var(--ct-accent);
  -webkit-appearance: none;
  appearance: none;
}
.construction-template .ct-range::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border: 3px solid var(--ct-paper);
  border-radius: 0;
  background: var(--ct-accent);
}
.construction-template .ct-ruler {
  display: flex;
  justify-content: space-between;
  padding-top: 10px;
  background: repeating-linear-gradient(to right, var(--ct-line-strong) 0 1px, transparent 1px 10%) top / 100% 6px
    no-repeat;
  font: 500 10px/1 var(--ct-mono);
  color: var(--ct-muted);
}
.construction-template .ct-calc {
  display: grid;
  gap: 10px;
  padding-top: 20px;
  border-top: 1px dashed var(--ct-line-strong);
}
.construction-template .ct-calc > div {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
}
.construction-template .ct-calc dt {
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-calc dd {
  font: 500 14px/1.2 var(--ct-mono);
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.construction-template .ct-calc__total {
  margin-top: 6px;
}
.construction-template .ct-calc__total dd {
  font: 680 clamp(34px, 3.2cqi, 60px) / 1 var(--ct-display);
  font-stretch: 62.5%;
  color: var(--ct-accent-ink);
}
.construction-template .ct-inputs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.construction-template .ct-inputs span {
  display: block;
  margin-bottom: 4px;
  font: 500 10.5px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-inputs input {
  width: 100%;
  height: 44px;
  padding: 0;
  border: 0;
  border-bottom: 1px solid var(--ct-line-strong);
  border-radius: 0;
  background: transparent;
  font-size: 16px;
  outline: none;
  transition: border-color 0.3s;
}
.construction-template .ct-inputs input:focus {
  border-bottom-color: var(--ct-accent);
}
.construction-template .ct-sheet__send {
  justify-self: start;
}
.construction-template .ct-sheet__note {
  margin-top: -12px;
  font: 500 10.5px/1.5 var(--ct-mono);
  color: var(--ct-muted);
}
.construction-template .ct-sheet--done {
  align-content: start;
  gap: 18px;
}
.construction-template .ct-sheet--done h3 {
  font: 650 clamp(36px, 3.6cqi, 64px) / 0.92 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
}
.construction-template .ct-sheet--done p {
  max-width: 44ch;
  color: var(--ct-muted);
}
.construction-template .ct-sheet--done .ct-btn {
  justify-self: start;
  margin-top: 8px;
}

/* ---------- Footer ---------- */

.construction-template .ct-foot {
  position: relative;
  z-index: 1;
  border-top: 1px solid var(--ct-line);
}
.construction-template .ct-foot__cta {
  position: relative;
  display: grid;
  align-items: end;
  height: clamp(440px, 44cqi, 780px);
  overflow: hidden;
  background: #151515;
  color: var(--ct-photo-ink);
}
.construction-template .ct-foot__cta > .ct-pic {
  position: absolute;
  inset: 0;
  scale: 1.12;
  translate: 0 calc((var(--ct-p, 0.5) - 0.5) * 10%);
}
.construction-template .ct-foot__cta::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgb(10 10 10 / 0.8), rgb(10 10 10 / 0.1) 70%);
}
.construction-template .ct-foot__cta-body {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  padding: 0 var(--ct-pad) clamp(32px, 4cqi, 64px);
}
.construction-template .ct-foot__cta h2 {
  max-width: 18ch;
  font: 680 clamp(52px, 8cqi, 170px) / 0.86 var(--ct-display);
  font-stretch: 62.5%;
  text-transform: uppercase;
  padding-bottom: 0.06em;
}
.construction-template .ct-foot__cta h2 em {
  display: block;
  font-style: normal;
  color: var(--ct-accent);
}
.construction-template .ct-foot__grid {
  display: grid;
  grid-template-columns: 1.4fr 2fr 1fr 1fr;
  gap: 40px var(--ct-gap);
  padding: clamp(56px, 6cqi, 104px) var(--ct-pad) clamp(40px, 4cqi, 72px);
}
.construction-template .ct-foot__about p {
  max-width: 34ch;
  margin-top: 20px;
  font-size: 15px;
  color: var(--ct-muted);
}
.construction-template .ct-foot__offices {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--ct-gap);
}
.construction-template .ct-foot__offices li {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 14px;
  border-top: 1px solid var(--ct-line-strong);
}
.construction-template .ct-foot__offices b {
  font-size: 16px;
  font-weight: 600;
}
.construction-template .ct-foot__offices span {
  font-size: 14px;
  color: var(--ct-muted);
}
.construction-template .ct-foot__time {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
  font: 500 12px/1 var(--ct-mono);
  font-variant-numeric: tabular-nums;
}
.construction-template .ct-foot__col b {
  font: 500 11px/1 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-foot__col ul {
  display: grid;
  gap: 10px;
  margin-top: 16px;
}
.construction-template .ct-foot__col a {
  font-size: 15px;
  transition: color 0.3s;
}
.construction-template .ct-foot__col a:hover {
  color: var(--ct-accent-ink);
}
.construction-template .ct-wordmark {
  display: block;
  width: calc(100% - var(--ct-pad) * 2);
  margin: 0 var(--ct-pad);
  overflow: visible;
}
.construction-template .ct-wordmark text {
  fill: var(--ct-fg);
  font: 800 100px/1 var(--ct-display);
  font-stretch: 125%;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}
.construction-template .ct-foot__base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  margin-top: clamp(20px, 2.4cqi, 40px);
  padding: 20px var(--ct-pad) 28px;
  border-top: 1px solid var(--ct-line);
  font: 500 11px/1.3 var(--ct-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ct-muted);
}
.construction-template .ct-foot__base a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s;
}
.construction-template .ct-foot__base a:hover {
  color: var(--ct-fg);
}

/* ---------- Keyframes ---------- */

@keyframes ct-rise {
  to {
    translate: 0 0;
  }
}
@keyframes ct-wipe {
  to {
    clip-path: inset(0 0 0 0);
  }
}
@keyframes ct-in {
  from {
    opacity: 0;
    translate: 0 24px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}
@keyframes ct-ping {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--ct-accent) 60%, transparent);
  }
  80%,
  100% {
    box-shadow: 0 0 0 8px transparent;
  }
}
@keyframes ct-fill {
  from {
    scale: 0 1;
  }
  to {
    scale: 1 1;
  }
}

/* ---------- Tablet ---------- */

@container ct (max-width: 1099px) {
  .construction-template .ct-nav__el {
    display: none;
  }
  .construction-template .ct-creds {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .construction-template .ct-creds li:nth-child(4) {
    border-left: 0;
  }
  .construction-template .ct-creds li:nth-child(n + 4) {
    border-top: 1px solid var(--ct-line);
  }
  .construction-template .ct-foot__grid {
    grid-template-columns: 2fr 1fr 1fr;
  }
  .construction-template .ct-foot__offices {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}

@container ct (max-width: 899px) {
  .construction-template .ct-nav {
    grid-template-columns: 1fr auto;
  }
  .construction-template .ct-nav__links {
    display: none;
  }
  .construction-template .ct-nav__toggle {
    display: inline-flex;
  }
  .construction-template .ct-head,
  .construction-template .ct-rise__head {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 18px;
  }
  .construction-template .ct-head > .ct-label,
  .construction-template .ct-head > .ct-h2,
  .construction-template .ct-rise__head > .ct-label,
  .construction-template .ct-rise__head > .ct-h2 {
    grid-column: 1;
  }
  .construction-template .ct-axes {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .construction-template .ct-axes span:nth-child(n + 4) {
    display: none;
  }
  .construction-template .ct-axes span:nth-child(3) {
    border-right: 1px dashed var(--ct-line);
  }
  .construction-template .ct-hero__body,
  .construction-template .ct-hero__media {
    grid-column: 1 / -1;
  }
  .construction-template .ct-hero__media {
    grid-row: 2;
    margin-top: clamp(36px, 6cqi, 56px);
  }
  .construction-template .ct-hero__frame {
    height: auto;
    aspect-ratio: 5 / 4;
  }
  .construction-template .ct-hero__title {
    font-size: clamp(60px, 15.5cqi, 160px);
  }
  .construction-template .ct-hero__stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .construction-template .ct-hero__stats > div:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
  .construction-template .ct-hero__stats > div:nth-child(n + 3) {
    padding-top: 28px;
  }
  .construction-template .ct-practice > .ct-label,
  .construction-template .ct-practice__text,
  .construction-template .ct-practice__photo,
  .construction-template .ct-facts {
    grid-column: 1 / -1;
  }
  .construction-template .ct-practice__text {
    margin-top: 22px;
  }
  .construction-template .ct-practice__photo {
    aspect-ratio: 4 / 3;
  }
  .construction-template .ct-facts {
    margin-top: 36px;
  }
  .construction-template .ct-cols {
    flex-direction: column;
    height: auto;
  }
  .construction-template .ct-col {
    flex: none;
    height: 96px;
    transition: height 0.8s var(--ct-ease);
  }
  .construction-template .ct-col[data-active] {
    height: clamp(420px, 90cqi, 560px);
  }
  .construction-template .ct-col__num {
    top: 50%;
    translate: 0 -50%;
  }
  .construction-template .ct-col[data-active] .ct-col__num {
    top: 18px;
    translate: 0 0;
  }
  .construction-template .ct-col__spine {
    left: 64px;
    top: 50%;
    bottom: auto;
    writing-mode: horizontal-tb;
    rotate: 0deg;
    translate: 0 -50%;
  }
  .construction-template .ct-col__body {
    min-width: 0;
  }
  .construction-template .ct-block {
    position: static;
    width: 100%;
    border-left: 0;
    border-top: 0;
  }
  .construction-template .ct-block__title {
    padding: 22px 0 24px;
  }
  .construction-template .ct-block__rows {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .construction-template .ct-block__rows > div {
    padding-left: 0;
  }
  .construction-template .ct-block__rows > div:not(:nth-child(3n + 1)) {
    border-left: 0;
  }
  .construction-template .ct-block__rows > div:nth-child(even) {
    padding-left: 16px;
    border-left: 1px solid var(--ct-line-strong);
  }
  .construction-template .ct-feature__photo {
    height: clamp(320px, 70cqi, 560px);
  }
  .construction-template .ct-card,
  .construction-template .ct-card[data-size='l'],
  .construction-template .ct-card[data-size='m'] {
    grid-column: span 6;
  }
  .construction-template .ct-card__photo,
  .construction-template .ct-card[data-size='s'] .ct-card__photo {
    height: auto;
    aspect-ratio: 4 / 3;
  }
  .construction-template .ct-card__view {
    opacity: 1;
    translate: 0 0;
  }
  .construction-template .ct-rise__body {
    display: flex;
    flex-direction: column;
    gap: 36px;
  }
  .construction-template .ct-rise__drawing {
    align-items: center;
  }
  .construction-template .ct-rise__meter {
    align-self: stretch;
  }
  .construction-template .ct-steps li::before {
    display: none;
  }
  .construction-template .ct-card__meta span:nth-child(3) {
    display: none;
  }
  .construction-template .ct-steps {
    align-self: stretch;
    margin-top: 0;
  }
  .construction-template .ct-topbar {
    grid-template-columns: auto 1fr;
  }
  .construction-template .ct-topbar > span:first-child {
    display: none;
  }
  .construction-template .ct-topbar__end {
    white-space: nowrap;
  }
  .construction-template .ct-plan__frame {
    height: clamp(360px, 80cqi, 620px);
  }
  .construction-template .ct-plan__rows {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .construction-template .ct-plan__rows > div:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }
  .construction-template .ct-plan__rows > div:nth-child(n + 3) {
    border-top: 1px solid var(--ct-line);
  }
  .construction-template .ct-safety {
    row-gap: 40px;
  }
  .construction-template .ct-safety__photo,
  .construction-template .ct-safety__body {
    grid-column: 1 / -1;
  }
  .construction-template .ct-safety__photo {
    aspect-ratio: 4 / 3;
  }
  .construction-template .ct-words__mark {
    grid-column: 1 / -1;
    grid-row: auto;
    height: 0.5em;
  }
  .construction-template .ct-words__stack,
  .construction-template .ct-words__nav,
  .construction-template .ct-words__photo {
    grid-column: 1 / -1;
    grid-row: auto;
  }
  .construction-template .ct-words__photo {
    aspect-ratio: 4 / 3;
    margin-top: 40px;
    order: 3;
  }
  .construction-template .ct-practice__side {
    grid-column: 1 / -1;
    margin-top: 40px;
  }
  .construction-template .ct-estimate {
    row-gap: 40px;
  }
  .construction-template .ct-estimate__intro,
  .construction-template .ct-sheet {
    grid-column: 1 / -1;
  }
  .construction-template .ct-estimate__intro {
    position: static;
  }
  .construction-template .ct-menu {
    grid-template-columns: minmax(0, 1fr);
  }
  .construction-template .ct-menu__photo {
    display: none;
  }
}

/* ---------- Phone ---------- */

@container ct (max-width: 599px) {
  .construction-template .ct-eyebrow span:nth-child(3) {
    flex-basis: 100%;
  }
  .construction-template .ct-eyebrow span:nth-child(3)::before {
    content: none;
  }
}
@container ct (max-width: 599px) {
  .construction-template .ct-topbar {
    grid-template-columns: 1fr;
    justify-items: center;
  }
  .construction-template .ct-topbar > span:first-child,
  .construction-template .ct-topbar__end {
    display: none;
  }
  .construction-template .ct-nav__cta {
    display: none;
  }
  .construction-template .ct-brand {
    font-size: 16px;
  }
  .construction-template .ct-hero__title {
    font-size: clamp(56px, 18cqi, 120px);
  }
  .construction-template .ct-hero__foot {
    grid-template-columns: minmax(0, 1fr);
  }
  .construction-template .ct-hero__actions .ct-btn {
    flex: 1;
    justify-content: center;
  }
  .construction-template .ct-hero__media {
    padding: 0 0 30px 30px;
  }
  .construction-template .ct-hero__frame {
    aspect-ratio: 4 / 5;
  }
  .construction-template .ct-hero__media figcaption {
    left: 40px;
    right: 10px;
    bottom: 40px;
  }
  .construction-template .ct-hero__media figcaption .ct-meter {
    display: none;
  }
  .construction-template .ct-dim--v {
    left: 10px;
    bottom: 30px;
  }
  .construction-template .ct-dim--h {
    left: 30px;
    bottom: 10px;
  }
  .construction-template .ct-creds {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .construction-template .ct-creds li:nth-child(n) {
    border-left: 0;
    border-top: 1px solid var(--ct-line);
  }
  .construction-template .ct-creds li:nth-child(-n + 2) {
    border-top: 0;
  }
  .construction-template .ct-creds li:nth-child(even) {
    border-left: 1px solid var(--ct-line);
  }
  .construction-template .ct-creds li {
    padding: 18px 14px;
  }
  .construction-template .ct-fact:nth-child(even) {
    padding-left: 14px;
  }
  .construction-template .ct-card,
  .construction-template .ct-card[data-size='l'],
  .construction-template .ct-card[data-size='m'] {
    grid-column: 1 / -1;
  }
  .construction-template .ct-safety__list {
    grid-template-columns: minmax(0, 1fr);
  }
  .construction-template .ct-inputs {
    grid-template-columns: minmax(0, 1fr);
  }
  .construction-template .ct-sheet__send {
    justify-self: stretch;
    justify-content: center;
  }
  .construction-template .ct-calc > div {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
  .construction-template .ct-calc dd {
    text-align: left;
  }
  .construction-template .ct-plan__note--b {
    display: none;
  }
  .construction-template .ct-foot__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .construction-template .ct-foot__about {
    grid-column: 1 / -1;
  }
  .construction-template .ct-foot__offices {
    grid-template-columns: minmax(0, 1fr);
    grid-row: auto;
  }
  .construction-template .ct-foot__cta-body .ct-btn {
    width: 100%;
    justify-content: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .construction-template *,
  .construction-template *::before,
  .construction-template *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .construction-template [data-reveal] {
    opacity: 1;
    translate: none;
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