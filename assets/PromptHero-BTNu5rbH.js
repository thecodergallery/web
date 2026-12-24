var e=`[data-mech][data-theme] {
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: min(200px, 15cqi);
  --ph-bg: var(--g-ground);
  --ph-fg: var(--g-ink);
  --ph-muted: var(--g-muted);
  --ph-card: var(--g-ground);
  --ph-card-fg: var(--g-ink);
  --ph-border: var(--g-rim);
  --ph-control: color-mix(in srgb, var(--g-ink) 62%, transparent);
  background: var(--g-backdrop), var(--g-ground);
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