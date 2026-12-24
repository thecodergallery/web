var e=`[data-mech][data-theme] {
  --paper: var(--g-ground);
  --ink: var(--g-ink);
  --muted: var(--g-muted);
  --line: var(--g-rim);
  --soft: var(--g-pane);
  background: var(--g-backdrop), var(--g-ground);
}
/* The bar stays clear of the tab's round corners. */
[data-mech] [role='tab'] [data-m~='gauge'] {
  right: 12px;
  left: 12px;
  width: auto;
  overflow: hidden;
  border-radius: 4px 4px 0 0;
}
`;export{e as default};