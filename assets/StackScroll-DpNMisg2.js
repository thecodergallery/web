var e=`.stack-scroll {\r
  display: flex;\r
  flex-direction: column;\r
  gap: var(--ss-gap);\r
}\r
\r
.stack-scroll__item {\r
  position: sticky;\r
}\r
\r
.stack-scroll__card {\r
  --ss-scale: 1;\r
  --ss-dim: 1;\r
  border-radius: 22px;\r
  overflow: hidden;\r
  transform: scale(var(--ss-scale));\r
  transform-origin: 50% 0;\r
  filter: brightness(var(--ss-dim));\r
  box-shadow: 0 -12px 40px -24px rgba(0, 0, 0, 0.5);\r
  will-change: transform;\r
}\r
`;export{e as default};