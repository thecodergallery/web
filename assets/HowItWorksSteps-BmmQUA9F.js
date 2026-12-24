var e=`[data-mech][data-theme] {
  --hw-bg: var(--g-ground);
  --hw-fg: var(--g-ink);
  --hw-muted: var(--g-muted);
  --hw-line: var(--g-rim);
  --hw-card: var(--g-pane);
  background: var(--g-backdrop), var(--g-ground);
}
/* Solid, so the line between the steps doesn't run through them. */
[data-mech] [data-m~='node'] {
  background: var(--g-solid);
}
[data-mech] [data-on] [data-m~='node'] {
  border-color: transparent;
  background: var(--g-a);
  color: var(--cg-on-accent, oklch(from var(--g-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}
`;export{e as default};