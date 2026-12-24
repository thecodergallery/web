var e=`/* The colours come from the shared variables, so inside the component those turn soft. */
[data-mech] > * {
  --cg-bg: var(--s-face);
  --cg-fg: var(--s-ink);
  --cg-muted: var(--s-muted);
  --cg-border: var(--s-rim);
}
[data-mech] [data-m~='pane'] {
  border-width: 1px !important;
}
/* A menu lies over the list, so it rises higher. */
[data-mech] [data-m~='hatch'] {
  --cg-bg: var(--s-face);
  border-radius: 18px;
  box-shadow: var(--s-raise);
}
[data-mech] [data-m~='row']:is([aria-current='page'], [aria-current='true']) {
  border-radius: 14px;
  background: var(--s-picked);
  box-shadow: inset 0 0 0 1px var(--s-a);
}
`;export{e as default};