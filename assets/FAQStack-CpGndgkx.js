var e=`.faq-stack {
  --paper: var(--cg-bg, #f0f0ef);
  --ink: var(--cg-fg, #101011);
  --muted: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  --a: var(--fs-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.faq-stack[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0c);
  --ink: var(--cg-fg, #f4f4f5);
  --muted: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
}
.faq-stack * {
  box-sizing: border-box;
}
.faq-stack :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.faq-stack :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.faq-stack :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.faq-stack__inner,
.faq-stack .fs-desk {
  max-width: var(--cg-section-max, 1240px);
  margin: auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}
.faq-stack h2 {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-weight: 600;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.faq-stack header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.faq-stack__eyebrow,
.faq-stack .fs-imprint,
.faq-stack header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  font: 600 13px/1.4 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  margin-bottom: 20px;
}
.faq-stack__eyebrow:before,
.faq-stack .fs-imprint:before,
.faq-stack header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.fs-desk {
  display: grid;
  grid-template-columns: 34% 1fr;
  gap: 6cqw;
}
.fs-desk header svg {
  width: 80%;
  margin-top: 24px;
}
.fs-desk a {
  display: inline-block;
  color: inherit;
  font-weight: 600;
  margin-top: 20px;
  text-underline-offset: 5px;
}
.fs-drawer input {
  cursor: text;
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 14px 18px;
  margin-bottom: 20px;
  background: var(--soft);
}
.fs-index,
.fs-drawer button {
  display: flex;
  width: 100%;
  align-items: center;
  text-align: left;
  gap: 16px;
}
.fs-index {
  justify-content: space-between;
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  padding: 10px 0;
  color: var(--muted);
}
.fs-drawer article {
  border-top: 1px solid var(--line);
}
.fs-drawer h3 {
  font-size: clamp(16px, 1.8cqw, 21px);
  font-weight: 560;
  letter-spacing: -0.025em;
}
.fs-drawer h3 button {
  padding: 18px 0;
}
.fs-tab {
  flex: none;
  white-space: nowrap;
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  color: var(--muted);
}
.fs-mark {
  display: grid;
  place-items: center;
  margin-left: auto;
  border-radius: 50%;
  background: var(--soft);
  flex: 0 0 32px;
  height: 32px;
}
[data-open='true'] .fs-mark,
.fs-drawer button:hover .fs-mark {
  background: var(--a);
  color: #111;
}
.fs-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.25s;
}
.fs-answer > div {
  overflow: hidden;
  min-height: 0;
}
.fs-answer p {
  padding: 0 32px 24px;
  color: var(--muted);
}
[data-open='true'] .fs-answer {
  grid-template-rows: 1fr;
}
@container (max-width:680px) {
  .fs-desk {
    display: block;
  }
  .fs-drawer {
    margin-top: 24px;
  }
  .fs-desk header svg {
    width: 140px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fs-answer {
    transition: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='faq-stack'] {
  --m-a: var(--fs-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='faq-stack'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
[data-mech='faq-stack'] article {
  transition: box-shadow 0.22s var(--m-snap);
}
[data-mech='faq-stack'] article h3 button:active {
  translate: 0 2px;
}
[data-mech='faq-stack'] [data-m~='hatchx'] > * {
  transform-origin: top;
}
[data-mech='faq-stack'] article[data-open='true'] [data-m~='hatchx'] > * {
  animation: m-hatch 0.46s var(--m-snap);
}
[data-mech='faq-stack'] article[data-open='true'] [data-m~='cap'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: none;
  translate: 0 2px;
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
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