var e=`[data-mech][data-theme] {
  --mn-fg: var(--s-ink);
  --mn-muted: var(--s-muted);
  --mn-line: var(--s-rim);
  --mn-hover: var(--s-hover);
  --mn-card: var(--s-face);
  --mn-bg: var(--s-face);
}
/* Flat across the page at the top, a round cushion once you scroll. */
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
  background: var(--s-hover);
}
`;export{e as default};