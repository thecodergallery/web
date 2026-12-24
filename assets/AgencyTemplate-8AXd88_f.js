var e=`/* AgencyTemplate: editorial studio site. Every class starts with
   .agency-template so nothing leaks into the rest of your page. */

.agency-template {
  --ag-bg: var(--cg-bg, #f2eee7);
  --ag-fg: var(--cg-fg, #131211);
  --ag-panel: var(--cg-card, #e7e1d7);
  --ag-on-accent: var(--cg-on-accent, #131211);
  --ag-muted: var(--cg-muted, color-mix(in srgb, var(--ag-fg) 60%, var(--ag-bg)));
  --ag-line: var(--cg-border, color-mix(in srgb, var(--ag-fg) 15%, transparent));
  --ag-sans: 'Inter Tight', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
  --ag-serif: 'Instrument Serif', 'Iowan Old Style', Georgia, serif;
  --ag-gutter: clamp(16px, 2.4cqi, 40px);
  --ag-space: clamp(88px, 10cqi, 180px);
  --ag-ease: cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  container-type: inline-size;
  overflow-x: clip;
  background: var(--ag-bg);
  color: var(--ag-fg);
  font-family: var(--ag-sans);
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

.agency-template[data-theme='dark'] {
  --ag-bg: var(--cg-bg, #0e0d0c);
  --ag-fg: var(--cg-fg, #ede8df);
  --ag-panel: var(--cg-card, #1a1816);
  color-scheme: dark;
}

.agency-template *,
.agency-template *::before,
.agency-template *::after {
  box-sizing: border-box;
}

:where(.agency-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset) {
  margin: 0;
  padding: 0;
}

:where(.agency-template) :where(ul, ol) {
  list-style: none;
}

:where(.agency-template) img {
  display: block;
  max-width: 100%;
}

:where(.agency-template) a {
  color: inherit;
}

.agency-template :focus-visible {
  outline: 2px solid var(--ag-accent);
  outline-offset: 3px;
}

.agency-template ::selection {
  background: var(--ag-accent);
  color: var(--ag-on-accent);
}

/* Things that fade up the first time they scroll into view. */
.agency-template [data-reveal] {
  opacity: 0;
  translate: 0 28px;
  transition:
    opacity 0.9s var(--ag-ease),
    translate 1.1s var(--ag-ease);
  transition-delay: calc(var(--ag-i, 0) * 90ms);
}

.agency-template [data-reveal][data-shown] {
  opacity: 1;
  translate: 0 0;
}

.agency-template__serif {
  font-family: var(--ag-serif);
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.015em;
}

.agency-template__label {
  display: block;
  color: var(--ag-muted);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.agency-template__muted {
  color: var(--ag-muted);
  font-size: 14px;
}

.agency-template__text-link {
  display: inline-flex;
  gap: 8px;
  width: fit-content;
  padding-bottom: 2px;
  background: var(--cg-decoration, linear-gradient(currentColor, currentColor)) 0 100% / 100% 1px no-repeat;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-size 0.5s var(--ag-ease),
    color 0.3s ease;
}

.agency-template__text-link:hover {
  background-position: 100% 100%;
  background-size: 0 1px;
}

.agency-template__text-link span {
  transition: translate 0.4s var(--ag-ease);
}

.agency-template__text-link:hover span {
  translate: 4px 0;
}

/* ---------- navbar ---------- */
.agency-template__nav {
  position: sticky;
  top: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: clamp(16px, 2cqi, 32px);
  padding: 16px var(--ag-gutter);
  font-size: 14px;
  transition:
    background-color 0.4s ease,
    box-shadow 0.4s ease;
}

.agency-template__nav[data-scrolled] {
  background: color-mix(in srgb, var(--ag-bg) 84%, transparent);
  box-shadow: 0 1px 0 var(--ag-line);
  -webkit-backdrop-filter: blur(14px) saturate(1.4);
  backdrop-filter: blur(14px) saturate(1.4);
}

.agency-template__nav[data-open] {
  background: transparent;
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}

.agency-template__brand {
  margin-right: auto;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -0.03em;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.5s ease;
}

.agency-template__brand-mark {
  margin-left: 2px;
  font-size: 0.5em;
  font-weight: 500;
  vertical-align: 0.9em;
  line-height: 0;
}

.agency-template__links {
  display: flex;
  gap: clamp(20px, 2.4cqi, 40px);
}

.agency-template__link {
  position: relative;
  padding: 4px 0;
  font-weight: 500;
  text-decoration: none;
}

.agency-template__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px;
  background: currentColor;
  scale: 0 1;
  transform-origin: right;
  transition: scale 0.5s var(--ag-ease);
}

.agency-template__link:hover::after {
  scale: 1 1;
  transform-origin: left;
}

.agency-template__link-num {
  margin-left: 3px;
  color: var(--ag-muted);
  font-size: 9px;
  vertical-align: 0.9em;
  line-height: 0;
}

.agency-template__clock {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ag-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.agency-template__clock-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ag-accent);
  animation: ag-pulse 2.4s ease-in-out infinite;
}

.agency-template__cta {
  padding: 11px 20px;
  border-radius: 999px;
  background: var(--ag-fg);
  color: var(--ag-bg);
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.3s ease,
    color 0.3s ease,
    scale 0.3s var(--ag-ease);
}

.agency-template__cta:hover {
  background: var(--ag-accent);
  color: var(--ag-on-accent);
}

.agency-template__cta:active {
  scale: 0.97;
}

.agency-template__menu-btn {
  display: none;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border: 1px solid var(--ag-line);
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition:
    color 0.5s ease,
    border-color 0.5s ease;
}

.agency-template__menu-icon {
  position: relative;
  width: 16px;
  height: 8px;
}

.agency-template__menu-icon::before,
.agency-template__menu-icon::after {
  content: '';
  position: absolute;
  left: 0;
  width: 100%;
  height: 1.5px;
  background: currentColor;
  transition:
    translate 0.5s var(--ag-ease),
    rotate 0.5s var(--ag-ease);
}

.agency-template__menu-icon::before {
  top: 0;
}

.agency-template__menu-icon::after {
  bottom: 0;
}

.agency-template__nav[data-open] .agency-template__menu-icon::before {
  translate: 0 3.25px;
  rotate: 45deg;
}

.agency-template__nav[data-open] .agency-template__menu-icon::after {
  translate: 0 -3.25px;
  rotate: -45deg;
}

.agency-template__nav[data-open] .agency-template__brand,
.agency-template__nav[data-open] .agency-template__menu-btn {
  color: var(--ag-bg);
}

.agency-template__nav[data-open] .agency-template__menu-btn {
  border-color: color-mix(in srgb, var(--ag-bg) 30%, transparent);
}

.agency-template__overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: -1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  height: 100svh;
  max-height: 860px;
  padding: 104px var(--ag-gutter) 28px;
  background: var(--ag-fg);
  color: var(--ag-bg);
  clip-path: inset(0 0 100% 0);
  visibility: hidden;
  transition:
    clip-path 0.8s cubic-bezier(0.76, 0, 0.24, 1),
    visibility 0.8s;
}

.agency-template__nav[data-open] .agency-template__overlay {
  clip-path: inset(0);
  visibility: visible;
}

.agency-template__overlay-links {
  display: flex;
  flex-direction: column;
}

.agency-template__overlay-link {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 6px 0;
  border-bottom: 1px solid color-mix(in srgb, var(--ag-bg) 16%, transparent);
  font-size: clamp(44px, 13cqi, 96px);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1;
  text-decoration: none;
  opacity: 0;
  translate: 0 40px;
  transition:
    opacity 0.5s ease,
    translate 0.8s var(--ag-ease),
    color 0.3s ease;
}

.agency-template__nav[data-open] .agency-template__overlay-link {
  opacity: 1;
  translate: 0 0;
  transition-delay: calc(0.25s + var(--ag-i) * 70ms);
}

.agency-template__overlay-link:hover {
  color: var(--ag-accent);
}

.agency-template__overlay-num {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  opacity: 0.6;
}

.agency-template__overlay-foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  font-size: 14px;
  opacity: 0.75;
}

/* ---------- hero ---------- */
.agency-template__hero {
  padding: clamp(28px, 4cqi, 64px) var(--ag-gutter) 0;
}

.agency-template__hero-meta {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--ag-gutter);
  margin-bottom: clamp(48px, 8cqi, 140px);
  padding-top: 14px;
  border-top: 1px solid var(--ag-line);
  color: var(--ag-muted);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  animation: ag-fade 1s var(--ag-ease) both;
}

.agency-template__hero-meta span:last-child {
  text-align: right;
}

.agency-template__hero-title {
  font-size: clamp(46px, 9.4cqi, 230px);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 0.9;
}

.agency-template__line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.1em;
  margin-bottom: -0.1em;
}

.agency-template__line-inner {
  display: block;
  animation: ag-rise 1.2s var(--ag-ease) both;
  animation-delay: calc(0.1s + var(--ag-i) * 0.12s);
}

.agency-template__hero-title .agency-template__serif {
  padding-right: 0.04em;
  color: var(--ag-accent);
  letter-spacing: -0.03em;
}

.agency-template__hero-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 48px;
  margin: clamp(32px, 4cqi, 64px) 0 clamp(36px, 5cqi, 80px);
  animation: ag-fade 1.2s var(--ag-ease) 0.45s both;
}

.agency-template__hero-text {
  max-width: 34ch;
  font-size: clamp(18px, 1.45cqi, 24px);
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.agency-template__hero-link {
  display: inline-flex;
  gap: 10px;
  padding-bottom: 4px;
  border-bottom: 1px solid currentColor;
  font-weight: 500;
  text-decoration: none;
}

.agency-template__hero-link span {
  transition: translate 0.4s var(--ag-ease);
}

.agency-template__hero-link:hover span {
  translate: 0 4px;
}

/* The photo starts framed and opens to the full width as you scroll. */
.agency-template__reel {
  --ag-o: clamp(0, calc((var(--ag-p, 0) - 0.1) * 3.2), 1);
  position: relative;
  height: clamp(440px, 58cqi, 1100px);
  margin: 0 calc(var(--ag-gutter) * -1);
  overflow: hidden;
  clip-path: inset(0 calc(var(--ag-gutter) * (1 - var(--ag-o))) round calc(14px * (1 - var(--ag-o))));
  background: var(--ag-panel);
}

.agency-template__reel::after {
  content: '';
  position: absolute;
  inset: 55% 0 0;
  background: var(--cg-decoration, linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.45)));
  pointer-events: none;
}

.agency-template__reel-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  scale: calc(1.16 - 0.16 * var(--ag-o));
  animation: ag-zoom 1.8s var(--ag-ease) both;
}

.agency-template__reel-cap {
  position: absolute;
  left: var(--ag-gutter);
  right: var(--ag-gutter);
  bottom: calc(var(--ag-gutter) * 0.9);
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  padding-inline: calc(var(--ag-gutter) * (1 - var(--ag-o)));
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.agency-template__badge {
  position: absolute;
  top: calc(var(--ag-gutter) * 1.6);
  right: calc(var(--ag-gutter) * 1.6);
  z-index: 2;
  display: grid;
  place-items: center;
  width: clamp(104px, 9cqi, 152px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--ag-accent);
  color: var(--ag-on-accent);
  text-decoration: none;
  transition: scale 0.5s var(--ag-ease);
}

.agency-template__badge:hover {
  scale: 1.06;
}

.agency-template__badge-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  animation: ag-spin 16s linear infinite;
}

.agency-template__badge-ring text {
  fill: currentColor;
  font-family: var(--ag-sans);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.agency-template__badge-arrow {
  font-size: clamp(26px, 2.4cqi, 38px);
  line-height: 1;
  transition: rotate 0.5s var(--ag-ease);
}

.agency-template__badge:hover .agency-template__badge-arrow {
  rotate: 45deg;
}

/* ---------- intro statement ---------- */
.agency-template__intro {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 0 var(--ag-gutter);
  padding: var(--ag-space) var(--ag-gutter);
}

.agency-template__intro > .agency-template__label {
  grid-column: 1 / 4;
  padding-top: 0.9em;
}

.agency-template__statement {
  grid-column: 4 / -1;
  font-size: clamp(28px, 3.9cqi, 80px);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.08;
  text-wrap: pretty;
}

/* Each word lights up in turn as the statement scrolls up the page. */
.agency-template__word {
  opacity: clamp(0.15, calc((var(--ag-p, 0) * 2.6 - 0.3) * var(--ag-n) - var(--ag-i)), 1);
  transition: opacity 0.25s linear;
}

.agency-template__facts {
  grid-column: 4 / -1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--ag-gutter);
  margin-top: clamp(64px, 7cqi, 128px);
}

.agency-template__fact {
  padding-top: 18px;
  border-top: 1px solid var(--ag-line);
}

.agency-template__fact-value {
  font-size: clamp(52px, 6.2cqi, 120px);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 1;
}

.agency-template__fact-label {
  margin-top: 10px;
  color: var(--ag-muted);
  font-size: 14px;
}

/* ---------- shared section head ---------- */
.agency-template__section {
  padding: var(--ag-space) var(--ag-gutter);
}

.agency-template__head {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 16px var(--ag-gutter);
  margin-bottom: clamp(44px, 5.5cqi, 96px);
}

.agency-template__head > .agency-template__label {
  grid-column: 1 / 4;
  padding-top: 0.8em;
}

.agency-template__title {
  grid-column: 4 / -1;
  font-size: clamp(46px, 7.2cqi, 156px);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 0.92;
}

.agency-template__count {
  margin-left: 0.2em;
  color: var(--ag-muted);
  font-size: 0.2em;
  font-weight: 500;
  letter-spacing: 0;
  vertical-align: 3.4em;
  line-height: 0;
}

/* ---------- selected work ---------- */
.agency-template__work {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: clamp(56px, 7cqi, 128px) var(--ag-gutter);
  align-items: start;
}

.agency-template__case {
  display: block;
  text-decoration: none;
}

.agency-template__case[data-size='a'] {
  grid-column: 1 / 8;
}

.agency-template__case[data-size='b'] {
  grid-column: 9 / 13;
  margin-top: clamp(80px, 16cqi, 320px);
}

.agency-template__case[data-size='c'] {
  grid-column: 1 / -1;
}

.agency-template__case[data-size='d'] {
  grid-column: 1 / 6;
}

.agency-template__case[data-size='e'] {
  grid-column: 7 / 13;
  margin-top: clamp(64px, 12cqi, 240px);
}

.agency-template__case-media {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 5 / 4;
  background: var(--ag-panel);
}

.agency-template__case[data-size='b'] .agency-template__case-media,
.agency-template__case[data-size='d'] .agency-template__case-media {
  aspect-ratio: 4 / 5;
}

.agency-template__case[data-size='c'] .agency-template__case-media {
  aspect-ratio: 21 / 9;
}

.agency-template__case[data-size='e'] .agency-template__case-media {
  aspect-ratio: 4 / 3;
}

/* Case photos open like a curtain instead of fading. */
.agency-template__case-media[data-reveal] {
  opacity: 1;
  translate: 0 0;
  clip-path: inset(100% 0 0 0);
  transition: clip-path 1.3s var(--ag-ease);
}

.agency-template__case-media[data-reveal][data-shown] {
  clip-path: inset(-8px);
}

.agency-template__case-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  scale: 1.14;
  translate: 0 calc((var(--ag-p, 0.5) - 0.5) * -9%);
  transition:
    scale 1.1s var(--ag-ease),
    opacity 0.5s ease,
    filter 0.5s ease;
}

.agency-template__case-info {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 4px 16px;
  margin-top: 16px;
}

.agency-template__case-name {
  font-size: clamp(20px, 1.7cqi, 30px);
  font-weight: 500;
  letter-spacing: -0.025em;
}

.agency-template__case-year {
  grid-column: 2;
  grid-row: 1;
  color: var(--ag-muted);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

.agency-template__case-kind {
  color: var(--ag-muted);
  font-size: 14px;
}

.agency-template__case-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 6px;
}

.agency-template__tag {
  padding: 3px 10px;
  border: 1px solid var(--ag-line);
  border-radius: 999px;
  font-size: 12px;
  white-space: nowrap;
}

.agency-template__case:focus-visible {
  outline: none;
}

.agency-template__case:focus-visible .agency-template__case-media {
  position: relative;
}

.agency-template__case:focus-visible .agency-template__case-media::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 4;
  border: 3px solid var(--ag-accent);
  box-shadow: inset 0 0 0 2px var(--ag-bg);
  pointer-events: none;
}

.agency-template__cursor {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  display: none;
  place-items: center;
  width: 104px;
  height: 104px;
  border-radius: 50%;
  background: var(--ag-accent);
  color: var(--ag-on-accent);
  font-size: 14px;
  font-weight: 600;
  pointer-events: none;
  translate: calc(var(--ag-cx, 0px) - 50%) calc(var(--ag-cy, 0px) - 50%);
  scale: 0;
  transition:
    scale 0.45s var(--ag-ease),
    translate 0.18s ease-out;
}

@media (hover: hover) and (pointer: fine) {
  .agency-template__cursor {
    display: grid;
  }

  .agency-template__case {
    cursor: none;
  }

  .agency-template__work:has(.agency-template__case:hover) .agency-template__cursor {
    scale: 1;
  }

  .agency-template__case:hover .agency-template__case-img {
    scale: 1.2;
  }

  .agency-template__work:has(.agency-template__case:hover) .agency-template__case:not(:hover) .agency-template__case-img {
    opacity: 0.45;
    filter: grayscale(1);
  }
}

/* ---------- services (inverted band) ---------- */
.agency-template__services {
  --ag-muted: color-mix(in srgb, var(--ag-bg) 60%, var(--ag-fg));
  --ag-line: color-mix(in srgb, var(--ag-bg) 18%, transparent);
  padding: var(--ag-space) var(--ag-gutter);
  background: var(--ag-fg);
  color: var(--ag-bg);
}

.agency-template__services-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--ag-gutter);
  align-items: start;
}

.agency-template__service-list {
  grid-column: 1 / 8;
  border-bottom: 1px solid var(--ag-line);
}

.agency-template__service {
  border-top: 1px solid var(--ag-line);
}

.agency-template__service-heading {
  font: inherit;
}

.agency-template__service-btn {
  display: grid;
  grid-template-columns: clamp(40px, 5cqi, 96px) minmax(0, 1fr) auto;
  align-items: center;
  width: 100%;
  padding: clamp(20px, 2.2cqi, 34px) 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.agency-template__service-num {
  align-self: start;
  padding-top: 0.6em;
  color: var(--ag-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.agency-template__service-name {
  font-size: clamp(32px, 4.6cqi, 92px);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1;
  opacity: 0.36;
  transition:
    opacity 0.4s ease,
    translate 0.6s var(--ag-ease);
}

.agency-template__service-btn:hover .agency-template__service-name,
.agency-template__service[data-on] .agency-template__service-name {
  opacity: 1;
}

.agency-template__service[data-on] .agency-template__service-name {
  translate: 0.12em 0;
}

.agency-template__service-plus {
  position: relative;
  width: 20px;
  height: 20px;
}

.agency-template__service-plus::before,
.agency-template__service-plus::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 1.5px;
  margin-top: -0.75px;
  background: currentColor;
  transition: rotate 0.5s var(--ag-ease);
}

.agency-template__service-plus::after {
  rotate: 90deg;
}

.agency-template__service[data-on] .agency-template__service-plus::after {
  rotate: 0deg;
}

.agency-template__service-panel {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition:
    grid-template-rows 0.7s var(--ag-ease),
    visibility 0.7s;
}

.agency-template__service[data-on] .agency-template__service-panel {
  grid-template-rows: 1fr;
  visibility: visible;
}

.agency-template__service-body {
  min-height: 0;
  overflow: hidden;
  padding-left: clamp(40px, 5cqi, 96px);
}

.agency-template__service-text {
  max-width: 44ch;
  font-size: clamp(17px, 1.3cqi, 20px);
  line-height: 1.5;
}

.agency-template__service-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 20px 0 clamp(28px, 3cqi, 44px);
}

.agency-template__service-items li {
  padding: 6px 14px;
  border: 1px solid var(--ag-line);
  border-radius: 999px;
  font-size: 13px;
}

.agency-template__service-thumb {
  display: none;
  width: 100%;
  aspect-ratio: 3 / 2;
  margin-bottom: 28px;
  object-fit: cover;
  border-radius: 6px;
}

.agency-template__service-frame {
  position: sticky;
  top: 96px;
  grid-column: 9 / -1;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  border-radius: 6px;
  background: color-mix(in srgb, var(--ag-bg) 10%, var(--ag-fg));
}

.agency-template__service-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  scale: 1.08;
  transition:
    opacity 0.7s ease,
    scale 1.4s var(--ag-ease);
}

.agency-template__service-img[data-on] {
  opacity: 1;
  scale: 1;
}

.agency-template__service-caption {
  position: absolute;
  left: 16px;
  bottom: 16px;
  padding: 7px 14px;
  border-radius: 999px;
  background: rgb(0 0 0 / 0.4);
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}

/* ---------- process ---------- */
.agency-template__process {
  --ag-fill: clamp(0, calc((var(--ag-p, 0) - 0.18) * 2.4), 1);
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--ag-gutter);
  padding-top: 44px;
}

.agency-template__process::before,
.agency-template__process::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  height: 1px;
}

.agency-template__process::before {
  right: 0;
  background: var(--ag-line);
}

.agency-template__process::after {
  width: calc(var(--ag-fill) * 100%);
  height: 2px;
  margin-top: -0.5px;
  background: var(--ag-accent);
}

.agency-template__step {
  position: relative;
}

.agency-template__step::before {
  content: '';
  position: absolute;
  top: -49px;
  left: 0;
  width: 11px;
  height: 11px;
  border: 1.5px solid var(--ag-fg);
  border-radius: 50%;
  background: var(--ag-bg);
}

.agency-template__step-num {
  display: block;
  color: var(--ag-accent);
  font-family: var(--ag-serif);
  font-size: clamp(64px, 6.6cqi, 128px);
  font-style: italic;
  line-height: 0.9;
}

.agency-template__step-time {
  display: block;
  margin-top: 20px;
  color: var(--ag-muted);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.agency-template__step-title {
  margin-top: 8px;
  font-size: clamp(24px, 2cqi, 34px);
  font-weight: 500;
  letter-spacing: -0.03em;
}

.agency-template__step-text {
  max-width: 32ch;
  margin-top: 10px;
  color: var(--ag-muted);
}

/* ---------- studio and team ---------- */
.agency-template__studio {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--ag-gutter);
  align-items: end;
}

.agency-template__studio-photo {
  grid-column: 1 / 7;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  background: var(--ag-panel);
}

.agency-template__studio-photo[data-reveal] {
  opacity: 1;
  translate: 0 0;
  clip-path: inset(0 100% 0 0);
  transition: clip-path 1.4s var(--ag-ease);
}

.agency-template__studio-photo[data-reveal][data-shown] {
  clip-path: inset(0);
}

.agency-template__studio-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  scale: 1.12;
  translate: 0 calc((var(--ag-p, 0.5) - 0.5) * -8%);
}

.agency-template__studio-copy {
  grid-column: 8 / -1;
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-bottom: 8px;
}

.agency-template__studio-copy .agency-template__title {
  margin-top: 8px;
}

.agency-template__studio-text {
  max-width: 40ch;
  font-size: clamp(18px, 1.45cqi, 23px);
  line-height: 1.45;
  letter-spacing: -0.01em;
}

.agency-template__team {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--ag-gutter);
  margin-top: clamp(72px, 9cqi, 160px);
}

.agency-template__member-photo {
  display: block;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  margin-bottom: 16px;
  background: var(--ag-panel);
}

.agency-template__member-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(1) contrast(1.05);
  transition:
    filter 0.7s ease,
    scale 1.1s var(--ag-ease);
}

.agency-template__member:hover .agency-template__member-photo img {
  filter: none;
  scale: 1.04;
}

.agency-template__member-name {
  display: block;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.02em;
}

.agency-template__member-role {
  display: block;
  color: var(--ag-muted);
  font-size: 14px;
}

/* ---------- quotes ---------- */
.agency-template__quotes {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 0 var(--ag-gutter);
  padding: var(--ag-space) var(--ag-gutter);
  background: var(--ag-panel);
}

.agency-template__quotes > .agency-template__label {
  grid-column: 1 / -1;
  margin-bottom: clamp(40px, 5cqi, 80px);
}

.agency-template__quote {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: var(--ag-gutter);
  align-items: start;
  animation: ag-fade 0.9s var(--ag-ease) both;
}

.agency-template__quote-img {
  grid-column: 1 / 4;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 4px;
  animation: ag-uncover 1.1s var(--ag-ease) both;
}

.agency-template__quote-text {
  grid-column: 5 / -1;
}

.agency-template__quote-text p {
  font-family: var(--ag-serif);
  font-size: clamp(32px, 4.1cqi, 84px);
  font-weight: 400;
  letter-spacing: -0.015em;
  line-height: 1.06;
  text-indent: -0.4em;
  text-wrap: pretty;
}

.agency-template__quote-by {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: clamp(28px, 3cqi, 48px);
  font-size: 15px;
}

.agency-template__quote-by strong {
  font-weight: 600;
}

.agency-template__quote-by span {
  color: var(--ag-muted);
}

.agency-template__quote-nav {
  grid-column: 5 / -1;
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: clamp(40px, 5cqi, 80px);
}

.agency-template__quote-count {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.agency-template__quote-bar {
  position: relative;
  flex: 1;
  height: 1px;
  background: var(--ag-line);
}

.agency-template__quote-fill {
  position: absolute;
  top: -0.5px;
  left: 0;
  height: 2px;
  background: var(--ag-fg);
  transition: width 0.6s var(--ag-ease);
}

.agency-template__arrow {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border: 1px solid var(--ag-line);
  border-radius: 50%;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 18px;
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease;
}

.agency-template__arrow:hover {
  border-color: var(--ag-fg);
  background: var(--ag-fg);
  color: var(--ag-bg);
}

/* ---------- awards ---------- */
.agency-template__awards {
  border-top: 1px solid var(--ag-line);
}

.agency-template__award {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: 4fr 3fr 3fr 1fr;
  align-items: baseline;
  gap: 8px var(--ag-gutter);
  padding: clamp(18px, 2cqi, 30px) 0;
  border-bottom: 1px solid var(--ag-line);
  transition: padding 0.5s var(--ag-ease);
}

.agency-template__award::before {
  content: '';
  position: absolute;
  inset: 0 calc(var(--ag-gutter) * -1);
  z-index: -1;
  background: var(--ag-panel);
  scale: 1 0;
  transform-origin: bottom;
  transition: scale 0.5s var(--ag-ease);
}

.agency-template__award:hover::before {
  scale: 1 1;
}

.agency-template__award-name {
  font-size: clamp(24px, 2.4cqi, 44px);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.agency-template__award-prize {
  font-size: clamp(15px, 1.2cqi, 18px);
}

.agency-template__award-project,
.agency-template__award-year {
  color: var(--ag-muted);
  font-size: clamp(15px, 1.2cqi, 18px);
}

.agency-template__award-year {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

/* ---------- contact ---------- */
.agency-template__contact {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 64px var(--ag-gutter);
  align-items: end;
  padding: var(--ag-space) var(--ag-gutter);
  border-top: 1px solid var(--ag-line);
}

.agency-template__contact-copy {
  grid-column: 1 / 7;
}

.agency-template__contact-title {
  margin-top: 28px;
  font-size: clamp(50px, 7.4cqi, 160px);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 0.92;
}

.agency-template__contact-title .agency-template__serif {
  display: block;
  color: var(--ag-accent);
}

.agency-template__contact-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 28px clamp(28px, 3cqi, 56px);
  margin-top: clamp(40px, 5cqi, 72px);
}

.agency-template__magnet {
  display: grid;
  place-items: center;
  width: clamp(128px, 11cqi, 184px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--ag-accent);
  color: var(--ag-on-accent);
  font-size: 17px;
  font-weight: 600;
  text-decoration: none;
  translate: var(--ag-mx, 0px) var(--ag-my, 0px);
  transition:
    translate 0.5s var(--ag-ease),
    scale 0.4s var(--ag-ease);
}

.agency-template__magnet:hover {
  scale: 1.05;
}

.agency-template__magnet span {
  translate: calc(var(--ag-mx, 0px) * 0.4) calc(var(--ag-my, 0px) * 0.4);
  transition: translate 0.5s var(--ag-ease);
}

.agency-template__contact-direct {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 17px;
}

.agency-template__form,
.agency-template__sent {
  grid-column: 8 / -1;
}

.agency-template__form {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.agency-template__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
  border: 0;
}

.agency-template__chips-label,
.agency-template__field-label {
  color: var(--ag-muted);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.agency-template__chips-label {
  float: left;
  width: 100%;
  margin-bottom: 6px;
  padding: 0;
}

.agency-template__chip {
  padding: 10px 18px;
  border: 1px solid var(--ag-line);
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    color 0.3s ease,
    border-color 0.3s ease;
}

.agency-template__chip:hover {
  border-color: var(--ag-fg);
}

.agency-template__chip[data-on] {
  border-color: var(--ag-fg);
  background: var(--ag-fg);
  color: var(--ag-bg);
}

.agency-template__fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px var(--ag-gutter);
}

.agency-template__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.agency-template__input {
  width: 100%;
  padding: 10px 0;
  border: 0;
  border-bottom: 1px solid var(--ag-line);
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 18px;
  resize: vertical;
  transition: border-color 0.3s ease;
}

.agency-template__input:hover {
  border-bottom-color: var(--ag-muted);
}

.agency-template__input:focus {
  border-bottom-color: var(--ag-accent);
  outline: none;
  box-shadow: 0 1px 0 var(--ag-accent);
}

.agency-template__submit {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 12px;
  padding: 18px 30px;
  border: 0;
  border-radius: 999px;
  background: var(--ag-fg);
  color: var(--ag-bg);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

.agency-template__submit:hover {
  background: var(--ag-accent);
  color: var(--ag-on-accent);
}

.agency-template__submit span {
  transition: translate 0.4s var(--ag-ease);
}

.agency-template__submit:hover span {
  translate: 4px 0;
}

.agency-template__sent {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: clamp(28px, 3cqi, 48px);
  border-radius: 6px;
  background: var(--ag-panel);
  animation: ag-fade 0.8s var(--ag-ease) both;
}

.agency-template__sent-title {
  font-family: var(--ag-serif);
  font-size: clamp(40px, 4cqi, 64px);
  font-style: italic;
  font-weight: 400;
  line-height: 1;
}

/* ---------- footer (inverted) ---------- */
.agency-template__footer {
  --ag-muted: color-mix(in srgb, var(--ag-bg) 58%, var(--ag-fg));
  --ag-line: color-mix(in srgb, var(--ag-bg) 18%, transparent);
  padding: clamp(64px, 8cqi, 128px) var(--ag-gutter) 24px;
  background: var(--ag-fg);
  color: var(--ag-bg);
}

.agency-template__footer-top {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 40px var(--ag-gutter);
  font-size: 15px;
}

.agency-template__footer-col {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.agency-template__footer-label {
  margin-bottom: 10px;
  color: var(--ag-muted);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.agency-template__footer-time {
  margin-left: 6px;
  color: var(--ag-bg);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}

.agency-template__footer-link {
  width: fit-content;
  text-decoration: none;
  transition: color 0.3s ease;
}

.agency-template__footer-link:hover {
  color: var(--ag-accent);
}

.agency-template__wordmark {
  display: block;
  width: 100%;
  height: auto;
  margin: clamp(56px, 8cqi, 140px) 0 clamp(16px, 2cqi, 32px);
  overflow: visible;
}

.agency-template__wordmark text {
  fill: currentColor;
  font-family: var(--ag-sans);
  font-size: 200px;
  font-weight: 600;
  letter-spacing: -0.065em;
}

.agency-template__footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px 24px;
  padding-top: 20px;
  border-top: 1px solid var(--ag-line);
  color: var(--ag-muted);
  font-size: 13px;
}

/* ---------- tablets ---------- */
@container (max-width: 1099px) {
  .agency-template__clock {
    display: none;
  }
}

@container (max-width: 899px) {
  .agency-template__links {
    display: none;
  }

  .agency-template__menu-btn {
    display: inline-flex;
  }

  .agency-template__hero-meta {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 6px;
  }

  .agency-template__hero-meta span:last-child {
    text-align: left;
  }

  .agency-template__intro > .agency-template__label,
  .agency-template__head > .agency-template__label {
    grid-column: 1 / -1;
    padding-top: 0;
  }

  .agency-template__intro > .agency-template__label {
    margin-bottom: 24px;
  }

  .agency-template__statement,
  .agency-template__facts,
  .agency-template__title {
    grid-column: 1 / -1;
  }

  .agency-template__case[data-size] {
    margin-top: 0;
  }

  .agency-template__case[data-size='a'],
  .agency-template__case[data-size='c'] {
    grid-column: 1 / -1;
  }

  .agency-template__case[data-size='b'],
  .agency-template__case[data-size='d'] {
    grid-column: 1 / 7;
  }

  .agency-template__case[data-size='e'] {
    grid-column: 7 / -1;
  }

  .agency-template__case[data-size='c'] .agency-template__case-media {
    aspect-ratio: 16 / 9;
  }

  .agency-template__case[data-size='e'] .agency-template__case-media {
    aspect-ratio: 4 / 5;
  }

  .agency-template__service-list {
    grid-column: 1 / -1;
  }

  .agency-template__service-frame {
    display: none;
  }

  .agency-template__service-thumb {
    display: block;
  }

  .agency-template__process {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 56px;
    padding-top: 0;
  }

  .agency-template__process::before,
  .agency-template__process::after,
  .agency-template__step::before {
    display: none;
  }

  .agency-template__step {
    padding-top: 20px;
    border-top: 1px solid var(--ag-line);
  }

  .agency-template__studio-photo,
  .agency-template__studio-copy {
    grid-column: 1 / -1;
  }

  .agency-template__studio-photo {
    aspect-ratio: 4 / 3;
  }

  .agency-template__team {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 40px;
  }

  .agency-template__quote-img {
    grid-column: 1 / 5;
  }

  .agency-template__quote-text,
  .agency-template__quote-nav {
    grid-column: 5 / -1;
  }

  .agency-template__award {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .agency-template__award-prize,
  .agency-template__award-project {
    grid-row: 2;
  }

  .agency-template__award-project {
    text-align: right;
  }

  .agency-template__award-year {
    grid-row: 1;
    grid-column: 2;
  }

  .agency-template__contact-copy,
  .agency-template__form,
  .agency-template__sent {
    grid-column: 1 / -1;
  }

  .agency-template__footer-top {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* ---------- phones ---------- */
@container (max-width: 599px) {
  .agency-template__cta {
    display: none;
  }

  .agency-template__hero-meta span:nth-child(n + 3) {
    display: none;
  }

  .agency-template__hero-title {
    font-size: 13.6cqi;
    letter-spacing: -0.05em;
  }

  .agency-template__reel {
    height: 118cqi;
  }

  .agency-template__badge {
    top: auto;
    bottom: 64px;
    width: 96px;
  }

  .agency-template__reel-cap span:last-child {
    display: none;
  }

  .agency-template__facts {
    grid-template-columns: 1fr;
    gap: 28px;
  }

  .agency-template__case[data-size] {
    grid-column: 1 / -1;
  }

  .agency-template__case[data-size] .agency-template__case-media {
    aspect-ratio: 4 / 5;
  }

  .agency-template__case[data-size='c'] .agency-template__case-media,
  .agency-template__case[data-size='a'] .agency-template__case-media {
    aspect-ratio: 4 / 3;
  }

  .agency-template__case-info {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .agency-template__case-tags {
    grid-column: 1 / -1;
    justify-content: flex-start;
    margin-top: 6px;
  }

  .agency-template__service-btn {
    grid-template-columns: 36px minmax(0, 1fr) auto;
  }

  .agency-template__service-body {
    padding-left: 0;
  }

  .agency-template__process {
    grid-template-columns: 1fr;
    row-gap: 40px;
  }

  .agency-template__quote-img {
    grid-column: 1 / 7;
  }

  .agency-template__quote-text,
  .agency-template__quote-nav {
    grid-column: 1 / -1;
  }

  .agency-template__quote-text p {
    text-indent: 0;
  }

  .agency-template__award-name {
    font-size: 24px;
  }

  .agency-template__fields {
    grid-template-columns: 1fr;
  }

  .agency-template__footer-top {
    grid-template-columns: 1fr 1fr;
    row-gap: 32px;
  }
}

@keyframes ag-rise {
  from {
    translate: 0 105%;
  }
  to {
    translate: 0 0;
  }
}

@keyframes ag-fade {
  from {
    opacity: 0;
    translate: 0 18px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}

@keyframes ag-zoom {
  from {
    opacity: 0;
    filter: blur(8px);
  }
  to {
    opacity: 1;
    filter: none;
  }
}

@keyframes ag-uncover {
  from {
    clip-path: inset(0 0 100% 0);
  }
  to {
    clip-path: inset(0);
  }
}

@keyframes ag-spin {
  to {
    rotate: 360deg;
  }
}

@keyframes ag-pulse {
  50% {
    opacity: 0.35;
  }
}

@media (prefers-reduced-motion: reduce) {
  .agency-template *,
  .agency-template *::before,
  .agency-template *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }

  .agency-template [data-reveal] {
    opacity: 1;
    translate: 0 0;
    clip-path: none;
  }

  .agency-template__word {
    opacity: 1;
  }

  .agency-template__reel {
    clip-path: none;
  }

  .agency-template__reel-img,
  .agency-template__case-img,
  .agency-template__studio-img {
    scale: 1;
    translate: 0 0;
  }
}
`;export{e as default};