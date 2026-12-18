var e=`.tactile-keys {\r
  display: inline-flex;\r
  flex-wrap: wrap;\r
  gap: var(--tk-gap);\r
  padding-bottom: var(--tk-depth);\r
}\r
\r
.tactile-keys__key {\r
  position: relative;\r
  height: var(--tk-size);\r
  padding: 0;\r
  border: 0;\r
  border-radius: calc(var(--tk-size) * 0.2);\r
  background: linear-gradient(150deg, #ffffff44, #00000017 64%, #ffffff44), var(--tk-color);\r
  color: var(--tk-text);\r
  font: inherit;\r
  font-size: calc(var(--tk-size) * 0.34);\r
  font-weight: 600;\r
  cursor: pointer;\r
  touch-action: manipulation;\r
  -webkit-tap-highlight-color: transparent;\r
  /* side wall, then a soft drop shadow */\r
  box-shadow:\r
    inset 0 2px 2px #ffffffaf, inset 0 -2px 3px #0000001e, 0 var(--tk-depth) 0 var(--tk-side),\r
    0 calc(var(--tk-depth) + 4px) 14px rgba(0, 0, 0, 0.28);\r
  transform: translateY(0);\r
  transition:\r
    transform 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4),\r
    box-shadow 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4);\r
}\r
\r
/* the dished top of the cap */\r
.tactile-keys__key::before {\r
  content: '';\r
  position: absolute;\r
  inset: 6% 9% 12%;\r
  background: linear-gradient(155deg, #0000000b, #ffffff38), var(--tk-color);\r
  border-radius: calc(var(--tk-size) * 0.14);\r
  box-shadow:\r
    inset 0 1px 0 rgba(255, 255, 255, 0.45),\r
    inset 0 -1px 0 rgba(0, 0, 0, 0.08);\r
  pointer-events: none;\r
}\r
\r
.tactile-keys__key[data-down] {\r
  transform: translateY(calc(var(--tk-depth) - 1px));\r
  box-shadow:\r
    0 1px 0 var(--tk-side),\r
    0 2px 5px rgba(0, 0, 0, 0.25);\r
  transition-duration: 40ms;\r
}\r
\r
.tactile-keys__key:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--cg-fg,CanvasText));\r
  outline-offset: calc(var(--tk-depth) + 3px);\r
}\r
\r
.tactile-keys__cap {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  height: 100%;\r
  user-select: none;\r
  transform: translateY(-3%);\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .tactile-keys__key {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};