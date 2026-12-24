var e=`[data-mech][data-theme] {
  --cmdk-bg: var(--g-pane);
  --cmdk-fg: var(--g-ink);
  --cmdk-muted: var(--g-muted);
  --cmdk-border: var(--g-rim);
  --cmdk-soft: var(--g-fill);
}
[data-mech] [data-m~='pane']::before {
  display: none;
}
[data-mech] [data-m~='glide'] {
  border-radius: 14px;
  background: var(--g-hover);
}
[data-mech]::backdrop {
  background: rgb(8 12 20 / 0.35);
  backdrop-filter: none;
}
`;export{e as default};