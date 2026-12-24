var e=`[data-mech][data-theme] {
  --cs-bg: var(--g-ground);
  --cs-fg: var(--g-ink);
  --cs-muted: var(--g-muted);
  --cs-line: var(--g-rim);
  --cs-panel: var(--g-pane);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] dl[data-m~='pane'] {
  padding: 4px clamp(16px, 2.4cqi, 24px);
}
[data-mech] dl[data-m~='pane'] > * {
  border: 0;
}
[data-mech] dl[data-m~='pane'] > * + * {
  border-top: 1px solid var(--g-rim);
}
`;export{e as default};