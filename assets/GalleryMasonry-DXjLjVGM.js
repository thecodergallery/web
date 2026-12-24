var e=`[data-mech][data-theme] {
  --gm-bg: var(--g-ground);
  --gm-fg: var(--g-ink);
  --gm-muted: var(--g-muted);
  --gm-line: var(--g-rim);
  --gm-card: var(--g-pane);
  --gm-soft: var(--g-fill);
  background: var(--g-backdrop), var(--g-ground);
}
/* It opens over other content, so it is nearly solid. */
[data-mech] dialog {
  border: 1px solid var(--g-rim);
  border-radius: 20px;
  background: color-mix(in srgb, var(--g-solid) 95%, transparent);
  color: var(--g-ink);
  box-shadow: var(--g-shine), var(--g-lift);
}
`;export{e as default};