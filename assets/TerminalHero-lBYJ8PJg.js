var e=`.terminal-hero {\r
  --th-bg: var(--cg-bg, #071611);\r
  --th-fg: var(--cg-fg, #eefff7);\r
  --th-muted: var(--cg-muted, rgba(236, 232, 223, 0.64));\r
  --th-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --th-term: #1b1b18;\r
  container-type: inline-size;\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  min-height: var(--th-h, 100svh);\r
  overflow: hidden;\r
  background: var(--th-bg);\r
  color: var(--th-fg);\r
}\r
\r
.terminal-hero[data-theme='light'] {\r
  --th-bg: var(--cg-bg, #f4f1ea);\r
  --th-fg: var(--cg-fg, #121210);\r
  --th-muted: var(--cg-muted, rgba(18, 18, 16, 0.64));\r
  --th-line: var(--cg-border, rgba(18, 18, 16, 0.14));\r
  --th-term: #161614;\r
}\r
\r
.terminal-hero__inner {\r
  display: grid;\r
  gap: clamp(44px, 7cqi, 80px);\r
  align-items: center;\r
  width: 100%;\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(56px, 9cqi, 120px) clamp(20px, 6cqi, 72px);\r
}\r
\r
@container (min-width: 760px) {\r
  .terminal-hero__inner {\r
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);\r
  }\r
}\r
\r
.terminal-hero__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 6px 14px 6px 10px;\r
  border: 1px solid var(--th-line);\r
  border-radius: 999px;\r
  color: var(--th-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
\r
.terminal-hero__dot {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--th-accent);\r
}\r
\r
.terminal-hero__title {\r
  margin: 26px 0 0;\r
  font-size: clamp(2.5rem, 7.2cqi, 4.9rem);\r
  font-weight: 600;\r
  line-height: 0.98;\r
  letter-spacing: -0.04em;\r
  text-wrap: balance;\r
}\r
\r
.terminal-hero__text {\r
  max-width: 34em;\r
  margin: 22px 0 0;\r
  color: var(--th-muted);\r
  font-size: clamp(1rem, 1.7cqi, 1.1875rem);\r
  line-height: 1.55;\r
}\r
\r
.terminal-hero__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 12px;\r
  margin-top: 34px;\r
}\r
\r
.terminal-hero__btn {\r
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
.terminal-hero__btn--primary {\r
  background: var(--th-fg);\r
  color: var(--th-bg);\r
}\r
\r
.terminal-hero__btn--primary:hover {\r
  background: var(--th-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.terminal-hero__btn--ghost {\r
  border-color: var(--th-line);\r
}\r
\r
.terminal-hero__btn--ghost:hover {\r
  border-color: var(--th-fg);\r
}\r
\r
.terminal-hero__btn:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--th-fg));\r
  outline-offset: 3px;\r
}\r
\r
.terminal-hero__arrow {\r
  transition: transform 0.25s;\r
}\r
\r
.terminal-hero__btn:hover .terminal-hero__arrow {\r
  transform: translateX(3px);\r
}\r
\r
.terminal-hero__note {\r
  margin: 22px 0 0;\r
  color: var(--th-muted);\r
  font-size: 13px;\r
}\r
\r
/* the terminal sits on a flat accent plate, offset like a printed shadow */\r
.terminal-hero__stage {\r
  position: relative;\r
  padding: 0 16px 16px 0;\r
}\r
\r
.terminal-hero__stage::before {\r
  content: '';\r
  position: absolute;\r
  inset: 16px 0 0 16px;\r
  border-radius: 18px;\r
  background: var(--th-accent);\r
}\r
\r
.terminal-hero__term {\r
  position: relative;\r
  overflow: hidden;\r
  border: 1px solid rgba(236, 232, 223, 0.1);\r
  border-radius: 18px;\r
  background: var(--th-term);\r
  color: var(--cg-paper, #ece8df);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: clamp(12.5px, 1.5cqi, 14.5px);\r
  text-align: left;\r
}\r
\r
.terminal-hero__bar {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  height: 46px;\r
  padding: 0 18px;\r
  border-bottom: 1px solid rgba(236, 232, 223, 0.08);\r
}\r
\r
.terminal-hero__lights {\r
  display: flex;\r
  gap: 8px;\r
}\r
\r
.terminal-hero__lights i {\r
  width: 11px;\r
  height: 11px;\r
  border-radius: 50%;\r
  background: rgba(236, 232, 223, 0.18);\r
}\r
\r
.terminal-hero__name {\r
  position: absolute;\r
  left: 50%;\r
  transform: translateX(-50%);\r
  color: rgba(236, 232, 223, 0.45);\r
  font-size: 12px;\r
}\r
\r
.terminal-hero__body {\r
  padding: 22px 24px 28px;\r
  line-height: 1.95;\r
}\r
\r
.terminal-hero__line {\r
  display: flex;\r
  gap: 0.75em;\r
  min-height: 1.95em;\r
  overflow-wrap: anywhere;\r
  animation: terminal-hero-in 0.35s ease both;\r
}\r
\r
.terminal-hero__line[data-hidden] {\r
  visibility: hidden;\r
  animation: none;\r
}\r
\r
.terminal-hero__line--out {\r
  opacity: 0.72;\r
}\r
\r
.terminal-hero__line--dim {\r
  opacity: 0.42;\r
}\r
\r
.terminal-hero__prompt,\r
.terminal-hero__line--ok {\r
  color: var(--th-accent);\r
}\r
\r
.terminal-hero__caret {\r
  display: inline-block;\r
  width: 0.55em;\r
  height: 1.15em;\r
  margin: auto 0 auto -0.6em;\r
  background: var(--th-accent);\r
  animation: terminal-hero-blink 1s steps(1) infinite;\r
}\r
\r
.terminal-hero__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
}\r
\r
@keyframes terminal-hero-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(4px);\r
  }\r
}\r
\r
@keyframes terminal-hero-blink {\r
  50% {\r
    opacity: 0;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .terminal-hero__line,\r
  .terminal-hero__caret {\r
    animation: none;\r
  }\r
}\r
\r
.terminal-hero {background-image: var(--cg-decoration, linear-gradient(var(--th-line) 1px, transparent 1px)),var(--cg-decoration, linear-gradient(90deg,var(--th-line) 1px,transparent 1px)); background-size: 56px 56px;}\r
.terminal-hero > div {background: var(--cg-decoration, radial-gradient(ellipse at 32% 50%,var(--th-bg) 13%,transparent 77%));}\r
.terminal-hero h1 {font-family: ui-monospace,monospace; letter-spacing: -.075em; font-weight: 700;}\r
.terminal-hero a {border-radius: 8px;}\r
`;export{e as default};