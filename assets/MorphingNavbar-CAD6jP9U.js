var e=`[data-mech][data-theme] {
  --mn-fg: var(--g-ink);
  --mn-muted: var(--g-muted);
  --mn-line: var(--g-rim);
  --mn-hover: var(--g-fill);
  --mn-card: var(--g-pane);
  --mn-bg: var(--g-pane);
}
/* Flat across the page at the top, a glass pill once you scroll. */
[data-mech]:not([data-scrolled]) nav[data-m~='pane'] {
  border-radius: 0;
  border-width: 0 0 1px;
  box-shadow: none;
}
[data-mech] nav [data-m~='key']:not([aria-expanded='true'], :hover) {
  border-color: transparent;
  background: none;
  box-shadow: none;
}
[data-mech] [data-m~='row']:hover {
  background: var(--g-fill);
}
`;export{e as default};