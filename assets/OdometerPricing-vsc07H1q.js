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
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] article[data-m~='slab'] {
  box-shadow: var(--g-shine), var(--g-lift);
  transform: none;
}
[data-mech] article[data-on] {
  border-color: var(--g-a);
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
  background: var(--g-ink);
  box-shadow: none;
}
[data-mech] [aria-checked='true'] .op-knob {
  transform: translateX(30px);
  background: var(--g-a);
  box-shadow: none;
}
[data-mech] article a {
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: var(--g-fill);
  box-shadow: none;
}
[data-mech] article a:active {
  box-shadow: none;
  transform: scale(0.98);
}
[data-mech] article[data-on] a {
  border-color: transparent;
  background: var(--g-a);
  box-shadow: none;
}
`;export{e as default};