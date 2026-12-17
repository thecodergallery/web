var e=`.cg-mrt {
  --mrt-accent: var(--cg-accent, var(--mrt-accent-prop, #ff8a5b));
  --mrt-focus: var(--cg-focus, var(--mrt-accent));
  position: relative;
  box-sizing: border-box;
  display: grid;
  gap: 14px;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  padding: clamp(18px, 4vw, 44px);
  border-radius: 22px;
  overflow: hidden;
  isolation: isolate;
  background: var(--mrt-bg);
  color: var(--mrt-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
/* Every stop below is at least 4.5:1 against the theme background (and the glow over it). */
.cg-mrt[data-theme='dark'] {
  --mrt-bg: var(--cg-bg, #120c18);
  --mrt-fg: var(--cg-fg, #efe7f5);
  --mrt-muted: var(--cg-muted, #a597b5);
  --mrt-line: #6a5d7a;
  --mrt-c1: var(--mrt-accent);
  --mrt-c2: color-mix(in oklab, var(--mrt-accent) 45%, #ffd36b);
  --mrt-c3: color-mix(in oklab, var(--mrt-accent) 30%, #d6bcff);
  --mrt-band: #fff3e6;
  --mrt-dim: #a597b5;
  --mrt-glow: color-mix(in oklab, var(--mrt-accent) 16%, transparent);
}
.cg-mrt[data-theme='light'] {
  --mrt-bg: var(--cg-bg, #fbf7f2);
  --mrt-fg: var(--cg-fg, #1d1424);
  --mrt-muted: var(--cg-muted, #655b70);
  --mrt-line: #8a8094;
  --mrt-c1: color-mix(in oklab, var(--mrt-accent) 58%, #000);
  --mrt-c2: color-mix(in oklab, var(--mrt-accent) 35%, #5a3a00);
  --mrt-c3: color-mix(in oklab, var(--mrt-accent) 25%, #4a249c);
  --mrt-band: #22132e;
  --mrt-dim: #655b70;
  --mrt-glow: color-mix(in oklab, var(--mrt-accent) 14%, transparent);
}

/* Decoration: a warm wash from the top corner. */
.cg-mrt::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(90% 130% at 0% 0%, var(--mrt-glow), transparent 62%);
  pointer-events: none;
}
.cg-mrt[data-decoration='none']::before {
  display: none;
}

.cg-mrt__title {
  margin: 0;
  min-width: 0;
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: var(--mrt-size-prop, clamp(2rem, 8.5cqi, 5.25rem));
  font-weight: 750;
  line-height: 1.1;
  letter-spacing: -0.025em;
  overflow-wrap: break-word;
  text-wrap: balance;
  color: var(--mrt-fg);
}
/* Solid, readable colour: before JavaScript, without gradient text support and in forced colours. */
.cg-mrt__text {
  padding: 0.04em 0.03em;
  color: var(--mrt-fg);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.cg-mrt__text::selection {
  background: var(--mrt-c1);
  color: var(--mrt-bg);
  -webkit-text-fill-color: var(--mrt-bg);
}
@supports (background-clip: text) or (-webkit-background-clip: text) {
  .cg-mrt[data-js] .cg-mrt__text {
    background-image: linear-gradient(100deg, var(--mrt-c1) 0%, var(--mrt-c2) 16%, var(--mrt-c3) 33%, var(--mrt-c3) 36%, var(--mrt-band) 43%, var(--mrt-dim) 50%, var(--mrt-dim) 100%);
    background-size: 250% 100%;
    background-repeat: no-repeat;
    background-position: calc(var(--mrt-pos, 0) * 100%) 50%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    -webkit-text-fill-color: transparent;
  }
}

.cg-mrt__pause {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--mrt-line);
  border-radius: 999px;
  background: transparent;
  color: var(--mrt-muted);
  font: 500 14px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.cg-mrt__pause:hover {
  color: var(--mrt-fg);
  border-color: var(--mrt-c1);
}
.cg-mrt__pause:focus-visible {
  outline: 2px solid var(--mrt-focus);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .cg-mrt__pause {
    visibility: hidden;
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-mrt::before {
    display: none;
  }
  .cg-mrt .cg-mrt__text,
  .cg-mrt[data-js] .cg-mrt__text {
    background: none;
    color: CanvasText;
    -webkit-text-fill-color: CanvasText;
  }
  .cg-mrt__pause {
    border-color: ButtonText;
    color: ButtonText;
  }
}
`;export{e as default};