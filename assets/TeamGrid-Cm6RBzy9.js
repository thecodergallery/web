var e=`[data-mech][data-theme] {
  --tg-bg: var(--s-ground);
  --tg-fg: var(--s-ink);
  --tg-muted: var(--s-muted);
  --tg-line: var(--s-rim);
  background: var(--s-ground);
}
[data-mech] li[data-m~='pane'] {
  padding: 10px 10px 16px;
}
[data-mech] li[data-m~='pane'] [data-m~='flap'] {
  border-radius: 18px;
}
[data-mech] li[data-m~='pane'] :is(a, div) > span:not([data-m]) {
  padding-inline: 6px;
}
[data-mech] a [data-m~='cap'] {
  border-color: transparent;
  background: var(--s-a);
}
`;export{e as default};