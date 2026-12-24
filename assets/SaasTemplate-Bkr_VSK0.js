var e=`/* SaasTemplate: editorial serif on a hairline grid. One accent, two themes. */
.saas-template {
  --ss-bg: var(--cg-bg, #0a0a09);
  --ss-bg-2: var(--cg-card, #10100f);
  --ss-panel: var(--cg-card, #141413);
  --ss-fg: var(--cg-fg, #eeebe4);
  --ss-muted: var(--cg-muted, rgba(238, 235, 228, 0.62));
  --ss-faint: color-mix(in srgb, var(--ss-fg) 66%, transparent);
  --ss-line: var(--cg-border, rgba(238, 235, 228, 0.1));
  --ss-line-2: rgba(238, 235, 228, 0.2);
  --ss-dot: rgba(238, 235, 228, 0.13);
  --ss-mark: var(--ss-accent);
  --ss-ok: #7ad69a;
  --ss-bad: #f08a72;
  --ss-serif: 'Instrument Serif', 'Iowan Old Style', 'Palatino Linotype', Georgia, serif;
  --ss-sans: Geist, 'Geist Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
  --ss-mono: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --ss-pad: 20px;
  --ss-max: 1680px;
  --ss-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ss-in: cubic-bezier(0.7, 0, 0.3, 1);
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow-x: clip;
  background: var(--ss-bg);
  color: var(--ss-fg);
  font-family: var(--ss-sans);
  font-size: 16px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
  font-feature-settings: 'ss01', 'cv11';
}

.saas-template[data-theme='light'] {
  --ss-bg: var(--cg-bg, #f3f1eb);
  --ss-bg-2: var(--cg-card, #ebe8e0);
  --ss-panel: var(--cg-card, #faf9f5);
  --ss-fg: var(--cg-fg, #121211);
  --ss-muted: var(--cg-muted, rgba(18, 18, 17, 0.64));
  --ss-faint: color-mix(in srgb, var(--ss-fg) 66%, transparent);
  --ss-line: var(--cg-border, rgba(18, 18, 17, 0.11));
  --ss-line-2: rgba(18, 18, 17, 0.22);
  --ss-dot: rgba(18, 18, 17, 0.14);
  --ss-mark: color-mix(in oklab, var(--ss-accent) 52%, #121211);
  --ss-ok: #1d8a4a;
  --ss-bad: #c2482c;
}

/* fine grain over everything, like paper or film */
.saas-template::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 50;
  pointer-events: none;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.saas-template[data-theme='light']::after {
  opacity: 0.07;
  mix-blend-mode: multiply;
}

.saas-template *,
.saas-template *::before,
.saas-template *::after {
  box-sizing: border-box;
}

.saas-template :where(h1, h2, h3, p, ul, ol, dl, dd, figure, blockquote) {
  margin: 0;
  padding: 0;
}

.saas-template :where(ul, ol) {
  list-style: none;
}

.saas-template :where(a) {
  color: inherit;
  text-decoration: none;
}

.saas-template :where(button) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
}

.saas-template :focus-visible {
  outline: 2px solid var(--ss-mark);
  outline-offset: 3px;
  border-radius: 4px;
}

.saas-template em {
  font-style: italic;
}

.saas-template__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* ---------- shared type ---------- */
.saas-template__label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--ss-mono);
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ss-muted);
}

.saas-template__h2 {
  font-family: var(--ss-serif);
  font-weight: 400;
  font-size: clamp(2.5rem, 7.2cqi, 5.4rem);
  line-height: 0.98;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.saas-template__h2 em,
.saas-template__h1 em,
.saas-template__finale-title em {
  color: var(--ss-muted);
}

.saas-template__h3 {
  font-family: var(--ss-serif);
  font-weight: 400;
  font-size: clamp(1.9rem, 4cqi, 2.8rem);
  line-height: 1.02;
  letter-spacing: -0.015em;
}

.saas-template__h4 {
  font-size: 17px;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.saas-template__body {
  max-width: 46ch;
  color: var(--ss-muted);
  font-size: 17px;
  line-height: 1.6;
}

.saas-template__fine {
  font-family: var(--ss-mono);
  font-size: 12px;
  color: var(--ss-faint);
  letter-spacing: 0.01em;
}

.saas-template__section-head {
  display: grid;
  gap: 18px;
  max-width: var(--ss-max);
  margin: 0 auto 48px;
}

/* ---------- buttons ---------- */
.saas-template__btn {
  --ss-h: 46px;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: var(--ss-h);
  padding: 0 18px 0 20px;
  border: 1px solid var(--ss-accent);
  border-radius: 6px;
  background: var(--ss-accent);
  color: var(--ss-on-accent);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.005em;
  white-space: nowrap;
  overflow: hidden;
  transition:
    transform 0.25s var(--ss-ease),
    background 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease;
}

.saas-template__btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: currentColor;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.saas-template__btn:hover::before {
  opacity: 0.08;
}

.saas-template__btn:active {
  transform: translateY(1px) scale(0.99);
}

.saas-template__btn[data-size='sm'] {
  --ss-h: 38px;
  padding: 0 12px 0 14px;
  font-size: 14px;
}

.saas-template__btn[data-size='lg'] {
  --ss-h: 54px;
  padding: 0 22px 0 26px;
  font-size: 16px;
}

.saas-template__btn[data-ghost] {
  background: var(--ss-bg);
  border-color: var(--ss-line-2);
  color: var(--ss-fg);
}

.saas-template__finale .saas-template__btn[data-ghost] {
  background: var(--ss-bg-2);
}

.saas-template__btn[data-ghost]:hover {
  border-color: var(--ss-fg);
}

.saas-template__arrow-icon {
  width: 15px;
  height: 15px;
  flex: none;
  stroke: currentColor;
  transition: transform 0.3s var(--ss-ease);
}

.saas-template a:hover > .saas-template__arrow-icon,
.saas-template button:hover > .saas-template__arrow-icon {
  transform: translateX(3px);
}

.saas-template__text-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  padding-bottom: 3px;
  border-bottom: 1px solid var(--ss-line-2);
  font-size: 15px;
  transition: border-color 0.2s ease;
}

.saas-template__text-link:hover {
  border-color: var(--ss-fg);
}

.saas-template__live-dot {
  position: relative;
  display: inline-block;
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ss-mark);
}

.saas-template__live-dot::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: inherit;
  animation: ss-ping 2s var(--ss-ease) infinite;
}

@keyframes ss-ping {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  100% {
    transform: scale(3.2);
    opacity: 0;
  }
}

/* registration marks on framed panels */
.saas-template__corner {
  position: absolute;
  z-index: 3;
  width: 11px;
  height: 11px;
  pointer-events: none;
}

.saas-template__corner::before,
.saas-template__corner::after {
  content: '';
  position: absolute;
  background: var(--ss-faint);
}

.saas-template__corner::before {
  left: 5px;
  top: 0;
  width: 1px;
  height: 11px;
}

.saas-template__corner::after {
  top: 5px;
  left: 0;
  width: 11px;
  height: 1px;
}

.saas-template__corner[data-c='tl'] {
  top: -6px;
  left: -6px;
}
.saas-template__corner[data-c='tr'] {
  top: -6px;
  right: -6px;
}
.saas-template__corner[data-c='bl'] {
  bottom: -6px;
  left: -6px;
}
.saas-template__corner[data-c='br'] {
  bottom: -6px;
  right: -6px;
}

/* reveal on scroll */
.saas-template [data-reveal] {
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity 0.9s var(--ss-ease),
    transform 0.9s var(--ss-ease);
}

.saas-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}

/* ---------- navbar ---------- */
.saas-template__nav {
  position: sticky;
  top: 0;
  z-index: 40;
  padding: 0 var(--ss-pad);
  border-bottom: 1px solid transparent;
  transition:
    background 0.4s ease,
    border-color 0.4s ease;
}

.saas-template__nav[data-scrolled],
.saas-template__nav[data-open] {
  border-color: var(--ss-line);
  background: color-mix(in srgb, var(--ss-bg) 82%, transparent);
  backdrop-filter: blur(14px) saturate(1.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
}

.saas-template__nav-inner {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: var(--ss-max);
  height: 64px;
  margin: 0 auto;
}

.saas-template__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-right: auto;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.saas-template__mark {
  width: 22px;
  height: 22px;
  fill: var(--ss-fg);
  stroke: var(--ss-fg);
}

.saas-template__mark circle {
  fill: var(--ss-mark);
  stroke: none;
}

.saas-template__links {
  display: none;
}

.saas-template__link {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  color: var(--ss-muted);
  transition: color 0.2s ease;
}

.saas-template__link:hover {
  color: var(--ss-fg);
}

.saas-template__link-n {
  font-family: var(--ss-mono);
  font-size: 10px;
  color: var(--ss-faint);
}

.saas-template__signin {
  display: none;
  padding: 8px 12px;
  font-size: 14px;
  color: var(--ss-muted);
}

.saas-template__signin:hover {
  color: var(--ss-fg);
}

.saas-template__burger {
  position: relative;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--ss-line-2);
  border-radius: 6px;
}

.saas-template__burger span {
  position: absolute;
  width: 15px;
  height: 1.5px;
  background: currentColor;
  transition: transform 0.35s var(--ss-ease);
}

.saas-template__burger span:first-child {
  transform: translateY(-3.5px);
}
.saas-template__burger span:last-child {
  transform: translateY(3.5px);
}
.saas-template__nav[data-open] .saas-template__burger span:first-child {
  transform: rotate(45deg);
}
.saas-template__nav[data-open] .saas-template__burger span:last-child {
  transform: rotate(-45deg);
}

.saas-template__nav[data-open] .saas-template__links {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: grid;
  min-height: 420px;
  align-content: start;
  padding: 28px var(--ss-pad) 40px;
  border-bottom: 1px solid var(--ss-line);
  background: var(--ss-bg);
}

.saas-template__nav[data-open] .saas-template__link {
  padding: 14px 0;
  border-bottom: 1px solid var(--ss-line);
  border-radius: 0;
  font-family: var(--ss-serif);
  font-size: 40px;
  line-height: 1;
  color: var(--ss-fg);
  animation: ss-rise 0.6s var(--ss-ease) both;
  animation-delay: calc(var(--ss-i) * 60ms);
}

.saas-template__nav[data-open] .saas-template__link-n {
  font-size: 11px;
  min-width: 26px;
}

.saas-template__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background: var(--ss-mark);
  transform: scaleX(0);
  transform-origin: left;
}

@keyframes ss-rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

/* ---------- hero ---------- */
.saas-template__hero {
  padding: 40px var(--ss-pad) 0;
}

.saas-template__hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
  max-width: var(--ss-max);
  margin: 0 auto;
}

.saas-template__news {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  max-width: 100%;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--ss-line-2);
  font-size: 13.5px;
  color: var(--ss-muted);
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.saas-template__news:hover {
  color: var(--ss-fg);
  border-color: var(--ss-fg);
}

.saas-template__news-tag {
  font-family: var(--ss-mono);
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ss-fg);
}

.saas-template__h1 {
  font-family: var(--ss-serif);
  font-weight: 400;
  font-size: clamp(3.1rem, 12.4cqi, 13rem);
  line-height: 0.9;
  letter-spacing: -0.03em;
}

.saas-template__word {
  display: inline-block;
  overflow: hidden;
  padding: 0.02em 0.04em 0.1em 0;
  margin-bottom: -0.1em;
  vertical-align: top;
}

.saas-template__word > span {
  display: inline-block;
  transform: translateY(105%);
  transition: transform 1.1s var(--ss-ease);
  transition-delay: calc(var(--ss-i) * 70ms + 80ms);
}

.saas-template__word + .saas-template__word {
  margin-left: 0.22em;
}

.saas-template[data-ready] .saas-template__word > span {
  transform: none;
}

.saas-template__hero-side {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px;
  align-content: start;
  opacity: 0;
  transform: translateY(14px);
  transition:
    opacity 1s var(--ss-ease) 0.55s,
    transform 1s var(--ss-ease) 0.55s;
}

.saas-template[data-ready] .saas-template__hero-side,
.saas-template[data-ready] .saas-template__facts,
.saas-template[data-ready] .saas-template__canvas-wrap {
  opacity: 1;
  transform: none;
}

.saas-template__lede {
  max-width: 44ch;
  font-size: 18px;
  line-height: 1.55;
  color: var(--ss-muted);
}

.saas-template__signup {
  display: flex;
  align-items: stretch;
  gap: 8px;
  max-width: 460px;
  padding: 5px;
  border: 1px solid var(--ss-line-2);
  border-radius: 9px;
  background: var(--ss-panel);
  transition: border-color 0.2s ease;
}

.saas-template__signup:focus-within {
  border-color: var(--ss-fg);
}

.saas-template__input {
  flex: 1;
  min-width: 0;
  padding: 0 12px;
  border: 0;
  background: transparent;
  color: var(--ss-fg);
  font: inherit;
  font-size: 15px;
  outline: none;
}

.saas-template__input::placeholder {
  color: var(--ss-faint);
}

.saas-template__signup .saas-template__btn {
  --ss-h: 42px;
}

.saas-template__signed {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 54px;
  font-size: 16px;
}

.saas-template__facts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-top: 1px solid var(--ss-line);
  opacity: 0;
  transition: opacity 1s ease 0.75s;
}

.saas-template__fact {
  display: grid;
  gap: 4px;
  padding: 14px 12px 0 0;
}

.saas-template__fact + .saas-template__fact {
  padding-left: 12px;
  border-left: 1px solid var(--ss-line);
}

.saas-template__fact dt {
  font-family: var(--ss-mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ss-faint);
}

.saas-template__fact dd {
  font-size: 15px;
  font-weight: 500;
}

/* ---------- flow canvas (hero signature) ---------- */
.saas-template__canvas-wrap {
  max-width: var(--ss-max);
  margin: 56px auto 0;
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 1.2s var(--ss-ease) 0.8s,
    transform 1.2s var(--ss-ease) 0.8s;
}

.saas-template__canvas {
  position: relative;
  border: 1px solid var(--ss-line-2);
  border-radius: 10px;
  background: var(--ss-bg-2);
}

.saas-template__canvas-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  height: 44px;
  padding: 0 14px;
  border-bottom: 1px solid var(--ss-line);
  font-family: var(--ss-mono);
  font-size: 11.5px;
  color: var(--ss-faint);
  white-space: nowrap;
}

.saas-template__canvas-path {
  overflow: hidden;
  text-overflow: ellipsis;
}

.saas-template__canvas-path b {
  font-weight: 500;
  color: var(--ss-fg);
}

.saas-template__canvas-tabs {
  display: none;
  gap: 4px;
  margin: 0 auto;
}

.saas-template__canvas-tabs span {
  padding: 4px 10px;
  border-radius: 5px;
}

.saas-template__canvas-tabs span[data-on] {
  color: var(--ss-fg);
  background: var(--ss-line);
}

.saas-template__live {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  color: var(--ss-muted);
  font-variant-numeric: tabular-nums;
}

.saas-template__canvas-body {
  display: grid;
}

.saas-template__stage {
  position: relative;
  margin: 18px;
  background-image: var(--cg-decoration, radial-gradient(var(--ss-dot) 1px, transparent 1.3px));
  background-size: 22px 22px;
  background-position: center;
}

.saas-template__wires {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.saas-template__wire {
  fill: none;
  stroke: var(--ss-line-2);
  stroke-width: 1.2;
  stroke-dasharray: 3 5;
  vector-effect: non-scaling-stroke;
  transition: stroke 0.4s ease;
}

.saas-template__wire[data-on] {
  stroke: var(--ss-mark);
  stroke-dasharray: none;
  stroke-width: 1.4;
}

.saas-template__packet {
  fill: var(--ss-accent);
  stroke: var(--ss-bg-2);
  stroke-width: 3;
  vector-effect: non-scaling-stroke;
}

.saas-template__node {
  position: absolute;
  display: grid;
  gap: 2px;
  width: 148px;
  padding: 9px 11px 10px;
  border: 1px solid var(--ss-line-2);
  border-radius: 7px;
  background: var(--ss-panel);
  transform: translate(-50%, -50%);
  transition:
    border-color 0.35s ease,
    box-shadow 0.35s ease;
}

.saas-template__node[data-lit] {
  border-color: var(--ss-mark);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--ss-accent) 14%, transparent);
}

.saas-template__node-app {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--ss-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--ss-faint);
}

.saas-template__node-app::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background: var(--ss-line-2);
  transition: background 0.3s ease;
}

.saas-template__node[data-lit] .saas-template__node-app::before {
  background: var(--ss-mark);
}

.saas-template__node[data-kind='ai'] .saas-template__node-app::before {
  border-radius: 50%;
}

.saas-template__node-label {
  font-size: 13.5px;
  font-weight: 500;
  white-space: nowrap;
}

.saas-template__canvas[data-tall] .saas-template__node {
  width: auto;
  max-width: 31%;
  min-width: 0;
  padding: 7px 8px;
}

.saas-template__canvas[data-tall] .saas-template__node-label {
  font-size: 12px;
  white-space: normal;
  line-height: 1.2;
}

.saas-template__canvas[data-tall] .saas-template__node-app {
  font-size: 9px;
}

.saas-template__log {
  display: grid;
  align-content: start;
  margin: 0 18px 18px;
  border: 1px solid var(--ss-line);
  border-radius: 7px;
  font-family: var(--ss-mono);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  overflow: hidden;
}

.saas-template__log-head,
.saas-template__log-row {
  display: grid;
  grid-template-columns: 58px 1fr auto;
  gap: 10px;
  padding: 8px 12px;
}

.saas-template__log-head {
  color: var(--ss-faint);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 10px;
  border-bottom: 1px solid var(--ss-line);
}

.saas-template__log-row {
  color: var(--ss-muted);
  border-bottom: 1px solid var(--ss-line);
  animation: ss-row 0.6s var(--ss-ease) both;
}

.saas-template__log-row:first-of-type {
  color: var(--ss-fg);
}

.saas-template__log-row:nth-child(n + 5) {
  display: none;
}

.saas-template__log-row:last-child {
  border-bottom: 0;
}

@keyframes ss-row {
  from {
    opacity: 0;
    transform: translateY(-8px);
    background: color-mix(in srgb, var(--ss-accent) 18%, transparent);
  }
}

/* ---------- customer marks ---------- */
.saas-template__marks {
  display: grid;
  gap: 22px;
  max-width: calc(var(--ss-max) + 2 * var(--ss-pad));
  margin: 0 auto;
  padding: 72px var(--ss-pad) 0;
}

.saas-template__marks-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid var(--ss-line);
}

.saas-template__brandmark {
  display: grid;
  place-items: center;
  height: 76px;
  border-bottom: 1px solid var(--ss-line);
  font-size: 22px;
  color: var(--ss-muted);
  transition: color 0.3s ease;
}

.saas-template__brandmark:not(:nth-child(3n + 1)) {
  border-left: 1px solid var(--ss-line);
}

.saas-template__brandmark:hover {
  color: var(--ss-fg);
}

.saas-template__brandmark[data-style='serif'] {
  font-family: var(--ss-serif);
  font-style: italic;
  font-size: 28px;
}
.saas-template__brandmark[data-style='mono'] {
  font-family: var(--ss-mono);
  font-size: 15px;
  letter-spacing: 0.3em;
}
.saas-template__brandmark[data-style='heavy'] {
  font-weight: 700;
  letter-spacing: -0.06em;
  font-size: 25px;
}
.saas-template__brandmark[data-style='light'] {
  font-weight: 300;
  letter-spacing: 0.02em;
}
.saas-template__brandmark[data-style='slash'] {
  font-weight: 600;
  font-style: italic;
  letter-spacing: -0.03em;
}
.saas-template__brandmark[data-style='box'] {
  font-weight: 500;
  font-size: 19px;
}
.saas-template__brandmark[data-style='box']::first-letter {
  padding: 0 4px;
  margin-right: 2px;
  border: 1.5px solid currentColor;
}

/* ---------- manifesto ---------- */
.saas-template__manifesto {
  display: grid;
  gap: 26px;
  max-width: calc(var(--ss-max) + 2 * var(--ss-pad));
  margin: 0 auto;
  padding: 130px var(--ss-pad) 110px;
}

.saas-template__manifesto-text {
  max-width: 24ch;
  font-family: var(--ss-serif);
  font-size: clamp(2rem, 6.2cqi, 4.6rem);
  line-height: 1.04;
  letter-spacing: -0.015em;
}

.saas-template__manifesto-text span {
  color: var(--ss-line-2);
  transition: color 0.35s ease;
}

.saas-template__manifesto-text span[data-lit] {
  color: var(--ss-fg);
}

/* ---------- how it works (pinned story) ---------- */
.saas-template__how {
  padding: 40px var(--ss-pad) 80px;
  border-top: 1px solid var(--ss-line);
}

.saas-template__how .saas-template__section-head {
  padding-top: 56px;
}

.saas-template__how-grid {
  display: grid;
  max-width: var(--ss-max);
  margin: 0 auto;
}

.saas-template__pin {
  display: none;
}

.saas-template__steps {
  display: grid;
  gap: 72px;
}

.saas-template__step {
  display: grid;
  gap: 14px;
  align-content: start;
}

.saas-template__step-vis {
  margin-bottom: 18px;
}

.saas-template__step-n {
  font-family: var(--ss-mono);
  font-size: 12px;
  color: var(--ss-mark);
}

/* the visuals */
.saas-template__vis {
  position: relative;
  aspect-ratio: 5 / 4;
  border: 1px solid var(--ss-line-2);
  border-radius: 10px;
  background-color: var(--ss-bg-2);
  background-image: var(--cg-decoration, radial-gradient(var(--ss-dot) 1px, transparent 1.3px));
  background-size: 20px 20px;
  overflow: hidden;
}

.saas-template__vis-apps {
  display: grid;
  place-items: center;
}

.saas-template__hub {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid var(--ss-mark);
  border-radius: 8px;
  background: var(--ss-panel);
  font-weight: 600;
  box-shadow: 0 0 0 6px color-mix(in srgb, var(--ss-accent) 12%, transparent);
}

.saas-template__apps {
  position: absolute;
  inset: 8%;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 10px;
}

.saas-template__app {
  display: grid;
  place-items: center;
  border: 1px solid var(--ss-line);
  border-radius: 8px;
  background: var(--ss-panel);
  font-family: var(--ss-mono);
  font-size: 13px;
  color: var(--ss-faint);
  transition:
    color 0.4s ease,
    border-color 0.4s ease;
  transition-delay: calc(var(--ss-i) * 70ms);
}

.saas-template__app:nth-child(6),
.saas-template__app:nth-child(7) {
  visibility: hidden;
}

[data-on] > .saas-template__vis-apps .saas-template__app,
.saas-template__step[data-on] .saas-template__app {
  color: var(--ss-fg);
  border-color: var(--ss-line-2);
}

[data-on] > .saas-template__vis-apps .saas-template__app::after,
.saas-template__step[data-on] .saas-template__app::after {
  content: '';
  position: absolute;
  width: 5px;
  height: 5px;
  margin: -22px 0 0 26px;
  border-radius: 50%;
  background: var(--ss-mark);
}

.saas-template__app {
  position: relative;
}

.saas-template__vis-build {
  display: grid;
  align-content: center;
  gap: 10px;
  padding: 8% 10%;
}

.saas-template__block {
  display: grid;
  grid-template-columns: 50px 1fr auto;
  align-items: center;
  gap: 10px;
  padding: 11px 12px;
  border: 1px solid var(--ss-line-2);
  border-radius: 8px;
  background: var(--ss-panel);
  font-size: 13.5px;
  opacity: 0.35;
  transform: translateX(-10px);
  transition:
    opacity 0.6s var(--ss-ease),
    transform 0.6s var(--ss-ease),
    border-color 0.6s ease;
  transition-delay: calc(var(--ss-i) * 140ms);
}

[data-on] > .saas-template__vis-build .saas-template__block,
.saas-template__step[data-on] .saas-template__block {
  opacity: 1;
  transform: none;
}

.saas-template__block:nth-child(3) {
  margin-left: 22px;
  border-color: var(--ss-mark);
}

.saas-template__block-k {
  font-family: var(--ss-mono);
  font-size: 10.5px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ss-mark);
}

.saas-template__block-a {
  font-family: var(--ss-mono);
  font-size: 10.5px;
  color: var(--ss-faint);
}

.saas-template__cursor {
  position: absolute;
  left: 62%;
  top: 58%;
  width: 14px;
  height: 18px;
  background: var(--ss-fg);
  clip-path: polygon(0 0, 100% 62%, 52% 64%, 74% 100%, 58% 100%, 38% 66%, 0 88%);
  animation: ss-cursor 4.2s var(--ss-in) infinite;
}

@keyframes ss-cursor {
  0%,
  100% {
    transform: translate(0, 0);
  }
  40%,
  55% {
    transform: translate(-60px, -34px);
  }
}

.saas-template__vis-chart {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 14px;
  padding: 7% 8%;
}

.saas-template__chart-head {
  display: grid;
}

.saas-template__chart-num {
  font-family: var(--ss-serif);
  font-size: clamp(2.6rem, 6cqi, 4rem);
  line-height: 1;
}

.saas-template__chart-cap {
  font-family: var(--ss-mono);
  font-size: 11px;
  color: var(--ss-faint);
}

.saas-template__chart {
  width: 100%;
  height: 100%;
  min-height: 60px;
  overflow: visible;
}

.saas-template__chart-grid {
  stroke: var(--ss-line);
  vector-effect: non-scaling-stroke;
  fill: none;
}

.saas-template__chart-line {
  fill: none;
  stroke: var(--ss-mark);
  stroke-width: 2;
  vector-effect: non-scaling-stroke;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 1.6s var(--ss-ease) 0.15s;
}

[data-on] > .saas-template__vis-chart .saas-template__chart-line,
.saas-template__step[data-on] .saas-template__chart-line {
  stroke-dashoffset: 0;
}

.saas-template__chart-rows {
  display: grid;
  gap: 8px;
  font-size: 12.5px;
}

.saas-template__chart-rows li {
  display: grid;
  grid-template-columns: 120px 1fr;
  align-items: center;
  gap: 10px;
  color: var(--ss-muted);
}

.saas-template__chart-bar {
  height: 6px;
  border-radius: 3px;
  background: var(--ss-fg);
  width: 0;
  transition: width 1.1s var(--ss-ease);
  transition-delay: calc(var(--ss-i) * 120ms + 0.3s);
}

[data-on] > .saas-template__vis-chart .saas-template__chart-bar,
.saas-template__step[data-on] .saas-template__chart-bar {
  width: var(--ss-v);
}

/* ---------- features: spec sheet ---------- */
.saas-template__features {
  padding: 110px var(--ss-pad) 100px;
  border-top: 1px solid var(--ss-line);
}

.saas-template__spec {
  display: grid;
  gap: 1px;
  max-width: var(--ss-max);
  margin: 0 auto;
  border: 1px solid var(--ss-line);
  background: var(--ss-line);
}

.saas-template__cell {
  position: relative;
  display: grid;
  align-content: start;
  gap: 12px;
  min-height: 260px;
  padding: 26px 22px 24px;
  background: var(--ss-bg);
  transition: background 0.3s ease;
}

.saas-template__cell:hover {
  background: var(--ss-bg-2);
}

.saas-template__cell-n {
  font-family: var(--ss-mono);
  font-size: 11px;
  color: var(--ss-faint);
}

.saas-template__cell-text {
  max-width: 40ch;
  font-size: 15px;
  color: var(--ss-muted);
}

.saas-template__cell > :last-child:not(.saas-template__cell-text):not(h3) {
  margin-top: 10px;
}

.saas-template__typer {
  display: grid;
  gap: 14px;
  padding: 16px;
  border: 1px solid var(--ss-line-2);
  border-radius: 8px;
  background: var(--ss-panel);
}

.saas-template__typer-line {
  min-height: 2.6em;
  font-family: var(--ss-serif);
  font-size: 23px;
  line-height: 1.15;
}

.saas-template__caret {
  display: inline-block;
  width: 2px;
  height: 0.95em;
  margin-left: 2px;
  vertical-align: -0.1em;
  background: var(--ss-mark);
  animation: ss-blink 1s steps(1) infinite;
}

@keyframes ss-blink {
  50% {
    opacity: 0;
  }
}

.saas-template__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.saas-template__chip {
  padding: 5px 9px;
  border: 1px solid var(--ss-line-2);
  border-radius: 5px;
  font-family: var(--ss-mono);
  font-size: 11px;
  color: var(--ss-muted);
  opacity: 0.25;
  transition:
    opacity 0.4s ease,
    border-color 0.4s ease,
    color 0.4s ease;
  transition-delay: calc(var(--ss-i) * 110ms);
}

.saas-template__chips[data-on] .saas-template__chip {
  opacity: 1;
  border-color: var(--ss-mark);
  color: var(--ss-fg);
}

.saas-template__retries {
  display: grid;
  gap: 6px;
  font-family: var(--ss-mono);
  font-size: 12px;
}

.saas-template__retries li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  white-space: nowrap;
  gap: 10px;
  padding: 9px 10px;
  border: 1px solid var(--ss-line);
  border-radius: 6px;
  color: var(--ss-muted);
}

.saas-template__retries li span:first-child::before {
  content: '';
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 7px;
  border-radius: 50%;
  background: var(--ss-bad);
  vertical-align: 1px;
}

.saas-template__retries li span:nth-child(2) {
  overflow: hidden;
  text-overflow: ellipsis;
}

.saas-template__retries li[data-r='ok'] {
  color: var(--ss-fg);
  border-color: var(--ss-line-2);
}

.saas-template__retries li[data-r='ok'] span:first-child::before {
  background: var(--ss-ok);
}

.saas-template__approval {
  display: grid;
  gap: 14px;
  padding: 14px;
  border: 1px solid var(--ss-line-2);
  border-radius: 8px;
  background: var(--ss-panel);
}

.saas-template__approval-top {
  display: grid;
  gap: 4px;
}

.saas-template__approval-title {
  font-size: 14.5px;
  font-weight: 500;
}

.saas-template__approval-state {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: var(--ss-mono);
  font-size: 11.5px;
  color: var(--ss-muted);
}

.saas-template__approval-state::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #d9b54a;
}

.saas-template__approval[data-state='yes'] .saas-template__approval-state::before {
  background: var(--ss-ok);
}
.saas-template__approval[data-state='no'] .saas-template__approval-state::before {
  background: var(--ss-bad);
}

.saas-template__approval-actions {
  display: flex;
  gap: 8px;
}

.saas-template__mini {
  height: 32px;
  padding: 0 12px;
  border: 1px solid var(--ss-line-2);
  border-radius: 5px;
  font-size: 13px;
  transition:
    border-color 0.2s ease,
    background 0.2s ease;
}

.saas-template__mini:hover {
  border-color: var(--ss-fg);
}

.saas-template__mini[data-primary] {
  background: var(--ss-accent);
  border-color: var(--ss-accent);
  color: var(--ss-on-accent);
}

.saas-template__audit {
  display: grid;
  font-family: var(--ss-mono);
  font-size: 11.5px;
  -webkit-mask-image: linear-gradient(#000 55%, transparent);
  mask-image: linear-gradient(#000 55%, transparent);
}

.saas-template__audit li {
  display: grid;
  grid-template-columns: 70px 1fr auto;
  gap: 10px;
  padding: 7px 0;
  border-bottom: 1px dashed var(--ss-line);
  color: var(--ss-muted);
}

.saas-template__audit li span:first-child {
  color: var(--ss-faint);
}

.saas-template__regions {
  display: grid;
  gap: 14px;
}

.saas-template__seg {
  display: inline-flex;
  width: fit-content;
  padding: 3px;
  border: 1px solid var(--ss-line-2);
  border-radius: 7px;
}

.saas-template__seg button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 32px;
  padding: 0 14px;
  border-radius: 5px;
  font-family: var(--ss-mono);
  font-size: 12px;
  color: var(--ss-muted);
  transition:
    background 0.25s ease,
    color 0.25s ease;
}

.saas-template__seg button[data-on] {
  background: var(--ss-fg);
  color: var(--ss-bg);
}

.saas-template__region-read {
  display: grid;
  gap: 2px;
  animation: ss-rise 0.5s var(--ss-ease) both;
}

.saas-template__region-read span:first-child {
  font-family: var(--ss-serif);
  font-size: 34px;
  line-height: 1;
}

.saas-template__region-read span:last-child {
  font-family: var(--ss-mono);
  font-size: 11.5px;
  color: var(--ss-faint);
}

/* ---------- proof ---------- */
.saas-template__proof {
  display: grid;
  max-width: calc(var(--ss-max) + 2 * var(--ss-pad));
  margin: 0 auto;
  padding: 40px var(--ss-pad) 110px;
}

.saas-template__proof-big {
  display: grid;
  gap: 10px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--ss-line);
}

.saas-template__counter {
  font-family: var(--ss-serif);
  font-size: clamp(3.4rem, 15cqi, 12rem);
  line-height: 0.92;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.saas-template__proof-row {
  display: grid;
}

.saas-template__proof-cell {
  display: grid;
  gap: 2px;
  padding: 20px 0;
  border-bottom: 1px solid var(--ss-line);
}

.saas-template__proof-cell dd {
  font-family: var(--ss-serif);
  font-size: 40px;
  line-height: 1;
}

.saas-template__proof-cell dt {
  font-size: 14px;
  color: var(--ss-muted);
}

/* ---------- pricing ---------- */
.saas-template__pricing {
  padding: 110px var(--ss-pad) 110px;
  border-top: 1px solid var(--ss-line);
}

.saas-template__price-controls {
  display: grid;
  gap: 24px;
  max-width: var(--ss-max);
  margin: 0 auto 28px;
}

.saas-template__usage {
  display: grid;
  gap: 10px;
  max-width: 560px;
}

.saas-template__usage-label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 14px;
  color: var(--ss-muted);
}

.saas-template__usage-label output {
  font-family: var(--ss-serif);
  font-size: 32px;
  line-height: 1;
  color: var(--ss-fg);
}

.saas-template__range {
  --ss-p: 50%;
  width: 100%;
  height: 22px;
  margin: 0;
  background: transparent;
  -webkit-appearance: none;
  appearance: none;
  cursor: pointer;
}

.saas-template__range::-webkit-slider-runnable-track {
  height: 2px;
  background: var(--cg-decoration, linear-gradient(90deg, var(--ss-mark) var(--ss-p), var(--ss-line-2) var(--ss-p)));
}

.saas-template__range::-moz-range-track {
  height: 2px;
  background: var(--cg-decoration, linear-gradient(90deg, var(--ss-mark) var(--ss-p), var(--ss-line-2) var(--ss-p)));
}

.saas-template__range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  margin-top: -9px;
  border: 1px solid var(--ss-fg);
  border-radius: 4px;
  background: var(--ss-bg);
  box-shadow: inset 0 0 0 4px var(--ss-bg), inset 0 0 0 10px var(--ss-fg);
  transition: transform 0.2s var(--ss-ease);
}

.saas-template__range::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border: 1px solid var(--ss-fg);
  border-radius: 4px;
  background: var(--ss-bg);
  box-shadow: inset 0 0 0 4px var(--ss-bg), inset 0 0 0 10px var(--ss-fg);
}

.saas-template__range:active::-webkit-slider-thumb {
  transform: scale(1.12);
}

.saas-template__range:focus-visible {
  outline-offset: 6px;
}

.saas-template__ticks {
  display: flex;
  justify-content: space-between;
  font-family: var(--ss-mono);
  font-size: 11px;
  color: var(--ss-faint);
}

.saas-template__save {
  padding: 1px 5px;
  border-radius: 3px;
  background: var(--ss-accent);
  color: var(--ss-on-accent);
  font-size: 10.5px;
}

.saas-template__plans {
  display: grid;
  gap: 1px;
  max-width: var(--ss-max);
  margin: 0 auto;
  border: 1px solid var(--ss-line);
  background: var(--ss-line);
}

.saas-template__plan {
  position: relative;
  display: grid;
  grid-template-rows: auto auto auto 1fr auto;
  gap: 16px;
  padding: 26px 24px 24px;
  background: var(--ss-bg);
  transition: background 0.4s ease;
}

.saas-template__plan::before {
  content: '';
  position: absolute;
  top: -1px;
  left: -1px;
  right: -1px;
  height: 2px;
  background: var(--ss-mark);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.6s var(--ss-ease);
}

.saas-template__plan[data-fit] {
  background: var(--ss-bg-2);
}

.saas-template__plan[data-fit]::before {
  transform: none;
}

.saas-template__plan-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 24px;
}

.saas-template__plan-name {
  font-size: 15px;
  font-weight: 500;
}

.saas-template__fit {
  padding: 3px 7px;
  border-radius: 4px;
  background: var(--ss-accent);
  color: var(--ss-on-accent);
  font-family: var(--ss-mono);
  font-size: 10.5px;
  animation: ss-rise 0.4s var(--ss-ease) both;
}

.saas-template__plan-text {
  font-size: 14.5px;
  color: var(--ss-muted);
}

.saas-template__price {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
}

.saas-template__price-clip {
  display: inline-block;
  overflow: hidden;
  padding-bottom: 0.06em;
}

.saas-template__price-num {
  display: inline-block;
  font-family: var(--ss-serif);
  font-size: 64px;
  line-height: 0.95;
  letter-spacing: -0.02em;
  animation: ss-roll 0.55s var(--ss-ease) both;
}

@keyframes ss-roll {
  from {
    transform: translateY(70%);
    opacity: 0;
  }
}

.saas-template__price-per {
  font-family: var(--ss-mono);
  font-size: 11.5px;
  color: var(--ss-faint);
}

.saas-template__plan-list {
  display: grid;
  align-content: start;
  gap: 9px;
  padding-top: 16px;
  border-top: 1px solid var(--ss-line);
  font-size: 14.5px;
}

.saas-template__plan-list li {
  display: flex;
  gap: 10px;
}

.saas-template__plan-list li::before {
  content: '';
  flex: none;
  width: 9px;
  height: 5px;
  margin-top: 7px;
  border-left: 1.5px solid var(--ss-mark);
  border-bottom: 1.5px solid var(--ss-mark);
  transform: rotate(-45deg);
}

.saas-template__plan .saas-template__btn {
  width: 100%;
  margin-top: 8px;
}

/* ---------- quotes ---------- */
.saas-template__quotes {
  padding: 110px var(--ss-pad);
  border-top: 1px solid var(--ss-line);
  background: var(--ss-bg-2);
}

.saas-template__quotes-grid {
  display: grid;
  gap: 40px;
  max-width: var(--ss-max);
  margin: 0 auto;
}

.saas-template__who {
  display: grid;
  align-content: start;
  gap: 0;
}

.saas-template__who > .saas-template__label {
  margin-bottom: 14px;
}

.saas-template__who-btn {
  position: relative;
  display: grid;
  gap: 2px;
  padding: 14px 0;
  border-top: 1px solid var(--ss-line);
  text-align: left;
  color: var(--ss-faint);
  transition: color 0.3s ease;
}

.saas-template__who-btn:hover,
.saas-template__who-btn[data-on] {
  color: var(--ss-fg);
}

.saas-template__who-name {
  font-size: 15px;
  font-weight: 500;
}

.saas-template__who-role {
  font-family: var(--ss-mono);
  font-size: 11px;
  opacity: 0.8;
}

.saas-template__who-bar {
  position: absolute;
  top: -1px;
  left: 0;
  width: 100%;
  height: 1px;
  background: var(--ss-mark);
  transform: scaleX(0);
  transform-origin: left;
}

.saas-template__who-btn[data-on] .saas-template__who-bar {
  transform: scaleX(1);
}

.saas-template__who-bar[data-run] {
  animation: ss-bar 7s linear both;
}

@keyframes ss-bar {
  from {
    transform: scaleX(0);
  }
}

.saas-template__quote {
  display: grid;
  gap: 28px;
  align-content: start;
  animation: ss-quote 0.8s var(--ss-ease) both;
}

@keyframes ss-quote {
  from {
    opacity: 0;
    transform: translateY(14px);
    filter: blur(4px);
  }
}

.saas-template__quote-metric {
  width: fit-content;
  padding: 4px 8px;
  border: 1px solid var(--ss-mark);
  border-radius: 4px;
  font-family: var(--ss-mono);
  font-size: 11.5px;
  color: var(--ss-mark);
}

.saas-template__quote-text {
  font-family: var(--ss-serif);
  font-size: clamp(1.9rem, 5.2cqi, 3.9rem);
  line-height: 1.06;
  letter-spacing: -0.015em;
  text-wrap: pretty;
}

.saas-template__quote-by {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 14.5px;
  color: var(--ss-muted);
}

.saas-template__avatar {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--ss-line-2);
  border-radius: 50%;
  font-family: var(--ss-mono);
  font-size: 11.5px;
  color: var(--ss-fg);
}

/* ---------- faq ---------- */
.saas-template__faq {
  display: grid;
  gap: 40px;
  max-width: calc(var(--ss-max) + 2 * var(--ss-pad));
  margin: 0 auto;
  padding: 110px var(--ss-pad);
}

.saas-template__faq-head {
  display: grid;
  gap: 18px;
  align-content: start;
}

.saas-template__faq-list {
  border-top: 1px solid var(--ss-line);
}

.saas-template__faq-item {
  border-bottom: 1px solid var(--ss-line);
}

.saas-template__faq-h button {
  display: grid;
  grid-template-columns: 34px 1fr 20px;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 22px 0;
  text-align: left;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.saas-template__faq-n {
  font-family: var(--ss-mono);
  font-size: 11px;
  font-weight: 400;
  color: var(--ss-faint);
}

.saas-template__plus {
  position: relative;
  width: 14px;
  height: 14px;
  justify-self: end;
  transition: transform 0.45s var(--ss-ease);
}

.saas-template__plus::before,
.saas-template__plus::after {
  content: '';
  position: absolute;
  top: 6.5px;
  left: 0;
  width: 14px;
  height: 1.5px;
  background: currentColor;
}

.saas-template__plus::after {
  transform: rotate(90deg);
}

.saas-template__faq-item[data-open] .saas-template__plus {
  transform: rotate(135deg);
}

.saas-template__faq-a {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.5s var(--ss-ease);
}

.saas-template__faq-item[data-open] .saas-template__faq-a {
  grid-template-rows: 1fr;
}

.saas-template__faq-a > div {
  overflow: hidden;
}

.saas-template__faq-a p {
  max-width: 58ch;
  padding: 0 0 24px 42px;
  color: var(--ss-muted);
  font-size: 16px;
}

/* ---------- finale ---------- */
.saas-template__finale-wrap {
  padding: 30px var(--ss-pad) 110px;
}

.saas-template__finale {
  --ss-x: 50%;
  --ss-y: 50%;
  position: relative;
  display: grid;
  justify-items: start;
  gap: 22px;
  max-width: var(--ss-max);
  margin: 0 auto;
  padding: 72px 24px 64px;
  border: 1px solid var(--ss-line-2);
  border-radius: 10px;
  background-color: var(--ss-bg-2);
  background-image: var(--cg-decoration, radial-gradient(var(--ss-dot) 1px, transparent 1.3px));
  background-size: 22px 22px;
  cursor: crosshair;
}

.saas-template__finale > :not(.saas-template__corner):not(.saas-template__crosshair):not(.saas-template__readout):not(.saas-template__finale-line) {
  position: relative;
  z-index: 2;
}

.saas-template__crosshair {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 0.3s ease;
  background:
    var(--cg-decoration, linear-gradient(var(--ss-line-2), var(--ss-line-2))) 0 var(--ss-y) / 100% 1px no-repeat,
    var(--cg-decoration, linear-gradient(var(--ss-line-2), var(--ss-line-2))) var(--ss-x) 0 / 1px 100% no-repeat;
}

.saas-template__readout {
  position: absolute;
  top: 16px;
  right: 18px;
  z-index: 2;
  font-family: var(--ss-mono);
  font-size: 11px;
  color: var(--ss-faint);
  white-space: pre;
  font-variant-numeric: tabular-nums;
}

.saas-template__finale:hover .saas-template__crosshair {
  opacity: 1;
}

.saas-template__finale-line {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 0;
  width: 100%;
  height: 46%;
  pointer-events: none;
}

.saas-template__finale-line path {
  fill: none;
  stroke: var(--ss-mark);
  stroke-width: 1.4;
  vector-effect: non-scaling-stroke;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0.7;
  transition: stroke-dashoffset 2.4s var(--ss-ease) 0.3s;
}

.saas-template__finale[data-shown] .saas-template__finale-line path {
  stroke-dashoffset: 0;
}

.saas-template__finale-title {
  max-width: 12ch;
  font-family: var(--ss-serif);
  font-weight: 400;
  font-size: clamp(3rem, 10cqi, 8.4rem);
  line-height: 0.92;
  letter-spacing: -0.03em;
}

.saas-template__finale-actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 8px;
}

/* ---------- footer ---------- */
.saas-template__footer {
  padding: 64px var(--ss-pad) 0;
  border-top: 1px solid var(--ss-line);
  overflow: hidden;
}

.saas-template__footer-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 36px 24px;
  max-width: var(--ss-max);
  margin: 0 auto;
}

.saas-template__footer-about {
  display: grid;
  gap: 14px;
  align-content: start;
  grid-column: 1 / -1;
}

.saas-template__footer-about .saas-template__brand {
  margin-right: 0;
}

.saas-template__status {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  font-family: var(--ss-mono);
  font-size: 12px;
  color: var(--ss-muted);
}

.saas-template__status .saas-template__live-dot {
  background: var(--ss-ok);
}

.saas-template__footer-col {
  display: grid;
  gap: 10px;
  align-content: start;
}

.saas-template__footer-col > .saas-template__label {
  margin-bottom: 6px;
}

.saas-template__footer-link {
  width: fit-content;
  font-size: 14.5px;
  color: var(--ss-muted);
  transition: color 0.2s ease;
}

.saas-template__footer-link:hover {
  color: var(--ss-fg);
}

.saas-template__footer-bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px 24px;
  max-width: var(--ss-max);
  margin: 56px auto 0;
  padding: 18px 0;
  border-top: 1px solid var(--ss-line);
  font-family: var(--ss-mono);
  font-size: 11.5px;
  color: var(--ss-faint);
}

.saas-template__footer-bottom .saas-template__footer-link {
  font-size: 11.5px;
}

.saas-template__wordmark {
  margin: 8px 0 0;
  font-family: var(--ss-serif);
  font-size: 27cqi;
  line-height: 0.74;
  letter-spacing: -0.05em;
  text-align: center;
  white-space: nowrap;
  color: transparent;
  -webkit-text-stroke: 1px var(--ss-line-2);
  user-select: none;
  transition: color 0.8s ease;
}

.saas-template__footer:hover .saas-template__wordmark {
  color: var(--ss-line);
}

/* ================= wider screens ================= */
@container (min-width: 560px) {
  .saas-template__marks-row {
    grid-template-columns: repeat(6, 1fr);
  }
  .saas-template__brandmark:not(:nth-child(3n + 1)),
  .saas-template__brandmark {
    border-left: 1px solid var(--ss-line);
  }
  .saas-template__brandmark:first-child {
    border-left: 0;
  }
  .saas-template__footer-grid {
    grid-template-columns: 2fr repeat(3, 1fr);
  }
  .saas-template__footer-about {
    grid-column: auto;
  }
}

@container (min-width: 760px) {
  /* the root is the container, so set this on its children */
  .saas-template > * {
    --ss-pad: 36px;
  }

  .saas-template__links {
    display: flex;
    gap: 2px;
    margin-right: 8px;
  }
  .saas-template__signin {
    display: inline-block;
  }
  .saas-template__burger {
    display: none;
  }
  .saas-template__nav[data-open] .saas-template__links {
    position: static;
    display: flex;
    height: auto;
    min-height: 0;
    padding: 0;
    border: 0;
    background: none;
  }

  .saas-template__hero {
    padding-top: 64px;
  }
  .saas-template__hero-grid {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 20px;
    row-gap: 30px;
  }
  .saas-template__news,
  .saas-template__h1 {
    grid-column: 1 / -1;
  }
  .saas-template__hero-side {
    grid-column: 1 / span 7;
  }
  .saas-template__facts {
    grid-column: 9 / -1;
    align-self: end;
    grid-template-columns: 1fr;
    border-top: 0;
  }
  .saas-template__fact,
  .saas-template__fact + .saas-template__fact {
    grid-template-columns: 1fr auto;
    align-items: baseline;
    padding: 12px 0;
    border-left: 0;
    border-top: 1px solid var(--ss-line);
  }

  .saas-template__canvas-tabs {
    display: inline-flex;
  }
  .saas-template__log-row:nth-child(n + 5) {
    display: grid;
  }

  .saas-template__manifesto {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 20px;
    padding-top: 170px;
    padding-bottom: 150px;
  }
  .saas-template__manifesto > .saas-template__label {
    grid-column: 1 / span 3;
    align-self: start;
    margin-top: 0.9em;
  }
  .saas-template__manifesto-text {
    grid-column: 4 / -1;
  }

  .saas-template__section-head {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    column-gap: 20px;
    align-items: end;
    margin-bottom: 64px;
  }
  .saas-template__section-head > .saas-template__label {
    grid-column: 1 / -1;
  }
  .saas-template__section-head > .saas-template__h2 {
    grid-column: 1 / span 8;
  }
  .saas-template__section-head > .saas-template__body {
    grid-column: 9 / -1;
  }

  .saas-template__how-grid {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
    gap: 56px;
  }
  .saas-template__pin {
    display: block;
    position: sticky;
    top: 96px;
    align-self: start;
  }
  .saas-template__pin-frame {
    position: relative;
    aspect-ratio: 5 / 4;
  }
  .saas-template__pin-index {
    position: absolute;
    top: -28px;
    left: 0;
    font-family: var(--ss-mono);
    font-size: 12px;
    color: var(--ss-fg);
  }
  .saas-template__pin-index span {
    color: var(--ss-faint);
  }
  .saas-template__pin-layer {
    position: absolute;
    inset: 0;
    opacity: 0;
    transform: scale(0.985);
    transition:
      opacity 0.6s var(--ss-ease),
      transform 0.6s var(--ss-ease);
  }
  .saas-template__pin-layer[data-on] {
    opacity: 1;
    transform: none;
  }
  .saas-template__pin-layer .saas-template__vis {
    height: 100%;
  }
  .saas-template__step-vis {
    display: none;
  }
  .saas-template__steps {
    gap: 0;
  }
  .saas-template__step {
    min-height: 440px;
    padding: 40px 0;
    align-content: center;
    border-top: 1px solid var(--ss-line);
    opacity: 0.32;
    transition: opacity 0.5s ease;
  }
  .saas-template__step:last-child {
    min-height: 380px;
  }
  .saas-template__step[data-on] {
    opacity: 1;
  }

  .saas-template__spec {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .saas-template__cell[data-span='2'] {
    grid-column: span 2;
  }
  .saas-template__cell {
    padding: 30px 28px 28px;
    min-height: 300px;
  }

  .saas-template__proof-row {
    grid-template-columns: repeat(3, 1fr);
  }
  .saas-template__proof-cell {
    padding: 24px 24px 0 0;
    border-bottom: 0;
  }
  .saas-template__proof-cell + .saas-template__proof-cell {
    padding-left: 24px;
    border-left: 1px solid var(--ss-line);
  }

  .saas-template__price-controls {
    grid-template-columns: 1fr auto;
    align-items: end;
    gap: 40px;
  }
  .saas-template__plans {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .saas-template__plan {
    padding: 30px 28px 28px;
  }

  .saas-template__quotes-grid {
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 64px;
  }
  .saas-template__quote {
    min-height: 360px;
  }

  .saas-template__faq {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: 60px;
  }
  .saas-template__faq-head {
    position: sticky;
    top: 110px;
    align-self: start;
  }

  .saas-template__finale {
    padding: 110px 56px 96px;
  }
}

@container (min-width: 1100px) {
  /* the root is the container, so set this on its children */
  .saas-template > * {
    --ss-pad: 56px;
  }
  .saas-template__hero {
    padding-top: 88px;
  }
  .saas-template__hero-side {
    grid-column: 1 / span 6;
  }
  .saas-template__canvas-body {
    grid-template-columns: minmax(0, 1fr) 280px;
  }
  .saas-template__canvas:not([data-tall]) .saas-template__stage {
    margin: 26px 10px 26px 26px;
  }
  .saas-template__log {
    margin: 18px 18px 18px 0;
  }
  .saas-template__how-grid {
    gap: 96px;
  }
}

/* Wide screens: use the room, with a wider gutter. */
@container (min-width: 1480px) {
  .saas-template > * {
    --ss-pad: clamp(56px, 5cqi, 96px);
  }
}

/* ---------- less motion ---------- */
.saas-template[data-reduce] *,
.saas-template[data-reduce] *::before,
.saas-template[data-reduce] *::after {
  animation-duration: 0.001ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.001ms !important;
  transition-delay: 0s !important;
}

.saas-template[data-reduce] .saas-template__cursor,
.saas-template[data-reduce] .saas-template__live-dot::after {
  display: none;
}

.saas-template[data-reduce] [data-reveal] {
  opacity: 1;
  transform: none;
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