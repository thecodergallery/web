var e=`[data-mech][data-theme] {
  --gr-bg: var(--s-ground);
  --gr-fg: var(--s-ink);
  --gr-muted: var(--s-muted);
  --gr-line: var(--s-rim);
  --gr-control: var(--s-edge);
  --gr-hover: var(--s-hover);
  background: var(--s-ground);
}
[data-mech] [data-m~='pane'] {
  padding: clamp(18px, 2.6cqi, 32px);
}

[data-mech] ul:has(> li > [data-m~='key']) {
  gap: 8px;
}
`;export{e as default};