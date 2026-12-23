var e=`.drift-atlas {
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
.drift-atlas[data-theme='dark'] {
  --ink: var(--cg-fg, #fafafa);
  --paper: var(--cg-card, #151515);
  --rule: var(--cg-border, #383838);
  --dim: var(--cg-muted, #aaa);
}
.drift-atlas * {
  box-sizing: border-box;
}
.drift-atlas header,
.drift-atlas footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 4cqw;
  flex-wrap: wrap;
}
.drift-atlas h2 {
  font: 600 clamp(24px, 4.5cqw, 60px)/1.06 var(--cg-font-display, system-ui);
  letter-spacing: -0.055em;
  margin: 0;
}
.drift-atlas small {
  font: 12px monospace;
  color: var(--dim);
  letter-spacing: 0.06em;
}
.drift-atlas small:before {
  content: '';
  display: inline-block;
  background: var(--accent);
  width: 9px;
  height: 9px;
  border-radius: 50%;
  margin-right: 9px;
}
.drift-atlas .scene {
  position: relative;
  overflow: hidden;
  perspective: 850px;
  touch-action: pan-y;
  height: clamp(340px, 47cqw, 530px);
  cursor: grab;
  isolation: isolate;
}
.drift-atlas .scene:active {
  cursor: grabbing;
}
.drift-atlas button {
  border: 1px solid var(--rule);
  background: var(--paper);
  color: inherit;
  cursor: pointer;
  padding: 0;
  font: inherit;
}
.drift-atlas .print {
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
.drift-atlas .print :is(svg, img) {
  display: block;
  pointer-events: none;
  object-fit: cover;
  width: 100%;
  flex: 1;
  min-height: 0;
}
.drift-atlas .print span {
  font: 10px monospace;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.drift-atlas nav button {
  transition:
    background 0.18s,
    color 0.18s,
    scale 0.18s;
}
.drift-atlas nav button:active {
  scale: 0.9;
}
.drift-atlas .film {
  display: flex;
  align-items: center;
  gap: 5px;
  max-width: 50%;
  justify-content: center;
}
.drift-atlas .film button {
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
.drift-atlas .film button:is([aria-pressed='true'], :hover) {
  opacity: 1;
  transform: translateY(-4px);
}
.drift-atlas .film button[aria-pressed='true'] {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.drift-atlas .film img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}
.drift-atlas footer b {
  width: 145px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.drift-atlas nav svg {
  display: block;
  margin: auto;
}
@container (max-width:720px) {
  .drift-atlas .film {
    order: -1;
    max-width: 100%;
    width: 100%;
    margin-bottom: 8px;
  }
  .drift-atlas footer b {
    width: auto;
    max-width: 43%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .drift-atlas .film button,
  .drift-atlas nav button {
    transition: none;
  }
}
.drift-atlas nav {
  display: flex;
  gap: 7px;
}
.drift-atlas nav button {
  border-radius: 50%;
  height: 42px;
  width: 42px;
  font-size: 20px;
}
.drift-atlas nav button:hover {
  color: var(--paper);
  background: var(--ink);
}
.drift-atlas :focus-visible,
.drift-atlas:focus-visible {
  outline: 2px solid var(--cg-focus, var(--accent));
  outline-offset: -2px;
}
.drift-atlas footer {
  border-top: 1px solid var(--rule);
  margin-inline: 4cqw;
  padding-inline: 0;
}
.drift-atlas footer b {
  font-weight: 550;
}
@media (prefers-reduced-motion: reduce) {
  .drift-atlas .print {
    transition: none;
  }
}
.drift-atlas .print {
  width: calc(clamp(150px, 23cqw, 255px) * var(--scale));
}
`;export{e as default};