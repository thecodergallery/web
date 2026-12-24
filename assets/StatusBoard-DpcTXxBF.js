var e=`[data-mech][data-theme] {
  --stb-bg: var(--s-ground);
  --stb-fg: var(--s-ink);
  --stb-muted: var(--s-muted);
  --stb-border: var(--s-rim);
  --stb-raised: var(--s-hollow);
  --stb-tint: var(--s-hollow);
  --stb-shadow: 0 0 transparent;
  background: var(--s-ground);
}
[data-mech] [data-m~='pane'] {
  padding: clamp(18px, 2.6cqi, 32px);
}
[data-mech] ul[data-m~='pane'] {
  margin-top: 14px;
}
/* It opens over other content, so it rises higher. */
[data-mech] [data-m~='drop'] {
  border: 1px solid var(--s-rim);
  border-radius: 18px;
  background: var(--s-face);
  color: var(--s-ink);
  box-shadow: var(--s-raise);
}
`;export{e as default};