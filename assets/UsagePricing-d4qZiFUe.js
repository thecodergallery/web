var e=`[data-mech][data-theme] {
  --upr-bg: var(--g-ground);
  --upr-fg: var(--g-ink);
  --upr-muted: var(--g-muted);
  --upr-border: var(--g-rim);
  --upr-rail: color-mix(in srgb, var(--g-ink) 26%, transparent);
  --upr-panel: var(--g-fill);
  --upr-thumb: 38px;
  --upr-strong: var(--g-ink);
  background: var(--g-backdrop), var(--g-ground);
}
/* The numbers sit in the glass, without dark windows. */
[data-mech] [data-drum] {
  gap: 0;
}
[data-mech] [data-drum-col] {
  width: 0.62em;
  background: none;
  color: inherit;
}
/* The three panes share one side padding, and the sliders fill their pane when the estimate is taller. */
[data-mech] [data-m~='pane'] {
  padding-inline: clamp(18px, 3cqi, 28px);
}
[data-mech] [data-m~='pane'][role='group'] {
  align-self: stretch;
  align-content: space-evenly;
}
[data-mech] [data-m~='tag'] {
  border: 1px solid var(--g-rim);
  background: var(--g-fill);
  color: var(--g-ink);
}
[data-mech] [data-m~='fader']::-webkit-slider-thumb {
  margin-top: -11px;
}
/* The plans: tiles with room around them, in one pane. */
[data-mech] [data-m~='pane']:has([data-m~='slab']) {
  padding-block: clamp(18px, 2.2cqi, 24px);
}
[data-mech] ul:has(> [data-m~='slab']) {
  gap: 12px;
  border: 0;
}
[data-mech] [data-m~='slab'] {
  padding: 18px;
}
[data-mech] [data-m~='slab']::before {
  display: none;
}
[data-mech] [data-m~='slab'][data-best] {
  border-color: var(--g-a);
  background: var(--g-fill);
}
[data-mech] [data-m~='slab'] [data-m~='cap'] {
  padding: 2px 9px 2px 6px;
}
/* Side by side, the best plan has no link of its own: keep its price level with the others. */
@container (min-width: 880px) {
  [data-mech] [data-m~='slab'][data-best] {
    padding-bottom: 56px;
  }
}
/* On a tablet four plans make two rows of two, so none is left alone. */
@container (min-width: 480px) and (max-width: 879px) {
  [data-mech] ul:has(> [data-m~='slab']:nth-child(4):last-child) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
`;export{e as default};