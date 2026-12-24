var e=`[data-mech][data-theme] {
  --cl-bg: var(--g-ground);
  --cl-fg: var(--g-ink);
  --cl-muted: var(--g-muted);
  --cl-line: var(--g-rim);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] ol[data-m~='pane'] {
  padding: clamp(20px, 3cqi, 36px);
}
[data-mech] nav[data-m~='pane'] {
  padding: 8px;
}
[data-mech] nav[data-m~='pane'] ol {
  gap: 4px;
  padding: 0;
  border: 0;
}
[data-mech] nav [data-m~='key'] {
  border-color: transparent;
  box-shadow: none;
}
[data-mech] nav [data-m~='key']:not(:hover, [aria-current]) {
  background: none;
}
[data-mech] nav [data-m~='key']::before {
  display: none;
}
`;export{e as default};