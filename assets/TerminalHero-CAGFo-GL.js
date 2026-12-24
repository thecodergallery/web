var e=`[data-mech][data-theme] {
  --g-from: 79%;
  --g-band: 10%;
  --g-disc: 0px;
  --th-bg: var(--g-ground);
  --th-fg: var(--g-ink);
  --th-muted: var(--g-muted);
  --th-line: var(--g-rim);
  background: var(--g-backdrop), var(--g-ground);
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
  --g-ink: #f4f6fb;
  border-color: rgb(255 255 255 / 0.26);
  background: rgb(16 21 31 / 0.88);
  color: #f4f6fb;
}
[data-mech] [data-m~='slab'] > div:first-child > span {
  color: rgb(244 246 251 / 0.75);
}
`;export{e as default};