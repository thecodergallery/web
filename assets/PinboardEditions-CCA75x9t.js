var e=`[data-mech][data-theme] {
  --ink: var(--s-ink);
  --paper: var(--s-face);
  --rule: var(--s-rim);
  --dim: var(--s-muted);
}
/* The pictures lie on soft frames. The row itself has no surface: it shows your page. */
[data-mech] nav button {
  border: 1px solid var(--s-rim);
  border-radius: 18px;
  background: var(--s-face);
  color: var(--s-ink);
  box-shadow: var(--s-lift);
}
[data-mech] nav button:active {
  box-shadow: var(--s-lift);
  translate: none;
  scale: 1.02 0.92;
}
`;export{e as default};