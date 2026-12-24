var e=`.ocean-404 {
  container-type: inline-size;
  --bg: var(--cg-bg, #f0f0ef);
  --fg: var(--cg-fg, #101011);
  --sub: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  background: var(--bg);
  color: var(--fg);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  width: 100%;
}
.ocean-404[data-theme='dark'] {
  --bg: var(--cg-bg, #0b0b0c);
  --fg: var(--cg-fg, #f4f4f5);
  --sub: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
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
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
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
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.14em;
}
.ocean-404 .home {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  background: var(--fg);
  color: var(--bg);
  text-decoration: none;
  border-radius: 10px;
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
  outline: 3px solid var(--cg-focus, var(--fg));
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

/* Key: a solid edge that presses down. */
.ocean-404 .home,
.ocean-404 .home:hover {
  border-color: transparent;
  background: var(--a);
  color: var(--cg-on-accent, oklch(from var(--a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--a), #000 48%);
}
.ocean-404 .home:hover {
  background: color-mix(in oklab, var(--a), #fff 10%);
}
.ocean-404 .home:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--a), #000 48%);
  translate: 0 3px;
}

/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
.ocean-404[data-held] * {
  animation-play-state: paused !important;
}
`;export{e as default};