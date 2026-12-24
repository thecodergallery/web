var e=`[data-mech] {
  --g-a: var(--cg-accent, #ff5a1f);
  --term-bg: transparent;
  --term-text: var(--g-ink);
}
/* It has no light setting, so it stays dark enough on any page. */
[data-mech][data-m~='pane'] {
  background: color-mix(in srgb, var(--g-solid) 88%, transparent);
}
`;export{e as default};