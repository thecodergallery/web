var e=`[data-mech][data-theme] {
  --kc-depth: 0px;
  --kc-key-text: var(--g-ink);
  --kc-key: var(--g-pane);
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: min(200px, 15cqi);
  --kc-bg: var(--g-ground);
  --kc-fg: var(--g-ink);
  --kc-muted: var(--g-muted);
  background: var(--g-backdrop), var(--g-ground);
}
/* The letters are glass tiles that dip instead of clicking. */
[data-mech] [data-m~='keycap'] {
  border: 1px solid var(--g-rim);
  background: var(--g-pane);
  color: var(--g-ink);
  box-shadow: var(--g-shine), var(--g-lift);
  -webkit-backdrop-filter: var(--g-blur);
  backdrop-filter: var(--g-blur);
}
[data-mech] [data-m~='keycap'][data-tone='accent'] {
  border-color: color-mix(in srgb, #fff 45%, transparent);
  background: var(--g-a);
  color: var(--m-on);
}
[data-mech] [data-m~='keycap'][data-down] {
  box-shadow: var(--g-shine);
  transform: scale(0.92);
}
`;export{e as default};