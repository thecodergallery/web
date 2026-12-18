var e=`.blog-grid {
  --bl-bg: var(--cg-bg, #121210);
  --bl-fg: var(--cg-fg, #ece8df);
  --bl-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --bl-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --bl-card: var(--cg-card, #1b1b18);
  container-type: inline-size;
  background: var(--bl-bg);
  color: var(--bl-fg);
}

.blog-grid[data-theme='light'] {
  --bl-bg: var(--cg-bg, #f9f6ef);
  --bl-fg: var(--cg-fg, #1d261f);
  --bl-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --bl-line: var(--cg-border, rgba(18, 18, 16, 0.12));
  --bl-card: var(--cg-card, #ffffff);
}

.blog-grid__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.blog-grid__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 28px;
}

.blog-grid__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--bl-muted);
}

.blog-grid__title {
  max-width: 12em;
  margin: 18px 0 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.blog-grid__text {
  max-width: 28em;
  margin: 16px 0 0;
  color: var(--bl-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.blog-grid__all {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--cg-accent-text,color-mix(in srgb,var(--bl-fg) 68%,var(--bl-accent)));
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.blog-grid__all span {
  transition: transform 0.25s;
}

.blog-grid__all:hover span {
  transform: translateX(5px);
}

.blog-grid__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: clamp(24px, 3cqi, 36px);
}

.blog-grid__pill {
  padding: 8px 16px;
  border: 1px solid var(--bl-line);
  border-radius: 999px;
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

.blog-grid__pill:hover {
  border-color: var(--bl-accent);
}

.blog-grid__pill[aria-pressed='true'] {
  border-color: var(--bl-accent);
  background: var(--bl-accent);
  color: var(--cg-ink, #121210);
}

.blog-grid__pill:focus-visible {
  outline: 2px solid var(--bl-fg);
  outline-offset: 2px;
}

.blog-grid__body {
  display: grid;
  gap: clamp(20px, 3cqi, 32px);
}

.blog-grid__feature,
.blog-grid__item {
  animation: blog-grid-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--n) * 60ms);
}

@keyframes blog-grid-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.blog-grid__feature {
  display: grid;
  gap: clamp(20px, 3cqi, 40px);
  padding: clamp(14px, 2cqi, 20px);
  border: 1px solid var(--bl-line);
  border-radius: 28px;
  background: var(--bl-card);
  color: inherit;
  text-decoration: none;
}

.blog-grid__feature-body {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
  padding: 4px 6px 10px;
}

.blog-grid__feature-title {
  margin: 0;
  font-size: clamp(1.6rem, 3.6cqi, 2.6rem);
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.blog-grid__excerpt {
  max-width: 32em;
  margin: 0;
  color: var(--bl-muted);
  font-size: 16px;
  line-height: 1.55;
}

.blog-grid__author {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
}

.blog-grid__author i {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--t);
  color: var(--cg-ink, #121210);
  font-size: 11px;
  font-style: normal;
  font-weight: 700;
}

.blog-grid__cover {
  position: relative;
  aspect-ratio: 16 / 10;
  border-radius: 18px;
  background: var(--t);
  overflow: hidden;
}

.blog-grid__image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.blog-grid__art {
  position: absolute;
  inset: 0;
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.blog-grid__feature:hover .blog-grid__art,
.blog-grid__card:hover .blog-grid__art,
.blog-grid__feature:hover .blog-grid__image,
.blog-grid__card:hover .blog-grid__image {
  transform: scale(1.05);
}

.blog-grid__art b {
  position: absolute;
  left: 7%;
  bottom: 2%;
  color: var(--cg-ink, #121210);
  font-size: clamp(64px, 14cqi, 150px);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.06em;
  opacity: 0.85;
}

.blog-grid__art i {
  position: absolute;
  background: var(--cg-ink, #121210);
  opacity: 0.12;
}

.blog-grid__art[data-shape='circle'] i:nth-child(1) {
  width: 56%;
  aspect-ratio: 1;
  right: -10%;
  top: -18%;
  border-radius: 50%;
}

.blog-grid__art[data-shape='circle'] i:nth-child(2) {
  width: 22%;
  aspect-ratio: 1;
  right: 30%;
  bottom: 14%;
  border-radius: 50%;
  opacity: 0.2;
}

.blog-grid__art[data-shape='arch'] i:nth-child(1) {
  width: 40%;
  height: 80%;
  right: 10%;
  bottom: 0;
  border-radius: 999px 999px 0 0;
}

.blog-grid__art[data-shape='arch'] i:nth-child(2) {
  width: 20%;
  height: 46%;
  right: 20%;
  bottom: 0;
  border-radius: 999px 999px 0 0;
  opacity: 0.2;
}

.blog-grid__art[data-shape='stripes'] i {
  left: 0;
  right: 0;
  height: 9%;
}

.blog-grid__art[data-shape='stripes'] i:nth-child(1) {
  top: 14%;
}

.blog-grid__art[data-shape='stripes'] i:nth-child(2) {
  top: 32%;
}

.blog-grid__art[data-shape='stripes'] i:nth-child(3) {
  top: 50%;
}

.blog-grid__art[data-shape='grid'] i {
  width: 18%;
  aspect-ratio: 1;
  border-radius: 22%;
}

.blog-grid__art[data-shape='grid'] i:nth-child(1) {
  right: 8%;
  top: 12%;
}

.blog-grid__art[data-shape='grid'] i:nth-child(2) {
  right: 30%;
  top: 12%;
  opacity: 0.2;
}

.blog-grid__art[data-shape='grid'] i:nth-child(3) {
  right: 8%;
  top: 46%;
  opacity: 0.2;
}

.blog-grid__art[data-shape='half'] i:nth-child(1) {
  width: 70%;
  aspect-ratio: 1;
  right: -20%;
  bottom: -35%;
  border-radius: 50%;
}

.blog-grid__art[data-shape='half'] i:nth-child(2) {
  width: 46%;
  aspect-ratio: 1;
  right: -8%;
  bottom: -23%;
  border-radius: 50%;
  opacity: 0.18;
}

.blog-grid__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 14px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--bl-muted);
}

.blog-grid__cat {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--bl-fg);
}

.blog-grid__cat::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--t);
}

.blog-grid__list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(20px, 3cqi, 32px);
  margin: 0;
  padding: 0;
  list-style: none;
}

.blog-grid__card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  height: 100%;
  color: inherit;
  text-decoration: none;
}

.blog-grid__card-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.02em;
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor));
  background-repeat: no-repeat;
  background-position: 0 100%;
  background-size: 0 1px;
  transition: background-size 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.blog-grid__card:hover .blog-grid__card-title {
  background-size: 100% 1px;
}

.blog-grid__read {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  color: var(--cg-accent-text,color-mix(in srgb,var(--bl-fg) 68%,var(--bl-accent)));
  font-size: 14px;
  font-weight: 600;
}

.blog-grid__read span {
  transition: transform 0.25s;
}

.blog-grid__card:hover .blog-grid__read span {
  transform: translateX(5px);
}

.blog-grid__feature:focus-visible,
.blog-grid__card:focus-visible {
  outline: 2px solid var(--cg-focus,var(--bl-fg));
  outline-offset: 4px;
  border-radius: 18px;
}

@container (min-width: 640px) {
  .blog-grid__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (min-width: 900px) {
  .blog-grid__feature {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  }

  .blog-grid__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .blog-grid__feature,
  .blog-grid__item {
    animation: none;
  }

  .blog-grid__art,
  .blog-grid__image,
  .blog-grid__card-title {
    transition: none;
  }
}

.blog-grid h2, .blog-grid h3 {font-family: Georgia,serif; font-weight: 500; line-height: 1.05;}
.blog-grid h2 {letter-spacing: -.055em;}
`;export{e as default};