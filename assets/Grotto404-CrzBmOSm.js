var e=`.grotto-404 {
  container-type: inline-size;
  --bg: var(--cg-bg, #fff);
  --fg: var(--cg-fg, #101011);
  --sub: var(--cg-muted, #54545a);
  --line: var(--cg-border, #ddd);
  background: var(--bg);
  color: var(--fg);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  width: 100%;
}
.grotto-404[data-theme='dark'] {
  --bg: var(--cg-bg, #030d13);
  --fg: var(--cg-fg, #fafafa);
  --sub: var(--cg-muted, #bdbdc4);
  --line: var(--cg-border, #353535);
}
.grotto-404 * {
  box-sizing: border-box;
}
.grotto-404 .layout {
  min-height: var(--height);
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 6%;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.grotto-404 h1 {
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, system-ui);
  letter-spacing: -0.066em;
  margin: 14px 0;
  text-wrap: balance;
}
.grotto-404 p {
  margin: 14px auto 22px;
  max-width: 40ch;
  color: var(--sub);
  font-size: clamp(15px, 1.8cqw, 19px);
}
.grotto-404 small {
  font: 12px monospace;
  letter-spacing: 0.14em;
}
.grotto-404 .home {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  background: var(--fg);
  color: var(--bg);
  text-decoration: none;
  border-radius: 999px;
  padding: 12px 22px;
  font-size: 14px;
  font-weight: 550;
  margin-top: 14px;
}
.grotto-404 .home span {
  transition: transform 0.22s;
}
.grotto-404 .home:hover span {
  transform: translateX(-4px);
}
.grotto-404 a:focus-visible {
  outline: 3px solid var(--cg-focus, var(--a));
  outline-offset: 4px;
}
.grotto-404 .layout {
  padding-block: 160px;
}
.grotto-404 .cave {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
}
.grotto-404 .blink {
  animation: grotto-flicker calc(var(--cycle) / 4) ease-in-out infinite alternate;
}
@keyframes grotto-flicker {
  from {
    opacity: 0.14;
  }
  to {
    opacity: 1;
  }
}
.grotto-404 h1 {
  font-weight: 500;
}
.grotto-404[data-still] * {
  animation: none;
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .grotto-404 * {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};