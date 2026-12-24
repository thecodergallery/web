var e=`[data-mech][data-theme] {
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: 0px;
  --vt-bg: var(--g-ground);
  --vt-fg: var(--g-ink);
  --vt-muted: var(--g-muted);
  --vt-border: var(--g-rim);
  --vt-control: color-mix(in srgb, var(--g-ink) 62%, transparent);
  --vt-tint: var(--g-fill);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] article[data-m~='pane'] {
  padding: 10px 10px 16px;
}
[data-mech] article[data-m~='pane'] > :not([data-m~='slab'], :has(> [data-m~='slab'])) {
  padding-inline: 8px;
}
`;export{e as default};