var e=`[data-mech][data-theme] {
  --paper: var(--g-ground);
  --ink: var(--g-ink);
  --muted: var(--g-muted);
  --line: var(--g-rim);
  --soft: var(--g-fill);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] [data-m~='pane'] {
  padding: clamp(16px, 2cqi, 24px);
}
[data-mech] ol > li:not(:last-child) {
  padding-bottom: 16px;
}
`;export{e as default};