var e=`.cg-pxt {
  --pxt-accent: var(--cg-accent, var(--pxt-accent-prop, #38e1ff));
  --pxt-focus: var(--cg-focus, var(--pxt-accent));
  --pxt-font: var(--pxt-font-prop, var(--cg-font-display, 'Inter var', InterVariable, Inter, 'Roboto Flex', 'Segoe UI Variable Display', system-ui, sans-serif));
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
  background: var(--pxt-bg);
  color: var(--pxt-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
  touch-action: pan-y pinch-zoom;
}
.cg-pxt[data-theme='dark'] {
  --pxt-bg: var(--cg-bg, #0a0e17);
  --pxt-fg: var(--cg-fg, #e8eef8);
  --pxt-muted: var(--cg-muted, #8e9bb0);
  --pxt-line: #5b6884;
  --pxt-hot: var(--pxt-accent);
  --pxt-halo: color-mix(in oklab, var(--pxt-accent) 55%, transparent);
  --pxt-glow: color-mix(in oklab, var(--pxt-accent) 20%, transparent);
}
.cg-pxt[data-theme='light'] {
  --pxt-bg: var(--cg-bg, #f3f6fa);
  --pxt-fg: var(--cg-fg, #111826);
  --pxt-muted: var(--cg-muted, #566072);
  --pxt-line: #7b8597;
  --pxt-hot: color-mix(in oklab, var(--pxt-accent) 52%, #000);
  --pxt-halo: transparent;
  --pxt-glow: color-mix(in oklab, var(--pxt-accent) 22%, transparent);
}

/* Decoration: a soft glow that follows the pointer, and a faint corner wash. */
.cg-pxt::before,
.cg-pxt::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
}
.cg-pxt::before {
  background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), var(--pxt-glow), transparent 70%);
  opacity: var(--glow, 0);
}
.cg-pxt::after {
  background: radial-gradient(60% 90% at 0% 100%, color-mix(in oklab, var(--pxt-accent) 8%, transparent), transparent 70%);
}
.cg-pxt[data-decoration='none']::before,
.cg-pxt[data-decoration='none']::after {
  display: none;
}

.cg-pxt__title {
  margin: 0;
  min-width: 0;
  font-family: var(--pxt-font);
  font-size: var(--pxt-size-prop, clamp(2.25rem, 10.5cqi, 6.5rem));
  font-weight: var(--pxt-wmin);
  font-optical-sizing: auto;
  line-height: 1.06;
  letter-spacing: 0;
  color: var(--pxt-fg);
}
.cg-pxt__word {
  display: inline-flex;
  flex-wrap: wrap;
  max-width: 100%;
}
.cg-pxt__ch {
  position: relative;
  display: block;
}
/* Invisible copy at the boldest, widest state: it sizes the box, so letters never push each other. */
.cg-pxt__ghost {
  display: block;
  visibility: hidden;
  font-weight: var(--pxt-wmax);
  font-variation-settings: 'wght' var(--pxt-wmax), 'wdth' var(--pxt-smax);
  white-space: pre;
  user-select: none;
  -webkit-user-select: none;
}
.cg-pxt__glyph {
  position: absolute;
  inset: 0;
  display: block;
  text-align: center;
  white-space: pre;
  color: color-mix(in oklab, var(--pxt-hot) var(--pp, 0%), var(--pxt-fg));
  font-variation-settings: 'wght' var(--w, var(--pxt-wmin)), 'wdth' var(--s, 100);
  text-shadow: 0 0 0.32em color-mix(in oklab, var(--pxt-halo) var(--pp, 0%), transparent);
  transform-origin: 50% 78%;
}
.cg-pxt[data-decoration='none'] .cg-pxt__glyph {
  text-shadow: none;
}
/* Fonts without a wght axis: swell with scale, a hairline stroke and colour instead. */
.cg-pxt[data-mode='fallback'] .cg-pxt__glyph {
  transform: translateY(calc(var(--p, 0) * -0.045em)) scale(calc(1 + var(--p, 0) * 0.08));
  -webkit-text-stroke: calc(var(--p, 0) * 0.03em) currentColor;
}

.cg-pxt__pause {
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 16px;
  border: 1px solid var(--pxt-line);
  border-radius: 999px;
  background: transparent;
  color: var(--pxt-muted);
  font: 500 14px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.cg-pxt__pause:hover {
  color: var(--pxt-fg);
  border-color: var(--pxt-hot);
}
.cg-pxt__pause:focus-visible {
  outline: 2px solid var(--pxt-focus);
  outline-offset: 2px;
}

.cg-pxt__probe {
  position: absolute;
  top: 0;
  left: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
  font-family: var(--pxt-font);
  font-size: 48px;
  font-weight: 400;
  line-height: 1;
}
.cg-pxt__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .cg-pxt[data-mode='fallback'] .cg-pxt__glyph {
    transform: none;
  }
  .cg-pxt__pause {
    visibility: hidden;
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-pxt::before,
  .cg-pxt::after {
    display: none;
  }
  .cg-pxt__glyph {
    color: CanvasText;
    text-shadow: none;
    -webkit-text-stroke: 0;
  }
  .cg-pxt__pause {
    border-color: ButtonText;
    color: ButtonText;
  }
}
`;export{e as default};