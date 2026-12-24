var e=`[data-mech][data-theme] {
  --cmdk-bg: var(--s-face);
  --cmdk-fg: var(--s-ink);
  --cmdk-muted: var(--s-muted);
  --cmdk-border: var(--s-rim);
  --cmdk-soft: var(--s-hollow);
}
[data-mech] [data-m~='pane']::before {
  display: none;
}
[data-mech] [data-m~='glide'] {
  border-radius: 18px;
  background: var(--s-hover);
}
[data-mech]::backdrop {
  background: rgb(8 12 20 / 0.35);
}
[data-mech] [data-m~='pane'] {
  box-shadow: var(--s-float);
}
`;export{e as default};