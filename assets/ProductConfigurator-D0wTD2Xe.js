var e=`[data-mech][data-theme] {
  --pcf-floor: var(--g-fill);
  --pcf-wall: transparent;
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: min(200px, 15cqi);
  --pcf-ctl: color-mix(in srgb, var(--g-ink) 62%, transparent);
  --pcf-bg: var(--g-ground);
  --pcf-fg: var(--g-ink);
  --pcf-muted: var(--g-muted);
  --pcf-card: var(--g-pane);
  --pcf-border: var(--g-rim);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] form[data-m~='pane'] {
  padding: clamp(18px, 2.6cqi, 32px);
}
/* On the solid colour of a picked option, its small print turns too. */
[data-mech] [data-m~='key']:has(:checked) {
  --pcf-muted: color-mix(in srgb, var(--g-solid) 82%, var(--g-ink));
}
[data-mech] figcaption span {
  border-radius: 14px;
  box-shadow: none;
}
`;export{e as default};