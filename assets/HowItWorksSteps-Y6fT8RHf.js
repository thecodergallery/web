var e=`[data-mech][data-theme] {
  --hw-bg: var(--s-ground);
  --hw-fg: var(--s-ink);
  --hw-muted: var(--s-muted);
  --hw-line: var(--s-rim);
  --hw-card: var(--s-face);
  background: var(--s-ground);
}
/* Solid, so the line between the steps doesn't run through them. */
[data-mech] [data-m~='node'] {
  background: var(--s-face);
}
[data-mech] [data-on] [data-m~='node'] {
  border-color: transparent;
  background: var(--s-a);
  color: var(--s-on);
}
`;export{e as default};