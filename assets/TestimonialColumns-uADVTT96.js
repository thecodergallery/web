var e=`[data-mech][data-theme] {
  --paper: var(--g-ground);
  --ink: var(--g-ink);
  --muted: var(--g-muted);
  --line: var(--g-rim);
  --soft: color-mix(in srgb, var(--g-ink) 13%, transparent);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] [data-m~='lead'],
[data-mech] [data-m~='tape'] {
  overflow: hidden;
  border-radius: 20px;
}
`;export{e as default};