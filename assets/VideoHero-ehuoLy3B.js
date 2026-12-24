var e=`/* The words sit on a photo or film, not on the page. theme decides if they are light or dark: the page palette only tints them. */
.video-hero {
  --vh-bg: oklab(from var(--cg-bg, #0b0b0c) min(l, 0.24) a b);
  --vh-fg: oklab(from var(--cg-fg, #f4f4f5) max(l, 0.93) a b);
  --vh-muted: oklab(from var(--cg-muted, #a3a3ab) max(l, 0.84) a b);
  --vh-line: oklab(from var(--cg-border, #2f2f35) min(l, 0.45) a b);
  --vh-shade: var(--cg-hero-shade, linear-gradient(180deg, rgba(14, 14, 12, 0.35) 0%, rgba(14, 14, 12, 0.1) 35%, rgba(14, 14, 12, 0.82) 100%));
  --vh-ink: var(--cg-on-accent, oklch(from var(--vh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  position: relative;
  display: flex;
  container-type: inline-size;
  background: var(--vh-bg);
  color: var(--vh-fg);
  overflow: hidden;
  isolation: isolate;
}

.video-hero[data-theme='light'] {
  --vh-bg: oklab(from var(--cg-bg, #f0f0ef) max(l, 0.9) a b);
  --vh-fg: oklab(from var(--cg-fg, #101011) min(l, 0.3) a b);
  --vh-muted: oklab(from var(--cg-muted, #57575c) min(l, 0.42) a b);
  --vh-line: oklab(from var(--cg-border, #d2d2d1) max(l, 0.75) a b);
  --vh-shade: var(--cg-hero-shade, linear-gradient(180deg, rgba(244, 241, 234, 0.3) 0%, rgba(244, 241, 234, 0.15) 35%, rgba(244, 241, 234, 0.92) 100%));
}

.video-hero__media {
  position: absolute;
  inset: 0;
  z-index: -1;
}

.video-hero__video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-hero__scene {
  position: absolute;
  inset: -10%;
  filter: blur(60px) saturate(1.1);
}

.video-hero__blob {
  position: absolute;
  width: 60%;
  aspect-ratio: 1;
  border-radius: 50%;
  opacity: 0.75;
  animation: vh-drift 18s ease-in-out infinite alternate;
}

.video-hero__blob:nth-child(1) {
  top: 5%;
  left: -5%;
  background: var(--vh-accent);
  opacity: 0.55;
}

.video-hero__blob:nth-child(2) {
  top: 30%;
  right: -10%;
  background: #4d6a73;
  animation-duration: 23s;
  animation-delay: -6s;
}

.video-hero__blob:nth-child(3) {
  bottom: -20%;
  left: 25%;
  background: #6b5a45;
  animation-duration: 27s;
  animation-delay: -12s;
}

.video-hero[data-theme='light'] .video-hero__blob:nth-child(2) {
  background: #a9c0c4;
}

.video-hero[data-theme='light'] .video-hero__blob:nth-child(3) {
  background: #d8c4a6;
}

@keyframes vh-drift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(12%, -8%) scale(1.15);
  }
  100% {
    transform: translate(-8%, 10%) scale(0.92);
  }
}

.video-hero__sweep {
  position: absolute;
  top: -20%;
  bottom: -20%;
  left: -40%;
  width: 40%;
  background: var(--cg-decoration, linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.18), transparent));
  transform: skewX(-18deg);
  animation: vh-sweep 11s ease-in-out infinite;
}

@keyframes vh-sweep {
  0%,
  20% {
    left: -40%;
  }
  80%,
  100% {
    left: 120%;
  }
}

.video-hero[data-paused] .video-hero__blob,
.video-hero[data-paused] .video-hero__sweep,
.video-hero[data-paused] .video-hero__ring-fill {
  animation-play-state: paused;
}

.video-hero__grain {
  position: absolute;
  inset: 0;
  opacity: 0.16;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  pointer-events: none;
}

.video-hero__shade {
  position: absolute;
  inset: 0;
  background: var(--vh-shade);
}

.video-hero__inner {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: clamp(36px, 6cqi, 72px);
  width: 100%;
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: clamp(110px, 14cqi, 160px) var(--cg-section-x, clamp(20px, 5cqi, 56px)) clamp(24px, 4cqi, 44px);
}

.video-hero__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 20px;
  max-width: var(--cg-hero-copy-width, 980px);
}

.video-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--vh-muted);
  animation: vh-fade 0.8s 0.1s both;
}

.video-hero__eyebrow::before {
  content: '';
  width: 26px;
  height: 1px;
  background: var(--vh-accent);
}

.video-hero__title {
  margin: 0;
  font-size: var(--cg-hero-title-size, clamp(2.5rem, 10cqi, 6.75rem));
  font-weight: var(--cg-hero-title-weight, 600);
  line-height: 0.98;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.video-hero__word {
  display: inline-block;
  margin-right: 0.22em;
  animation: vh-rise 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(0.2s + var(--vh-i) * 70ms);
}

@keyframes vh-rise {
  from {
    opacity: 0;
    filter: blur(8px);
    transform: translateY(0.45em);
  }
  to {
    opacity: 1;
    filter: none;
    transform: none;
  }
}

@keyframes vh-fade {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.video-hero__text {
  max-width: 34em;
  margin: 0;
  color: var(--vh-muted);
  font-size: clamp(1rem, 1.8cqi, 1.2rem);
  line-height: 1.55;
  animation: vh-fade 0.8s 0.6s both;
}

.video-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
  animation: vh-fade 0.8s 0.75s both;
}

.video-hero__primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  padding: 0 24px;
  border-radius: 10px;
  background: var(--vh-accent);
  color: var(--cg-on-accent, oklch(from var(--vh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.video-hero__primary:hover {
  transform: translateY(-2px);
}

.video-hero__secondary {
  display: inline-flex;
  align-items: center;
  height: 52px;
  padding: 0 22px;
  border: 1px solid var(--vh-line);
  border-radius: 10px;
  color: inherit;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  backdrop-filter: blur(10px);
  transition: border-color 0.25s;
}

.video-hero__secondary:hover {
  border-color: var(--vh-fg);
}

.video-hero__film {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 52px;
  padding: 0 8px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}

.video-hero__film-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--vh-line);
  border-radius: 50%;
  transition:
    background-color 0.25s,
    border-color 0.25s,
    color 0.25s;
}

.video-hero__film:hover .video-hero__film-icon {
  border-color: var(--vh-accent);
  background: var(--vh-accent);
  color: var(--cg-on-accent, oklch(from var(--vh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.video-hero__play {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

.video-hero__bar {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  padding-top: 22px;
  border-top: 1px solid var(--vh-line);
}

.video-hero__stats {
  display: flex;
  flex-wrap: wrap;
  gap: 18px clamp(24px, 5cqi, 64px);
  margin: 0;
}

.video-hero__stat {
  display: flex;
  flex-direction: column-reverse;
  gap: 4px;
  animation: vh-fade 0.8s both;
  animation-delay: calc(0.9s + var(--vh-i) * 100ms);
}

.video-hero__stat-label {
  color: var(--vh-muted);
  font-size: 13px;
}

.video-hero__stat-value {
  margin: 0;
  font-size: clamp(1.35rem, 3cqi, 2rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}

.video-hero__toggle {
  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  cursor: pointer;
}

.video-hero__toggle:focus-visible {
  outline: 2px solid var(--cg-focus,var(--vh-fg));
  outline-offset: 3px;
}

.video-hero__ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.video-hero__ring-track {
  fill: none;
  stroke: var(--vh-line);
  stroke-width: 2;
}

.video-hero__ring-fill {
  fill: none;
  stroke: var(--vh-accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  transition: stroke-dashoffset 0.25s linear;
}

.video-hero__ring-fill[data-scene] {
  animation: vh-ring 11s linear infinite;
}

@keyframes vh-ring {
  from {
    stroke-dashoffset: 1;
  }
  to {
    stroke-dashoffset: 0;
  }
}

.video-hero__toggle-icon {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

.video-hero__player {
  position: fixed;
  inset: 0;
  box-sizing: border-box;
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  border: 0;
  display: grid;
  place-items: center;
  padding: clamp(16px, 5vw, 64px);
  background: rgba(8, 8, 7, 0.86);
  backdrop-filter: blur(14px);
  animation: vh-fade 0.35s both;
}

.video-hero__player-video {
  width: 100%;
  max-width: 1100px;
  max-height: 100%;
  border-radius: 16px;
  background: #000;
  outline: none;
}

.video-hero__close {
  position: absolute;
  top: 18px;
  right: 18px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid rgba(242, 238, 230, 0.25);
  border-radius: 50%;
  background: rgba(14, 14, 12, 0.6);
  color: var(--cg-paper, #f4f4f5);
  cursor: pointer;
}

.video-hero__close-icon {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}

@container (max-width: 520px) {
  .video-hero__stats {
    gap: 14px 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .video-hero__blob,
  .video-hero__sweep,
  .video-hero__ring-fill[data-scene],
  .video-hero__word,
  .video-hero__eyebrow,
  .video-hero__text,
  .video-hero__actions,
  .video-hero__stat {
    animation: none;
  }
}

/* light theme on narrow screens: the copy sits over the picture, so the scrim follows the page background */
@media (max-width: 760px) {
  .video-hero[data-theme='light'] {
    --vh-shade: var(--cg-hero-shade, linear-gradient(180deg, color-mix(in srgb, var(--vh-bg) 55%, transparent) 0%, color-mix(in srgb, var(--vh-bg) 78%, transparent) 45%, color-mix(in srgb, var(--vh-bg) 94%, transparent) 100%));
  }
}

/* Key: a solid edge that presses down. */
.video-hero__primary,
.video-hero__primary:hover {
  border-color: transparent;
  background: var(--vh-accent);
  color: var(--cg-on-accent, oklch(from var(--vh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--vh-accent), #000 48%);
}
.video-hero__primary:hover {
  background: color-mix(in oklab, var(--vh-accent), #fff 10%);
}
.video-hero__primary:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--vh-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='video-hero'] {
  --m-a: var(--vh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: oklab(from var(--cg-bg, #0b0b0c) min(l, 0.24) a b);
  --m-face: oklab(from var(--cg-card, #232328) min(l, 0.32) a b);
  --m-ink: oklab(from var(--cg-card-fg, var(--cg-fg, #f4f4f5)) max(l, 0.93) a b);
  --m-rim: oklab(from var(--cg-border, #3a3a41) min(l, 0.45) a b);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='video-hero'][data-theme='light'] {
  --m-ground: oklab(from var(--cg-bg, #f0f0ef) max(l, 0.9) a b);
  --m-face: oklab(from var(--cg-card, #ffffff) max(l, 0.93) a b);
  --m-ink: oklab(from var(--cg-card-fg, var(--cg-fg, #101011)) min(l, 0.3) a b);
  --m-rim: oklab(from var(--cg-border, #cfcfce) max(l, 0.75) a b);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};