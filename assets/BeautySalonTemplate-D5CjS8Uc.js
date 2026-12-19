var e=`/*
 * BeautySalonTemplate: a whole site for a calm, high-end salon and spa.
 * Warm ivory, blush and champagne gold (deep espresso in the dark theme),
 * Cormorant Garamond for the headings, Jost for the rest, arched photo
 * frames and slow, soft motion.
 * Every class starts with .beauty-template so nothing leaks into the rest of
 * your page. The page measures itself (container query units), so it fills
 * any width.
 */
.beauty-template {
  --au-bg: var(--cg-bg, #f8f2eb);
  --au-panel: var(--cg-card, #f1e7dc);
  --au-card: var(--cg-card, #fffaf5);
  --au-fg: var(--cg-fg, #2a1d18);
  --au-gold: #74521f;
  --au-blush: #edd5ca;
  --au-ink: #2a1d18;
  --au-cream: #fbf5ee;
  --au-signal: color-mix(in srgb, var(--au-accent) 55%, #3b2019);
  --au-display: var(--cg-font-display, 'Cormorant Garamond', 'Cormorant', Garamond, 'Times New Roman', serif);
  --au-sans: var(--cg-font-body, Jost, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif);
  --au-gutter: clamp(18px, 3.4cqi, 60px);
  --au-pad: max(var(--au-gutter), calc((100cqi - 1640px) / 2));
  --au-space: clamp(88px, 9cqi, 160px);
  --au-nav: 78px;
  --au-radius: 22px;
  --au-ease: cubic-bezier(0.22, 0.8, 0.2, 1);
  container-type: inline-size;
  position: relative;
  overflow-x: clip;
  background: var(--au-bg);
  color: var(--au-fg);
  font-family: var(--au-sans);
  font-size: 16px;
  font-weight: 400;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.beauty-template[data-theme='dark'] {
  --au-bg: var(--cg-bg, #16100e);
  --au-panel: var(--cg-card, #201714);
  --au-card: var(--cg-card, #281d19);
  --au-fg: var(--cg-fg, #f4e9df);
  --au-gold: #dcbb81;
  --au-blush: #3a2621;
  --au-signal: color-mix(in srgb, var(--au-accent) 72%, #ffffff);
}
/* Colours worked out from the text colour. */
.beauty-template {
  --au-muted: var(--cg-muted, color-mix(in srgb, var(--au-fg) 72%, transparent));
  --au-line: var(--cg-border, color-mix(in srgb, var(--au-fg) 14%, transparent));
  --au-line-strong: color-mix(in srgb, var(--au-fg) 30%, transparent);
  --au-soft: color-mix(in srgb, var(--au-accent) 16%, var(--au-bg));
}
.beauty-template *,
.beauty-template *::before,
.beauty-template *::after {
  box-sizing: border-box;
}
:where(.beauty-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend, address, table) {
  margin: 0;
  padding: 0;
}
:where(.beauty-template) :where(ul, ol) {
  list-style: none;
}
:where(.beauty-template) :where(img, svg) {
  display: block;
  max-width: 100%;
}
:where(.beauty-template) :where(a) {
  color: inherit;
  text-decoration: none;
}
:where(.beauty-template) :where(button, input, select, textarea) {
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
}
:where(.beauty-template) :where(button) {
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
}
:where(.beauty-template) :where(fieldset) {
  border: 0;
  min-width: 0;
}
:where(.beauty-template) :where(address) {
  font-style: normal;
}
:where(.beauty-template) :where(table) {
  border-collapse: collapse;
}
:where(.beauty-template) :where(h1, h2, h3) {
  font-family: var(--au-display);
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -0.015em;
  text-wrap: balance;
}
.beauty-template :where(h1, h2) em {
  font-style: italic;
  font-weight: 400;
  color: var(--au-signal);
}
.beauty-template :focus-visible {
  outline: 2px solid var(--au-signal);
  outline-offset: 3px;
  border-radius: 6px;
}
.beauty-template__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.beauty-template__muted {
  color: var(--au-muted);
}

/* Reveal on scroll. */
.beauty-template [data-reveal] {
  opacity: 0;
  transform: translateY(26px);
  transition:
    opacity 1s var(--au-ease),
    transform 1.1s var(--au-ease);
  transition-delay: calc(var(--au-i, 0) * 110ms);
}
.beauty-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}

/* ── Shared pieces ───────────────────────────────────────── */
.beauty-template__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--au-sans);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.22em;
  line-height: 1.4;
  text-transform: uppercase;
  color: var(--au-gold);
}
.beauty-template__eyebrow svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
.beauty-template__button,
.beauty-template__ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 28px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    background-color 0.35s var(--au-ease),
    color 0.35s var(--au-ease),
    transform 0.35s var(--au-ease),
    box-shadow 0.35s var(--au-ease);
}
.beauty-template__button {
  background: var(--au-accent);
  color: var(--au-on-accent);
  box-shadow: 0 10px 30px -14px color-mix(in srgb, var(--au-accent) 80%, transparent);
}
.beauty-template__button:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 36px -14px color-mix(in srgb, var(--au-accent) 90%, transparent);
}
.beauty-template__ghost {
  border: 1px solid var(--au-line-strong);
}
.beauty-template__ghost:hover {
  background: var(--au-fg);
  color: var(--au-bg);
}
.beauty-template__button[data-wide],
.beauty-template__ghost[data-wide] {
  width: 100%;
}
.beauty-template__button svg,
.beauty-template__link svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.35s var(--au-ease);
}
.beauty-template__button:hover svg,
.beauty-template__link:hover svg {
  transform: translateX(4px);
}
.beauty-template__link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  background: linear-gradient(currentColor, currentColor) 0 100% / 100% 1px no-repeat;
  transition: background-size 0.45s var(--au-ease);
}
.beauty-template__link:hover {
  background-size: 40% 1px;
}
.beauty-template__arch {
  position: relative;
  overflow: hidden;
  border-radius: 999px 999px var(--au-radius) var(--au-radius);
  background: var(--au-panel);
  isolation: isolate;
}
.beauty-template__arch img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.beauty-template__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  align-items: end;
  gap: 18px clamp(24px, 5cqi, 96px);
  margin-bottom: clamp(40px, 5cqi, 72px);
}
.beauty-template__head .beauty-template__eyebrow {
  grid-column: 1 / -1;
}
.beauty-template__head h2 {
  font-size: clamp(44px, 6.4cqi, 104px);
}
.beauty-template__head > p:last-child:not(.beauty-template__eyebrow) {
  max-width: 44ch;
  color: var(--au-muted);
  font-size: clamp(16px, 1.25cqi, 19px);
  justify-self: end;
}
.beauty-template__glow {
  position: absolute;
  inset: -10% -10% auto auto;
  width: min(70cqi, 1000px);
  aspect-ratio: 1;
  pointer-events: none;
  z-index: 0;
  background: var(
    --cg-decoration,
    radial-gradient(closest-side, color-mix(in srgb, var(--au-accent) 30%, transparent), transparent)
  );
  opacity: 0.8;
}
.beauty-template__glow[data-side='left'] {
  inset: auto auto -20% -18%;
}
.beauty-template__glow[data-side='right'] {
  inset: -30% -16% auto auto;
}
.beauty-template__booked:empty {
  display: none;
}
.beauty-template__booked {
  margin-top: 14px;
  padding: 14px 18px;
  border-radius: 14px;
  background: var(--au-soft);
  border: 1px solid color-mix(in srgb, var(--au-accent) 35%, transparent);
  font-size: 15px;
}

/* ── Notice and navbar ───────────────────────────────────── */
.beauty-template__notice {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 9px var(--au-pad);
  background: var(--au-ink);
  color: var(--au-cream);
  font-size: 13px;
  letter-spacing: 0.02em;
  text-align: center;
}
.beauty-template[data-theme='dark'] .beauty-template__notice {
  background: color-mix(in srgb, var(--au-accent) 18%, #0e0908);
}
.beauty-template__notice svg {
  flex: none;
  width: 11px;
  height: 11px;
  fill: #e7c88f;
}
.beauty-template__notice button {
  margin-left: 4px;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.beauty-template__notice :focus-visible {
  outline-color: #e7c88f;
}
.beauty-template__nav {
  position: sticky;
  top: 0;
  z-index: 30;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  height: var(--au-nav);
  padding: 0 var(--au-pad);
  background: color-mix(in srgb, var(--au-bg) 88%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
  border-bottom: 1px solid transparent;
  transition:
    border-color 0.4s var(--au-ease),
    height 0.4s var(--au-ease);
}
.beauty-template__nav[data-scrolled] {
  border-bottom-color: var(--au-line);
  height: 66px;
}
.beauty-template__nav-links {
  display: flex;
  gap: clamp(16px, 2.2cqi, 36px);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.beauty-template__nav-links a {
  position: relative;
  padding: 6px 0;
}
.beauty-template__nav-links a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s var(--au-ease);
}
.beauty-template__nav-links a:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
.beauty-template__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--au-display);
  font-size: clamp(28px, 2.4cqi, 36px);
  font-weight: 500;
  letter-spacing: 0.06em;
  line-height: 1;
}
.beauty-template__brand svg {
  width: 16px;
  height: 16px;
  fill: var(--au-gold);
  transition: transform 0.8s var(--au-ease);
}
.beauty-template__brand:hover svg {
  transform: rotate(90deg);
}
.beauty-template__nav-end {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 18px;
}
.beauty-template__status {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 13px;
  color: var(--au-muted);
  white-space: nowrap;
}
.beauty-template__status i {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--au-line-strong);
}
.beauty-template__status[data-open] i {
  background: #4f9a6c;
  box-shadow: 0 0 0 0 rgb(79 154 108 / 0.5);
  animation: au-pulse 2.4s infinite;
}
@keyframes au-pulse {
  70% {
    box-shadow: 0 0 0 8px rgb(79 154 108 / 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgb(79 154 108 / 0);
  }
}
.beauty-template__nav-cta {
  min-height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid var(--au-fg);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    background-color 0.35s var(--au-ease),
    color 0.35s var(--au-ease);
}
.beauty-template__nav-cta:hover {
  background: var(--au-fg);
  color: var(--au-bg);
}
.beauty-template__burger {
  display: none;
  justify-self: end;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid var(--au-line-strong);
  place-content: center;
  gap: 6px;
}
.beauty-template__burger i {
  display: block;
  width: 18px;
  height: 1.5px;
  background: currentColor;
  transition: transform 0.4s var(--au-ease);
}
.beauty-template__nav[data-open] .beauty-template__burger i:first-child {
  transform: translateY(3.75px) rotate(45deg);
}
.beauty-template__nav[data-open] .beauty-template__burger i:last-child {
  transform: translateY(-3.75px) rotate(-45deg);
}
.beauty-template__sheet {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  padding: 28px var(--au-pad) 34px;
  background: var(--au-bg);
  border-bottom: 1px solid var(--au-line);
  box-shadow: 0 30px 60px -30px rgb(42 29 24 / 0.35);
}
.beauty-template__sheet[hidden] {
  display: none;
}
.beauty-template__sheet ul {
  display: grid;
  gap: 4px;
  margin-bottom: 22px;
}
.beauty-template__sheet li {
  animation: au-rise 0.6s var(--au-ease) both;
  animation-delay: calc(var(--au-i) * 60ms);
}
.beauty-template__sheet a {
  display: block;
  padding: 8px 0;
  font-family: var(--au-display);
  font-size: 34px;
  line-height: 1.1;
  border-bottom: 1px solid var(--au-line);
}
.beauty-template__sheet-note {
  margin-bottom: 18px;
  color: var(--au-muted);
  font-size: 14px;
}
.beauty-template__sheet .beauty-template__button {
  width: 100%;
}
@keyframes au-rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}

/* ── Hero ────────────────────────────────────────────────── */
.beauty-template__hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: clamp(32px, 5cqi, 96px);
  min-height: min(calc(100svh - var(--au-nav) - 38px), 980px);
  padding: clamp(40px, 5cqi, 88px) var(--au-pad) clamp(64px, 7cqi, 120px);
  isolation: isolate;
}
.beauty-template__hero > .beauty-template__glow {
  inset: -18% -12% auto auto;
}
.beauty-template__hero-copy {
  position: relative;
  z-index: 1;
  display: grid;
  justify-items: start;
  gap: clamp(22px, 2.2cqi, 34px);
  animation: au-rise 1.1s var(--au-ease) both;
}
.beauty-template__hero-title {
  font-size: clamp(56px, 8.4cqi, 152px);
  line-height: 0.92;
  letter-spacing: -0.03em;
}
.beauty-template__hero-title em {
  padding-right: 0.06em;
}
.beauty-template__hero-lead {
  max-width: 46ch;
  font-size: clamp(17px, 1.35cqi, 21px);
  color: var(--au-muted);
}
.beauty-template__hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px 30px;
}
.beauty-template__hero-facts {
  display: flex;
  flex-wrap: wrap;
  gap: 18px clamp(28px, 3.4cqi, 56px);
  width: 100%;
  padding-top: clamp(20px, 2cqi, 30px);
  border-top: 1px solid var(--au-line);
}
.beauty-template__hero-facts dt {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--au-muted);
}
.beauty-template__hero-facts dd {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--au-display);
  font-size: clamp(32px, 2.8cqi, 44px);
  line-height: 1.2;
}
.beauty-template__hero-art {
  position: relative;
  justify-self: center;
  width: min(100%, 600px);
  padding: 0 0 6% 10%;
}
.beauty-template__hero-main {
  aspect-ratio: 0.78;
  box-shadow: 0 40px 80px -40px rgb(42 29 24 / 0.45);
  animation: au-unveil 1.6s var(--au-ease) both;
}
.beauty-template__hero-main img {
  transform: scale(calc(1.14 - var(--au-p, 0.5) * 0.12));
}
@keyframes au-unveil {
  from {
    clip-path: inset(100% 0 0 0);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}
.beauty-template__hero-round {
  position: absolute;
  left: 0;
  bottom: 14%;
  width: 34%;
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  border: 6px solid var(--au-bg);
  box-shadow: 0 24px 50px -24px rgb(42 29 24 / 0.5);
  translate: 0 calc((0.5 - var(--au-p, 0.5)) * 60px);
  animation: au-rise 1.4s 0.5s var(--au-ease) both;
}
.beauty-template__hero-round img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.beauty-template__hero-chair {
  position: absolute;
  right: -4%;
  bottom: 0;
  display: grid;
  justify-items: start;
  gap: 2px;
  min-width: 230px;
  padding: 18px 22px;
  border-radius: 18px;
  background: var(--au-card);
  border: 1px solid var(--au-line);
  box-shadow: 0 24px 50px -26px rgb(42 29 24 / 0.45);
  animation: au-rise 1.2s 0.8s var(--au-ease) both;
}
.beauty-template__hero-chair span {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--au-gold);
}
.beauty-template__hero-chair strong {
  font-family: var(--au-display);
  font-size: 26px;
  font-weight: 500;
  line-height: 1.2;
}
.beauty-template__hero-chair button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--au-signal);
}
.beauty-template__hero-chair button svg {
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}
.beauty-template__hero-ring {
  position: absolute;
  top: -4%;
  right: -6%;
  width: 26%;
  overflow: visible;
  animation: au-spin 36s linear infinite;
}
.beauty-template__hero-ring text {
  font-family: var(--au-sans);
  font-size: 14px;
  font-weight: 500;
  text-transform: uppercase;
  fill: var(--au-gold);
}
@keyframes au-spin {
  to {
    transform: rotate(360deg);
  }
}

/* ── Promise strip ───────────────────────────────────────── */
.beauty-template__promise {
  padding: 0 var(--au-pad);
}
.beauty-template__promise ul {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--au-line);
  border-bottom: 1px solid var(--au-line);
}
.beauty-template__promise li {
  display: flex;
  gap: 14px;
  padding: clamp(22px, 2.4cqi, 34px) clamp(14px, 2cqi, 30px);
}
.beauty-template__promise li + li {
  border-left: 1px solid var(--au-line);
}
.beauty-template__promise svg {
  flex: none;
  width: 14px;
  height: 14px;
  margin-top: 6px;
  fill: var(--au-gold);
}
.beauty-template__promise strong {
  display: block;
  font-family: var(--au-display);
  font-size: 22px;
  font-weight: 500;
  line-height: 1.2;
}
.beauty-template__promise span {
  display: block;
  margin-top: 4px;
  font-size: 14px;
  color: var(--au-muted);
}

/* ── Service menu ────────────────────────────────────────── */
.beauty-template__menu {
  padding: var(--au-space) var(--au-pad) 0;
}
.beauty-template__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: clamp(30px, 3.4cqi, 52px);
}
.beauty-template__tabs [role='tab'] {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 26px;
  border-radius: 999px;
  border: 1px solid var(--au-line-strong);
  font-family: var(--au-display);
  font-size: 24px;
  line-height: 1;
  transition:
    background-color 0.35s var(--au-ease),
    color 0.35s var(--au-ease),
    border-color 0.35s var(--au-ease);
}
.beauty-template__tabs [role='tab'] small {
  font-family: var(--au-sans);
  font-size: 12px;
  opacity: 0.75;
}
.beauty-template__tabs [role='tab']:hover {
  border-color: var(--au-fg);
}
.beauty-template__tabs [role='tab'][aria-selected='true'] {
  background: var(--au-fg);
  border-color: var(--au-fg);
  color: var(--au-bg);
}
.beauty-template__menu-panel {
  display: grid;
  grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.28fr);
  gap: clamp(32px, 5cqi, 100px);
  align-items: start;
}
.beauty-template__menu-panel:focus-visible {
  outline-offset: 12px;
}
.beauty-template__menu-art {
  position: sticky;
  top: calc(var(--au-nav) + 24px);
  display: grid;
  gap: 20px;
  animation: au-rise 0.9s var(--au-ease) both;
}
.beauty-template__menu-art .beauty-template__arch {
  aspect-ratio: 0.82;
}
.beauty-template__menu-art figcaption {
  display: grid;
  gap: 6px;
}
.beauty-template__menu-art strong {
  font-family: var(--au-display);
  font-size: 28px;
  font-weight: 500;
  line-height: 1.15;
}
.beauty-template__menu-art span {
  color: var(--au-muted);
  max-width: 42ch;
}
.beauty-template__services {
  border-top: 1px solid var(--au-line-strong);
}
.beauty-template__service {
  padding: clamp(22px, 2.4cqi, 32px) 0;
  border-bottom: 1px solid var(--au-line);
  animation: au-rise 0.8s var(--au-ease) both;
  animation-delay: calc(var(--au-i, 0) * 80ms);
}
.beauty-template__service-top {
  display: flex;
  align-items: baseline;
  gap: 16px;
}
.beauty-template__service h3 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  font-size: clamp(26px, 2.5cqi, 38px);
  line-height: 1.1;
}
.beauty-template__service-top > i {
  flex: 1;
  min-width: 24px;
  border-bottom: 1px dotted var(--au-line-strong);
  transform: translateY(-6px);
}
.beauty-template__price {
  font-family: var(--au-display);
  font-size: clamp(26px, 2.5cqi, 38px);
  font-weight: 500;
  line-height: 1.1;
  white-space: nowrap;
}
.beauty-template__price small {
  font-family: var(--au-sans);
  font-size: 13px;
  font-weight: 400;
  color: var(--au-muted);
}
.beauty-template__badge {
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--au-soft);
  border: 1px solid color-mix(in srgb, var(--au-accent) 40%, transparent);
  font-family: var(--au-sans);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  line-height: 1.4;
}
.beauty-template__service-bottom {
  display: flex;
  align-items: center;
  gap: 12px 22px;
  margin-top: 10px;
}
.beauty-template__service-bottom p {
  flex: 1;
  color: var(--au-muted);
}
.beauty-template__time {
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--au-muted);
  white-space: nowrap;
}
.beauty-template__service-bottom button {
  min-height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--au-line-strong);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  transition:
    background-color 0.35s var(--au-ease),
    color 0.35s var(--au-ease),
    border-color 0.35s var(--au-ease);
}
.beauty-template__service-bottom button:hover {
  background: var(--au-accent);
  border-color: var(--au-accent);
  color: var(--au-on-accent);
}

/* ── Before & after ──────────────────────────────────────── */
.beauty-template__results {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(36px, 6cqi, 120px);
  margin-top: var(--au-space);
  padding: var(--au-space) var(--au-pad);
  background: var(--au-panel);
  overflow: hidden;
  isolation: isolate;
}
.beauty-template__results-copy {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 22px;
  justify-items: start;
}
.beauty-template__results-copy h2 {
  font-size: clamp(44px, 6cqi, 96px);
}
.beauty-template__results-copy > p:not(.beauty-template__eyebrow) {
  max-width: 42ch;
  color: var(--au-muted);
}
.beauty-template__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.beauty-template__chips button {
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  border: 1px solid var(--au-line-strong);
  font-size: 14px;
  transition:
    background-color 0.35s var(--au-ease),
    color 0.35s var(--au-ease);
}
.beauty-template__chips button[aria-pressed='true'] {
  background: var(--au-fg);
  border-color: var(--au-fg);
  color: var(--au-bg);
}
.beauty-template__results-copy > .beauty-template__results-note {
  min-height: 3.3em;
  font-family: var(--au-display);
  font-size: 24px;
  font-style: italic;
  line-height: 1.35;
  color: var(--au-fg);
}
.beauty-template__results-art {
  position: relative;
  z-index: 1;
}
.beauty-template__compare {
  position: relative;
  aspect-ratio: 0.86;
  overflow: hidden;
  border-radius: 999px 999px var(--au-radius) var(--au-radius);
  background: var(--au-bg);
  cursor: ew-resize;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  box-shadow: 0 40px 80px -40px rgb(42 29 24 / 0.45);
}
.beauty-template__compare img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
.beauty-template__compare-before {
  position: absolute;
  inset: 0;
  clip-path: inset(0 calc(100% - var(--au-pos, 50%)) 0 0);
}
.beauty-template__compare-before img {
  filter: saturate(0.45) contrast(0.86) brightness(0.92) sepia(0.12);
}
.beauty-template__compare-tag {
  position: absolute;
  bottom: 22px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgb(22 16 14 / 0.66);
  color: #fbf5ee;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
.beauty-template__compare-tag[data-side='before'] {
  left: 22px;
}
.beauty-template__compare-tag[data-side='after'] {
  right: 22px;
}
.beauty-template__compare-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--au-pos, 50%);
  width: 2px;
  margin-left: -1px;
  background: #fbf5ee;
  box-shadow: 0 0 12px rgb(0 0 0 / 0.25);
  pointer-events: none;
}
.beauty-template__compare-line i {
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin: -28px 0 0 -28px;
  border-radius: 50%;
  background: var(--au-accent);
  color: var(--au-on-accent);
  border: 3px solid #fbf5ee;
  box-shadow: 0 10px 24px -8px rgb(0 0 0 / 0.4);
  transition: transform 0.3s var(--au-ease);
}
.beauty-template__compare:hover .beauty-template__compare-line i {
  transform: scale(1.08);
}
.beauty-template__compare-line svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.beauty-template__compare-range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}
.beauty-template__compare:has(.beauty-template__compare-range:focus-visible) .beauty-template__compare-line i {
  outline: 3px solid #fbf5ee;
  outline-offset: 3px;
  box-shadow: 0 0 0 9px var(--au-signal);
}

/* ── Booking desk ────────────────────────────────────────── */
.beauty-template__desk {
  padding: var(--au-space) var(--au-pad);
}
.beauty-template__desk-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(320px, 0.75fr);
  gap: clamp(24px, 3cqi, 48px);
  align-items: start;
}
.beauty-template__steps {
  display: grid;
  gap: 14px;
}
.beauty-template__step {
  padding: clamp(20px, 2.2cqi, 32px);
  border-radius: var(--au-radius);
  background: var(--au-card);
  border: 1px solid var(--au-line);
}
.beauty-template__step legend {
  float: left;
  width: 100%;
  display: flex;
  align-items: baseline;
  gap: 14px;
  margin-bottom: 18px;
  font-family: var(--au-display);
  font-size: 28px;
  font-weight: 500;
  line-height: 1.1;
}
.beauty-template__step legend + * {
  clear: both;
}
.beauty-template__step legend span {
  font-family: var(--au-sans);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.18em;
  color: var(--au-gold);
}
.beauty-template__select {
  position: relative;
  display: block;
}
.beauty-template__select select {
  width: 100%;
  min-height: 58px;
  padding: 0 52px 0 20px;
  border-radius: 14px;
  border: 1px solid var(--au-line-strong);
  background: var(--au-bg);
  font-size: 16px;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
}
.beauty-template__select select:focus-visible {
  outline: 2px solid var(--au-signal);
  outline-offset: 2px;
}
.beauty-template__select option,
.beauty-template__select optgroup {
  background: var(--au-card);
  color: var(--au-fg);
}
.beauty-template__select svg {
  position: absolute;
  right: 20px;
  top: 50%;
  width: 18px;
  height: 18px;
  margin-top: -9px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  pointer-events: none;
}
.beauty-template__artist-pick {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
  gap: 10px;
}
.beauty-template__days {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
}
.beauty-template__artist-pick label,
.beauty-template__days label,
.beauty-template__slots label,
.beauty-template__amounts label {
  position: relative;
  display: block;
}
.beauty-template__artist-pick input,
.beauty-template__days input,
.beauty-template__slots input,
.beauty-template__amounts input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.beauty-template input:disabled {
  cursor: not-allowed;
}
.beauty-template__pick {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 2px;
  height: 100%;
  padding: 14px 6px 12px;
  border-radius: 16px;
  border: 1px solid var(--au-line);
  background: var(--au-bg);
  text-align: center;
  transition:
    border-color 0.3s var(--au-ease),
    background-color 0.3s var(--au-ease);
}
.beauty-template__pick img,
.beauty-template__any {
  width: 54px;
  height: 54px;
  margin-bottom: 6px;
  border-radius: 50%;
  object-fit: cover;
}
.beauty-template__any {
  display: grid;
  place-items: center;
  background: var(--au-soft);
}
.beauty-template__any svg {
  width: 20px;
  height: 20px;
  fill: var(--au-gold);
}
.beauty-template__pick b {
  font-weight: 500;
  font-size: 15px;
  line-height: 1.3;
}
.beauty-template__pick small {
  font-size: 12px;
  color: var(--au-muted);
  line-height: 1.3;
}
.beauty-template__days .beauty-template__pick b {
  font-family: var(--au-display);
  font-size: 30px;
  font-weight: 500;
  line-height: 1.1;
}
.beauty-template__days .beauty-template__pick small:first-child {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--au-fg);
}
.beauty-template label:hover > input:not(:disabled) + .beauty-template__pick {
  border-color: var(--au-line-strong);
}
.beauty-template input:checked + .beauty-template__pick {
  border-color: var(--au-fg);
  background: var(--au-soft);
  box-shadow: inset 0 0 0 1px var(--au-fg);
}
.beauty-template input:focus-visible + .beauty-template__pick,
.beauty-template__slots input:focus-visible + span,
.beauty-template__amounts input:focus-visible + span {
  outline: 2px solid var(--au-signal);
  outline-offset: 3px;
}
.beauty-template__days label[data-closed] .beauty-template__pick {
  background: repeating-linear-gradient(-45deg, transparent 0 6px, var(--au-line) 6px 7px);
}
.beauty-template__days input:disabled:not(:checked) + .beauty-template__pick b {
  color: var(--au-muted);
}
.beauty-template__slots {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  gap: 8px;
}
.beauty-template__slots span {
  display: grid;
  place-items: center;
  min-height: 48px;
  border-radius: 12px;
  border: 1px solid var(--au-line-strong);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  transition:
    background-color 0.3s var(--au-ease),
    color 0.3s var(--au-ease),
    border-color 0.3s var(--au-ease);
}
.beauty-template__slots label:hover input:not(:disabled) + span {
  border-color: var(--au-fg);
}
.beauty-template__slots input:checked + span {
  background: var(--au-fg);
  border-color: var(--au-fg);
  color: var(--au-bg);
}
.beauty-template__slots label[data-state='taken'] span,
.beauty-template__slots label[data-state='past'] span {
  border-style: dashed;
  border-color: var(--au-line-strong);
  color: var(--au-muted);
  text-decoration: line-through;
}
.beauty-template__legend {
  display: flex;
  gap: 18px;
  margin-top: 14px;
  font-size: 13px;
  color: var(--au-muted);
}
.beauty-template__legend span {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.beauty-template__legend i {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  border: 1px solid var(--au-line-strong);
}
.beauty-template__legend i[data-state='taken'] {
  border-style: dashed;
}
.beauty-template__summary {
  position: sticky;
  top: calc(var(--au-nav) + 20px);
  display: grid;
  gap: 18px;
  padding: clamp(24px, 2.6cqi, 38px);
  border-radius: var(--au-radius);
  background: var(--au-ink);
  color: var(--au-cream);
  --au-muted: color-mix(in srgb, var(--au-cream) 74%, transparent);
  --au-line: color-mix(in srgb, var(--au-cream) 16%, transparent);
  --au-line-strong: color-mix(in srgb, var(--au-cream) 40%, transparent);
  --au-signal: color-mix(in srgb, var(--au-accent) 72%, #ffffff);
  --au-soft: color-mix(in srgb, var(--au-accent) 22%, var(--au-ink));
  box-shadow: 0 40px 80px -40px rgb(42 29 24 / 0.6);
  isolation: isolate;
  overflow: hidden;
}
.beauty-template[data-theme='dark'] .beauty-template__summary {
  background: var(--au-card);
  color: var(--au-fg);
  border: 1px solid var(--au-line);
  --au-muted: color-mix(in srgb, var(--au-fg) 74%, transparent);
  --au-line: color-mix(in srgb, var(--au-fg) 14%, transparent);
  --au-line-strong: color-mix(in srgb, var(--au-fg) 36%, transparent);
}
.beauty-template__summary::before {
  content: '';
  position: absolute;
  inset: auto -30% -40% auto;
  width: 90%;
  aspect-ratio: 1;
  z-index: -1;
  background: var(
    --cg-decoration,
    radial-gradient(closest-side, color-mix(in srgb, var(--au-accent) 36%, transparent), transparent)
  );
}
.beauty-template__summary-kicker {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--au-signal);
}
.beauty-template__summary h3 {
  font-size: clamp(32px, 2.8cqi, 42px);
  line-height: 1.05;
}
.beauty-template__summary dl {
  display: grid;
  border-top: 1px solid var(--au-line);
}
.beauty-template__summary dl div {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 11px 0;
  border-bottom: 1px solid var(--au-line);
  font-size: 15px;
}
.beauty-template__summary dt {
  color: var(--au-muted);
}
.beauty-template__summary dd {
  text-align: right;
}
.beauty-template__fields {
  display: grid;
  gap: 10px;
}
.beauty-template__fields label {
  display: grid;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--au-muted);
}
.beauty-template__fields input,
.beauty-template__inline input {
  width: 100%;
  min-height: 50px;
  padding: 0 16px;
  border-radius: 12px;
  border: 1px solid var(--au-line-strong);
  background: transparent;
  font-size: 16px;
  letter-spacing: 0;
  text-transform: none;
  color: inherit;
}
.beauty-template__fields input::placeholder,
.beauty-template__inline input::placeholder {
  color: var(--au-muted);
  opacity: 0.62;
}
.beauty-template__fields input:focus-visible,
.beauty-template__inline input:focus-visible {
  outline: 2px solid var(--au-signal);
  outline-offset: 1px;
}
.beauty-template__fine {
  font-size: 13px;
  color: var(--au-muted);
  text-align: center;
}
.beauty-template__summary .beauty-template__booked {
  margin: 0;
  color: inherit;
}

/* ── Artists ─────────────────────────────────────────────── */
.beauty-template__artists {
  padding: var(--au-space) var(--au-pad);
  border-top: 1px solid var(--au-line);
}
.beauty-template__team {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(20px, 2.4cqi, 40px);
}
.beauty-template__artist {
  display: grid;
  align-content: start;
  gap: 10px;
}
.beauty-template__artist:nth-child(even) {
  margin-top: clamp(0px, 5cqi, 80px);
}
.beauty-template__artist figure {
  position: relative;
  margin-bottom: 10px;
}
.beauty-template__artist .beauty-template__arch {
  aspect-ratio: 0.78;
}
.beauty-template__artist .beauty-template__arch img {
  transition: transform 1.2s var(--au-ease);
}
.beauty-template__artist blockquote {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  padding: 16px 18px;
  border-radius: 16px;
  background: color-mix(in srgb, var(--au-card) 94%, transparent);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  font-family: var(--au-display);
  font-size: 19px;
  font-style: italic;
  line-height: 1.3;
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity 0.5s var(--au-ease),
    transform 0.5s var(--au-ease);
}
.beauty-template__artist:hover blockquote,
.beauty-template__artist:focus-within blockquote {
  opacity: 1;
  transform: none;
}
.beauty-template__artist:hover .beauty-template__arch img {
  transform: scale(1.05);
}
.beauty-template__artist h3 {
  font-size: clamp(28px, 2.4cqi, 36px);
}
.beauty-template__role {
  font-size: 14px;
  color: var(--au-muted);
}
.beauty-template__skills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 4px 0 6px;
}
.beauty-template__skills li {
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--au-line-strong);
  font-size: 12px;
}
.beauty-template__artist .beauty-template__link {
  justify-self: start;
}

/* ── Rituals ─────────────────────────────────────────────── */
.beauty-template__rituals {
  padding: var(--au-space) var(--au-pad);
  background: var(--au-panel);
}
.beauty-template__plans {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 2cqi, 30px);
  align-items: stretch;
}
.beauty-template__plan {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: clamp(56px, 5cqi, 84px) clamp(26px, 2.8cqi, 44px) clamp(26px, 2.8cqi, 44px);
  border-radius: 240px 240px var(--au-radius) var(--au-radius);
  background: var(--au-card);
  border: 1px solid var(--au-line);
  text-align: center;
  isolation: isolate;
  overflow: hidden;
}
.beauty-template__plan[data-featured] {
  background: var(--au-ink);
  color: var(--au-cream);
  border-color: transparent;
  --au-muted: color-mix(in srgb, var(--au-cream) 74%, transparent);
  --au-line: color-mix(in srgb, var(--au-cream) 16%, transparent);
  --au-line-strong: color-mix(in srgb, var(--au-cream) 34%, transparent);
  --au-gold: #e2c38b;
  --au-signal: color-mix(in srgb, var(--au-accent) 72%, #ffffff);
  box-shadow: 0 40px 80px -40px rgb(42 29 24 / 0.6);
}
.beauty-template[data-theme='dark'] .beauty-template__plan[data-featured] {
  background: color-mix(in srgb, var(--au-accent) 20%, #1d1411);
  border-color: color-mix(in srgb, var(--au-accent) 40%, transparent);
}
.beauty-template__plan[data-featured]::before {
  content: '';
  position: absolute;
  inset: -30% -30% auto;
  height: 70%;
  z-index: -1;
  background: var(
    --cg-decoration,
    radial-gradient(closest-side, color-mix(in srgb, var(--au-accent) 40%, transparent), transparent)
  );
}
.beauty-template__plan-kind {
  display: grid;
  gap: 10px;
  justify-items: center;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--au-gold);
}
.beauty-template__plan-kind span {
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--au-line-strong);
  color: var(--au-muted);
  letter-spacing: 0.12em;
  font-size: 11px;
}
.beauty-template__plan h3 {
  font-size: clamp(34px, 3cqi, 48px);
}
.beauty-template__plan-price {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 8px;
}
.beauty-template__plan-price b {
  font-family: var(--au-display);
  font-size: clamp(52px, 4.6cqi, 72px);
  font-weight: 500;
  line-height: 1;
}
.beauty-template__plan-price small {
  font-size: 14px;
  color: var(--au-muted);
}
.beauty-template__plan-text {
  color: var(--au-muted);
}
.beauty-template__plan ul {
  display: grid;
  gap: 10px;
  margin: 6px 0 10px;
  padding-top: 18px;
  border-top: 1px solid var(--au-line);
  text-align: left;
}
.beauty-template__plan li {
  display: flex;
  gap: 12px;
  font-size: 15px;
}
.beauty-template__plan li svg {
  flex: none;
  width: 11px;
  height: 11px;
  margin-top: 7px;
  fill: var(--au-gold);
}
.beauty-template__plan > button {
  margin-top: auto;
}

/* ── Lookbook ────────────────────────────────────────────── */
.beauty-template__look {
  padding: var(--au-space) 0;
}
.beauty-template__look-head {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: clamp(30px, 3.6cqi, 56px);
  padding: 0 var(--au-pad);
}
.beauty-template__look-head h2 {
  margin-top: 14px;
  font-size: clamp(44px, 6.4cqi, 104px);
}
.beauty-template__look-nav {
  display: flex;
  gap: 10px;
}
.beauty-template__look-nav button,
.beauty-template__quote-nav button {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  border: 1px solid var(--au-line-strong);
  transition:
    background-color 0.3s var(--au-ease),
    color 0.3s var(--au-ease);
}
.beauty-template__look-nav button:hover,
.beauty-template__quote-nav button:hover {
  background: var(--au-fg);
  color: var(--au-bg);
}
.beauty-template__look-nav button:first-child svg,
.beauty-template__quote-nav button:first-child svg {
  transform: scaleX(-1);
}
.beauty-template__look-nav svg,
.beauty-template__quote-nav svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.beauty-template__look-row {
  display: flex;
  align-items: flex-end;
  gap: clamp(14px, 1.8cqi, 28px);
  padding: 8px var(--au-pad) 10px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 var(--au-pad);
  scrollbar-width: none;
  overscroll-behavior-x: contain;
}
.beauty-template__look-row::-webkit-scrollbar {
  display: none;
}
.beauty-template__look-row:focus-visible {
  outline-offset: -2px;
}
.beauty-template__look-row li {
  flex: 0 0 clamp(240px, 26cqi, 420px);
  scroll-snap-align: start;
}
.beauty-template__look-row figure > img {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: var(--au-radius);
  background: var(--au-panel);
}
.beauty-template__look-row li:nth-child(odd) figure > img {
  border-radius: 999px 999px var(--au-radius) var(--au-radius);
}
.beauty-template__look-row li[data-tall] figure > img {
  aspect-ratio: 0.74;
}
.beauty-template__look-row figcaption {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  padding-top: 14px;
}
.beauty-template__look-row strong {
  font-family: var(--au-display);
  font-size: 22px;
  font-weight: 500;
  line-height: 1.2;
}
.beauty-template__look-row figcaption span {
  font-size: 13px;
  color: var(--au-muted);
  white-space: nowrap;
}

/* ── Reviews ─────────────────────────────────────────────── */
.beauty-template__reviews {
  display: grid;
  grid-template-columns: minmax(260px, 0.6fr) minmax(0, 1.4fr);
  gap: clamp(36px, 6cqi, 120px);
  padding: var(--au-space) var(--au-pad);
  border-top: 1px solid var(--au-line);
}
.beauty-template__score {
  display: grid;
  justify-items: start;
  align-content: start;
  gap: 12px;
}
.beauty-template__score-big {
  font-family: var(--au-display);
  font-size: clamp(96px, 10cqi, 160px);
  font-weight: 500;
  line-height: 0.9;
  margin-top: 10px;
}
.beauty-template__score-big small {
  font-size: 0.3em;
  color: var(--au-muted);
}
.beauty-template__stars {
  display: inline-flex;
  gap: 3px;
}
.beauty-template__stars svg {
  width: 17px;
  height: 17px;
  fill: var(--au-line-strong);
}
.beauty-template__stars svg[data-on] {
  fill: var(--au-gold);
}
.beauty-template__hero-facts .beauty-template__stars svg {
  width: 14px;
  height: 14px;
}
.beauty-template__bars {
  display: grid;
  gap: 8px;
  width: 100%;
  margin-top: 14px;
  font-size: 13px;
}
.beauty-template__bars li {
  display: grid;
  grid-template-columns: 54px 1fr 38px;
  align-items: center;
  gap: 12px;
  color: var(--au-muted);
}
.beauty-template__bars li span:last-child {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.beauty-template__bars i {
  height: 4px;
  border-radius: 4px;
  background: var(--au-line);
  overflow: hidden;
}
.beauty-template__bars b {
  display: block;
  height: 100%;
  background: var(--au-gold);
}
.beauty-template__quote {
  display: grid;
  align-content: space-between;
  gap: 36px;
}
.beauty-template__quote figure {
  display: grid;
  gap: 26px;
  animation: au-rise 0.8s var(--au-ease) both;
}
.beauty-template__quote blockquote {
  font-family: var(--au-display);
  font-size: clamp(30px, 3.4cqi, 54px);
  font-weight: 400;
  font-style: italic;
  line-height: 1.18;
  letter-spacing: -0.01em;
  text-wrap: pretty;
}
.beauty-template__quote figcaption {
  display: flex;
  align-items: center;
  gap: 14px;
}
.beauty-template__quote figcaption > span {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--au-soft);
  font-family: var(--au-display);
  font-size: 24px;
}
.beauty-template__quote figcaption strong {
  display: block;
  font-weight: 500;
}
.beauty-template__quote figcaption small {
  font-size: 14px;
  color: var(--au-muted);
}
.beauty-template__quote-nav {
  display: flex;
  align-items: center;
  gap: 18px;
}
.beauty-template__quote-nav p {
  font-family: var(--au-display);
  font-size: 22px;
  font-variant-numeric: tabular-nums;
}
.beauty-template__quote-nav p span {
  color: var(--au-muted);
}

/* ── Gift card ───────────────────────────────────────────── */
.beauty-template__gift {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(36px, 6cqi, 120px);
  margin: 0 var(--au-gutter);
  padding: clamp(56px, 7cqi, 120px) clamp(24px, 6cqi, 110px);
  border-radius: clamp(24px, 3cqi, 44px);
  background: var(--au-blush);
  overflow: hidden;
  isolation: isolate;
}
.beauty-template__card-wrap {
  position: relative;
  z-index: 1;
  perspective: 1200px;
  display: grid;
  place-items: center;
}
.beauty-template__card {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  width: min(100%, 480px);
  aspect-ratio: 1.6;
  padding: clamp(20px, 2.6cqi, 36px);
  border-radius: 22px;
  background:
    var(
      --cg-decoration,
      radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--au-accent) 55%, transparent), transparent 60%)
    ),
    linear-gradient(140deg, #2d1f1a, #1b1310);
  color: #f6ebdf;
  box-shadow:
    0 40px 70px -30px rgb(42 29 24 / 0.55),
    inset 0 0 0 1px rgb(231 200 143 / 0.28);
  transform: rotateY(calc((var(--au-p, 0.5) - 0.5) * 24deg)) rotateX(calc((0.5 - var(--au-p, 0.5)) * 10deg))
    rotate(-4deg);
  overflow: hidden;
}
.beauty-template__card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 30%, rgb(255 255 255 / 0.12) 45%, transparent 60%);
  transform: translateX(calc((var(--au-p, 0.5) - 0.5) * 160%));
}
.beauty-template__card-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--au-display);
  font-size: clamp(22px, 2cqi, 30px);
  letter-spacing: 0.06em;
  line-height: 1.1;
}
.beauty-template__card-brand svg {
  width: 14px;
  height: 14px;
  fill: #e7c88f;
}
.beauty-template__card-kind {
  align-self: end;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: #e7c88f;
}
.beauty-template__card b {
  font-family: var(--au-display);
  font-size: clamp(52px, 5.6cqi, 88px);
  font-weight: 500;
  line-height: 1;
}
.beauty-template__card-line {
  margin-top: 6px;
  font-size: 12px;
  letter-spacing: 0.08em;
  opacity: 0.8;
}
.beauty-template__gift-copy {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 20px;
  justify-items: start;
}
.beauty-template__gift-copy h2 {
  font-size: clamp(44px, 5.4cqi, 88px);
}
.beauty-template__gift-copy > p:not(.beauty-template__eyebrow) {
  max-width: 42ch;
  color: var(--au-muted);
}
.beauty-template__gift-form {
  display: grid;
  gap: 16px;
  width: 100%;
}
.beauty-template__gift-form legend {
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--au-muted);
}
.beauty-template__amounts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.beauty-template__amounts span {
  display: grid;
  place-items: center;
  min-width: 84px;
  min-height: 50px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid var(--au-line-strong);
  font-family: var(--au-display);
  font-size: 22px;
  transition:
    background-color 0.3s var(--au-ease),
    color 0.3s var(--au-ease);
}
.beauty-template__amounts input:checked + span {
  background: var(--au-fg);
  border-color: var(--au-fg);
  color: var(--au-bg);
}
.beauty-template__inline {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 10px;
}
.beauty-template__inline > span {
  flex: 1 0 100%;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--au-muted);
}
.beauty-template__inline > input,
.beauty-template__inline > label {
  flex: 1 1 220px;
}
.beauty-template__inline input {
  min-height: 52px;
  border-radius: 999px;
  padding: 0 22px;
  background: color-mix(in srgb, var(--au-bg) 60%, transparent);
}

/* ── FAQ ─────────────────────────────────────────────────── */
.beauty-template__faq {
  padding: var(--au-space) var(--au-pad);
}
.beauty-template__faq-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(24px, 4cqi, 72px);
  align-items: start;
}
.beauty-template__faq details {
  border-bottom: 1px solid var(--au-line);
}
.beauty-template__faq details:nth-child(-n + 2) {
  border-top: 1px solid var(--au-line);
}
.beauty-template__faq summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 24px 0;
  font-family: var(--au-display);
  font-size: clamp(22px, 2cqi, 30px);
  line-height: 1.2;
  cursor: pointer;
  list-style: none;
}
.beauty-template__faq summary::-webkit-details-marker {
  display: none;
}
.beauty-template__faq summary i {
  position: relative;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1px solid var(--au-line-strong);
}
.beauty-template__faq summary i::before,
.beauty-template__faq summary i::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 12px;
  height: 1.5px;
  margin: -0.75px 0 0 -6px;
  background: currentColor;
  transition: transform 0.4s var(--au-ease);
}
.beauty-template__faq summary i::after {
  transform: rotate(90deg);
}
.beauty-template__faq details[open] summary i::after {
  transform: rotate(0deg);
}
.beauty-template__faq details p {
  max-width: 56ch;
  padding: 0 50px 26px 0;
  color: var(--au-muted);
  animation: au-rise 0.5s var(--au-ease) both;
}

/* ── Visit ───────────────────────────────────────────────── */
.beauty-template__visit {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  gap: clamp(36px, 5cqi, 100px);
  align-items: center;
  padding: 0 var(--au-pad) var(--au-space);
}
.beauty-template__visit-copy {
  display: grid;
  gap: 20px;
  justify-items: start;
}
.beauty-template__visit-copy h2 {
  font-size: clamp(42px, 5cqi, 80px);
}
.beauty-template__visit-copy address {
  font-size: 18px;
}
.beauty-template__contact {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
}
.beauty-template__contact a {
  border-bottom: 1px solid var(--au-line-strong);
  transition: border-color 0.3s;
}
.beauty-template__contact a:hover {
  border-color: currentColor;
}
.beauty-template__hours {
  width: 100%;
  max-width: 460px;
  font-size: 15px;
}
.beauty-template__hours tr {
  border-bottom: 1px solid var(--au-line);
}
.beauty-template__hours th,
.beauty-template__hours td {
  padding: 9px 0;
  text-align: left;
  font-weight: 400;
}
.beauty-template__hours td {
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: var(--au-muted);
}
.beauty-template__hours tr[data-today] th,
.beauty-template__hours tr[data-today] td {
  font-weight: 500;
  color: var(--au-fg);
}
.beauty-template__hours small {
  color: var(--au-signal);
  font-size: 13px;
}
.beauty-template__map {
  position: relative;
  overflow: hidden;
  border-radius: 999px 999px var(--au-radius) var(--au-radius);
  border: 1px solid var(--au-line);
}
.beauty-template__map svg {
  width: 100%;
  height: auto;
}
.beauty-template__map-bg {
  fill: var(--au-panel);
}
.beauty-template__map-park {
  fill: color-mix(in srgb, #6f9a72 26%, var(--au-panel));
}
.beauty-template__map-water {
  fill: color-mix(in srgb, #7aa3b8 30%, var(--au-panel));
}
.beauty-template__map-roads path {
  fill: none;
  stroke: var(--au-card);
  stroke-width: 12;
}
.beauty-template__map-roads path[data-main] {
  stroke: color-mix(in srgb, var(--au-gold) 40%, var(--au-card));
  stroke-width: 18;
}
.beauty-template__map-labels text {
  font-family: var(--au-sans);
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  fill: var(--au-muted);
}
.beauty-template__map-pin circle:first-child {
  fill: color-mix(in srgb, var(--au-accent) 30%, transparent);
  transform-box: fill-box;
  transform-origin: center;
  animation: au-ping 2.8s var(--au-ease) infinite;
}
.beauty-template__map-pin circle:last-child {
  fill: var(--au-accent);
  stroke: var(--au-card);
  stroke-width: 4;
}
@keyframes au-ping {
  from {
    transform: scale(0.4);
    opacity: 1;
  }
  to {
    transform: scale(1.3);
    opacity: 0;
  }
}
.beauty-template__map-station rect {
  fill: var(--au-fg);
}
.beauty-template__map-card {
  position: absolute;
  left: 50%;
  bottom: clamp(14px, 2cqi, 28px);
  display: grid;
  width: min(86%, 380px);
  padding: 14px 20px;
  border-radius: 16px;
  background: var(--au-card);
  border: 1px solid var(--au-line);
  box-shadow: 0 20px 40px -24px rgb(42 29 24 / 0.5);
  transform: translateX(-50%);
  text-align: center;
}
.beauty-template__map-card strong {
  font-family: var(--au-display);
  font-size: 24px;
  font-weight: 500;
}
.beauty-template__map-card span {
  font-size: 13px;
  color: var(--au-muted);
}

/* ── Footer ──────────────────────────────────────────────── */
.beauty-template__footer {
  padding: clamp(56px, 6cqi, 100px) var(--au-pad) 28px;
  background: var(--au-ink);
  color: var(--au-cream);
  --au-fg: var(--au-cream);
  --au-bg: var(--au-ink);
  --au-muted: color-mix(in srgb, var(--au-cream) 72%, transparent);
  --au-line: color-mix(in srgb, var(--au-cream) 14%, transparent);
  --au-line-strong: color-mix(in srgb, var(--au-cream) 32%, transparent);
  --au-signal: color-mix(in srgb, var(--au-accent) 72%, #ffffff);
  --au-soft: color-mix(in srgb, var(--au-accent) 22%, var(--au-ink));
}
.beauty-template[data-theme='dark'] .beauty-template__footer {
  background: #0e0908;
  --au-bg: #0e0908;
  border-top: 1px solid rgb(244 233 223 / 0.1);
}
.beauty-template__footer-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: clamp(36px, 5cqi, 100px);
  padding-bottom: clamp(36px, 4cqi, 64px);
}
.beauty-template__footer-join {
  display: grid;
  gap: 14px;
  align-content: start;
}
.beauty-template__footer-join h2 {
  font-size: clamp(34px, 3.4cqi, 54px);
}
.beauty-template__footer-join > p:not(.beauty-template__booked) {
  color: var(--au-muted);
  max-width: 44ch;
}
.beauty-template__footer-join .beauty-template__inline {
  margin-top: 6px;
}
.beauty-template__footer-cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}
.beauty-template__footer-cols h3 {
  margin-bottom: 14px;
  font-family: var(--au-sans);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #e2c38b;
}
.beauty-template__footer-cols ul {
  display: grid;
  gap: 8px;
}
.beauty-template__footer-cols a {
  color: var(--au-muted);
  transition: color 0.3s;
}
.beauty-template__footer-cols a:hover {
  color: var(--au-cream);
}
.beauty-template__wordmark {
  font-family: var(--au-display);
  font-size: 23cqi;
  font-weight: 400;
  font-style: italic;
  line-height: 0.9;
  letter-spacing: -0.03em;
  text-align: center;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(180deg, rgb(226 195 139 / 0.75), rgb(226 195 139 / 0.05) 88%);
  -webkit-background-clip: text;
  background-clip: text;
  padding: 0.02em 0 0.12em;
  user-select: none;
}
.beauty-template__footer-base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 24px;
  padding-top: 22px;
  border-top: 1px solid var(--au-line);
  font-size: 13px;
  color: var(--au-muted);
}

/* ── Hover-only touches ──────────────────────────────────── */
@media (hover: hover) and (pointer: fine) {
  .beauty-template__look-row figure > img {
    transition: transform 0.9s var(--au-ease);
  }
  .beauty-template__look-row li:hover figure > img {
    transform: translateY(-6px);
  }
}

/* ── Smaller widths ──────────────────────────────────────── */
@container (max-width: 1180px) {
  .beauty-template__nav {
    grid-template-columns: auto 1fr auto;
  }
  .beauty-template__nav-links {
    display: none;
  }
  .beauty-template__burger {
    display: grid;
  }
  .beauty-template__team {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .beauty-template__artist:nth-child(even) {
    margin-top: 0;
  }
  .beauty-template__desk-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .beauty-template__summary {
    position: relative;
    top: auto;
  }
  .beauty-template__promise ul {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .beauty-template__promise li:nth-child(3) {
    border-left: 0;
  }
  .beauty-template__promise li:nth-child(n + 3) {
    border-top: 1px solid var(--au-line);
  }
}
@container (max-width: 900px) {
  .beauty-template__hero,
  .beauty-template__results,
  .beauty-template__reviews,
  .beauty-template__gift,
  .beauty-template__visit,
  .beauty-template__footer-top,
  .beauty-template__menu-panel {
    grid-template-columns: minmax(0, 1fr);
  }
  .beauty-template__hero {
    min-height: 0;
  }
  .beauty-template__hero-art {
    width: min(100%, 520px);
  }
  .beauty-template__head {
    grid-template-columns: minmax(0, 1fr);
  }
  .beauty-template__head > p:last-child:not(.beauty-template__eyebrow) {
    justify-self: start;
  }
  .beauty-template__menu-art {
    position: relative;
    top: auto;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1fr);
    align-items: end;
  }
  .beauty-template__plans {
    grid-template-columns: minmax(0, 1fr);
    max-width: 520px;
    margin: 0 auto;
  }
  .beauty-template__faq-list {
    grid-template-columns: minmax(0, 1fr);
  }
  .beauty-template__faq details:nth-child(2) {
    border-top: 0;
  }
  .beauty-template__gift .beauty-template__card-wrap {
    order: 2;
  }
  .beauty-template__nav-end .beauty-template__status {
    display: none;
  }
}
@container (max-width: 620px) {
  .beauty-template__notice {
    font-size: 12px;
  }
  .beauty-template__nav {
    gap: 12px;
  }
  .beauty-template__nav-cta {
    padding: 0 16px;
    min-height: 40px;
  }
  .beauty-template__hero-art {
    padding: 0 0 12% 8%;
  }
  .beauty-template__hero-chair {
    right: 0;
    min-width: 0;
    padding: 14px 16px;
  }
  .beauty-template__hero-chair strong {
    font-size: 21px;
  }
  .beauty-template__hero-ring {
    width: 30%;
    right: -2%;
  }
  .beauty-template__promise ul,
  .beauty-template__team {
    grid-template-columns: minmax(0, 1fr);
  }
  .beauty-template__promise li {
    border-left: 0 !important;
    padding-left: 0;
    padding-right: 0;
  }
  .beauty-template__promise li + li {
    border-top: 1px solid var(--au-line);
  }
  .beauty-template__menu-art {
    grid-template-columns: minmax(0, 1fr);
  }
  .beauty-template__menu-art .beauty-template__arch {
    aspect-ratio: 1.1;
  }
  .beauty-template__tabs [role='tab'] {
    padding: 0 18px;
    font-size: 21px;
  }
  .beauty-template__service-top {
    flex-wrap: wrap;
  }
  .beauty-template__service-top > i {
    display: none;
  }
  .beauty-template__service-bottom {
    flex-wrap: wrap;
  }
  .beauty-template__service-bottom p {
    flex: 1 0 100%;
  }
  .beauty-template__days {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .beauty-template__artist-pick {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .beauty-template__look-head {
    flex-wrap: wrap;
  }
  .beauty-template__look-row li {
    flex-basis: 74cqi;
  }
  .beauty-template__footer-cols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .beauty-template__nav-end {
    gap: 10px;
  }
  .beauty-template__faq details p {
    padding-right: 0;
  }
}
@container (max-width: 420px) {
  .beauty-template__nav-cta {
    display: none;
  }
  .beauty-template__gift {
    margin: 0 10px;
    padding-left: 20px;
    padding-right: 20px;
  }
  .beauty-template__compare-line i {
    width: 46px;
    height: 46px;
    margin: -23px 0 0 -23px;
  }
}

/* ── Reduced motion ──────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .beauty-template *,
  .beauty-template *::before,
  .beauty-template *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
  .beauty-template [data-reveal] {
    opacity: 1;
    transform: none;
  }
  .beauty-template__hero-main img,
  .beauty-template__card::after {
    transform: none;
  }
  .beauty-template__card {
    transform: rotate(-4deg);
  }
  .beauty-template__hero-round {
    translate: none;
  }
}
@media (forced-colors: active) {
  .beauty-template__compare-line,
  .beauty-template__bars b,
  .beauty-template__status i {
    background: CanvasText;
  }
  .beauty-template__compare-line i {
    background: Canvas;
    border-color: CanvasText;
  }
  .beauty-template input:checked + .beauty-template__pick,
  .beauty-template__slots input:checked + span,
  .beauty-template__amounts input:checked + span {
    outline: 3px solid Highlight;
  }
}
`;export{e as default};