var e=`.case-showcase {
  --csh-bg: var(--cg-bg, #0b0b0c);
  --csh-fg: var(--cg-fg, #f4f4f5);
  --csh-muted: var(--cg-muted, #a3a3ab);
  --csh-line: var(--cg-border, #2f2f35);
  --csh-card: var(--cg-card, #232328);
  container-type: inline-size;
  background: var(--csh-bg);
  color: var(--csh-fg);
}

.case-showcase[data-theme='light'] {
  --csh-bg: var(--cg-bg, #f0f0ef);
  --csh-fg: var(--cg-fg, #101011);
  --csh-muted: var(--cg-muted, #57575c);
  --csh-line: var(--cg-border, #d2d2d1);
  --csh-card: var(--cg-card, #ffffff);
}

.case-showcase__inner {
  max-width: var(--cg-section-max, 1240px);
  margin: 0 auto;
  padding: var(--cg-section-y, clamp(64px, 9cqi, 120px)) var(--cg-section-x, clamp(20px, 5cqi, 56px));
}

.case-showcase__head {
  display: grid;
  gap: 20px;
  margin-bottom: clamp(36px, 5cqi, 64px);
}

.case-showcase__eyebrow {
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--csh-muted);
}

.case-showcase__title {
  max-width: 13em;
  margin: 18px 0 0;
  font-size: var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.case-showcase__aside {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
}

.case-showcase__text {
  max-width: 26em;
  margin: 0;
  color: var(--csh-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.case-showcase__all {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 1px solid var(--csh-line);
  border-radius: 10px;
  color: inherit;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 0.2s,
    border-color 0.2s;
}

.case-showcase__all:hover {
  border-color: var(--csh-accent);
  background: var(--csh-accent);
  color: var(--cg-on-accent, oklch(from var(--csh-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
}

.case-showcase__list {
  display: grid;
  gap: clamp(20px, 3cqi, 32px);
}

.case-showcase__card {
  display: grid;
  gap: clamp(24px, 4cqi, 48px);
  padding: clamp(20px, 3.4cqi, 40px);
  border: 1px solid var(--csh-line);
  border-radius: 16px;
  background: var(--csh-card);
}

.case-showcase__info {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.case-showcase__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif;
  font-size: 13px;
  color: var(--csh-muted);
}

.case-showcase__client {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--csh-fg);
}

.case-showcase__client::before {
  content: '';
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c);
}

.case-showcase__card-title {
  margin: 0;
  font-size: clamp(1.6rem, 3.4cqi, 2.4rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.case-showcase__summary {
  margin: 0;
  color: var(--csh-muted);
  font-size: 16px;
  line-height: 1.55;
}

.case-showcase__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.case-showcase__tag {
  padding: 6px 12px;
  border: 1px solid var(--csh-line);
  border-radius: 10px;
  font-size: 13px;
}

.case-showcase__results {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 6px 0 0;
  padding-top: 18px;
  border-top: 1px solid var(--csh-line);
}

.case-showcase__result {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 6px;
}

.case-showcase__result-label {
  color: var(--csh-muted);
  font-size: 14px;
  line-height: 1.4;
}

.case-showcase__result-value {
  margin: 0;
  font-size: clamp(1.75rem, 3.4cqi, 2.6rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  letter-spacing: -0.05em;
  white-space: nowrap;
}

.case-showcase__sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.case-showcase__read {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: 6px;
  color: var(--cg-accent-text,color-mix(in srgb,var(--csh-fg) 68%,var(--csh-accent)));
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.case-showcase__read-arrow {
  transition: transform 0.25s;
}

.case-showcase__card:hover .case-showcase__read-arrow {
  transform: translateX(6px);
}

.case-showcase__visual {
  display: grid;
  place-items: center;
  min-height: 260px;
  padding: clamp(16px, 3cqi, 36px);
  border-radius: 16px;
  background: var(--c);
  overflow: hidden;
}

.case-showcase__image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 10px;
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.case-showcase__browser {
  width: 100%;
  max-width: 520px;
  border-radius: 10px;
  background: #fbfaf7;
  color: var(--cg-ink, #101011);
  overflow: hidden;
  transform: translateY(24px) rotate(-1.5deg);
  opacity: 0;
  transition:
    transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.6s;
}

.case-showcase__card[data-seen] .case-showcase__browser {
  transform: none;
  opacity: 1;
}

.case-showcase__card:hover .case-showcase__browser,
.case-showcase__card:hover .case-showcase__image {
  transform: translateY(-6px) scale(1.015);
}

.case-showcase__bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  background: var(--cg-paper, #f4f4f5);
}

.case-showcase__bar i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(16, 16, 17, 0.18);
}

.case-showcase__url {
  flex: 1;
  margin-left: 8px;
  padding: 3px 10px;
  border-radius: 10px;
  background: #fbfaf7;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 13px;
  color: rgba(16,16,17,0.72);
}

.case-showcase__page {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 16px 18px 20px;
}

.case-showcase__nav {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.case-showcase__nav b {
  margin-right: auto;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.case-showcase__nav span {
  width: 34px;
  height: 6px;
  border-radius: 3px;
  background: rgba(16, 16, 17, 0.14);
}

.case-showcase__hero {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.case-showcase__hero span {
  height: 14px;
  border-radius: 6px;
  background: var(--cg-ink, #101011);
}

.case-showcase__hero span:nth-child(1) {
  width: 78%;
}

.case-showcase__hero span:nth-child(2) {
  width: 56%;
}

.case-showcase__hero span:nth-child(3) {
  width: 64%;
  height: 7px;
  margin-top: 4px;
  background: rgba(16, 16, 17, 0.16);
}

.case-showcase__hero em {
  width: 88px;
  height: 24px;
  margin-top: 6px;
  border-radius: 10px;
  background: var(--c);
}

.case-showcase__tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.case-showcase__tiles span {
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  background: var(--c);
  opacity: 0.35;
}

.case-showcase__tiles span:nth-child(2) {
  opacity: 0.6;
}

@container (min-width: 760px) {
  .case-showcase__head {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    align-items: end;
  }

  .case-showcase__card {
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    min-height: 420px;
  }

  .case-showcase[data-stack] .case-showcase__card {
    position: sticky;
    top: calc(24px + var(--i) * 14px);
  }

  .case-showcase__visual {
    min-height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .case-showcase__browser,
  .case-showcase__image,
  .case-showcase__read-arrow {
    transition: none;
  }
}

/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='case-study-showcase'] {
  --m-a: var(--csh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='case-study-showcase'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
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
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
/* Drum: every digit rolls in its own window. */
[data-drum] {
  display: inline-flex;
  align-items: center;
  gap: 0.05em;
  font-family: var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0;
  line-height: 1.25;
  white-space: nowrap;
}
[data-drum] > span {
  white-space: pre;
}
[data-drum-text] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
[data-drum-col] {
  display: inline-block;
  width: 0.76em;
  height: 1.25em;
  overflow: hidden;
  border-radius: min(6px, 0.14em);
  background: linear-gradient(#09090b, #2a2a30 44%, #212126 56%, #09090b);
  color: #fff;
}
[data-drum-wheel] {
  display: block;
  transform: translateY(calc(-1.25em * (var(--d) + 1)));
  transition: transform 0.9s cubic-bezier(0.2, 1.12, 0.3, 1) calc(var(--i) * 60ms);
}
[data-drum-wheel] > span {
  display: block;
  height: 1.25em;
  text-align: center;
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