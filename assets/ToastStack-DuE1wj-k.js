var e=`[data-mech][data-theme] {
  --tstk-card: var(--s-face);
  --tstk-fg: var(--s-ink);
  --tstk-muted: var(--s-muted);
  --tstk-border: var(--s-rim);
}
[data-mech] [data-m~='slab'] {
  border-radius: 24px;
  background: var(--s-face);
}
[data-mech] [data-m~='note'] {
  border: 1px solid var(--s-rim);
  border-radius: 18px;
  background: var(--s-face);
}
/* These wrap a cap that is already drawn. */
[data-mech] [data-m~='key']:is([data-close], :has(> [data-m~='cap'])) {
  border-color: transparent;
  background: none;
  box-shadow: none;
}
/* Pause lies straight on your page, so its cap is solid. */
[data-mech] [data-m~='key'][aria-pressed] > [data-m~='cap'] {
  background: var(--s-face);
}
`;export{e as default};