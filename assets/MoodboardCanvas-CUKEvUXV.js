var e=`.cg-mb {
  --mb-accent: var(--cg-accent, var(--mb-accent-prop, #b7be6a));
  --mb-focus: var(--cg-focus, var(--mb-strong));
  --mb-h: min(var(--mb-h-prop, 520px), 80svh);
  --mb-mono: var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  --mb-paper: #f1e7c9;
  --mb-paper-ink: #2a2418;
  --mb-paper-soft: #5a5040;
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  width: 100%;
  min-width: 0;
  padding: clamp(14px, 2.4vw, 28px);
  container-type: inline-size;
  border: 1px solid var(--mb-line);
  border-radius: 24px;
  background: var(--mb-bg);
  color: var(--mb-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-mb[data-theme='dark'] {
  --mb-bg: var(--cg-bg, #10110f);
  --mb-fg: var(--cg-fg, #eef0e6);
  --mb-muted: var(--cg-muted, #a3a796);
  --mb-line: var(--cg-border, #2d3029);
  --mb-card: var(--cg-card, #1d1f1a);
  --mb-board: color-mix(in srgb, var(--mb-card) 40%, var(--mb-bg));
  --mb-sheet: color-mix(in srgb, var(--mb-card) 70%, var(--mb-bg));
  --mb-dot: color-mix(in srgb, var(--mb-fg) 15%, transparent);
  --mb-strong: var(--mb-accent);
  --mb-ink: var(--cg-ink, #131316);
  --mb-shadow: 0 2px 5px rgb(0 0 0 / 0.5), 0 24px 44px -20px rgb(0 0 0 / 0.85);
  --mb-shadow-lift: 0 10px 14px rgb(0 0 0 / 0.4), 0 34px 54px -18px rgb(0 0 0 / 0.9);
  --mb-pin: #d6482f;
  --mb-pin-shine: #ff9c84;
}
.cg-mb[data-theme='light'] {
  --mb-bg: var(--cg-bg, #f4f3ec);
  --mb-fg: var(--cg-fg, #1a1c16);
  --mb-muted: var(--cg-muted, #5d6052);
  --mb-line: var(--cg-border, #d9d6c8);
  --mb-card: var(--cg-card, #ffffff);
  --mb-board: color-mix(in srgb, var(--mb-fg) 6%, var(--mb-bg));
  --mb-sheet: color-mix(in srgb, var(--mb-card) 55%, var(--mb-bg));
  --mb-dot: color-mix(in srgb, var(--mb-fg) 16%, transparent);
  --mb-strong: color-mix(in srgb, var(--mb-accent) 45%, var(--mb-fg));
  --mb-ink: var(--cg-ink, #131316);
  --mb-shadow: 0 1px 3px rgb(40 40 20 / 0.2), 0 20px 36px -20px rgb(40 40 20 / 0.5);
  --mb-shadow-lift: 0 6px 10px rgb(40 40 20 / 0.18), 0 30px 46px -18px rgb(40 40 20 / 0.55);
  --mb-pin: #c23f2a;
  --mb-pin-shine: #ff9c84;
}

/* Header and controls */
.cg-mb__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 20px;
  min-width: 0;
}
.cg-mb__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  min-width: 0;
}
.cg-mb__title {
  margin: 0;
  min-width: 0;
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(21px, 3.4cqi, 30px);
  font-weight: 560;
  letter-spacing: -0.02em;
  line-height: 1.15;
  overflow-wrap: anywhere;
}
.cg-mb__pill {
  padding: 5px 10px;
  border: 1px solid var(--mb-line);
  border-radius: 999px;
  color: var(--mb-muted);
  font: 600 11px/1.2 var(--mb-mono);
  letter-spacing: 0.12em;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-mb__tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.cg-mb__btn {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 44px;
  min-height: 44px;
  padding: 0 14px;
  border: 1px solid var(--mb-line);
  border-radius: 12px;
  background: var(--mb-card);
  color: var(--mb-fg);
  font: 600 14px/1 var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.cg-mb__btn:hover {
  border-color: color-mix(in srgb, var(--mb-strong) 60%, var(--mb-line));
}
.cg-mb__btn:focus-visible,
.cg-mb__viewport:focus-visible {
  outline: 2px solid var(--mb-focus);
  outline-offset: 2px;
}
.cg-mb__btn[aria-disabled='true'] {
  color: var(--mb-muted);
  cursor: not-allowed;
}
.cg-mb__move[aria-pressed='true'] {
  border-color: var(--mb-strong);
  background: var(--mb-accent);
  color: var(--mb-ink);
}
.cg-mb__zoom {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--mb-line);
  border-radius: 12px;
  background: var(--mb-card);
}
.cg-mb__zoom .cg-mb__btn {
  border-color: transparent;
  background: transparent;
}
.cg-mb__icon-btn {
  width: 44px;
  padding: 0;
}
.cg-mb__pct {
  min-width: 4.4ch;
  color: var(--mb-fg);
  font: 600 13px/1 var(--mb-mono);
  font-variant-numeric: tabular-nums;
  text-align: center;
}

/* The board */
.cg-mb__stage {
  position: relative;
  min-width: 0;
}
.cg-mb__viewport {
  position: relative;
  box-sizing: border-box;
  height: var(--mb-h);
  overflow: auto;
  contain: inline-size;
  border: 1px solid var(--mb-line);
  border-radius: 18px;
  background: var(--mb-board);
  cursor: grab;
  -webkit-tap-highlight-color: transparent;
}
.cg-mb[data-decoration='default'] .cg-mb__viewport {
  background:
    radial-gradient(60% 70% at 0% 0%, color-mix(in srgb, var(--mb-accent) 16%, transparent), transparent 70%),
    radial-gradient(50% 60% at 100% 100%, color-mix(in srgb, var(--mb-accent) 9%, transparent), transparent 70%),
    var(--mb-board);
}
/* Until the script runs, the board scrolls natively; after that it pans. */
.cg-mb__viewport[data-ready] {
  overflow: hidden;
  touch-action: pan-y pinch-zoom;
}
.cg-mb__viewport[data-ready][data-move] {
  touch-action: none;
}
.cg-mb__viewport[data-dragging] {
  cursor: grabbing;
  user-select: none;
  -webkit-user-select: none;
}
.cg-mb__world {
  position: absolute;
  top: 0;
  left: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  transform-origin: 0 0;
  border-radius: 28px;
  background-color: var(--mb-sheet);
  background-image: radial-gradient(circle, var(--mb-dot) 1.3px, transparent 1.8px);
  background-size: 26px 26px;
  box-shadow: inset 0 0 0 1px var(--mb-line);
}
.cg-mb__viewport[data-glide] .cg-mb__world {
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

/* Cards */
.cg-mb__card {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: var(--w);
  min-height: var(--h);
  padding: 10px;
  border: 1px solid var(--mb-line);
  border-radius: 10px;
  background: var(--mb-card);
  color: var(--mb-fg);
  box-shadow: var(--mb-shadow);
  transform: translate(var(--x), var(--y)) rotate(var(--r));
  transition: box-shadow 0.25s ease, transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: transform;
}
.cg-mb__viewport:not([data-dragging]) .cg-mb__card:hover {
  box-shadow: var(--mb-shadow-lift);
  transform: translate(var(--x), var(--y)) rotate(var(--r)) translateY(-5px) scale(1.035);
  z-index: 1;
}
.cg-mb__card[data-kind='note'] {
  padding: 0;
  border: 0;
  background: transparent;
}
.cg-mb__card:not([data-kind='note'])::before {
  content: '';
  position: absolute;
  top: -7px;
  left: 50%;
  width: 13px;
  height: 13px;
  margin-left: -6.5px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 30%, var(--mb-pin-shine), var(--mb-pin) 60%, color-mix(in srgb, var(--mb-pin) 60%, #000) 100%);
  box-shadow: 0 3px 4px rgb(0 0 0 / 0.45);
}
.cg-mb__art {
  --mb-art-bg: color-mix(in srgb, var(--tone) 16%, var(--mb-card));
  display: block;
  flex: none;
  height: 132px;
  overflow: hidden;
  border-radius: 9px;
  background: var(--mb-art-bg);
  color: var(--tone);
}
.cg-mb__art-svg {
  display: block;
  width: 100%;
  height: 100%;
}
.cg-mb__art-cut {
  fill: var(--mb-art-bg);
}
.cg-mb__chip {
  display: block;
  flex: none;
  height: 92px;
  border-radius: 9px;
  background: var(--tone);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--mb-fg) 14%, transparent);
}
.cg-mb__specimen {
  display: grid;
  flex: none;
  place-items: center;
  align-content: center;
  gap: 4px;
  height: 116px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--mb-accent) 14%, var(--mb-card));
  color: var(--mb-fg);
  font-family: var(--cg-font-display, Georgia, serif);
  font-size: 58px;
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1;
}
.cg-mb__glyphs {
  color: var(--mb-muted);
  font: 500 12px/1 var(--mb-mono);
  letter-spacing: 0.18em;
}
.cg-mb__cap {
  display: grid;
  gap: 3px;
  margin: 10px 4px 2px;
}
.cg-mb__name,
.cg-mb__text,
.cg-mb__note-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.cg-mb__name {
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}
.cg-mb__text {
  -webkit-line-clamp: 3;
  line-clamp: 3;
  color: var(--mb-muted);
  font-size: 12.5px;
  line-height: 1.4;
}
.cg-mb__note {
  position: relative;
  box-sizing: border-box;
  display: grid;
  align-content: start;
  gap: 8px;
  min-height: var(--h);
  padding: 26px 18px 18px;
  border-radius: 4px 4px 16px 4px;
  background: var(--mb-paper);
  color: var(--mb-paper-ink);
  box-shadow: var(--mb-shadow);
}
.cg-mb__tape {
  position: absolute;
  top: -9px;
  left: 50%;
  width: 72px;
  height: 20px;
  border: 1px solid rgb(0 0 0 / 0.06);
  background: rgb(255 255 255 / 0.42);
  transform: translateX(-50%) rotate(-3deg);
}
.cg-mb__note-title {
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: 16px;
  font-weight: 650;
  line-height: 1.25;
  overflow-wrap: anywhere;
}
.cg-mb__note-text {
  -webkit-line-clamp: 7;
  line-clamp: 7;
  color: var(--mb-paper-soft);
  font-size: 14px;
  line-height: 1.45;
}
.cg-mb__empty {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  padding: 24px;
  color: var(--mb-muted);
  font-size: 15px;
  text-align: center;
  overflow-wrap: anywhere;
  pointer-events: none;
}

/* Mini-map: decorative, the board itself is the control */
.cg-mb__mini {
  position: absolute;
  right: 12px;
  bottom: 12px;
  box-sizing: border-box;
  width: min(168px, 34%);
  height: auto;
  max-height: 120px;
  padding: 6px;
  border: 1px solid var(--mb-line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--mb-card) 90%, transparent);
  box-shadow: var(--mb-shadow);
  pointer-events: none;
}
.cg-mb__mini-board {
  fill: var(--mb-sheet);
}
.cg-mb__mini-card {
  fill: color-mix(in srgb, var(--mb-fg) 32%, transparent);
}
.cg-mb__mini-card[data-kind='note'] {
  fill: var(--mb-paper);
}
.cg-mb__mini-view {
  fill: color-mix(in srgb, var(--mb-accent) 16%, transparent);
  stroke: var(--mb-strong);
  stroke-width: 2;
}

.cg-mb__help {
  margin: 0;
  color: var(--mb-muted);
  font-size: 13px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.cg-mb__sr {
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

@container (max-width: 480px) {
  .cg-mb__mini {
    width: 104px;
    max-height: 80px;
  }
  .cg-mb__tools {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-mb__btn,
  .cg-mb__card,
  .cg-mb__viewport[data-glide] .cg-mb__world {
    transition: none;
  }
  .cg-mb__viewport:not([data-dragging]) .cg-mb__card:hover {
    transform: translate(var(--x), var(--y)) rotate(var(--r));
  }
}

@media (forced-colors: active) {
  .cg-mb__btn,
  .cg-mb__zoom,
  .cg-mb__viewport,
  .cg-mb__card,
  .cg-mb__mini {
    border-color: CanvasText;
  }
  .cg-mb__zoom .cg-mb__btn {
    border-color: transparent;
  }
  .cg-mb__move[aria-pressed='true'] {
    forced-color-adjust: none;
    border-color: Highlight;
    background: Highlight;
    color: HighlightText;
  }
  .cg-mb__btn[aria-disabled='true'] {
    color: GrayText;
  }
  .cg-mb__note {
    border: 1px solid CanvasText;
  }
  .cg-mb__card:not([data-kind='note'])::before {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-mb__mini-card {
    fill: GrayText;
  }
  .cg-mb__mini-view {
    fill: none;
    stroke: Highlight;
  }
}
`;export{e as default};