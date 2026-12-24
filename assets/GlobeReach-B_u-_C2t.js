var e=`[data-mech][data-theme] {
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: 0px;
  --gr-bg: var(--g-ground);
  --gr-fg: var(--g-ink);
  --gr-muted: var(--g-muted);
  --gr-line: var(--g-rim);
  --gr-control: color-mix(in srgb, var(--g-ink) 62%, transparent);
  --gr-hover: var(--g-fill);
  background: var(--g-backdrop), var(--g-ground);
}
[data-mech] [data-m~='pane'] {
  padding: clamp(18px, 2.6cqi, 32px);
}

[data-mech] ul:has(> li > [data-m~='key']) {
  gap: 8px;
}
`;export{e as default};