var e=`[data-mech][data-theme] {
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: 0px;
  --evs-bg: var(--g-ground);
  --evs-fg: var(--g-ink);
  --evs-muted: var(--g-muted);
  --evs-border: var(--g-rim);
  --evs-control: color-mix(in srgb, var(--g-ink) 62%, transparent);
  --evs-hover: var(--g-fill);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] div[data-m~='pane'] {
  padding: clamp(16px, 2.4cqi, 30px);
}
[data-mech] [data-m~='slab'] [data-m~='key'] {
  padding-inline: 10px;
}
`;export{e as default};