var e=`.cg-kanban {
  --kb-accent: var(--cg-accent, var(--kb-accent-prop, #93c79c));
  --kb-strong: color-mix(in oklab, var(--kb-accent) 50%, #0b2a16);
  --kb-focus: var(--cg-focus, var(--kb-ring));
  --kb-paper: var(--cg-paper, var(--kb-paper-default));
  --kb-ink: var(--cg-ink, #1e2a21);
  --kb-ink-muted: color-mix(in oklab, var(--kb-ink) 72%, var(--kb-paper));
  --kb-tag-bg: color-mix(in oklab, var(--kb-accent) 30%, var(--kb-paper));
  --kb-tag-fg: color-mix(in oklab, var(--kb-accent) 22%, #0b2014);
  position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: clamp(14px, 3vw, 22px);
  isolation: isolate;
  border: 1px solid var(--kb-border);
  border-radius: 20px;
  background: var(--kb-bg);
  color: var(--kb-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-kanban[data-theme='dark'] {
  --kb-bg: var(--cg-card, #101814);
  --kb-fg: var(--cg-card-fg, var(--cg-fg, #e8efe6));
  --kb-muted: var(--cg-muted, #9fb0a2);
  --kb-border: var(--cg-border, #24332a);
  --kb-col: color-mix(in oklab, var(--kb-bg) 94%, var(--kb-fg));
  --kb-paper-default: #f1ead8;
  --kb-paper-edge: #d9cfb6;
  --kb-ring: var(--kb-accent);
  --kb-shadow: 0 1px 0 rgb(0 0 0 / 0.25), 0 10px 18px -12px rgb(0 0 0 / 0.7);
}
.cg-kanban[data-theme='light'] {
  --kb-bg: var(--cg-card, #f3f1e8);
  --kb-fg: var(--cg-card-fg, var(--cg-fg, #1d2a22));
  --kb-muted: var(--cg-muted, #566152);
  --kb-border: var(--cg-border, #d7dccd);
  --kb-col: color-mix(in oklab, var(--kb-bg) 93%, #5b6b4f);
  --kb-paper-default: #fffdf7;
  --kb-paper-edge: #ddd6c2;
  --kb-ring: var(--kb-strong);
  --kb-shadow: 0 1px 0 rgb(60 50 20 / 0.08), 0 10px 18px -14px rgb(40 50 30 / 0.45);
}
.cg-kanban::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(55% 160px at 0% 0%, color-mix(in oklab, var(--kb-accent) 18%, transparent), transparent 75%),
    radial-gradient(40% 140px at 100% 100%, color-mix(in oklab, var(--kb-accent) 10%, transparent), transparent 75%);
  pointer-events: none;
}
.cg-kanban[data-decoration='none']::before {
  display: none;
}
.cg-kanban[data-dragging] {
  cursor: grabbing;
  user-select: none;
  -webkit-user-select: none;
}

/* Header */
.cg-kanban__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  margin-bottom: 14px;
}
.cg-kanban__title {
  margin: 0;
  min-width: 0;
  font: 600 clamp(17px, 2.4vw, 20px) / 1.25 var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.cg-kanban__note {
  padding: 4px 9px;
  border: 1px solid var(--kb-border);
  border-radius: 999px;
  color: var(--kb-muted);
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 1.2;
  text-transform: uppercase;
}
.cg-kanban__hint {
  flex-basis: 100%;
  margin: 0;
  color: var(--kb-muted);
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-kanban__hint[data-on] {
  color: var(--kb-fg);
  font-weight: 600;
}
.cg-kanban__hint[data-on]::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 8px;
  border-radius: 50%;
  background: var(--kb-accent);
  vertical-align: 0.05em;
}

/* Board and columns */
.cg-kanban__board {
  contain: inline-size;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
  padding: 2px 2px 10px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
}
.cg-kanban__col {
  position: relative;
  flex: 0 0 min(288px, 86%);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 0;
  padding: 10px 6px 6px;
  border: 1px solid var(--kb-border);
  border-radius: 14px;
  background: var(--kb-col);
}
.cg-kanban__col-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 0 8px 8px;
}
.cg-kanban__col-title {
  min-width: 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.01em;
  overflow-wrap: anywhere;
}
.cg-kanban__count {
  flex: none;
  min-width: 26px;
  padding: 3px 8px;
  box-sizing: border-box;
  border-radius: 999px;
  background: color-mix(in oklab, var(--kb-fg) 9%, transparent);
  color: var(--kb-fg);
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  text-align: center;
}
.cg-kanban__list {
  display: grid;
  align-content: start;
  gap: 8px;
  max-height: var(--kb-list-h);
  margin: 0;
  padding: 5px;
  overflow-y: auto;
  list-style: none;
  scrollbar-width: thin;
}
.cg-kanban__item {
  display: block;
  min-width: 0;
}
.cg-kanban__item[data-gone] {
  display: none;
}
.cg-kanban__empty,
.cg-kanban__none {
  display: grid;
  place-items: center;
  min-height: 88px;
  margin: 0 5px 5px;
  padding: 12px;
  border: 2px dashed color-mix(in oklab, var(--kb-muted) 55%, transparent);
  border-radius: 10px;
  color: var(--kb-muted);
  font-size: 13px;
  text-align: center;
}
.cg-kanban__none {
  flex: 1;
  margin: 0;
}

/* Paper cards */
.cg-kanban__card {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  align-items: start;
  box-sizing: border-box;
  width: 100%;
  min-height: 56px;
  margin: 0;
  padding: 12px 12px 12px 4px;
  border: 1px solid var(--kb-paper-edge);
  border-radius: 10px;
  background-color: var(--kb-paper);
  background-image: linear-gradient(180deg, color-mix(in oklab, var(--kb-paper) 92%, #fff) 0%, transparent 40%);
  box-shadow: var(--kb-shadow);
  color: var(--kb-ink);
  font: inherit;
  text-align: left;
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}
.cg-kanban[data-decoration='none'] .cg-kanban__card {
  background-image: none;
}
.cg-kanban__card:hover {
  box-shadow: var(--kb-shadow), 0 0 0 1px color-mix(in oklab, var(--kb-accent) 60%, transparent);
}
.cg-kanban__card:focus-visible {
  outline: 2px solid var(--kb-focus);
  outline-offset: 2px;
}
.cg-kanban__card[data-held] {
  border-color: var(--kb-strong);
  box-shadow: inset 4px 0 0 var(--kb-strong), 0 16px 26px -14px rgb(0 0 0 / 0.65);
  transform: rotate(-1.2deg) translateY(-2px);
}
.cg-kanban__grip {
  display: grid;
  place-items: center;
  align-self: stretch;
  margin: -12px 0;
  padding: 12px 0;
  color: var(--kb-ink-muted);
  fill: currentColor;
  touch-action: none;
  cursor: grab;
}
.cg-kanban__body {
  display: grid;
  gap: 4px;
  min-width: 0;
}
.cg-kanban__card-title {
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-kanban__card-note {
  color: var(--kb-ink-muted);
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cg-kanban__tag {
  justify-self: start;
  margin-top: 2px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--kb-tag-bg);
  color: var(--kb-tag-fg);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

/* Drag */
.cg-kanban__ph {
  box-sizing: border-box;
  border: 2px dashed var(--kb-ring);
  border-radius: 10px;
  background: color-mix(in oklab, var(--kb-accent) 12%, transparent);
}
.cg-kanban__ghost {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 20;
  pointer-events: none;
  will-change: transform;
}
.cg-kanban__card[data-ghost] {
  box-shadow: 0 24px 40px -18px rgb(0 0 0 / 0.7), 0 0 0 2px var(--kb-ring);
  cursor: grabbing;
}

.cg-kanban__sr {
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
  .cg-kanban__card {
    transition: none;
  }
  .cg-kanban__card[data-held] {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-kanban::before {
    display: none;
  }
  .cg-kanban__card {
    border-color: ButtonText;
  }
  .cg-kanban__card[data-held],
  .cg-kanban__ph {
    border-color: Highlight;
    border-width: 2px;
  }
  .cg-kanban__card[data-ghost] {
    border-color: Highlight;
  }
  .cg-kanban__tag,
  .cg-kanban__count {
    border: 1px solid CanvasText;
  }
}
`;export{e as default};