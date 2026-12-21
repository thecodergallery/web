var e=`.passage-gallery {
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
.passage-gallery[data-theme='dark'] {
  --ink: var(--cg-fg, #fafafa);
  --paper: var(--cg-card, #151515);
  --rule: var(--cg-border, #383838);
  --dim: var(--cg-muted, #aaa);
}
.passage-gallery * {
  box-sizing: border-box;
}
.passage-gallery header,
.passage-gallery footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 4cqw;
  flex-wrap: wrap;
}
.passage-gallery h2 {
  font: 600 clamp(24px, 4.5cqw, 60px)/1.06 var(--cg-font-display, system-ui);
  letter-spacing: -0.055em;
  margin: 0;
}
.passage-gallery small {
  font: 12px monospace;
  color: var(--dim);
  letter-spacing: 0.06em;
}
.passage-gallery small:before {
  content: '';
  display: inline-block;
  background: var(--accent);
  width: 9px;
  height: 9px;
  border-radius: 50%;
  margin-right: 9px;
}
.passage-gallery .scene {
  position: relative;
  overflow: hidden;
  perspective: 850px;
  touch-action: pan-y;
  height: clamp(340px, 47cqw, 530px);
  cursor: grab;
  isolation: isolate;
}
.passage-gallery .scene:active {
  cursor: grabbing;
}
.passage-gallery button {
  border: 1px solid var(--rule);
  background: var(--paper);
  color: inherit;
  cursor: pointer;
  padding: 0;
  font: inherit;
}
.passage-gallery .print {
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
.passage-gallery .print :is(svg, img) {
  display: block;
  pointer-events: none;
  object-fit: cover;
  width: 100%;
  flex: 1;
  min-height: 0;
}
.passage-gallery .print span {
  font: 10px monospace;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.passage-gallery nav button {
  transition:
    background 0.18s,
    color 0.18s,
    scale 0.18s;
}
.passage-gallery nav button:active {
  scale: 0.9;
}
.passage-gallery .film {
  display: flex;
  align-items: center;
  gap: 5px;
  max-width: 50%;
  justify-content: center;
}
.passage-gallery .film button {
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
.passage-gallery .film button:is([aria-pressed='true'], :hover) {
  opacity: 1;
  transform: translateY(-4px);
}
.passage-gallery .film button[aria-pressed='true'] {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.passage-gallery .film img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}
.passage-gallery footer b {
  width: 145px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.passage-gallery nav svg {
  display: block;
  margin: auto;
}
@container (max-width:720px) {
  .passage-gallery .film {
    order: -1;
    max-width: 100%;
    width: 100%;
    margin-bottom: 8px;
  }
  .passage-gallery footer b {
    width: auto;
    max-width: 43%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .passage-gallery .film button,
  .passage-gallery nav button {
    transition: none;
  }
}
.passage-gallery nav {
  display: flex;
  gap: 7px;
}
.passage-gallery nav button {
  border-radius: 50%;
  height: 42px;
  width: 42px;
  font-size: 20px;
}
.passage-gallery nav button:hover {
  color: var(--paper);
  background: var(--ink);
}
.passage-gallery :focus-visible,
.passage-gallery:focus-visible {
  outline: 2px solid var(--cg-focus, var(--accent));
  outline-offset: -2px;
}
.passage-gallery footer {
  border-top: 1px solid var(--rule);
  margin-inline: 4cqw;
  padding-inline: 0;
}
.passage-gallery footer b {
  font-weight: 550;
}
@media (prefers-reduced-motion: reduce) {
  .passage-gallery .print {
    transition: none;
  }
}
.passage-gallery .scene {
  perspective: 550px;
}
.passage-gallery .print {
  padding: 3px;
  width: calc(clamp(135px, 26cqw, 295px) * var(--scale));
}
.passage-gallery .portal {
  position: absolute;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  font: 600 clamp(30px, 8cqw, 90px) monospace;
  letter-spacing: -0.08em;
  color: var(--accent);
}
`;export{e as default};