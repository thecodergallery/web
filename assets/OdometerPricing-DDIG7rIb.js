var e=`@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
.odometer-pricing {
  --paper: var(--cg-bg, #f3efdf);
  --ink: var(--cg-fg, #20231f);
  --face: var(--cg-font-display, var(--cg-font-body, 'Archivo Black', sans-serif));
  container-type: inline-size;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--cg-font-body, 'IBM Plex Mono', monospace);
  &[data-theme='dark'] {
    --paper: var(--cg-bg, #162420);
    --ink: var(--cg-fg, #f3efdf);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, p, ul) {
    margin: 0;
    padding: 0;
  }
  & :is(h2, h3) {
    font: 400 9.8cqi/0.98 var(--face);
    letter-spacing: -0.065em;
    overflow-wrap: anywhere;
  }
  & :focus-visible {
    outline: 3px solid var(--op-accent);
    outline-offset: 3px;
  }
  & .op-board {
    padding: 2.3cqi 4cqi 4cqi;
    font-size: clamp(13px, 1cqi, 18px);
  }
  & :where(header, .op-brand, .op-mast, .op-switch, .op-price, .op-stub a) {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  & header {
    border-bottom: 3px solid;
    padding-bottom: 1.25em;
    font-weight: 600;
  }
  & svg {
    width: 3.5em;
    color: var(--op-accent);
    margin-right: 1em;
  }
  & .op-mast {
    padding: 2cqi 0;
    gap: 1em;
  }
  & .op-switch {
    border: 1.5px solid;
    flex: none;
  }
  & button {
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    background: none;
    color: inherit;
    border: none;
    padding: 0.95em 1.2em;
  }
  & button[aria-pressed='true'] {
    background: var(--ink);
    color: var(--paper);
  }
  & button small {
    margin-left: 1em;
    font-size: 0.8em;
    border-bottom: 1px solid;
  }
  & .op-view {
    display: var(--cg-decoration, block);
    height: 16cqi;
    position: relative;
    background: #365c49;
  }
  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 40%;
    filter: grayscale(1) contrast(1.25);
    mix-blend-mode: luminosity;
  }
  & .op-view span {
    position: absolute;
    bottom: 0;
    right: 0;
    background: var(--paper);
    padding: 0.6em 1em 0.4em;
    font-size: 0.85em;
  }
  & .op-route {
    padding: 1em 0;
    font-size: 0.9em;
  }
  & article {
    display: grid;
    align-items: center;
    grid-template-columns: 6% 31% 24% 21% 18%;
    border-top: 2px solid;
    overflow-wrap: anywhere;
  }
  & article:last-child {
    border-bottom: 2px solid;
  }
  & article[data-featured] {
    background: color-mix(in srgb, var(--op-accent) 84%, #111);
    color: var(--cg-accent-fg, #fffaf0);
    border-color: var(--ink);
  }
  & article[data-featured] a:focus-visible {
    outline-color: currentColor;
  }
  & .op-index {
    align-self: start;
    padding: 2em 0 0 1em;
  }
  & .op-name {
    padding: 2em 0.5em 2em 0;
  }
  & h3 {
    font-size: 3.35cqi;
    letter-spacing: -0.065em;
  }
  & .op-name p {
    margin-top: 0.65em;
  }
  & ul {
    list-style: none;
    line-height: 1.7;
  }
  & .op-price {
    justify-content: center;
    gap: 0.25em;
  }
  & .op-price b {
    font-size: 1.6em;
  }
  & .odometer-pricing__number {
    display: flex;
    font: 400 4.4cqi/1 var(--face);
  }
  & .odometer-pricing__col {
    height: 1em;
    overflow: hidden;
  }
  & [data-blank] {
    width: 0;
  }
  & .odometer-pricing__wheel {
    display: grid;
    transform: translateY(calc(-1em * var(--op-d)));
    transition: transform 0.65s cubic-bezier(0.2, 0.7, 0.18, 1.04) calc(var(--op-i) * 75ms);
  }
  & .odometer-pricing__wheel span {
    height: 1em;
    text-align: center;
  }
  & .op-stub {
    align-self: stretch;
    border-left: 2px dashed;
    display: grid;
    align-items: center;
    padding: 1em;
  }
  & a {
    color: inherit;
    text-decoration: none;
    font-weight: 600;
    gap: 0.5em;
  }
  & a:hover {
    text-decoration: underline;
  }
  & a span {
    font-size: 1.6em;
  }
  @container (max-width:900px) {
    & .op-board {
      padding: 6cqi 5cqi;
    }
    & header > span {
      display: none;
    }
    & .op-mast {
      display: block;
      padding: 6cqi 0;
    }
    & h2 {
      font-size: 12.4cqi;
    }
    & .op-switch {
      margin-top: 1.3em;
    }
    & button {
      flex: auto;
    }
    & .op-view {
      height: 34cqi;
    }
    & article {
      grid-template-columns: 60% 40%;
      padding: 1.35em 1em;
      row-gap: 1em;
    }
    & .op-index {
      display: none;
    }
    & .op-name {
      padding: 0;
    }
    & h3 {
      font-size: 6.8cqi;
    }
    & ul {
      grid-row: 2;
      grid-column: 1/-1;
    }
    & .odometer-pricing__number {
      font-size: 9cqi;
    }
    & .op-price {
      justify-content: end;
    }
    & .op-price b {
      font-size: 1.15em;
    }
    & .op-stub {
      grid-column: 1/-1;
      border: 0;
      border-top: 1px dashed;
      padding: 0.7em 0 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & .odometer-pricing__wheel {
      transition: none;
    }
  }
}
`;export{e as default};