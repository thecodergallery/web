var e=`.aurora {\r
  position: relative;\r
  width: 100%;\r
  height: 100%;\r
  overflow: hidden;\r
  isolation: isolate;\r
}\r
\r
.aurora__layer {\r
  position: absolute;\r
  inset: -20%;\r
  z-index: -1;\r
  filter: blur(var(--aurora-blur, 80px));\r
  opacity: var(--aurora-opacity, 0.65);\r
  pointer-events: none;\r
}\r
\r
.aurora__blob {\r
  position: absolute;\r
  width: 55%;\r
  aspect-ratio: 1;\r
  border-radius: 50%;\r
  mix-blend-mode: screen;\r
  animation-timing-function: ease-in-out;\r
  animation-iteration-count: infinite;\r
  animation-direction: alternate;\r
}\r
\r
.aurora__blob--1 {\r
  top: 5%;\r
  left: 5%;\r
  animation-name: aurora-drift-1;\r
}\r
\r
.aurora__blob--2 {\r
  top: 15%;\r
  right: 0%;\r
  animation-name: aurora-drift-2;\r
}\r
\r
.aurora__blob--3 {\r
  bottom: 0%;\r
  left: 25%;\r
  animation-name: aurora-drift-3;\r
}\r
\r
.aurora__content {\r
  position: relative;\r
  height: 100%;\r
}\r
\r
@keyframes aurora-drift-1 {\r
  0% { transform: translate(0, 0) scale(1); }\r
  50% { transform: translate(25%, 15%) scale(1.15); }\r
  100% { transform: translate(10%, 30%) scale(0.9); }\r
}\r
\r
@keyframes aurora-drift-2 {\r
  0% { transform: translate(0, 0) scale(1.1); }\r
  50% { transform: translate(-30%, 10%) scale(0.9); }\r
  100% { transform: translate(-10%, 25%) scale(1.2); }\r
}\r
\r
@keyframes aurora-drift-3 {\r
  0% { transform: translate(0, 0) scale(0.95); }\r
  50% { transform: translate(20%, -25%) scale(1.2); }\r
  100% { transform: translate(-20%, -10%) scale(1); }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .aurora__blob {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};