var e=`dialog[data-mech] {
  border: 1px solid var(--g-rim) !important;
  border-radius: 24px;
  background: var(--g-pane) !important;
  color: var(--g-ink) !important;
  box-shadow: var(--g-shine), var(--g-lift);
  -webkit-backdrop-filter: var(--g-blur);
  backdrop-filter: var(--g-blur);
}
[data-mech]::backdrop {
  background: rgb(8 12 20 / 0.35);
}
[data-mech] :is([data-m~='main'], [data-m~='plain']) {
  border-radius: 14px !important;
}
[data-mech] [data-m~='plain'] {
  border: 1px solid var(--g-rim) !important;
  background: var(--g-fill) !important;
  color: var(--g-ink) !important;
  box-shadow: var(--g-shine);
}
[data-mech] [data-m~='plain']:hover {
  background: var(--g-hover) !important;
}
`;export{e as default};