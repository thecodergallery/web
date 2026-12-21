var e=`.ocean-404 {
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
.ocean-404[data-theme='dark'] {
  --bg: var(--cg-bg, #08090b);
  --fg: var(--cg-fg, #fafafa);
  --sub: var(--cg-muted, #bdbdc4);
  --line: var(--cg-border, #353535);
}
.ocean-404 * {
  box-sizing: border-box;
}
.ocean-404 .layout {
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
.ocean-404 h1 {
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, system-ui);
  letter-spacing: -0.066em;
  margin: 14px 0;
  text-wrap: balance;
}
.ocean-404 p {
  margin: 14px auto 22px;
  max-width: 40ch;
  color: var(--sub);
  font-size: clamp(15px, 1.8cqw, 19px);
}
.ocean-404 small {
  font: 12px monospace;
  letter-spacing: 0.14em;
}
.ocean-404 .home {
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
.ocean-404 .home span {
  transition: transform 0.22s;
}
.ocean-404 .home:hover span {
  transform: translateX(-4px);
}
.ocean-404 a:focus-visible {
  outline: 3px solid var(--cg-focus, var(--a));
  outline-offset: 4px;
}
.ocean-404 .layout > div {
  width: 100%;
}
.ocean-404 .sea {
  width: 90%;
  border-radius: 12cqw;
  margin: 26px auto;
  display: block;
  overflow: hidden;
}
.ocean-404 .swim {
  animation: sea-drift var(--cycle) ease-in-out infinite alternate;
}
@keyframes sea-drift {
  from {
    transform: translateX(-130px);
  }
  to {
    transform: translateX(150px);
  }
}
@container (max-width:600px) {
  .ocean-404 .sea {
    width: 100%;
    margin-inline: auto;
  }
}
.ocean-404[data-still] * {
  animation: none;
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .ocean-404 * {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};