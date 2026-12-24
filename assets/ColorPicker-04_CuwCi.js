var e=`[data-mech][data-theme] {
  --cp-fg: var(--s-ink);
  --cp-muted: var(--s-muted);
  --cp-border: var(--s-rim);
}
[data-mech][data-m~='pane'] {
  padding: 14px;
}
[data-mech][data-m~='pane'] {
  box-sizing: border-box;
  grid-template-columns: minmax(0, 1fr);
  width: min(328px, 88vw);
}
[data-mech] [data-m~='pip'] {
  border: 1px solid var(--s-edge);
  border-radius: 50%;
  box-shadow: var(--s-lift);
  translate: none;
}
[data-mech] [data-m~='pip'][data-selected] {
  box-shadow: 0 0 0 2px var(--s-face), 0 0 0 4px var(--s-ink);
}
`;export{e as default};