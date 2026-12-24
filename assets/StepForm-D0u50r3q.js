var e=`[data-mech][data-theme] {
  --step-bg: var(--g-pane);
  --step-fg: var(--g-ink);
  --step-muted: var(--g-muted);
  --step-border: var(--g-rim);
}
[data-mech] [data-state='current'] [data-m~='cap'],
[data-mech] [data-state='done'] [data-m~='cap'] {
  border-color: transparent;
  background: var(--g-a);
  color: var(--cg-on-accent, oklch(from var(--g-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}
[data-mech] [data-state='current'] [data-m~='cap'] {
  outline: 4px solid color-mix(in srgb, var(--g-a) 30%, transparent);
}
`;export{e as default};