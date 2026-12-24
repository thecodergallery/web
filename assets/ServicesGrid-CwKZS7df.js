var e=`[data-mech][data-theme] {
  --sg-bg: var(--g-ground);
  --sg-fg: var(--g-ink);
  --sg-muted: var(--g-muted);
  --sg-line: var(--g-rim);
  --sg-card: var(--g-pane);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] [data-m~='slab'][data-featured] {
  border-color: color-mix(in srgb, #fff 45%, transparent);
  background: var(--g-a);
}
[data-mech] [data-featured] [data-m~='tag'] {
  border-color: color-mix(in srgb, var(--sg-ink) 24%, transparent);
  background: color-mix(in srgb, var(--sg-ink) 8%, transparent);
  color: var(--sg-ink);
}
`;export{e as default};