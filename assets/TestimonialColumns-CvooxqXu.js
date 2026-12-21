var e=`.testimonial-columns {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--tc-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.testimonial-columns[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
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
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.testimonial-columns h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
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
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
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
  font-size: clamp(40px, 7cqw, 90px);
}
.tc-mix {
  align-items: stretch;
  gap: 14px;
}
.tc-room .tc-lead {
  width: 37%;
  background: var(--a);
  color: #101010;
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
  background: var(--ink);
  color: var(--paper);
  width: 100%;
  padding: 12px;
  font: 12px monospace;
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
  font: 12px monospace;
  margin-bottom: 16px;
}
.tc-room figcaption {
  font-size: 14px;
  font-weight: 650;
  margin-top: 20px;
}
.tc-room small {
  display: block;
  opacity: 0.75;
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
`;export{e as default};