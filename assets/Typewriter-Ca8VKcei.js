var e=`.typewriter {\r
  white-space: pre-wrap;\r
}\r
\r
/* visible to screen readers only */\r
.typewriter__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  margin: -1px;\r
  padding: 0;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
  border: 0;\r
}\r
\r
.typewriter__caret {\r
  display: inline-block;\r
  margin-left: 0.06em;\r
  vertical-align: baseline;\r
  background: currentColor;\r
  animation: typewriter-blink 1.05s steps(1) infinite;\r
}\r
\r
/* solid while letters are moving, blinking while it waits */\r
.typewriter__caret[data-typing] {\r
  animation: none;\r
}\r
\r
.typewriter__caret--bar {\r
  width: 0.08em;\r
  height: 0.9em;\r
  transform: translateY(0.1em);\r
}\r
\r
.typewriter__caret--block {\r
  width: 0.55em;\r
  height: 0.9em;\r
  transform: translateY(0.1em);\r
  opacity: 0.85;\r
}\r
\r
.typewriter__caret--underscore {\r
  width: 0.55em;\r
  height: 0.08em;\r
}\r
\r
@keyframes typewriter-blink {\r
  50% {\r
    opacity: 0;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .typewriter__caret {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};