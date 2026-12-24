var e=`[data-mech][data-theme] {
  --step-bg: var(--s-face);
  --step-fg: var(--s-ink);
  --step-muted: var(--s-muted);
  --step-border: var(--s-rim);
}
[data-mech] [data-state='current'] [data-m~='cap'],
[data-mech] [data-state='done'] [data-m~='cap'] {
  border-color: transparent;
  background: var(--s-a);
  color: var(--s-on);
}
[data-mech] [data-state='current'] [data-m~='cap'] {
  outline: 4px solid color-mix(in srgb, var(--s-a) 30%, transparent);
}
`;export{e as default};