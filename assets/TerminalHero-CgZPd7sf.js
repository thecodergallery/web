var e=`[data-mech][data-theme] {
  --th-bg: var(--s-ground);
  --th-fg: var(--s-ink);
  --th-muted: var(--s-muted);
  --th-line: var(--s-rim);
  background: var(--s-ground);
}
[data-mech] div:has(> [data-m~='slab']) {
  padding: 0;
}
[data-mech] div:has(> [data-m~='slab'])::before,
[data-mech] div:has(> [data-m~='slab']) > i {
  display: none;
}
/* A terminal stays dark in the light theme too: its text is light. */
[data-mech] [data-m~='slab'] {
  --s-ink: #f4f6fb;
  border-color: rgb(255 255 255 / 0.26);
  background: #1f2025;
  color: #f4f6fb;
}
[data-mech] [data-m~='slab'] > div:first-child > span {
  color: rgb(244 246 251 / 0.75);
}
`;export{e as default};