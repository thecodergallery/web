var e=`.mdk-shell {
  box-sizing: border-box;
  max-width: 100%;
  background: #1d1d1f;
  color: #fafafa;
  border: 1px solid #ffffff24;
  border-radius: 28px;
  box-shadow: none;
  font: 15px/1.45 system-ui;
  text-align: left;
  transition-property: width;
  transition-timing-function: cubic-bezier(0.2, 0.95, 0.32, 1.1);
}
.mdk-window {
  overflow: auto;
  max-height: 55vh;
  transition-property: height;
  transition-timing-function: cubic-bezier(0.2, 0.95, 0.32, 1.1);
}
.mdk-bar {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(2px, 2vw, 10px);
  justify-content: center;
  padding: 8px;
}
.mdk-tool {
  display: grid;
  place-items: center;
  background: transparent;
  color: inherit;
  cursor: pointer;
  border: 0;
  border-radius: 50%;
  width: min(46px, 15vw);
  height: min(46px, 15vw);
  padding: 0;
}
.mdk-close {
  border: 0;
  border-radius: 50%;
  background: #ffffff15;
  color: white;
  font: 20px/1 system-ui;
  cursor: pointer;
  width: 30px;
  height: 30px;
  padding: 0;
}
.mdk-note {
  box-sizing: border-box;
  width: 100%;
  height: 110px;
  resize: none;
  background: #161719;
  color: white;
  padding: 12px;
  border-radius: 14px;
  border: 1px solid #ffffff18;
  font: inherit;
}
.mdk-tool:hover {
  background: #ffffff22;
}
@media (prefers-reduced-motion: reduce) {
  .mdk-shell,
  .mdk-window {
    transition: none !important;
  }
}
`;export{e as default};