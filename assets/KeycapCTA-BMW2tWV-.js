var e=`[data-mech][data-theme] {
  --kc-depth: 0px;
  --kc-key-text: var(--s-ink);
  --kc-key: var(--s-face);
  --kc-bg: var(--s-ground);
  --kc-fg: var(--s-ink);
  --kc-muted: var(--s-muted);
  background: var(--s-ground);
}
/* The letters are cushions that squash instead of clicking. */
[data-mech] [data-m~='keycap'] {
  border: 1px solid var(--s-rim);
  background: var(--s-face);
  color: var(--s-ink);
  box-shadow: var(--s-raise);
}
[data-mech] [data-m~='keycap'][data-tone='accent'] {
  border-color: var(--s-a);
  background: var(--s-a);
  color: var(--m-on);
}
[data-mech] [data-m~='keycap'][data-down] {
  box-shadow: var(--s-lift);
  transform: scale(1.02, 0.92);
}
`;export{e as default};