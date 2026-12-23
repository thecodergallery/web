var e=`.blog-grid {
  --bl-bg: var(--cg-bg, #0b0b0c);
  --bl-fg: var(--cg-fg, #f4f4f5);
  --bl-muted: var(--cg-muted, #a3a3ab);
  --bl-line: var(--cg-border, #2f2f35);
  --bl-card: var(--cg-card, #232328);
  container-type: inline-size;
  background: var(--bl-bg);
  color: var(--bl-fg);
}

.blog-grid[data-theme='light'] {
  --bl-bg: var(--cg-bg, #f0f0ef);
  --bl-fg: var(--cg-fg, #101011);
  --bl-muted: var(--cg-muted, #57575c);
  --bl-line: var(--cg-border, #d2d2d1);
  --bl-card: var(--cg-card, #ffffff);
}

.blog-grid__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.blog-grid__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 28px;
}

.blog-grid__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--bl-muted);
}

.blog-grid__title {
  max-width: 12em;
  margin: 18px 0 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.blog-grid__text {
  max-width: 28em;
  margin: 16px 0 0;
  color: var(--bl-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.blog-grid__all {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--cg-accent-text,color-mix(in srgb,var(--bl-fg) 68%,var(--bl-accent)));
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.blog-grid__all span {
  transition: transform 0.25s;
}

.blog-grid__all:hover span {
  transform: translateX(5px);
}

.blog-grid__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: clamp(24px, 3cqi, 36px);
}

.blog-grid__pill {
  padding: 8px 16px;
  border: 1px solid var(--bl-line);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.blog-grid__pill:hover {
  border-color: var(--bl-accent);
}

.blog-grid__pill[aria-pressed='true'] {
  border-color: var(--bl-accent);
  background: var(--bl-accent);
  color: var(--cg-on-accent, oklch(from var(--bl-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.blog-grid__pill:focus-visible {
  outline: 2px solid var(--bl-fg);
  outline-offset: 2px;
}

.blog-grid__body {
  display: grid;
  gap: clamp(20px, 3cqi, 32px);
}

.blog-grid__feature,
.blog-grid__item {
  animation: blog-grid-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--n) * 60ms);
}

@keyframes blog-grid-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.blog-grid__feature {
  display: grid;
  gap: clamp(20px, 3cqi, 40px);
  padding: clamp(14px, 2cqi, 20px);
  border: 1px solid var(--bl-line);
  border-radius: 16px;
  background: var(--bl-card);
  color: inherit;
  text-decoration: none;
}

.blog-grid__feature-body {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
  padding: 4px 6px 10px;
}

.blog-grid__feature-title {
  margin: 0;
  font-size: clamp(1.6rem, 3.6cqi, 2.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.blog-grid__excerpt {
  max-width: 32em;
  margin: 0;
  color: var(--bl-muted);
  font-size: 16px;
  line-height: 1.55;
}

.blog-grid__author {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}

.blog-grid__author i {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--t);
  color: var(--cg-ink, #101011);
  font-size: 13px;
  font-style: normal;
  font-weight: 700;
}

.blog-grid__cover {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 16px;
  background: var(--t);
  overflow: hidden;
}

.blog-grid__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.blog-grid__art {
  position: absolute;
  inset: 0;
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.blog-grid__feature:hover .blog-grid__art,
.blog-grid__card:hover .blog-grid__art,
.blog-grid__feature:hover .blog-grid__image,
.blog-grid__card:hover .blog-grid__image {
  transform: scale(1.05);
}

.blog-grid__art b {
  position: absolute;
  left: 7%;
  bottom: 2%;
  color: var(--cg-ink, #101011);
  font-size: clamp(64px, 14cqi, 150px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.06em;
  opacity: 0.85;
}

.blog-grid__art i {
  position: absolute;
  background: var(--cg-ink, #101011);
  opacity: 0.12;
}

.blog-grid__art[data-shape='circle'] i:nth-child(1) {
  width: 56%;
  aspect-ratio: 1;
  right: -10%;
  top: -18%;
  border-radius: 50%;
}

.blog-grid__art[data-shape='circle'] i:nth-child(2) {
  width: 22%;
  aspect-ratio: 1;
  right: 30%;
  bottom: 14%;
  border-radius: 50%;
  opacity: 0.2;
}

.blog-grid__art[data-shape='arch'] i:nth-child(1) {
  width: 40%;
  height: 80%;
  right: 10%;
  bottom: 0;
  border-radius: 10px 10px 0 0;
}

.blog-grid__art[data-shape='arch'] i:nth-child(2) {
  width: 20%;
  height: 46%;
  right: 20%;
  bottom: 0;
  border-radius: 10px 10px 0 0;
  opacity: 0.2;
}

.blog-grid__art[data-shape='stripes'] i {
  left: 0;
  right: 0;
  height: 9%;
}

.blog-grid__art[data-shape='stripes'] i:nth-child(1) {
  top: 14%;
}

.blog-grid__art[data-shape='stripes'] i:nth-child(2) {
  top: 32%;
}

.blog-grid__art[data-shape='stripes'] i:nth-child(3) {
  top: 50%;
}

.blog-grid__art[data-shape='grid'] i {
  width: 18%;
  aspect-ratio: 1;
  border-radius: 22%;
}

.blog-grid__art[data-shape='grid'] i:nth-child(1) {
  right: 8%;
  top: 12%;
}

.blog-grid__art[data-shape='grid'] i:nth-child(2) {
  right: 30%;
  top: 12%;
  opacity: 0.2;
}

.blog-grid__art[data-shape='grid'] i:nth-child(3) {
  right: 8%;
  top: 46%;
  opacity: 0.2;
}

.blog-grid__art[data-shape='half'] i:nth-child(1) {
  width: 70%;
  aspect-ratio: 1;
  right: -20%;
  bottom: -35%;
  border-radius: 50%;
}

.blog-grid__art[data-shape='half'] i:nth-child(2) {
  width: 46%;
  aspect-ratio: 1;
  right: -8%;
  bottom: -23%;
  border-radius: 50%;
  opacity: 0.18;
}

.blog-grid__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--bl-muted);
}

.blog-grid__cat {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--bl-fg);
}

.blog-grid__cat::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--t);
}

.blog-grid__list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(20px, 3cqi, 32px);
  margin: 0;
  padding: 0;
  list-style: none;
}

.blog-grid__card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
  color: inherit;
  text-decoration: none;
}

.blog-grid__card-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.02em;
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor));
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 0 1px;
  transition: background-size 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.blog-grid__card:hover .blog-grid__card-title {
  background-size: 100% 1px;
}

.blog-grid__read {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  color: var(--cg-accent-text,color-mix(in srgb,var(--bl-fg) 68%,var(--bl-accent)));
  font-size: 14px;
  font-weight: 600;
}

.blog-grid__read span {
  transition: transform 0.25s;
}

.blog-grid__card:hover .blog-grid__read span {
  transform: translateX(5px);
}

.blog-grid__feature:focus-visible,
.blog-grid__card:focus-visible {
  outline: 2px solid var(--cg-focus,var(--bl-fg));
  outline-offset: 4px;
  border-radius: 16px;
}

@container (min-width: 640px) {
  .blog-grid__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (min-width: 900px) {
  .blog-grid__feature {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  }

  .blog-grid__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .blog-grid__feature,
  .blog-grid__item {
    animation: none;
  }

  .blog-grid__art,
  .blog-grid__image,
  .blog-grid__card-title {
    transition: none;
  }
}

.blog-grid h2, .blog-grid h3 {font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif; font-weight: 600; line-height: 1.05;}
.blog-grid h2 {letter-spacing: -.055em;}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='blog-grid'] {
  --m-a: var(--bl-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='blog-grid'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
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
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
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