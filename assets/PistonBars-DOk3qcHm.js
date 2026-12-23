var e=`/* Piston Bars: CoderGallery Mechanical. A bar chart of pistons that rise in slots. */
.piston-bars {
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
  --m-wide: calc((100% - 100vw + 40px) * 999);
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
  & [data-head] .pi-total {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    margin-top: 10px;
  }
  & .pi-total [data-drum] {
    color: var(--m-fg);
    font-size: 44px;
    font-weight: 500;
  }
  & .pi-chart {
    position: relative;
    margin-top: 8px;
  }
  & .pi-goal {
    position: absolute;
    z-index: 1;
    right: 0;
    left: 0;
    margin-bottom: 30px;
    border-top: 2px dashed var(--m-fg);
    pointer-events: none;
  }
  & .pi-goal span {
    position: absolute;
    right: 0;
    bottom: 5px;
    padding: 1px 8px;
    border-radius: var(--m-r1);
    background: var(--m-fg);
    color: var(--m-bg);
    font: 600 13px/1.6 var(--m-mono);
  }
  & .pi-bars {
    display: grid;
    grid-template-columns: repeat(var(--pi-n), minmax(0, 1fr));
    gap: clamp(3px, 1cqi, 10px);
  }
  & label {
    display: block;
    min-width: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  & label input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;
  }
  & label:has(input:focus-visible) .pi-slot {
    outline: 3px solid var(--cg-focus, var(--m-fg));
    outline-offset: 3px;
  }
  & .pi-slot {
    display: flex;
    align-items: flex-end;
    height: var(--pi-h);
    overflow: hidden;
    border-radius: var(--m-r1);
    background: var(--m-well);
    box-shadow: inset 0 0 0 1px var(--m-line);
  }
  & .pi-piston {
    display: flex;
    flex-direction: column;
    gap: 3px;
    width: 100%;
    animation: pi-rise 0.6s var(--m-roll) calc(var(--pi-i) * 35ms) backwards;
  }
  & .pi-piston i {
    flex-basis: 0;
    min-height: 2px;
    border-radius: 4px;
    transition:
      background-color 0.16s,
      translate 0.2s var(--m-snap);
  }
  & i[data-part="1"] {
    background: var(--m-knob);
  }
  & i[data-part="0"] {
    background: color-mix(in oklab, var(--m-key), var(--m-fg) 62%);
  }
  &[data-theme="light"] i[data-part="1"] {
    background: #a9a9ae;
  }
  &[data-theme="light"] i[data-part="0"] {
    background: #707077;
  }
  & [data-picked] i[data-part="1"] {
    background: var(--m-accent) !important;
  }
  & [data-picked] i[data-part="0"] {
    background: var(--m-down) !important;
  }
  &[data-variant="blocks"] .pi-slot {
    -webkit-mask: repeating-linear-gradient(0deg, #000 0 9px, transparent 9px 12px);
    mask: repeating-linear-gradient(0deg, #000 0 9px, transparent 9px 12px);
  }
  &[data-variant="blocks"] :is(.pi-slot, .pi-piston i) {
    border-radius: 0;
  }
  &[data-variant="blocks"] .pi-piston {
    gap: 0;
  }
  & .pi-label {
    display: block;
    height: 30px;
    overflow: hidden;
    padding-top: 9px;
    color: var(--m-muted);
    font: 500 clamp(11px, 1.9cqi, 14px) / 1.4 var(--m-mono);
    text-align: center;
    white-space: nowrap;
  }
  & [data-picked] .pi-label {
    color: var(--m-fg);
    font-weight: 700;
  }
  & .pi-parts {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 28px;
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--m-line);
  }
  & .pi-parts li {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  & .pi-parts i {
    width: 14px;
    height: 14px;
    border-radius: 3px;
  }
  & .pi-parts i[data-part="1"] {
    background: var(--m-accent);
  }
  & .pi-parts i[data-part="0"] {
    background: var(--m-down);
  }
  & .pi-parts b {
    font: 600 16px var(--m-mono);
  }
  @media (hover: hover) {
    & label:not([data-picked]):hover .pi-piston i {
      translate: 0 -4px;
    }
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 480px) {
    & .pi-total [data-drum] {
      font-size: 34px;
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
@keyframes pi-rise {
  from {
    transform: translateY(100%);
  }
}
`;export{e as default};