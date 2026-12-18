var e=`.mm-grid {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));\r
  gap: 14px;\r
  width: 100%;\r
  max-width: 840px;\r
  margin: auto;\r
}\r
.mm-tile {\r
  position: relative;\r
  isolation: isolate;\r
  overflow: hidden;\r
  aspect-ratio: 4/5;\r
  background: #182332;\r
  border: 0;\r
  padding: 0;\r
  cursor: pointer;\r
  color: white;\r
  text-align: left;\r
  font: inherit;\r
}\r
.mm-photo {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  transition: transform 0.55s;\r
}\r
.mm-caption {\r
  position: absolute;\r
  inset: auto 0 0;\r
  padding: 75px 18px 20px;\r
  background: linear-gradient(transparent, #080f19ed);\r
  font-size: 24px;\r
  font-weight: 600;\r
  line-height: 1.2;\r
  letter-spacing: -0.03em;\r
}\r
.mm-label {\r
  display: block;\r
  text-transform: uppercase;\r
  font: 600 11px/2 monospace;\r
  letter-spacing: 0.15em;\r
}\r
.mm-panel {\r
  position: fixed;\r
  inset: 0;\r
  margin: auto;\r
  width: min(92vw, 490px);\r
  max-height: 90dvh;\r
  overflow: auto;\r
  overscroll-behavior: contain;\r
  transform-origin: top left;\r
  border: 0;\r
  padding: 0;\r
  background: #fffaf1;\r
  color: #182332;\r
  text-align: left;\r
}\r
.mm-hero {\r
  display: block;\r
  width: 100%;\r
  height: min(45dvh, 360px);\r
  object-fit: cover;\r
}\r
.mm-plus {\r
  position: absolute;\r
  right: 14px;\r
  top: 14px;\r
  display: grid;\r
  place-items: center;\r
  border-radius: 50%;\r
  width: 38px;\r
  height: 38px;\r
  color: white;\r
  background: #10182299;\r
  border: 1px solid #ffffff66;\r
  font: 24px/1 sans-serif;\r
  cursor: pointer;\r
  padding: 0;\r
}\r
.mm-close {\r
  position: absolute;\r
  right: 14px;\r
  top: 14px;\r
  display: grid;\r
  place-items: center;\r
  border-radius: 50%;\r
  width: 38px;\r
  height: 38px;\r
  color: white;\r
  background: #10182299;\r
  border: 1px solid #ffffff66;\r
  font: 24px/1 sans-serif;\r
  cursor: pointer;\r
  padding: 0;\r
}\r
.mm-panel::backdrop {\r
  background: #0009;\r
  backdrop-filter: blur(var(--mm-blur));\r
}\r
@media (prefers-reduced-motion: no-preference) {\r
  .mm-tile:hover .mm-photo {\r
    transform: scale(1.05);\r
  }\r
}\r
`;export{e as default};