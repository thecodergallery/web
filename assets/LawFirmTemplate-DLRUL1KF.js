var e=`/*
 * LawFirmTemplate: a whole law firm site, typeset like a fine legal document.
 * Libre Caslon for the words, Hanken Grotesk for the small print, hairline
 * rules, clause numbers and one red seal. Every class starts with
 * .law-template so nothing leaks into the rest of your page.
 * The page measures itself (container query units), so it fills any width.
 */
.law-template {
  --lw-bg: var(--cg-bg, #0c100e);
  --lw-panel: var(--cg-card, #131916);
  --lw-fg: var(--cg-fg, #ece6da);
  --lw-photo: #1b211e;
  --lw-ok: #5fb37b;
  --lw-display: 'Libre Caslon Display', 'Libre Caslon Text', Georgia, 'Times New Roman', serif;
  --lw-text: var(--cg-fg, 'Libre Caslon Text', Georgia, 'Times New Roman', serif);
  --lw-sans: 'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
  --lw-gutter: clamp(18px, 3.4cqi, 64px);
  --lw-space: clamp(84px, 11cqi, 200px);
  --lw-ease: cubic-bezier(0.2, 0.7, 0.1, 1);
  container-type: inline-size;
  position: relative;
  overflow-x: clip;
  background: var(--lw-bg);
  color: var(--lw-fg);
  font-family: var(--lw-text);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
.law-template[data-theme='light'] {
  --lw-bg: var(--cg-bg, #f2eee5);
  --lw-panel: var(--cg-card, #e8e2d4);
  --lw-fg: var(--cg-fg, #17150f);
  --lw-photo: #ddd6c6;
  --lw-ok: #2f7d4a;
}
/* Colours worked out from the text colour. Set again wherever the text colour changes. */
.law-template,
.law-template__consult {
  --lw-muted: var(--cg-muted, color-mix(in srgb, var(--lw-fg) 66%, transparent));
  --lw-faint: color-mix(in srgb, var(--lw-fg) 66%, transparent);
  --lw-line: var(--cg-border, color-mix(in srgb, var(--lw-fg) 14%, transparent));
  --lw-line-strong: color-mix(in srgb, var(--lw-fg) 30%, transparent);
}
.law-template *,
.law-template *::before,
.law-template *::after {
  box-sizing: border-box;
}
:where(.law-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend) {
  margin: 0;
  padding: 0;
}
:where(.law-template) :where(ul, ol) {
  list-style: none;
}
:where(.law-template) :where(img, svg) {
  display: block;
  max-width: 100%;
}
:where(.law-template) :where(a) {
  color: inherit;
  text-decoration: none;
}
:where(.law-template) :where(h1, h2, h3) {
  font-weight: 400;
}
.law-template :focus-visible {
  outline: 2px solid var(--lw-accent);
  outline-offset: 3px;
}
.law-template ::selection {
  background: var(--lw-accent);
  color: var(--lw-on-accent);
}
.law-template em {
  font-family: var(--lw-text);
  font-style: italic;
  color: var(--lw-accent);
}

/* ── Shared bits ───────────────────────────────────────────── */
.law-template__section-no {
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--lw-accent);
}
.law-template__section-name {
  font-family: var(--lw-display);
  font-size: clamp(26px, 2.4cqi, 36px);
  line-height: 1.1;
  margin-top: 10px;
}
.law-template__head {
  display: grid;
  gap: 14px;
  padding: 0 var(--lw-gutter);
  margin-bottom: clamp(40px, 5cqi, 84px);
}
.law-template__title {
  font-family: var(--lw-display);
  font-size: clamp(42px, 7.2cqi, 140px);
  line-height: 0.94;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.law-template__head-note {
  font-size: 17px;
  line-height: 1.55;
  color: var(--lw-muted);
  max-width: 40ch;
}
.law-template__footnote {
  font-family: var(--lw-sans);
  font-size: 12px;
  color: var(--lw-faint);
  margin-top: 18px;
}
.law-template__button {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 17px 26px;
  border: 0;
  border-radius: 2px;
  background: var(--lw-accent);
  color: var(--lw-on-accent);
  font-family: var(--lw-sans);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition:
    transform 0.35s var(--lw-ease),
    box-shadow 0.35s var(--lw-ease);
}
.law-template__button span {
  transition: transform 0.35s var(--lw-ease);
}
.law-template__button:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px -14px color-mix(in srgb, var(--lw-accent) 80%, transparent);
}
.law-template__button:hover span {
  transform: translateX(5px);
}
.law-template__text-link {
  display: inline-block;
  padding: 0 0 3px;
  border: 0;
  background-color: transparent;
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor)), var(--cg-decoration, linear-gradient(var(--lw-line-strong), var(--lw-line-strong)));
  background-size:
    0% 1px,
    100% 1px;
  background-position:
    0 100%,
    0 100%;
  background-repeat: no-repeat;
  color: inherit;
  font-family: var(--lw-sans);
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-size 0.5s var(--lw-ease);
}
.law-template__text-link:hover {
  background-size:
    100% 1px,
    100% 1px;
}
.law-template__leader {
  flex: 1;
  min-width: 18px;
  height: 0;
  border-bottom: 2px dotted var(--lw-line-strong);
}
.law-template__hide-sm {
  display: none;
}
.law-template [data-reveal] {
  opacity: 0;
  transform: translateY(28px);
  transition:
    opacity 0.9s var(--lw-ease),
    transform 0.9s var(--lw-ease);
  transition-delay: calc(var(--lw-i, 0) * 90ms);
}
.law-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}

/* ── Navbar ────────────────────────────────────────────────── */
.law-template__nav {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 16px var(--lw-gutter);
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.4s ease,
    border-color 0.4s ease,
    padding 0.4s ease;
}
.law-template__nav[data-scrolled],
.law-template__nav[data-open] {
  padding-block: 11px;
  background: color-mix(in srgb, var(--lw-bg) 88%, transparent);
  border-bottom-color: var(--lw-line);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  backdrop-filter: blur(14px) saturate(1.2);
}
.law-template__brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
.law-template__brand-seal {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--lw-accent);
  color: var(--lw-on-accent);
  font-family: var(--lw-display);
  font-size: 14px;
  letter-spacing: 0.04em;
  box-shadow:
    inset 0 0 0 3px var(--lw-accent),
    inset 0 0 0 4px color-mix(in srgb, var(--lw-on-accent) 45%, transparent);
}
.law-template__brand-name {
  font-family: var(--lw-display);
  font-size: 21px;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.law-template__links {
  display: none;
  gap: clamp(20px, 2.4cqi, 40px);
  margin: 0 auto;
}
.law-template__link {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 7px;
  padding: 6px 0;
  font-family: var(--lw-sans);
  font-size: 14px;
  font-weight: 500;
}
.law-template__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1px;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.45s var(--lw-ease);
}
.law-template__link:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
.law-template__link-n {
  font-size: 11px;
  color: var(--lw-accent);
}
.law-template__nav-end {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-left: auto;
}
.law-template__nav-phone {
  display: none;
  font-family: var(--lw-sans);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--lw-muted);
  transition: color 0.3s ease;
}
.law-template__nav-phone:hover {
  color: var(--lw-fg);
}
.law-template__nav-cta {
  display: none;
  padding: 10px 18px;
  border-radius: 2px;
  background: var(--lw-fg);
  color: var(--lw-bg);
  font-family: var(--lw-sans);
  font-size: 13px;
  font-weight: 600;
  transition: background-color 0.3s ease;
}
.law-template__nav-cta:hover {
  background: var(--lw-accent);
  color: var(--lw-on-accent);
}
.law-template__menu-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border: 0;
  background: none;
  color: inherit;
  font-family: var(--lw-sans);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
}
.law-template__menu-icon {
  position: relative;
  width: 22px;
  height: 10px;
}
.law-template__menu-icon::before,
.law-template__menu-icon::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 1.5px;
  background: currentColor;
  transition: transform 0.4s var(--lw-ease);
}
.law-template__menu-icon::before {
  top: 0;
}
.law-template__menu-icon::after {
  bottom: 0;
}
.law-template__nav[data-open] .law-template__menu-icon::before {
  transform: translateY(4.25px) rotate(45deg);
}
.law-template__nav[data-open] .law-template__menu-icon::after {
  transform: translateY(-4.25px) rotate(-45deg);
}
.law-template__contents {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  max-height: calc(100vh - 64px);
  overflow-y: auto;
  padding: 26px var(--lw-gutter) 32px;
  background: var(--lw-bg);
  border-bottom: 1px solid var(--lw-line);
  clip-path: inset(0 0 100% 0);
  visibility: hidden;
  transition:
    clip-path 0.6s var(--lw-ease),
    visibility 0s linear 0.6s;
}
.law-template__nav[data-open] .law-template__contents {
  clip-path: inset(0 0 0 0);
  visibility: visible;
  transition:
    clip-path 0.6s var(--lw-ease),
    visibility 0s;
}
.law-template__contents-head {
  display: flex;
  justify-content: space-between;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--lw-line-strong);
  font-family: var(--lw-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--lw-faint);
}
.law-template__contents-list li {
  opacity: 0;
  transform: translateY(14px);
  transition:
    opacity 0.5s var(--lw-ease),
    transform 0.5s var(--lw-ease);
}
.law-template__nav[data-open] .law-template__contents-list li {
  opacity: 1;
  transform: none;
  transition-delay: calc(0.12s + var(--lw-i, 0) * 60ms);
}
.law-template__contents-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid var(--lw-line);
}
.law-template__contents-n {
  width: 3ch;
  font-family: var(--lw-sans);
  font-size: 12px;
  color: var(--lw-accent);
}
.law-template__contents-name {
  font-family: var(--lw-display);
  font-size: clamp(28px, 7cqi, 46px);
  line-height: 1.05;
  transition: transform 0.4s var(--lw-ease);
}
.law-template__contents-link:hover .law-template__contents-name {
  transform: translateX(8px);
}
.law-template__contents-page {
  font-family: var(--lw-sans);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: var(--lw-muted);
}
.law-template__contents-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 20px;
  margin-top: 24px;
  font-family: var(--lw-sans);
  font-size: 14px;
  color: var(--lw-muted);
}
.law-template__contents-foot a {
  color: var(--lw-fg);
  font-weight: 600;
}

/* ── Hero ──────────────────────────────────────────────────── */
.law-template__hero {
  padding: clamp(18px, 2cqi, 34px) var(--lw-gutter) clamp(56px, 7cqi, 120px);
}
.law-template__hero-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 6px 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--lw-line);
  font-family: var(--lw-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--lw-muted);
}
.law-template__hero-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(14px, 1.6cqi, 28px);
  padding: clamp(28px, 4cqi, 72px) 0 clamp(30px, 4cqi, 64px);
}
.law-template__lines {
  display: none;
}
.law-template__hero-title {
  font-family: var(--lw-display);
  font-size: clamp(48px, 10.4cqi, 214px);
  line-height: 0.92;
  letter-spacing: -0.025em;
}
.law-template__hero-title em {
  letter-spacing: -0.035em;
}
.law-template__line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.2em;
  margin-bottom: -0.2em;
}
.law-template__line > span {
  display: inline-block;
  transform: translateY(130%);
  animation: lw-rise 1.15s var(--lw-ease) forwards;
  animation-delay: calc(0.15s + var(--lw-i, 0) * 0.13s);
}
.law-template__hero-body {
  display: grid;
  gap: clamp(40px, 5cqi, 80px);
}
.law-template__hero-intro {
  display: flex;
  flex-direction: column;
  animation: lw-fade-up 1s var(--lw-ease) 0.55s both;
}
.law-template__lede {
  font-size: clamp(18px, 1.5cqi, 22px);
  line-height: 1.55;
  max-width: 34ch;
}
.law-template__hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 26px;
  margin: 30px 0 36px;
}
.law-template__promises {
  border-top: 1px solid var(--lw-line);
  font-family: var(--lw-sans);
  font-size: 14px;
  color: var(--lw-muted);
}
.law-template__promises li {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 11px 0;
  border-bottom: 1px solid var(--lw-line);
}
.law-template__promises li::before {
  content: '§';
  color: var(--lw-accent);
  font-family: var(--lw-text);
}
.law-template__hero-figure {
  position: relative;
}
.law-template__hero-frame {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--lw-photo);
  animation: lw-unveil 1.4s var(--lw-ease) 0.3s both;
}
.law-template__hero-img {
  width: 100%;
  height: 118%;
  object-fit: cover;
  filter: grayscale(0.35) sepia(0.12) contrast(1.06);
  transform: translateY(calc(var(--lw-p, 0) * -14%)) scale(1.02);
  will-change: transform;
}
.law-template__caption {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-top: 12px;
  font-family: var(--lw-sans);
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lw-faint);
}
.law-template__caption span:first-child {
  color: var(--lw-accent);
}

/* The seal */
.law-template__seal {
  position: absolute;
  top: clamp(-70px, -5cqi, -40px);
  right: 14px;
  width: clamp(104px, 13cqi, 214px);
  aspect-ratio: 1;
  filter: drop-shadow(0 18px 26px rgba(0, 0, 0, 0.35));
  animation: lw-press 0.9s cubic-bezier(0.3, 1.5, 0.5, 1) 1.2s both;
}
.law-template__seal-svg {
  width: 100%;
  height: 100%;
  overflow: visible;
  transform: rotate(calc(var(--lw-p, 0) * 200deg));
}
.law-template__seal-disc {
  fill: var(--lw-accent);
}
.law-template__seal-rule {
  fill: none;
  stroke: var(--lw-on-accent);
  stroke-opacity: 0.45;
  stroke-width: 0.8;
}
.law-template__seal-ring {
  transform-origin: 100px 100px;
  animation: lw-spin 48s linear infinite;
}
.law-template__seal-text {
  fill: var(--lw-on-accent);
  font-family: var(--lw-sans);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
}
.law-template__seal-mark {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--lw-on-accent);
  font-family: var(--lw-display);
  font-size: clamp(26px, 3.4cqi, 54px);
  letter-spacing: 0.02em;
}

/* ── Honours ledger ────────────────────────────────────────── */
.law-template__ledger {
  overflow: hidden;
  border-block: 1px solid var(--lw-line);
  padding: 20px 0;
}
.law-template__ledger-track {
  display: flex;
  width: max-content;
  animation: lw-marquee 46s linear infinite;
}
.law-template__ledger:hover .law-template__ledger-track {
  animation-play-state: paused;
}
.law-template__ledger-row {
  display: flex;
}
.law-template__honour {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 0 clamp(26px, 3cqi, 48px);
  border-right: 1px solid var(--lw-line);
  white-space: nowrap;
}
.law-template__honour-body {
  font-family: var(--lw-display);
  font-size: clamp(19px, 1.8cqi, 26px);
}
.law-template__honour-prize {
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--lw-muted);
}
.law-template__honour-year {
  font-family: var(--lw-sans);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--lw-accent);
}

/* ── The firm ──────────────────────────────────────────────── */
.law-template__firm {
  display: grid;
  gap: 36px;
  padding: var(--lw-space) var(--lw-gutter);
}
.law-template__marginalia {
  max-width: 28ch;
  margin-top: 22px;
  padding-left: 14px;
  border-left: 1px solid var(--lw-accent);
  font-size: 15px;
  font-style: italic;
  line-height: 1.55;
  color: var(--lw-muted);
}
.law-template__statement {
  font-family: var(--lw-display);
  font-size: clamp(30px, 4.5cqi, 86px);
  line-height: 1.14;
  letter-spacing: -0.012em;
  max-width: 24ch;
}
.law-template__word {
  position: relative;
  display: inline-block;
  margin-right: 0.24em;
}
.law-template__word::after {
  content: '';
  position: absolute;
  inset: 0.16em -0.06em 0.06em;
  background: var(--lw-fg);
  transform-origin: right;
  transform: scaleX(clamp(0, calc((0.26 + var(--lw-w, 0) * 0.34 - var(--lw-p, 1)) * 14), 1));
}
.law-template__facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin-top: clamp(56px, 7cqi, 112px);
  border-top: 1px solid var(--lw-line-strong);
}
.law-template__fact {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 10px;
  padding: 24px 16px 24px 0;
  border-bottom: 1px solid var(--lw-line);
}
.law-template__fact dt {
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lw-muted);
}
.law-template__fact dd {
  font-family: var(--lw-display);
  font-size: clamp(40px, 5.2cqi, 96px);
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: lining-nums tabular-nums;
}
.law-template__note-ref {
  margin-left: 2px;
  color: var(--lw-accent);
}

/* ── Practice areas ────────────────────────────────────────── */
.law-template__practice {
  padding: var(--lw-space) 0;
  border-top: 1px solid var(--lw-line);
}
.law-template__clauses {
  margin: 0 var(--lw-gutter);
  border-top: 1px solid var(--lw-line-strong);
}
.law-template__clause {
  border-bottom: 1px solid var(--lw-line);
}
.law-template__clause-btn {
  display: flex;
  align-items: center;
  gap: clamp(12px, 1.6cqi, 26px);
  width: 100%;
  padding: clamp(18px, 2.2cqi, 32px) 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.law-template__clause-n {
  width: 3ch;
  flex-shrink: 0;
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--lw-accent);
}
.law-template__clause-name {
  font-family: var(--lw-display);
  font-size: clamp(28px, 4.6cqi, 84px);
  line-height: 1;
  letter-spacing: -0.015em;
  transition:
    transform 0.5s var(--lw-ease),
    color 0.3s ease;
}
.law-template__clause-btn:hover .law-template__clause-name {
  transform: translateX(10px);
}
.law-template__clause[data-open] .law-template__clause-name {
  color: var(--lw-accent);
  font-family: var(--lw-text);
  font-style: italic;
}
.law-template__clause-tag {
  display: none;
  font-family: var(--lw-sans);
  font-size: 13px;
  color: var(--lw-muted);
  white-space: nowrap;
}
.law-template__clause-plus {
  position: relative;
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}
.law-template__clause-plus::before,
.law-template__clause-plus::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1.5px;
  margin-top: -0.75px;
  background: currentColor;
  transition: transform 0.45s var(--lw-ease);
}
.law-template__clause-plus::after {
  transform: rotate(90deg);
}
.law-template__clause[data-open] .law-template__clause-plus::after {
  transform: rotate(0deg);
}
.law-template__clause-panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition:
    grid-template-rows 0.7s var(--lw-ease),
    visibility 0s linear 0.7s;
}
.law-template__clause[data-open] .law-template__clause-panel {
  grid-template-rows: 1fr;
  visibility: visible;
  transition:
    grid-template-rows 0.7s var(--lw-ease),
    visibility 0s;
}
.law-template__clause-inner {
  display: grid;
  gap: 26px;
  min-height: 0;
  overflow: hidden;
}
.law-template__clause-copy {
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.law-template__clause-text {
  font-size: clamp(17px, 1.4cqi, 21px);
  line-height: 1.6;
  max-width: 44ch;
}
.law-template__clause-items {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 18px;
  font-family: var(--lw-sans);
  font-size: 14px;
  color: var(--lw-muted);
  max-width: 520px;
}
.law-template__clause-items li {
  padding: 9px 0;
  border-top: 1px solid var(--lw-line);
}
.law-template__clause-meta {
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lw-accent);
}
.law-template__clause-photo {
  overflow: hidden;
  aspect-ratio: 4 / 3;
  margin-bottom: clamp(24px, 3cqi, 44px);
  background: var(--lw-photo);
  clip-path: inset(0 0 100% 0);
  transition: clip-path 0.9s var(--lw-ease) 0.1s;
}
.law-template__clause-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.25) contrast(1.04);
  transform: scale(1.12);
  transition: transform 1.4s var(--lw-ease);
}
.law-template__clause[data-open] .law-template__clause-photo {
  clip-path: inset(0 0 0 0);
}
.law-template__clause[data-open] .law-template__clause-photo img {
  transform: scale(1);
}
.law-template__clause-copy {
  padding-bottom: 6px;
}

/* ── Results: case files ───────────────────────────────────── */
.law-template__results {
  padding: var(--lw-space) 0;
  background: var(--lw-panel);
}
.law-template__files-ctrl {
  display: flex;
  gap: 10px;
}
.law-template__round {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border: 1px solid var(--lw-line-strong);
  border-radius: 50%;
  background: none;
  color: inherit;
  font-family: var(--lw-sans);
  font-size: 18px;
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease;
}
.law-template__round:hover {
  background: var(--lw-fg);
  border-color: var(--lw-fg);
  color: var(--lw-bg);
}
.law-template__files {
  display: flex;
  gap: 16px;
  padding: 8px var(--lw-gutter) 28px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--lw-gutter);
  scrollbar-width: none;
  cursor: grab;
  outline-offset: -2px;
}
.law-template__files::-webkit-scrollbar {
  display: none;
}
.law-template__files[data-dragging] {
  cursor: grabbing;
  scroll-snap-type: none;
  user-select: none;
}
.law-template__files[data-dragging] * {
  pointer-events: none;
}
.law-template__file {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 0 0 clamp(272px, 29cqi, 430px);
  min-height: clamp(380px, 32cqi, 480px);
  padding: 22px clamp(20px, 2cqi, 30px) 26px;
  scroll-snap-align: start;
  background: var(--lw-bg);
  border: 1px solid var(--lw-line);
  border-top: 3px solid var(--lw-fg);
  transition: transform 0.5s var(--lw-ease);
}
.law-template__file:hover,
.law-template__file[data-shown]:hover {
  transform: translateY(-6px);
  transition-delay: 0s;
}
.law-template__file-tab {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px dashed var(--lw-line-strong);
  font-family: var(--lw-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-variant-numeric: tabular-nums;
  color: var(--lw-muted);
}
.law-template__file-court {
  margin-top: 18px;
  font-family: var(--lw-sans);
  font-size: 13px;
  font-weight: 500;
  color: var(--lw-muted);
}
.law-template__file-result {
  margin-top: auto;
  padding-top: 40px;
  font-family: var(--lw-display);
  font-size: clamp(54px, 5.8cqi, 100px);
  line-height: 1;
  letter-spacing: -0.03em;
}
.law-template__file-kind {
  margin-top: 10px;
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lw-accent);
}
.law-template__file-text {
  margin-top: 12px;
  font-size: 15px;
  line-height: 1.55;
  color: var(--lw-muted);
}
.law-template__stamp {
  position: absolute;
  top: 66px;
  right: 18px;
  padding: 6px 12px 5px;
  border: 2px solid var(--lw-accent);
  border-radius: 3px;
  color: var(--lw-accent);
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  opacity: 0;
  transform: rotate(-9deg);
  -webkit-mask-image: radial-gradient(circle at 30% 40%, #000 55%, rgba(0, 0, 0, 0.6) 100%);
  mask-image: radial-gradient(circle at 30% 40%, #000 55%, rgba(0, 0, 0, 0.6) 100%);
}
.law-template__file[data-shown] .law-template__stamp {
  animation: lw-stamp 0.55s cubic-bezier(0.3, 1.6, 0.5, 1) forwards;
  animation-delay: calc(0.45s + var(--lw-i, 0) * 90ms);
}
.law-template__file--cta {
  justify-content: flex-end;
  gap: 14px;
  background: var(--lw-accent);
  border-color: var(--lw-accent);
  color: var(--lw-on-accent);
}
.law-template__file--cta .law-template__file-court,
.law-template__file--cta .law-template__file-text {
  color: inherit;
  opacity: 0.82;
}
.law-template__file--cta .law-template__file-result {
  font-family: var(--lw-text);
  font-style: italic;
}
.law-template__file--cta .law-template__text-link {
  align-self: flex-start;
  margin-top: 10px;
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor)), var(--cg-decoration, linear-gradient(currentColor, currentColor));
}
.law-template__files-bar {
  height: 2px;
  margin: 0 var(--lw-gutter);
  background: var(--lw-line);
}
.law-template__files-bar span {
  display: block;
  height: 100%;
  background: var(--lw-fg);
  transform-origin: left;
  transform: scaleX(calc(0.14 + var(--lw-at, 0) * 0.86));
  transition: transform 0.2s linear;
}
.law-template__results .law-template__footnote {
  padding: 0 var(--lw-gutter);
}

/* ── How we work ───────────────────────────────────────────── */
.law-template__approach {
  display: grid;
  gap: 48px;
  padding: var(--lw-space) var(--lw-gutter);
}
.law-template__approach-figure {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 11;
  background: var(--lw-photo);
}
.law-template__approach-figure img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.12);
  transform: scale(calc(1.06 + var(--lw-step, 0) * 0.06));
  transform-origin: 50% 30%;
  transition: transform 1.4s var(--lw-ease);
}
.law-template__approach-figure::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--cg-decoration, linear-gradient(to top, rgba(8, 9, 8, 0.7), transparent 45%));
}
.law-template__approach-count {
  position: absolute;
  left: clamp(18px, 2cqi, 32px);
  bottom: clamp(14px, 1.6cqi, 26px);
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 12px;
  color: #fbf8f2;
}
.law-template__approach-count span:first-child {
  font-family: var(--lw-display);
  font-size: clamp(64px, 8cqi, 150px);
  line-height: 1;
}
.law-template__approach-count span:last-child {
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.8;
}
.law-template__approach-body .law-template__title {
  margin-top: 14px;
}
.law-template__steps {
  margin-top: clamp(30px, 4cqi, 60px);
}
.law-template__step {
  display: grid;
  grid-template-columns: 2.6ch minmax(0, 1fr);
  gap: 22px;
  padding: 30px 0;
  border-top: 1px solid var(--lw-line);
  opacity: 0.36;
  transition: opacity 0.6s ease;
}
.law-template__step[data-active] {
  opacity: 1;
}
.law-template__step-mark {
  font-family: var(--lw-display);
  font-size: 34px;
  line-height: 1;
  color: var(--lw-accent);
}
.law-template__step-title {
  font-family: var(--lw-display);
  font-size: clamp(26px, 2.6cqi, 40px);
  line-height: 1.1;
}
.law-template__step-text {
  margin-top: 12px;
  font-size: 17px;
  line-height: 1.6;
  color: var(--lw-muted);
  max-width: 46ch;
}

/* ── Counsel ───────────────────────────────────────────────── */
.law-template__counsel {
  padding: var(--lw-space) 0;
  border-top: 1px solid var(--lw-line);
}
.law-template__people {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(30px, 3cqi, 48px) clamp(14px, 2cqi, 32px);
  padding: 0 var(--lw-gutter);
}
.law-template__portrait {
  position: relative;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  background: var(--lw-photo);
}
.law-template__portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.05);
  transition:
    filter 0.7s ease,
    transform 1.2s var(--lw-ease);
}
.law-template__person:hover .law-template__portrait img {
  filter: grayscale(0);
  transform: scale(1.04);
}
.law-template__portrait-quote {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 48px 18px 18px;
  background: var(--cg-decoration, linear-gradient(to top, rgba(10, 10, 8, 0.86), transparent));
  color: #fbf8f2;
  font-size: 16px;
  font-style: italic;
  line-height: 1.45;
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.5s ease,
    transform 0.6s var(--lw-ease);
}
.law-template__person:hover .law-template__portrait-quote {
  opacity: 1;
  transform: none;
}
.law-template__person-name {
  margin-top: 16px;
  font-family: var(--lw-display);
  font-size: clamp(21px, 1.9cqi, 28px);
  line-height: 1.15;
}
.law-template__person-role {
  margin-top: 6px;
  font-family: var(--lw-sans);
  font-size: 13px;
  font-weight: 500;
}
.law-template__person-bar {
  margin-top: 4px;
  font-family: var(--lw-sans);
  font-size: 12px;
  color: var(--lw-faint);
}

/* ── Client words ──────────────────────────────────────────── */
.law-template__words {
  display: grid;
  gap: 30px;
  padding: var(--lw-space) var(--lw-gutter);
  background: var(--lw-panel);
}
.law-template__words-side {
  position: relative;
}
.law-template__quote-mark {
  display: block;
  margin-top: 12px;
  font-family: var(--lw-display);
  font-size: clamp(120px, 14cqi, 260px);
  line-height: 0.7;
  color: var(--lw-accent);
}
.law-template__testimony {
  animation: lw-fade-up 0.8s var(--lw-ease) both;
}
.law-template__testimony-text {
  font-family: var(--lw-display);
  font-size: clamp(27px, 3.8cqi, 68px);
  line-height: 1.16;
  letter-spacing: -0.012em;
  max-width: 26ch;
  text-wrap: pretty;
}
.law-template__testimony-who {
  margin-top: 28px;
  font-family: var(--lw-sans);
  font-size: 15px;
  font-weight: 600;
}
.law-template__testimony-who span {
  font-weight: 400;
  color: var(--lw-muted);
}
.law-template__word-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-top: clamp(40px, 5cqi, 72px);
}
.law-template__word-tab {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  padding: 16px 0 0;
  border: 0;
  border-top: 1px solid var(--lw-line-strong);
  background: none;
  color: var(--lw-muted);
  font-family: var(--lw-sans);
  font-size: 13px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: color 0.3s ease;
}
.law-template__word-tab:hover,
.law-template__word-tab[data-active] {
  color: var(--lw-fg);
}
.law-template__word-tab-n {
  color: var(--lw-accent);
  font-variant-numeric: tabular-nums;
}
.law-template__word-tab-bar {
  position: absolute;
  top: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--lw-fg);
  transform: scaleX(0);
  transform-origin: left;
}
.law-template__word-tab[data-active] .law-template__word-tab-bar {
  animation: lw-fill 7s linear forwards;
}
.law-template__word-tab[data-hold] .law-template__word-tab-bar {
  animation-play-state: paused;
}

/* ── Journal ───────────────────────────────────────────────── */
.law-template__journal {
  padding: var(--lw-space) 0;
}
.law-template__articles {
  display: grid;
  gap: 40px clamp(16px, 2cqi, 32px);
  padding: 0 var(--lw-gutter);
}
.law-template__article-link {
  display: block;
}
.law-template__article-photo {
  overflow: hidden;
  aspect-ratio: 4 / 3;
  background: var(--lw-photo);
}
.law-template__article-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.4) contrast(1.04);
  transition:
    transform 1.2s var(--lw-ease),
    filter 0.6s ease;
}
.law-template__article-link:hover .law-template__article-photo img {
  transform: scale(1.05);
  filter: grayscale(0);
}
.law-template__article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin: 18px 0 10px;
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lw-muted);
}
.law-template__article-meta span:first-child {
  color: var(--lw-accent);
  font-weight: 600;
}
.law-template__article-title {
  display: inline;
  font-family: var(--lw-display);
  font-size: clamp(22px, 2cqi, 32px);
  line-height: 1.2;
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor));
  background-size: 0% 1px;
  background-position: 0 100%;
  background-repeat: no-repeat;
  transition: background-size 0.6s var(--lw-ease);
}
.law-template__article-link:hover .law-template__article-title {
  background-size: 100% 1px;
}

/* ── Consultation (inverted) ───────────────────────────────── */
.law-template__consult {
  --lw-bg: var(--cg-bg, #efe9dd);
  --lw-panel: var(--cg-card, #e6dfd0);
  --lw-fg: var(--cg-fg, #15130e);
  --lw-ok: #2f7d4a;
  display: grid;
  gap: 48px;
  padding: var(--lw-space) var(--lw-gutter);
  background: var(--lw-bg);
  color: var(--lw-fg);
}
.law-template[data-theme='light'] .law-template__consult {
  --lw-bg: var(--cg-bg, #111613);
  --lw-panel: var(--cg-card, #18201b);
  --lw-fg: var(--cg-fg, #ece6da);
  --lw-ok: #5fb37b;
}
.law-template__consult-title {
  margin-top: 14px;
  font-family: var(--lw-display);
  font-size: clamp(40px, 5.6cqi, 108px);
  line-height: 0.98;
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.law-template__consult-lede {
  margin-top: 24px;
  font-size: 18px;
  line-height: 1.6;
  color: var(--lw-muted);
  max-width: 40ch;
}
.law-template__consult-phone {
  display: inline-block;
  margin: 30px 0 40px;
  font-family: var(--lw-display);
  font-size: clamp(30px, 3.4cqi, 54px);
  line-height: 1;
  font-variant-numeric: lining-nums;
  border-bottom: 1px solid var(--lw-line-strong);
  padding-bottom: 6px;
  transition:
    color 0.3s ease,
    border-color 0.3s ease;
}
.law-template__consult-phone:hover {
  color: var(--lw-accent);
  border-color: var(--lw-accent);
}
.law-template__offices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--lw-line);
}
.law-template__office {
  display: grid;
  gap: 8px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--lw-muted);
}
.law-template__office-city {
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lw-fg);
}
.law-template__office-status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--lw-sans);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.law-template__office-status span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--lw-faint);
}
.law-template__office-status[data-open] {
  color: var(--lw-fg);
}
.law-template__office-status[data-open] span {
  background: var(--lw-ok);
  box-shadow: 0 0 0 0 var(--lw-ok);
  animation: lw-pulse 2.4s ease-out infinite;
}
.law-template__consult-card {
  align-self: start;
  padding: clamp(22px, 3cqi, 50px);
  background: var(--lw-panel);
  border: 1px solid var(--lw-line);
}
.law-template__form {
  display: grid;
  gap: 30px;
}
.law-template__fieldset {
  border: 0;
  min-width: 0;
}
.law-template__legend,
.law-template__field > span {
  display: block;
  margin-bottom: 12px;
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--lw-muted);
}
.law-template__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.law-template__chip,
.law-template__segment-opt {
  position: relative;
  cursor: pointer;
}
.law-template__chip input,
.law-template__segment-opt input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
  pointer-events: none;
}
.law-template__chip span {
  display: inline-block;
  padding: 9px 16px;
  border: 1px solid var(--lw-line-strong);
  border-radius: 999px;
  font-family: var(--lw-sans);
  font-size: 14px;
  font-weight: 500;
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease;
}
.law-template__chip:hover span {
  border-color: var(--lw-fg);
}
.law-template__chip input:checked + span,
.law-template__segment-opt input:checked + span {
  background: var(--lw-fg);
  border-color: var(--lw-fg);
  color: var(--lw-bg);
}
.law-template__chip input:focus-visible + span,
.law-template__segment-opt input:focus-visible + span {
  outline: 2px solid var(--lw-accent);
  outline-offset: 2px;
}
.law-template__fields {
  display: grid;
  gap: 22px 24px;
}
.law-template__field > span {
  margin-bottom: 4px;
}
.law-template__field input,
.law-template__field textarea {
  display: block;
  width: 100%;
  padding: 8px 0 10px;
  border: 0;
  border-bottom: 1px solid var(--lw-line-strong);
  border-radius: 0;
  background: transparent;
  color: var(--lw-fg);
  font-family: var(--lw-text);
  font-size: 18px;
  outline: none;
  transition: border-color 0.3s ease;
}
.law-template__field textarea {
  resize: vertical;
  min-height: 96px;
}
.law-template__field input:focus,
.law-template__field textarea:focus {
  border-bottom-color: var(--lw-accent);
}
.law-template__segment {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 1px solid var(--lw-line-strong);
}
.law-template__segment-opt + .law-template__segment-opt {
  border-left: 1px solid var(--lw-line-strong);
}
.law-template__segment-opt span {
  display: block;
  padding: 12px 6px;
  font-family: var(--lw-sans);
  font-size: 13px;
  font-weight: 500;
  text-align: center;
  transition:
    background-color 0.25s ease,
    color 0.25s ease;
}
.law-template__form-end {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-top: 6px;
}
.law-template__fine {
  max-width: 40ch;
  font-family: var(--lw-sans);
  font-size: 12px;
  line-height: 1.5;
  color: var(--lw-faint);
}
.law-template__sent {
  display: grid;
  justify-items: start;
  gap: 16px;
  padding: 30px 0;
  animation: lw-fade-up 0.7s var(--lw-ease) both;
}
.law-template__sent-title {
  font-family: var(--lw-display);
  font-size: clamp(30px, 3cqi, 46px);
  line-height: 1.1;
}
.law-template__sent-ref {
  font-family: var(--lw-sans);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  color: var(--lw-muted);
}

/* ── Footer ────────────────────────────────────────────────── */
.law-template__footer {
  padding-top: clamp(70px, 8cqi, 140px);
}
.law-template__footer-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 40px 24px;
  padding: 0 var(--lw-gutter);
}
.law-template__footer-lead {
  grid-column: 1 / -1;
}
.law-template__footer-line {
  margin-bottom: 18px;
  font-family: var(--lw-display);
  font-size: clamp(30px, 3cqi, 48px);
  line-height: 1.05;
}
.law-template__footer-h {
  margin-bottom: 14px;
  font-family: var(--lw-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--lw-faint);
}
.law-template__footer-col {
  font-size: 15px;
  line-height: 1.55;
  color: var(--lw-muted);
}
.law-template__footer-col li + li {
  margin-top: 6px;
}
.law-template__footer-col a {
  transition: color 0.3s ease;
}
.law-template__footer-col a:hover {
  color: var(--lw-fg);
}
.law-template__wordmark {
  width: calc(100% - var(--lw-gutter) * 2);
  height: auto;
  margin: clamp(60px, 7cqi, 120px) var(--lw-gutter) 0;
  overflow: visible;
}
.law-template__wordmark text {
  font-family: var(--lw-display);
  font-size: 200px;
  letter-spacing: -0.02em;
  fill: var(--lw-fg);
}
.law-template__footer-base {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 26px;
  margin-top: clamp(22px, 2.4cqi, 40px);
  padding: 22px var(--lw-gutter) 30px;
  border-top: 1px solid var(--lw-line);
  font-family: var(--lw-sans);
  font-size: 12px;
  color: var(--lw-faint);
}
.law-template__footer-base a:hover {
  color: var(--lw-fg);
}

/* ── Wider screens ─────────────────────────────────────────── */
@container (min-width: 640px) {
  .law-template__hide-sm {
    display: inline;
  }
  .law-template__nav-cta {
    display: inline-block;
  }
  .law-template__hero-head {
    grid-template-columns: 26px minmax(0, 1fr);
  }
  .law-template__lines {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 0.4em 10px 0.4em 0;
    border-right: 1px solid var(--lw-line);
    font-family: var(--lw-sans);
    font-size: 10px;
    line-height: 1;
    text-align: right;
    font-variant-numeric: tabular-nums;
    color: var(--lw-faint);
  }
  .law-template__hero-frame {
    aspect-ratio: 16 / 10;
  }
  .law-template__seal {
    right: auto;
    left: clamp(-40px, -2.4cqi, -14px);
    top: auto;
    bottom: clamp(-70px, -5cqi, -40px);
  }
  .law-template__head--row {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
  }
  .law-template__head--row .law-template__title {
    margin-top: 14px;
  }
  .law-template__clause-tag {
    display: inline;
  }
  .law-template__clause-inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(24px, 4cqi, 64px);
    padding-left: calc(3ch + clamp(12px, 1.6cqi, 26px));
  }
  .law-template__people {
    gap: 48px clamp(14px, 2cqi, 32px);
  }
  .law-template__articles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .law-template__article:first-child {
    grid-column: 1 / -1;
  }
  .law-template__article:first-child .law-template__article-photo {
    aspect-ratio: 16 / 9;
  }
  .law-template__article:first-child .law-template__article-title {
    font-size: clamp(28px, 3.4cqi, 54px);
  }
  .law-template__fields {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .law-template__field--wide {
    grid-column: 1 / -1;
  }
  .law-template__footer-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@container (min-width: 760px) {
  .law-template__nav-phone {
    display: inline;
  }
  .law-template__facts {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .law-template__fact {
    padding: 28px clamp(16px, 2cqi, 30px) 28px 0;
  }
  .law-template__fact + .law-template__fact {
    padding-left: clamp(16px, 2cqi, 30px);
    border-left: 1px solid var(--lw-line);
  }
  .law-template__people {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .law-template__person:nth-child(even) {
    margin-top: clamp(40px, 6cqi, 110px);
  }
}

@container (min-width: 1000px) {
  .law-template__links {
    display: flex;
  }
  .law-template__menu-btn,
  .law-template__contents {
    display: none;
  }
  .law-template__line:nth-child(2) {
    padding-left: 1.3em;
  }
  .law-template__line:nth-child(3) {
    text-align: right;
  }
  .law-template__hero-body {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    align-items: end;
    gap: clamp(40px, 5cqi, 96px);
  }
  .law-template__hero-intro {
    padding-bottom: 32px;
  }
  .law-template__firm {
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
    gap: clamp(40px, 5cqi, 96px);
  }
  .law-template__margin {
    position: sticky;
    top: 110px;
    align-self: start;
  }
  .law-template__practice > .law-template__head {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    column-gap: 48px;
  }
  .law-template__practice > .law-template__head .law-template__section-no {
    grid-column: 1 / -1;
  }
  .law-template__approach {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: clamp(48px, 6cqi, 120px);
  }
  .law-template__approach-pin {
    position: sticky;
    top: 96px;
    align-self: start;
  }
  .law-template__approach-figure {
    aspect-ratio: 4 / 5;
    max-height: 74vh;
    width: 100%;
  }
  .law-template__step {
    padding: clamp(40px, 8vh, 96px) 0;
  }
  .law-template__words {
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
    gap: clamp(40px, 5cqi, 96px);
  }
  .law-template__articles {
    grid-template-columns: minmax(0, 6fr) minmax(0, 3fr) minmax(0, 3fr);
    align-items: start;
  }
  .law-template__article:first-child {
    grid-column: auto;
  }
  .law-template__article:first-child .law-template__article-photo {
    aspect-ratio: 4 / 3;
  }
  .law-template__article:not(:first-child) .law-template__article-photo {
    aspect-ratio: 3 / 4;
  }
  .law-template__consult {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: clamp(48px, 6cqi, 120px);
  }
  .law-template__footer-grid {
    grid-template-columns: minmax(0, 4fr) repeat(4, minmax(0, 2fr));
  }
  .law-template__footer-lead {
    grid-column: auto;
  }
}

/* ── Keyframes ─────────────────────────────────────────────── */
@keyframes lw-rise {
  to {
    transform: translateY(0);
  }
}
@keyframes lw-fade-up {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes lw-unveil {
  from {
    clip-path: inset(0 0 0 100%);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}
@keyframes lw-press {
  from {
    opacity: 0;
    transform: scale(1.5) rotate(-20deg);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes lw-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes lw-marquee {
  to {
    transform: translateX(-50%);
  }
}
@keyframes lw-stamp {
  from {
    opacity: 0;
    transform: rotate(-9deg) scale(1.8);
  }
  to {
    opacity: 0.9;
    transform: rotate(-9deg) scale(1);
  }
}
@keyframes lw-fill {
  to {
    transform: scaleX(1);
  }
}
@keyframes lw-pulse {
  70% {
    box-shadow: 0 0 0 7px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}

@media (prefers-reduced-motion: reduce) {
  .law-template *,
  .law-template *::before,
  .law-template *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .law-template__ledger-track {
    animation: none !important;
  }
  .law-template__ledger {
    overflow-x: auto;
  }
  .law-template__seal-ring {
    animation: none !important;
  }
  .law-template__word-tab[data-active] .law-template__word-tab-bar {
    animation: none !important;
    transform: scaleX(1);
  }
  .law-template [data-reveal] {
    opacity: 1;
    transform: none;
  }
  .law-template__hero-img {
    transform: none;
    height: 100%;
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