var e=`[data-mech][data-theme] {
  --paper: var(--g-ground);
  --ink: var(--g-ink);
  --muted: var(--g-muted);
  --line: var(--g-rim);
  --soft: var(--g-pane);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] :is(th, td):first-child {
  padding-left: clamp(14px, 2cqi, 24px);
}
[data-mech] tbody th:first-child,
[data-mech] thead th:first-child {
  background: var(--g-solid);
}
[data-mech] [data-m~='main'] > span {
  margin-left: 0.45em;
}
/* The heading runs wide on a phone, so the stripes start later. */
[data-mech] {
  --g-from: 68%;
}
`;export{e as default};