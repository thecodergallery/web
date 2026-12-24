var e=`[data-mech][data-theme] {
  --upr-bg: var(--g-ground);
  --upr-fg: var(--g-ink);
  --upr-muted: var(--g-muted);
  --upr-border: var(--g-rim);
  --upr-rail: color-mix(in srgb, var(--g-ink) 26%, transparent);
  --upr-panel: var(--g-fill);
  --upr-thumb: 38px;
  --upr-strong: var(--g-ink);
  background: var(--g-backdrop), var(--g-ground);
}
/* The numbers sit in the glass, without dark windows. */
[data-mech] [data-drum-col] {
  background: none;
  color: inherit;
}
[data-mech] [data-m~='fader']::-webkit-slider-thumb {
  margin-top: -11px;
}
`;export{e as default};