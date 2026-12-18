var e=`.cg-ffield {
  --ff-accent: var(--cg-accent, var(--ff-accent-prop, #9bf26b));
  --ff-focus: var(--cg-focus, var(--ff-accent));
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  overflow: hidden;
  isolation: isolate;
  color: var(--ff-fg);
  background:
    radial-gradient(80% 70% at 12% 8%, var(--ff-glow-1), transparent 70%),
    radial-gradient(70% 80% at 92% 100%, var(--ff-glow-2), transparent 70%),
    var(--ff-bg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: center;
}
.cg-ffield[data-theme='dark'] {
  --ff-bg: var(--cg-bg, #05110f);
  --ff-fg: var(--cg-fg, #effaf4);
  --ff-muted: var(--cg-muted, #bfd3cb);
  --ff-eyebrow: color-mix(in oklab, var(--ff-accent) 80%, #fff);
  --ff-glow-1: color-mix(in oklab, var(--ff-accent) 16%, transparent);
  --ff-glow-2: rgb(16 128 120 / 0.24);
}
.cg-ffield[data-theme='light'] {
  --ff-bg: var(--cg-bg, #f4f1e8);
  --ff-fg: var(--cg-fg, #10211d);
  --ff-muted: var(--cg-muted, #3d4f48);
  --ff-eyebrow: color-mix(in oklab, var(--ff-accent) 30%, #0c1d19);
  --ff-glow-1: color-mix(in oklab, var(--ff-accent) 14%, transparent);
  --ff-glow-2: rgb(30 80 120 / 0.1);
}
.cg-ffield[data-decoration='none'] {
  background: var(--ff-bg);
}

.cg-ffield__canvas {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.cg-ffield__content {
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  min-width: 0;
  padding: clamp(40px, 8vw, 96px) clamp(20px, 5vw, 64px) clamp(72px, 9vw, 104px);
}
.cg-ffield__content::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(
    max(64%, 360px) max(60%, 280px) at 50% 50%,
    color-mix(in srgb, var(--ff-bg) 90%, transparent) 0%,
    color-mix(in srgb, var(--ff-bg) 82%, transparent) 45%,
    color-mix(in srgb, var(--ff-bg) 45%, transparent) 75%,
    transparent 100%
  );
  pointer-events: none;
}
.cg-ffield[data-scrim='off'] .cg-ffield__content::before {
  display: none;
}

.cg-ffield__copy {
  max-width: 680px;
  min-width: 0;
  text-shadow: 0 1px 16px var(--ff-bg);
}
.cg-ffield__eyebrow {
  margin: 0 0 14px;
  color: var(--ff-eyebrow);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.18em;
  line-height: 1.4;
  text-transform: uppercase;
}
.cg-ffield__title {
  margin: 0;
  color: var(--ff-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(30px, 5.2vw, 60px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.06;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-ffield__text {
  max-width: 56ch;
  margin: 18px auto 0;
  color: var(--ff-muted);
  font-size: clamp(15px, 1.7vw, 18px);
  line-height: 1.6;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}

.cg-ffield__pause {
  position: absolute;
  right: 12px;
  bottom: 12px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid color-mix(in oklab, var(--ff-fg) 55%, var(--ff-bg));
  border-radius: 999px;
  background: color-mix(in srgb, var(--ff-bg) 80%, transparent);
  color: var(--ff-fg);
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.cg-ffield__pause:hover {
  border-color: var(--ff-accent);
}
.cg-ffield__pause[aria-pressed='true'] {
  border-color: var(--ff-eyebrow);
  color: var(--ff-eyebrow);
}
.cg-ffield__pause:focus-visible {
  outline: 2px solid var(--ff-focus);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .cg-ffield__pause {
    display: none;
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-ffield {
    background: Canvas;
    color: CanvasText;
  }
  .cg-ffield__canvas,
  .cg-ffield__content::before {
    display: none;
  }
  .cg-ffield__eyebrow,
  .cg-ffield__title,
  .cg-ffield__text {
    color: CanvasText;
  }
  .cg-ffield__pause,
  .cg-ffield__pause[aria-pressed='true'] {
    border-color: ButtonText;
    background: ButtonFace;
    color: ButtonText;
  }
}
`;export{e as default};