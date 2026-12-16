var e=`.gallery-masonry {
  --gm-bg: var(--cg-bg, #121210);
  --gm-fg: var(--cg-fg, #ece8df);
  --gm-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --gm-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --gm-card: var(--cg-card, #1b1b18);
  --gm-soft: rgba(236, 232, 223, 0.06);
  container-type: inline-size;
  background: var(--gm-bg);
  color: var(--gm-fg);
}

.gallery-masonry[data-theme='light'] {
  --gm-bg: var(--cg-bg, #f4f2ef);
  --gm-fg: var(--cg-fg, #151515);
  --gm-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --gm-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --gm-card: var(--cg-card, #ffffff);
  --gm-soft: rgba(18, 18, 16, 0.05);
}

.gallery-masonry__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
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
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--gm-muted);
}

.gallery-masonry__title {
  margin: 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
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
  border-radius: 999px;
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
  color: var(--cg-ink, #121210);
}

.gallery-masonry__filter:focus-visible {
  outline: 2px solid var(--cg-focus,var(--gm-fg));
  outline-offset: 2px;
}

.gallery-masonry__count {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  opacity: 0.7;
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
  border-radius: 18px;
  background: var(--gm-card);
  color: var(--cg-paper, #ece8df);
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
  left: 10px;
  right: 10px;
  bottom: 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--cg-ink, #121210);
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

.gallery-masonry__caption-title {
  font-size: 15px;
  font-weight: 600;
}

.gallery-masonry__caption-cat {
  color: rgba(236, 232, 223, 0.6);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.gallery-masonry__dialog {
  width: min(1000px, 100vw - 32px);
  max-width: none;
  max-height: calc(100vh - 32px);
  padding: 0;
  border: 1px solid var(--gm-line);
  border-radius: 24px;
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
  .gallery-masonry__view {
    animation: none;
  }

  .gallery-masonry__art,
  .gallery-masonry__img,
  .gallery-masonry__caption {
    transition: none;
  }
}
`;export{e as default};