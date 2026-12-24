var e=`.pinboard-editions {
  container-type: inline-size;
  --ink: var(--cg-fg, #101011);
  --paper: var(--cg-card, #ffffff);
  --rule: var(--cg-border, #d2d2d1);
  --dim: var(--cg-muted, #57575c);
  width: 100%;
  position: relative;
  color: var(--ink);
  font: 15px/1.4 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  user-select: none;
}
.pinboard-editions[data-theme='dark'] {
  --ink: var(--cg-fg, #f4f4f5);
  --paper: var(--cg-card, #232328);
  --rule: var(--cg-border, #2f2f35);
  --dim: var(--cg-muted, #a3a3ab);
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
  padding: 22px max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  flex-wrap: wrap;
}
.pinboard-editions h2 {
  font: 600 var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem))/1.06 var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  letter-spacing: -0.055em;
  margin: 0;
}
.pinboard-editions small {
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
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
  font: 10px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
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
  border-radius: 6px;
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
  width: clamp(145px, 22%, 260px);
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
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.pinboard-editions footer {
  border-top: 1px solid var(--rule);
  margin-inline: max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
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

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='pinboard-editions'] {
  --m-a: var(--accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='pinboard-editions'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='pinboard-editions'] :is(nav, footer .film) button {
  border-radius: 8px;
  transition: translate 0.18s cubic-bezier(0.3, 1.5, 0.5, 1), box-shadow 0.18s cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='pinboard-editions'] nav button {
  border: 1px solid var(--m-rim);
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
}
[data-mech='pinboard-editions'] nav button:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech='pinboard-editions'] footer .film button[aria-pressed='true'] {
  translate: 0 4px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};