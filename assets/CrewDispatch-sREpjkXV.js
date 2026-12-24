var e=`[data-mech][data-theme] {
  --g-a: var(--m-accent);
  --m-bg: var(--g-ground);
  --m-fg: var(--g-ink);
  --m-muted: var(--g-muted);
  --m-line: var(--g-rim);
  --m-key: var(--g-fill);
  --m-key-fg: var(--g-ink);
  --m-edge: transparent;
  --m-down: transparent;
  --m-knob: color-mix(in srgb, var(--g-ink) 45%, transparent);
}
[data-mech] .cd-slot {
  background: var(--g-hover);
}
/* The tickets are glass cards that glide in, instead of paper that feeds in steps. */
[data-mech] .cd-slot {
  display: none;
}
[data-mech] .cd-crew {
  margin-top: 18px;
  padding-inline: 0;
}
[data-mech] article {
  border: 1px solid var(--g-rim);
  border-radius: 16px;
  background: var(--g-well);
  color: var(--g-ink);
  -webkit-mask: none;
  mask: none;
}
[data-mech] article[data-out] {
  transition: transform 0.5s var(--g-glide), visibility 0s;
}
[data-mech] article :is(p, .cd-no) {
  color: var(--g-muted);
}
[data-mech] article ul li {
  border-color: var(--g-rim);
  border-radius: 10px;
}
`;export{e as default};