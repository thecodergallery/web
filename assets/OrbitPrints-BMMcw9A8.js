var e=`[data-mech][data-theme] {
  --ink: var(--g-ink);
  --paper: var(--g-solid);
  --rule: var(--g-rim);
  --dim: var(--g-muted);
}
/* The pictures lie on glass frames. The row itself has no surface: it shows your page. */
[data-mech] nav button {
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: color-mix(in srgb, var(--g-solid) 88%, transparent);
  color: var(--g-ink);
  box-shadow: var(--g-shine);
}
[data-mech] nav button:active {
  box-shadow: var(--g-shine);
  translate: none;
  scale: 0.97;
}
`;export{e as default};