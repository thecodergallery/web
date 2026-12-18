var e=`.wordmark-footer {\r
  --wf-bg: var(--cg-bg, #14284a);\r
  --wf-fg: var(--cg-fg, #fffaee);\r
  --wf-muted: var(--cg-muted, rgba(236, 232, 223, 0.6));\r
  --wf-line: var(--cg-border, rgba(236, 232, 223, 0.12));\r
  container-type: inline-size;\r
  overflow: hidden;\r
  background: var(--wf-bg);\r
  color: var(--wf-fg);\r
}\r
\r
.wordmark-footer[data-theme='light'] {\r
  --wf-bg: var(--cg-bg, #f4f1ea);\r
  --wf-fg: var(--cg-fg, #121210);\r
  --wf-muted: var(--cg-muted, rgba(18, 18, 16, 0.6));\r
  --wf-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
}\r
\r
.wordmark-footer__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(56px, 8cqi, 100px) clamp(20px, 5cqi, 56px) 0;\r
}\r
\r
.wordmark-footer__top {\r
  display: grid;\r
  gap: 44px;\r
}\r
\r
@container (min-width: 720px) {\r
  .wordmark-footer__top {\r
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);\r
  }\r
}\r
\r
.wordmark-footer__tagline {\r
  max-width: 22em;\r
  margin: 0;\r
  font-size: clamp(1.25rem, 2.2cqi, 1.625rem);\r
  font-weight: 500;\r
  line-height: 1.35;\r
  letter-spacing: -0.015em;\r
  text-wrap: balance;\r
}\r
\r
.wordmark-footer__cols {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));\r
  gap: 32px 24px;\r
}\r
\r
.wordmark-footer__col-title {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--wf-muted);\r
}\r
\r
.wordmark-footer__col ul {\r
  display: grid;\r
  gap: 10px;\r
  margin: 16px 0 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.wordmark-footer a {\r
  color: inherit;\r
  font-size: 15px;\r
  text-decoration: none;\r
  transition: color 0.2s;\r
}\r
\r
.wordmark-footer a:hover {\r
  color: var(--wf-accent);\r
}\r
\r
.wordmark-footer a:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--wf-fg));\r
  outline-offset: 3px;\r
  border-radius: 3px;\r
}\r
\r
.wordmark-footer__bottom {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: space-between;\r
  gap: 12px 24px;\r
  margin-top: clamp(44px, 6cqi, 72px);\r
  padding-top: 22px;\r
  border-top: 1px solid var(--wf-line);\r
  color: var(--wf-muted);\r
  font-size: 13px;\r
}\r
\r
.wordmark-footer__links {\r
  display: flex;\r
  gap: 20px;\r
}\r
\r
.wordmark-footer__links a {\r
  font-size: 13px;\r
}\r
\r
/* the giant word: JS sets the exact size, this is the first guess */\r
.wordmark-footer__word {\r
  margin: clamp(12px, 2cqi, 28px) clamp(12px, 2.5cqi, 36px) 0;\r
  font-size: calc((100cqi - 5cqi) / (var(--wf-n) * 0.58));\r
  font-weight: 700;\r
  line-height: 0.78;\r
  letter-spacing: -0.055em;\r
  white-space: nowrap;\r
  user-select: none;\r
  touch-action: pan-y;\r
}\r
\r
.wordmark-footer__ink {\r
  display: inline-flex;\r
  padding-top: 0.14em;\r
}\r
\r
.wordmark-footer__word [data-wf-letter] {\r
  display: inline-block;\r
  color: color-mix(in srgb, var(--wf-accent) var(--wf-t, 0%), var(--wf-fg));\r
  transform: translateY(calc(var(--wf-up, 0) * -1em));\r
  will-change: transform;\r
}\r
`;export{e as default};