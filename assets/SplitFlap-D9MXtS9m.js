var e=`.split-flap {\r
  display: inline-block;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-weight: 600;\r
  line-height: 1;\r
}\r
\r
.split-flap__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
}\r
\r
.split-flap__board {\r
  display: inline-flex;\r
  gap: 0.08em;\r
}\r
\r
.split-flap__tile {\r
  position: relative;\r
  display: inline-block;\r
  width: 0.82em;\r
  height: 1.22em;\r
  perspective: 3em;\r
}\r
\r
/* a 1px seam across the middle, like the hinge on a real board */\r
.split-flap__tile::after {\r
  content: '';\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  top: 50%;\r
  height: 1px;\r
  margin-top: -0.5px;\r
  background: rgba(0, 0, 0, 0.55);\r
  z-index: 3;\r
}\r
\r
.split-flap__half {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  height: 50%;\r
  overflow: hidden;\r
  background: var(--sf-tile);\r
  color: var(--sf-text);\r
  backface-visibility: hidden;\r
}\r
\r
.split-flap__half--top {\r
  top: 0;\r
  border-radius: 0.09em 0.09em 0 0;\r
  transform-origin: 50% 100%;\r
}\r
\r
.split-flap__half--bottom {\r
  bottom: 0;\r
  border-radius: 0 0 0.09em 0.09em;\r
  transform-origin: 50% 0;\r
}\r
\r
.split-flap__glyph {\r
  position: absolute;\r
  left: 0;\r
  right: 0;\r
  height: 1.22em;\r
  line-height: 1.22em;\r
  text-align: center;\r
  white-space: pre;\r
}\r
\r
.split-flap__half--bottom .split-flap__glyph {\r
  top: -0.61em;\r
}\r
\r
.split-flap__leaf {\r
  z-index: 2;\r
}\r
\r
.split-flap__leaf--top {\r
  animation: split-flap-fall calc(var(--sf-step) / 2) ease-in both;\r
}\r
\r
.split-flap__leaf--bottom {\r
  transform: rotateX(90deg);\r
  animation: split-flap-land calc(var(--sf-step) / 2) ease-out calc(var(--sf-step) / 2) both;\r
}\r
\r
@keyframes split-flap-fall {\r
  from {\r
    transform: rotateX(0deg);\r
  }\r
  to {\r
    transform: rotateX(-90deg);\r
  }\r
}\r
\r
@keyframes split-flap-land {\r
  from {\r
    transform: rotateX(90deg);\r
  }\r
  to {\r
    transform: rotateX(0deg);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .split-flap__leaf {\r
    display: none;\r
  }\r
}\r
`;export{e as default};