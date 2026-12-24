var e=`[data-mech][data-theme] {
  --sg-bg: var(--s-ground);
  --sg-fg: var(--s-ink);
  --sg-muted: var(--s-muted);
  --sg-line: var(--s-rim);
  --sg-card: var(--s-face);
  background: var(--s-ground);
}
[data-mech] [data-m~='slab'][data-featured] {
  border-color: var(--s-a);
  background: var(--s-a);
  color: var(--sg-ink);
}
[data-mech] [data-featured] [data-m~='tag'] {
  border-color: color-mix(in srgb, var(--sg-ink) 24%, transparent);
  background: color-mix(in srgb, var(--sg-ink) 8%, transparent);
  color: var(--sg-ink);
}
`;export{e as default};