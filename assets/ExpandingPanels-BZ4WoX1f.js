var e=`.expanding-panels {
  display: flex;
  gap: var(--ep-gap);
  width: 100%;
  height: var(--ep-height);
}

.expanding-panels__panel {
  position: relative;
  flex: 1 1 0;
  min-width: 56px;
  overflow: hidden;
  border-radius: 18px;
  cursor: pointer;
  outline-offset: 3px;
  transition: flex-grow var(--ep-duration) cubic-bezier(0.22, 1, 0.36, 1);
}

.expanding-panels__panel[data-open] {
  flex-grow: 5;
  cursor: default;
}

/* flat shade so text stays readable on photos */
.expanding-panels__shade {
  position: absolute;
  inset: 0;
  background: rgba(10, 10, 9, 0.45);
}

.expanding-panels__index {
  position: absolute;
  top: 18px;
  left: 18px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  letter-spacing: 0.12em;
  opacity: 0.7;
}

.expanding-panels__spine {
  position: absolute;
  left: 50%;
  bottom: 22px;
  writing-mode: vertical-rl;
  transform: translateX(-50%) rotate(180deg);
  white-space: nowrap;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  transition: opacity calc(var(--ep-duration) * 0.5) ease;
}

.expanding-panels__panel[data-open] .expanding-panels__spine {
  opacity: 0;
}

.expanding-panels__body {
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 22px;
  min-width: 240px;
  opacity: 0;
  transform: translateY(12px);
  transition:
    opacity calc(var(--ep-duration) * 0.4) ease,
    transform calc(var(--ep-duration) * 0.4) ease;
  pointer-events: none;
}

.expanding-panels__panel[data-open] .expanding-panels__body {
  opacity: 1;
  transform: none;
  transition-delay: calc(var(--ep-duration) * 0.35);
  pointer-events: auto;
}

.expanding-panels__title {
  margin: 0;
  font-size: clamp(22px, 3vw, 30px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.expanding-panels__subtitle {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.5;
  opacity: 0.75;
  max-width: 36ch;
}

.expanding-panels__content {
  margin-top: 14px;
}

@media (max-width: 640px) {
  .expanding-panels {
    flex-direction: column;
  }
  .expanding-panels__panel {
    min-width: 0;
    min-height: 48px;
  }
  .expanding-panels__spine {
    left: 56px;
    bottom: auto;
    top: 50%;
    writing-mode: horizontal-tb;
    transform: translateY(-50%);
  }
  .expanding-panels__index {
    top: 50%;
    transform: translateY(-50%);
  }
  .expanding-panels__panel[data-open] .expanding-panels__index {
    top: 18px;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .expanding-panels__panel,
  .expanding-panels__spine,
  .expanding-panels__body {
    transition: none !important;
  }
}
`;export{e as default};