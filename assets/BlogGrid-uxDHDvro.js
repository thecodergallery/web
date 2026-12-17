var e=`.blog-grid {\r
  --bl-bg: var(--cg-bg, #121210);\r
  --bl-fg: var(--cg-fg, #ece8df);\r
  --bl-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --bl-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --bl-card: var(--cg-card, #1b1b18);\r
  container-type: inline-size;\r
  background: var(--bl-bg);\r
  color: var(--bl-fg);\r
}\r
\r
.blog-grid[data-theme='light'] {\r
  --bl-bg: var(--cg-bg, #f9f6ef);\r
  --bl-fg: var(--cg-fg, #1d261f);\r
  --bl-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --bl-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --bl-card: var(--cg-card, #ffffff);\r
}\r
\r
.blog-grid__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.blog-grid__head {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 20px;\r
  margin-bottom: 28px;\r
}\r
\r
.blog-grid__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--bl-muted);\r
}\r
\r
.blog-grid__title {\r
  max-width: 12em;\r
  margin: 18px 0 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.blog-grid__text {\r
  max-width: 28em;\r
  margin: 16px 0 0;\r
  color: var(--bl-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.blog-grid__all {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  color: var(--cg-accent-text,color-mix(in srgb,var(--bl-fg) 68%,var(--bl-accent)));\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
}\r
\r
.blog-grid__all span {\r
  transition: transform 0.25s;\r
}\r
\r
.blog-grid__all:hover span {\r
  transform: translateX(5px);\r
}\r
\r
.blog-grid__filters {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  margin-bottom: clamp(24px, 3cqi, 36px);\r
}\r
\r
.blog-grid__pill {\r
  padding: 8px 16px;\r
  border: 1px solid var(--bl-line);\r
  border-radius: 999px;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 14px;\r
  cursor: pointer;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.blog-grid__pill:hover {\r
  border-color: var(--bl-accent);\r
}\r
\r
.blog-grid__pill[aria-pressed='true'] {\r
  border-color: var(--bl-accent);\r
  background: var(--bl-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.blog-grid__pill:focus-visible {\r
  outline: 2px solid var(--bl-fg);\r
  outline-offset: 2px;\r
}\r
\r
.blog-grid__body {\r
  display: grid;\r
  gap: clamp(20px, 3cqi, 32px);\r
}\r
\r
.blog-grid__feature,\r
.blog-grid__item {\r
  animation: blog-grid-in 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;\r
  animation-delay: calc(var(--n) * 60ms);\r
}\r
\r
@keyframes blog-grid-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(14px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.blog-grid__feature {\r
  display: grid;\r
  gap: clamp(20px, 3cqi, 40px);\r
  padding: clamp(14px, 2cqi, 20px);\r
  border: 1px solid var(--bl-line);\r
  border-radius: 28px;\r
  background: var(--bl-card);\r
  color: inherit;\r
  text-decoration: none;\r
}\r
\r
.blog-grid__feature-body {\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: center;\r
  gap: 16px;\r
  padding: 4px 6px 10px;\r
}\r
\r
.blog-grid__feature-title {\r
  margin: 0;\r
  font-size: clamp(1.6rem, 3.6cqi, 2.6rem);\r
  font-weight: 600;\r
  line-height: 1.05;\r
  letter-spacing: -0.035em;\r
}\r
\r
.blog-grid__excerpt {\r
  max-width: 32em;\r
  margin: 0;\r
  color: var(--bl-muted);\r
  font-size: 16px;\r
  line-height: 1.55;\r
}\r
\r
.blog-grid__author {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-size: 14px;\r
}\r
\r
.blog-grid__author i {\r
  display: grid;\r
  place-items: center;\r
  width: 30px;\r
  height: 30px;\r
  border-radius: 50%;\r
  background: var(--t);\r
  color: var(--cg-ink, #121210);\r
  font-size: 11px;\r
  font-style: normal;\r
  font-weight: 700;\r
}\r
\r
.blog-grid__cover {\r
  position: relative;\r
  aspect-ratio: 16 / 10;\r
  border-radius: 18px;\r
  background: var(--t);\r
  overflow: hidden;\r
}\r
\r
.blog-grid__image {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.blog-grid__art {\r
  position: absolute;\r
  inset: 0;\r
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.blog-grid__feature:hover .blog-grid__art,\r
.blog-grid__card:hover .blog-grid__art,\r
.blog-grid__feature:hover .blog-grid__image,\r
.blog-grid__card:hover .blog-grid__image {\r
  transform: scale(1.05);\r
}\r
\r
.blog-grid__art b {\r
  position: absolute;\r
  left: 7%;\r
  bottom: 2%;\r
  color: var(--cg-ink, #121210);\r
  font-size: clamp(64px, 14cqi, 150px);\r
  font-weight: 700;\r
  line-height: 1;\r
  letter-spacing: -0.06em;\r
  opacity: 0.85;\r
}\r
\r
.blog-grid__art i {\r
  position: absolute;\r
  background: var(--cg-ink, #121210);\r
  opacity: 0.12;\r
}\r
\r
.blog-grid__art[data-shape='circle'] i:nth-child(1) {\r
  width: 56%;\r
  aspect-ratio: 1;\r
  right: -10%;\r
  top: -18%;\r
  border-radius: 50%;\r
}\r
\r
.blog-grid__art[data-shape='circle'] i:nth-child(2) {\r
  width: 22%;\r
  aspect-ratio: 1;\r
  right: 30%;\r
  bottom: 14%;\r
  border-radius: 50%;\r
  opacity: 0.2;\r
}\r
\r
.blog-grid__art[data-shape='arch'] i:nth-child(1) {\r
  width: 40%;\r
  height: 80%;\r
  right: 10%;\r
  bottom: 0;\r
  border-radius: 999px 999px 0 0;\r
}\r
\r
.blog-grid__art[data-shape='arch'] i:nth-child(2) {\r
  width: 20%;\r
  height: 46%;\r
  right: 20%;\r
  bottom: 0;\r
  border-radius: 999px 999px 0 0;\r
  opacity: 0.2;\r
}\r
\r
.blog-grid__art[data-shape='stripes'] i {\r
  left: 0;\r
  right: 0;\r
  height: 9%;\r
}\r
\r
.blog-grid__art[data-shape='stripes'] i:nth-child(1) {\r
  top: 14%;\r
}\r
\r
.blog-grid__art[data-shape='stripes'] i:nth-child(2) {\r
  top: 32%;\r
}\r
\r
.blog-grid__art[data-shape='stripes'] i:nth-child(3) {\r
  top: 50%;\r
}\r
\r
.blog-grid__art[data-shape='grid'] i {\r
  width: 18%;\r
  aspect-ratio: 1;\r
  border-radius: 22%;\r
}\r
\r
.blog-grid__art[data-shape='grid'] i:nth-child(1) {\r
  right: 8%;\r
  top: 12%;\r
}\r
\r
.blog-grid__art[data-shape='grid'] i:nth-child(2) {\r
  right: 30%;\r
  top: 12%;\r
  opacity: 0.2;\r
}\r
\r
.blog-grid__art[data-shape='grid'] i:nth-child(3) {\r
  right: 8%;\r
  top: 46%;\r
  opacity: 0.2;\r
}\r
\r
.blog-grid__art[data-shape='half'] i:nth-child(1) {\r
  width: 70%;\r
  aspect-ratio: 1;\r
  right: -20%;\r
  bottom: -35%;\r
  border-radius: 50%;\r
}\r
\r
.blog-grid__art[data-shape='half'] i:nth-child(2) {\r
  width: 46%;\r
  aspect-ratio: 1;\r
  right: -8%;\r
  bottom: -23%;\r
  border-radius: 50%;\r
  opacity: 0.18;\r
}\r
\r
.blog-grid__meta {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 6px 14px;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  letter-spacing: 0.1em;\r
  text-transform: uppercase;\r
  color: var(--bl-muted);\r
}\r
\r
.blog-grid__cat {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 7px;\r
  color: var(--bl-fg);\r
}\r
\r
.blog-grid__cat::before {\r
  content: '';\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: var(--t);\r
}\r
\r
.blog-grid__list {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: clamp(20px, 3cqi, 32px);\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.blog-grid__card {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 14px;\r
  height: 100%;\r
  color: inherit;\r
  text-decoration: none;\r
}\r
\r
.blog-grid__card-title {\r
  margin: 0;\r
  font-size: 20px;\r
  font-weight: 600;\r
  line-height: 1.25;\r
  letter-spacing: -0.02em;\r
  background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor));\r
  background-repeat: no-repeat;\r
  background-position: 0 100%;\r
  background-size: 0 1px;\r
  transition: background-size 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.blog-grid__card:hover .blog-grid__card-title {\r
  background-size: 100% 1px;\r
}\r
\r
.blog-grid__read {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  margin-top: auto;\r
  color: var(--cg-accent-text,color-mix(in srgb,var(--bl-fg) 68%,var(--bl-accent)));\r
  font-size: 14px;\r
  font-weight: 600;\r
}\r
\r
.blog-grid__read span {\r
  transition: transform 0.25s;\r
}\r
\r
.blog-grid__card:hover .blog-grid__read span {\r
  transform: translateX(5px);\r
}\r
\r
.blog-grid__feature:focus-visible,\r
.blog-grid__card:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--bl-fg));\r
  outline-offset: 4px;\r
  border-radius: 18px;\r
}\r
\r
@container (min-width: 640px) {\r
  .blog-grid__list {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
}\r
\r
@container (min-width: 900px) {\r
  .blog-grid__feature {\r
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);\r
  }\r
\r
  .blog-grid__list {\r
    grid-template-columns: repeat(3, minmax(0, 1fr));\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .blog-grid__feature,\r
  .blog-grid__item {\r
    animation: none;\r
  }\r
\r
  .blog-grid__art,\r
  .blog-grid__image,\r
  .blog-grid__card-title {\r
    transition: none;\r
  }\r
}\r
\r
.blog-grid h2, .blog-grid h3 {font-family: Georgia,serif; font-weight: 500; line-height: 1.05;}\r
.blog-grid h2 {letter-spacing: -.055em;}\r
`;export{e as default};