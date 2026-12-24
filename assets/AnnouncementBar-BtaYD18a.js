var e=`[data-mech][data-theme] {
  --ab-bg: var(--g-ground);
  --ab-fg: var(--g-ink);
  --ab-muted: var(--g-muted);
  --ab-line: var(--g-rim);
}
[data-mech][data-m~='pane'] {
  border-width: 0 0 1px;
  border-radius: 0;
  background: var(--g-pane);
  box-shadow: none;
}
/* The numbers sit in the glass, without dark windows. */
[data-mech] [data-drum] {
  gap: 0;
}
[data-mech] [data-drum-col] {
  width: 0.66em;
  background: none;
  color: inherit;
}
`;export{e as default};