var e=`[data-mech][data-theme] {
  --g-a: var(--m-accent);
  --m-bg: var(--g-ground);
  --m-fg: var(--g-ink);
  --m-muted: var(--g-muted);
  --m-line: var(--g-rim);
  --m-key: var(--g-fill);
  --m-key-fg: var(--g-ink);
  --m-edge: transparent;
  --m-down: transparent;
  --m-knob: color-mix(in srgb, var(--g-ink) 45%, transparent);
}
/* Many of these are on at once, so on is a brighter glass, not a solid one. */
[data-mech] [data-m~='key'][data-m~='key']:is([data-on], [aria-pressed='true'], :has(> input:checked)) {
  border-color: color-mix(in srgb, var(--g-ink) 55%, transparent);
  background: color-mix(in srgb, var(--g-ink) 13%, transparent);
  color: var(--g-ink);
}
`;export{e as default};