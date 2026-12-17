var e=`.border-beam {\r
  position: relative;\r
  overflow: hidden;\r
  isolation: isolate;\r
  padding: var(--bb-width);\r
  border-radius: var(--bb-radius);\r
  background: rgba(255, 255, 255, 0.08);\r
}\r
\r
/* a big rotating conic gradient, clipped to the border by the content box */\r
.border-beam__spin {\r
  position: absolute;\r
  z-index: -1;\r
  top: 50%;\r
  left: 50%;\r
  width: 200%;\r
  aspect-ratio: 1;\r
  translate: -50% -50%;\r
  background: conic-gradient(\r
    from 0deg,\r
    transparent 0deg 250deg,\r
    var(--bb-c1) 300deg,\r
    var(--bb-c2) 345deg,\r
    transparent 360deg\r
  );\r
  animation: border-beam-spin var(--bb-duration) linear infinite;\r
}\r
\r
.border-beam__content {\r
  position: relative;\r
  height: 100%;\r
  border-radius: calc(var(--bb-radius) - var(--bb-width));\r
  background: #12171d;\r
}\r
\r
@keyframes border-beam-spin {\r
  to {\r
    rotate: 360deg;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .border-beam__spin {\r
    animation: none;\r
  }\r
}\r
`;export{e as default};