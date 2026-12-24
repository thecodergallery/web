var e=`[data-mech][data-theme] {
  --bf-bg: var(--g-ground);
  --bf-fg: var(--g-ink);
  --bf-muted: var(--g-muted);
  --bf-line: var(--g-rim);
  --bf-card: var(--g-pane);
  --bf-screen: var(--g-well);
  --bf-soft: color-mix(in srgb, var(--g-ink) 18%, transparent);
  background: var(--g-backdrop), var(--g-ground);
  /* The intro runs wide on a tablet, so the stripes start later. */
  --g-from: 63%;
}
[data-mech] kbd {
  border: 1px solid var(--g-rim);
  background: var(--g-hover);
  color: var(--g-ink);
  box-shadow: none !important;
}
`;export{e as default};