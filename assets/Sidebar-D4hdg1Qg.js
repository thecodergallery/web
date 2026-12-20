var e=`.cgs-root {
  width: 100%;
  min-width: 0;
  display: flex;
  align-items: flex-start;
  font: 500 14px/1.4 system-ui;
  text-align: left;
}
.cgs-box {
  position: relative;
  box-sizing: border-box;
  max-width: 100%;
  min-height: 578px;
  display: flex;
  flex-direction: column;
  padding: 9px 8px;
  border: 1px solid;
  border-radius: 12px;
  transition:
    width 0.36s cubic-bezier(0.2, 0.95, 0.25, 1.08),
    transform 0.25s ease;
}
.cgs-row {
  position: relative;
  box-sizing: border-box;
  display: flex;
  gap: 11px;
  align-items: center;
  width: 100%;
  height: 38px;
  border: 0;
  padding: 0 12px;
  border-radius: 9px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  white-space: nowrap;
  text-align: left;
  transition: background-color 0.18s ease;
}
.cgs-menu {
  position: absolute;
  left: 0;
  z-index: 9;
  border: 1px solid;
  border-radius: 12px;
  box-sizing: border-box;
  width: 200px;
  padding: 5px;
}
.cgs-edge {
  position: absolute;
  top: 14px;
  bottom: 14px;
  right: -5px;
  width: 10px;
  cursor: ew-resize;
  touch-action: none;
  border-radius: 6px;
}
.cgs-row:hover,
.cgs-row[aria-current='page'],
.cgs-edge:hover {
  background: var(--cgs-fill);
}
@media (prefers-reduced-motion: reduce) {
  .cgs-box,
  .cgs-row {
    transition: none;
  }
}
`;export{e as default};