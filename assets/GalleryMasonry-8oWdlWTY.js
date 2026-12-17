var e=`.gallery-masonry {\r
  --gm-bg: var(--cg-bg, #121210);\r
  --gm-fg: var(--cg-fg, #ece8df);\r
  --gm-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --gm-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --gm-card: var(--cg-card, #1b1b18);\r
  --gm-soft: rgba(236, 232, 223, 0.06);\r
  container-type: inline-size;\r
  background: var(--gm-bg);\r
  color: var(--gm-fg);\r
}\r
\r
.gallery-masonry[data-theme='light'] {\r
  --gm-bg: var(--cg-bg, #f4f2ef);\r
  --gm-fg: var(--cg-fg, #151515);\r
  --gm-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --gm-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --gm-card: var(--cg-card, #ffffff);\r
  --gm-soft: rgba(18, 18, 16, 0.05);\r
}\r
\r
.gallery-masonry__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.gallery-masonry__head {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 24px;\r
  margin-bottom: clamp(32px, 5cqi, 56px);\r
}\r
\r
.gallery-masonry__intro {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 16px;\r
  max-width: 640px;\r
}\r
\r
.gallery-masonry__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--gm-muted);\r
}\r
\r
.gallery-masonry__title {\r
  margin: 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.gallery-masonry__text {\r
  max-width: 30em;\r
  margin: 0;\r
  color: var(--gm-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.gallery-masonry__filters {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
}\r
\r
.gallery-masonry__filter {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 8px 14px;\r
  border: 1px solid var(--gm-line);\r
  border-radius: 999px;\r
  background: transparent;\r
  color: var(--gm-muted);\r
  font: inherit;\r
  font-size: 14px;\r
  cursor: pointer;\r
  transition:\r
    color 0.2s,\r
    background 0.2s,\r
    border-color 0.2s;\r
}\r
\r
.gallery-masonry__filter:hover {\r
  color: var(--gm-fg);\r
}\r
\r
.gallery-masonry__filter[data-on] {\r
  border-color: var(--gm-accent);\r
  background: var(--gm-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.gallery-masonry__filter:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--gm-fg));\r
  outline-offset: 2px;\r
}\r
\r
.gallery-masonry__count {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  opacity: 0.7;\r
}\r
\r
.gallery-masonry__grid {\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
  column-count: var(--gm-mobile, 2);\r
  column-gap: 14px;\r
}\r
\r
.gallery-masonry__item {\r
  margin-bottom: 14px;\r
  break-inside: avoid;\r
  animation: gallery-masonry-in 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) backwards;\r
  animation-delay: calc(var(--gm-i) * 50ms);\r
}\r
\r
@keyframes gallery-masonry-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(16px) scale(0.98);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.gallery-masonry__tile {\r
  position: relative;\r
  display: block;\r
  width: 100%;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 18px;\r
  background: var(--gm-card);\r
  color: var(--cg-paper, #ece8df);\r
  font: inherit;\r
  text-align: left;\r
  cursor: zoom-in;\r
  overflow: hidden;\r
}\r
\r
.gallery-masonry__tile:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--gm-fg));\r
  outline-offset: 3px;\r
}\r
\r
.gallery-masonry__frame {\r
  display: block;\r
  width: 100%;\r
  overflow: hidden;\r
}\r
\r
.gallery-masonry__art,\r
.gallery-masonry__img {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.gallery-masonry__tile:hover .gallery-masonry__art,\r
.gallery-masonry__tile:hover .gallery-masonry__img {\r
  transform: scale(1.05);\r
}\r
\r
.gallery-masonry__caption {\r
  position: absolute;\r
  left: 10px;\r
  right: 10px;\r
  bottom: 10px;\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  padding: 12px 14px;\r
  border-radius: 12px;\r
  background: var(--cg-ink, #121210);\r
  opacity: 0;\r
  transform: translateY(12px);\r
  transition:\r
    opacity 0.3s,\r
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.gallery-masonry__tile:hover .gallery-masonry__caption,\r
.gallery-masonry__tile:focus-visible .gallery-masonry__caption {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
.gallery-masonry__caption-title {\r
  font-size: 15px;\r
  font-weight: 600;\r
}\r
\r
.gallery-masonry__caption-cat {\r
  color: rgba(236, 232, 223, 0.6);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
}\r
\r
.gallery-masonry__dialog {\r
  width: min(1000px, 100vw - 32px);\r
  max-width: none;\r
  max-height: calc(100vh - 32px);\r
  padding: 0;\r
  border: 1px solid var(--gm-line);\r
  border-radius: 24px;\r
  background: var(--gm-card);\r
  color: var(--gm-fg);\r
  overflow: hidden;\r
}\r
\r
.gallery-masonry__dialog::backdrop {\r
  background: rgba(10, 10, 9, 0.82);\r
}\r
\r
.gallery-masonry__dialog[open] {\r
  animation: gallery-masonry-pop 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
@keyframes gallery-masonry-pop {\r
  from {\r
    opacity: 0;\r
    transform: scale(0.96);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.gallery-masonry__view {\r
  display: flex;\r
  flex-direction: column;\r
  animation: gallery-masonry-fade 0.3s;\r
}\r
\r
@keyframes gallery-masonry-fade {\r
  from {\r
    opacity: 0;\r
  }\r
  to {\r
    opacity: 1;\r
  }\r
}\r
\r
.gallery-masonry__big {\r
  width: 100%;\r
  max-height: calc(100vh - 140px);\r
  overflow: hidden;\r
}\r
\r
.gallery-masonry__bar {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 16px;\r
  padding: 16px 20px;\r
}\r
\r
.gallery-masonry__view-title {\r
  margin: 0;\r
  font-size: 17px;\r
  font-weight: 600;\r
}\r
\r
.gallery-masonry__view-meta {\r
  margin: 2px 0 0;\r
  color: var(--gm-muted);\r
  font-size: 13px;\r
}\r
\r
.gallery-masonry__controls {\r
  display: flex;\r
  gap: 8px;\r
}\r
\r
.gallery-masonry__nav {\r
  display: grid;\r
  place-items: center;\r
  width: 40px;\r
  height: 40px;\r
  border: 1px solid var(--gm-line);\r
  border-radius: 50%;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 15px;\r
  cursor: pointer;\r
  transition: background 0.2s;\r
}\r
\r
.gallery-masonry__nav:hover {\r
  background: var(--gm-soft);\r
}\r
\r
.gallery-masonry__nav:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--gm-fg));\r
  outline-offset: 2px;\r
}\r
\r
@container (min-width: 760px) {\r
  .gallery-masonry__grid {\r
    column-count: var(--gm-desktop, 3);\r
    column-gap: 18px;\r
  }\r
\r
  .gallery-masonry__item {\r
    margin-bottom: 18px;\r
  }\r
\r
  .gallery-masonry__head {\r
    flex-direction: row;\r
    align-items: flex-end;\r
    justify-content: space-between;\r
  }\r
\r
  .gallery-masonry__filters {\r
    justify-content: flex-end;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .gallery-masonry__item,\r
  .gallery-masonry__dialog[open],\r
  .gallery-masonry__view {\r
    animation: none;\r
  }\r
\r
  .gallery-masonry__art,\r
  .gallery-masonry__img,\r
  .gallery-masonry__caption {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};