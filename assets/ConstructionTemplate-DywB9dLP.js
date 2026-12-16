var e=`.build-template {
  --bt-bg: var(--cg-bg, #121212);
  --bt-band: #1a1a19;
  --bt-fg: var(--cg-fg, #f1eee8);
  --bt-muted: var(--cg-muted, rgba(241, 238, 232, 0.62));
  --bt-line: var(--cg-border, rgba(241, 238, 232, 0.14));
  --bt-card: var(--cg-card, #1d1d1b);
  --bt-ink: #121212;
  --bt-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  container-type: inline-size;
  position: relative;
  background: var(--bt-bg);
  color: var(--bt-fg);
  font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;
}

.build-template[data-theme='light'] {
  --bt-bg: var(--cg-bg, #f3f1ec);
  --bt-band: #e9e6df;
  --bt-fg: var(--cg-fg, #151513);
  --bt-muted: var(--cg-muted, rgba(21, 21, 19, 0.64));
  --bt-line: var(--cg-border, rgba(21, 21, 19, 0.16));
  --bt-card: var(--cg-card, #ffffff);
}

.build-template [data-reveal] {
  opacity: 0;
  transform: translateY(26px);
  transition:
    opacity 0.7s ease,
    transform 0.7s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.build-template [data-reveal][data-shown] {
  opacity: 1;
  transform: none;
}

/* ---------- licence bar and stripe ---------- */
.build-template__licence {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 8px clamp(16px, 4cqi, 48px);
  color: var(--bt-muted);
  font-family: var(--bt-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.build-template__licence-text:last-child {
  display: none;
}

.build-template__stripe {
  height: 8px;
  background: var(--cg-decoration, repeating-linear-gradient(-45deg, var(--bt-accent) 0 14px, var(--bt-ink) 14px 28px));
  background-size: 40px 8px;
  animation: bt-stripe 1.6s linear infinite;
}

/* ---------- navbar ---------- */
.build-template__nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: stretch;
  border-bottom: 1px solid var(--bt-line);
  background: var(--bt-bg);
}

.build-template__brand {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 12px;
  padding: 14px clamp(16px, 4cqi, 48px);
  color: inherit;
  text-decoration: none;
}

.build-template__mark {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
  width: 30px;
  height: 30px;
  padding: 0 4px;
  background: var(--bt-accent);
  box-sizing: border-box;
}

.build-template__beam {
  display: block;
  height: 5px;
  background: var(--bt-ink);
}

.build-template__beam:last-child {
  width: 60%;
}

.build-template__brand-name {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.build-template__links {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid var(--bt-line);
  background: var(--bt-bg);
  clip-path: inset(0 0 100% 0);
  transition: clip-path 0.4s cubic-bezier(0.7, 0, 0.2, 1);
}

.build-template__nav[data-open] .build-template__links {
  clip-path: inset(0 0 0 0);
}

.build-template__link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px clamp(16px, 4cqi, 48px);
  border-top: 1px solid var(--bt-line);
  color: inherit;
  font-size: 22px;
  font-weight: 700;
  text-decoration: none;
  text-transform: uppercase;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.build-template__link:hover {
  background: var(--bt-accent);
  color: var(--bt-ink);
}

.build-template__link-num {
  font-family: var(--bt-mono);
  font-size: 11px;
  font-weight: 400;
  opacity: 0.6;
}

.build-template__nav-cta {
  display: none;
  align-items: center;
  padding: 0 28px;
  background: var(--bt-accent);
  color: var(--bt-ink);
  font-size: 14px;
  font-weight: 800;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.build-template__burger {
  width: 84px;
  border: 0;
  border-left: 1px solid var(--bt-line);
  background: transparent;
  color: inherit;
  font-family: var(--bt-mono);
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
}

/* ---------- hero ---------- */
.build-template__hero {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
  box-sizing: border-box;
}

.build-template__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.build-template__grid {
  position: absolute;
  inset: 0;
  background:
    var(--cg-decoration, linear-gradient(var(--bt-line) 1px, transparent 1px)) 0 0 / 48px 48px,
    var(--cg-decoration, linear-gradient(90deg, var(--bt-line) 1px, transparent 1px)) 0 0 / 48px 48px,
    var(--cg-decoration, radial-gradient(70% 60% at 75% 35%, color-mix(in srgb, var(--bt-accent) 24%, transparent), transparent 70%)),
    var(--bt-band);
  animation: bt-pan 30s linear infinite;
}

.build-template__cross {
  position: absolute;
  top: 34%;
  right: 22%;
  width: 120px;
  height: 120px;
  border: 1px dashed var(--bt-accent);
  border-radius: 50%;
  animation: bt-spin 18s linear infinite;
}

.build-template__cross::before,
.build-template__cross::after {
  content: '';
  position: absolute;
  background: var(--bt-accent);
}

.build-template__cross::before {
  top: 50%;
  left: -30px;
  right: -30px;
  height: 1px;
}

.build-template__cross::after {
  left: 50%;
  top: -30px;
  bottom: -30px;
  width: 1px;
}

.build-template__shade {
  position: absolute;
  inset: 0;
  background: var(--cg-decoration, linear-gradient(to top, var(--bt-bg) 8%, transparent 70%));
}

.build-template__hero-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
  padding: clamp(80px, 12cqi, 160px) clamp(16px, 4cqi, 48px) clamp(28px, 4cqi, 48px);
}

.build-template__live {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid var(--bt-line);
  background: color-mix(in srgb, var(--bt-bg) 70%, transparent);
  font-family: var(--bt-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.build-template__live-dot {
  width: 8px;
  height: 8px;
  background: var(--bt-accent);
  animation: bt-blink 1.2s steps(2) infinite;
}

.build-template__hero-title {
  margin: 0;
  font-size: clamp(3.2rem, 15cqi, 9.5rem);
  font-weight: 900;
  line-height: 0.86;
  letter-spacing: -0.05em;
  text-transform: uppercase;
  animation: bt-rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.build-template__hero-accent {
  color: var(--bt-accent);
}

.build-template__hero-text {
  max-width: 30em;
  margin: 0;
  color: var(--bt-muted);
  font-size: clamp(1rem, 1.6cqi, 1.15rem);
  line-height: 1.6;
}

.build-template__hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.build-template__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 26px;
  border: 0;
  background: var(--bt-accent);
  color: var(--bt-ink);
  font: inherit;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-decoration: none;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 5px 5px 0 var(--bt-fg);
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.build-template__btn:hover {
  transform: translate(2px, 2px);
  box-shadow: 3px 3px 0 var(--bt-fg);
}

.build-template__line-btn {
  display: inline-flex;
  align-items: center;
  min-height: 52px;
  padding: 0 24px;
  border: 1px solid var(--bt-fg);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  text-transform: uppercase;
  cursor: pointer;
}

.build-template__stats {
  position: relative;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
  border-top: 1px solid var(--bt-line);
}

.build-template__stat {
  display: flex;
  flex-direction: column-reverse;
  gap: 6px;
  padding: 18px clamp(16px, 4cqi, 48px);
  border-right: 1px solid var(--bt-line);
  border-bottom: 1px solid var(--bt-line);
  animation: bt-rise 0.7s calc(0.3s + var(--bt-i) * 90ms) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.build-template__stat-label {
  color: var(--bt-muted);
  font-family: var(--bt-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.build-template__stat-value {
  margin: 0;
  font-size: clamp(1.8rem, 5cqi, 2.8rem);
  font-weight: 900;
  letter-spacing: -0.04em;
}

/* ---------- section basics ---------- */
.build-template__section {
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(16px, 4cqi, 48px);
}

.build-template__head {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: clamp(28px, 4cqi, 48px);
}

.build-template__tag {
  color: var(--bt-accent);
  font-family: var(--bt-mono);
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.build-template__title {
  margin: 0;
  font-size: clamp(2rem, 8cqi, 4.6rem);
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.045em;
  text-transform: uppercase;
  text-wrap: balance;
}

.build-template__muted {
  margin: 0;
  color: var(--bt-muted);
  font-size: 15px;
  line-height: 1.6;
}

/* ---------- services ---------- */
.build-template__services {
  display: grid;
  border-top: 1px solid var(--bt-line);
  border-left: 1px solid var(--bt-line);
}

.build-template__service {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 220px;
  padding: 26px;
  border-right: 1px solid var(--bt-line);
  border-bottom: 1px solid var(--bt-line);
  color: inherit;
  text-decoration: none;
  overflow: hidden;
  isolation: isolate;
}

.build-template__service::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--bt-accent);
  transform: scaleY(0);
  transform-origin: bottom;
  transition: transform 0.45s cubic-bezier(0.7, 0, 0.2, 1);
}

.build-template__service:hover::before {
  transform: scaleY(1);
}

.build-template__service:hover {
  color: var(--bt-ink);
}

.build-template__service-num {
  font-family: var(--bt-mono);
  font-size: 13px;
  opacity: 0.7;
}

.build-template__service-name {
  margin: auto 0 0;
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.build-template__service-text {
  margin: 0;
  font-size: 15px;
  line-height: 1.55;
  opacity: 0.75;
}

.build-template__service-arrow {
  position: absolute;
  top: 22px;
  right: 24px;
  font-size: 22px;
  transition: transform 0.35s ease;
}

.build-template__service:hover .build-template__service-arrow {
  transform: translate(4px, -4px);
}

/* ---------- projects ---------- */
.build-template__projects {
  padding: clamp(64px, 9cqi, 120px) clamp(16px, 4cqi, 48px);
  background: var(--bt-band);
}

.build-template__projects > * {
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
}

.build-template__projects-head {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 28px;
}

.build-template__projects-head .build-template__head {
  margin-bottom: 0;
}

.build-template__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.build-template__filter {
  padding: 10px 16px;
  border: 1px solid var(--bt-line);
  background: transparent;
  color: var(--bt-muted);
  font-family: var(--bt-mono);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.build-template__filter[data-on] {
  border-color: var(--bt-accent);
  background: var(--bt-accent);
  color: var(--bt-ink);
}

.build-template__project-grid {
  display: grid;
  gap: 18px;
}

.build-template__project {
  display: flex;
  flex-direction: column;
  gap: 14px;
  animation: bt-rise 0.6s calc(var(--bt-i) * 70ms) cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.build-template__photo {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background:
    var(--cg-decoration, linear-gradient(to top, #2b2a27 0 30%, transparent 30%)),
    var(--cg-decoration, linear-gradient(180deg, #8fa3b3, #d9c8a8));
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.build-template__photo::before {
  content: '';
  position: absolute;
  left: 14%;
  right: 22%;
  bottom: 30%;
  height: 46%;
  background:
    var(--cg-decoration, repeating-linear-gradient(90deg, transparent 0 18%, rgba(255, 255, 255, 0.55) 18% 30%)) 0 30% / 100% 34% no-repeat,
    #3a3833;
  clip-path: polygon(0 26%, 50% 0, 100% 26%, 100% 100%, 0 100%);
}

.build-template__photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--cg-decoration, linear-gradient(to top, rgba(0, 0, 0, 0.35), transparent 60%));
}

.build-template__photo[data-tone='1'] {
  background:
    var(--cg-decoration, linear-gradient(to top, #24231f 0 22%, transparent 22%)),
    var(--cg-decoration, linear-gradient(180deg, #a4b4c0, #efe3c9));
}

.build-template__photo[data-tone='1']::before {
  left: 18%;
  right: 18%;
  height: 64%;
  bottom: 22%;
  clip-path: none;
  background:
    var(--cg-decoration, repeating-linear-gradient(0deg, transparent 0 14px, rgba(255, 236, 190, 0.75) 14px 22px)),
    #4a3f36;
}

.build-template__photo[data-tone='2'] {
  background: var(--cg-decoration, linear-gradient(135deg, #e8dfcf, #c9b99c));
}

.build-template__photo[data-tone='2']::before {
  left: 8%;
  right: 8%;
  bottom: 12%;
  height: 30%;
  clip-path: none;
  background:
    var(--cg-decoration, linear-gradient(var(--bt-accent), var(--bt-accent))) 0 0 / 100% 12% no-repeat,
    var(--cg-decoration, repeating-linear-gradient(90deg, #6f5e4a 0 24%, #5a4b3a 24% 25%));
}

.build-template__photo[data-tone='3'] {
  background:
    var(--cg-decoration, linear-gradient(to top, #1e1d1b 0 18%, transparent 18%)),
    var(--cg-decoration, linear-gradient(180deg, #6f8aa0, #c6d3dc));
}

.build-template__photo[data-tone='3']::before {
  left: 10%;
  right: 30%;
  bottom: 18%;
  height: 52%;
  clip-path: none;
  background: var(--cg-decoration, repeating-linear-gradient(90deg, rgba(210, 230, 240, 0.85) 0 12%, #2c3237 12% 14%));
}

.build-template__photo[data-tone='4'] {
  background:
    var(--cg-decoration, linear-gradient(to top, #3b4a2f 0 26%, transparent 26%)),
    var(--cg-decoration, linear-gradient(180deg, #b7c9d6, #f0e6cf));
}

.build-template__photo[data-tone='5'] {
  background: var(--cg-decoration, linear-gradient(160deg, #6b4632, #b4774d));
}

.build-template__photo[data-tone='5']::before {
  left: 0;
  right: 0;
  bottom: 0;
  height: 100%;
  clip-path: none;
  background:
    var(--cg-decoration, repeating-linear-gradient(0deg, transparent 0 18px, rgba(0, 0, 0, 0.18) 18px 20px)),
    var(--cg-decoration, repeating-linear-gradient(90deg, transparent 0 38px, rgba(0, 0, 0, 0.18) 38px 40px));
}

.build-template__project:hover .build-template__photo {
  transform: scale(0.98);
}

.build-template__project-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.build-template__project-kind {
  color: var(--bt-accent);
  font-family: var(--bt-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.build-template__project-name {
  margin: 0;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.build-template__project-facts {
  color: var(--bt-muted);
  font-size: 14px;
}

/* ---------- before and after ---------- */
.build-template__compare {
  position: relative;
  aspect-ratio: 16 / 10;
  margin-top: clamp(40px, 6cqi, 72px);
  overflow: hidden;
  border: 1px solid var(--bt-line);
}

.build-template__compare-after,
.build-template__compare-before {
  position: absolute;
  inset: 0;
}

.build-template__compare-after {
  background:
    var(--cg-decoration, linear-gradient(var(--bt-accent), var(--bt-accent))) 8% 62% / 84% 4% no-repeat,
    var(--cg-decoration, repeating-linear-gradient(90deg, #7a6248 0 16%, #66523c 16% 16.4%)) 8% 100% / 84% 34% no-repeat,
    var(--cg-decoration, radial-gradient(40% 30% at 70% 20%, rgba(255, 238, 200, 0.9), transparent 70%)),
    var(--cg-decoration, linear-gradient(180deg, #efe6d6, #d8c9b0));
}

.build-template__compare-before {
  background:
    var(--cg-decoration, linear-gradient(#6d6a63, #6d6a63)) 8% 62% / 84% 4% no-repeat,
    var(--cg-decoration, repeating-linear-gradient(90deg, #5c5a54 0 16%, #4a4843 16% 16.6%)) 8% 100% / 84% 34% no-repeat,
    var(--cg-decoration, repeating-linear-gradient(45deg, rgba(0, 0, 0, 0.05) 0 6px, transparent 6px 12px)),
    var(--cg-decoration, linear-gradient(180deg, #a19d94, #7d7a73));
  clip-path: inset(0 calc(100% - var(--bt-split)) 0 0);
}

.build-template__compare-label {
  position: absolute;
  top: 14px;
  padding: 6px 10px;
  background: var(--bt-ink);
  color: #f1eee8;
  font-family: var(--bt-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.build-template__compare-after .build-template__compare-label {
  right: 14px;
  background: var(--bt-accent);
  color: var(--bt-ink);
}

.build-template__compare-before .build-template__compare-label {
  left: 14px;
}

.build-template__compare-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--bt-split);
  width: 3px;
  background: var(--bt-accent);
  transform: translateX(-50%);
  pointer-events: none;
}

.build-template__compare-handle::after {
  content: '⇆';
  position: absolute;
  top: 50%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  background: var(--bt-accent);
  color: var(--bt-ink);
  font-size: 20px;
  font-weight: 800;
  transform: translate(-50%, -50%);
}

.build-template__compare-range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
}

.build-template__compare-caption {
  position: absolute;
  left: 14px;
  bottom: 14px;
  padding: 6px 10px;
  background: rgba(0, 0, 0, 0.55);
  color: #ffffff;
  font-size: 13px;
  pointer-events: none;
}

/* ---------- timeline ---------- */
.build-template__timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin: 0;
  padding: 0 0 0 28px;
  list-style: none;
}

.build-template__timeline::before,
.build-template__timeline::after {
  content: '';
  position: absolute;
  top: 6px;
  bottom: 6px;
  left: 5px;
  width: 2px;
  background: var(--bt-line);
}

.build-template__timeline::after {
  background: var(--bt-accent);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 1.6s 0.2s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.build-template__timeline[data-shown]::after {
  transform: scaleY(1);
}

.build-template__phase {
  position: relative;
  display: grid;
  gap: 6px;
  opacity: 0.25;
  transition: opacity 0.5s calc(0.2s + var(--bt-i) * 300ms) ease;
}

.build-template__timeline[data-shown] .build-template__phase {
  opacity: 1;
}

.build-template__phase-pin {
  position: absolute;
  top: 4px;
  left: -28px;
  width: 12px;
  height: 12px;
  background: var(--bt-accent);
}

.build-template__phase-week {
  color: var(--bt-accent);
  font-family: var(--bt-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.build-template__phase-body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.build-template__phase-title {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.build-template__phase-text {
  max-width: 36em;
  margin: 0;
  color: var(--bt-muted);
  font-size: 15px;
  line-height: 1.6;
}

/* ---------- badges ---------- */
.build-template__badges {
  overflow: hidden;
  padding: 22px 0;
  background: var(--bt-accent);
  color: var(--bt-ink);
}

.build-template__badge-track {
  display: flex;
  gap: 48px;
  width: max-content;
  animation: bt-marquee 26s linear infinite;
}

.build-template__badge {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  white-space: nowrap;
}

.build-template__badge-mark {
  font-size: 12px;
}

/* ---------- quote form ---------- */
.build-template__quote {
  display: grid;
  gap: 32px;
}

.build-template__quote-copy {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.build-template__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: clamp(22px, 3cqi, 34px);
  border: 1px solid var(--bt-line);
  background: var(--bt-card);
}

.build-template__progress {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.build-template__progress-step {
  height: 4px;
  background: var(--bt-line);
  transition: background 0.3s ease;
}

.build-template__progress-step[data-on] {
  background: var(--bt-accent);
}

.build-template__step-label {
  color: var(--bt-muted);
  font-family: var(--bt-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.build-template__fieldset {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  animation: bt-rise 0.45s ease both;
}

.build-template__legend {
  margin-bottom: 12px;
  padding: 0;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.build-template__types {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.build-template__type {
  min-height: 60px;
  border: 1px solid var(--bt-line);
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 0.2s ease,
    color 0.2s ease;
}

.build-template__type[data-on] {
  border-color: var(--bt-accent);
  background: var(--bt-accent);
  color: var(--bt-ink);
}

.build-template__budget {
  font-size: clamp(2.6rem, 8cqi, 4rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.build-template__slider {
  width: 100%;
  accent-color: var(--bt-accent);
}

.build-template__slider-ends {
  display: flex;
  justify-content: space-between;
  color: var(--bt-muted);
  font-family: var(--bt-mono);
  font-size: 12px;
}

.build-template__input {
  width: 100%;
  height: 52px;
  padding: 0 14px;
  border: 1px solid var(--bt-line);
  background: var(--bt-bg);
  color: var(--bt-fg);
  font: inherit;
  font-size: 15px;
  box-sizing: border-box;
}

.build-template__input:focus {
  border-color: var(--bt-accent);
  outline: none;
}

.build-template__form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.build-template__done {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px 0;
  border-left: 6px solid var(--bt-accent);
  padding-left: 18px;
  animation: bt-rise 0.5s ease both;
}

.build-template__done-title {
  font-size: 26px;
  font-weight: 900;
  text-transform: uppercase;
}

/* ---------- footer ---------- */
.build-template__footer {
  background: var(--bt-band);
}

.build-template__footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: clamp(48px, 8cqi, 96px) clamp(16px, 4cqi, 48px) 24px;
}

.build-template__footer-brand {
  display: block;
  margin-bottom: 40px;
  font-size: clamp(2.6rem, 12cqi, 8rem);
  font-weight: 900;
  line-height: 0.85;
  letter-spacing: -0.06em;
  text-transform: uppercase;
}

.build-template__footer-cols {
  display: grid;
  gap: 28px;
  padding-bottom: 36px;
  border-bottom: 1px solid var(--bt-line);
}

.build-template__footer-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.build-template__footer-link {
  color: inherit;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.build-template__footer-link:hover {
  color: var(--bt-accent);
}

.build-template__footer-bottom {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 20px;
}

.build-template__small {
  color: var(--bt-muted);
  font-family: var(--bt-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* ---------- wider layouts ---------- */
@container (min-width: 600px) {
  .build-template__licence-text:last-child {
    display: inline;
  }
  .build-template__nav-cta {
    display: flex;
  }
  .build-template__services {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .build-template__project-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .build-template__footer-cols {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .build-template__footer-bottom {
    flex-direction: row;
    justify-content: space-between;
  }
}

@container (min-width: 960px) {
  .build-template__burger {
    display: none;
  }
  .build-template__links {
    position: static;
    flex-direction: row;
    border: 0;
    background: transparent;
    clip-path: none;
  }
  .build-template__link {
    padding: 0 20px;
    border-top: 0;
    border-left: 1px solid var(--bt-line);
    font-size: 13px;
    letter-spacing: 0.04em;
  }
  .build-template__stats {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .build-template__services {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .build-template__projects-head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
  .build-template__project-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .build-template__timeline {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 24px;
    padding: 34px 0 0;
  }
  .build-template__timeline::before,
  .build-template__timeline::after {
    top: 5px;
    bottom: auto;
    left: 0;
    right: 0;
    width: auto;
    height: 2px;
  }
  .build-template__timeline::after {
    transform: scaleX(0);
    transform-origin: left;
  }
  .build-template__timeline[data-shown]::after {
    transform: scaleX(1);
  }
  .build-template__phase-pin {
    top: -34px;
    left: 0;
  }
  .build-template__quote {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
    gap: 64px;
  }
}

@keyframes bt-stripe {
  to {
    background-position: 40px 0;
  }
}

@keyframes bt-pan {
  to {
    background-position:
      48px 48px,
      48px 48px,
      0 0,
      0 0;
  }
}

@keyframes bt-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes bt-blink {
  50% {
    opacity: 0.2;
  }
}

@keyframes bt-rise {
  from {
    opacity: 0;
    transform: translateY(26px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes bt-marquee {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .build-template *,
  .build-template [data-reveal] {
    animation: none !important;
    transition: none !important;
  }
  .build-template [data-reveal],
  .build-template__phase {
    opacity: 1;
    transform: none;
  }
  .build-template__timeline::after {
    transform: none;
  }
}
`;export{e as default};