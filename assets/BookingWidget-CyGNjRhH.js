var e=`[data-mech][data-theme] {
  --bk-bg: var(--g-ground);
  --bk-fg: var(--g-ink);
  --bk-muted: var(--g-muted);
  --bk-line: var(--g-rim);
  --bk-card: var(--g-pane);
  background: var(--g-backdrop), var(--g-ground);
}
/* Loose text sits at the bottom left, so the round shape stays away. */
[data-mech] {
  --g-disc: 0px;
}
[data-mech] figcaption {
  width: fit-content;
  margin-inline: auto;
  padding: 6px 14px;
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: var(--g-pane);
  color: var(--g-ink);
}
`;export{e as default};