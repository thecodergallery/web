var e=`.reveal-hero {
  --rh-bg: var(--cg-bg, #121210);
  --rh-fg: var(--cg-fg, #ece8df);
  --rh-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --rh-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --rh-surface: #1b1b18;
  --rh-panel: var(--cg-card, #23231f);
  position: relative;
  height: 300svh;
  background: var(--rh-bg);
  color: var(--rh-fg);
}

.reveal-hero[data-theme='light'] {
  --rh-bg: var(--cg-bg, #eef1ff);
  --rh-fg: var(--cg-fg, #232343);
  --rh-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --rh-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --rh-surface: #ffffff;
  --rh-panel: var(--cg-card, #f0ece3);
}

.reveal-hero__stage {
  --rh-x: 7%;
  --rh-y: 62%;
  --rh-s: 0.86;
  --rh-r: 20px;
  --rh-fade: 1;
  --rh-lift: 0px;
  container-type: inline-size;
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
}

.reveal-hero__copy {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 900px;
  margin: 0 auto;
  padding: clamp(48px, 8cqi, 104px) clamp(20px, 6cqi, 48px) 0;
  text-align: center;
  opacity: var(--rh-fade);
  transform: translateY(var(--rh-lift));
}

.reveal-hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 10px;
  border: 1px solid var(--rh-line);
  border-radius: 999px;
  color: var(--rh-muted);
  font-size: 13px;
  line-height: 1.4;
}

.reveal-hero__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--rh-accent);
}

.reveal-hero__title {
  margin: 22px 0 0;
  font-size: clamp(2.25rem, 6.6cqi, 4.75rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.04em;
  text-wrap: balance;
}

.reveal-hero__text {
  max-width: 30em;
  margin: 18px 0 0;
  color: var(--rh-muted);
  font-size: clamp(1rem, 1.6cqi, 1.125rem);
  line-height: 1.55;
  text-wrap: balance;
}

.reveal-hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}

.reveal-hero__btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 48px;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 999px;
  color: inherit;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.reveal-hero__btn--primary {
  background: var(--rh-fg);
  color: var(--rh-bg);
}

.reveal-hero__btn--primary:hover {
  background: var(--rh-accent);
  color: var(--cg-ink, #121210);
}

.reveal-hero__btn--ghost {
  border-color: var(--rh-line);
}

.reveal-hero__btn--ghost:hover {
  border-color: var(--rh-fg);
}

.reveal-hero__btn:focus-visible {
  outline: 2px solid var(--cg-focus,var(--rh-fg));
  outline-offset: 3px;
}

.reveal-hero__arrow {
  transition: transform 0.25s;
}

.reveal-hero__btn:hover .reveal-hero__arrow {
  transform: translateX(3px);
}

/* the screenshot is laid out at full size, then scaled into its frame, so it opens up sharp */
.reveal-hero__frame {
  container-type: inline-size;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--rh-line);
  border-radius: var(--rh-r);
  background: var(--rh-surface);
  transform: translate(var(--rh-x), var(--rh-y)) scale(var(--rh-s));
  transform-origin: 0 0;
  will-change: transform;
}

.reveal-hero__frame > img,
.reveal-hero__frame > video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

/* the sample dashboard */
.reveal-hero__app {
  display: flex;
  height: 100%;
  font-size: 14px;
}

.reveal-hero__side {
  display: none;
  flex-direction: column;
  gap: 4px;
  width: 220px;
  padding: 24px 16px;
  border-right: 1px solid var(--rh-line);
}

@container (min-width: 720px) {
  .reveal-hero__side {
    display: flex;
  }
}

.reveal-hero__logo {
  width: 28px;
  height: 28px;
  margin: 0 0 22px 10px;
  border-radius: 8px;
  background: var(--rh-accent);
}

.reveal-hero__nav {
  padding: 9px 12px;
  border-radius: 10px;
  color: var(--rh-muted);
}

.reveal-hero__nav[data-on] {
  background: var(--rh-panel);
  color: var(--rh-fg);
}

.reveal-hero__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
  padding: clamp(18px, 3cqi, 32px);
}

.reveal-hero__top {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 18px;
}

.reveal-hero__search {
  flex: 1;
  max-width: 280px;
  margin-left: auto;
  padding: 9px 14px;
  border-radius: 10px;
  background: var(--rh-panel);
  color: var(--rh-muted);
  font-size: 13px;
}

.reveal-hero__avatar {
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #d98e6e;
}

.reveal-hero__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}

.reveal-hero__stat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px;
  border-radius: 14px;
  background: var(--rh-panel);
}

.reveal-hero__stat span {
  color: var(--rh-muted);
  font-size: 13px;
}

.reveal-hero__stat strong {
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.03em;
}

.reveal-hero__stat em {
  color: var(--rh-muted);
  font-size: 12px;
  font-style: normal;
}

.reveal-hero__chart {
  display: flex;
  flex: 1;
  align-items: flex-end;
  gap: 2%;
  min-height: 120px;
  padding: 22px;
  border-radius: 14px;
  background: var(--rh-panel);
}

.reveal-hero__chart i {
  flex: 1;
  border-radius: 6px 6px 2px 2px;
  background: var(--rh-line);
}

.reveal-hero__chart i[data-on] {
  background: var(--rh-accent);
}

.reveal-hero {background-image: var(--cg-decoration, radial-gradient(ellipse 70% 410px at 50% 490px,var(--rh-accent),transparent));}
`;export{e as default};