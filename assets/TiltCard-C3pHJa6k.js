var e=`.tilt-card-wrap {\r
  perspective: 900px;\r
  display: inline-block;\r
}\r
\r
.tilt-card {\r
  --tilt-x: 0deg;\r
  --tilt-y: 0deg;\r
  --tilt-scale: 1;\r
  position: relative;\r
  transform-style: preserve-3d;\r
  transform: rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) scale(var(--tilt-scale));\r
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
  border-radius: 20px;\r
  will-change: transform;\r
}\r
\r
.tilt-card.is-active {\r
  transition: transform 0.12s ease-out;\r
}\r
\r
.tilt-card .tilt-pop {\r
  transform: translateZ(40px);\r
}\r
\r
.tilt-card__glare {\r
  position: absolute;\r
  inset: 0;\r
  border-radius: inherit;\r
  pointer-events: none;\r
  background: radial-gradient(\r
    circle at var(--glare-x, 50%) var(--glare-y, 50%),\r
    rgba(255, 255, 255, var(--glare-opacity)),\r
    transparent 55%\r
  );\r
  mix-blend-mode: overlay;\r
  opacity: 0;\r
  transition: opacity 0.4s;\r
}\r
\r
.tilt-card.is-active .tilt-card__glare {\r
  opacity: 1;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .tilt-card {\r
    transform: none !important;\r
  }\r
}\r
`;export{e as default};