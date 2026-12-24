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
  background: var(--s-ground);
}
[data-mech] article[data-m~='slab'] {
  box-shadow: var(--s-raise);
  transform: none;
}
[data-mech] article[data-on] {
  border-color: var(--s-a);
}
[data-mech] .odometer-pricing__number {
  gap: 0;
}
[data-mech] .odometer-pricing__col {
  width: 0.66em;
  background: none;
  color: inherit;
}
[data-mech] .odometer-pricing__col::after {
  box-shadow: none;
}
[data-mech] .op-slot {
  width: 66px;
  height: 36px;
  border-radius: 999px;
}
[data-mech] .op-knob {
  top: 3px;
  left: 3px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--s-ink);
  box-shadow: none;
}
[data-mech] [aria-checked='true'] .op-knob {
  transform: translateX(30px);
  background: var(--s-a);
  box-shadow: none;
}
[data-mech] article a {
  border: 1px solid color-mix(in srgb, var(--s-ink) 24%, transparent);
  border-radius: 18px;
  background: var(--s-face);
  box-shadow: var(--s-lift);
}
[data-mech] article a:active {
  box-shadow: none;
  transform: scale(1.02, 0.92);
}
[data-mech] article[data-on] a {
  border-color: var(--s-a);
  background: var(--s-a);
  box-shadow: 0 10px 22px -10px var(--s-a);
}
`;export{e as default};