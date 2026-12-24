var e=`.changelog {
  --cl-bg: var(--cg-bg, #0b0b0c);
  --cl-fg: var(--cg-fg, #f4f4f5);
  --cl-muted: var(--cg-muted, #a3a3ab);
  --cl-line: var(--cg-border, #2f2f35);
  --cl-improved: #a9a9b0;
  --cl-fixed: #c9c9cc;
  container-type: inline-size;
  background: var(--cl-bg);
  color: var(--cl-fg);
}

.changelog[data-theme='light'] {
  --cl-bg: var(--cg-bg, #f0f0ef);
  --cl-fg: var(--cg-fg, #101011);
  --cl-muted: var(--cg-muted, #57575c);
  --cl-line: var(--cg-border, #d2d2d1);
}

.changelog__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.changelog__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: clamp(36px, 5cqi, 64px);
}

.changelog__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--cl-muted);
}

.changelog__title {
  margin: 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.changelog__text {
  max-width: 28em;
  margin: 0;
  color: var(--cl-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.changelog__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}

.changelog__pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid var(--cl-line);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.changelog__pill[data-kind='new']::before,
.changelog__pill[data-kind='improved']::before,
.changelog__pill[data-kind='fixed']::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cl-accent);
}

.changelog__pill[data-kind='improved']::before {
  background: var(--cl-improved);
}

.changelog__pill[data-kind='fixed']::before {
  background: var(--cl-fixed);
}

.changelog__pill[aria-pressed='true'] {
  border-color: var(--cl-fg);
  background: var(--cl-fg);
  color: var(--cl-bg);
}

.changelog__pill:focus-visible,
.changelog__nav-item:focus-visible {
  outline: 2px solid var(--cg-focus,var(--cl-fg));
  outline-offset: 2px;
}

.changelog__layout {
  display: grid;
  gap: 40px;
}

.changelog__nav {
  display: none;
}

.changelog__nav-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0 0 0 14px;
  border-left: 1px solid var(--cl-line);
  list-style: none;
}

.changelog__nav-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--cl-muted);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.changelog__nav-item::before {
  content: '';
  position: absolute;
  top: 50%;
  left: -15px;
  width: 2px;
  height: 0;
  background: var(--cl-accent);
  transform: translateY(-50%);
  transition: height 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.changelog__nav-item:hover {
  color: var(--cl-fg);
}

.changelog__nav-item[aria-current='true'] {
  background: var(--cl-line);
  color: var(--cl-fg);
}

.changelog__nav-item[aria-current='true']::before {
  height: 60%;
}

.changelog__nav-version {
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 14px;
  font-weight: 600;
}

.changelog__nav-date {
  font-size: 13px;
  opacity: 0.94;
}

.changelog__releases {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.changelog__release {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 32px 0;
  border-top: 1px solid var(--cl-line);
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity 0.6s,
    transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.changelog__release[data-seen] {
  opacity: 1;
  transform: none;
}

.changelog__release:first-child {
  padding-top: 0;
  border-top: 0;
}

.changelog__release-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.changelog__version {
  padding: 5px 12px;
  border: 1px solid var(--cl-line);
  border-radius: 10px;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  font-weight: 600;
}

.changelog__version[data-latest] {
  border-color: var(--cl-accent);
  background: var(--cl-accent);
  color: var(--cg-on-accent, oklch(from var(--cl-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.changelog__date {
  color: var(--cl-muted);
  font-size: 14px;
}

.changelog__release-title {
  margin: 4px 0 0;
  font-size: clamp(1.4rem, 2.8cqi, 2rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.changelog__summary {
  max-width: 36em;
  margin: 0;
  color: var(--cl-muted);
  font-size: 16px;
  line-height: 1.55;
}

.changelog__changes {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}

.changelog__change {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  font-size: 16px;
  line-height: 1.5;
  animation: changelog-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--k) * 50ms);
}

@keyframes changelog-in {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.changelog__badge {
  flex: none;
  width: 84px;
  margin-top: 1px;
  padding: 3px 0;
  border-radius: 6px;
  background: var(--cl-accent);
  color: var(--cg-on-accent, oklch(from var(--cl-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
}

.changelog__badge[data-type='improved'] {
  background: var(--cl-improved);
  color: #101011;
}

.changelog__badge[data-type='fixed'] {
  background: var(--cl-fixed);
  color: #101011;
}

.changelog__empty {
  margin: 0;
  color: var(--cl-muted);
  font-size: 15px;
}

@container (min-width: 860px) {
  .changelog__layout[data-nav] {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 56px;
  }

  .changelog__nav {
    display: block;
    position: sticky;
    top: 32px;
    align-self: start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .changelog__release {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .changelog__change {
    animation: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='changelog'] {
  --m-a: var(--cl-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='changelog'][data-theme='light'] {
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
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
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