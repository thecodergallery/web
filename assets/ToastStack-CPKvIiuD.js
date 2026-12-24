var e=`[data-mech][data-theme] {
  --tstk-card: var(--g-pane);
  --tstk-fg: var(--g-ink);
  --tstk-muted: var(--g-muted);
  --tstk-border: var(--g-rim);
}
[data-mech] [data-m~='slab'] {
  border-radius: 20px;
  /* Toasts lie on top of each other, so this glass is nearly solid. */
  background: color-mix(in srgb, var(--g-solid) 95%, transparent);
}
[data-mech] [data-m~='note'] {
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: var(--g-pane);
}
/* These wrap a cap that is already drawn. */
[data-mech] [data-m~='key']:is([data-close], :has(> [data-m~='cap'])) {
  border-color: transparent;
  background: none;
  box-shadow: none;
}
/* Pause lies straight on your page, so its cap is nearly solid. */
[data-mech] [data-m~='key'][aria-pressed] > [data-m~='cap'] {
  background: color-mix(in srgb, var(--g-solid) 90%, transparent);
}
`;export{e as default};