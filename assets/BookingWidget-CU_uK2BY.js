var e=`[data-mech][data-theme] {
  --bk-bg: var(--s-ground);
  --bk-fg: var(--s-ink);
  --bk-muted: var(--s-muted);
  --bk-line: var(--s-rim);
  --bk-card: var(--s-face);
  background: var(--s-ground);
}
[data-mech] figcaption {
  width: fit-content;
  margin-inline: auto;
  padding: 6px 14px;
  border: 1px solid var(--s-rim);
  border-radius: 14px;
  background: var(--s-face);
  color: var(--s-ink);
}
/* The dial sits in a soft ring: both share the first cell of a grid. */
[data-mech] figure {
  display: grid;
}
[data-mech] figure::before,
[data-mech] figure > canvas {
  grid-area: 1 / 1;
}
[data-mech] figure::before {
  aspect-ratio: 1;
  border: 1px solid var(--s-rim);
  border-radius: 50%;
  background: var(--s-face);
  box-shadow: var(--s-raise);
  content: '';
}
[data-mech] figcaption {
  margin-top: 12px;
}
/* Days that can't be picked lie flat. */
[data-mech] [data-m~='key']:disabled:not([data-on]) {
  border-color: transparent;
  background: none;
}
`;export{e as default};