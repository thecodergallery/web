var e=`.faq-stack {
  --paper: var(--cg-bg, #fff);
  --ink: var(--cg-fg, #101010);
  --muted: var(--cg-muted, #595959);
  --line: var(--cg-border, #ddd);
  --a: var(--fs-accent);
  --soft: var(--cg-card, color-mix(in srgb, var(--ink) 5%, var(--paper)));
  container-type: inline-size;
  color: var(--ink);
  background: var(--paper);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  overflow-wrap: anywhere;
}
.faq-stack[data-theme='dark'] {
  --paper: var(--cg-bg, #0b0b0b);
  --ink: var(--cg-fg, #fafafa);
  --muted: var(--cg-muted, #aaa);
  --line: var(--cg-border, #333);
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
  max-width: 1240px;
  margin: auto;
  padding: clamp(20px, 4cqw, 60px);
}
.faq-stack h2 {
  font-family: var(--cg-font-display, inherit);
  font-weight: 650;
  font-size: clamp(32px, 5.2cqw, 68px);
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
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font: 600 11px/1.4 monospace;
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
  font: 12px monospace;
  text-transform: uppercase;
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
  font: 12px monospace;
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
`;export{e as default};