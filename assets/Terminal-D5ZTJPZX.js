var e=`.terminal {\r
  --term-bg: var(--cg-bg, #1b1b18);\r
  --term-text: var(--cg-fg, #ece8df);\r
  width: 100%;\r
  max-width: 640px;\r
  overflow: hidden;\r
  border: 1px solid rgba(236, 232, 223, 0.12);\r
  border-radius: 14px;\r
  background: var(--term-bg);\r
  color: var(--term-text);\r
  box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.6);\r
  text-align: left;\r
}\r
\r
.terminal__bar {\r
  position: relative;\r
  display: flex;\r
  align-items: center;\r
  height: 38px;\r
  padding: 0 14px;\r
  border-bottom: 1px solid rgba(236, 232, 223, 0.08);\r
}\r
\r
.terminal__dots {\r
  display: flex;\r
  gap: 7px;\r
}\r
\r
.terminal__dots i {\r
  width: 11px;\r
  height: 11px;\r
  border-radius: 50%;\r
  background: rgba(236, 232, 223, 0.16);\r
}\r
\r
.terminal__title {\r
  position: absolute;\r
  left: 50%;\r
  transform: translateX(-50%);\r
  font: 500 12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  letter-spacing: 0.04em;\r
  opacity: 0.75;\r
}\r
\r
.terminal__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  margin: 0;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: pre;\r
}\r
\r
.terminal__body {\r
  padding: 18px 20px 22px;\r
  font: 13.5px/1.75 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
}\r
\r
.terminal__line {\r
  display: flex;\r
  gap: 0.7em;\r
  min-height: 1.75em;\r
  white-space: pre-wrap;\r
  word-break: break-word;\r
}\r
\r
/* lines not reached yet keep their space, so nothing jumps */\r
.terminal__line[data-hidden] {\r
  visibility: hidden;\r
}\r
\r
.terminal__line--out {\r
  opacity: 0.78;\r
}\r
\r
.terminal__line--dim {\r
  opacity: 0.72;\r
}\r
\r
.terminal__prompt,\r
.terminal__tick,\r
.terminal__line--ok {\r
  color: var(--cg-accent-text,color-mix(in srgb,var(--cg-fg,#ece8df) 68%,var(--term-accent)));\r
}\r
\r
.terminal__caret {\r
  display: inline-block;\r
  align-self: center;\r
  width: 0.6em;\r
  height: 1.2em;\r
  margin-left: -0.55em;\r
  background: currentColor;\r
  opacity: 0.85;\r
  animation: terminal-blink 1s steps(1) infinite;\r
}\r
\r
@keyframes terminal-blink {\r
  50% {\r
    opacity: 0;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .terminal__caret {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};