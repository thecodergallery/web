var e=`.glyph-hero {\r
  --gh-bg: var(--cg-bg, #121210);\r
  --gh-fg: var(--cg-fg, #ece8df);\r
  --gh-muted: var(--cg-muted, rgba(236, 232, 223, 0.64));\r
  --gh-line: var(--cg-border, rgba(236, 232, 223, 0.16));\r
  --gh-field: #1b1b18;\r
  --gh-glyph: var(--gh-accent);\r
  container-type: inline-size;\r
  position: relative;\r
  isolation: isolate;\r
  display: flex;\r
  align-items: center;\r
  min-height: var(--gh-h, 100svh);\r
  overflow: hidden;\r
  background: var(--gh-bg);\r
  color: var(--gh-fg);\r
}\r
\r
.glyph-hero[data-theme='light'] {\r
  --gh-bg: var(--cg-bg, #ffe5f2);\r
  --gh-fg: var(--cg-fg, #430d37);\r
  --gh-muted: var(--cg-muted, rgba(18, 18, 16, 0.64));\r
  --gh-line: var(--cg-border, rgba(18, 18, 16, 0.16));\r
  --gh-field: #ffffff;\r
  --gh-glyph: var(--cg-ink, #121210);\r
}\r
\r
.glyph-hero__canvas {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  width: 100%;\r
  height: 100%;\r
  pointer-events: none;\r
}\r
\r
.glyph-hero__inner {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  width: 100%;\r
  max-width: 860px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 10cqi, 128px) clamp(20px, 6cqi, 48px);\r
  text-align: center;\r
}\r
\r
.glyph-hero__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 6px 14px 6px 10px;\r
  border: 1px solid var(--gh-line);\r
  border-radius: 999px;\r
  background: var(--gh-bg);\r
  color: var(--gh-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
\r
.glyph-hero__dot {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--gh-accent);\r
}\r
\r
.glyph-hero__title {\r
  margin: 26px 0 0;\r
  font-size: clamp(2.75rem, 8.4cqi, 6rem);\r
  font-weight: 600;\r
  line-height: 0.96;\r
  letter-spacing: -0.045em;\r
  text-wrap: balance;\r
}\r
\r
.glyph-hero__text {\r
  max-width: 32em;\r
  margin: 24px 0 0;\r
  color: var(--gh-muted);\r
  font-size: clamp(1rem, 1.7cqi, 1.1875rem);\r
  line-height: 1.55;\r
  text-wrap: balance;\r
}\r
\r
.glyph-hero__form {\r
  display: flex;\r
  gap: 6px;\r
  width: 100%;\r
  max-width: 460px;\r
  margin-top: 36px;\r
  padding: 6px;\r
  border: 1px solid var(--gh-line);\r
  border-radius: 999px;\r
  background: var(--gh-field);\r
  transition: border-color 0.2s;\r
}\r
\r
.glyph-hero__form:focus-within {\r
  outline: 2px solid var(--cg-focus,var(--gh-fg));\r
  outline-offset: 2px;\r
  border-color: var(--cg-focus,var(--gh-fg));\r
}\r
\r
.glyph-hero__input {\r
  flex: 1;\r
  min-width: 0;\r
  padding: 0 16px;\r
  border: 0;\r
  outline: 0;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 15px;\r
}\r
\r
.glyph-hero__input::placeholder {\r
  color: var(--gh-muted);\r
}\r
\r
.glyph-hero__btn {\r
  flex: none;\r
  height: 46px;\r
  padding: 0 22px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--gh-fg);\r
  color: var(--gh-bg);\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.glyph-hero__btn:hover {\r
  background: var(--gh-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.glyph-hero__btn:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--gh-fg));\r
  outline-offset: 2px;\r
}\r
\r
/* narrow screens: the field and the button stack */\r
@container (max-width: 479px) {\r
  .glyph-hero__form {\r
    flex-direction: column;\r
    border-radius: 22px;\r
  }\r
  .glyph-hero__input {\r
    height: 46px;\r
  }\r
}\r
\r
.glyph-hero__note {\r
  margin: 16px 0 0;\r
  color: var(--gh-muted);\r
  font-size: 13px;\r
}\r
\r
.glyph-hero__done {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  margin: 36px 0 0;\r
  padding: 14px 22px;\r
  border-radius: 999px;\r
  background: var(--gh-field);\r
  font-size: 15px;\r
  animation: glyph-hero-in 0.4s ease both;\r
}\r
\r
.glyph-hero__tick {\r
  display: grid;\r
  place-items: center;\r
  width: 24px;\r
  height: 24px;\r
  border-radius: 50%;\r
  background: var(--gh-accent);\r
  color: var(--cg-ink, #121210);\r
  font-size: 13px;\r
}\r
\r
@keyframes glyph-hero-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(6px);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .glyph-hero__done {\r
    animation: none;\r
  }\r
}\r
\r
.glyph-hero[data-theme='light'] {--gh-glyph: #B40065; background-image: var(--cg-decoration, radial-gradient(ellipse at center,#fff9f8,transparent 70%));}\r
.glyph-hero h1 {font-family: Georgia,serif; font-style: italic; font-weight: 500; letter-spacing: -.065em;}\r
`;export{e as default};