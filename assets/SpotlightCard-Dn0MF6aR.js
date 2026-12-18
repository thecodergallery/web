var e=`.spotlight-card {\r
  --spot-x: 50%;\r
  --spot-y: 50%;\r
  position: relative;\r
  overflow: hidden;\r
  isolation: isolate;\r
  border-radius: 20px;\r
  padding: 28px;\r
  background: var(--cg-card, #12171d);\r
  border: 1px solid rgba(255, 255, 255, 0.08);\r
}\r
\r
/* soft glow */\r
.spotlight-card::before {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
  pointer-events: none;\r
  background: radial-gradient(\r
    calc(var(--spot-size) / 2) circle at var(--spot-x) var(--spot-y),\r
    var(--spot-color),\r
    transparent 100%\r
  );\r
  opacity: 0;\r
  transition: opacity 0.4s ease;\r
}\r
\r
/* border highlight */\r
.spotlight-card::after {\r
  content: '';\r
  position: absolute;\r
  inset: 0;\r
  border-radius: inherit;\r
  padding: 1px;\r
  pointer-events: none;\r
  background: radial-gradient(\r
    calc(var(--spot-size) / 3) circle at var(--spot-x) var(--spot-y),\r
    var(--spot-color),\r
    transparent 100%\r
  );\r
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);\r
  -webkit-mask-composite: xor;\r
  mask-composite: exclude;\r
  opacity: 0;\r
  transition: opacity 0.4s ease;\r
  filter: saturate(2) brightness(1.6);\r
}\r
\r
.spotlight-card:hover::before,\r
.spotlight-card:hover::after {\r
  opacity: 1;\r
}\r
`;export{e as default};