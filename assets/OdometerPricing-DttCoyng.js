var e=`/* Odometer Pricing: CoderGallery Mechanical. Plans are keys, prices sit on number drums, a lever sets the period. */
.odometer-pricing {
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
  --m-r1: 6px;
  --m-r2: 10px;
  --m-r3: 16px;
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
  --m-roll: cubic-bezier(0.2, 1.12, 0.3, 1);
  --m-body: var(--cg-font-body, 'Geist Variable', Geist, ui-sans-serif, system-ui, sans-serif);
  --m-display: var(--cg-font-display, var(--m-body));
  --m-mono: var(--cg-font-mono, 'Geist Mono Variable', 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace);
  container-type: inline-size;
  background: var(--m-bg);
  color: var(--m-fg);
  font: 400 16px/1.5 var(--m-body);
  text-align: left;
  &[data-theme='light'] {
    --m-bg: var(--cg-bg, #f0f0ef);
    --m-fg: var(--cg-fg, #101011);
    --m-muted: var(--cg-muted, #57575c);
    --m-line: var(--cg-border, #d2d2d1);
    --m-key: var(--cg-card, #ffffff);
    --m-edge: color-mix(in oklab, var(--m-key), #000 30%);
    --m-well: color-mix(in oklab, var(--m-bg), #000 12%);
    --m-knob: var(--m-key);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, p, ul) {
    margin: 0;
    padding: 0;
  }
  & :is(a, button):focus-visible,
  & article:has(input:focus-visible) {
    outline: 3px solid var(--cg-focus, var(--m-fg));
    outline-offset: 3px;
  }
  & .op-board {
    max-width: var(--cg-section-max, 1240px);
    margin-inline: auto;
    padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
  }
  & .op-lamp {
    flex: none;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--m-well);
    box-shadow: inset 0 0 0 1px var(--m-line);
    transition: background-color 0.15s, box-shadow 0.15s;
  }
  & :is(.op-eyebrow, [data-on]) .op-lamp {
    background: var(--m-accent);
    box-shadow: 0 0 0 3px color-mix(in oklab, var(--m-accent), transparent 72%);
  }
  & .op-mast {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 28px 48px;
  }
  & .op-eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 0 16px 3px;
    color: var(--m-muted);
    font-weight: 500;
  }
  & h2 {
    max-width: 16ch;
    font: 600 var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem)) / 1.04 var(--m-display);
    letter-spacing: -0.035em;
    text-wrap: balance;
    overflow-wrap: anywhere;
  }
  & .op-text {
    max-width: 52ch;
    margin-top: 16px;
    color: var(--m-muted);
  }
  & .op-lever {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    min-height: 48px;
    padding: 0;
    border: 0;
    border-radius: var(--m-r2);
    background: none;
    color: var(--m-muted);
    font: inherit;
    font-weight: 550;
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  & .op-lever > span {
    transition: color 0.2s;
  }
  & .op-lever[aria-checked='false'] > :first-child,
  & .op-lever[aria-checked='true'] > .op-year {
    color: var(--m-fg);
  }
  & .op-slot {
    position: relative;
    flex: none;
    width: 78px;
    height: 46px;
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-well);
    box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.2);
  }
  & .op-knob {
    position: absolute;
    top: 5px;
    left: 5px;
    width: 32px;
    height: 29px;
    border-radius: var(--m-r1);
    background: var(--m-knob);
    box-shadow: 0 4px 0 var(--m-edge);
    transition: transform 0.3s var(--m-snap), background-color 0.2s, box-shadow 0.2s;
  }
  & .op-lever:active .op-knob {
    box-shadow: 0 1px 0 var(--m-edge);
  }
  & [aria-checked='true'] .op-knob {
    transform: translateX(34px);
    background: var(--m-accent);
    box-shadow: 0 4px 0 color-mix(in oklab, var(--m-accent), #000 48%);
  }
  & .op-year small {
    margin-left: 8px;
    padding: 3px 8px;
    border-radius: var(--m-r1);
    background: var(--m-accent);
    color: var(--m-on);
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
  }
  & .op-plans {
    display: grid;
    grid-template-columns: repeat(var(--op-count, 3), minmax(0, 1fr));
    gap: clamp(14px, 1.8cqi, 24px);
    min-width: 0;
    margin: clamp(32px, 4cqi, 56px) 0 0;
    padding: 0 0 10px;
    border: 0;
  }
  & article {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: clamp(20px, 2.2cqi, 30px);
    border: 1px solid var(--m-line);
    border-radius: var(--m-r3);
    background: var(--m-key);
    color: var(--m-key-fg);
    box-shadow: 0 10px 0 var(--m-edge);
    transition: transform 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap), border-color 0.2s;
    overflow-wrap: anywhere;
    -webkit-tap-highlight-color: transparent;
  }
  & article[data-on] {
    border-color: var(--m-accent);
    box-shadow: 0 2px 0 var(--m-edge);
    transform: translateY(8px);
  }
  & h3 {
    font: 600 20px/1.2 var(--m-display);
    letter-spacing: -0.015em;
  }
  & label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    cursor: pointer;
  }
  /* The whole key is the label, so a click anywhere on it picks the plan. */
  & label::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }
  & input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;
  }
  /* The drums paint above the label, so let clicks fall through to it. */
  & .op-price {
    pointer-events: none;
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 22px 0 18px;
    font: 500 clamp(40px, 5cqi, 60px) / 1.3 var(--m-mono);
    letter-spacing: -0.03em;
  }
  & .op-price b {
    font-weight: 500;
  }
  & .op-price small {
    align-self: flex-end;
    padding-bottom: 6px;
    color: var(--m-muted);
    font: 400 15px/1.3 var(--m-body);
    letter-spacing: 0;
  }
  & .odometer-pricing__number {
    display: flex;
    gap: 4px;
  }
  & .odometer-pricing__col {
    width: 0.88em;
    height: 1.3em;
    overflow: hidden;
    border-radius: var(--m-r1);
    background: #0c0c0e;
    color: #fff;
  }
  & .odometer-pricing__col::after {
    content: '';
    display: block;
    position: relative;
    height: 1.3em;
    margin-top: -15.6em;
    border-radius: inherit;
    box-shadow: inset 0 0.16em 0.18em #000, inset 0 -0.16em 0.18em #000;
  }
  & [data-blank] {
    display: none;
  }
  & .odometer-pricing__wheel {
    display: block;
    height: 15.6em;
    transform: translateY(calc(-1.3em * (var(--op-d) + 1)));
    transition: transform 0.9s var(--m-roll) calc(var(--op-i) * 70ms);
  }
  & .odometer-pricing__wheel span {
    display: block;
    height: 1.3em;
    text-align: center;
  }
  & .op-desc {
    color: var(--m-muted);
  }
  & ul {
    margin: 18px 0 26px;
    padding-top: 18px;
    border-top: 1px solid var(--m-line);
    list-style: none;
    font-size: 15px;
  }
  & li {
    display: flex;
    gap: 12px;
    padding-block: 4px;
  }
  & li::before {
    content: '';
    flex: none;
    width: 8px;
    height: 8px;
    margin-top: 7px;
    border-radius: 2px;
    background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 45%);
  }
  & a {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    margin: auto 0 5px;
    padding: 8px 18px;
    border-radius: var(--m-r2);
    background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 12%);
    color: var(--m-key-fg);
    box-shadow: 0 5px 0 var(--m-edge);
    font-weight: 600;
    text-align: center;
    text-decoration: none;
    transition: transform 0.16s var(--m-snap), box-shadow 0.16s var(--m-snap), background-color 0.2s;
  }
  & a:active {
    box-shadow: 0 1px 0 var(--m-edge);
    transform: translateY(4px);
  }
  & [data-on] a {
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 5px 0 color-mix(in oklab, var(--m-accent), #000 48%);
  }
  & [data-on] a:active {
    box-shadow: 0 1px 0 color-mix(in oklab, var(--m-accent), #000 48%);
  }
  & .op-sr {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  @media (hover: hover) {
    & article:not([data-on]):hover {
      box-shadow: 0 7px 0 var(--m-edge);
      transform: translateY(3px);
    }
  }
  @container (max-width: 820px) {
    & .op-plans {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
    & .op-price {
      font-size: 48px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & *,
    & *::before,
    & *::after {
      transition: none !important;
    }
  }
  @media (forced-colors: active) {
    & article[data-on] {
      outline: 3px solid Highlight;
    }
    & .op-knob,
    & :is(.op-eyebrow, [data-on]) .op-lamp {
      forced-color-adjust: none;
      background: Highlight;
    }
    & a {
      border: 1px solid LinkText;
    }
  }
}
`;export{e as default};