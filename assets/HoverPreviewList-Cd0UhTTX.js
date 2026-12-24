var e=`[data-mech][data-theme] {
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: min(200px, 15cqi);
  --hpl-bg: var(--g-ground);
  --hpl-fg: var(--g-ink);
  --hpl-muted: var(--g-muted);
  --hpl-line: var(--g-rim);
  --hpl-drop: 0 0 transparent;
  background: var(--g-backdrop), var(--g-ground);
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
  border-radius: 14px;
}
`;export{e as default};