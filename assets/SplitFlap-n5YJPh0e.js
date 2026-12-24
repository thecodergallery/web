var e=`.split-flap {
  display: inline-block;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-weight: 600;
  line-height: 1;
}

.split-flap__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.split-flap__board {
  display: inline-flex;
  gap: 0.08em;
}

.split-flap__tile {
  position: relative;
  display: inline-block;
  width: 0.94em;
  height: 1.22em;
  perspective: 3em;
}

/* a 1px seam across the middle, like the hinge on a real board */
.split-flap__tile::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  margin-top: -0.5px;
  background: rgba(0, 0, 0, 0.55);
  z-index: 3;
}

.split-flap__half {
  position: absolute;
  left: 0;
  right: 0;
  height: 50%;
  overflow: hidden;
  background: var(--sf-tile);
  color: var(--sf-text);
  backface-visibility: hidden;
}

.split-flap__half--top {
  top: 0;
  border-radius: 0.09em 0.09em 0 0;
  transform-origin: 50% 100%;
}

.split-flap__half--bottom {
  bottom: 0;
  border-radius: 0 0 0.09em 0.09em;
  transform-origin: 50% 0;
}

.split-flap__glyph {
  position: absolute;
  left: 0;
  right: 0;
  height: 1.22em;
  line-height: 1.22em;
  text-align: center;
  white-space: pre;
}

.split-flap__half--bottom .split-flap__glyph {
  top: -0.61em;
}

.split-flap__leaf {
  z-index: 2;
}

.split-flap__leaf--top {
  animation: split-flap-fall calc(var(--sf-step) / 2) ease-in both;
}

.split-flap__leaf--bottom {
  transform: rotateX(90deg);
  animation: split-flap-land calc(var(--sf-step) / 2) ease-out calc(var(--sf-step) / 2) both;
}

@keyframes split-flap-fall {
  from {
    transform: rotateX(0deg);
  }
  to {
    transform: rotateX(-90deg);
  }
}

@keyframes split-flap-land {
  from {
    transform: rotateX(90deg);
  }
  to {
    transform: rotateX(0deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .split-flap__leaf {
    display: none;
  }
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
`;export{e as default};