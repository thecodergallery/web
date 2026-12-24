var e=`[data-mech][data-theme] {
  --bl-bg: var(--g-ground);
  --bl-fg: var(--g-ink);
  --bl-muted: var(--g-muted);
  --bl-line: var(--g-rim);
  --bl-card: var(--g-pane);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] li > [data-m~='slab'] {
  padding: 12px 12px 18px;
}
[data-mech] li > [data-m~='slab'] > :not([data-m~='cover']) {
  margin-inline: 8px;
}
[data-mech] [data-m~='cover'] {
  border-radius: 14px;
}
[data-mech] a[data-m~='note'] {
  padding: 10px 16px;
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: var(--g-pane);
}
`;export{e as default};