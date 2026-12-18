var e=`@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500&family=Space+Grotesk:wght@400;500;700&display=swap');\r
.testimonial-columns {\r
  --base: var(--cg-bg, #211a17);\r
  --ink: var(--cg-fg, #f2e3bf);\r
  --face: var(--cg-font-display, var(--cg-font-body, 'Bodoni Moda', serif));\r
  --sea: var(--cg-muted, #89c7bc);\r
  container-type: inline-size;\r
  color: var(--ink);\r
  background: var(--base);\r
  font-family: var(--cg-font-body, 'Space Grotesk', sans-serif);\r
  &[data-theme='light'] {\r
    --base: var(--cg-bg, #f2e3bf);\r
    --ink: var(--cg-fg, #211a17);\r
    --sea: var(--cg-muted, #255851);\r
  }\r
  & * {\r
    box-sizing: border-box;\r
  }\r
  & :is(figure, blockquote, h2, p) {\r
    margin: 0;\r
  }\r
  & .tc-room {\r
    padding: 2cqi 4cqi 4cqi;\r
    overflow-wrap: anywhere;\r
  }\r
  & header {\r
    display: flex;\r
    align-items: center;\r
    gap: 3cqi;\r
    margin-bottom: 2cqi;\r
  }\r
  & h2 {\r
    font: 500 10cqi/1.12 var(--face);\r
    letter-spacing: -0.065em;\r
  }\r
  & header div {\r
    font-size: clamp(14px, 1.25cqi, 22px);\r
  }\r
  & strong {\r
    color: var(--sea);\r
  }\r
  & svg {\r
    width: 11cqi;\r
    margin-left: auto;\r
    color: var(--tc-accent);\r
    fill: var(--base);\r
    flex: none;\r
  }\r
  & .tc-mix {\r
    display: flex;\r
    gap: 2cqi;\r
  }\r
  & .tc-lead {\r
    position: relative;\r
    display: flex;\r
    align-items: end;\r
    flex: 1;\r
    min-height: var(--tc-wall);\r
    isolation: isolate;\r
    background: #181210;\r
    color: #fff2d5;\r
  }\r
  & img {\r
    display: block;\r
    width: 100%;\r
    object-fit: cover;\r
    filter: grayscale(1) sepia(0.22);\r
  }\r
  & .tc-lead img,\r
  & .tc-lead:after {\r
    position: absolute;\r
    inset: 0;\r
    height: 100%;\r
    z-index: -1;\r
    object-position: 50% 46%;\r
  }\r
  & .tc-lead:after {\r
    content: '';\r
    background: linear-gradient(transparent 12%, #130e0b22 31%, #130e0baa 55%, #130e0bfc);\r
  }\r
  & .tc-lead div {\r
    padding: 3cqi;\r
  }\r
  & .tc-lead blockquote {\r
    font: 500 3.22cqi/1.1 var(--face);\r
    letter-spacing: -0.045em;\r
    text-wrap: balance;\r
  }\r
  & figcaption {\r
    display: flex;\r
    align-items: baseline;\r
    gap: 0.6em;\r
    flex-wrap: wrap;\r
    margin-top: 1.3em;\r
    font-weight: 700;\r
  }\r
  & small {\r
    color: var(--sea);\r
    font-weight: 400;\r
  }\r
  & .tc-lead small {\r
    color: #eac28e;\r
  }\r
  & .tc-deck {\r
    width: 48%;\r
    display: grid;\r
    grid-template-columns: repeat(var(--tc-count), minmax(0, 1fr));\r
    gap: 2cqi;\r
  }\r
  & .tc-tape {\r
    height: var(--tc-wall);\r
    display: flex;\r
    flex-direction: column;\r
  }\r
  & button {\r
    display: flex;\r
    justify-content: space-between;\r
    padding: 0.7em 0.3em;\r
    cursor: pointer;\r
    background: none;\r
    border: 0;\r
    border-block: 1px solid;\r
    color: inherit;\r
    font: 500 14px var(--cg-font-body, 'Space Grotesk', sans-serif);\r
    font-variant-numeric: tabular-nums;\r
  }\r
  & button:focus-visible {\r
    outline: 3px solid var(--tc-accent);\r
  }\r
  & button span:first-child {\r
    color: var(--sea);\r
  }\r
  & .tc-window {\r
    overflow: hidden;\r
    mask-image: linear-gradient(transparent, #000 4%, #000 91%, transparent);\r
  }\r
  & .tc-roll {\r
    display: flex;\r
    flex-direction: column;\r
    justify-content: space-around;\r
    min-height: var(--tc-wall);\r
  }\r
  & .tc-roll figure {\r
    padding: 1.35em 0;\r
    border-bottom: 1px solid var(--cg-border, #90837570);\r
  }\r
  & .tc-roll img {\r
    aspect-ratio: 1.75;\r
    object-position: 50% 36%;\r
    margin-bottom: 1em;\r
  }\r
  & .tc-roll blockquote {\r
    font-size: clamp(18px, 1.5cqi, 30px);\r
    line-height: 1.3;\r
    letter-spacing: -0.025em;\r
  }\r
  @container (max-width:919px) {\r
    & .tc-room {\r
      padding: 5cqi;\r
    }\r
    & header {\r
      display: grid;\r
      grid-template-columns: 1fr auto;\r
      margin-bottom: 6cqi;\r
    }\r
    & header div {\r
      grid-column: 1/-1;\r
    }\r
    & svg {\r
      grid-area: 1/2;\r
      width: 20cqi;\r
    }\r
    & h2 {\r
      font-size: 16cqi;\r
    }\r
    & .tc-mix {\r
      display: block;\r
    }\r
    & .tc-lead {\r
      min-height: clamp(445px, 112cqi, 650px);\r
    }\r
    & .tc-lead div {\r
      padding: 6cqi;\r
    }\r
    & .tc-lead blockquote {\r
      font-size: clamp(29px, 6cqi, 44px);\r
    }\r
    & .tc-deck {\r
      width: 100%;\r
      margin-top: 6cqi;\r
    }\r
  }\r
  @media (prefers-reduced-motion: reduce) {\r
    & .tc-window,\r
    & .tc-tape {\r
      height: auto;\r
      overflow: visible;\r
      mask-image: none;\r
    }\r
    & .tc-window > div {\r
      transform: none !important;\r
    }\r
    & button,\r
    & .tc-roll[aria-hidden] {\r
      display: none;\r
    }\r
    & .tc-roll {\r
      min-height: 0;\r
    }\r
  }\r
}\r
`;export{e as default};