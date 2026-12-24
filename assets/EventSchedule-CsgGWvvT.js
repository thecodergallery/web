var e=`[data-mech][data-theme] {
  --evs-bg: var(--s-ground);
  --evs-fg: var(--s-ink);
  --evs-muted: var(--s-muted);
  --evs-border: var(--s-rim);
  --evs-control: var(--s-edge);
  --evs-hover: var(--s-hover);
  background: var(--s-ground);
}
[data-mech] div[data-m~='pane'] {
  padding: clamp(16px, 2.4cqi, 30px);
}
[data-mech] [data-m~='slab'] [data-m~='key'] {
  padding-inline: 10px;
}
/* The day tab is the cushion, so the ticket in it stays clear. */
[data-mech] [role='tab'][aria-selected='true'] > span {
  border-color: transparent;
  background: none;
  color: var(--s-ink);
}
[data-mech] [data-current] {
  border-radius: 14px 14px 0 0;
}
`;export{e as default};