var e=`.cookie-banner {
  --ck-bg: var(--cg-bg, #0b0b0c);
  --ck-fg: var(--cg-fg, #f4f4f5);
  --ck-muted: var(--cg-muted, #a3a3ab);
  --ck-line: var(--cg-border, #2f2f35);
  --ck-soft: rgba(244,  244,  245, 0.07);
  --ck-off: rgba(244,  244,  245, 0.22);
  container-type: inline-size;
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  color: var(--ck-fg);
  pointer-events: none;
}

.cookie-banner[data-fixed] {
  position: fixed;
}

.cookie-banner[data-theme='light'] {
  --ck-bg: var(--cg-bg, #f0f0ef);
  --ck-fg: var(--cg-fg, #101011);
  --ck-muted: var(--cg-muted, #57575c);
  --ck-line: var(--cg-border, #d2d2d1);
  --ck-soft: rgba(16, 16, 17, 0.05);
  --ck-off: rgba(16, 16, 17, 0.2);
}

.cookie-banner[data-layout='card'] {
  align-items: flex-start;
}

.cookie-banner__panel {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  border: 1px solid var(--ck-line);
  border-radius: 16px;
  background: var(--ck-bg);
  box-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
  pointer-events: auto;
  animation: cookie-banner-in 0.5s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.cookie-banner[data-layout='card'] .cookie-banner__panel {
  max-width: 420px;
  margin: 0;
}

.cookie-banner__panel[data-state='out'] {
  animation: cookie-banner-out 0.38s cubic-bezier(0.5, 0, 0.75, 0) forwards;
}

@keyframes cookie-banner-in {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes cookie-banner-out {
  to {
    opacity: 0;
    transform: translateY(40px) scale(0.98);
  }
}

.cookie-banner__main {
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  gap: 14px 16px;
  padding: 20px;
}

.cookie-banner__icon {
  width: 28px;
  height: 28px;
  fill: none;
  stroke: var(--ck-accent);
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  animation: cookie-banner-wobble 1.2s 0.5s;
}

@keyframes cookie-banner-wobble {
  20% {
    transform: rotate(-14deg);
  }
  45% {
    transform: rotate(10deg);
  }
  70% {
    transform: rotate(-5deg);
  }
}

.cookie-banner__copy {
  min-width: 0;
}

.cookie-banner__title {
  margin: 2px 0 4px;
  font-size: 16px;
  font-weight: 600;
}

.cookie-banner__text {
  margin: 0;
  color: var(--ck-muted);
  font-size: 14px;
  line-height: 1.5;
}

.cookie-banner__link {
  color: var(--ck-fg);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.cookie-banner__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  grid-column: 1 / -1;
}

.cookie-banner__ghost,
.cookie-banner__accept {
  flex: 1 1 auto;
  padding: 11px 18px;
  border-radius: 10px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background 0.2s,
    transform 0.2s;
}

.cookie-banner__ghost {
  border: 1px solid var(--ck-line);
  background: transparent;
  color: inherit;
}

.cookie-banner__ghost:hover {
  background: var(--ck-soft);
}

.cookie-banner__ghost[aria-expanded='true'] {
  border-color: var(--ck-accent);
}

.cookie-banner__accept {
  border: 0;
  background: var(--ck-accent);
  color: var(--cg-on-accent, oklch(from var(--ck-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.cookie-banner__accept:hover {
  transform: translateY(-1px);
}

.cookie-banner__ghost:focus-visible,
.cookie-banner__accept:focus-visible,
.cookie-banner__link:focus-visible {
  outline: 2px solid var(--cg-focus,var(--ck-fg));
  outline-offset: 2px;
}

.cookie-banner__prefs {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.cookie-banner__prefs[data-open] {
  grid-template-rows: 1fr;
}

.cookie-banner__prefs-inner {
  min-height: 0;
  overflow: hidden;
}

.cookie-banner__list {
  display: grid;
  gap: 0 28px;
  margin: 0 20px;
  padding: 0;
  border-top: 1px solid var(--ck-line);
  list-style: none;
}

.cookie-banner__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  border-bottom: 1px solid var(--ck-line);
}

.cookie-banner__row-label {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}

.cookie-banner__row-text {
  margin: 2px 0 0;
  color: var(--ck-muted);
  font-size: 13px;
  line-height: 1.45;
}

.cookie-banner__switch {
  position: relative;
  flex: none;
  width: 44px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: var(--ck-off);
  cursor: pointer;
  transition: background 0.25s;
}

.cookie-banner__switch[data-on] {
  background: var(--ck-accent);
}

.cookie-banner__switch:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.cookie-banner__switch:focus-visible {
  outline: 2px solid var(--cg-focus,var(--ck-fg));
  outline-offset: 2px;
}

.cookie-banner__knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #ffffff;
  transition: transform 0.3s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.cookie-banner__switch[data-on] .cookie-banner__knob {
  transform: translateX(18px);
}

.cookie-banner__save-row {
  display: flex;
  justify-content: flex-end;
  padding: 16px 20px 20px;
}

.cookie-banner__save-row .cookie-banner__accept {
  flex: 0 0 auto;
}

.cookie-banner__reopen {
  display: grid;
  place-items: center;
  align-self: flex-start;
  width: 46px;
  height: 46px;
  padding: 0;
  border: 1px solid var(--ck-line);
  border-radius: 50%;
  background: var(--ck-bg);
  color: var(--ck-accent);
  box-shadow: 0 6px 0 rgb(0 0 0 / 0.32);
  cursor: pointer;
  pointer-events: auto;
  animation: cookie-banner-pop 0.4s cubic-bezier(0.3, 1.5, 0.5, 1);
  transition: transform 0.2s;
}

.cookie-banner__reopen:hover {
  transform: rotate(-12deg) scale(1.06);
}

.cookie-banner__reopen:focus-visible {
  outline: 2px solid var(--cg-focus,var(--ck-fg));
  outline-offset: 2px;
}

.cookie-banner__reopen svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@keyframes cookie-banner-pop {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
}

@container (min-width: 760px) {
  .cookie-banner__main {
    grid-template-columns: 28px minmax(0, 1fr) auto;
    align-items: center;
    padding: 20px 24px;
  }

  .cookie-banner__buttons {
    grid-column: auto;
    flex-wrap: nowrap;
  }

  .cookie-banner__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 0 24px;
  }

  .cookie-banner__save-row {
    padding: 16px 24px 22px;
  }

  .cookie-banner[data-layout='card'] .cookie-banner__main {
    grid-template-columns: 28px minmax(0, 1fr);
  }

  .cookie-banner[data-layout='card'] .cookie-banner__buttons {
    grid-column: 1 / -1;
    flex-wrap: wrap;
  }

  .cookie-banner[data-layout='card'] .cookie-banner__list {
    grid-template-columns: minmax(0, 1fr);
    margin: 0 20px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cookie-banner__panel,
  .cookie-banner__panel[data-state='out'],
  .cookie-banner__icon,
  .cookie-banner__reopen {
    animation: none;
  }

  .cookie-banner__prefs,
  .cookie-banner__knob {
    transition: none;
  }
}

/* Key: a solid edge that presses down. */
.cookie-banner__accept,
.cookie-banner__accept:hover {
  border-color: transparent;
  background: var(--ck-accent);
  color: var(--cg-on-accent, oklch(from var(--ck-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--ck-accent), #000 48%);
  transform: none;
}
.cookie-banner__accept:hover {
  background: color-mix(in oklab, var(--ck-accent), #fff 10%);
}
.cookie-banner__accept:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--ck-accent), #000 48%);
  translate: 0 3px;
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='cookie-banner'] {
  --m-a: var(--ck-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='cookie-banner'][data-theme='light'] {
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
[data-mech='cookie-banner'] [data-m~='hatchx'] {
  transform-origin: top;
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