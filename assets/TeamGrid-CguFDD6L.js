var e=`[data-mech][data-theme] {
  --tg-bg: var(--g-ground);
  --tg-fg: var(--g-ink);
  --tg-muted: var(--g-muted);
  --tg-line: var(--g-rim);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] li[data-m~='pane'] {
  padding: 10px 10px 16px;
}
[data-mech] li[data-m~='pane'] [data-m~='flap'] {
  border-radius: 14px;
}
[data-mech] li[data-m~='pane'] :is(a, div) > span:not([data-m]) {
  padding-inline: 6px;
}
[data-mech] a [data-m~='cap'] {
  border-color: transparent;
  background: var(--g-a);
}
`;export{e as default};