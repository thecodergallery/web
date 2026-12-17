var e=`.card-stack {\r
  position: relative;\r
  display: grid;\r
  isolation: isolate;\r
}\r
\r
/* every card sits in the same grid cell, so the stack sizes itself to its cards */\r
.card-stack__card {\r
  grid-area: 1 / 1;\r
  border-radius: 20px;\r
  transform-origin: 50% 100%;\r
  transition:\r
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),\r
    opacity 0.35s ease;\r
  box-shadow: 0 24px 48px -28px rgba(0, 0, 0, 0.55);\r
  user-select: none;\r
  will-change: transform;\r
}\r
\r
.card-stack__card[data-top] {\r
  cursor: grab;\r
  touch-action: none;\r
}\r
\r
.card-stack__card[data-moving] {\r
  cursor: grabbing;\r
  transition: none;\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .card-stack__card {\r
    transition: opacity 0.2s ease;\r
  }\r
}\r
`;export{e as default};