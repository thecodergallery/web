var e=`.announcement-bar {
  --ab-bg: var(--cg-bg, #1b1b18);
  --ab-fg: var(--cg-fg, #ece8df);
  --ab-muted: var(--cg-muted, rgba(236, 232, 223, 0.6));
  --ab-line: var(--cg-border, rgba(236, 232, 223, 0.12));
  --ab-ink: var(--cg-ink, #121210);
  display: grid;
  grid-template-rows: 1fr;
  container-type: inline-size;
  background: var(--ab-bg);
  color: var(--ab-fg);
  transition: grid-template-rows 0.45s cubic-bezier(0.65, 0, 0.25, 1);
}

.announcement-bar[data-theme='light'] {
  --ab-bg: var(--cg-bg, #121210);
  --ab-fg: var(--cg-fg, #f4f1ea);
  --ab-muted: var(--cg-muted, rgba(244, 241, 234, 0.62));
  --ab-line: var(--cg-border, rgba(244, 241, 234, 0.14));
}

.announcement-bar[data-closed] {
  grid-template-rows: 0fr;
}

.announcement-bar__clip {
  min-height: 0;
  overflow: hidden;
  border-bottom: 1px solid var(--ab-line);
  transition: border-color 0.45s;
}

.announcement-bar[data-closed] .announcement-bar__clip {
  border-bottom-color: transparent;
}

.announcement-bar__inner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: 1320px;
  min-height: 44px;
  margin: 0 auto;
  padding: 0 clamp(12px, 3cqi, 32px);
}

.announcement-bar__track {
  display: grid;
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.announcement-bar__message {
  grid-area: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 0;
  margin: 0;
  padding: 10px 0;
  font-size: 14px;
  line-height: 1.35;
  transition:
    transform 0.6s cubic-bezier(0.65, 0, 0.25, 1),
    opacity 0.6s;
}

.announcement-bar__message[data-state='in'] {
  opacity: 0;
  transform: translateY(100%);
  pointer-events: none;
}

.announcement-bar__message[data-state='out'] {
  opacity: 0;
  transform: translateY(-100%);
  pointer-events: none;
}

.announcement-bar__tag {
  flex: none;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--ab-accent);
  color: var(--ab-ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.announcement-bar__text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.announcement-bar__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  color: var(--cg-accent-text,color-mix(in srgb,var(--ab-fg) 68%,var(--ab-accent)));
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.announcement-bar__arrow {
  transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);
}

.announcement-bar__link:hover .announcement-bar__arrow {
  transform: translateX(4px);
}

.announcement-bar__count {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.announcement-bar__count-label {
  margin-right: 4px;
  color: var(--ab-muted);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.announcement-bar__unit {
  padding: 3px 6px;
  border: 1px solid var(--ab-line);
  border-radius: 6px;
  color: var(--cg-accent-text,color-mix(in srgb,var(--ab-fg) 68%,var(--ab-accent)));
}

.announcement-bar__unit-name {
  margin-left: 1px;
  color: var(--ab-muted);
}

.announcement-bar__close {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: var(--ab-muted);
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.announcement-bar__close:hover {
  background: var(--ab-line);
  color: var(--ab-fg);
}

.announcement-bar__close-icon {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
}

@container (max-width: 640px) {
  .announcement-bar__count {
    display: none;
  }

  .announcement-bar__message {
    justify-content: flex-start;
    font-size: 13px;
  }
}

@container (max-width: 420px) {
  .announcement-bar__tag {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .announcement-bar,
  .announcement-bar__message {
    transition: none;
  }
}
`;export{e as default};