var e=`.dock {
  display: inline-flex;
  align-items: flex-end;
  gap: 10px;
  height: calc(var(--dock-base) + 20px);
  padding: 10px 12px;
  border-radius: 22px;
  background: rgba(23, 29, 36, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.7);
}

.dock__item {
  position: relative;
  flex: none;
  width: var(--dock-base);
  height: var(--dock-base);
  display: grid;
  place-items: center;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 28%;
  background: var(--cg-card, var(--cg-decoration, linear-gradient(180deg, #232b34, #161b21)));
  color: var(--cg-fg, #edeff2);
  cursor: pointer;
  transition: width 0.18s ease-out, height 0.18s ease-out;
}

.dock__icon {
  width: 46%;
  height: 46%;
  display: grid;
  place-items: center;
}

.dock__icon svg {
  width: 100%;
  height: 100%;
}

.dock__label {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  translate: -50% 4px;
  padding: 4px 9px;
  border-radius: 7px;
  background: #edeff2;
  color: #0c1014;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s, translate 0.15s;
}

.dock__item:hover .dock__label,
.dock__item:focus-visible .dock__label {
  opacity: 1;
  translate: -50% 0;
}
`;export{e as default};