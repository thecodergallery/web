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
[data-mech] .cd-slot {
  background: var(--s-hover);
}
/* The tickets are small cushions that slide in, instead of paper that feeds in steps. */
[data-mech] .cd-slot {
  display: none;
}
[data-mech] .cd-crew {
  margin-top: 18px;
  padding-inline: 0;
}
[data-mech] article {
  border: 1px solid var(--s-rim);
  border-radius: 20px;
  background: var(--s-hollow);
  color: var(--s-ink);
  -webkit-mask: none;
  mask: none;
}
[data-mech] article[data-out] {
  transition: transform 0.5s var(--s-spring), visibility 0s;
}
[data-mech] article :is(p, .cd-no) {
  color: var(--s-muted);
}
[data-mech] article ul li {
  border-color: var(--s-rim);
  border-radius: 10px;
}
`;export{e as default};