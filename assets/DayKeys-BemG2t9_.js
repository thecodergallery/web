var e=`[data-mech][data-theme] {
  --s-a: var(--m-accent);
  --m-bg: var(--s-ground);
  --m-fg: var(--s-ink);
  --m-muted: var(--s-muted);
  --m-line: var(--s-rim);
  --m-key: var(--s-face);
  --m-key-fg: var(--s-ink);
  --m-edge: transparent;
  --m-down: transparent;
  --m-knob: color-mix(in srgb, var(--s-ink) 45%, transparent);
}
/* Busy days are bigger beads, so the level doesn't rest on colour alone. */
[data-mech] i {
  border-radius: 4px;
  box-shadow: inset 0 0 0 1px var(--dk-line, transparent);
  translate: none;
}
[data-mech] i[data-level='1'] {
  scale: 0.62;
}
[data-mech] i[data-level='2'] {
  scale: 0.76;
}
[data-mech] i[data-level='3'] {
  scale: 0.9;
}
[data-mech] i[data-picked] {
  box-shadow: 0 0 0 2px var(--s-face), 0 0 0 4px var(--s-ink);
  scale: 1;
}
`;export{e as default};