var e=`[data-mech][data-theme] {
  --pcf-floor: var(--s-hollow);
  --pcf-wall: transparent;
  --pcf-ctl: var(--s-edge);
  --pcf-bg: var(--s-ground);
  --pcf-fg: var(--s-ink);
  --pcf-muted: var(--s-muted);
  --pcf-card: var(--s-face);
  --pcf-border: var(--s-rim);
  background: var(--s-ground);
}
[data-mech] form[data-m~='pane'] {
  padding: clamp(18px, 2.6cqi, 32px);
}
[data-mech] figcaption span {
  border-radius: 18px;
  box-shadow: none;
}
[data-mech] [data-m~='key']:has(:checked) > span:last-child {
  color: var(--s-on);
}
`;export{e as default};