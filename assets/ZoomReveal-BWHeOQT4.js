var e=`.zoom-reveal {\r
  position: relative;\r
  width: 100%;\r
}\r
\r
.zoom-reveal__stage {\r
  --zr-x: 36%;\r
  --zr-y: 36%;\r
  --zr-r: 24px;\r
  --zr-gap: 14%;\r
  --zr-shift: 0px;\r
  --zr-p: 0;\r
  position: sticky;\r
  top: 0;\r
  height: 100vh;\r
  overflow: hidden;\r
  /* the words size to the scene, not the viewport, so they fit any box */\r
  container-type: inline-size;\r
}\r
\r
.zoom-reveal__words {\r
  position: absolute;\r
  inset: 0;\r
  display: flex;\r
  align-items: center;\r
  pointer-events: none;\r
}\r
\r
.zoom-reveal__word {\r
  position: absolute;\r
  font-size: clamp(1.5rem, 9cqi, 6rem);\r
  font-weight: 600;\r
  letter-spacing: -0.03em;\r
  line-height: 1;\r
  white-space: nowrap;\r
  opacity: calc(1 - var(--zr-p) * 1.4);\r
}\r
\r
.zoom-reveal__word--left {\r
  right: calc(50% + var(--zr-gap) + 0.3em);\r
  transform: translateX(calc(var(--zr-shift) * -1));\r
}\r
\r
.zoom-reveal__word--right {\r
  left: calc(50% + var(--zr-gap) + 0.3em);\r
  transform: translateX(var(--zr-shift));\r
}\r
\r
.zoom-reveal__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
}\r
\r
/* the window: full size, clipped down to a small rounded rectangle */\r
.zoom-reveal__window {\r
  position: absolute;\r
  inset: 0;\r
  clip-path: inset(var(--zr-y) var(--zr-x) round var(--zr-r));\r
}\r
`;export{e as default};