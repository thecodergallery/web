var e=`[data-mech][data-theme] {
  --paper: var(--s-ground);
  --ink: var(--s-ink);
  --muted: var(--s-muted);
  --line: var(--s-rim);
  --soft: var(--s-face);
  background: var(--s-ground);
}
[data-mech] :is(th, td):first-child {
  padding-left: clamp(14px, 2cqi, 24px);
}
[data-mech] tbody th:first-child,
[data-mech] thead th:first-child {
  background: var(--s-face);
}
[data-mech] [data-m~='main'] > span {
  margin-left: 0.45em;
}
`;export{e as default};