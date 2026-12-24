var e=`[data-mech][data-theme] {
  --cl-bg: var(--s-ground);
  --cl-fg: var(--s-ink);
  --cl-muted: var(--s-muted);
  --cl-line: var(--s-rim);
  background: var(--s-ground);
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