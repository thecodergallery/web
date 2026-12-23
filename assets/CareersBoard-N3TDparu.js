var e=`/* Careers Board: flat black and white, one accent used sparingly (about a tenth of the ink). */
.cg-crb {
  --crb-accent: var(--cg-accent, var(--crb-accent-prop, #ff5a1f));
  --crb-strong: var(--cg-accent-text, color-mix(in oklab, var(--crb-accent) 78%, var(--crb-fg)));
  --crb-focus: var(--cg-focus, var(--crb-fg));
  --crb-display: var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif));
    position: relative;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container-type: inline-size;
  isolation: isolate;
  interpolate-size: allow-keywords;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  background: var(--crb-bg);
  color: var(--crb-fg);
  font-family: var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  text-align: left;
}
.cg-crb[data-theme='dark'] {
  --crb-bg: var(--cg-bg, #0b0b0c);
  --crb-fg: var(--cg-fg, #f4f4f5);
  --crb-muted: var(--cg-muted, #a3a3ab);
  --crb-border: var(--cg-border, #2f2f35);
  --crb-control: #5e5e5e;
  --crb-hover: rgb(255 255 255 / 0.03);
  --crb-mark: color-mix(in oklab, var(--crb-accent) 34%, transparent);
}
.cg-crb[data-theme='light'] {
  --crb-bg: var(--cg-bg, #f0f0ef);
  --crb-fg: var(--cg-fg, #101011);
  --crb-muted: var(--cg-muted, #57575c);
  --crb-border: var(--cg-border, #d2d2d1);
  --crb-control: #8f8f8f;
  --crb-hover: rgb(0 0 0 / 0.025);
  --crb-mark: color-mix(in oklab, var(--crb-accent) 22%, transparent);
}
.cg-crb button,
.cg-crb input {
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.cg-crb button:focus-visible,
.cg-crb a:focus-visible,
.cg-crb__input:focus-visible,
.cg-crb__sum:focus-visible {
  outline: 2px solid var(--crb-focus);
  outline-offset: 2px;
}

/* Heading */
.cg-crb__head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 20px 48px;
  margin-bottom: 40px;
}
.cg-crb__intro {
  display: grid;
  gap: 14px;
  min-width: 0;
  max-width: 720px;
}
.cg-crb__kicker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
}
.cg-crb__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--crb-muted);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-crb__eyebrow::before {
  content: '';
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--crb-accent);
}
.cg-crb__note {
  padding: 2px 8px;
  border: 1px solid var(--crb-border);
  border-radius: 6px;
  color: var(--crb-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}
.cg-crb__title {
  margin: 0;
  font-family: var(--crb-display);
  font-size: var(--cg-title-size, clamp(2.2rem, 5.4cqi, 3.75rem));
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.cg-crb__text {
  margin: 0;
  max-width: 58ch;
  color: var(--crb-muted);
  font-size: 16px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.cg-crb__total {
  display: grid;
  justify-items: end;
  gap: 4px;
  margin: 0;
  text-align: right;
}
.cg-crb__total strong {
  color: var(--crb-fg);
  font-family: var(--crb-display);
  font-size: clamp(40px, 6cqi, 60px);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}
.cg-crb__total span {
  color: var(--crb-muted);
  font-size: 13px;
  line-height: 1.4;
}

/* Search and filters: a flat band between two rules, no card */
.cg-crb__panel {
  display: grid;
  gap: 18px;
  padding: 24px 0 8px;
  border-top: 1px solid var(--crb-border);
}
.cg-crb__search {
  display: grid;
  gap: 8px;
}
.cg-crb__label {
  color: var(--crb-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
}
.cg-crb__field {
  position: relative;
  display: flex;
  align-items: center;
}
.cg-crb__field svg {
  position: absolute;
  left: 13px;
  color: var(--crb-muted);
  pointer-events: none;
}
.cg-crb__input {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 0 14px 0 40px;
  border: 1px solid var(--crb-control);
  border-radius: 10px;
  background: transparent;
  color: var(--crb-fg);
  font-size: 16px;
  transition: border-color 0.15s;
}
.cg-crb__input:hover {
  border-color: var(--crb-muted);
}
.cg-crb__input:focus-visible {
  border-color: var(--crb-fg);
}
.cg-crb__input::placeholder {
  color: var(--crb-muted);
  opacity: 1;
}
.cg-crb__group {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  align-items: center;
  gap: 8px 16px;
}
.cg-crb__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-width: 0;
}
.cg-crb__chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  min-height: 44px;
  max-width: 100%;
  padding: 0 14px;
  border: 1px solid var(--crb-control);
  border-radius: 10px;
  background: transparent;
  color: var(--crb-fg);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.2;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s, border-color 0.15s;
}
.cg-crb__chip svg {
  flex: none;
  color: var(--crb-muted);
}
.cg-crb__chip:hover {
  border-color: var(--crb-fg);
}
.cg-crb__chip[aria-pressed='true'] {
  border-color: var(--crb-fg);
  background: var(--crb-fg);
  color: var(--crb-bg);
}
.cg-crb__chip[aria-pressed='true']::before {
  content: '✓';
  font-weight: 700;
}
.cg-crb__chip[aria-pressed='true'] svg {
  color: inherit;
}
.cg-crb__chip-n {
  color: var(--crb-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.cg-crb__chip[aria-pressed='true'] .cg-crb__chip-n {
  color: inherit;
  opacity: 0.7;
}
.cg-crb__switch {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  justify-self: start;
  min-height: 44px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}
.cg-crb__check {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.cg-crb__track {
  position: relative;
  flex: none;
  box-sizing: border-box;
  width: 40px;
  height: 24px;
  border: 1px solid var(--crb-control);
  border-radius: 10px;
  background: transparent;
  transition: background-color 0.2s, border-color 0.2s;
}
.cg-crb__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--crb-muted);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.2s;
}
.cg-crb__check:checked + .cg-crb__track {
  border-color: var(--crb-accent);
  background: var(--crb-accent);
}
.cg-crb__check:checked + .cg-crb__track .cg-crb__thumb {
  background: #ffffff;
  transform: translateX(16px);
}
.cg-crb__check:focus-visible + .cg-crb__track {
  outline: 2px solid var(--crb-focus);
  outline-offset: 2px;
}

/* Count line */
.cg-crb__status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 4px 16px;
  margin: 16px 0 8px;
}
.cg-crb__count {
  margin: 0;
  color: var(--crb-muted);
  font-size: 13px;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.cg-crb__clear {
  min-height: 44px;
  padding: 0 4px;
  border: 0;
  background: transparent;
  color: var(--crb-fg);
  font-size: 14px;
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--crb-control);
  text-underline-offset: 4px;
  cursor: pointer;
}
.cg-crb__clear:hover {
  text-decoration-color: var(--crb-fg);
}

/* Teams and roles: a ruled index, no cards */
.cg-crb__team {
  display: grid;
  grid-template-columns: minmax(170px, 250px) minmax(0, 1fr);
  gap: 14px 48px;
  padding: 32px 0;
  border-top: 1px solid var(--crb-border);
}
.cg-crb__spine {
  position: sticky;
  top: 16px;
  display: grid;
  align-self: start;
  gap: 6px;
  min-width: 0;
}
.cg-crb__team-name {
  margin: 0;
  font-family: var(--crb-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;
}
.cg-crb__team-n {
  margin: 0;
  color: var(--crb-muted);
  font-size: 13px;
  line-height: 1.4;
}
.cg-crb__team-blurb {
  margin: 0;
  color: var(--crb-muted);
  font-size: 14px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.cg-crb__roles {
  display: grid;
  gap: 0;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cg-crb__item {
  min-width: 0;
  border-bottom: 1px solid var(--crb-border);
}
.cg-crb__role {
  position: relative;
  color: var(--crb-fg);
  transition: background-color 0.15s;
}
.cg-crb__role::before {
  content: '';
  position: absolute;
  top: -1px;
  bottom: -1px;
  left: 0;
  width: 2px;
  background: var(--crb-accent);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.cg-crb__role[open]::before {
  transform: scaleY(1);
}
.cg-crb__role:hover {
  background: var(--crb-hover);
}
.cg-crb__role::details-content {
  block-size: 0;
  overflow-y: clip;
  transition:
    block-size 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
    content-visibility 0.3s allow-discrete;
}
.cg-crb__role[open]::details-content {
  block-size: auto;
}
.cg-crb__sum {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 36px;
  align-items: center;
  gap: 16px;
  min-height: 44px;
  padding: 20px 8px 20px 18px;
  list-style: none;
  cursor: pointer;
}
.cg-crb__sum:focus-visible {
  outline-offset: -2px;
}
.cg-crb__sum::-webkit-details-marker {
  display: none;
}
.cg-crb__sum-main {
  display: grid;
  gap: 8px;
  min-width: 0;
}
.cg-crb__role-title {
  font-family: var(--crb-display);
  font-size: 16px;
  font-weight: 550;
  line-height: 1.35;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.cg-crb__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
}
.cg-crb__fact {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  color: var(--crb-muted);
  font-size: 13px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
.cg-crb__fact svg {
  flex: none;
  color: var(--crb-muted);
}
.cg-crb__fact[data-workplace='remote'] {
  color: var(--crb-fg);
}
.cg-crb__fact[data-workplace='remote'] svg {
  color: var(--crb-accent);
}
.cg-crb__plus {
  position: relative;
  display: block;
  box-sizing: border-box;
  width: 36px;
  height: 36px;
  border: 1px solid var(--crb-control);
  border-radius: 50%;
  transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.15s, color 0.15s, border-color 0.15s;
}
.cg-crb__plus::before,
.cg-crb__plus::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 12px;
  height: 1.5px;
  margin: -0.75px 0 0 -6px;
  background: currentColor;
}
.cg-crb__plus::after {
  transform: rotate(90deg);
}
.cg-crb__sum:hover .cg-crb__plus {
  border-color: var(--crb-fg);
}
.cg-crb__role[open] .cg-crb__plus {
  border-color: var(--crb-fg);
  background: var(--crb-fg);
  color: var(--crb-bg);
  transform: rotate(45deg);
}
.cg-crb__detail {
  display: grid;
  justify-items: start;
  gap: 12px;
  margin: 0 8px 0 18px;
  padding: 4px 0 26px;
}
.cg-crb__summary {
  margin: 0;
  max-width: 65ch;
  font-size: 15px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.cg-crb__sub {
  margin: 6px 0 0;
  color: var(--crb-muted);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
}
.cg-crb__duties {
  display: grid;
  gap: 6px;
  margin: 0;
  padding-left: 18px;
  font-size: 14.5px;
  line-height: 1.55;
  overflow-wrap: anywhere;
  list-style: square;
}
.cg-crb__duties li::marker {
  color: var(--crb-accent);
}
.cg-crb__apply {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  box-sizing: border-box;
  max-width: 100%;
  min-height: 44px;
  margin-top: 8px;
  padding: 10px 18px;
  border-radius: 10px;
  background: var(--crb-fg);
  color: var(--crb-bg);
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.25;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: opacity 0.15s;
}
.cg-crb__apply:hover {
  opacity: 0.86;
}
.cg-crb__apply svg {
  flex: none;
  transition: transform 0.2s;
}
.cg-crb__apply:hover svg {
  transform: translateX(3px);
}
.cg-crb__soon {
  margin: 0;
  color: var(--crb-muted);
  font-size: 14px;
}
.cg-crb__link {
  color: var(--crb-fg);
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: var(--crb-control);
  text-underline-offset: 4px;
}
.cg-crb__link:hover {
  text-decoration-color: var(--crb-fg);
}
.cg-crb__mark {
  margin: 0;
  padding: 0 1px;
  border-radius: 2px;
  background: linear-gradient(var(--crb-mark), var(--crb-mark)) no-repeat 0 0 / 100% 100%;
  color: inherit;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  transition: background-size 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@starting-style {
  .cg-crb__mark {
    background-size: 0% 100%;
  }
}

/* Empty states */
.cg-crb__none {
  display: grid;
  justify-items: start;
  gap: 10px;
  margin-top: 16px;
  padding: clamp(20px, 4cqi, 32px);
  border: 1px dashed var(--crb-control);
  border-radius: 10px;
}
.cg-crb__none-title {
  margin: 0;
  font-family: var(--crb-display);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
  overflow-wrap: anywhere;
}
.cg-crb__none-text {
  margin: 0;
  color: var(--crb-muted);
  font-size: 15px;
  line-height: 1.5;
}
.cg-crb__none-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 20px;
}
.cg-crb__none-actions .cg-crb__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
.cg-crb__open {
  margin: 28px 0 0;
  color: var(--crb-muted);
  font-size: 15px;
  line-height: 1.6;
}
.cg-crb__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

@container (max-width: 720px) {
  .cg-crb__team {
    grid-template-columns: minmax(0, 1fr);
    padding: 24px 0;
  }
  .cg-crb__spine {
    position: static;
  }
}
@container (max-width: 560px) {
  .cg-crb__head {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-crb__total {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 10px;
    text-align: left;
  }
  .cg-crb__group {
    grid-template-columns: minmax(0, 1fr);
  }
  .cg-crb__sum {
    padding: 16px 4px 16px 14px;
    gap: 10px;
  }
  .cg-crb__detail {
    margin: 0 4px 0 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-crb__chip,
  .cg-crb__input,
  .cg-crb__track,
  .cg-crb__thumb,
  .cg-crb__role,
  .cg-crb__role::before,
  .cg-crb__role::details-content,
  .cg-crb__plus,
  .cg-crb__apply,
  .cg-crb__apply svg,
  .cg-crb__mark {
    transition: none;
  }
  .cg-crb__apply:hover svg {
    transform: none;
  }
}

@media (forced-colors: active) {
  .cg-crb__eyebrow::before,
  .cg-crb__role::before {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-crb__chip[aria-pressed='true'],
  .cg-crb__role[open] .cg-crb__plus,
  .cg-crb__apply {
    forced-color-adjust: none;
    border-color: Highlight;
    background: Highlight;
    color: HighlightText;
  }
  .cg-crb__check:checked + .cg-crb__track {
    forced-color-adjust: none;
    border-color: Highlight;
    background: Highlight;
  }
  .cg-crb__thumb {
    forced-color-adjust: none;
    background: CanvasText;
  }
  .cg-crb__check:checked + .cg-crb__track .cg-crb__thumb {
    background: HighlightText;
  }
  .cg-crb__mark {
    forced-color-adjust: none;
    background: Mark;
    color: MarkText;
  }
}

/* Key: a solid edge that presses down. */
.cg-crb__apply,
.cg-crb__apply:hover {
  border-color: transparent;
  background: var(--crb-accent);
  color: var(--cg-on-accent, oklch(from var(--crb-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--crb-accent), #000 48%);
}
.cg-crb__apply:hover {
  background: color-mix(in oklab, var(--crb-accent), #fff 10%);
}
.cg-crb__apply:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--crb-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='careers-board'] {
  --m-a: var(--crb-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='careers-board'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Lever: a square block thrown across a slot. */
[data-mech] [data-m~='lever'] {
  border-radius: 8px;
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.35);
}
[data-mech] [data-m~='knob'] {
  border-radius: 5px;
  box-shadow: 0 2px 0 rgb(0 0 0 / 0.4);
  transition: transform 0.28s var(--m-snap), translate 0.28s var(--m-snap), left 0.28s var(--m-snap), background-color 0.2s;
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
}
/* Well: sunk into the surface. */
[data-mech] [data-m~='well'] {
  background-color: var(--m-well);
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.28);
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}
`;export{e as default};