var e=`.departure-hero {\r
  --dh-bg: var(--cg-bg, #121210);\r
  --dh-fg: var(--cg-fg, #ece8df);\r
  --dh-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --dh-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --dh-tile: var(--cg-card, #262622);\r
  --dh-tile-text: var(--cg-paper, #ece8df);\r
  container-type: inline-size;\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  min-height: var(--dh-h, 100svh);\r
  overflow: hidden;\r
  background: var(--dh-bg);\r
  color: var(--dh-fg);\r
}\r
\r
.departure-hero[data-theme='light'] {\r
  --dh-bg: var(--cg-bg, #ffbe37);\r
  --dh-fg: var(--cg-fg, #191716);\r
  --dh-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --dh-line: var(--cg-border, rgba(18, 18, 16, 0.14));\r
  --dh-tile: var(--cg-card, #1b1b18);\r
  --dh-tile-text: #f4f1ea;\r
}\r
\r
.departure-hero__inner {\r
  width: 100%;\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(56px, 8cqi, 112px) clamp(20px, 6cqi, 72px);\r
}\r
\r
.departure-hero__meta {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  color: var(--dh-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
\r
.departure-hero__rule {\r
  flex: 1;\r
  height: 1px;\r
  background: var(--dh-line);\r
}\r
\r
.departure-hero__status {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
}\r
\r
.departure-hero__dot {\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: var(--dh-accent);\r
  animation: departure-hero-pulse 2.4s ease-in-out infinite;\r
}\r
\r
.departure-hero__time {\r
  min-width: 5ch;\r
  color: var(--dh-fg);\r
  text-align: right;\r
}\r
\r
.departure-hero__title {\r
  margin: clamp(36px, 6cqi, 72px) 0 0;\r
  font-weight: 600;\r
}\r
\r
.departure-hero__lead {\r
  display: block;\r
  color: var(--dh-muted);\r
  font-size: clamp(1.375rem, 3.6cqi, 2.75rem);\r
  font-weight: 500;\r
  letter-spacing: -0.025em;\r
  line-height: 1.1;\r
}\r
\r
/* the board fills the width: tile width 0.82em + gap 0.08em per letter */\r
.departure-hero__board {\r
  display: inline-flex;\r
  gap: 0.08em;\r
  margin-top: 0.22em;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: min(10.5rem, calc((100cqi - clamp(40px, 12cqi, 144px)) / (var(--dh-size) * 0.9)));\r
  line-height: 1;\r
}\r
\r
.departure-hero__tile {\r
  position: relative;\r
  display: inline-block;\r
  width: 0.82em;\r
  height: 1.22em;\r
  perspective: 3em;\r
}\r
\r
.departure-hero__tile::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  top: 50%;\r
  z-index: 3;\r
  height: 2px;\r
  margin-top: -1px;\r
  background: var(--dh-bg);\r
}\r
\r
.departure-hero__half {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  height: 50%;\r
  overflow: hidden;\r
  background: var(--dh-tile);\r
  color: var(--dh-tile-text);\r
  backface-visibility: hidden;\r
}\r
\r
.departure-hero__half--top {\r
  top: 0;\r
  border-radius: 0.07em 0.07em 0 0;\r
  transform-origin: 50% 100%;\r
}\r
\r
.departure-hero__half--bottom {\r
  bottom: 0;\r
  border-radius: 0 0 0.07em 0.07em;\r
  transform-origin: 50% 0;\r
}\r
\r
.departure-hero__glyph {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  height: 1.22em;\r
  line-height: 1.22em;\r
  text-align: center;\r
  white-space: pre;\r
}\r
\r
.departure-hero__half--bottom .departure-hero__glyph {\r
  top: -0.61em;\r
}\r
\r
.departure-hero__leaf {\r
  z-index: 2;\r
}\r
\r
.departure-hero__leaf--top {\r
  animation: departure-hero-fall calc(var(--dh-step) / 2) ease-in both;\r
}\r
\r
.departure-hero__leaf--bottom {\r
  transform: rotateX(90deg);\r
  animation: departure-hero-land calc(var(--dh-step) / 2) ease-out calc(var(--dh-step) / 2) both;\r
}\r
\r
.departure-hero__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
}\r
\r
.departure-hero__foot {\r
  display: grid;\r
  gap: 28px;\r
  margin-top: clamp(36px, 6cqi, 64px);\r
  padding-top: 28px;\r
  border-top: 1px solid var(--dh-line);\r
}\r
\r
@container (min-width: 760px) {\r
  .departure-hero__foot {\r
    grid-template-columns: minmax(0, 1fr) auto;\r
    align-items: end;\r
  }\r
}\r
\r
.departure-hero__text {\r
  max-width: 32em;\r
  margin: 0;\r
  color: var(--dh-muted);\r
  font-size: clamp(1rem, 1.6cqi, 1.1875rem);\r
  line-height: 1.55;\r
}\r
\r
.departure-hero__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 12px;\r
}\r
\r
.departure-hero__btn {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 50px;\r
  padding: 0 24px;\r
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
.departure-hero__btn--primary {\r
  background: var(--dh-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.departure-hero__btn--primary:hover {\r
  background: var(--dh-fg);\r
  color: var(--dh-bg);\r
}\r
\r
.departure-hero__btn--ghost {\r
  border-color: var(--dh-line);\r
}\r
\r
.departure-hero__btn--ghost:hover {\r
  border-color: var(--dh-fg);\r
}\r
\r
.departure-hero__btn:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--dh-fg));\r
  outline-offset: 3px;\r
}\r
\r
.departure-hero__arrow {\r
  transition: transform 0.25s;\r
}\r
\r
.departure-hero__btn:hover .departure-hero__arrow {\r
  transform: translateX(3px);\r
}\r
\r
@keyframes departure-hero-fall {\r
  from {\r
    transform: rotateX(0deg);\r
  }\r
  to {\r
    transform: rotateX(-90deg);\r
  }\r
}\r
\r
@keyframes departure-hero-land {\r
  from {\r
    transform: rotateX(90deg);\r
  }\r
  to {\r
    transform: rotateX(0deg);\r
  }\r
}\r
\r
@keyframes departure-hero-pulse {\r
  50% {\r
    opacity: 0.35;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .departure-hero__leaf {\r
    display: none;\r
  }\r
  .departure-hero__dot {\r
    animation: none;\r
  }\r
}\r
\r
.departure-hero[data-theme='light'] {--dh-tile-text: var(--dh-accent); border-block: 12px solid; border-image: var(--cg-decoration, repeating-linear-gradient(125deg,#161718 0 14px,transparent 14px 28px)) 12;}\r
.departure-hero a {border-radius: 3px; font-family: ui-monospace,monospace;}\r
`;export{e as default};