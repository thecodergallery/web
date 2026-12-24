var e=`[data-mech][data-theme] {
  --cs-bg: var(--s-ground);
  --cs-fg: var(--s-ink);
  --cs-muted: var(--s-muted);
  --cs-line: var(--s-rim);
  --cs-panel: var(--s-face);
  background: var(--s-ground);
}
[data-mech] dl[data-m~='pane'] {
  padding: 4px clamp(16px, 2.4cqi, 24px);
}
[data-mech] dl[data-m~='pane'] > * {
  border: 0;
}
[data-mech] dl[data-m~='pane'] > * + * {
  border-top: 1px solid var(--s-rim);
}
[data-mech] :is(input, textarea) {
  border-bottom-color: var(--s-edge);
}
`;export{e as default};