var e=`[data-mech][data-theme] {
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: 0px;
  --stb-bg: var(--g-ground);
  --stb-fg: var(--g-ink);
  --stb-muted: var(--g-muted);
  --stb-border: var(--g-rim);
  --stb-raised: var(--g-fill);
  --stb-tint: var(--g-fill);
  --stb-shadow: 0 0 transparent;
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] [data-m~='pane'] {
  padding: clamp(18px, 2.6cqi, 32px);
}
[data-mech] ul[data-m~='pane'] {
  margin-top: 14px;
}
/* It opens over other content, so it is nearly solid. */
[data-mech] [data-m~='drop'] {
  border: 1px solid var(--g-rim);
  border-radius: 14px;
  background: color-mix(in srgb, var(--g-solid) 95%, transparent);
  color: var(--g-ink);
  box-shadow: var(--g-shine), var(--g-lift);
}
`;export{e as default};