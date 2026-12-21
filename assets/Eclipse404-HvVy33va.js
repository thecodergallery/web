var e=`.eclipse-404 {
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
.eclipse-404[data-theme='dark'] {
  --bg: var(--cg-bg, #101010);
  --fg: var(--cg-fg, #fafafa);
  --sub: var(--cg-muted, #bdbdc4);
  --line: var(--cg-border, #353535);
}
.eclipse-404 * {
  box-sizing: border-box;
}
.eclipse-404 .layout {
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
.eclipse-404 h1 {
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, system-ui);
  letter-spacing: -0.066em;
  margin: 14px 0;
  text-wrap: balance;
}
.eclipse-404 p {
  margin: 14px auto 22px;
  max-width: 40ch;
  color: var(--sub);
  font-size: clamp(15px, 1.8cqw, 19px);
}
.eclipse-404 small {
  font: 12px monospace;
  letter-spacing: 0.14em;
}
.eclipse-404 .home {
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
.eclipse-404 .home span {
  transition: transform 0.22s;
}
.eclipse-404 .home:hover span {
  transform: translateX(-4px);
}
.eclipse-404 a:focus-visible {
  outline: 3px solid var(--cg-focus, var(--a));
  outline-offset: 4px;
}
.eclipse-404 .orb {
  max-width: 60%;
  margin-bottom: 16px;
}
.eclipse-404 .spin {
  transform-origin: 100px 100px;
  animation: eclipse-turn var(--cycle) linear infinite;
}
@keyframes eclipse-turn {
  to {
    transform: rotate(360deg);
  }
}
.eclipse-404[data-still] * {
  animation: none;
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .eclipse-404 * {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};