var e=`/* FAQ Stack: flat black and white, one accent used sparingly. */
.faq-stack {
  --desk: var(--cg-bg, #ffffff);
  --sheet: var(--cg-bg, #ffffff);
  --ink: var(--cg-fg, #0a0a0a);
  --muted: var(--cg-muted, #525252);
  --line: var(--cg-border, #e5e5e5);
  --stamp: var(--cg-accent-text, color-mix(in oklab, var(--fs-accent) 78%, var(--ink)));
  --display: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  container-type: inline-size;
  background: var(--desk);
  color: var(--ink);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  &[data-theme='dark'] {
    --desk: var(--cg-bg, #0a0a0a);
    --sheet: var(--cg-bg, #0a0a0a);
    --ink: var(--cg-fg, #f5f5f5);
    --muted: var(--cg-muted, #a3a3a3);
    --line: var(--cg-border, #262626);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, p, figure) {
    margin: 0;
  }
  & :focus-visible {
    outline: 2px solid var(--cg-focus, var(--ink));
    outline-offset: 2px;
  }
  & .fs-desk {
    display: grid;
    grid-template-columns: 36% 57%;
    justify-content: space-between;
    padding: 4.5cqi 6cqi;
    font-size: clamp(15px, 1.22cqi, 21px);
    overflow-wrap: anywhere;
  }
  & .fs-imprint {
    display: flex;
    gap: 10px;
    align-items: center;
    color: var(--muted);
    font-size: 14px;
    font-weight: 500;
  }
  & .fs-imprint:before {
    content: '';
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    background: var(--fs-accent);
  }
  & h2 {
    font: 600 6.6cqi/1.02 var(--display);
    letter-spacing: -0.04em;
    margin: 0.35em 0;
  }
  & figure {
    position: relative;
    width: 100%;
    padding: 0;
    margin: 2em 0;
  }
  & img {
    display: block;
    width: 100%;
    aspect-ratio: 1.95;
    object-fit: cover;
    border-radius: 10px;
    filter: grayscale(1);
  }
  & figure span {
    display: none;
    position: absolute;
    left: 12px;
    bottom: 12px;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--desk);
    color: var(--ink);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
  }
  & header p {
    line-height: 1.5;
    max-width: 34ch;
    color: var(--muted);
  }
  & a {
    color: var(--ink);
    display: inline-block;
    margin-top: 1.4em;
    font-weight: 500;
    text-decoration-color: var(--fs-accent);
    text-underline-offset: 0.3em;
  }
  & .fs-index {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid var(--line);
    padding-bottom: 0.75em;
    margin-bottom: 2.8em;
    color: var(--muted);
    font-size: 14px;
  }
  & article {
    position: relative;
    background: var(--sheet);
    padding: 0 0 0.6em;
    border-top: 1px solid var(--line);
    transition: box-shadow 0.3s;
  }
  & article[data-open='true'] {
    box-shadow: inset 2px 0 0 var(--fs-accent);
    padding-left: 1.2em;
  }
  & article:last-child {
    border-bottom: 1px solid var(--line);
  }
  & .fs-tab {
    position: absolute;
    left: calc(4% + 23% * var(--tab));
    top: -1.58em;
    display: none;
  }
  & button {
    background: none;
    border: 0;
    cursor: pointer;
    color: inherit;
    display: flex;
    width: 100%;
    justify-content: space-between;
    align-items: center;
    text-align: left;
    gap: 0.55em;
    padding: 0.83em 0;
    font: 600 clamp(18px, 1.6cqi, 26px)/1.3 var(--display);
    letter-spacing: -0.015em;
    padding: 1em 0;
  }
  & .fs-mark {
    color: var(--muted);
    font-weight: 400;
  }
  & .fs-answer {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.42s ease;
  }
  & .fs-answer > div {
    overflow: hidden;
  }
  & [data-open='true'] .fs-mark {
    color: var(--stamp);
  }
  & [data-open='true'] .fs-answer {
    grid-template-rows: 1fr;
  }
  & .fs-answer p {
    max-width: 62ch;
    color: var(--muted);
    line-height: 1.65;
    padding-bottom: 1.1em;
  }
  @container (max-width:800px) {
    & .fs-desk {
      display: block;
      padding: 8cqi 6cqi;
    }
    & h2 {
      font-size: 11cqi;
      margin: 0.65em 0 0.35em;
    }
    & figure {
      width: 100%;
      margin: 1.5em 0;
    }
    & img {
      aspect-ratio: 1;
    }
    & .fs-drawer {
      clear: both;
      margin-top: 3em;
    }
    & article[data-open='true'] {
      padding-left: 0.9em;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & article,
    & .fs-answer {
      transition: none;
    }
  }
}
`;export{e as default};