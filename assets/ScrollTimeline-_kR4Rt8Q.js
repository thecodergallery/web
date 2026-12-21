var e=`.scroll-timeline {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--st-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.scroll-timeline[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
}
.scroll-timeline * {
  box-sizing: border-box;
}
.scroll-timeline :where(h2, h3, blockquote, figure, p, dl, dd, ol, ul) {
  margin: 0;
  padding: 0;
}
.scroll-timeline :is(button, input) {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  padding: 0;
}
.scroll-timeline :focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.scroll-timeline__inner {
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.scroll-timeline h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
  letter-spacing: -0.058em;
  line-height: 1.02;
  max-width: 22ch;
  text-wrap: balance;
}
.scroll-timeline header p {
  color: var(--muted);
  max-width: 55ch;
  margin-top: 16px;
}
.scroll-timeline__eyebrow,
.scroll-timeline .fs-imprint,
.scroll-timeline header strong {
  display: flex;
  align-items: center;
  gap: 9px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
  margin-bottom: 20px;
}
.scroll-timeline__eyebrow:before,
.scroll-timeline .fs-imprint:before,
.scroll-timeline header strong:before {
  content: '';
  width: 18px;
  height: 10px;
  background: var(--a);
}

.scroll-timeline__inner {
  display: grid;
  grid-template-columns: 38% 1fr;
  gap: 7cqw;
}
.scroll-timeline__head {
  position: sticky;
  top: 36px;
  align-self: start;
}
.scroll-timeline__count {
  font: bold 48px monospace;
  margin-top: 32px;
}
.scroll-timeline__count small {
  font: 16px monospace;
  color: var(--muted);
}
.scroll-timeline__list {
  position: relative;
  list-style: none;
}
.scroll-timeline__rail {
  position: absolute;
  left: 19px;
  inset-block: 0;
  width: 2px;
  background: var(--line);
}
.scroll-timeline__rail i {
  display: block;
  height: 100%;
  background: var(--a);
  transform-origin: top;
  transform: scaleY(var(--st-p, 0));
}
.scroll-timeline__entry {
  position: relative;
  display: flex;
  gap: 2.5cqw;
  min-height: 225px;
}
.scroll-timeline__dot {
  display: grid;
  place-items: center;
  flex: 0 0 40px;
  height: 40px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 100%;
  font: 14px monospace;
}
.scroll-timeline__entry[data-on] .scroll-timeline__dot {
  background: var(--a);
  color: #111;
  border-color: transparent;
}
.scroll-timeline__card {
  flex: 1;
  padding: 10px 0 38px;
  border-top: 1px solid var(--line);
}
.scroll-timeline__date {
  font: 13px monospace;
}
.scroll-timeline__entry-text {
  color: var(--muted);
}
.scroll-timeline .scroll-timeline__entry-title {
  font-size: clamp(23px, 3cqw, 40px);
  line-height: 1.1;
  letter-spacing: -0.045em;
  margin: 14px 0;
}
@container (max-width:680px) {
  .scroll-timeline__inner {
    display: block;
  }
  .scroll-timeline__head {
    position: static;
    margin-bottom: 40px;
  }
  .scroll-timeline__count {
    font-size: 28px;
  }
}
`;export{e as default};