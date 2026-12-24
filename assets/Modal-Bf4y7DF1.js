var e=`dialog[data-mech] {
  border: 1px solid var(--s-rim) !important;
  border-radius: 28px;
  background: var(--s-face) !important;
  color: var(--s-ink) !important;
  box-shadow: var(--s-float);
}
[data-mech]::backdrop {
  background: rgb(8 12 20 / 0.35);
}
[data-mech] :is([data-m~='main'], [data-m~='plain']) {
  border-radius: 18px !important;
}
[data-mech] [data-m~='plain'] {
  border: 1px solid var(--s-rim) !important;
  background: var(--s-face) !important;
  color: var(--s-ink) !important;
  box-shadow: var(--s-lift);
}
[data-mech] [data-m~='plain']:hover {
  background: var(--s-hover) !important;
}
`;export{e as default};