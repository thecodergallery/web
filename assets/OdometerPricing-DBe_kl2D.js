var e=`@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=IBM+Plex+Mono:wght@400;500;600&display=swap');\r
.odometer-pricing {\r
  --paper: var(--cg-bg, #f3efdf);\r
  --ink: var(--cg-fg, #20231f);\r
  --face: var(--cg-font-display, var(--cg-font-body, 'Archivo Black', sans-serif));\r
  container-type: inline-size;\r
  background: var(--paper);\r
  color: var(--ink);\r
  font-family: var(--cg-font-body, 'IBM Plex Mono', monospace);\r
  &[data-theme='dark'] {\r
    --paper: var(--cg-bg, #162420);\r
    --ink: var(--cg-fg, #f3efdf);\r
  }\r
  & * {\r
    box-sizing: border-box;\r
  }\r
  & :is(h2, h3, p, ul) {\r
    margin: 0;\r
    padding: 0;\r
  }\r
  & :is(h2, h3) {\r
    font: 400 9.8cqi/0.98 var(--face);\r
    letter-spacing: -0.065em;\r
    overflow-wrap: anywhere;\r
  }\r
  & :focus-visible {\r
    outline: 3px solid var(--op-accent);\r
    outline-offset: 3px;\r
  }\r
  & .op-board {\r
    padding: 2.3cqi 4cqi 4cqi;\r
    font-size: clamp(13px, 1cqi, 18px);\r
  }\r
  & :where(header, .op-brand, .op-mast, .op-switch, .op-price, .op-stub a) {\r
    display: flex;\r
    align-items: center;\r
    justify-content: space-between;\r
  }\r
  & header {\r
    border-bottom: 3px solid;\r
    padding-bottom: 1.25em;\r
    font-weight: 600;\r
  }\r
  & svg {\r
    width: 3.5em;\r
    color: var(--op-accent);\r
    margin-right: 1em;\r
  }\r
  & .op-mast {\r
    padding: 2cqi 0;\r
    gap: 1em;\r
  }\r
  & .op-switch {\r
    border: 1.5px solid;\r
    flex: none;\r
  }\r
  & button {\r
    font: inherit;\r
    font-weight: 600;\r
    cursor: pointer;\r
    background: none;\r
    color: inherit;\r
    border: none;\r
    padding: 0.95em 1.2em;\r
  }\r
  & button[aria-pressed='true'] {\r
    background: var(--ink);\r
    color: var(--paper);\r
  }\r
  & button small {\r
    margin-left: 1em;\r
    font-size: 0.8em;\r
    border-bottom: 1px solid;\r
  }\r
  & .op-view {\r
    display: var(--cg-decoration, block);\r
    height: 16cqi;\r
    position: relative;\r
    background: #365c49;\r
  }\r
  & img {\r
    width: 100%;\r
    height: 100%;\r
    object-fit: cover;\r
    object-position: 50% 40%;\r
    filter: grayscale(1) contrast(1.25);\r
    mix-blend-mode: luminosity;\r
  }\r
  & .op-view span {\r
    position: absolute;\r
    bottom: 0;\r
    right: 0;\r
    background: var(--paper);\r
    padding: 0.6em 1em 0.4em;\r
    font-size: 0.85em;\r
  }\r
  & .op-route {\r
    padding: 1em 0;\r
    font-size: 0.9em;\r
  }\r
  & article {\r
    display: grid;\r
    align-items: center;\r
    grid-template-columns: 6% 31% 24% 21% 18%;\r
    border-top: 2px solid;\r
    overflow-wrap: anywhere;\r
  }\r
  & article:last-child {\r
    border-bottom: 2px solid;\r
  }\r
  & article[data-featured] {\r
    background: color-mix(in srgb, var(--op-accent) 84%, #111);\r
    color: var(--cg-accent-fg, #fffaf0);\r
    border-color: var(--ink);\r
  }\r
  & article[data-featured] a:focus-visible {\r
    outline-color: currentColor;\r
  }\r
  & .op-index {\r
    align-self: start;\r
    padding: 2em 0 0 1em;\r
  }\r
  & .op-name {\r
    padding: 2em 0.5em 2em 0;\r
  }\r
  & h3 {\r
    font-size: 3.35cqi;\r
    letter-spacing: -0.065em;\r
  }\r
  & .op-name p {\r
    margin-top: 0.65em;\r
  }\r
  & ul {\r
    list-style: none;\r
    line-height: 1.7;\r
  }\r
  & .op-price {\r
    justify-content: center;\r
    gap: 0.25em;\r
  }\r
  & .op-price b {\r
    font-size: 1.6em;\r
  }\r
  & .odometer-pricing__number {\r
    display: flex;\r
    font: 400 4.4cqi/1 var(--face);\r
  }\r
  & .odometer-pricing__col {\r
    height: 1em;\r
    overflow: hidden;\r
  }\r
  & [data-blank] {\r
    width: 0;\r
  }\r
  & .odometer-pricing__wheel {\r
    display: grid;\r
    transform: translateY(calc(-1em * var(--op-d)));\r
    transition: transform 0.65s cubic-bezier(0.2, 0.7, 0.18, 1.04) calc(var(--op-i) * 75ms);\r
  }\r
  & .odometer-pricing__wheel span {\r
    height: 1em;\r
    text-align: center;\r
  }\r
  & .op-stub {\r
    align-self: stretch;\r
    border-left: 2px dashed;\r
    display: grid;\r
    align-items: center;\r
    padding: 1em;\r
  }\r
  & a {\r
    color: inherit;\r
    text-decoration: none;\r
    font-weight: 600;\r
    gap: 0.5em;\r
  }\r
  & a:hover {\r
    text-decoration: underline;\r
  }\r
  & a span {\r
    font-size: 1.6em;\r
  }\r
  @container (max-width:900px) {\r
    & .op-board {\r
      padding: 6cqi 5cqi;\r
    }\r
    & header > span {\r
      display: none;\r
    }\r
    & .op-mast {\r
      display: block;\r
      padding: 6cqi 0;\r
    }\r
    & h2 {\r
      font-size: 12.4cqi;\r
    }\r
    & .op-switch {\r
      margin-top: 1.3em;\r
    }\r
    & button {\r
      flex: auto;\r
    }\r
    & .op-view {\r
      height: 34cqi;\r
    }\r
    & article {\r
      grid-template-columns: 60% 40%;\r
      padding: 1.35em 1em;\r
      row-gap: 1em;\r
    }\r
    & .op-index {\r
      display: none;\r
    }\r
    & .op-name {\r
      padding: 0;\r
    }\r
    & h3 {\r
      font-size: 6.8cqi;\r
    }\r
    & ul {\r
      grid-row: 2;\r
      grid-column: 1/-1;\r
    }\r
    & .odometer-pricing__number {\r
      font-size: 9cqi;\r
    }\r
    & .op-price {\r
      justify-content: end;\r
    }\r
    & .op-price b {\r
      font-size: 1.15em;\r
    }\r
    & .op-stub {\r
      grid-column: 1/-1;\r
      border: 0;\r
      border-top: 1px dashed;\r
      padding: 0.7em 0 0;\r
    }\r
  }\r
  @media (prefers-reduced-motion: reduce) {\r
    & .odometer-pricing__wheel {\r
      transition: none;\r
    }\r
  }\r
}\r
`;export{e as default};