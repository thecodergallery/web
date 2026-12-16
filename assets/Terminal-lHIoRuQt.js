var e=`.terminal {
  --term-bg: var(--cg-bg, #1b1b18);
  --term-text: var(--cg-fg, #ece8df);
  width: 100%;
  max-width: 640px;
  overflow: hidden;
  border: 1px solid rgba(236, 232, 223, 0.12);
  border-radius: 14px;
  background: var(--term-bg);
  color: var(--term-text);
  box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.6);
  text-align: left;
}

.terminal__bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 38px;
  padding: 0 14px;
  border-bottom: 1px solid rgba(236, 232, 223, 0.08);
}

.terminal__dots {
  display: flex;
  gap: 7px;
}

.terminal__dots i {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(236, 232, 223, 0.16);
}

.terminal__title {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  font: 500 12px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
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
  color: var(--cg-accent-text,color-mix(in srgb,var(--cg-fg,#ece8df) 68%,var(--term-accent)));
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
`;export{e as default};