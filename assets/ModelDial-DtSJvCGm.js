var e=`[data-mech][data-theme] {
  --g-a: var(--m-accent);
  --m-bg: var(--g-ground);
  --m-fg: var(--g-ink);
  --m-muted: var(--g-muted);
  --m-line: var(--g-rim);
  --m-key: color-mix(in srgb, var(--g-solid) 88%, var(--g-ink));
  --m-key-fg: var(--g-ink);
  --m-edge: transparent;
  --m-down: transparent;
  --m-knob: color-mix(in srgb, var(--g-ink) 45%, transparent);
}
[data-mech] .md-knob > span {
  background: var(--g-hover);
}
[data-mech] .md-knob > span::before {
  background: color-mix(in srgb, var(--g-solid) 84%, var(--g-ink));
  box-shadow: var(--g-shine);
}
`;export{e as default};