var e=`.case-showcase {
  --csh-bg: var(--cg-bg, #131514);
  --csh-fg: var(--cg-fg, #f4f8f6);
  --csh-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --csh-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --csh-card: var(--cg-card, #1b1b18);
  container-type: inline-size;
  background: var(--csh-bg);
  color: var(--csh-fg);
}

.case-showcase[data-theme='light'] {
  --csh-bg: var(--cg-bg, #f4f1ea);
  --csh-fg: var(--cg-fg, #121210);
  --csh-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --csh-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --csh-card: var(--cg-card, #ffffff);
}

.case-showcase__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.case-showcase__head {
  display: grid;
  gap: 20px;
  margin-bottom: clamp(36px, 5cqi, 64px);
}

.case-showcase__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--csh-muted);
}

.case-showcase__title {
  max-width: 13em;
  margin: 18px 0 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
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
  border-radius: 999px;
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
  color: var(--cg-ink, #121210);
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
  border-radius: 28px;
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
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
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
  border-radius: 999px;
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
  font-size: clamp(2rem, 4.6cqi, 3.2rem);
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
  border-radius: 20px;
  background: var(--c);
  overflow: hidden;
}

.case-showcase__image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.case-showcase__browser {
  width: 100%;
  max-width: 520px;
  border-radius: 12px;
  background: #fbfaf7;
  color: var(--cg-ink, #121210);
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
  background: var(--cg-paper, #ece8df);
}

.case-showcase__bar i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: rgba(18, 18, 16, 0.18);
}

.case-showcase__url {
  flex: 1;
  margin-left: 8px;
  padding: 3px 10px;
  border-radius: 999px;
  background: #fbfaf7;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: rgba(18,18,16,0.72);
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
  font-size: 12px;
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
  background: rgba(18, 18, 16, 0.14);
}

.case-showcase__hero {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.case-showcase__hero span {
  height: 14px;
  border-radius: 4px;
  background: var(--cg-ink, #121210);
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
  background: rgba(18, 18, 16, 0.16);
}

.case-showcase__hero em {
  width: 88px;
  height: 24px;
  margin-top: 6px;
  border-radius: 999px;
  background: var(--c);
}

.case-showcase__tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.case-showcase__tiles span {
  aspect-ratio: 4 / 3;
  border-radius: 8px;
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
`;export{e as default};