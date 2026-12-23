var e=`@import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Newsreader:ital,opsz,wght@0,6..72,450;1,6..72,450&display=swap');
.faq-stack {
  --desk: var(--cg-bg, #e9d9b5);
  --sheet: var(--cg-card, #faf5e8);
  --ink: var(--cg-fg, #253b51);
  --display: var(--cg-font-display, var(--cg-font-body, 'Newsreader', serif));
  container-type: inline-size;
  background: var(--desk);
  color: var(--ink);
  font-family: var(--cg-font-body, 'Courier Prime', monospace);
  &[data-theme='dark'] {
    --desk: var(--cg-bg, #1b2835);
    --sheet: var(--cg-card, #2c3b48);
    --ink: var(--cg-fg, #fff0cd);
    --stamp: color-mix(in srgb, var(--fs-accent), white 50%);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, p, figure) {
    margin: 0;
  }
  & :focus-visible {
    outline: 3px solid currentColor;
    outline-offset: -3px;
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
    gap: 1em;
    align-items: center;
    font-weight: bold;
  }
  & .fs-imprint:after {
    content: '';
    height: 4px;
    border-block: 1px solid;
    flex: 1;
  }
  & h2 {
    font: italic 450 9.5cqi/0.88 var(--display);
    letter-spacing: -0.064em;
    margin: 0.35em 0;
  }
  & figure {
    position: relative;
    width: 84%;
    transform: rotate(-4deg);
    padding: 0.55em;
    background: var(--sheet);
    box-shadow: 0 3px 9px #32230d38;
    margin: 2.7em 0 2.5em 1em;
  }
  & img {
    display: block;
    width: 100%;
    aspect-ratio: 1.95;
    object-fit: cover;
    filter: grayscale(1) sepia(0.42);
  }
  & figure span {
    position: absolute;
    bottom: -0.7em;
    right: -2em;
    transform: rotate(18deg);
    color: var(--stamp, var(--fs-accent));
    background: var(--desk);
    font-weight: bold;
    font-size: 0.82em;
    border: 4px double;
    border-radius: 50%;
    width: 7em;
    height: 7em;
    display: grid;
    place-content: center;
    text-align: center;
    line-height: 1.35;
  }
  & header p {
    line-height: 1.5;
    max-width: 34ch;
    color: var(--cg-muted, inherit);
  }
  & a {
    color: var(--stamp, var(--fs-accent));
    display: inline-block;
    margin-top: 1.4em;
    font-weight: bold;
    text-underline-offset: 0.3em;
  }
  & .fs-index {
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid;
    padding-bottom: 0.5em;
    margin-bottom: 2.8em;
  }
  & article {
    position: relative;
    background: var(--sheet);
    padding: 0 2em 1.2em;
    box-shadow:
      0 -1px 0 #573d1940,
      0 -5px 14px #573d191a;
    transition:
      transform 0.4s,
      box-shadow 0.4s;
  }
  & article[data-open='true'] {
    transform: translateX(-1.5em);
    box-shadow: 0 9px 18px #3b2a1230;
  }
  & article:last-child {
    padding-bottom: 0;
    box-shadow:
      0 4px 9px #573d1922,
      0 -1px 1px #573d1940;
  }
  & .fs-tab {
    position: absolute;
    left: calc(4% + 23% * var(--tab));
    top: -1.58em;
    font: bold clamp(13px, 1cqi, 19px)/1.65 var(--cg-font-body, 'Courier Prime', monospace);
    width: 20%;
    text-align: center;
    background: var(--sheet);
    border-radius: 0.55em 0.55em 0 0;
    box-shadow: 0 -1px 1px #573d1938;
  }
  & [data-open='true'] .fs-tab {
    color: var(--sheet);
    background: var(--stamp, var(--fs-accent));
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
    font: 450 clamp(24px, 2.3cqi, 44px)/1.1 var(--display);
    letter-spacing: -0.035em;
  }
  & .fs-mark {
    color: var(--stamp, var(--fs-accent));
  }
  & .fs-answer {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.42s ease;
  }
  & .fs-answer > div {
    overflow: hidden;
  }
  & [data-open='true'] .fs-answer {
    grid-template-rows: 1fr;
  }
  & .fs-answer p {
    line-height: 1.65;
    padding-bottom: 1.35em;
    background: repeating-linear-gradient(
      transparent 0 calc(1.65em - 1px),
      var(--cg-border, color-mix(in srgb, var(--ink) 18%, transparent)) 0 1.65em
    );
    background-clip: content-box;
  }
  @container (max-width:800px) {
    & .fs-desk {
      display: block;
      padding: 8cqi 6cqi;
    }
    & h2 {
      font-size: 13.4cqi;
      margin: 0.65em 0 0.35em;
    }
    & figure {
      width: 33%;
      float: right;
      margin: 0.3em 0.5em 1em 1.4em;
    }
    & figure span {
      font-size: 9px;
      right: -1em;
      bottom: -2em;
    }
    & img {
      aspect-ratio: 1;
    }
    & .fs-drawer {
      clear: both;
      margin-top: 3em;
    }
    & article {
      padding-inline: 1em;
    }
    & article[data-open='true'] {
      transform: translateX(-0.55em);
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