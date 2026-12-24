var e=`/* Patch Bay: CoderGallery Mechanical. Tools plug into your product with cables you can pull out. */
.patch-bay {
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
  & [data-m~="lamp"] {
    flex: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--m-well);
    box-shadow: inset 0 0 0 1px var(--m-line);
    transition:
      background-color 0.15s,
      box-shadow 0.15s;
  }
  & [data-m~="lamp"][data-lit] {
    background: var(--m-accent);
    box-shadow: 0 0 0 3px color-mix(in oklab, var(--m-accent), transparent 72%);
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
    max-width: 860px;
  }
  & .pb-count {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--m-muted);
    font-size: 15px;
  }
  & .pb-count [data-drum] {
    color: var(--m-fg);
    font-size: 24px;
  }
  & .pb-bay {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(20px, 0.8fr) auto minmax(20px, 0.8fr) minmax(0, 1fr);
  }
  & .pb-side {
    display: grid;
    grid-auto-rows: 1fr;
  }
  & .pb-side li {
    display: grid;
    align-items: center;
    padding-block: 8px;
  }
  & .pb-tool {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 52px;
    padding: 8px 14px;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  /* Plugged in means pressed down and lit, but it keeps the key colour so the board stays calm. */
  & .pb-side .pb-tool[aria-pressed="true"] {
    border-color: var(--m-line);
    background: var(--m-key);
    color: var(--m-key-fg);
    box-shadow: 0 1px 0 var(--m-edge);
  }
  & .pb-side .pb-tool[aria-pressed="false"] {
    color: var(--m-muted);
  }
  & .pb-cables {
    width: calc(100% + 4px);
    height: 0;
    min-height: 100%;
    margin-left: -2px;
    overflow: visible;
  }
  & .pb-cables path {
    fill: none;
  }
  & .pb-cable {
    stroke: var(--m-edge);
    stroke-width: 9px;
  }
  & .pb-core {
    stroke: var(--m-knob);
    stroke-width: 5px;
  }
  &[data-theme="light"] .pb-core {
    stroke: #8b8b91;
  }
  & :is(.pb-cable, .pb-core) {
    stroke-dasharray: 100 101;
    stroke-dashoffset: -88;
    transition: stroke-dashoffset 0.42s var(--m-glide);
  }
  & [data-side="in"] :is(.pb-cable, .pb-core) {
    stroke-dashoffset: 88;
  }
  & [data-on] :is(.pb-cable, .pb-core) {
    stroke-dashoffset: 0;
  }
  & .pb-signal {
    stroke: var(--m-accent);
    stroke-width: 5px;
    stroke-dasharray: 16 200;
    stroke-dashoffset: 17;
    opacity: 0;
  }
  &[data-running] [data-on] .pb-signal {
    opacity: 1;
    animation: pb-run calc(2.4s * var(--pb-pace)) linear calc(var(--pb-i) * 0.37s) infinite backwards;
  }
  & .pb-hub {
    z-index: 1;
    align-self: center;
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 132px;
    border: 1px solid var(--m-line);
    border-radius: var(--m-r3);
    background: var(--m-key);
    color: var(--m-key-fg);
    box-shadow: 0 8px 0 var(--m-edge);
  }
  & .pb-hub b {
    max-width: 6em;
    min-width: min-content;
    font: 650 18px/1.15 var(--m-display);
    text-align: center;
  }
  & .pb-ports {
    display: grid;
    gap: 7px;
    margin-inline: -7px;
  }
  & .pb-ports i {
    width: 14px;
    height: 12px;
    border: 1px solid var(--m-line);
    border-radius: 3px;
    background: var(--m-well);
    transition: background-color 0.15s 0.2s;
  }
  & .pb-ports i[data-on] {
    background: var(--m-accent);
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 560px) {
    & .pb-bay {
      grid-template-columns: minmax(0, 1fr) minmax(18px, 34px) auto minmax(18px, 34px) minmax(0, 1fr);
    }
    & .pb-tool {
      flex-direction: column;
      gap: 6px;
      padding: 8px 2px;
      font-size: 14px;
      line-height: 1.25;
    }
    & .pb-hub {
      gap: 2px;
    }
    & .pb-hub b {
      max-width: 3.4em;
      font-size: 15px;
    }
    /* A long name runs up the unit, so the cables keep their room. */
    & .pb-hub[data-long] b {
      max-width: none;
      padding-block: 14px;
      writing-mode: vertical-rl;
      rotate: 180deg;
      white-space: nowrap;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & .pb-signal {
      opacity: 0 !important;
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
@keyframes pb-run {
  55%,
  to {
    stroke-dashoffset: -101;
  }
}

/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
`;export{e as default};