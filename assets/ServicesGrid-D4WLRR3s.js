var e=`.services-grid {
  --sg-bg: var(--cg-bg, #0b0b0c);
  --sg-fg: var(--cg-fg, #f4f4f5);
  --sg-muted: var(--cg-muted, #a3a3ab);
  --sg-line: var(--cg-border, #2f2f35);
  --sg-card: var(--cg-card, #232328);
  --sg-ink: var(--cg-on-accent, oklch(from var(--sg-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  container-type: inline-size;
  background: var(--sg-bg);
  color: var(--sg-fg);
}

.services-grid[data-theme='light'] {
  --sg-bg: var(--cg-bg, #f0f0ef);
  --sg-fg: var(--cg-fg, #101011);
  --sg-muted: var(--cg-muted, #57575c);
  --sg-line: var(--cg-border, #d2d2d1);
  --sg-card: var(--cg-card, #ffffff);
}

.services-grid__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.services-grid__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: clamp(32px, 5cqi, 56px);
}

.services-grid__copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  max-width: 720px;
}

.services-grid__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--sg-muted);
}

.services-grid__title {
  margin: 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.services-grid__text {
  max-width: 34em;
  margin: 0;
  color: var(--sg-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.services-grid__cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex: none;
  height: 48px;
  padding: 0 22px;
  border: 1px solid var(--sg-line);
  border-radius: 10px;
  color: inherit;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.25s,
    border-color 0.25s,
    color 0.25s;
}

.services-grid__cta:hover {
  border-color: var(--sg-accent);
  background: var(--sg-accent);
  color: var(--cg-on-accent, oklch(from var(--sg-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.services-grid__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.services-grid__filter {
  height: 38px;
  padding: 0 16px;
  border: 1px solid var(--sg-line);
  border-radius: 10px;
  background: none;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.services-grid__filter:hover {
  border-color: var(--sg-fg);
}

.services-grid__filter[aria-pressed='true'] {
  border-color: var(--sg-fg);
  background: var(--sg-fg);
  color: var(--sg-bg);
}

.services-grid__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

.services-grid__card {
  --sg-x: 50%;
  --sg-y: 0%;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: clamp(22px, 3cqi, 30px);
  border: 1px solid var(--sg-line);
  border-radius: 16px;
  background: var(--sg-card);
  color: inherit;
  text-decoration: none;
  overflow: hidden;
  isolation: isolate;
  opacity: 0;
  transform: translateY(28px);
  transition:
    border-color 0.3s,
    transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.45s;
}

.services-grid[data-in] .services-grid__card {
  animation: sg-rise 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--sg-i) * 80ms);
}

@keyframes sg-rise {
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.services-grid__card:hover {
  border-color: color-mix(in srgb, var(--sg-accent) 55%, transparent);
}

.services-grid__card:focus-visible {
  outline: 2px solid var(--cg-focus,var(--sg-fg));
  outline-offset: 3px;
}

.services-grid__card[data-featured] {
  border-color: var(--sg-accent);
  background: var(--sg-accent);
  color: var(--cg-on-accent, oklch(from var(--sg-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.services-grid__glow {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--cg-decoration, radial-gradient(420px circle at var(--sg-x) var(--sg-y), color-mix(in srgb, var(--sg-accent) 16%, transparent), transparent 60%));
  opacity: 0;
  transition: opacity 0.35s;
  pointer-events: none;
}

.services-grid__card:hover .services-grid__glow {
  opacity: 1;
}

.services-grid__card[data-featured] .services-grid__glow {
  background: var(--cg-decoration, radial-gradient(420px circle at var(--sg-x) var(--sg-y), rgba(255, 255, 255, 0.35), transparent 60%));
}

.services-grid__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 28px;
}

.services-grid__badge {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--sg-line);
  border-radius: 16px;
  color: var(--sg-accent);
  transition:
    transform 0.45s cubic-bezier(0.3, 1.5, 0.5, 1),
    background-color 0.3s,
    color 0.3s;
}

.services-grid__card:hover .services-grid__badge {
  transform: rotate(-8deg) scale(1.06);
}

.services-grid__card[data-featured] .services-grid__badge {
  border-color: color-mix(in srgb, var(--sg-ink) 20%, transparent);
  background: color-mix(in srgb, var(--sg-ink) 8%, transparent);
  color: var(--sg-ink);
}

.services-grid__icon {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.services-grid__tag {
  padding: 6px 11px;
  border-radius: 10px;
  background: var(--sg-ink);
  color: var(--sg-accent);
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  white-space: nowrap;
}

.services-grid__name {
  margin: 0;
  font-size: clamp(1.35rem, 2.2cqi, 1.6rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.services-grid__desc {
  margin: 10px 0 0;
  color: var(--sg-muted);
  font-size: 15px;
  line-height: 1.55;
}

.services-grid__card[data-featured] .services-grid__desc {
  color: color-mix(in srgb, var(--sg-ink) 92%, transparent);
}

.services-grid__includes {
  display: grid;
  gap: 8px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
}

.services-grid__include {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}

.services-grid__tick {
  flex: none;
  width: 16px;
  height: 16px;
  fill: none;
  stroke: var(--sg-accent);
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.services-grid__card[data-featured] .services-grid__tick {
  stroke: var(--sg-ink);
}

.services-grid__foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-top: auto;
  padding-top: 26px;
}

.services-grid__meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.services-grid__price {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: clamp(1.25rem, 2cqi, 1.5rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.services-grid__from {
  color: var(--sg-muted);
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0;
}

.services-grid__card[data-featured] .services-grid__from {
  color:color-mix(in srgb, var(--sg-ink) 90%, transparent);
}

.services-grid__duration {
  color: var(--sg-muted);
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  letter-spacing: 0.04em;
}

.services-grid__card[data-featured] .services-grid__duration {
  color:color-mix(in srgb, var(--sg-ink) 90%, transparent);
}

.services-grid__arrow {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--sg-line);
  border-radius: 50%;
  transition:
    background-color 0.3s,
    border-color 0.3s,
    color 0.3s;
}

.services-grid__arrow-icon {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 0.45s cubic-bezier(0.3, 1.5, 0.5, 1);
}

.services-grid__card:hover .services-grid__arrow {
  border-color: var(--sg-accent);
  background: var(--sg-accent);
  color: var(--cg-on-accent, oklch(from var(--sg-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.services-grid__card:hover .services-grid__arrow-icon {
  transform: rotate(45deg);
}

.services-grid__card[data-featured] .services-grid__arrow {
  border-color: var(--sg-ink);
  background: var(--sg-ink);
  color: var(--sg-accent);
}

.services-grid__card[data-featured]:hover .services-grid__arrow {
  background: var(--sg-ink);
  color: var(--sg-accent);
}

@container (min-width: 600px) {
  .services-grid__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (min-width: 760px) {
  .services-grid__head {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
}

@container (min-width: 940px) {
  .services-grid__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .services-grid__card,
  .services-grid[data-in] .services-grid__card {
    opacity: 1;
    transform: none;
    animation: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='services-grid'] {
  --m-a: var(--sg-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='services-grid'][data-theme='light'] {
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
/* Slab: a card with a thick edge that gives a little under the pointer. */
[data-mech] [data-m~='slab'] {
  box-shadow: 0 7px 0 var(--m-edge);
  transition: translate 0.22s var(--m-snap), box-shadow 0.22s var(--m-snap);
}
@media (hover: hover) {
  [data-mech] [data-m~='slab']:hover {
    box-shadow: 0 4px 0 var(--m-edge);
    translate: 0 3px;
  }
}
[data-mech] [data-m~='slab']:is(a, button, [role='button']):active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 6px;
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