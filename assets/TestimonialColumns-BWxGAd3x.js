var e=`/* Testimonial Columns: flat black and white, one accent used sparingly. */
.testimonial-columns {
  --base: var(--cg-bg, #0a0a0a);
  --ink: var(--cg-fg, #f5f5f5);
  --face: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  --sea: var(--cg-muted, #a3a3a3);
  --line: var(--cg-border, #262626);
  container-type: inline-size;
  color: var(--ink);
  background: var(--base);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
  &[data-theme='light'] {
    --base: var(--cg-bg, #ffffff);
    --ink: var(--cg-fg, #0a0a0a);
    --sea: var(--cg-muted, #525252);
    --line: var(--cg-border, #e5e5e5);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(figure, blockquote, h2, p) {
    margin: 0;
  }
  & .tc-room {
    padding: 2cqi 4cqi 4cqi;
    overflow-wrap: anywhere;
  }
  & header {
    display: flex;
    align-items: center;
    gap: 3cqi;
    margin-bottom: 2cqi;
  }
  & h2 {
    font: 600 8.4cqi/1.04 var(--face);
    letter-spacing: -0.045em;
  }
  & header div {
    font-size: clamp(14px, 1.25cqi, 22px);
  }
  & strong {
    color: var(--ink);
  }
  & svg {
    width: 7cqi;
    margin-left: auto;
    color: var(--tc-accent);
    fill: var(--base);
    flex: none;
  }
  & .tc-mix {
    display: flex;
    gap: 2cqi;
  }
  & .tc-lead {
    position: relative;
    display: flex;
    align-items: end;
    flex: 1;
    min-height: var(--tc-wall);
    isolation: isolate;
    border-radius: 10px;
    overflow: hidden;
    background: #111111;
    color: #ffffff;
  }
  & img {
    display: block;
    width: 100%;
    object-fit: cover;
    filter: grayscale(1);
  }
  & .tc-lead img,
  & .tc-lead:after {
    position: absolute;
    inset: 0;
    height: 100%;
    z-index: -1;
    object-position: 50% 46%;
  }
  & .tc-lead:after {
    content: '';
    background: rgb(0 0 0 / 0.55);
  }
  & .tc-lead div {
    padding: 3cqi;
  }
  & .tc-lead blockquote {
    font: 600 3cqi/1.15 var(--face);
    letter-spacing: -0.03em;
    text-wrap: balance;
  }
  & figcaption {
    display: flex;
    align-items: baseline;
    gap: 0.6em;
    flex-wrap: wrap;
    margin-top: 1.3em;
    font-weight: 700;
  }
  & small {
    color: var(--sea);
    font-weight: 400;
  }
  & .tc-lead small {
    color: #d4d4d4;
  }
  & .tc-deck {
    width: 48%;
    display: grid;
    grid-template-columns: repeat(var(--tc-count), minmax(0, 1fr));
    gap: 2cqi;
  }
  & .tc-tape {
    height: var(--tc-wall);
    display: flex;
    flex-direction: column;
  }
  & button {
    display: flex;
    justify-content: space-between;
    padding: 0.7em 0.3em;
    cursor: pointer;
    background: none;
    border: 0;
    border-block: 1px solid var(--line);
    color: inherit;
    font: 500 14px var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
    font-variant-numeric: tabular-nums;
  }
  & button:hover {
    color: var(--ink);
  }
  & button:focus-visible {
    outline: 2px solid var(--cg-focus, var(--ink));
  }
  & button span:first-child {
    color: var(--sea);
  }
  & .tc-window {
    overflow: hidden;
    mask-image: linear-gradient(transparent, #000 4%, #000 91%, transparent);
  }
  & .tc-roll {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    min-height: var(--tc-wall);
  }
  & .tc-roll figure {
    padding: 1.35em 0;
    border-bottom: 1px solid var(--line);
  }
  & .tc-roll img {
    border-radius: 8px;
    aspect-ratio: 1.75;
    object-position: 50% 36%;
    margin-bottom: 1em;
  }
  & .tc-roll blockquote {
    font-size: clamp(18px, 1.5cqi, 30px);
    line-height: 1.3;
    letter-spacing: -0.025em;
  }
  @container (max-width:919px) {
    & .tc-room {
      padding: 5cqi;
    }
    & header {
      display: grid;
      grid-template-columns: 1fr auto;
      margin-bottom: 6cqi;
    }
    & header div {
      grid-column: 1/-1;
    }
    & svg {
      grid-area: 1/2;
      width: 13cqi;
    }
    & h2 {
      font-size: 13cqi;
    }
    & .tc-mix {
      display: block;
    }
    & .tc-lead {
      min-height: clamp(445px, 112cqi, 650px);
    }
    & .tc-lead div {
      padding: 6cqi;
    }
    & .tc-lead blockquote {
      font-size: clamp(26px, 5.6cqi, 40px);
    }
    & .tc-deck {
      width: 100%;
      margin-top: 6cqi;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & .tc-window,
    & .tc-tape {
      height: auto;
      overflow: visible;
      mask-image: none;
    }
    & .tc-window > div {
      transform: none !important;
    }
    & button,
    & .tc-roll[aria-hidden] {
      display: none;
    }
    & .tc-roll {
      min-height: 0;
    }
  }
}
`;export{e as default};