var e=`[data-mech][data-theme] {
  --vt-bg: var(--s-ground);
  --vt-fg: var(--s-ink);
  --vt-muted: var(--s-muted);
  --vt-border: var(--s-rim);
  --vt-control: var(--s-edge);
  --vt-tint: var(--s-hollow);
  background: var(--s-ground);
}
[data-mech] article[data-m~='pane'] {
  padding: 10px 10px 16px;
}
[data-mech] article[data-m~='pane'] > :not([data-m~='slab'], :has(> [data-m~='slab'])) {
  padding-inline: 8px;
}
`;export{e as default};