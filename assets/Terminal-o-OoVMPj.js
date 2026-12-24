var e=`.terminal {
  --term-bg: var(--cg-bg, #0b0b0c);
  --term-text: var(--cg-fg, #f4f4f5);
  width: 100%;
  max-width: 640px;
  overflow: hidden;
  border: 1px solid rgba(244,  244,  245, 0.12);
  border-radius: 16px;
  background: var(--term-bg);
  color: var(--term-text);
  box-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
  text-align: left;
}

.terminal__bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 38px;
  padding: 0 14px;
  border-bottom: 1px solid rgba(244,  244,  245, 0.08);
}

.terminal__dots {
  display: flex;
  gap: 7px;
}

.terminal__dots i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(244,  244,  245, 0.16);
}

.terminal__title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font: 500 13px/1 var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.04em;
  opacity: 0.75;
}

.terminal__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: pre;
}

.terminal__body {
  padding: 18px 20px 22px;
  font: 13.5px/1.75 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.terminal__line {
  display: flex;
  gap: 0.7em;
  min-height: 1.75em;
  white-space: pre-wrap;
  word-break: break-word;
}

/* lines not reached yet keep their space, so nothing jumps */
.terminal__line[data-hidden] {
  visibility: hidden;
}

.terminal__line--out {
  opacity: 0.78;
}

.terminal__line--dim {
  opacity: 0.72;
}

.terminal__prompt,
.terminal__tick,
.terminal__line--ok {
  color: var(--cg-accent-text,color-mix(in srgb,var(--cg-fg,#f4f4f5) 68%,var(--term-accent)));
}

.terminal__caret {
  display: inline-block;
  align-self: center;
  width: 0.6em;
  height: 1.2em;
  margin-left: -0.55em;
  background: currentColor;
  opacity: 0.85;
  animation: terminal-blink 1s steps(1) infinite;
}

@keyframes terminal-blink {
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .terminal__caret {
    animation: none;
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