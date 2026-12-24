var e=`/* Crew Dispatch: CoderGallery Mechanical. Send a request and job tickets print from the slot. */
.crew-dispatch {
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
  & [data-panel] {
    max-width: 860px;
  }
  & .cd-form {
    display: flex;
    gap: 12px;
  }
  & .cd-form input {
    flex: 1;
    min-width: 0;
    min-height: 52px;
    padding: 8px 16px;
    color: var(--m-fg);
  }
  & .cd-form input::placeholder {
    color: var(--m-muted);
    opacity: 1;
  }
  & .cd-form button {
    min-width: 92px;
    min-height: 48px;
  }
  @container (max-width: 480px) {
    & .cd-form {
      flex-direction: column;
    }
    & .cd-form input {
      flex: none;
    }
  }
  & .cd-slot {
    position: relative;
    z-index: 1;
    height: 16px;
    margin-top: 26px;
    border: 1px solid var(--m-line);
    border-radius: 8px;
    background: var(--m-knob);
    box-shadow: 0 4px 0 var(--m-edge);
  }
  & .cd-slot::after {
    content: "";
    position: absolute;
    inset: 5px 12px 4px;
    border-radius: 3px;
    background: #000;
  }
  & .cd-crew {
    display: grid;
    grid-template-columns: repeat(var(--cd-n), minmax(0, 1fr));
    gap: 16px;
    margin-top: -8px;
    padding: 0 22px 6px;
  }
  &[data-theme="light"] {
    --cd-paper: #dddcd3;
  }
  & .cd-crew > li {
    overflow: hidden;
    min-width: 0;
  }
  & article {
    position: relative;
    height: 100%;
    min-height: 176px;
    padding: 26px 16px 22px;
    background: var(--cd-paper, #f4f4f0);
    color: #101011;
    overflow-wrap: anywhere;
    transform: translateY(-101%);
    visibility: hidden;
    transition:
      transform 0.2s ease-in,
      visibility 0s 0.2s;
    -webkit-mask:
      linear-gradient(#000 0 0) top / 100% calc(100% - 6px) no-repeat,
      repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 12px) bottom / 100% 6px no-repeat;
    mask:
      linear-gradient(#000 0 0) top / 100% calc(100% - 6px) no-repeat,
      repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 12px) bottom / 100% 6px no-repeat;
  }
  /* A printer feeds paper in steps, so the ticket does too. */
  & article[data-out] {
    transform: none;
    visibility: visible;
    transition:
      transform 0.6s steps(9, end),
      visibility 0s;
  }
  & .cd-no {
    position: absolute;
    top: 24px;
    right: 14px;
    color: #57575c;
    font: 500 14px var(--m-mono);
  }
  & h3 {
    margin: 0;
    padding-right: 26px;
    font: 650 18px/1.2 var(--m-display);
    letter-spacing: -0.015em;
  }
  & article p {
    margin-top: 6px;
    color: #45454a;
    font-size: 15px;
    line-height: 1.4;
  }
  & article ul {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 16px;
  }
  & article ul li {
    padding: 2px 8px;
    border: 1px solid #101011;
    border-radius: var(--m-r1);
    font: 500 13px/1.5 var(--m-mono);
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 640px) {
    & .cd-crew {
      grid-template-columns: minmax(0, 1fr);
      gap: 10px;
      padding-inline: 14px;
    }
    & article {
      min-height: 0;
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