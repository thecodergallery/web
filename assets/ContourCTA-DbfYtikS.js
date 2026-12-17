var e=`/* dark theme: an accent card with ink lines; light theme: an ink card with accent lines */\r
.contour-cta {\r
  --cc-bg: var(--cg-bg, #151b12);\r
  --cc-card: var(--cg-card, var(--cc-accent));\r
  --cc-ink: var(--cg-ink, #121210);\r
  --cc-lines: var(--cg-ink, #121210);\r
  container-type: inline-size;\r
  /* % resolves against the parent width; cqi here would read an outer container */\r
  padding: clamp(16px, 4%, 48px);\r
  background: var(--cc-bg);\r
}\r
\r
.contour-cta[data-theme='light'] {\r
  --cc-bg: var(--cg-bg, #f4f1ea);\r
  --cc-card: var(--cg-card, #121210);\r
  --cc-ink: var(--cg-paper, #ece8df);\r
  --cc-lines: var(--cc-accent);\r
}\r
\r
.contour-cta__card {\r
  position: relative;\r
  isolation: isolate;\r
  display: grid;\r
  gap: 36px;\r
  align-content: center;\r
  max-width: 1240px;\r
  min-height: clamp(360px, 42cqi, 500px);\r
  margin: 0 auto;\r
  padding: clamp(32px, 7cqi, 88px);\r
  overflow: hidden;\r
  border-radius: clamp(20px, 3cqi, 32px);\r
  background: var(--cc-card);\r
  color: var(--cc-ink);\r
}\r
\r
@container (min-width: 760px) {\r
  .contour-cta__card {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
    align-items: end;\r
  }\r
}\r
\r
.contour-cta__canvas {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  width: 100%;\r
  height: 100%;\r
  pointer-events: none;\r
}\r
\r
.contour-cta__eyebrow {\r
  display: inline-block;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  opacity: 0.7;\r
}\r
\r
.contour-cta__title {\r
  max-width: 12ch;\r
  margin: 18px 0 0;\r
  font-size: clamp(2.5rem, 7.4cqi, 5.5rem);\r
  font-weight: 600;\r
  line-height: 0.95;\r
  letter-spacing: -0.045em;\r
  text-wrap: balance;\r
}\r
\r
.contour-cta__text {\r
  max-width: 30em;\r
  margin: 22px 0 0;\r
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);\r
  line-height: 1.55;\r
  opacity: 0.78;\r
}\r
\r
.contour-cta__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 12px;\r
}\r
\r
.contour-cta__btn {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 54px;\r
  padding: 0 26px;\r
  border: 1px solid transparent;\r
  border-radius: 999px;\r
  color: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  text-decoration: none;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.contour-cta__btn--primary {\r
  background: var(--cc-ink);\r
  color: var(--cc-card);\r
}\r
\r
.contour-cta__btn--primary:hover {\r
  border-color: var(--cc-ink);\r
  background: var(--cc-card);\r
  color: var(--cc-ink);\r
}\r
\r
.contour-cta__btn--ghost {\r
  border-color: currentColor;\r
  background: var(--cc-card);\r
}\r
\r
.contour-cta__btn--ghost:hover {\r
  background: var(--cc-ink);\r
  color: var(--cc-card);\r
}\r
\r
.contour-cta__btn:focus-visible {\r
  outline: 2px solid var(--cc-ink);\r
  outline-offset: 3px;\r
}\r
\r
.contour-cta__arrow {\r
  transition: transform 0.25s;\r
}\r
\r
.contour-cta__btn:hover .contour-cta__arrow {\r
  transform: translateX(3px);\r
}\r
\r
/* when the page sets --cg-card, text and lines follow the shared tokens so they stay readable */\r
.contour-cta__card[data-cc-shared] {\r
  --cc-ink: var(--cg-card-fg, var(--cg-fg, #121210));\r
  --cc-lines: var(--cc-accent);\r
}\r
`;export{e as default};