var e=`[data-mech][data-theme] {
  --s-a: var(--m-accent);
  --m-bg: var(--s-ground);
  --m-fg: var(--s-ink);
  --m-muted: var(--s-muted);
  --m-line: var(--s-rim);
  --m-key: var(--s-face);
  --m-key-fg: var(--s-ink);
  --m-edge: transparent;
  --m-down: transparent;
  --m-knob: color-mix(in srgb, var(--s-ink) 45%, transparent);
}
/* The switch is the track inside; the button around it also holds the two units. */
[data-mech] [data-m~='lever'] {
  border-radius: 12px;
  box-shadow: none;
}
[data-mech] [data-m~='slot'] {
  border-color: var(--s-edge);
  border-radius: 999px;
  background: var(--s-hollow);
  box-shadow: var(--s-sink);
}
[data-mech] [data-m~='knob'] {
  width: 24px;
  height: 24px;
}
`;export{e as default};