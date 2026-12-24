var e=`[data-mech][data-theme] {
  --si-bg: var(--s-ground);
  --si-fg: var(--s-ink);
  --si-muted: var(--s-muted);
  --si-line: var(--s-rim);
  --si-card: var(--s-face);
  --si-field: var(--s-hollow);
  background: var(--s-ground);
}
/* The switch at the top: two halves in one round tray. */
[data-mech] div:has(> [data-m~='gone']) {
  gap: 4px;
  padding: 5px;
  border: 1px solid var(--s-rim);
  border-radius: 23px;
  background: var(--s-hollow);
  box-shadow: var(--s-sink);
}
[data-mech] [data-m~='gone'] ~ [data-m~='key']:not([aria-pressed='true'], [aria-selected='true']) {
  border-color: transparent;
  background: none;
  box-shadow: none;
}
`;export{e as default};