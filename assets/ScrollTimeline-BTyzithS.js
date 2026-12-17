var e=`.scroll-timeline {\r
  --st-bg: var(--cg-bg, #14151f);\r
  --st-fg: var(--cg-fg, #f9f8ff);\r
  --st-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --st-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --st-card: var(--cg-card, #1a1a17);\r
  container-type: inline-size;\r
  background: var(--st-bg);\r
  color: var(--st-fg);\r
}\r
\r
.scroll-timeline[data-theme='light'] {\r
  --st-bg: var(--cg-bg, #f4f1ea);\r
  --st-fg: var(--cg-fg, #121210);\r
  --st-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --st-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --st-card: var(--cg-card, #fbfaf6);\r
}\r
\r
.scroll-timeline__inner {\r
  max-width: 1080px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.scroll-timeline__head {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  max-width: 680px;\r
  margin: 0 auto;\r
  text-align: center;\r
}\r
\r
.scroll-timeline__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--st-muted);\r
}\r
\r
.scroll-timeline__title {\r
  margin: 18px 0 0;\r
  font-size: clamp(2rem, 5cqi, 3.5rem);\r
  font-weight: 600;\r
  line-height: 1.02;\r
  letter-spacing: -0.035em;\r
  text-wrap: balance;\r
}\r
\r
.scroll-timeline__text {\r
  margin: 16px 0 0;\r
  color: var(--st-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
/* phones: the line on the left, steps to its right */\r
.scroll-timeline__list {\r
  --st-x: 11px; /* where the line runs */\r
  --st-p: 0;\r
  position: relative;\r
  display: grid;\r
  gap: clamp(28px, 4cqi, 44px);\r
  margin: clamp(48px, 7cqi, 88px) 0 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.scroll-timeline__rail {\r
  position: absolute;\r
  top: 0;\r
  bottom: 0;\r
  left: var(--st-x);\r
  width: 2px;\r
  margin-left: -1px;\r
  border-radius: 2px;\r
  background: var(--st-line);\r
}\r
\r
.scroll-timeline__rail i {\r
  position: absolute;\r
  inset: 0;\r
  border-radius: 2px;\r
  background: var(--st-accent);\r
  transform: scaleY(var(--st-p));\r
  transform-origin: top;\r
}\r
\r
.scroll-timeline__entry {\r
  position: relative;\r
  padding-left: calc(var(--st-x) + 28px);\r
}\r
\r
.scroll-timeline__dot {\r
  position: absolute;\r
  top: 26px;\r
  left: var(--st-x);\r
  width: 14px;\r
  height: 14px;\r
  margin: -7px 0 0 -7px;\r
  border: 2px solid var(--st-line);\r
  border-radius: 50%;\r
  background: var(--st-bg);\r
  transition:\r
    background-color 0.35s,\r
    border-color 0.35s,\r
    transform 0.35s cubic-bezier(0.3, 0.7, 0.4, 1.5);\r
}\r
\r
.scroll-timeline__entry[data-on] .scroll-timeline__dot {\r
  border-color: var(--st-accent);\r
  background: var(--st-accent);\r
  transform: scale(1.2);\r
}\r
\r
.scroll-timeline__card {\r
  padding: 20px 24px 22px;\r
  border: 1px solid var(--st-line);\r
  border-radius: 20px;\r
  background: var(--st-card);\r
  opacity:1;\r
  transform: translateY(10px);\r
  transition:\r
    opacity 0.5s,\r
    transform 0.6s cubic-bezier(0.3, 0.7, 0.2, 1),\r
    border-color 0.4s;\r
}\r
\r
.scroll-timeline__entry[data-on] .scroll-timeline__card {\r
  opacity: 1;\r
  transform: none;\r
}\r
\r
.scroll-timeline__entry:last-child[data-on] .scroll-timeline__card {\r
  border-color: var(--st-accent);\r
}\r
\r
.scroll-timeline__date {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.08em;\r
  text-transform: uppercase;\r
  color: var(--st-muted);\r
}\r
\r
.scroll-timeline__entry[data-on] .scroll-timeline__date {\r
  color: var(--cg-accent-text,color-mix(in srgb,var(--st-fg) 68%,var(--st-accent)));\r
}\r
\r
.scroll-timeline__entry-title {\r
  margin: 8px 0 0;\r
  font-size: 1.25rem;\r
  font-weight: 600;\r
  letter-spacing: -0.015em;\r
}\r
\r
.scroll-timeline__entry-text {\r
  margin: 8px 0 0;\r
  color: var(--st-muted);\r
  font-size: 0.9375rem;\r
  line-height: 1.55;\r
}\r
\r
/* wide: the line in the middle, steps on either side */\r
@container (min-width: 760px) {\r
  .scroll-timeline__list {\r
    --st-x: 50%;\r
  }\r
  .scroll-timeline__entry {\r
    width: 50%;\r
    padding: 0 44px 0 0;\r
  }\r
  .scroll-timeline__entry[data-side='right'] {\r
    margin-left: 50%;\r
    padding: 0 0 0 44px;\r
  }\r
  .scroll-timeline__dot {\r
    left: 100%;\r
  }\r
  .scroll-timeline__entry[data-side='right'] .scroll-timeline__dot {\r
    left: 0;\r
  }\r
  .scroll-timeline__entry[data-side='left'] .scroll-timeline__card {\r
    text-align: right;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .scroll-timeline__card,\r
  .scroll-timeline__dot {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};