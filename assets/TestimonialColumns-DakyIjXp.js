var e=`.testimonial-columns {
  --paper: var(--cg-bg, #f0f0ef);
  --ink: var(--cg-fg, #101011);
  --muted: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  --a: var(--tc-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.testimonial-columns[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0c);
  --ink: var(--cg-fg, #f4f4f5);
  --muted: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
}
.testimonial-columns * {
  box-sizing: border-box;
}
.testimonial-columns :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.testimonial-columns :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.testimonial-columns :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.testimonial-columns__inner,
.testimonial-columns .tc-room {
  max-width: var(--cg-section-max, 1240px);
  margin: auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}
.testimonial-columns h2 {
  font-family: var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  font-weight: 600;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.testimonial-columns header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.testimonial-columns__eyebrow,
.testimonial-columns .fs-imprint,
.testimonial-columns header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  font: 600 13px/1.4 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  margin-bottom: 20px;
}
.testimonial-columns__eyebrow:before,
.testimonial-columns .fs-imprint:before,
.testimonial-columns header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.tc-room header,
.tc-mix,
.tc-tape button {
  display: flex;
  align-items: center;
  gap: 3cqw;
}
.tc-room header {
  padding-bottom: 26px;
}
.tc-room header svg {
  margin-left: auto;
  width: 20%;
  fill: currentColor;
}
.tc-room header :is(p, strong) {
  margin: 0;
}
.tc-room header h2 {
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
}
.tc-mix {
  align-items: stretch;
  gap: 14px;
}
.tc-room .tc-lead {
  width: 37%;
  background: var(--a);
  color: var(--cg-on-accent, oklch(from var(--a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 3cqw;
  gap: 32px;
}
.tc-lead svg {
  width: 68%;
  align-self: center;
}
.tc-lead blockquote {
  font-size: clamp(21px, 2.65cqw, 36px);
  line-height: 1.18;
  font-weight: 600;
  letter-spacing: -0.035em;
}
.tc-deck {
  display: grid;
  grid-template-columns: repeat(var(--tc-count), minmax(0, 1fr));
  gap: 14px;
  flex: 1;
  min-width: 0;
}
.tc-tape button {
  justify-content: space-between;
  background: var(--tc-accent);
  color: var(--cg-on-accent, oklch(from var(--tc-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  width: 100%;
  padding: 12px;
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}
.tc-window {
  height: calc(var(--tc-wall) - 38px);
  overflow: hidden;
}
.tc-roll {
  display: grid;
  min-height: var(--tc-wall);
  gap: 12px;
  padding-top: 12px;
}
.tc-roll figure {
  border: 1px solid var(--line);
  padding: 20px;
  font-size: 16px;
}
.tc-roll b {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  background: var(--soft);
  border-radius: 50%;
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  margin-bottom: 16px;
}
.tc-room figcaption {
  font-size: 14px;
  font-weight: 650;
  margin-top: 20px;
}
.tc-room small {
  display: block;
  opacity: 0.9;
  font-weight: 400;
}
@container (max-width:620px) {
  .tc-room header {
    display: block;
  }
  .tc-room header svg {
    display: none;
  }
  .tc-mix {
    flex-direction: column;
  }
  .tc-room .tc-lead {
    width: 100%;
    padding: 20px;
  }
  .tc-lead svg {
    width: 100px;
    align-self: start;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tc-window {
    overflow: auto;
  }
  .tc-roll[aria-hidden] {
    display: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='testimonial-columns'] {
  --m-a: var(--tc-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='testimonial-columns'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='testimonial-columns'] .tc-roll figure {
  border-radius: 10px;
}
[data-mech='testimonial-columns'] .tc-window {
  background: repeating-linear-gradient(90deg, var(--m-rim) 0 4px, transparent 4px 10px) left top / 100% 6px no-repeat;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .tc-tape > button {
    display: none;
  }
}
`;export{e as default};