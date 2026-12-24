var e=`[data-mech][data-theme] {
  --rm-bg: var(--s-ground);
  --rm-fg: var(--s-ink);
  --rm-muted: var(--s-muted);
  --rm-line: var(--s-rim);
  --rm-soft: var(--s-hollow);
  background: var(--s-ground);
}
[data-mech] [data-m~='pane'] {
  padding: clamp(18px, 2.6cqi, 32px);
}
/* The tabs lie in one round tray. */
[data-mech] [role='tablist'] {
  gap: 4px;
  padding: 5px;
  border-radius: 23px;
  background: var(--s-hollow);
  box-shadow: var(--s-sink);
}
`;export{e as default};