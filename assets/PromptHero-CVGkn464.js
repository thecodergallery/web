var e=`[data-mech][data-theme] {
  --ph-bg: var(--s-ground);
  --ph-fg: var(--s-ink);
  --ph-muted: var(--s-muted);
  --ph-card: var(--s-ground);
  --ph-card-fg: var(--s-ink);
  --ph-border: var(--s-rim);
  --ph-control: var(--s-edge);
  background: var(--s-ground);
}
[data-mech] [data-m~='pane'] {
  padding: clamp(16px, 2cqi, 24px);
}
[data-mech] ul:has(> li > [data-m~='key']) {
  gap: 8px;
}
[data-mech] ul:has(> li > [data-m~='key']) {
  display: grid;
}
[data-mech] li:has(> [data-m~='key']) {
  border: 0;
}
[data-mech] li > [data-m~='key'] {
  padding-inline: 12px;
}
`;export{e as default};