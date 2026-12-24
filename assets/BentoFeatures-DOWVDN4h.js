var e=`.bento-features {
  --bf-bg: var(--cg-bg, #0b0b0c);
  --bf-fg: var(--cg-fg, #f4f4f5);
  --bf-muted: var(--cg-muted, #a3a3ab);
  --bf-line: var(--cg-border, #2f2f35);
  --bf-card: var(--cg-card, #232328);
  --bf-screen: #22221e;
  --bf-soft: rgba(244,  244,  245, 0.16);
  container-type: inline-size;
  background: var(--bf-bg);
  color: var(--bf-fg);
}

.bento-features[data-theme='light'] {
  --bf-bg: var(--cg-bg, #f0f0ef);
  --bf-fg: var(--cg-fg, #101011);
  --bf-muted: var(--cg-muted, #57575c);
  --bf-line: var(--cg-border, #d2d2d1);
  --bf-card: var(--cg-card, #ffffff);
  --bf-screen: var(--cg-paper, #f4f4f5);
  --bf-soft: rgba(16, 16, 17, 0.14);
}

.bento-features__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.bento-features__head {
  max-width: 640px;
}

.bento-features__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--bf-muted);
}

.bento-features__title {
  margin: 18px 0 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.bento-features__text {
  margin: 18px 0 0;
  color: var(--bf-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.bento-features__grid {
  display: grid;
  gap: 14px;
  margin-top: clamp(36px, 5cqi, 56px);
}

@container (min-width: 620px) {
  .bento-features__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .bento-features__card[data-wide] {
    grid-column: span 2;
  }
}

@container (min-width: 760px) {
  .bento-features__grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .bento-features__card {
    grid-column: span 2;
  }
  .bento-features__card[data-wide] {
    grid-column: span 4;
  }
}

.bento-features__card {
  display: flex;
  flex-direction: column;
  padding: 14px 14px 22px;
  border: 1px solid var(--bf-line);
  border-radius: 16px;
  background: var(--bf-card);
  transition: border-color 0.25s;
}

.bento-features__card[data-play] {
  border-color: var(--bf-soft);
}

.bento-features__screen {
  position: relative;
  display: grid;
  place-items: center;
  height: 190px;
  overflow: hidden;
  border-radius: 16px;
  background: var(--bf-screen);
  font-size: 13px;
}

.bento-features__card-title {
  margin: 20px 8px 0;
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.bento-features__card-text {
  margin: 8px 8px 0;
  color: var(--bf-muted);
  font-size: 0.9375rem;
  line-height: 1.5;
}

/* every scene loops, but only runs while its card is on */
.bento-features__screen * {
  animation-play-state: paused !important;
}

.bento-features__card[data-play] .bento-features__screen * {
  animation-play-state: running !important;
}

/* search */
.bento-features__search {
  display: grid;
  gap: 8px;
  width: min(320px, 86%);
}

.bento-features__field {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 40px;
  padding: 0 14px;
  border: 1px solid var(--bf-soft);
  border-radius: 10px;
  background: var(--bf-card);
}

.bento-features__field svg {
  flex: none;
  width: 15px;
  height: 15px;
  color: var(--bf-muted);
}

.bento-features__typed {
  position: relative;
  overflow: hidden;
  white-space: nowrap;
  animation: bento-features-type 4.2s steps(19, end) infinite;
}

.bento-features__typed::after {
  content: '';
  position: absolute;
  top: 2px;
  right: 0;
  bottom: 2px;
  width: 2px;
  background: var(--bf-accent);
}

.bento-features__result {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 30px;
  padding: 0 12px;
  border-radius: 10px;
  color: var(--bf-muted);
  animation: bento-features-result 4.2s calc(var(--bf-i) * 0.08s) infinite;
}

.bento-features__result:first-of-type {
  background: var(--bf-soft);
  color: var(--bf-fg);
}

.bento-features__result i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bf-accent);
}

@keyframes bento-features-type {
  0%,
  8% {
    width: 100%;
  }
  18% {
    width: 0;
  }
  56%,
  100% {
    width: 100%;
  }
}

@keyframes bento-features-result {
  0%,
  8% {
    opacity: 1;
    transform: none;
  }
  14%,
  58% {
    opacity: 0;
    transform: translateY(6px);
  }
  66%,
  100% {
    opacity: 1;
    transform: none;
  }
}

/* chart */
.bento-features__chart {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  width: min(300px, 80%);
  height: 130px;
  border-bottom: 1px solid var(--bf-soft);
}

.bento-features__chart i {
  flex: 1;
  height: var(--bf-h);
  border-radius: 6px 6px 2px 2px;
  background: var(--bf-soft);
  transform-origin: bottom;
  animation: bento-features-grow 3.2s calc(var(--bf-i) * 0.09s) cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
}

.bento-features__chart i[data-top] {
  background: var(--bf-accent);
}

@keyframes bento-features-grow {
  0%,
  100% {
    transform: none;
  }
  30% {
    transform: scaleY(0.18);
  }
  62% {
    transform: none;
  }
}

/* keys */
.bento-features__keys {
  display: grid;
  justify-items: center;
  gap: 16px;
}

.bento-features__palette {
  display: grid;
  width: 200px;
  padding: 6px;
  border: 1px solid var(--bf-soft);
  border-radius: 10px;
  background: var(--bf-card);
  animation: bento-features-palette 3.6s infinite;
}

.bento-features__palette span {
  padding: 6px 10px;
  border-radius: 6px;
  color: var(--bf-muted);
}

.bento-features__palette span:first-child {
  background: var(--bf-soft);
  color: var(--bf-fg);
}

.bento-features__caps {
  display: flex;
  gap: 8px;
}

.bento-features__caps kbd {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: var(--bf-fg);
  color: var(--bf-bg);
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 4px 0 color-mix(in srgb, var(--bf-fg) 55%, #000);
  animation: bento-features-press 3.6s infinite;
}

.bento-features__caps kbd + kbd {
  background: var(--bf-accent);
  color: var(--cg-on-accent, oklch(from var(--bf-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in srgb, var(--bf-accent) 60%, #000);
  animation-delay: 0.12s;
}

@keyframes bento-features-press {
  0%,
  30%,
  48%,
  100% {
    transform: none;
    box-shadow: 0 4px 0 color-mix(in srgb, var(--bf-fg) 55%, #000);
  }
  36%,
  42% {
    transform: translateY(3px);
    box-shadow: 0 1px 0 color-mix(in srgb, var(--bf-fg) 55%, #000);
  }
}

.bento-features__caps kbd + kbd {
  animation-name: bento-features-press-accent;
}

@keyframes bento-features-press-accent {
  0%,
  30%,
  48%,
  100% {
    transform: none;
    box-shadow: 0 4px 0 color-mix(in srgb, var(--bf-accent) 60%, #000);
  }
  36%,
  42% {
    transform: translateY(3px);
    box-shadow: 0 1px 0 color-mix(in srgb, var(--bf-accent) 60%, #000);
  }
}

@keyframes bento-features-palette {
  0%,
  12% {
    opacity: 1;
    transform: none;
  }
  22%,
  40% {
    opacity: 0;
    transform: translateY(6px) scale(0.97);
  }
  50%,
  100% {
    opacity: 1;
    transform: none;
  }
}

/* sync */
.bento-features__sync {
  position: relative;
  width: min(280px, 82%);
}

.bento-features__doc {
  display: grid;
  gap: 12px;
  padding: 20px;
  border: 1px solid var(--bf-soft);
  border-radius: 10px;
  background: var(--bf-card);
}

.bento-features__doc i {
  height: 8px;
  border-radius: 6px;
  background: var(--bf-soft);
}

.bento-features__cursor {
  --bf-tag: var(--bf-accent);
  position: absolute;
  top: 18px;
  left: 30%;
  display: flex;
  align-items: flex-start;
  gap: 2px;
  white-space: nowrap;
  animation: bento-features-a 5s ease-in-out infinite;
}

.bento-features__cursor[data-who='b'] {
  --bf-tag: var(--bf-fg);
  top: 70px;
  left: 62%;
  animation-name: bento-features-b;
}

.bento-features__cursor svg {
  width: 14px;
  height: 14px;
  fill: var(--bf-tag);
}

.bento-features__cursor b {
  margin-top: 10px;
  padding: 3px 7px;
  border-radius: 6px;
  background: var(--bf-tag);
  color: var(--bf-bg);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.2;
}

.bento-features__cursor[data-who='a'] b {
  color: var(--cg-on-accent, oklch(from var(--bf-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

@keyframes bento-features-a {
  0%,
  100% {
    transform: none;
  }
  35% {
    transform: translate(70px, 40px);
  }
  65% {
    transform: translate(20px, 60px);
  }
}

@keyframes bento-features-b {
  0%,
  100% {
    transform: none;
  }
  40% {
    transform: translate(-90px, -30px);
  }
  70% {
    transform: translate(-40px, 10px);
  }
}

/* status */
.bento-features__status {
  display: grid;
  gap: 14px;
  width: min(300px, 84%);
}

.bento-features__ok {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
}

.bento-features__ok i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--bf-accent);
  box-shadow: 0 0 0 0 var(--bf-accent);
  animation: bento-features-ping 1.8s infinite;
}

.bento-features__uptime {
  display: flex;
  gap: 3px;
  height: 34px;
}

.bento-features__uptime i {
  flex: 1;
  border-radius: 2px;
  background: var(--bf-accent);
  transform-origin: bottom;
  animation: bento-features-scan 2.4s calc(var(--bf-i) * 0.05s) ease-in-out infinite;
}

.bento-features__uptime i[data-slow] {
  background: #d9a441;
}

.bento-features__pct {
  color: var(--bf-muted);
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
}

@keyframes bento-features-ping {
  0% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--bf-accent) 70%, transparent);
  }
  70%,
  100% {
    box-shadow: 0 0 0 9px color-mix(in srgb, var(--bf-accent) 0%, transparent);
  }
}

@keyframes bento-features-scan {
  0%,
  60%,
  100% {
    transform: none;
  }
  30% {
    transform: scaleY(0.55);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bento-features__screen * {
    animation: none !important;
  }
}

.bento-features[data-theme='dark'] {--bf-card: var(--cg-card, #232328); background-image: var(--cg-decoration, radial-gradient(ellipse at top right,#144656,transparent 65%));}

@container (min-width:620px){[data-bf-span]{grid-column:span min(2,var(--bf-span)) !important}}
@container (min-width:760px){[data-bf-span]{grid-column:span var(--bf-span) !important}}

@container (min-width: 760px) {
  [data-bf-columns] {
    grid-template-columns: repeat(var(--bf-columns), minmax(0, 1fr));
  }
  [data-bf-columns] > article {
    grid-column: span min(var(--bf-columns), var(--bf-span, 1)) !important;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='bento-features'] {
  --m-a: var(--bf-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='bento-features'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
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