var e=`.gallery-masonry {
  --gm-bg: var(--cg-bg, #0b0b0c);
  --gm-fg: var(--cg-fg, #f4f4f5);
  --gm-muted: var(--cg-muted, #a3a3ab);
  --gm-line: var(--cg-border, #2f2f35);
  --gm-card: var(--cg-card, #232328);
  --gm-soft: rgba(244,  244,  245, 0.06);
  container-type: inline-size;
  background: var(--gm-bg);
  color: var(--gm-fg);
}

.gallery-masonry[data-theme='light'] {
  --gm-bg: var(--cg-bg, #f0f0ef);
  --gm-fg: var(--cg-fg, #101011);
  --gm-muted: var(--cg-muted, #57575c);
  --gm-line: var(--cg-border, #d2d2d1);
  --gm-card: var(--cg-card, #ffffff);
  --gm-soft: rgba(16, 16, 17, 0.05);
}

.gallery-masonry__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.gallery-masonry__head {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: clamp(32px, 5cqi, 56px);
}

.gallery-masonry__intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 640px;
}

.gallery-masonry__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--gm-muted);
}

.gallery-masonry__title {
  margin: 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.gallery-masonry__text {
  max-width: 30em;
  margin: 0;
  color: var(--gm-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.gallery-masonry__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gallery-masonry__filter {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border: 1px solid var(--gm-line);
  border-radius: 10px;
  background: transparent;
  color: var(--gm-muted);
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition:
    color 0.2s,
    background 0.2s,
    border-color 0.2s;
}

.gallery-masonry__filter:hover {
  color: var(--gm-fg);
}

.gallery-masonry__filter[data-on] {
  border-color: var(--gm-accent);
  background: var(--gm-accent);
  color: var(--cg-on-accent, oklch(from var(--gm-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.gallery-masonry__filter:focus-visible {
  outline: 2px solid var(--cg-focus,var(--gm-fg));
  outline-offset: 2px;
}

.gallery-masonry__count {
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  opacity: 0.9;
}

.gallery-masonry__grid {
  margin: 0;
  padding: 0;
  list-style: none;
  column-count: var(--gm-mobile, 2);
  column-gap: 14px;
}

.gallery-masonry__item {
  margin-bottom: 14px;
  break-inside: avoid;
  animation: gallery-masonry-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;
  animation-delay: calc(var(--gm-i) * 50ms);
}

@keyframes gallery-masonry-in {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.gallery-masonry__tile {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 16px;
  background: var(--gm-card);
  color: var(--cg-paper, #f4f4f5);
  font: inherit;
  text-align: left;
  cursor: zoom-in;
  overflow: hidden;
}

.gallery-masonry__tile:focus-visible {
  outline: 2px solid var(--cg-focus,var(--gm-fg));
  outline-offset: 3px;
}

.gallery-masonry__frame {
  display: block;
  width: 100%;
  overflow: hidden;
}

.gallery-masonry__art,
.gallery-masonry__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.gallery-masonry__tile:hover .gallery-masonry__art,
.gallery-masonry__tile:hover .gallery-masonry__img {
  transform: scale(1.05);
}

.gallery-masonry__caption {
  position: absolute;
  left: clamp(6px, 1.6cqi, 10px);
  right: clamp(6px, 1.6cqi, 10px);
  bottom: clamp(6px, 1.6cqi, 10px);
  box-sizing: border-box;
  max-height: calc(100% - 12px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: clamp(7px, 2cqi, 12px) clamp(9px, 2.4cqi, 14px);
  border-radius: 10px;
  background: var(--cg-ink, #101011);
  color: var(--cg-paper, #f4f4f5);
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity 0.3s,
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.gallery-masonry__tile:hover .gallery-masonry__caption,
.gallery-masonry__tile:focus-visible .gallery-masonry__caption {
  opacity: 1;
  transform: none;
}

.gallery-masonry__caption > * {
  flex: none;
  font-size: 13px;
}
.gallery-masonry__caption-title {
  font-size: clamp(15px, 2.4cqi, 17px);
  font-weight: 600;
  line-height: 1.3;
}

.gallery-masonry__caption-cat {
  color: rgba(244, 244, 245, 0.8);
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
}

/* Resets such as Tailwind's set margin: 0, which pins a dialog to the top left. */
.gallery-masonry__dialog {
  margin: auto;
  width: min(1000px, 100vw - 32px);
  max-width: none;
  max-height: calc(100vh - 32px);
  padding: 0;
  border: 1px solid var(--gm-line);
  border-radius: 16px;
  background: var(--gm-card);
  color: var(--gm-fg);
  overflow: hidden;
}

.gallery-masonry__dialog::backdrop {
  background: rgba(10, 10, 9, 0.82);
}

.gallery-masonry__dialog[open] {
  animation: gallery-masonry-pop 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes gallery-masonry-pop {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.gallery-masonry__view {
  display: flex;
  flex-direction: column;
}

.gallery-masonry__big {
  animation: gallery-masonry-fade 0.3s;
}

@keyframes gallery-masonry-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.gallery-masonry__big {
  width: 100%;
  max-height: calc(100vh - 140px);
  overflow: hidden;
}

.gallery-masonry__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 20px;
}

.gallery-masonry__view-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
}

.gallery-masonry__view-meta {
  margin: 2px 0 0;
  color: var(--gm-muted);
  font-size: 13px;
}

.gallery-masonry__controls {
  display: flex;
  gap: 8px;
}

.gallery-masonry__nav {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--gm-line);
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
  cursor: pointer;
  transition: background 0.2s;
}

.gallery-masonry__nav:hover {
  background: var(--gm-soft);
}

.gallery-masonry__nav:focus-visible {
  outline: 2px solid var(--cg-focus,var(--gm-fg));
  outline-offset: 2px;
}

@container (min-width: 760px) {
  .gallery-masonry__grid {
    column-count: var(--gm-desktop, 3);
    column-gap: 18px;
  }

  .gallery-masonry__item {
    margin-bottom: 18px;
  }

  .gallery-masonry__head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }

  .gallery-masonry__filters {
    justify-content: flex-end;
  }
}

@media (prefers-reduced-motion: reduce) {
  .gallery-masonry__item,
  .gallery-masonry__dialog[open],
  .gallery-masonry__big {
    animation: none;
  }

  .gallery-masonry__art,
  .gallery-masonry__img,
  .gallery-masonry__caption {
    transition: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='gallery-masonry'] {
  --m-a: var(--gm-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='gallery-masonry'][data-theme='light'] {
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
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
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