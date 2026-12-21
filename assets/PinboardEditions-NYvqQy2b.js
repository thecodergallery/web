var e=`.pinboard-editions {
  container-type: inline-size;
  --ink: var(--cg-fg, #151515);
  --paper: var(--cg-card, #fff);
  --rule: var(--cg-border, #dadada);
  --dim: var(--cg-muted, #636363);
  width: 100%;
  position: relative;
  color: var(--ink);
  font: 15px/1.4 var(--cg-font-body, system-ui, sans-serif);
  user-select: none;
}
.pinboard-editions[data-theme='dark'] {
  --ink: var(--cg-fg, #fafafa);
  --paper: var(--cg-card, #151515);
  --rule: var(--cg-border, #383838);
  --dim: var(--cg-muted, #aaa);
}
.pinboard-editions * {
  box-sizing: border-box;
}
.pinboard-editions header,
.pinboard-editions footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 4cqw;
  flex-wrap: wrap;
}
.pinboard-editions h2 {
  font: 600 clamp(24px, 4.5cqw, 60px)/1.06 var(--cg-font-display, system-ui);
  letter-spacing: -0.055em;
  margin: 0;
}
.pinboard-editions small {
  font: 12px monospace;
  color: var(--dim);
  letter-spacing: 0.06em;
}
.pinboard-editions small:before {
  content: '';
  display: inline-block;
  background: var(--accent);
  width: 9px;
  height: 9px;
  border-radius: 50%;
  margin-right: 9px;
}
.pinboard-editions .scene {
  position: relative;
  overflow: hidden;
  perspective: 850px;
  touch-action: pan-y;
  height: clamp(340px, 47cqw, 530px);
  cursor: grab;
  isolation: isolate;
}
.pinboard-editions .scene:active {
  cursor: grabbing;
}
.pinboard-editions button {
  border: 1px solid var(--rule);
  background: var(--paper);
  color: inherit;
  cursor: pointer;
  padding: 0;
  font: inherit;
}
.pinboard-editions .print {
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc(clamp(166px, 23cqw, 270px) * var(--scale));
  aspect-ratio: 4/5;
  overflow: hidden;
  padding: clamp(4px, 0.8cqw, 10px);
  border-radius: var(--radius);
  will-change: transform, opacity;
  display: flex;
  flex-direction: column;
  gap: 7px;
  align-items: stretch;
}
.pinboard-editions .print :is(svg, img) {
  display: block;
  pointer-events: none;
  object-fit: cover;
  width: 100%;
  flex: 1;
  min-height: 0;
}
.pinboard-editions .print span {
  font: 10px monospace;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pinboard-editions nav button {
  transition:
    background 0.18s,
    color 0.18s,
    scale 0.18s;
}
.pinboard-editions nav button:active {
  scale: 0.9;
}
.pinboard-editions .film {
  display: flex;
  align-items: center;
  gap: 5px;
  max-width: 50%;
  justify-content: center;
}
.pinboard-editions .film button {
  border: 0;
  border-radius: 4px;
  flex: 0 1 34px;
  min-width: 0;
  height: 43px;
  overflow: hidden;
  opacity: 0.54;
  transition:
    opacity 0.22s,
    transform 0.28s;
}
.pinboard-editions .film button:is([aria-pressed='true'], :hover) {
  opacity: 1;
  transform: translateY(-4px);
}
.pinboard-editions .film button[aria-pressed='true'] {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.pinboard-editions .film img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}
.pinboard-editions footer b {
  width: 145px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pinboard-editions nav svg {
  display: block;
  margin: auto;
}
@container (max-width:720px) {
  .pinboard-editions .film {
    order: -1;
    max-width: 100%;
    width: 100%;
    margin-bottom: 8px;
  }
  .pinboard-editions footer b {
    width: auto;
    max-width: 43%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pinboard-editions .film button,
  .pinboard-editions nav button {
    transition: none;
  }
}
.pinboard-editions nav {
  display: flex;
  gap: 7px;
}
.pinboard-editions nav button {
  border-radius: 50%;
  height: 42px;
  width: 42px;
  font-size: 20px;
}
.pinboard-editions nav button:hover {
  color: var(--paper);
  background: var(--ink);
}
.pinboard-editions :focus-visible,
.pinboard-editions:focus-visible {
  outline: 2px solid var(--cg-focus, var(--accent));
  outline-offset: -2px;
}
.pinboard-editions footer {
  border-top: 1px solid var(--rule);
  margin-inline: 4cqw;
  padding-inline: 0;
}
.pinboard-editions footer b {
  font-weight: 550;
}
@media (prefers-reduced-motion: reduce) {
  .pinboard-editions .print {
    transition: none;
  }
}
.pinboard-editions .print {
  transform-origin: 50% 9%;
  top: 51%;
  width: calc(clamp(165px, 25cqw, 290px) * var(--scale));
}
.pinboard-editions .tack {
  position: absolute;
  top: calc(51% - clamp(165px, 25cqw, 290px) * var(--scale) * 0.5125);
  left: 50%;
  translate: -50% -50%;
  width: 28px;
  height: 28px;
  border: 3px solid #fff9;
  border-radius: 50%;
  background: var(--accent);
  z-index: 1100;
}
.pinboard-editions .tack:before {
  content: '';
  position: absolute;
  inset: 3px 11px 11px 3px;
  background: white;
  border-radius: 50%;
}
`;export{e as default};