var e=`[data-mech][data-theme] {
  --hpl-bg: var(--s-ground);
  --hpl-fg: var(--s-ink);
  --hpl-muted: var(--s-muted);
  --hpl-line: var(--s-rim);
  --hpl-drop: 0 0 transparent;
  background: var(--s-ground);
}
[data-mech] ul[data-m~='pane'] {
  padding: 4px clamp(14px, 2.4cqi, 28px);
}
[data-mech] ul[data-m~='pane'] > li:first-child,
[data-mech] ul[data-m~='pane'] > li:first-child > * {
  border-top: 0;
}
[data-mech] ul[data-m~='pane'] > li:last-child,
[data-mech] ul[data-m~='pane'] > li:last-child > * {
  border-bottom: 0;
}
[data-mech] [data-m~='cap'] {
  border: 0;
  background: none;
  box-shadow: none;
}
[data-mech] [data-m~='row'] {
  border-radius: 18px;
}
`;export{e as default};