var e=`/* Quiz Deck: CoderGallery Mechanical. Answer keys, a lamp per question and a rolling score. */
.quiz-deck {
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
    max-width: 680px;
  }
  & [data-head] {
    margin-bottom: 14px;
  }
  & .qd-clock {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--m-muted);
  }
  & .qd-clock [data-drum] {
    color: var(--m-fg);
    font-size: 24px;
  }
  & .qd-lamps {
    display: flex;
    gap: 6px;
  }
  & .qd-lamps li {
    position: relative;
    display: grid;
    place-items: center;
    flex: 1;
    height: 18px;
    border-radius: 4px;
    background: var(--m-well);
    box-shadow: inset 0 0 0 1px var(--m-line);
    color: var(--m-fg);
    font: 700 13px/1 var(--m-mono);
  }
  & .qd-lamps [data-state="now"] {
    box-shadow: inset 0 0 0 2px var(--m-fg);
  }
  & .qd-lamps [data-state="in"] {
    background: var(--m-knob);
  }
  & .qd-lamps [data-state="right"] {
    background: var(--m-accent);
    color: var(--m-on);
  }
  & .qd-lamps [data-state="right"]::after {
    content: "+";
  }
  & .qd-lamps [data-state="wrong"]::after {
    content: "-";
  }
  & h3 {
    margin: 26px 0 0;
    font: 600 clamp(20px, 4cqi, 26px) / 1.25 var(--m-display);
    letter-spacing: -0.02em;
    outline: none;
    text-wrap: balance;
  }
  & h3 small {
    display: block;
    margin-bottom: 6px;
    color: var(--m-muted);
    font: 400 15px/1.4 var(--m-body);
    letter-spacing: 0;
  }
  & .qd-options {
    display: grid;
    gap: 13px;
    margin-top: 20px;
  }
  & .qd-options label {
    display: flex;
    align-items: center;
    gap: 14px;
    min-height: 56px;
    padding: 9px 16px 9px 10px;
    font-weight: 550;
    cursor: pointer;
    overflow-wrap: anywhere;
    -webkit-tap-highlight-color: transparent;
  }
  & .qd-options input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;
  }
  & .qd-letter {
    flex: none;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    border-radius: var(--m-r1);
    background: var(--m-well);
    color: var(--m-fg);
    font: 600 15px var(--m-mono);
  }
  & .qd-options small {
    margin-left: auto;
    font-size: 14px;
    text-align: right;
  }
  & label[data-mark] {
    cursor: default;
  }
  & label[data-mark="right"] {
    border-color: var(--m-accent) !important;
    background: var(--m-accent) !important;
    color: var(--m-on) !important;
  }
  & label:is([data-mark="wrong"], [data-mark="off"]) {
    border-color: var(--m-line) !important;
    background: var(--m-key) !important;
    color: var(--m-key-fg) !important;
    box-shadow: 0 1px 0 var(--m-edge) !important;
    translate: 0 3px;
  }
  & label[data-mark="wrong"] {
    border-style: dashed;
    border-color: var(--m-fg) !important;
  }
  & label[data-mark="off"] {
    color: var(--m-muted) !important;
  }
  & .qd-foot {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    margin-top: 24px;
  }
  & .qd-foot > div {
    flex: 1;
  }
  & .qd-foot button {
    flex: none;
    min-width: 108px;
  }
  & .qd-why {
    padding: 12px 14px;
    font-size: 15px;
    transform-origin: top;
    animation: qd-open 0.34s var(--m-snap);
  }
  & .qd-percent {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: clamp(56px, 14cqi, 88px);
    font-weight: 500;
  }
  & .qd-score > p {
    margin-top: 14px;
  }
  & .qd-review {
    display: grid;
    gap: 14px;
    margin: 22px 0 26px;
    padding-top: 20px;
    border-top: 1px solid var(--m-line);
  }
  & .qd-review li {
    display: grid;
    gap: 2px;
    padding-left: 16px;
    border-left: 4px solid var(--m-line);
  }
  & .qd-review [data-state="right"] {
    border-color: var(--m-accent);
  }
  & .qd-review span {
    color: var(--m-muted);
    font-size: 15px;
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 480px) {
    & .qd-foot {
      flex-direction: column;
      align-items: stretch;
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
@keyframes qd-open {
  from {
    transform: perspective(700px) rotateX(-80deg);
  }
}
`;export{e as default};