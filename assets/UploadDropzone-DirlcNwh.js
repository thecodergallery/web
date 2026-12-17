var e=`.cg-drop {
  --drop-accent: var(--cg-accent, var(--drop-accent-prop, #3ee0a1));
  --drop-focus: var(--cg-focus, var(--drop-strong));
  --drop-ink: var(--cg-ink, #062218);
  position: relative;
  box-sizing: border-box;
  display: grid;
  gap: 12px;
  width: 100%;
  max-width: 640px;
  container-type: inline-size;
  color: var(--drop-fg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-drop[data-theme='dark'] {
  --drop-bg: var(--cg-card, #0e1613);
  --drop-fg: var(--cg-card-fg, var(--cg-fg, #eaf6f0));
  --drop-muted: var(--cg-muted, #93a89f);
  --drop-border: var(--cg-border, #24352f);
  --drop-strong: var(--drop-accent);
  --drop-danger: #ff8f8f;
  --drop-track: color-mix(in oklab, var(--drop-fg) 12%, var(--drop-bg));
}
.cg-drop[data-theme='light'] {
  --drop-bg: var(--cg-card, #ffffff);
  --drop-fg: var(--cg-card-fg, var(--cg-fg, #10201a));
  --drop-muted: var(--cg-muted, #55675f);
  --drop-border: var(--cg-border, #d5e2dc);
  --drop-strong: color-mix(in oklab, var(--drop-accent) 66%, #000);
  --drop-danger: #c42b2b;
  --drop-track: color-mix(in oklab, var(--drop-fg) 10%, var(--drop-bg));
}

/* Drop area */
.cg-drop__zone {
  position: relative;
  border-radius: 20px;
}
.cg-drop__zone::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(70% 90% at 50% 0%, color-mix(in oklab, var(--drop-accent) 24%, transparent), transparent 70%);
  opacity: 0.5;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.cg-drop[data-decoration='none'] .cg-drop__zone::before {
  display: none;
}
.cg-drop__zone[data-dragging]::before {
  opacity: 1;
}
.cg-drop__input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
  opacity: 0;
}
.cg-drop__button {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  min-height: 200px;
  padding: 28px 20px;
  border: 1.5px dashed color-mix(in oklab, var(--drop-strong) 55%, var(--drop-border));
  border-radius: 20px;
  background: color-mix(in oklab, var(--drop-bg) 92%, transparent);
  color: var(--drop-fg);
  font: inherit;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}
.cg-drop__button:hover {
  border-color: var(--drop-strong);
}
.cg-drop__button:focus-visible {
  outline: 2px solid var(--drop-focus);
  outline-offset: 3px;
}
.cg-drop__button:disabled {
  cursor: not-allowed;
  border-style: solid;
  border-color: var(--drop-border);
  color: var(--drop-muted);
}
.cg-drop__zone[data-dragging] .cg-drop__button {
  border-style: solid;
  border-color: var(--drop-strong);
  background: color-mix(in oklab, var(--drop-accent) 10%, var(--drop-bg));
}
.cg-drop__badge {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  margin-bottom: 4px;
  border-radius: 16px;
  background: var(--drop-accent);
  color: var(--drop-ink);
  box-shadow: 0 10px 30px -12px color-mix(in oklab, var(--drop-accent) 80%, transparent);
  transition: transform 0.35s cubic-bezier(0.2, 0.9, 0.2, 1);
}
.cg-drop[data-decoration='none'] .cg-drop__badge {
  box-shadow: none;
}
.cg-drop__button:disabled .cg-drop__badge {
  background: var(--drop-track);
  color: var(--drop-muted);
}
.cg-drop__zone[data-dragging] .cg-drop__badge {
  transform: translateY(-6px) scale(1.06);
}
.cg-drop__title {
  font-family: var(--cg-font-display, inherit);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-drop__hint {
  max-width: 44ch;
  color: var(--drop-muted);
  font-size: 14px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.cg-drop__demo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--drop-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-drop__dot {
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--drop-strong);
}

/* File list */
.cg-drop__list {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-drop__row {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 72px;
  box-sizing: border-box;
  padding: 10px 8px 10px 10px;
  border: 1px solid var(--drop-border);
  border-radius: 16px;
  background: var(--drop-bg);
}
.cg-drop__row[data-status='invalid'],
.cg-drop__row[data-status='error'] {
  border-color: color-mix(in oklab, var(--drop-danger) 55%, var(--drop-border));
}
.cg-drop__thumb {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--drop-track);
  overflow: hidden;
}
.cg-drop__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.cg-drop__ext {
  color: var(--drop-muted);
  font: 600 11px/1 var(--cg-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.04em;
}
.cg-drop__check {
  position: absolute;
  right: 3px;
  bottom: 3px;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--drop-accent);
  color: var(--drop-ink);
}
.cg-drop__info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
}
.cg-drop__name {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  font-size: 15px;
  font-weight: 550;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-drop__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  color: var(--drop-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-drop__size {
  font-variant-numeric: tabular-nums;
}
.cg-drop__status {
  min-width: 0;
  overflow-wrap: anywhere;
  font-variant-numeric: tabular-nums;
}
.cg-drop__row[data-status='done'] .cg-drop__status {
  color: var(--drop-strong);
  font-weight: 600;
}
.cg-drop__row[data-status='invalid'] .cg-drop__status,
.cg-drop__row[data-status='error'] .cg-drop__status {
  color: var(--drop-danger);
}
.cg-drop__bar {
  position: relative;
  display: block;
  height: 6px;
  margin-top: 2px;
  border-radius: 6px;
  background: var(--drop-track);
  overflow: hidden;
}
.cg-drop__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--drop-strong);
  transform: scaleX(calc(var(--drop-p, 0) / 100));
  transform-origin: left;
  transition: transform 0.3s ease;
}
.cg-drop__row[data-status='error'] .cg-drop__fill {
  background: var(--drop-danger);
}
.cg-drop__row[data-status='canceled'] .cg-drop__fill {
  background: var(--drop-muted);
}
.cg-drop__actions {
  display: flex;
  flex: none;
  gap: 2px;
}
.cg-drop__act {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--drop-muted);
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease;
}
.cg-drop__act:hover {
  color: var(--drop-fg);
  background: var(--drop-track);
}
.cg-drop__act:focus-visible {
  outline: 2px solid var(--drop-focus);
  outline-offset: 1px;
}
.cg-drop__sr {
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

@container (max-width: 380px) {
  .cg-drop__button {
    min-height: 170px;
    padding: 22px 14px;
  }
  .cg-drop__thumb {
    width: 40px;
    height: 40px;
  }
  .cg-drop__row {
    gap: 10px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-drop__zone::before,
  .cg-drop__button,
  .cg-drop__badge,
  .cg-drop__fill,
  .cg-drop__act {
    transition: none;
  }
  .cg-drop__zone[data-dragging] .cg-drop__badge {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-drop__zone::before {
    display: none;
  }
  .cg-drop__button,
  .cg-drop__row {
    border-color: CanvasText;
  }
  .cg-drop__zone[data-dragging] .cg-drop__button {
    border-color: Highlight;
    border-width: 3px;
  }
  .cg-drop__badge,
  .cg-drop__check,
  .cg-drop__dot {
    forced-color-adjust: none;
    background: Highlight;
    color: HighlightText;
  }
  .cg-drop__bar {
    border: 1px solid CanvasText;
  }
  .cg-drop__fill {
    forced-color-adjust: none;
    background: Highlight;
  }
  .cg-drop__act {
    border: 1px solid ButtonText;
  }
}
`;export{e as default};