var e=`.drum-strip {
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
.drum-strip[data-theme='dark'] {
  --ink: var(--cg-fg, #fafafa);
  --paper: var(--cg-card, #151515);
  --rule: var(--cg-border, #383838);
  --dim: var(--cg-muted, #aaa);
}
.drum-strip * {
  box-sizing: border-box;
}
.drum-strip header,
.drum-strip footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 4cqw;
  flex-wrap: wrap;
}
.drum-strip h2 {
  font: 600 clamp(24px, 4.5cqw, 60px)/1.06 var(--cg-font-display, system-ui);
  letter-spacing: -0.055em;
  margin: 0;
}
.drum-strip small {
  font: 12px monospace;
  color: var(--dim);
  letter-spacing: 0.06em;
}
.drum-strip small:before {
  content: '';
  display: inline-block;
  background: var(--accent);
  width: 9px;
  height: 9px;
  border-radius: 50%;
  margin-right: 9px;
}
.drum-strip .scene {
  position: relative;
  overflow: hidden;
  perspective: 850px;
  touch-action: pan-y;
  height: clamp(340px, 47cqw, 530px);
  cursor: grab;
  isolation: isolate;
}
.drum-strip .scene:active {
  cursor: grabbing;
}
.drum-strip button {
  border: 1px solid var(--rule);
  background: var(--paper);
  color: inherit;
  cursor: pointer;
  padding: 0;
  font: inherit;
}
.drum-strip .print {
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
.drum-strip .print :is(svg, img) {
  display: block;
  pointer-events: none;
  object-fit: cover;
  width: 100%;
  flex: 1;
  min-height: 0;
}
.drum-strip .print span {
  font: 10px monospace;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.drum-strip nav button {
  transition:
    background 0.18s,
    color 0.18s,
    scale 0.18s;
}
.drum-strip nav button:active {
  scale: 0.9;
}
.drum-strip .film {
  display: flex;
  align-items: center;
  gap: 5px;
  max-width: 50%;
  justify-content: center;
}
.drum-strip .film button {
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
.drum-strip .film button:is([aria-pressed='true'], :hover) {
  opacity: 1;
  transform: translateY(-4px);
}
.drum-strip .film button[aria-pressed='true'] {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.drum-strip .film img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}
.drum-strip footer b {
  width: 145px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.drum-strip nav svg {
  display: block;
  margin: auto;
}
@container (max-width:720px) {
  .drum-strip .film {
    order: -1;
    max-width: 100%;
    width: 100%;
    margin-bottom: 8px;
  }
  .drum-strip footer b {
    width: auto;
    max-width: 43%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .drum-strip .film button,
  .drum-strip nav button {
    transition: none;
  }
}
.drum-strip nav {
  display: flex;
  gap: 7px;
}
.drum-strip nav button {
  border-radius: 50%;
  height: 42px;
  width: 42px;
  font-size: 20px;
}
.drum-strip nav button:hover {
  color: var(--paper);
  background: var(--ink);
}
.drum-strip :focus-visible,
.drum-strip:focus-visible {
  outline: 2px solid var(--cg-focus, var(--accent));
  outline-offset: -2px;
}
.drum-strip footer {
  border-top: 1px solid var(--rule);
  margin-inline: 4cqw;
  padding-inline: 0;
}
.drum-strip footer b {
  font-weight: 550;
}
@media (prefers-reduced-motion: reduce) {
  .drum-strip .print {
    transition: none;
  }
}
.drum-strip .print {
  padding: 0;
  border: 0;
  aspect-ratio: 3/4;
}
.drum-strip .print span {
  padding: 0 8px 10px;
}
.drum-strip .scene {
  perspective: 1050px;
}
`;export{e as default};