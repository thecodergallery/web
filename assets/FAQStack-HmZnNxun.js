var e=`@import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Newsreader:ital,opsz,wght@0,6..72,450;1,6..72,450&display=swap');\r
.faq-stack {\r
  --desk: var(--cg-bg, #e9d9b5);\r
  --sheet: var(--cg-card, #faf5e8);\r
  --ink: var(--cg-fg, #253b51);\r
  --display: var(--cg-font-display, var(--cg-font-body, 'Newsreader', serif));\r
  container-type: inline-size;\r
  background: var(--desk);\r
  color: var(--ink);\r
  font-family: var(--cg-font-body, 'Courier Prime', monospace);\r
  &[data-theme='dark'] {\r
    --desk: var(--cg-bg, #1b2835);\r
    --sheet: var(--cg-card, #2c3b48);\r
    --ink: var(--cg-fg, #fff0cd);\r
    --stamp: color-mix(in srgb, var(--fs-accent), white 50%);\r
  }\r
  & * {\r
    box-sizing: border-box;\r
  }\r
  & :is(h2, h3, p, figure) {\r
    margin: 0;\r
  }\r
  & :focus-visible {\r
    outline: 3px solid currentColor;\r
    outline-offset: -3px;\r
  }\r
  & .fs-desk {\r
    display: grid;\r
    grid-template-columns: 36% 57%;\r
    justify-content: space-between;\r
    padding: 4.5cqi 6cqi;\r
    font-size: clamp(15px, 1.22cqi, 21px);\r
    overflow-wrap: anywhere;\r
  }\r
  & .fs-imprint {\r
    display: flex;\r
    gap: 1em;\r
    align-items: center;\r
    font-weight: bold;\r
  }\r
  & .fs-imprint:after {\r
    content: '';\r
    height: 4px;\r
    border-block: 1px solid;\r
    flex: 1;\r
  }\r
  & h2 {\r
    font: italic 450 9.5cqi/0.88 var(--display);\r
    letter-spacing: -0.064em;\r
    margin: 0.35em 0;\r
  }\r
  & figure {\r
    position: relative;\r
    width: 84%;\r
    transform: rotate(-4deg);\r
    padding: 0.55em;\r
    background: var(--sheet);\r
    box-shadow: 0 3px 9px #32230d38;\r
    margin: 2.7em 0 2.5em 1em;\r
  }\r
  & img {\r
    display: block;\r
    width: 100%;\r
    aspect-ratio: 1.95;\r
    object-fit: cover;\r
    filter: grayscale(1) sepia(0.42);\r
  }\r
  & figure span {\r
    position: absolute;\r
    bottom: -0.7em;\r
    right: -2em;\r
    transform: rotate(18deg);\r
    color: var(--stamp, var(--fs-accent));\r
    background: var(--desk);\r
    font-weight: bold;\r
    font-size: 0.82em;\r
    border: 4px double;\r
    border-radius: 50%;\r
    width: 7em;\r
    height: 7em;\r
    display: grid;\r
    place-content: center;\r
    text-align: center;\r
    line-height: 1.35;\r
  }\r
  & header p {\r
    line-height: 1.5;\r
    max-width: 34ch;\r
    color: var(--cg-muted, inherit);\r
  }\r
  & a {\r
    color: var(--stamp, var(--fs-accent));\r
    display: inline-block;\r
    margin-top: 1.4em;\r
    font-weight: bold;\r
    text-underline-offset: 0.3em;\r
  }\r
  & .fs-index {\r
    display: flex;\r
    justify-content: space-between;\r
    border-bottom: 1px solid;\r
    padding-bottom: 0.5em;\r
    margin-bottom: 2.8em;\r
  }\r
  & article {\r
    position: relative;\r
    background: var(--sheet);\r
    padding: 0 2em 1.2em;\r
    box-shadow:\r
      0 -1px 0 #573d1940,\r
      0 -5px 14px #573d191a;\r
    transition:\r
      transform 0.4s,\r
      box-shadow 0.4s;\r
  }\r
  & article[data-open='true'] {\r
    transform: translateX(-1.5em);\r
    box-shadow: 0 9px 18px #3b2a1230;\r
  }\r
  & article:last-child {\r
    padding-bottom: 0;\r
    box-shadow:\r
      0 4px 9px #573d1922,\r
      0 -1px 1px #573d1940;\r
  }\r
  & .fs-tab {\r
    position: absolute;\r
    left: calc(4% + 23% * var(--tab));\r
    top: -1.58em;\r
    font: bold clamp(13px, 1cqi, 19px)/1.65 var(--cg-font-body, 'Courier Prime', monospace);\r
    width: 20%;\r
    text-align: center;\r
    background: var(--sheet);\r
    border-radius: 0.55em 0.55em 0 0;\r
    box-shadow: 0 -1px 1px #573d1938;\r
  }\r
  & [data-open='true'] .fs-tab {\r
    color: var(--sheet);\r
    background: var(--stamp, var(--fs-accent));\r
  }\r
  & button {\r
    background: none;\r
    border: 0;\r
    cursor: pointer;\r
    color: inherit;\r
    display: flex;\r
    width: 100%;\r
    justify-content: space-between;\r
    align-items: center;\r
    text-align: left;\r
    gap: 0.55em;\r
    padding: 0.83em 0;\r
    font: 450 clamp(24px, 2.3cqi, 44px)/1.1 var(--display);\r
    letter-spacing: -0.035em;\r
  }\r
  & .fs-mark {\r
    color: var(--stamp, var(--fs-accent));\r
  }\r
  & .fs-answer {\r
    display: grid;\r
    grid-template-rows: 0fr;\r
    transition: grid-template-rows 0.42s ease;\r
  }\r
  & .fs-answer > div {\r
    overflow: hidden;\r
  }\r
  & [data-open='true'] .fs-answer {\r
    grid-template-rows: 1fr;\r
  }\r
  & .fs-answer p {\r
    line-height: 1.65;\r
    padding-bottom: 1.35em;\r
    background: repeating-linear-gradient(\r
      transparent 0 calc(1.65em - 1px),\r
      var(--cg-border, color-mix(in srgb, var(--ink) 18%, transparent)) 0 1.65em\r
    );\r
    background-clip: content-box;\r
  }\r
  @container (max-width:800px) {\r
    & .fs-desk {\r
      display: block;\r
      padding: 8cqi 6cqi;\r
    }\r
    & h2 {\r
      font-size: 13.4cqi;\r
      margin: 0.65em 0 0.35em;\r
    }\r
    & figure {\r
      width: 33%;\r
      float: right;\r
      margin: 0.3em 0.5em 1em 1.4em;\r
    }\r
    & figure span {\r
      font-size: 9px;\r
      right: -1em;\r
      bottom: -2em;\r
    }\r
    & img {\r
      aspect-ratio: 1;\r
    }\r
    & .fs-drawer {\r
      clear: both;\r
      margin-top: 3em;\r
    }\r
    & article {\r
      padding-inline: 1em;\r
    }\r
    & article[data-open='true'] {\r
      transform: translateX(-0.55em);\r
    }\r
  }\r
  @media (prefers-reduced-motion: reduce) {\r
    & article,\r
    & .fs-answer {\r
      transition: none;\r
    }\r
  }\r
}\r
`;export{e as default};