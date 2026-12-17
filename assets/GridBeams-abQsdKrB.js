var e=`.grid-beams {\r
  position: relative;\r
  width: 100%;\r
  height: 100%;\r
  overflow: hidden;\r
  isolation: isolate;\r
}\r
\r
.grid-beams__grid {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  background-image:\r
    linear-gradient(to right, var(--gb-line) 1px, transparent 1px),\r
    linear-gradient(to bottom, var(--gb-line) 1px, transparent 1px);\r
  background-size: var(--gb-cell) var(--gb-cell);\r
  -webkit-mask-image: radial-gradient(ellipse at center, #000 45%, transparent 95%);\r
  mask-image: radial-gradient(ellipse at center, #000 45%, transparent 95%);\r
}\r
\r
.grid-beams__beam {\r
  position: absolute;\r
  opacity: 0;\r
  animation-name: grid-beam-x;\r
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);\r
  animation-iteration-count: infinite;\r
}\r
\r
.grid-beams__beam--x {\r
  left: 0;\r
  width: 160px;\r
  height: 1.5px;\r
  background: linear-gradient(90deg, transparent, var(--gb-color));\r
  box-shadow: 0 0 14px 1px var(--gb-color);\r
}\r
\r
.grid-beams__beam--y {\r
  top: 0;\r
  width: 1.5px;\r
  height: 160px;\r
  background: linear-gradient(180deg, transparent, var(--gb-color));\r
  box-shadow: 0 0 14px 1px var(--gb-color);\r
  animation-name: grid-beam-y;\r
}\r
\r
.grid-beams__beam--x.is-reverse {\r
  background: linear-gradient(270deg, transparent, var(--gb-color));\r
  animation-direction: reverse;\r
}\r
\r
.grid-beams__beam--y.is-reverse {\r
  background: linear-gradient(0deg, transparent, var(--gb-color));\r
  animation-direction: reverse;\r
}\r
\r
.grid-beams__content {\r
  position: relative;\r
  height: 100%;\r
}\r
\r
@keyframes grid-beam-x {\r
  0% { transform: translateX(-160px); opacity: 0; }\r
  10% { opacity: 1; }\r
  70% { opacity: 1; }\r
  100% { transform: translateX(var(--gb-w, 1600px)); opacity: 0; }\r
}\r
\r
@keyframes grid-beam-y {\r
  0% { transform: translateY(-160px); opacity: 0; }\r
  10% { opacity: 1; }\r
  70% { opacity: 1; }\r
  100% { transform: translateY(var(--gb-h, 1000px)); opacity: 0; }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .grid-beams__beam {\r
    display: none;\r
  }\r
}\r
`;export{e as default};