var e=`[data-mech][data-theme] {
  --paper: var(--s-ground);
  --ink: var(--s-ink);
  --muted: var(--s-muted);
  --line: var(--s-rim);
  --soft: color-mix(in srgb, var(--s-ink) 13%, transparent);
  background: var(--s-ground);
}
[data-mech] [data-m~='lead'],
[data-mech] [data-m~='tape'] {
  overflow: hidden;
  border-radius: 24px;
}
`;export{e as default};