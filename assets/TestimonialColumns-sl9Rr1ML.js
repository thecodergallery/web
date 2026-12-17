var e=`@import url('https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500&family=Space+Grotesk:wght@400;500;700&display=swap');
.testimonial-columns {
  --base: var(--cg-bg, #211a17);
  --ink: var(--cg-fg, #f2e3bf);
  --face: var(--cg-font-display, var(--cg-font-body, 'Bodoni Moda', serif));
  --sea: var(--cg-muted, #89c7bc);
  container-type: inline-size;
  color: var(--ink);
  background: var(--base);
  font-family: var(--cg-font-body, 'Space Grotesk', sans-serif);
  &[data-theme='light'] {
    --base: var(--cg-bg, #f2e3bf);
    --ink: var(--cg-fg, #211a17);
    --sea: var(--cg-muted, #255851);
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
    font: 500 10cqi/1.12 var(--face);
    letter-spacing: -0.065em;
  }
  & header div {
    font-size: clamp(14px, 1.25cqi, 22px);
  }
  & strong {
    color: var(--sea);
  }
  & svg {
    width: 11cqi;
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
    background: #181210;
    color: #fff2d5;
  }
  & img {
    display: block;
    width: 100%;
    object-fit: cover;
    filter: grayscale(1) sepia(0.22);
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
    background: linear-gradient(transparent 12%, #130e0b22 31%, #130e0baa 55%, #130e0bfc);
  }
  & .tc-lead div {
    padding: 3cqi;
  }
  & .tc-lead blockquote {
    font: 500 3.22cqi/1.1 var(--face);
    letter-spacing: -0.045em;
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
    color: #eac28e;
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
    border-block: 1px solid;
    color: inherit;
    font: 500 14px var(--cg-font-body, 'Space Grotesk', sans-serif);
    font-variant-numeric: tabular-nums;
  }
  & button:focus-visible {
    outline: 3px solid var(--tc-accent);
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
    border-bottom: 1px solid var(--cg-border, #90837570);
  }
  & .tc-roll img {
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
      width: 20cqi;
    }
    & h2 {
      font-size: 16cqi;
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
      font-size: clamp(29px, 6cqi, 44px);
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