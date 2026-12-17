var e=`.dock {\r
  display: inline-flex;\r
  align-items: flex-end;\r
  gap: 10px;\r
  height: calc(var(--dock-base) + 20px);\r
  padding: 10px 12px;\r
  border-radius: 22px;\r
  background: rgba(23, 29, 36, 0.7);\r
  border: 1px solid rgba(255, 255, 255, 0.1);\r
  backdrop-filter: blur(16px);\r
  -webkit-backdrop-filter: blur(16px);\r
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.7);\r
}\r
\r
.dock__item {\r
  position: relative;\r
  flex: none;\r
  width: var(--dock-base);\r
  height: var(--dock-base);\r
  display: grid;\r
  place-items: center;\r
  padding: 0;\r
  border: 1px solid rgba(255, 255, 255, 0.1);\r
  border-radius: 28%;\r
  background: var(--cg-card, var(--cg-decoration, linear-gradient(180deg, #232b34, #161b21)));\r
  color: var(--cg-fg, #edeff2);\r
  cursor: pointer;\r
  transition: width 0.18s ease-out, height 0.18s ease-out;\r
}\r
\r
.dock__icon {\r
  width: 46%;\r
  height: 46%;\r
  display: grid;\r
  place-items: center;\r
}\r
\r
.dock__icon svg {\r
  width: 100%;\r
  height: 100%;\r
}\r
\r
.dock__label {\r
  position: absolute;\r
  bottom: calc(100% + 10px);\r
  left: 50%;\r
  translate: -50% 4px;\r
  padding: 4px 9px;\r
  border-radius: 7px;\r
  background: #edeff2;\r
  color: #0c1014;\r
  font-size: 12px;\r
  font-weight: 600;\r
  white-space: nowrap;\r
  opacity: 0;\r
  pointer-events: none;\r
  transition: opacity 0.15s, translate 0.15s;\r
}\r
\r
.dock__item:hover .dock__label,\r
.dock__item:focus-visible .dock__label {\r
  opacity: 1;\r
  translate: -50% 0;\r
}\r
`;export{e as default};