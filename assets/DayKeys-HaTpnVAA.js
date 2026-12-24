var e=`/* Day Keys: CoderGallery Mechanical. A calendar heatmap where busy days are taller keys. */
.day-keys {
  /* Mechanical tokens: the same block opens every Mechanical component (docs/DESIGN_SYSTEM.md). */
  --m-accent: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-bg: var(--cg-bg, #0b0b0c);
  --m-fg: var(--cg-fg, #f4f4f5);
  --m-muted: var(--cg-muted, #a3a3ab);
  --m-line: var(--cg-border, #2f2f35);
  --m-key: var(--cg-card, #232328);
  --m-key-fg: var(--cg-card-fg, var(--m-fg));
  --m-edge: color-mix(in oklab, var(--m-key), #000 72%);
  --m-well: color-mix(in oklab, var(--m-bg), #000 45%);
  --m-knob: color-mix(in oklab, var(--m-key), var(--m-fg) 38%);
  --m-down: color-mix(in oklab, var(--m-accent), #000 48%);
  --m-r1: 6px;
  --m-r2: 10px;
  --m-r3: 16px;
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
  --m-roll: cubic-bezier(0.2, 1.12, 0.3, 1);
  --m-glide: cubic-bezier(0.2, 0.8, 0.2, 1);
  --m-body: var(--cg-font-body, "Geist Variable", Geist, ui-sans-serif, system-ui, sans-serif);
  --m-display: var(--cg-font-display, var(--m-body));
  --m-mono: var(--cg-font-mono, "Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace);
  container-type: inline-size;
  width: 100%;
  box-sizing: border-box;
  /* Section spacing only when it spans the page. In a column or grid the parent sets the gaps, so this is 0. */
  --m-wide: calc((100% - 100vw + 20px) * 999);
  padding: var(--cg-section-y, clamp(0px, var(--m-wide), clamp(64px, 9cqi, 120px)))
    var(--cg-section-x, clamp(0px, var(--m-wide), clamp(20px, 5cqi, 56px)));
  color: var(--m-fg);
  font: 400 16px/1.5 var(--m-body);
  text-align: left;
  &[data-theme="light"] {
    --m-bg: var(--cg-bg, #f0f0ef);
    --m-fg: var(--cg-fg, #101011);
    --m-muted: var(--cg-muted, #57575c);
    --m-line: var(--cg-border, #d2d2d1);
    --m-key: var(--cg-card, #ffffff);
    --m-edge: color-mix(in oklab, var(--m-key), #000 30%);
    --m-well: color-mix(in oklab, var(--m-bg), #000 9%);
    --m-knob: var(--m-key);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, h4, p, ul, ol, dl, dd, fieldset, legend) {
    margin: 0;
    padding: 0;
    border: 0;
    list-style: none;
  }
  & :is(button, input, textarea) {
    font: inherit;
    color: inherit;
  }
  & button {
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  & :is(a, button, input, textarea, [tabindex="0"]):focus-visible,
  & [data-m~="key"]:has(> input:focus-visible) {
    outline: 3px solid var(--cg-focus, var(--m-fg));
    outline-offset: 3px;
  }
  & [data-sr] {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  & [data-panel] {
    position: relative;
    margin-inline: auto;
    padding: clamp(18px, 4cqi, 32px);
    border: 1px solid var(--m-line);
    border-radius: var(--m-r3);
    background: color-mix(in oklab, var(--m-bg), var(--m-key) 45%);
    box-shadow: 0 8px 0 var(--m-edge);
  }
  & [data-head] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    margin-bottom: clamp(18px, 3.4cqi, 28px);
  }
  & [data-head] h2 {
    font: 600 clamp(20px, 3.4cqi, 26px) / 1.15 var(--m-display);
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  & [data-head] p {
    margin-top: 4px;
    color: var(--m-muted);
    font-size: 15px;
  }
  & [data-m~="key"] {
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-key);
    color: var(--m-key-fg);
    box-shadow: 0 4px 0 var(--m-edge);
    transition:
      translate 0.18s var(--m-snap),
      box-shadow 0.18s var(--m-snap),
      background-color 0.18s,
      color 0.18s;
  }
  & [data-m~="key"]:active {
    box-shadow: 0 1px 0 var(--m-edge);
    translate: 0 3px;
  }
  & [data-m~="key"]:is([data-on], [aria-pressed="true"], :has(> input:checked)) {
    border-color: var(--m-accent);
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 1px 0 var(--m-down);
    translate: 0 3px;
  }
  & [data-m~="key"]:is(:disabled, [aria-disabled="true"]) {
    color: var(--m-muted);
    box-shadow: 0 1px 0 var(--m-edge);
    translate: 0 3px;
    cursor: default;
  }
  & [data-m~="action"] {
    min-height: 44px;
    padding: 8px 18px;
    font-weight: 600;
  }
  & [data-m~="main"]:not(:disabled) {
    border-color: var(--m-accent);
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 4px 0 var(--m-down);
  }
  & [data-m~="main"]:not(:disabled):active,
  & [data-m~="main"][data-down] {
    box-shadow: 0 1px 0 var(--m-down);
    translate: 0 3px;
  }
  & [data-m~="well"] {
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-well);
    box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.22);
  }
  & [data-drum] {
    display: inline-flex;
    align-items: center;
    gap: 0.05em;
    font-family: var(--m-mono);
    line-height: 1.25;
    letter-spacing: 0;
    white-space: pre;
  }
  & [data-drum-col] {
    display: inline-block;
    width: 0.78em;
    height: 1.25em;
    overflow: hidden;
    border-radius: min(var(--m-r1), 0.14em);
    background: #0c0c0e;
    color: #fff;
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.09);
  }
  & [data-drum-wheel] {
    display: block;
    transform: translateY(calc(-1.25em * (var(--d) + 1)));
    transition: transform 0.7s var(--m-roll) calc(var(--i) * 45ms);
  }
  & [data-drum-wheel] > span {
    display: block;
    height: 1.25em;
    text-align: center;
  }
  & [data-panel] {
    max-width: 1020px;
  }
  & .dk-now {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 270px;
    padding: 10px 16px 10px 12px;
  }
  & .dk-now [data-drum] {
    font-size: 32px;
    font-weight: 500;
  }
  & .dk-now > span:last-child {
    color: var(--m-muted);
    font-size: 15px;
    line-height: 1.35;
  }
  & .dk-now b {
    display: block;
    color: var(--m-fg);
    font-weight: 600;
  }
  & .dk-frame {
    display: flex;
    gap: 8px;
  }
  & :is(.dk-rows, .dk-year) {
    display: grid;
    grid-template-rows: 22px repeat(7, auto);
    gap: 5px 3px;
  }
  & .dk-rows {
    grid-template-rows: 22px repeat(7, 1fr);
    padding-block: 4px 8px;
    color: var(--m-muted);
    font: 500 13px/1 var(--m-mono);
  }
  & .dk-rows span {
    align-self: center;
  }
  & .dk-scroll {
    flex: 1;
    min-width: 0;
    overflow-x: auto;
    scrollbar-width: thin;
  }
  & .dk-year {
    position: relative;
    grid-template-columns: repeat(var(--dk-weeks), minmax(10px, 1fr));
    min-width: 700px;
    padding: 4px 4px 8px;
    border-radius: var(--m-r1);
    outline-offset: -3px !important;
  }
  & .dk-month {
    grid-row: 1;
    color: var(--m-muted);
    font: 500 13px/1.2 var(--m-mono);
  }
  /* Level sets both the colour and the height of the key, so it does not rest on colour alone. */
  & i {
    --dk-lift: 0px;
    --dk-face: var(--m-well);
    aspect-ratio: 1;
    border-radius: 3px;
    background: var(--dk-face);
    box-shadow:
      0 var(--dk-lift) 0 color-mix(in oklab, var(--dk-face), #000 48%),
      inset 0 0 0 1px var(--dk-line, transparent);
    translate: 0 calc(var(--dk-lift) * -1);
    transition:
      translate 0.18s var(--m-snap),
      box-shadow 0.18s var(--m-snap);
  }
  & i[data-level="0"] {
    --dk-line: var(--m-line);
  }
  & i[data-level="1"] {
    --dk-lift: 1px;
    --dk-face: color-mix(in oklab, var(--m-accent) 32%, var(--m-key));
  }
  & i[data-level="2"] {
    --dk-lift: 2px;
    --dk-face: color-mix(in oklab, var(--m-accent) 56%, var(--m-key));
  }
  & i[data-level="3"] {
    --dk-lift: 3px;
    --dk-face: color-mix(in oklab, var(--m-accent) 80%, var(--m-key));
  }
  & i[data-level="4"] {
    --dk-lift: 4px;
    --dk-face: var(--m-accent);
  }
  & .dk-year i {
    cursor: pointer;
  }
  & .dk-year i[data-picked] {
    translate: 0 0;
    box-shadow:
      0 0 0 2px color-mix(in oklab, var(--m-bg), var(--m-key) 45%),
      0 0 0 4px var(--m-fg);
    z-index: 1;
  }
  & .dk-foot {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 16px 28px;
    margin-top: 18px;
  }
  & dl,
  & dl > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 28px;
  }
  & dl > div {
    gap: 10px;
  }
  & dt {
    color: var(--m-muted);
  }
  & dd {
    font: 600 15px var(--m-mono);
  }
  & dd button {
    min-height: 40px;
    padding: 6px 14px;
  }
  & .dk-legend {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-left: auto;
    color: var(--m-muted);
    font-size: 15px;
  }
  & .dk-legend i {
    width: 15px;
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 560px) {
    & .dk-now {
      width: 100%;
      min-width: 0;
    }
    & .dk-legend {
      margin-left: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & *,
    & *::before,
    & *::after {
      animation: none !important;
      transition: none !important;
    }
  }
  @media (forced-colors: active) {
    & [data-m~="key"]:is([data-on], [aria-pressed="true"], :has(> input:checked)) {
      outline: 3px solid Highlight;
    }
    & :is([data-m~="lamp"][data-lit], [data-m~="knob"]) {
      forced-color-adjust: none;
      background: Highlight;
    }
  }
}
`;export{e as default};