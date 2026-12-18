var e=`.case-showcase {\r
  --csh-bg: var(--cg-bg, #131514);\r
  --csh-fg: var(--cg-fg, #f4f8f6);\r
  --csh-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --csh-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --csh-card: var(--cg-card, #1b1b18);\r
  container-type: inline-size;\r
  background: var(--csh-bg);\r
  color: var(--csh-fg);\r
}\r
\r
.case-showcase[data-theme='light'] {\r
  --csh-bg: var(--cg-bg, #f4f1ea);\r
  --csh-fg: var(--cg-fg, #121210);\r
  --csh-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --csh-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --csh-card: var(--cg-card, #ffffff);\r
}\r
\r
.case-showcase__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.case-showcase__head {\r
  display: grid;\r
  gap: 20px;\r
  margin-bottom: clamp(36px, 5cqi, 64px);\r
}\r
\r
.case-showcase__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--csh-muted);\r
}\r
\r
.case-showcase__title {\r
  max-width: 13em;\r
  margin: 18px 0 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.case-showcase__aside {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 18px;\r
}\r
\r
.case-showcase__text {\r
  max-width: 26em;\r
  margin: 0;\r
  color: var(--csh-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.case-showcase__all {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 10px 18px;\r
  border: 1px solid var(--csh-line);\r
  border-radius: 999px;\r
  color: inherit;\r
  font-size: 14px;\r
  font-weight: 500;\r
  text-decoration: none;\r
  transition:\r
    background-color 0.2s,\r
    border-color 0.2s;\r
}\r
\r
.case-showcase__all:hover {\r
  border-color: var(--csh-accent);\r
  background: var(--csh-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.case-showcase__list {\r
  display: grid;\r
  gap: clamp(20px, 3cqi, 32px);\r
}\r
\r
.case-showcase__card {\r
  display: grid;\r
  gap: clamp(24px, 4cqi, 48px);\r
  padding: clamp(20px, 3.4cqi, 40px);\r
  border: 1px solid var(--csh-line);\r
  border-radius: 28px;\r
  background: var(--csh-card);\r
}\r
\r
.case-showcase__info {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 18px;\r
  min-width: 0;\r
}\r
\r
.case-showcase__meta {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.1em;\r
  text-transform: uppercase;\r
  color: var(--csh-muted);\r
}\r
\r
.case-showcase__client {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 8px;\r
  color: var(--csh-fg);\r
}\r
\r
.case-showcase__client::before {\r
  content: '';\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--c);\r
}\r
\r
.case-showcase__card-title {\r
  margin: 0;\r
  font-size: clamp(1.6rem, 3.4cqi, 2.4rem);\r
  font-weight: 600;\r
  line-height: 1.05;\r
  letter-spacing: -0.035em;\r
}\r
\r
.case-showcase__summary {\r
  margin: 0;\r
  color: var(--csh-muted);\r
  font-size: 16px;\r
  line-height: 1.55;\r
}\r
\r
.case-showcase__tags {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.case-showcase__tag {\r
  padding: 6px 12px;\r
  border: 1px solid var(--csh-line);\r
  border-radius: 999px;\r
  font-size: 13px;\r
}\r
\r
.case-showcase__results {\r
  display: grid;\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
  gap: 16px;\r
  margin: 6px 0 0;\r
  padding-top: 18px;\r
  border-top: 1px solid var(--csh-line);\r
}\r
\r
.case-showcase__result {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  justify-content: flex-end;\r
  gap: 6px;\r
}\r
\r
.case-showcase__result-label {\r
  color: var(--csh-muted);\r
  font-size: 14px;\r
  line-height: 1.4;\r
}\r
\r
.case-showcase__result-value {\r
  margin: 0;\r
  font-size: clamp(2rem, 4.6cqi, 3.2rem);\r
  font-weight: 600;\r
  font-variant-numeric: tabular-nums;\r
  line-height: 1;\r
  letter-spacing: -0.05em;\r
  white-space: nowrap;\r
}\r
\r
.case-showcase__sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  overflow: hidden;\r
  clip-path: inset(50%);\r
  white-space: nowrap;\r
}\r
\r
.case-showcase__read {\r
  display: inline-flex;\r
  align-self: flex-start;\r
  align-items: center;\r
  gap: 10px;\r
  margin-top: auto;\r
  padding-top: 6px;\r
  color: var(--cg-accent-text,color-mix(in srgb,var(--csh-fg) 68%,var(--csh-accent)));\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
}\r
\r
.case-showcase__read-arrow {\r
  transition: transform 0.25s;\r
}\r
\r
.case-showcase__card:hover .case-showcase__read-arrow {\r
  transform: translateX(6px);\r
}\r
\r
.case-showcase__visual {\r
  display: grid;\r
  place-items: center;\r
  min-height: 260px;\r
  padding: clamp(16px, 3cqi, 36px);\r
  border-radius: 20px;\r
  background: var(--c);\r
  overflow: hidden;\r
}\r
\r
.case-showcase__image {\r
  display: block;\r
  width: 100%;\r
  height: auto;\r
  border-radius: 12px;\r
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);\r
}\r
\r
.case-showcase__browser {\r
  width: 100%;\r
  max-width: 520px;\r
  border-radius: 12px;\r
  background: #fbfaf7;\r
  color: var(--cg-ink, #121210);\r
  overflow: hidden;\r
  transform: translateY(24px) rotate(-1.5deg);\r
  opacity: 0;\r
  transition:\r
    transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),\r
    opacity 0.6s;\r
}\r
\r
.case-showcase__card[data-seen] .case-showcase__browser {\r
  transform: none;\r
  opacity: 1;\r
}\r
\r
.case-showcase__card:hover .case-showcase__browser,\r
.case-showcase__card:hover .case-showcase__image {\r
  transform: translateY(-6px) scale(1.015);\r
}\r
\r
.case-showcase__bar {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  padding: 10px 12px;\r
  background: var(--cg-paper, #ece8df);\r
}\r
\r
.case-showcase__bar i {\r
  width: 9px;\r
  height: 9px;\r
  border-radius: 50%;\r
  background: rgba(18, 18, 16, 0.18);\r
}\r
\r
.case-showcase__url {\r
  flex: 1;\r
  margin-left: 8px;\r
  padding: 3px 10px;\r
  border-radius: 999px;\r
  background: #fbfaf7;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  color: rgba(18,18,16,0.72);\r
}\r
\r
.case-showcase__page {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 18px;\r
  padding: 16px 18px 20px;\r
}\r
\r
.case-showcase__nav {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-size: 12px;\r
}\r
\r
.case-showcase__nav b {\r
  margin-right: auto;\r
  font-weight: 700;\r
  letter-spacing: -0.02em;\r
}\r
\r
.case-showcase__nav span {\r
  width: 34px;\r
  height: 6px;\r
  border-radius: 3px;\r
  background: rgba(18, 18, 16, 0.14);\r
}\r
\r
.case-showcase__hero {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
}\r
\r
.case-showcase__hero span {\r
  height: 14px;\r
  border-radius: 4px;\r
  background: var(--cg-ink, #121210);\r
}\r
\r
.case-showcase__hero span:nth-child(1) {\r
  width: 78%;\r
}\r
\r
.case-showcase__hero span:nth-child(2) {\r
  width: 56%;\r
}\r
\r
.case-showcase__hero span:nth-child(3) {\r
  width: 64%;\r
  height: 7px;\r
  margin-top: 4px;\r
  background: rgba(18, 18, 16, 0.16);\r
}\r
\r
.case-showcase__hero em {\r
  width: 88px;\r
  height: 24px;\r
  margin-top: 6px;\r
  border-radius: 999px;\r
  background: var(--c);\r
}\r
\r
.case-showcase__tiles {\r
  display: grid;\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
  gap: 8px;\r
}\r
\r
.case-showcase__tiles span {\r
  aspect-ratio: 4 / 3;\r
  border-radius: 8px;\r
  background: var(--c);\r
  opacity: 0.35;\r
}\r
\r
.case-showcase__tiles span:nth-child(2) {\r
  opacity: 0.6;\r
}\r
\r
@container (min-width: 760px) {\r
  .case-showcase__head {\r
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);\r
    align-items: end;\r
  }\r
\r
  .case-showcase__card {\r
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);\r
    min-height: 420px;\r
  }\r
\r
  .case-showcase[data-stack] .case-showcase__card {\r
    position: sticky;\r
    top: calc(24px + var(--i) * 14px);\r
  }\r
\r
  .case-showcase__visual {\r
    min-height: 0;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .case-showcase__browser,\r
  .case-showcase__image,\r
  .case-showcase__read-arrow {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};