var e=`/*
 * FitnessStudioTemplate: a whole site for a bold fitness studio. Near-black
 * and off-white with one loud accent, Big Shoulders Display for the big
 * words, Manrope for the rest, sharp edges and real photos.
 * Every class starts with .fitness-template so nothing leaks into the rest of
 * your page. The page measures itself (container query units), so it fills
 * any width.
 */
.fitness-template {
  --kn-bg: var(--cg-bg, #0b0b0c);
  --kn-panel: var(--cg-card, #141416);
  --kn-card: var(--cg-card, #1a1a1d);
  --kn-fg: var(--cg-fg, #f3f2ec);
  --kn-stage: #08080a;
  --kn-stage-fg: #f3f2ec;
  --kn-warn: #ff7a45;
  --kn-signal: var(--kn-accent);
  --kn-display: var(--cg-font-display, 'Big Shoulders Display', 'Arial Narrow', Impact, ui-sans-serif, sans-serif);
  --kn-sans: var(--cg-font-body, Manrope, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif);
  --kn-gutter: clamp(18px, 3.2cqi, 56px);
  --kn-pad: max(var(--kn-gutter), calc((100cqi - 1760px) / 2));
  --kn-space: clamp(96px, 10cqi, 176px);
  --kn-nav: 76px;
  --kn-ease: cubic-bezier(0.2, 0.7, 0.1, 1);
  --kn-snap: cubic-bezier(0.7, 0, 0.2, 1);
  container-type: inline-size;
  position: relative;
  overflow-x: clip;
  background: var(--kn-bg);
  color: var(--kn-fg);
  font-family: var(--kn-sans);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
.fitness-template[data-theme='light'] {
  --kn-bg: var(--cg-bg, #f1f0ea);
  --kn-panel: var(--cg-card, #e6e4dc);
  --kn-card: var(--cg-card, #fbfaf5);
  --kn-fg: var(--cg-fg, #0e0e10);
  --kn-warn: #a3360b;
  --kn-signal: color-mix(in srgb, var(--kn-accent) 28%, #0e0e10);
}
/* Colours worked out from the text colour. */
.fitness-template {
  --kn-muted: var(--cg-muted, color-mix(in srgb, var(--kn-fg) 66%, transparent));
  --kn-faint: color-mix(in srgb, var(--kn-fg) 66%, transparent);
  --kn-line: var(--cg-border, color-mix(in srgb, var(--kn-fg) 13%, transparent));
  --kn-line-strong: color-mix(in srgb, var(--kn-fg) 28%, transparent);
}
.fitness-template *,
.fitness-template *::before,
.fitness-template *::after {
  box-sizing: border-box;
}
:where(.fitness-template) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend, address) {
  margin: 0;
  padding: 0;
}
:where(.fitness-template) :where(ul, ol) {
  list-style: none;
}
:where(.fitness-template) :where(img, svg, video) {
  display: block;
  max-width: 100%;
}
:where(.fitness-template) :where(a) {
  color: inherit;
  text-decoration: none;
}
:where(.fitness-template) :where(button, input, select) {
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
}
:where(.fitness-template) :where(button) {
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
}
:where(.fitness-template) :where(fieldset) {
  border: 0;
  min-width: 0;
}
:where(.fitness-template) :where(address) {
  font-style: normal;
}
:where(.fitness-template) :where(h1, h2, h3) {
  font-weight: 400;
}
.fitness-template :focus-visible {
  outline: 2px solid var(--kn-signal);
  outline-offset: 3px;
}
.fitness-template ::selection {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
}
.fitness-template svg path {
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.fitness-template__sr,
.fitness-template__filters input,
.fitness-template__billing input,
.fitness-template__form fieldset input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

/* ── Shared pieces ───────────────────────────────────────── */
.fitness-template__mark {
  width: 28px;
  height: 28px;
  flex: none;
}
.fitness-template__mark path {
  fill: var(--kn-accent);
  stroke: none;
}
.fitness-template__brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: 30px;
  line-height: 1;
  letter-spacing: 0.01em;
  text-transform: uppercase;
}
.fitness-template__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--kn-signal);
}
.fitness-template__eyebrow::before {
  content: '';
  width: 28px;
  height: 3px;
  background: currentColor;
}
.fitness-template__eyebrow--on-dark {
  color: var(--kn-accent);
}
.fitness-template__eyebrow--on-accent {
  color: var(--kn-on-accent);
}
.fitness-template__title {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(54px, 8.4cqi, 156px);
  line-height: 0.86;
  letter-spacing: -0.005em;
  text-transform: uppercase;
  text-wrap: balance;
}
.fitness-template__title em,
.fitness-template__hero-title em {
  font-style: normal;
  color: var(--kn-signal);
}
.fitness-template[data-theme='light'] .fitness-template__title em {
  color: inherit;
  background: linear-gradient(transparent 58%, var(--kn-accent) 58%, var(--kn-accent) 92%, transparent 92%);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  padding: 0 0.04em;
}
.fitness-template__results .fitness-template__title em {
  color: var(--kn-accent);
  background: none;
}
.fitness-template__lead {
  max-width: 50ch;
  font-size: clamp(16px, 1.25cqi, 19px);
  color: var(--kn-muted);
  text-wrap: pretty;
}
.fitness-template__section {
  padding: var(--kn-space) var(--kn-pad);
}
.fitness-template__head {
  display: grid;
  gap: 22px;
  margin-bottom: clamp(40px, 5cqi, 80px);
}
.fitness-template__head--row {
  grid-template-columns: 1fr auto;
  align-items: end;
  column-gap: 48px;
}
.fitness-template__head--row .fitness-template__head > div,
.fitness-template__head--row > div {
  display: grid;
  gap: 22px;
}
.fitness-template__head--row .fitness-template__lead {
  max-width: 40ch;
}
.fitness-template__head--center {
  justify-items: center;
  text-align: center;
}
.fitness-template__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 54px;
  padding: 0 28px;
  border-radius: 999px;
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    transform 0.35s var(--kn-ease),
    box-shadow 0.35s var(--kn-ease),
    background 0.3s;
}
.fitness-template__button:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 34px -14px color-mix(in srgb, var(--kn-accent) 80%, transparent);
}
.fitness-template__button:active {
  transform: translateY(0) scale(0.98);
}
.fitness-template__button--ghost {
  background: transparent;
  color: var(--kn-fg);
  box-shadow: inset 0 0 0 1.5px var(--kn-line-strong);
}
.fitness-template__button--ghost:hover {
  box-shadow: inset 0 0 0 1.5px var(--kn-fg);
}
.fitness-template__text-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
  text-decoration-color: var(--kn-signal);
}
.fitness-template__text-link svg {
  width: 18px;
  height: 18px;
  transition: transform 0.35s var(--kn-ease);
}
.fitness-template__text-link:hover svg {
  transform: translateX(4px);
}
.fitness-template__inline-link {
  font-weight: 700;
  color: var(--kn-fg);
  text-decoration: underline;
  text-decoration-color: var(--kn-signal);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}
.fitness-template__meter {
  display: inline-flex;
  align-items: flex-end;
  gap: 3px;
  height: 22px;
}
.fitness-template__meter i {
  width: 6px;
  height: calc(6px + var(--kn-i) * 3.2px);
  background: var(--kn-line-strong);
  transform-origin: bottom;
}
.fitness-template__meter i[data-on] {
  background: var(--kn-signal);
}
.fitness-template__meter b {
  margin-left: 8px;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
}
[data-shown] .fitness-template__meter i[data-on] {
  animation: kn-meter 0.6s var(--kn-ease) both;
  animation-delay: calc(var(--kn-i) * 80ms + 200ms);
}
@keyframes kn-meter {
  from {
    transform: scaleY(0.15);
  }
}

/* Reveal on scroll. */
.fitness-template [data-reveal] {
  opacity: 0;
  transform: translateY(32px);
  transition:
    opacity 0.8s var(--kn-ease),
    transform 0.9s var(--kn-ease);
  transition-delay: calc(var(--kn-i, 0) * 90ms);
}
.fitness-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}

/* ── Navbar ──────────────────────────────────────────────── */
.fitness-template__nav {
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: clamp(14px, 2cqi, 32px);
  height: var(--kn-nav);
  padding: 0 var(--kn-pad);
  color: var(--kn-stage-fg);
  transition:
    background 0.4s,
    color 0.4s,
    box-shadow 0.4s;
}
.fitness-template__nav[data-scrolled],
.fitness-template__nav[data-open] {
  background: color-mix(in srgb, var(--kn-bg) 86%, transparent);
  color: var(--kn-fg);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  backdrop-filter: blur(16px) saturate(1.4);
  box-shadow: 0 1px 0 var(--kn-line);
}
.fitness-template__nav-links {
  display: flex;
  gap: clamp(16px, 2cqi, 34px);
  margin-left: auto;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.fitness-template__nav-links a {
  position: relative;
  padding: 6px 0;
}
.fitness-template__nav-links a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--kn-accent);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s var(--kn-ease);
}
.fitness-template__nav-links a:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
.fitness-template__live {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 8px 14px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 26%, transparent);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}
.fitness-template__live i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: color-mix(in srgb, currentColor 50%, transparent);
}
.fitness-template__live[data-on] i {
  background: var(--kn-accent);
  box-shadow: 0 0 0 0 var(--kn-accent);
  animation: kn-ping 1.8s infinite;
}
@keyframes kn-ping {
  70% {
    box-shadow: 0 0 0 8px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}
.fitness-template__nav-cta {
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  font-weight: 800;
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transition: transform 0.3s var(--kn-ease);
}
.fitness-template__nav-cta:hover {
  transform: translateY(-1px);
}
.fitness-template__burger {
  display: none;
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 26%, transparent);
}
.fitness-template__burger i {
  position: absolute;
  left: 13px;
  right: 13px;
  height: 2px;
  background: currentColor;
  transition: transform 0.4s var(--kn-ease);
}
.fitness-template__burger i:first-child {
  top: 18px;
}
.fitness-template__burger i:last-child {
  top: 24px;
}
.fitness-template__burger[aria-expanded='true'] i:first-child {
  transform: translateY(3px) rotate(45deg);
}
.fitness-template__burger[aria-expanded='true'] i:last-child {
  transform: translateY(-3px) rotate(-45deg);
}
.fitness-template__sheet {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: grid;
  gap: 28px;
  padding: 24px var(--kn-pad) 32px;
  background: var(--kn-bg);
  color: var(--kn-fg);
  box-shadow: 0 1px 0 var(--kn-line), 0 30px 40px -20px rgb(0 0 0 / 0.5);
}
.fitness-template__sheet[hidden] {
  display: none;
}
.fitness-template__sheet ul {
  display: grid;
}
.fitness-template__sheet li {
  border-bottom: 1px solid var(--kn-line);
  animation: kn-rise 0.5s var(--kn-ease) both;
  animation-delay: calc(var(--kn-i) * 50ms);
}
.fitness-template__sheet a {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 12px 0;
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: 40px;
  line-height: 1;
  text-transform: uppercase;
}
.fitness-template__sheet a span {
  font-family: var(--kn-sans);
  font-size: 12px;
  font-weight: 700;
  color: var(--kn-signal);
}
@keyframes kn-rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}

/* ── Hero ────────────────────────────────────────────────── */
.fitness-template__hero {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: max(680px, 100svh);
  margin-top: calc(var(--kn-nav) * -1);
  padding: calc(var(--kn-nav) + 18px) var(--kn-pad) 0;
  background: var(--kn-stage);
  color: var(--kn-stage-fg);
  overflow: hidden;
  isolation: isolate;
}
.fitness-template__hero-media {
  position: absolute;
  inset: -6% 0 0;
  z-index: -2;
  transform: translateY(calc(var(--kn-p, 0) * 10%));
}
.fitness-template__hero-media img,
.fitness-template__hero-media video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.35) contrast(1.08);
}
.fitness-template__hero-media img {
  opacity: 0;
  animation:
    kn-reel 24s linear infinite,
    kn-drift 24s linear infinite;
  animation-delay: calc(var(--kn-i) * 6s);
}
.fitness-template__hero-media img:first-child {
  opacity: 1;
}
@keyframes kn-reel {
  0% {
    opacity: 0;
  }
  4% {
    opacity: 1;
  }
  25% {
    opacity: 1;
  }
  29% {
    opacity: 0;
  }
  100% {
    opacity: 0;
  }
}
@keyframes kn-drift {
  0% {
    transform: scale(1.04);
  }
  29% {
    transform: scale(1.16) translateX(-1.5%);
  }
  100% {
    transform: scale(1.16) translateX(-1.5%);
  }
}
.fitness-template__hero::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgb(8 8 10 / 0.72) 0%, rgb(8 8 10 / 0.1) 30%, rgb(8 8 10 / 0.35) 58%, rgb(8 8 10 / 0.94) 100%),
    linear-gradient(90deg, rgb(8 8 10 / 0.62) 0%, transparent 70%);
}
.fitness-template__hero-grain {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.5;
  background:
    var(--cg-decoration, repeating-linear-gradient(0deg, rgb(255 255 255 / 0.035) 0 1px, transparent 1px 3px)),
    var(--cg-decoration, radial-gradient(60% 50% at 85% 85%, color-mix(in srgb, var(--kn-accent) 22%, transparent), transparent 70%));
}
.fitness-template__hero-top {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-bottom: 18px;
  border-bottom: 1px solid rgb(243 242 236 / 0.18);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgb(243 242 236 / 0.72);
}
.fitness-template__timecode {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-variant-numeric: tabular-nums;
}
.fitness-template__timecode i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #ff3b30;
  animation: kn-blink 1.2s steps(2, jump-none) infinite;
}
@keyframes kn-blink {
  50% {
    opacity: 0.2;
  }
}
.fitness-template__hero-body {
  align-self: end;
  display: grid;
  gap: clamp(20px, 2.4cqi, 36px);
  padding: clamp(48px, 6cqi, 96px) 0 clamp(36px, 4cqi, 64px);
}
.fitness-template__hero-title {
  display: grid;
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(92px, 19cqi, 340px);
  line-height: 0.8;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  transform: translateY(calc(var(--kn-p, 0) * -14%));
}
.fitness-template__hero-title span {
  display: block;
  animation: kn-title 1.1s var(--kn-ease) both;
  animation-delay: calc(0.15s + var(--kn-i) * 0.12s);
}
.fitness-template__hero-title em {
  color: var(--kn-accent);
}
@keyframes kn-title {
  from {
    opacity: 0;
    transform: translateY(40%) skewY(4deg);
  }
}
.fitness-template__hero-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 48px;
}
.fitness-template__hero-row > p {
  max-width: 46ch;
  font-size: clamp(16px, 1.3cqi, 20px);
  color: rgb(243 242 236 / 0.82);
}
.fitness-template__hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 26px;
}
.fitness-template__play {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.fitness-template__play > span {
  position: relative;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1.5px rgb(243 242 236 / 0.5);
  transition:
    background 0.3s,
    color 0.3s;
}
.fitness-template__play > span::after {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 50%;
  border: 1.5px solid var(--kn-accent);
  animation: kn-ring 2.4s var(--kn-ease) infinite;
}
@keyframes kn-ring {
  from {
    transform: scale(1);
    opacity: 0.9;
  }
  to {
    transform: scale(1.6);
    opacity: 0;
  }
}
.fitness-template__play svg {
  width: 18px;
  height: 18px;
  margin-left: 3px;
}
.fitness-template__play svg path,
.fitness-template__film svg rect,
.fitness-template__film-bar > button svg path {
  fill: currentColor;
  stroke: none;
}
.fitness-template__play:hover > span {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
}
.fitness-template__hero-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 0 calc(var(--kn-pad) * -1);
  padding: 0 var(--kn-pad);
  border-top: 1px solid rgb(243 242 236 / 0.18);
  background: rgb(8 8 10 / 0.4);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}
.fitness-template__hero-stats > div {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 4px;
  padding: 22px 20px calc(26px + 1.4cqi);
  border-left: 1px solid rgb(243 242 236 / 0.18);
}
.fitness-template__hero-stats > div:first-child {
  border-left: 0;
  padding-left: 0;
}
.fitness-template__hero-stats dt {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgb(243 242 236 / 0.66);
}
.fitness-template__hero-stats dd {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(38px, 4cqi, 64px);
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.fitness-template__hero-today {
  color: var(--kn-accent);
}

/* ── Film ────────────────────────────────────────────────── */
.fitness-template__film {
  margin: auto;
  width: min(1180px, 94vw);
  max-width: none;
  max-height: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: #f3f2ec;
  overflow: visible;
}
.fitness-template__film::backdrop {
  background: rgb(5 5 6 / 0.86);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
}
.fitness-template__film[open] {
  animation: kn-pop 0.45s var(--kn-ease);
}
@keyframes kn-pop {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
}
.fitness-template__film-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  max-height: 86vh;
  overflow: hidden;
  border-radius: 6px;
  background: #050506;
}
.fitness-template__film-frame img,
.fitness-template__film-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.fitness-template__film-frame img {
  opacity: 0;
  transition: opacity 0.9s;
}
.fitness-template__film-frame img[data-on] {
  opacity: 1;
}
.fitness-template__film-frame img[data-on][data-playing] {
  animation: kn-zoom 4.2s linear both;
}
@keyframes kn-zoom {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.1);
  }
}
.fitness-template__film-frame::after {
  content: '';
  position: absolute;
  inset: 40% 0 0;
  background: linear-gradient(transparent, rgb(5 5 6 / 0.85));
  pointer-events: none;
}
.fitness-template__film-caption {
  position: absolute;
  z-index: 2;
  left: 28px;
  bottom: 64px;
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(26px, 3.4vw, 48px);
  line-height: 1;
  text-transform: uppercase;
}
.fitness-template__film-caption span {
  color: var(--kn-accent);
}
.fitness-template__film-bar {
  position: absolute;
  z-index: 2;
  left: 20px;
  right: 20px;
  bottom: 18px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.fitness-template__film-bar > button {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  flex: none;
}
.fitness-template__film-bar > button svg {
  width: 14px;
  height: 14px;
}
.fitness-template__film-bar ol {
  display: flex;
  flex: 1;
  gap: 6px;
}
.fitness-template__film-bar li {
  flex: 1;
}
.fitness-template__film-bar li button {
  display: block;
  width: 100%;
  padding: 10px 0;
}
.fitness-template__film-bar li i {
  display: block;
  height: 4px;
  background: var(--kn-accent);
  transform-origin: left;
  box-shadow: 0 0 0 0 transparent;
  border-radius: 2px;
}
.fitness-template__film-bar li button {
  background: linear-gradient(rgb(243 242 236 / 0.28), rgb(243 242 236 / 0.28)) center / 100% 4px no-repeat;
}
.fitness-template__film-close {
  position: absolute;
  z-index: 3;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgb(5 5 6 / 0.6);
  color: #f3f2ec;
}
.fitness-template__film-close svg {
  width: 18px;
  height: 18px;
}

/* ── Disciplines band ────────────────────────────────────── */
.fitness-template__band {
  position: relative;
  z-index: 2;
  display: grid;
  margin: 0 -2%;
  transform: rotate(-1.6deg);
}
.fitness-template__band-row {
  display: flex;
  overflow: hidden;
  padding: clamp(10px, 1.2cqi, 18px) 0;
}
.fitness-template__band-row[data-row='0'] {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
}
.fitness-template__band-row[data-row='1'] {
  background: var(--kn-stage);
  color: var(--kn-stage-fg);
}
.fitness-template__band-row ul {
  display: flex;
  flex: none;
  animation: kn-marquee 32s linear infinite;
}
.fitness-template__band-row[data-row='1'] ul {
  animation-direction: reverse;
  animation-duration: 40s;
}
.fitness-template__band-row li {
  display: flex;
  align-items: center;
  gap: clamp(18px, 2cqi, 34px);
  padding-right: clamp(18px, 2cqi, 34px);
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(34px, 4.4cqi, 76px);
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
}
.fitness-template__band-row[data-row='1'] li {
  color: transparent;
  -webkit-text-stroke: 1.5px var(--kn-stage-fg);
}
.fitness-template__band-row svg {
  width: clamp(18px, 2cqi, 30px);
  height: clamp(18px, 2cqi, 30px);
}
.fitness-template__band-row svg path {
  fill: currentColor;
  stroke: none;
}
.fitness-template__band-row[data-row='1'] svg {
  color: var(--kn-accent);
}
@keyframes kn-marquee {
  to {
    transform: translateX(-100%);
  }
}

/* ── Programs ────────────────────────────────────────────── */
.fitness-template__programs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(14px, 1.6cqi, 24px);
}
.fitness-template__program {
  display: flex;
  flex-direction: column;
  background: var(--kn-panel);
  border-radius: 4px;
  overflow: hidden;
}
.fitness-template__program figure {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--kn-stage);
}
.fitness-template__program img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.85) contrast(1.05);
  transition:
    transform 1s var(--kn-ease),
    filter 0.6s;
}
.fitness-template__program:hover img {
  transform: scale(1.06);
  filter: none;
}
.fitness-template__program-num {
  position: absolute;
  top: 14px;
  left: 16px;
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: 56px;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1.5px #f3f2ec;
}
.fitness-template__program-body {
  display: grid;
  gap: 14px;
  flex: 1;
  align-content: start;
  padding: clamp(22px, 2.2cqi, 32px);
}
.fitness-template__program-line {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--kn-signal);
}
.fitness-template__program h3 {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(42px, 3.8cqi, 60px);
  line-height: 0.9;
  text-transform: uppercase;
}
.fitness-template__program-body > p:not(.fitness-template__program-line) {
  color: var(--kn-muted);
  text-wrap: pretty;
}
.fitness-template__program dl {
  display: grid;
  grid-template-columns: auto 1fr 1fr;
  gap: 14px;
  margin-top: 6px;
  padding: 16px 0;
  border-block: 1px solid var(--kn-line);
}
.fitness-template__program dt {
  margin-bottom: 6px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--kn-faint);
}
.fitness-template__program dd {
  font-weight: 700;
}
.fitness-template__program .fitness-template__text-link {
  justify-self: start;
  margin-top: 4px;
}

/* ── Schedule ────────────────────────────────────────────── */
.fitness-template__schedule {
  background: var(--kn-panel);
}
.fitness-template__days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  border-bottom: 1px solid var(--kn-line-strong);
}
.fitness-template__days button {
  display: grid;
  gap: 2px;
  padding: 14px 8px 12px;
  text-align: left;
  border-radius: 4px 4px 0 0;
  transition:
    background 0.3s,
    color 0.3s;
}
.fitness-template__days button span {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(28px, 3cqi, 46px);
  line-height: 1;
  text-transform: uppercase;
}
.fitness-template__days button small {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--kn-signal);
}
.fitness-template__days button:hover {
  background: var(--kn-line);
}
.fitness-template__days button[aria-selected='true'] {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
}
.fitness-template__days button[aria-selected='true'] small {
  color: inherit;
}
.fitness-template__filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 22px 0 10px;
}
.fitness-template__filters legend {
  float: left;
  margin-right: 8px;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--kn-faint);
}
.fitness-template__filters label {
  position: relative;
  padding: 8px 16px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--kn-line-strong);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 0.3s,
    color 0.3s,
    box-shadow 0.3s;
}
.fitness-template__filters label:hover {
  box-shadow: inset 0 0 0 1px var(--kn-fg);
}
.fitness-template__filters label[data-on] {
  background: var(--kn-fg);
  color: var(--kn-bg);
  box-shadow: none;
}
.fitness-template__filters label:has(:focus-visible),
.fitness-template__billing label:has(:focus-visible),
.fitness-template__form fieldset label:has(:focus-visible) {
  outline: 2px solid var(--kn-signal);
  outline-offset: 3px;
}
.fitness-template__rows ul {
  display: grid;
}
.fitness-template__row {
  display: grid;
  grid-template-columns: 120px minmax(150px, 1.1fr) minmax(170px, 1.2fr) 64px minmax(150px, 1fr) 132px;
  align-items: center;
  gap: 20px;
  padding: 18px 12px;
  border-bottom: 1px solid var(--kn-line);
  animation: kn-rise 0.5s var(--kn-ease) both;
  transition: background 0.3s;
}
.fitness-template__row:hover {
  background: var(--kn-line);
}
.fitness-template__row[data-done] {
  opacity: 0.45;
}
.fitness-template__row-time {
  display: grid;
}
.fitness-template__row-time b {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: 30px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.fitness-template__row-time span,
.fitness-template__row-class p {
  font-size: 13px;
  color: var(--kn-muted);
}
.fitness-template__row-class h3 {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: 30px;
  line-height: 1;
  text-transform: uppercase;
}
.fitness-template__row-coach {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
}
.fitness-template__row-coach img {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
  background: var(--kn-line);
}
.fitness-template__row-spots {
  display: grid;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
}
.fitness-template__row-spots[data-low] {
  color: var(--kn-warn);
}
.fitness-template__row-bar {
  display: block;
  height: 4px;
  background: var(--kn-line);
  overflow: hidden;
}
.fitness-template__row-bar i {
  display: block;
  height: 100%;
  background: var(--kn-signal);
  transform-origin: left;
  transition: transform 0.6s var(--kn-ease);
}
.fitness-template__row-spots[data-low] .fitness-template__row-bar i {
  background: var(--kn-warn);
}
.fitness-template__book {
  min-height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1.5px var(--kn-line-strong);
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition:
    background 0.3s,
    color 0.3s,
    box-shadow 0.3s;
}
.fitness-template__book:hover:not(:disabled) {
  box-shadow: inset 0 0 0 1.5px var(--kn-fg);
}
.fitness-template__book[aria-pressed='true'] {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  box-shadow: none;
}
.fitness-template__book:disabled {
  cursor: default;
  color: var(--kn-faint);
  box-shadow: none;
}
.fitness-template__empty {
  padding: 40px 12px;
  color: var(--kn-muted);
}

/* ── Coaches ─────────────────────────────────────────────── */
.fitness-template__coaches {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(14px, 1.6cqi, 24px);
}
.fitness-template__coach {
  display: grid;
  gap: 12px;
  perspective: 1400px;
}
.fitness-template__coach-card {
  position: relative;
  aspect-ratio: 3 / 4;
  transform-style: preserve-3d;
  transition: transform 0.8s var(--kn-snap);
}
.fitness-template__coach[data-flipped] .fitness-template__coach-card {
  transform: rotateY(180deg);
}
@media (hover: hover) and (pointer: fine) {
  .fitness-template__coach-card:hover {
    transform: rotateY(180deg);
  }
}
.fitness-template__coach-front,
.fitness-template__coach-back {
  position: absolute;
  inset: 0;
  border-radius: 4px;
  overflow: hidden;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}
.fitness-template__coach-front {
  background: var(--kn-stage);
  color: var(--kn-stage-fg);
}
.fitness-template__coach-front img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(0.4);
}
.fitness-template__coach-front > div {
  position: absolute;
  inset: auto 0 0;
  padding: 60px 20px 20px;
  background: linear-gradient(transparent, rgb(8 8 10 / 0.9));
}
.fitness-template__coach-front h3,
.fitness-template__coach-back blockquote {
  font-family: var(--kn-display);
  font-weight: 900;
  line-height: 0.92;
  text-transform: uppercase;
}
.fitness-template__coach-front h3 {
  font-size: clamp(30px, 2.6cqi, 42px);
}
.fitness-template__coach-front p {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--kn-accent);
}
.fitness-template__coach-back {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: clamp(20px, 2cqi, 30px);
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  transform: rotateY(180deg);
}
.fitness-template__coach-since {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.fitness-template__coach-back blockquote {
  font-size: clamp(30px, 2.6cqi, 44px);
}
.fitness-template__coach-back ul {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: auto;
}
.fitness-template__coach-back li {
  padding: 5px 11px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1.5px currentColor;
  font-size: 12px;
  font-weight: 700;
}
.fitness-template__coach-back .fitness-template__text-link {
  text-decoration-color: currentColor;
  align-self: flex-start;
}
.fitness-template__coach-turn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  min-height: 36px;
  font-size: 13px;
  font-weight: 700;
  color: var(--kn-muted);
}
.fitness-template__coach-turn:hover {
  color: var(--kn-fg);
}
.fitness-template__coach-turn svg {
  width: 18px;
  height: 18px;
}

/* ── Results ─────────────────────────────────────────────── */
.fitness-template__results {
  position: relative;
  padding: var(--kn-space) var(--kn-pad);
  background: var(--kn-stage);
  color: var(--kn-stage-fg);
  isolation: isolate;
  overflow: hidden;
}
.fitness-template__results::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    var(--cg-decoration, radial-gradient(50% 60% at 10% 0%, color-mix(in srgb, var(--kn-accent) 16%, transparent), transparent 70%)),
    var(--cg-decoration, linear-gradient(rgb(243 242 236 / 0.05) 1px, transparent 1px) 0 0 / 100% 64px);
}
.fitness-template__results-inner {
  display: grid;
  gap: clamp(40px, 5cqi, 80px);
}
.fitness-template__results .fitness-template__head {
  margin-bottom: 0;
}
.fitness-template__numbers {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid rgb(243 242 236 / 0.18);
}
.fitness-template__numbers > div {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 28px 24px 0 0;
}
.fitness-template__numbers dd {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(68px, 8cqi, 150px);
  line-height: 0.85;
  color: var(--kn-accent);
  font-variant-numeric: tabular-nums;
}
.fitness-template__numbers dt {
  max-width: 18ch;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgb(243 242 236 / 0.7);
}
.fitness-template__stories {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(14px, 1.6cqi, 24px);
}
.fitness-template__stories > li {
  display: grid;
  grid-template-rows: auto 1fr;
  background: rgb(243 242 236 / 0.05);
  border: 1px solid rgb(243 242 236 / 0.12);
  border-radius: 4px;
  overflow: hidden;
}
.fitness-template__stories img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  filter: grayscale(0.6);
}
.fitness-template__stories li > div {
  display: grid;
  gap: 10px;
  padding: 24px;
}
.fitness-template__story-who {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgb(243 242 236 / 0.66);
}
.fitness-template__stories h3 {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: 34px;
  line-height: 1;
  text-transform: uppercase;
}
.fitness-template__story-numbers {
  display: flex;
  align-items: center;
  gap: 14px;
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(44px, 4cqi, 64px);
  line-height: 1;
}
.fitness-template__story-numbers span {
  color: rgb(243 242 236 / 0.5);
}
.fitness-template__story-numbers b {
  font-weight: inherit;
  color: var(--kn-accent);
}
.fitness-template__story-numbers small {
  margin-left: 4px;
  font-size: 0.42em;
}
.fitness-template__story-numbers svg {
  width: 40px;
  height: 20px;
  color: rgb(243 242 236 / 0.5);
}
.fitness-template__story-bar {
  display: block;
  height: 6px;
  margin-top: 4px;
  background: rgb(243 242 236 / 0.12);
}
.fitness-template__story-bar i {
  display: block;
  height: 100%;
  background: var(--kn-accent);
  transform-origin: left;
  transform: scaleX(var(--kn-from));
  transition: transform 1.6s var(--kn-ease) 0.4s;
}
[data-shown] > div > .fitness-template__story-bar i {
  transform: scaleX(1);
}

/* ── Membership ──────────────────────────────────────────── */
.fitness-template__billing {
  position: relative;
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 10px;
  padding: 5px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px var(--kn-line-strong);
}
.fitness-template__billing label {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.35s;
}
.fitness-template__billing label[data-on] {
  color: var(--kn-on-accent);
}
.fitness-template__billing small {
  font-size: 11px;
  letter-spacing: 0.04em;
  text-transform: none;
  opacity: 0.75;
}
.fitness-template__billing > i {
  position: absolute;
  top: 5px;
  bottom: 5px;
  left: 5px;
  width: calc(50% - 5px);
  border-radius: 999px;
  background: var(--kn-accent);
  transition: transform 0.5s var(--kn-snap);
}
.fitness-template__billing > i[data-yearly] {
  transform: translateX(100%);
}
.fitness-template__plans {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: stretch;
  gap: clamp(14px, 1.6cqi, 24px);
  max-width: 1440px;
  margin: 0 auto;
}
.fitness-template__plan {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: clamp(26px, 2.6cqi, 40px);
  border-radius: 4px;
  background: var(--kn-panel);
  box-shadow: inset 0 0 0 1px var(--kn-line);
}
.fitness-template__plan[data-featured] {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  box-shadow: none;
}
@container (min-width: 900px) {
  .fitness-template__plan[data-featured] {
    margin-block: -18px;
    padding-block: calc(clamp(26px, 2.6cqi, 40px) + 18px);
  }
}
.fitness-template__plan-note {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--kn-signal);
}
.fitness-template__plan[data-featured] .fitness-template__plan-note {
  color: inherit;
}
.fitness-template__plan h3 {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(38px, 3.2cqi, 52px);
  line-height: 0.95;
  text-transform: uppercase;
}
.fitness-template__plan-price {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  font-family: var(--kn-display);
  font-weight: 900;
  line-height: 0.85;
}
.fitness-template__plan-price span {
  font-size: 40px;
  margin-top: 6px;
}
.fitness-template__plan-price b {
  font-weight: inherit;
  font-size: clamp(88px, 8cqi, 132px);
  font-variant-numeric: tabular-nums;
  animation: kn-price 0.5s var(--kn-ease);
}
@keyframes kn-price {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}
.fitness-template__plan-price small {
  align-self: flex-end;
  margin: 0 0 10px 6px;
  font-family: var(--kn-sans);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  opacity: 0.8;
}
.fitness-template__plan[data-featured] .fitness-template__plan-price small,
.fitness-template__plan[data-featured] .fitness-template__plan-bill {
  opacity: 1;
}
.fitness-template__plan-bill {
  font-size: 14px;
  opacity: 0.75;
}
.fitness-template__plan > ul {
  display: grid;
  gap: 10px;
  padding: 20px 0;
  margin-bottom: auto;
  border-top: 1px solid var(--kn-line);
}
.fitness-template__plan[data-featured] > ul {
  border-color: color-mix(in srgb, currentColor 22%, transparent);
}
.fitness-template__plan > ul li {
  display: flex;
  gap: 10px;
  font-weight: 600;
}
.fitness-template__plan > ul svg {
  width: 20px;
  height: 20px;
  flex: none;
  margin-top: 2px;
  color: var(--kn-signal);
}
.fitness-template__plan[data-featured] > ul svg {
  color: inherit;
}
.fitness-template__plan .fitness-template__button {
  width: 100%;
}
.fitness-template__plan[data-featured] .fitness-template__button {
  background: var(--kn-on-accent);
  color: var(--kn-accent);
}

/* ── Gallery ─────────────────────────────────────────────── */
.fitness-template__gallery-wrap {
  padding-top: 0;
}
.fitness-template__gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: clamp(200px, 20cqi, 340px);
  gap: clamp(10px, 1.2cqi, 18px);
}
.fitness-template__gallery li[data-size='wide'] {
  grid-column: span 2;
}
.fitness-template__gallery li[data-size='tall'] {
  grid-row: span 2;
}
.fitness-template__gallery figure {
  position: relative;
  height: 100%;
  border-radius: 4px;
  overflow: hidden;
  background: var(--kn-stage);
}
.fitness-template__gallery img {
  width: 100%;
  height: 120%;
  object-fit: cover;
  transform: translateY(calc(var(--kn-p, 0.5) * -16%));
  filter: grayscale(0.5);
  transition: filter 0.6s;
}
.fitness-template__gallery figure:hover img {
  filter: none;
}
.fitness-template__gallery figcaption {
  position: absolute;
  left: 14px;
  bottom: 14px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* ── Member quotes ───────────────────────────────────────── */
.fitness-template__quotes {
  display: grid;
  justify-items: center;
  gap: 36px;
  text-align: center;
  border-top: 1px solid var(--kn-line);
}
.fitness-template__quote {
  position: relative;
  display: grid;
  gap: 28px;
  max-width: 1100px;
}
.fitness-template__quote::before {
  content: '“';
  justify-self: center;
  height: 0.5em;
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(120px, 12cqi, 200px);
  line-height: 0.8;
  color: var(--kn-signal);
}
.fitness-template__quote blockquote {
  font-size: clamp(24px, 3cqi, 46px);
  font-weight: 700;
  line-height: 1.22;
  letter-spacing: -0.02em;
  text-wrap: balance;
  animation: kn-rise 0.6s var(--kn-ease);
}
.fitness-template__quote figcaption {
  display: grid;
  gap: 2px;
}
.fitness-template__quote figcaption b {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: 26px;
  text-transform: uppercase;
}
.fitness-template__quote figcaption span {
  font-size: 14px;
  color: var(--kn-muted);
}
.fitness-template__quote-nav {
  display: flex;
  align-items: center;
  gap: 18px;
}
.fitness-template__quote-nav > button {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1.5px var(--kn-line-strong);
  transition:
    background 0.3s,
    color 0.3s,
    box-shadow 0.3s;
}
.fitness-template__quote-nav > button:hover {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  box-shadow: none;
}
.fitness-template__quote-nav svg {
  width: 20px;
  height: 20px;
}
.fitness-template__quote-nav ol {
  display: flex;
  gap: 4px;
}
.fitness-template__quote-nav ol button {
  display: block;
  width: 32px;
  height: 24px;
  background: linear-gradient(var(--kn-line-strong), var(--kn-line-strong)) center / 100% 4px no-repeat;
  transition: background-color 0.3s;
}
.fitness-template__quote-nav ol button[aria-current] {
  background-image: linear-gradient(var(--kn-signal), var(--kn-signal));
}

/* ── FAQ ─────────────────────────────────────────────────── */
.fitness-template__faq {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(32px, 6cqi, 120px);
  align-items: start;
  border-top: 1px solid var(--kn-line);
}
.fitness-template__faq .fitness-template__head {
  position: sticky;
  top: calc(var(--kn-nav) + 24px);
  margin-bottom: 0;
}
.fitness-template__faq-list {
  border-top: 1px solid var(--kn-line-strong);
}
.fitness-template__faq-list details {
  border-bottom: 1px solid var(--kn-line-strong);
}
.fitness-template__faq-list summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 24px 0;
  font-size: clamp(18px, 1.6cqi, 24px);
  font-weight: 700;
  letter-spacing: -0.01em;
  cursor: pointer;
  list-style: none;
}
.fitness-template__faq-list summary::-webkit-details-marker {
  display: none;
}
.fitness-template__faq-list summary i {
  position: relative;
  width: 36px;
  height: 36px;
  flex: none;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1.5px var(--kn-line-strong);
  transition:
    background 0.3s,
    transform 0.4s var(--kn-ease);
}
.fitness-template__faq-list summary i::before,
.fitness-template__faq-list summary i::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 14px;
  height: 2px;
  margin: -1px 0 0 -7px;
  background: currentColor;
  transition: transform 0.4s var(--kn-ease);
}
.fitness-template__faq-list summary i::after {
  transform: rotate(90deg);
}
.fitness-template__faq-list details[open] summary i {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  box-shadow: none;
}
.fitness-template__faq-list details[open] summary i::after {
  transform: rotate(0deg);
}
.fitness-template__faq-list details p {
  max-width: 60ch;
  padding: 0 56px 26px 0;
  color: var(--kn-muted);
  animation: kn-rise 0.4s var(--kn-ease);
}

/* ── Free week ───────────────────────────────────────────── */
.fitness-template__trial {
  position: relative;
  padding: var(--kn-space) var(--kn-pad);
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  isolation: isolate;
  overflow: hidden;
  scroll-margin-top: var(--kn-nav);
}
.fitness-template__trial::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: 0.12;
  background: var(--cg-decoration, repeating-linear-gradient(-55deg, currentColor 0 2px, transparent 2px 22px));
}
.fitness-template__trial-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  align-items: center;
  gap: clamp(32px, 5cqi, 96px);
}
.fitness-template__trial-inner > div:first-child {
  display: grid;
  gap: 24px;
}
.fitness-template__trial-title {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: clamp(64px, 10cqi, 190px);
  line-height: 0.82;
  text-transform: uppercase;
}
.fitness-template__trial-title span {
  display: block;
  color: transparent;
  -webkit-text-stroke: 2px currentColor;
  -webkit-text-stroke-color: var(--kn-on-accent);
}
.fitness-template__trial-text {
  max-width: 40ch;
  font-size: clamp(16px, 1.3cqi, 20px);
  font-weight: 600;
}
.fitness-template__form,
.fitness-template__trial-done {
  display: grid;
  gap: 18px;
  padding: clamp(24px, 2.6cqi, 40px);
  border-radius: 6px;
  background: var(--kn-stage);
  color: var(--kn-stage-fg);
  box-shadow: 0 40px 80px -40px rgb(0 0 0 / 0.6);
}
.fitness-template__form > label {
  display: grid;
  gap: 8px;
}
.fitness-template__form > label span,
.fitness-template__form legend {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgb(243 242 236 / 0.7);
}
.fitness-template__form input:not([type='radio']) {
  width: 100%;
  min-height: 52px;
  padding: 0 16px;
  border: 0;
  border-radius: 4px;
  background: rgb(243 242 236 / 0.08);
  box-shadow: inset 0 0 0 1px rgb(243 242 236 / 0.16);
  font-size: 16px;
  transition: box-shadow 0.3s;
}
.fitness-template__form input::placeholder {
  color: rgb(243 242 236 / 0.42);
}
.fitness-template__form input:not([type='radio']):focus-visible {
  outline: 2px solid var(--kn-accent);
  outline-offset: 2px;
}
.fitness-template__form legend {
  margin-bottom: 10px;
}
.fitness-template__form fieldset > div {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.fitness-template__form fieldset label {
  position: relative;
  padding: 8px 14px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px rgb(243 242 236 / 0.24);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 0.3s,
    color 0.3s;
}
.fitness-template__form fieldset label[data-on] {
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  box-shadow: none;
}
.fitness-template__form .fitness-template__button {
  width: 100%;
  margin-top: 6px;
}
.fitness-template__form :focus-visible,
.fitness-template__trial-done :focus-visible {
  outline-color: var(--kn-accent);
}
.fitness-template__trial-done {
  justify-items: start;
  animation: kn-pop 0.45s var(--kn-ease);
}
.fitness-template__trial-done svg {
  width: 52px;
  height: 52px;
  padding: 12px;
  border-radius: 50%;
  background: var(--kn-accent);
  color: var(--kn-on-accent);
}
.fitness-template__trial-done p {
  font-size: 20px;
  font-weight: 700;
  line-height: 1.35;
}
.fitness-template__trial-done .fitness-template__text-link {
  text-decoration-color: var(--kn-accent);
}

/* ── Footer ──────────────────────────────────────────────── */
.fitness-template__footer {
  padding: clamp(64px, 7cqi, 120px) var(--kn-pad) 28px;
  scroll-margin-top: var(--kn-nav);
}
.fitness-template__footer-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr 1.1fr 1.2fr;
  gap: 40px;
  padding-bottom: clamp(48px, 5cqi, 80px);
  font-size: 15px;
}
.fitness-template__footer-grid > div {
  display: grid;
  gap: 14px;
  align-content: start;
}
.fitness-template__footer-grid p,
.fitness-template__footer-grid address {
  color: var(--kn-muted);
}
.fitness-template__footer-title {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--kn-faint);
}
.fitness-template__open {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
}
.fitness-template__open i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--kn-faint);
}
.fitness-template__open[data-open] {
  color: var(--kn-fg);
}
.fitness-template__open[data-open] i {
  background: var(--kn-signal);
  animation: kn-ping 1.8s infinite;
}
.fitness-template__hours {
  display: grid;
  gap: 4px;
}
.fitness-template__hours > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 3px 0;
  color: var(--kn-muted);
  font-variant-numeric: tabular-nums;
}
.fitness-template__hours > div[data-today] {
  color: var(--kn-fg);
  font-weight: 700;
  box-shadow: 0 2px 0 var(--kn-signal);
}
.fitness-template__hours dt {
  font-weight: 700;
}
.fitness-template__news {
  display: flex;
  gap: 8px;
}
.fitness-template__news label {
  flex: 1;
}
.fitness-template__news input {
  width: 100%;
  min-height: 52px;
  padding: 0 18px;
  border: 0;
  border-radius: 999px;
  background: var(--kn-panel);
  box-shadow: inset 0 0 0 1px var(--kn-line);
  font-size: 15px;
}

.fitness-template__news button {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  flex: none;
  border-radius: 50%;
  background: var(--kn-accent);
  color: var(--kn-on-accent);
  transition: transform 0.3s var(--kn-ease);
}
.fitness-template__news button:hover {
  transform: rotate(-30deg);
}
.fitness-template__news svg {
  width: 20px;
  height: 20px;
}
.fitness-template__joined {
  color: var(--kn-fg) !important;
  font-weight: 700;
}
.fitness-template__wordmark {
  width: 100%;
  height: auto;
  overflow: visible;
}
.fitness-template__wordmark text {
  font-family: var(--kn-display);
  font-weight: 900;
  font-size: 100px;
  fill: var(--kn-fg);
}
.fitness-template__footer-base {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--kn-line);
  font-size: 13px;
  color: var(--kn-muted);
}
.fitness-template__footer-base ul {
  display: flex;
  gap: 22px;
}
.fitness-template__footer-base a:hover {
  color: var(--kn-fg);
}
.fitness-template__to-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
}
.fitness-template__to-top svg {
  width: 16px;
  height: 16px;
}

/* ── Smaller screens ─────────────────────────────────────── */
@container (max-width: 1240px) {
  .fitness-template__live {
    display: none;
  }
  .fitness-template__row {
    grid-template-columns: 100px minmax(130px, 1fr) minmax(150px, 1.1fr) 52px minmax(130px, 1fr) 124px;
    gap: 14px;
  }
  .fitness-template__coaches {
    grid-template-columns: repeat(2, 1fr);
  }
  .fitness-template__footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@container (max-width: 980px) {
  .fitness-template__nav-links,
  .fitness-template__nav-cta {
    display: none;
  }
  .fitness-template__brand {
    margin-right: auto;
  }
  .fitness-template__burger {
    display: block;
  }
  .fitness-template__programs {
    grid-template-columns: repeat(2, 1fr);
  }
  .fitness-template__row {
    grid-template-columns: 88px 1fr auto;
    grid-template-areas:
      'time class book'
      'time coach book'
      'time spots spots';
    row-gap: 10px;
  }
  .fitness-template__row-time {
    grid-area: time;
    align-self: start;
  }
  .fitness-template__row-class {
    grid-area: class;
  }
  .fitness-template__row-coach {
    grid-area: coach;
  }
  .fitness-template__row > .fitness-template__meter {
    display: none;
  }
  .fitness-template__row-spots {
    grid-area: spots;
  }
  .fitness-template__book {
    grid-area: book;
    align-self: start;
  }
  .fitness-template__numbers {
    grid-template-columns: repeat(2, 1fr);
  }
  .fitness-template__numbers > div {
    padding-bottom: 28px;
  }
  .fitness-template__stories,
  .fitness-template__plans {
    grid-template-columns: 1fr;
    max-width: 620px;
  }
  .fitness-template__stories {
    max-width: none;
  }
  .fitness-template__stories > li {
    grid-template-rows: none;
    grid-template-columns: 0.8fr 1fr;
  }
  .fitness-template__stories img {
    height: 100%;
    aspect-ratio: auto;
  }
  .fitness-template__faq,
  .fitness-template__trial-inner {
    grid-template-columns: 1fr;
  }
  .fitness-template__faq .fitness-template__head {
    position: static;
  }
  .fitness-template__head--row {
    grid-template-columns: 1fr;
  }
  .fitness-template__gallery {
    grid-template-columns: repeat(2, 1fr);
  }
}
@container (max-width: 640px) {
  .fitness-template {
    --kn-nav: 64px;
  }
  .fitness-template__brand {
    font-size: 26px;
  }
  .fitness-template__hero-top span:last-child {
    display: none;
  }
  .fitness-template__hero-actions,
  .fitness-template__hero-actions .fitness-template__button {
    width: 100%;
  }
  .fitness-template__hero-stats {
    grid-template-columns: 1fr 1fr;
  }
  .fitness-template__hero-stats > div {
    padding: 16px 14px 18px;
  }
  .fitness-template__hero-stats > div:nth-child(odd) {
    border-left: 0;
    padding-left: 0;
  }
  .fitness-template__hero-stats > div:nth-child(n + 3) {
    border-top: 1px solid rgb(243 242 236 / 0.18);
  }
  .fitness-template__programs,
  .fitness-template__coaches {
    grid-template-columns: 1fr;
  }
  .fitness-template__days {
    display: flex;
    overflow-x: auto;
    scrollbar-width: none;
    margin: 0 calc(var(--kn-pad) * -1);
    padding: 0 var(--kn-pad);
  }
  .fitness-template__days button {
    flex: 0 0 auto;
    min-width: 64px;
  }
  .fitness-template__row {
    grid-template-columns: 70px 1fr auto;
    padding: 16px 0;
    column-gap: 12px;
  }
  .fitness-template__row-time b,
  .fitness-template__row-class h3 {
    font-size: 24px;
  }
  .fitness-template__book {
    padding: 0 14px;
  }
  .fitness-template__stories > li {
    grid-template-columns: 1fr;
  }
  .fitness-template__stories img {
    aspect-ratio: 3 / 2;
  }
  .fitness-template__gallery {
    grid-auto-rows: 180px;
  }
  .fitness-template__gallery li[data-size='tall'] {
    grid-row: span 1;
  }
  .fitness-template__billing label {
    padding: 0 14px;
  }
  .fitness-template__billing small {
    display: none;
  }
  .fitness-template__footer-grid {
    grid-template-columns: 1fr;
  }
  .fitness-template__faq-list details p {
    padding-right: 0;
  }
}

/* ── Reduced motion ──────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  .fitness-template *,
  .fitness-template *::before,
  .fitness-template *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
  .fitness-template [data-reveal] {
    opacity: 1;
    transform: none;
  }
  .fitness-template__hero-media,
  .fitness-template__hero-title,
  .fitness-template__gallery img {
    transform: none;
  }
  .fitness-template__hero-media img:not(:first-child) {
    display: none;
  }
  .fitness-template__coach-card,
  .fitness-template__coach[data-flipped] .fitness-template__coach-card,
  .fitness-template__coach-card:hover {
    transform: none;
  }
  .fitness-template__coach-back {
    transform: none;
    opacity: 0;
    visibility: hidden;
  }
  .fitness-template__coach[data-flipped] .fitness-template__coach-back {
    opacity: 1;
    visibility: visible;
  }
  .fitness-template__story-bar i {
    transform: scaleX(1);
  }
}
@media (forced-colors: active) {
  .fitness-template__meter i[data-on],
  .fitness-template__row-bar i,
  .fitness-template__story-bar i,
  .fitness-template__billing > i {
    background: CanvasText;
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