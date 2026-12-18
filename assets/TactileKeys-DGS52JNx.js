var e=`.tactile-keys {
  display: inline-flex;
  flex-wrap: wrap;
  gap: var(--tk-gap);
  padding-bottom: var(--tk-depth);
}

.tactile-keys__key {
  position: relative;
  height: var(--tk-size);
  padding: 0;
  border: 0;
  border-radius: calc(var(--tk-size) * 0.2);
  background: linear-gradient(150deg, #ffffff44, #00000017 64%, #ffffff44), var(--tk-color);
  color: var(--tk-text);
  font: inherit;
  font-size: calc(var(--tk-size) * 0.34);
  font-weight: 600;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  /* side wall, then a soft drop shadow */
  box-shadow:
    inset 0 2px 2px #ffffffaf, inset 0 -2px 3px #0000001e, 0 var(--tk-depth) 0 var(--tk-side),
    0 calc(var(--tk-depth) + 4px) 14px rgba(0, 0, 0, 0.28);
  transform: translateY(0);
  transition:
    transform 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4),
    box-shadow 90ms cubic-bezier(0.3, 0.7, 0.4, 1.4);
}

/* the dished top of the cap */
.tactile-keys__key::before {
  content: '';
  position: absolute;
  inset: 6% 9% 12%;
  background: linear-gradient(155deg, #0000000b, #ffffff38), var(--tk-color);
  border-radius: calc(var(--tk-size) * 0.14);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    inset 0 -1px 0 rgba(0, 0, 0, 0.08);
  pointer-events: none;
}

.tactile-keys__key[data-down] {
  transform: translateY(calc(var(--tk-depth) - 1px));
  box-shadow:
    0 1px 0 var(--tk-side),
    0 2px 5px rgba(0, 0, 0, 0.25);
  transition-duration: 40ms;
}

.tactile-keys__key:focus-visible {
  outline: 2px solid var(--cg-focus,var(--cg-fg,CanvasText));
  outline-offset: calc(var(--tk-depth) + 3px);
}

.tactile-keys__cap {
  position: relative;
  display: grid;
  place-items: center;
  height: 100%;
  user-select: none;
  transform: translateY(-3%);
}

@media (prefers-reduced-motion: reduce) {
  .tactile-keys__key {
    transition: none;
  }
}
`;export{e as default};