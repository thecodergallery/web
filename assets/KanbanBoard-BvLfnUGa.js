var e=`[data-mech][data-theme] {
  --kb-bg: var(--g-pane);
  --kb-fg: var(--g-ink);
  --kb-muted: var(--g-muted);
  --kb-border: var(--g-rim);
  --kb-paper-default: var(--g-pane);
  --kb-shadow: 0 0 transparent;
}
/* Cards lift off their column, so they are lighter than it. */
[data-mech] [data-m~='well'] [data-m~='slab'] {
  background: var(--g-fill);
}
`;export{e as default};