var e=`.morphing-navbar {
  --mn-bg: var(--cg-bg, #0b0b0c);
  --mn-fg: var(--cg-fg, #f4f4f5);
  --mn-muted: var(--cg-muted, #a3a3ab);
  --mn-line: var(--cg-border, #2f2f35);
  --mn-card: var(--cg-card, #232328);
  --mn-hover: rgba(244,  244,  245, 0.07);
  container-type: inline-size;
  position: sticky;
  top: 0;
  z-index: 50;
  /* Always the height of the full bar: the page below must not move when the bar shrinks. */
  height: 68px;
  pointer-events: none;
  color: var(--mn-fg);
  font-size: 14px;
}

.morphing-navbar[data-theme='light'] {
  --mn-bg: var(--cg-bg, #f0f0ef);
  --mn-fg: var(--cg-fg, #101011);
  --mn-muted: var(--cg-muted, #57575c);
  --mn-line: var(--cg-border, #d2d2d1);
  --mn-card: var(--cg-card, #ffffff);
  --mn-hover: rgba(16, 16, 17, 0.05);
}

.morphing-navbar__frame {
  position: relative;
  pointer-events: auto;
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  transition:
    max-width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
    transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.morphing-navbar[data-scrolled] .morphing-navbar__frame {
  max-width: min(720px, calc(100% - 48px));
  transform: translateY(12px);
}

/* the bar itself: flat and full width, then a floating pill */
.morphing-navbar__bar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 68px;
  padding: 0 clamp(16px, 4cqi, 40px);
  border: 1px solid transparent;
  border-bottom-color: var(--mn-line);
  border-radius: 0;
  background: var(--mn-bg);
  transition:
    height 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
    padding 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
    border-radius 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 0.4s,
    background-color 0.4s;
}

.morphing-navbar[data-scrolled] .morphing-navbar__bar {
  height: 56px;
  padding: 0 8px 0 18px;
  border-color: var(--mn-line);
  border-radius: 10px;
  background: var(--mn-card);
}

.morphing-navbar__brand {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 10px;
  margin-right: auto;
  color: inherit;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
}

.morphing-navbar__brand i {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 10px;
  background: var(--mn-accent);
  color: var(--cg-on-accent, oklch(from var(--mn-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-size: 14px;
  font-style: normal;
}

.morphing-navbar__links {
  display: none;
  align-items: center;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.morphing-navbar__link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  white-space: nowrap;
  background: none;
  color: var(--mn-muted);
  font: inherit;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.morphing-navbar__link:hover,
.morphing-navbar__link[data-active] {
  background: var(--mn-hover);
  color: var(--mn-fg);
}

.morphing-navbar__link svg {
  width: 12px;
  height: 12px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.3s;
}

.morphing-navbar__link[data-active] svg {
  transform: rotate(180deg);
}

.morphing-navbar__end {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  margin-left: auto;
}

.morphing-navbar__signin {
  display: none;
  padding: 0 12px;
  white-space: nowrap;
  color: var(--mn-muted);
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s;
}

.morphing-navbar__signin:hover {
  color: var(--mn-fg);
}

.morphing-navbar__cta {
  display: inline-flex;
  align-items: center;
  height: 40px;
  padding: 0 18px;
  border-radius: 10px;
  background: var(--mn-accent);
  color: var(--cg-on-accent, oklch(from var(--mn-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.morphing-navbar__cta:hover {
  background: var(--mn-accent);
  color: var(--cg-on-accent, oklch(from var(--mn-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.morphing-navbar :is(a, button):focus-visible {
  outline: 2px solid var(--cg-focus,var(--mn-fg));
  outline-offset: 2px;
}

.morphing-navbar__burger {
  position: relative;
  width: 40px;
  height: 40px;
  border: 1px solid var(--mn-line);
  border-radius: 50%;
  background: none;
  color: inherit;
  cursor: pointer;
}

.morphing-navbar__burger i {
  position: absolute;
  left: 12px;
  width: 14px;
  height: 1.5px;
  border-radius: 1px;
  background: currentColor;
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.morphing-navbar__burger i:first-child {
  top: 16px;
}

.morphing-navbar__burger i:last-child {
  top: 22px;
}

.morphing-navbar__burger[data-on] i:first-child {
  transform: translateY(3px) rotate(45deg);
}

.morphing-navbar__burger[data-on] i:last-child {
  transform: translateY(-3px) rotate(-45deg);
}

@container (min-width: 760px) {
  [data-mn-layout="auto"] .morphing-navbar__links {
    display: flex;
  }
  [data-mn-layout="auto"] .morphing-navbar__end {
    flex: 1 0 0;
  }
  [data-mn-layout="auto"] .morphing-navbar__brand {
    flex: 1 0 0;
  }
  [data-mn-layout="auto"] .morphing-navbar__signin {
    display: inline;
  }
  [data-mn-layout="auto"] .morphing-navbar__burger,
  [data-mn-layout="auto"] .morphing-navbar__sheet {
    display: none;
  }
}

  [data-mn-layout="desktop"] .morphing-navbar__links {
    display: flex;
  }
  [data-mn-layout="desktop"] .morphing-navbar__end {
    flex: 1 0 0;
  }
  [data-mn-layout="desktop"] .morphing-navbar__brand {
    flex: 1 0 0;
  }
  [data-mn-layout="desktop"] .morphing-navbar__signin {
    display: inline;
  }
  [data-mn-layout="desktop"] .morphing-navbar__burger,
  [data-mn-layout="desktop"] .morphing-navbar__sheet {
    display: none;
  }


/* desktop dropdown */
.morphing-navbar__panel {
  position: absolute;
  top: calc(100% + 8px);
  right: clamp(0px, 2cqi, 24px);
  left: clamp(0px, 2cqi, 24px);
  visibility: hidden;
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
  transform-origin: top center;
  transition:
    opacity 0.25s,
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    visibility 0s 0.35s;
}

.morphing-navbar[data-scrolled] .morphing-navbar__panel {
  right: 0;
  left: 0;
}

.morphing-navbar__panel[data-show] {
  visibility: visible;
  opacity: 1;
  transform: none;
  transition:
    opacity 0.25s,
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.morphing-navbar__mega {
  display: grid;
  gap: 8px;
  max-width: 860px;
  margin: 0 auto;
  padding: 8px;
  border: 1px solid var(--mn-line);
  border-radius: 16px;
  background: var(--mn-card);
  animation: morphing-navbar-in 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

@container (min-width: 760px) {
  [data-mn-layout="auto"] .morphing-navbar__mega:has(.morphing-navbar__featured) {
    grid-template-columns: minmax(0, 1fr) 250px;
  }
}

  [data-mn-layout="desktop"] .morphing-navbar__mega:has(.morphing-navbar__featured) {
    grid-template-columns: minmax(0, 1fr) 250px;
  }


@keyframes morphing-navbar-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
}

.morphing-navbar__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.morphing-navbar__sub {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px;
  border-radius: 16px;
  color: inherit;
  text-decoration: none;
  transition: background-color 0.2s;
}

.morphing-navbar__sub:hover {
  background: var(--mn-hover);
}

.morphing-navbar__sub i {
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--mn-line);
  border-radius: 10px;
  font-style: normal;
  font-weight: 600;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.morphing-navbar__sub:hover i {
  border-color: var(--mn-accent);
  background: var(--mn-accent);
  color: var(--cg-on-accent, oklch(from var(--mn-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.morphing-navbar__sub span {
  display: grid;
  gap: 3px;
}

.morphing-navbar__sub b {
  font-weight: 600;
}

.morphing-navbar__sub small,
.morphing-navbar__featured small {
  color: var(--mn-muted);
  font-size: 13px;
  line-height: 1.4;
}

.morphing-navbar__featured {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
  min-height: 150px;
  padding: 18px;
  border-radius: 16px;
  background: var(--mn-accent);
  color: var(--cg-on-accent, oklch(from var(--mn-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  text-decoration: none;
}

.morphing-navbar__featured small {
  color: inherit;
}

.morphing-navbar__featured span {
  margin-top: 8px;
  font-size: 18px;
  transition: transform 0.25s;
}

.morphing-navbar__featured:hover span {
  transform: translateX(4px);
}

/* phone menu */
.morphing-navbar__sheet {
  position: absolute;
  top: calc(100% + 8px);
  right: 12px;
  left: 12px;
  display: grid;
  gap: 18px;
  max-height: min(70vh, 560px);
  overflow-y: auto;
  padding: 20px;
  border: 1px solid var(--mn-line);
  border-radius: 16px;
  background: var(--mn-card);
  visibility: hidden;
  opacity: 0;
  transform: translateY(-8px);
  transition:
    opacity 0.25s,
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1),
    visibility 0s 0.35s;
}

.morphing-navbar[data-scrolled] .morphing-navbar__sheet {
  right: 0;
  left: 0;
}

.morphing-navbar__sheet[data-show] {
  visibility: visible;
  opacity: 1;
  transform: none;
  transition:
    opacity 0.25s,
    transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.morphing-navbar__group {
  display: grid;
  gap: 2px;
}

.morphing-navbar__group-title {
  margin-bottom: 6px;
  color: var(--mn-muted);
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
}

.morphing-navbar__group a {
  padding: 8px 0;
  color: inherit;
  font-size: 17px;
  font-weight: 500;
  text-decoration: none;
}

.morphing-navbar__cta--wide {
  justify-content: center;
  height: 48px;
  font-size: 15px;
}

/* On a phone a long brand name, the button and the menu do not fit in one
   row, so the button moves into the menu, which already has it. */
@container (max-width: 400px) {
  .morphing-navbar__end > .morphing-navbar__cta {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .morphing-navbar *,
  .morphing-navbar__frame {
    transition: none !important;
    animation: none !important;
  }
}

/* Key: a solid edge that presses down. */
.morphing-navbar__cta,
.morphing-navbar__cta:hover {
  border-color: transparent;
  background: var(--mn-accent);
  color: var(--cg-on-accent, oklch(from var(--mn-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--mn-accent), #000 48%);
}
.morphing-navbar__cta:hover {
  background: color-mix(in oklab, var(--mn-accent), #fff 10%);
}
.morphing-navbar__cta:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--mn-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='morphing-navbar'] {
  --m-a: var(--mn-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='morphing-navbar'][data-theme='light'] {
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
[data-mech='morphing-navbar'] [data-m~='key'][aria-expanded='true'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech='morphing-navbar'] [data-m~='row']:active {
  translate: 0 2px;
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