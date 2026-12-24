var e=`/* The colours come from the shared variables, so inside the component those turn to glass. */
[data-mech] > * {
  --cg-bg: var(--g-pane);
  --cg-fg: var(--g-ink);
  --cg-muted: var(--g-muted);
  --cg-border: var(--g-rim);
}
[data-mech] [data-m~='pane'] {
  border-width: 1px !important;
}
/* A menu lies over the list, so it is nearly solid. */
[data-mech] [data-m~='hatch'] {
  --cg-bg: color-mix(in srgb, var(--g-solid) 96%, transparent);
  border-radius: 14px;
  box-shadow: var(--g-lift);
}
`;export{e as default};