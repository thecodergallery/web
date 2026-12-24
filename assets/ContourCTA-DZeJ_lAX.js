var e=`[data-mech][data-theme] {
  --cc-lines: var(--s-ink);
  --cc-ink: var(--s-ink);
  --cc-bg: var(--s-ground);
  --cc-card: var(--s-face);
  background: var(--s-ground);
}
[data-mech] [data-m~='plain'] {
  border: 1px solid color-mix(in srgb, var(--s-ink) 24%, transparent);
  border-radius: 18px;
  background: var(--s-face);
  box-shadow: var(--s-lift);
}
[data-mech] [data-m~='pane'] {
  --cc-ink: var(--s-ink);
  --cc-lines: var(--s-ink);
}
`;export{e as default};