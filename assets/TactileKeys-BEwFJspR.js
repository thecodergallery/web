var e=`/* Glass keys that dip instead of clicking. */
[data-mech] {
  --g-a: var(--tk-color);
}
[data-mech] button {
  border: 1px solid var(--g-rim);
  background: color-mix(in srgb, var(--g-solid) 88%, transparent);
  color: var(--g-ink);
  box-shadow: var(--g-shine), var(--g-lift);
  -webkit-backdrop-filter: var(--g-blur);
  backdrop-filter: var(--g-blur);
}
[data-mech] button::before {
  display: none;
}
[data-mech] button[data-down] {
  background: var(--g-hover);
  box-shadow: var(--g-shine);
  transform: scale(0.93);
}
`;export{e as default};