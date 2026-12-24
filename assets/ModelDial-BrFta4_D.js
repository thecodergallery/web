var e=`[data-mech][data-theme] {
  --s-a: var(--m-accent);
  --m-bg: var(--s-ground);
  --m-fg: var(--s-ink);
  --m-muted: var(--s-muted);
  --m-line: var(--s-rim);
  --m-key: color-mix(in srgb, var(--s-face) 88%, var(--s-ink));
  --m-key-fg: var(--s-ink);
  --m-edge: transparent;
  --m-down: transparent;
  --m-knob: color-mix(in srgb, var(--s-ink) 45%, transparent);
}
[data-mech] .md-knob > span {
  background: var(--s-hover);
}
[data-mech] .md-knob > span::before {
  background: color-mix(in srgb, var(--s-face) 84%, var(--s-ink));
  box-shadow: var(--s-lift);
}
`;export{e as default};