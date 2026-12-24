var e=`/* Cushions that squash instead of clicking. */
[data-mech] {
  --s-a: var(--tk-color);
}
[data-mech] button {
  border: 1px solid var(--s-rim);
  background: var(--s-face);
  color: var(--s-ink);
  box-shadow: var(--s-raise);
}
[data-mech] button::before {
  display: none;
}
[data-mech] button[data-down] {
  background: var(--s-hover);
  box-shadow: var(--s-lift);
  transform: scale(1.02, 0.92);
}
`;export{e as default};