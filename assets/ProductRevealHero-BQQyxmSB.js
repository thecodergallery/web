var e=`.reveal-hero {\r
  --rh-bg: var(--cg-bg, #121210);\r
  --rh-fg: var(--cg-fg, #ece8df);\r
  --rh-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --rh-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --rh-surface: #1b1b18;\r
  --rh-panel: var(--cg-card, #23231f);\r
  position: relative;\r
  height: 300svh;\r
  background: var(--rh-bg);\r
  color: var(--rh-fg);\r
}\r
\r
.reveal-hero[data-theme='light'] {\r
  --rh-bg: var(--cg-bg, #eef1ff);\r
  --rh-fg: var(--cg-fg, #232343);\r
  --rh-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --rh-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --rh-surface: #ffffff;\r
  --rh-panel: var(--cg-card, #f0ece3);\r
}\r
\r
.reveal-hero__stage {\r
  --rh-x: 7%;\r
  --rh-y: 62%;\r
  --rh-s: 0.86;\r
  --rh-r: 20px;\r
  --rh-fade: 1;\r
  --rh-lift: 0px;\r
  container-type: inline-size;\r
  position: sticky;\r
  top: 0;\r
  height: 100svh;\r
  overflow: hidden;\r
}\r
\r
.reveal-hero__copy {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  max-width: 900px;\r
  margin: 0 auto;\r
  padding: clamp(48px, 8cqi, 104px) clamp(20px, 6cqi, 48px) 0;\r
  text-align: center;\r
  opacity: var(--rh-fade);\r
  transform: translateY(var(--rh-lift));\r
}\r
\r
.reveal-hero__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 6px 14px 6px 10px;\r
  border: 1px solid var(--rh-line);\r
  border-radius: 999px;\r
  color: var(--rh-muted);\r
  font-size: 13px;\r
  line-height: 1.4;\r
}\r
\r
.reveal-hero__dot {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--rh-accent);\r
}\r
\r
.reveal-hero__title {\r
  margin: 22px 0 0;\r
  font-size: clamp(2.25rem, 6.6cqi, 4.75rem);\r
  font-weight: 600;\r
  line-height: 0.98;\r
  letter-spacing: -0.04em;\r
  text-wrap: balance;\r
}\r
\r
.reveal-hero__text {\r
  max-width: 30em;\r
  margin: 18px 0 0;\r
  color: var(--rh-muted);\r
  font-size: clamp(1rem, 1.6cqi, 1.125rem);\r
  line-height: 1.55;\r
  text-wrap: balance;\r
}\r
\r
.reveal-hero__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: center;\r
  gap: 12px;\r
  margin-top: 28px;\r
}\r
\r
.reveal-hero__btn {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 48px;\r
  padding: 0 22px;\r
  border: 1px solid transparent;\r
  border-radius: 999px;\r
  color: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  text-decoration: none;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s,\r
    color 0.2s;\r
}\r
\r
.reveal-hero__btn--primary {\r
  background: var(--rh-fg);\r
  color: var(--rh-bg);\r
}\r
\r
.reveal-hero__btn--primary:hover {\r
  background: var(--rh-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.reveal-hero__btn--ghost {\r
  border-color: var(--rh-line);\r
}\r
\r
.reveal-hero__btn--ghost:hover {\r
  border-color: var(--rh-fg);\r
}\r
\r
.reveal-hero__btn:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--rh-fg));\r
  outline-offset: 3px;\r
}\r
\r
.reveal-hero__arrow {\r
  transition: transform 0.25s;\r
}\r
\r
.reveal-hero__btn:hover .reveal-hero__arrow {\r
  transform: translateX(3px);\r
}\r
\r
/* the screenshot is laid out at full size, then scaled into its frame, so it opens up sharp */\r
.reveal-hero__frame {\r
  container-type: inline-size;\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  width: 100%;\r
  height: 100%;\r
  overflow: hidden;\r
  border: 1px solid var(--rh-line);\r
  border-radius: var(--rh-r);\r
  background: var(--rh-surface);\r
  transform: translate(var(--rh-x), var(--rh-y)) scale(var(--rh-s));\r
  transform-origin: 0 0;\r
  will-change: transform;\r
}\r
\r
.reveal-hero__frame > img,\r
.reveal-hero__frame > video {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
  object-position: top;\r
}\r
\r
/* the sample dashboard */\r
.reveal-hero__app {\r
  display: flex;\r
  height: 100%;\r
  font-size: 14px;\r
}\r
\r
.reveal-hero__side {\r
  display: none;\r
  flex-direction: column;\r
  gap: 4px;\r
  width: 220px;\r
  padding: 24px 16px;\r
  border-right: 1px solid var(--rh-line);\r
}\r
\r
@container (min-width: 720px) {\r
  .reveal-hero__side {\r
    display: flex;\r
  }\r
}\r
\r
.reveal-hero__logo {\r
  width: 28px;\r
  height: 28px;\r
  margin: 0 0 22px 10px;\r
  border-radius: 8px;\r
  background: var(--rh-accent);\r
}\r
\r
.reveal-hero__nav {\r
  padding: 9px 12px;\r
  border-radius: 10px;\r
  color: var(--rh-muted);\r
}\r
\r
.reveal-hero__nav[data-on] {\r
  background: var(--rh-panel);\r
  color: var(--rh-fg);\r
}\r
\r
.reveal-hero__main {\r
  display: flex;\r
  flex: 1;\r
  flex-direction: column;\r
  gap: 18px;\r
  min-width: 0;\r
  padding: clamp(18px, 3cqi, 32px);\r
}\r
\r
.reveal-hero__top {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  font-size: 18px;\r
}\r
\r
.reveal-hero__search {\r
  flex: 1;\r
  max-width: 280px;\r
  margin-left: auto;\r
  padding: 9px 14px;\r
  border-radius: 10px;\r
  background: var(--rh-panel);\r
  color: var(--rh-muted);\r
  font-size: 13px;\r
}\r
\r
.reveal-hero__avatar {\r
  flex: none;\r
  width: 34px;\r
  height: 34px;\r
  border-radius: 50%;\r
  background: #d98e6e;\r
}\r
\r
.reveal-hero__stats {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\r
  gap: 14px;\r
}\r
\r
.reveal-hero__stat {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 6px;\r
  padding: 18px;\r
  border-radius: 14px;\r
  background: var(--rh-panel);\r
}\r
\r
.reveal-hero__stat span {\r
  color: var(--rh-muted);\r
  font-size: 13px;\r
}\r
\r
.reveal-hero__stat strong {\r
  font-size: 28px;\r
  font-weight: 600;\r
  letter-spacing: -0.03em;\r
}\r
\r
.reveal-hero__stat em {\r
  color: var(--rh-muted);\r
  font-size: 12px;\r
  font-style: normal;\r
}\r
\r
.reveal-hero__chart {\r
  display: flex;\r
  flex: 1;\r
  align-items: flex-end;\r
  gap: 2%;\r
  min-height: 120px;\r
  padding: 22px;\r
  border-radius: 14px;\r
  background: var(--rh-panel);\r
}\r
\r
.reveal-hero__chart i {\r
  flex: 1;\r
  border-radius: 6px 6px 2px 2px;\r
  background: var(--rh-line);\r
}\r
\r
.reveal-hero__chart i[data-on] {\r
  background: var(--rh-accent);\r
}\r
\r
.reveal-hero {background-image: var(--cg-decoration, radial-gradient(ellipse 70% 410px at 50% 490px,var(--rh-accent),transparent));}\r
`;export{e as default};