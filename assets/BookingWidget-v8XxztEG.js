var e=`.booking-widget {\r
  --bk-bg: var(--cg-bg, #121210);\r
  --bk-fg: var(--cg-fg, #ece8df);\r
  --bk-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --bk-faint: rgba(236, 232, 223, 0.26);\r
  --bk-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --bk-card: var(--cg-card, #1b1b18);\r
  --bk-soft: rgba(236, 232, 223, 0.06);\r
  --bk-bad: #e0876a;\r
  container-type: inline-size;\r
  background: var(--bk-bg);\r
  color: var(--bk-fg);\r
}\r
\r
.booking-widget[data-theme='light'] {\r
  --bk-bg: var(--cg-bg, #def6f1);\r
  --bk-fg: var(--cg-fg, #123733);\r
  --bk-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --bk-faint: rgba(18, 18, 16, 0.26);\r
  --bk-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --bk-card: var(--cg-card, #ffffff);\r
  --bk-soft: rgba(18, 18, 16, 0.05);\r
  --bk-bad: #b5482a;\r
}\r
\r
.booking-widget__inner {\r
  display: grid;\r
  gap: clamp(36px, 5cqi, 64px);\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.booking-widget__intro {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 16px;\r
  min-width: 0;\r
}\r
\r
.booking-widget__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--bk-muted);\r
}\r
\r
.booking-widget__title {\r
  max-width: 11em;\r
  margin: 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.booking-widget__text {\r
  max-width: 28em;\r
  margin: 0;\r
  color: var(--bk-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.booking-widget__services {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
  width: 100%;\r
  max-width: 460px;\r
  margin-top: 12px;\r
}\r
\r
.booking-widget__service {\r
  display: grid;\r
  grid-template-columns: 20px minmax(0, 1fr) auto;\r
  align-items: center;\r
  gap: 14px;\r
  width: 100%;\r
  padding: 16px 18px;\r
  border: 1px solid var(--bk-line);\r
  border-radius: 16px;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
  transition:\r
    border-color 0.2s,\r
    background 0.2s;\r
}\r
\r
.booking-widget__service:hover:not(:disabled) {\r
  background: var(--bk-soft);\r
}\r
\r
.booking-widget__service[data-on] {\r
  border-color: var(--bk-accent);\r
  background: var(--bk-soft);\r
}\r
\r
.booking-widget__service:disabled {\r
  cursor: default;\r
}\r
\r
.booking-widget__service:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--bk-fg));\r
  outline-offset: 2px;\r
}\r
\r
.booking-widget__radio {\r
  position: relative;\r
  width: 20px;\r
  height: 20px;\r
  border: 1.5px solid var(--bk-faint);\r
  border-radius: 50%;\r
  transition: border-color 0.2s;\r
}\r
\r
.booking-widget__radio::after {\r
  content: '';\r
  position: absolute;\r
  inset: 4px;\r
  border-radius: 50%;\r
  background: var(--bk-accent);\r
  transform: scale(0);\r
  transition: transform 0.25s cubic-bezier(0.3, 1.6, 0.5, 1);\r
}\r
\r
.booking-widget__service[data-on] .booking-widget__radio {\r
  border-color: var(--bk-accent);\r
}\r
\r
.booking-widget__service[data-on] .booking-widget__radio::after {\r
  transform: scale(1);\r
}\r
\r
.booking-widget__service-name {\r
  font-size: 16px;\r
  font-weight: 500;\r
}\r
\r
.booking-widget__service-meta {\r
  color: var(--bk-muted);\r
  font-size: 14px;\r
  white-space: nowrap;\r
}\r
\r
.booking-widget__note {\r
  margin: 0 0 0 4px;\r
  color: var(--bk-muted);\r
  font-size: 13px;\r
}\r
\r
.booking-widget__card {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 16px;\r
  min-width: 0;\r
  padding: clamp(20px, 3.4cqi, 32px);\r
  border: 1px solid var(--bk-line);\r
  border-radius: 28px;\r
  background: var(--bk-card);\r
}\r
\r
.booking-widget__month {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
}\r
\r
.booking-widget__month-label {\r
  margin: 0;\r
  font-size: 18px;\r
  font-weight: 600;\r
  letter-spacing: -0.01em;\r
}\r
\r
.booking-widget__arrow {\r
  display: grid;\r
  place-items: center;\r
  width: 38px;\r
  height: 38px;\r
  border: 1px solid var(--bk-line);\r
  border-radius: 50%;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 16px;\r
  cursor: pointer;\r
  transition:\r
    background 0.2s,\r
    opacity 0.2s;\r
}\r
\r
.booking-widget__arrow:hover:not(:disabled) {\r
  background: var(--bk-soft);\r
}\r
\r
.booking-widget__arrow:disabled {\r
  opacity: 0.3;\r
  cursor: default;\r
}\r
\r
.booking-widget__arrow:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--bk-fg));\r
  outline-offset: 2px;\r
}\r
\r
.booking-widget__weekdays {\r
  display: grid;\r
  grid-template-columns: repeat(7, minmax(0, 1fr));\r
  color: var(--bk-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
  text-align: center;\r
}\r
\r
.booking-widget__days {\r
  display: grid;\r
  grid-template-columns: repeat(7, minmax(0, 1fr));\r
  gap: 4px;\r
  animation: booking-widget-fade 0.35s;\r
}\r
\r
@keyframes booking-widget-fade {\r
  from {\r
    opacity: 0;\r
    transform: translateY(6px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.booking-widget__day {\r
  position: relative;\r
  aspect-ratio: 1;\r
  max-height: 48px;\r
  border: 0;\r
  border-radius: 12px;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 15px;\r
  font-variant-numeric: tabular-nums;\r
  cursor: pointer;\r
  transition:\r
    background 0.2s,\r
    color 0.2s,\r
    transform 0.2s;\r
}\r
\r
.booking-widget__day:hover:not(:disabled) {\r
  background: var(--bk-soft);\r
}\r
\r
.booking-widget__day:disabled {\r
  color: var(--bk-faint);\r
  cursor: default;\r
}\r
\r
.booking-widget__day[data-today]::after {\r
  content: '';\r
  position: absolute;\r
  bottom: 6px;\r
  left: 50%;\r
  width: 4px;\r
  height: 4px;\r
  margin-left: -2px;\r
  border-radius: 50%;\r
  background: var(--bk-accent);\r
}\r
\r
.booking-widget__day[data-on] {\r
  background: var(--bk-accent);\r
  color: var(--cg-ink, #121210);\r
  font-weight: 600;\r
  transform: scale(1.04);\r
}\r
\r
.booking-widget__day[data-on]::after {\r
  background: var(--cg-ink, #121210);\r
}\r
\r
.booking-widget__day:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--bk-fg));\r
  outline-offset: 1px;\r
}\r
\r
.booking-widget__blank {\r
  aspect-ratio: 1;\r
  max-height: 48px;\r
}\r
\r
.booking-widget__times {\r
  min-height: 112px;\r
  padding-top: 16px;\r
  border-top: 1px solid var(--bk-line);\r
}\r
\r
.booking-widget__times-label {\r
  margin: 0 0 12px;\r
  color: var(--bk-muted);\r
  font-size: 14px;\r
}\r
\r
.booking-widget__hint {\r
  margin: 0;\r
  padding-top: 28px;\r
  color: var(--bk-muted);\r
  font-size: 14px;\r
  text-align: center;\r
}\r
\r
.booking-widget__slots {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));\r
  gap: 8px;\r
}\r
\r
.booking-widget__slot {\r
  padding: 10px 8px;\r
  border: 1px solid var(--bk-line);\r
  border-radius: 12px;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 14px;\r
  font-variant-numeric: tabular-nums;\r
  white-space: nowrap;\r
  cursor: pointer;\r
  animation: booking-widget-fade 0.35s backwards;\r
  animation-delay: calc(var(--bk-i) * 30ms);\r
  transition:\r
    border-color 0.2s,\r
    background 0.2s,\r
    color 0.2s;\r
}\r
\r
.booking-widget__slot:hover:not(:disabled) {\r
  border-color: var(--bk-accent);\r
}\r
\r
.booking-widget__slot:disabled {\r
  color: var(--bk-faint);\r
  text-decoration: line-through;\r
  cursor: default;\r
}\r
\r
.booking-widget__slot[data-on] {\r
  border-color: var(--bk-accent);\r
  background: var(--bk-accent);\r
  color: var(--cg-ink, #121210);\r
  font-weight: 600;\r
}\r
\r
.booking-widget__slot:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--bk-fg));\r
  outline-offset: 2px;\r
}\r
\r
.booking-widget__footer {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 14px;\r
  padding-top: 16px;\r
  border-top: 1px solid var(--bk-line);\r
}\r
\r
.booking-widget__pick {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 2px;\r
  min-width: 0;\r
  margin: 0;\r
  color: var(--bk-muted);\r
  font-size: 14px;\r
}\r
\r
.booking-widget__pick strong {\r
  color: var(--bk-fg);\r
  font-weight: 600;\r
}\r
\r
.booking-widget__error {\r
  color: var(--bk-bad);\r
}\r
\r
.booking-widget__book {\r
  padding: 14px 22px;\r
  border: 0;\r
  border-radius: 999px;\r
  background: var(--bk-accent);\r
  color: var(--cg-ink, #121210);\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 600;\r
  cursor: pointer;\r
  transition:\r
    transform 0.2s,\r
    opacity 0.2s;\r
}\r
\r
.booking-widget__book:hover:not(:disabled) {\r
  transform: translateY(-1px);\r
}\r
\r
.booking-widget__book:disabled {\r
  opacity: 0.35;\r
  cursor: default;\r
}\r
\r
.booking-widget__book[data-sending] {\r
  cursor: progress;\r
  animation: booking-widget-pulse 0.9s infinite alternate;\r
}\r
\r
@keyframes booking-widget-pulse {\r
  to {\r
    opacity: 0.6;\r
  }\r
}\r
\r
.booking-widget__book:focus-visible {\r
  outline: 2px solid var(--bk-fg);\r
  outline-offset: 3px;\r
}\r
\r
.booking-widget__done {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  gap: 14px;\r
  padding: 24px 4px;\r
  text-align: center;\r
  animation: booking-widget-fade 0.45s;\r
}\r
\r
.booking-widget__done-icon {\r
  width: 64px;\r
  height: 64px;\r
  fill: none;\r
  stroke: var(--bk-accent);\r
  stroke-width: 2.5;\r
  stroke-linecap: round;\r
  stroke-linejoin: round;\r
}\r
\r
.booking-widget__done-icon circle {\r
  stroke-dasharray: 151;\r
  stroke-dashoffset: 151;\r
  animation: booking-widget-draw 0.6s 0.1s forwards;\r
}\r
\r
.booking-widget__done-icon path {\r
  stroke-dasharray: 36;\r
  stroke-dashoffset: 36;\r
  animation: booking-widget-draw 0.35s 0.6s forwards;\r
}\r
\r
@keyframes booking-widget-draw {\r
  to {\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
.booking-widget__done-title {\r
  margin: 0;\r
  font-size: 26px;\r
  font-weight: 600;\r
  letter-spacing: -0.02em;\r
}\r
\r
.booking-widget__summary {\r
  display: flex;\r
  flex-direction: column;\r
  width: 100%;\r
  max-width: 380px;\r
  margin: 4px 0 0;\r
  text-align: left;\r
}\r
\r
.booking-widget__summary-row {\r
  display: flex;\r
  justify-content: space-between;\r
  gap: 16px;\r
  padding: 12px 0;\r
  border-top: 1px solid var(--bk-line);\r
  font-size: 15px;\r
}\r
\r
.booking-widget__summary-row dt {\r
  color: var(--bk-muted);\r
}\r
\r
.booking-widget__summary-row dd {\r
  margin: 0;\r
  font-weight: 500;\r
  text-align: right;\r
}\r
\r
.booking-widget__ghost {\r
  margin-top: 6px;\r
  padding: 12px 20px;\r
  border: 1px solid var(--bk-line);\r
  border-radius: 999px;\r
  background: transparent;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 14px;\r
  cursor: pointer;\r
}\r
\r
.booking-widget__ghost:hover {\r
  background: var(--bk-soft);\r
}\r
\r
.booking-widget__ghost:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--bk-fg));\r
  outline-offset: 2px;\r
}\r
\r
@container (min-width: 820px) {\r
  .booking-widget__inner {\r
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);\r
    align-items: start;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .booking-widget__days,\r
  .booking-widget__slot,\r
  .booking-widget__done,\r
  .booking-widget__book[data-sending] {\r
    animation: none;\r
  }\r
\r
  .booking-widget__done-icon circle,\r
  .booking-widget__done-icon path {\r
    animation: none;\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
.booking-widget[data-theme='light'] {background-image: var(--cg-decoration, radial-gradient(ellipse at 30% 0%,#f6fffc,transparent 75%));}\r
.booking-widget h2 {letter-spacing: -.06em; font-weight: 550;}\r
\r
.booking-widget:has(canvas){font-family:var(--cg-font-body,system-ui,sans-serif)!important}\r
.booking-widget__inner:has(canvas){max-width:1500px;align-items:center;padding:clamp(20px,4cqi,60px);gap:24px;grid-template-columns:minmax(0,1fr)}\r
.booking-widget__dial{width:100%;max-width:560px;margin:auto;text-align:center;min-width:0}\r
.booking-widget__dial canvas{display:block;width:100%;aspect-ratio:1;color:var(--bk-accent);cursor:pointer;mask-image:radial-gradient(closest-side,#000 94%,transparent 100%)}\r
.booking-widget__dial figcaption{font-size:13px;color:var(--bk-muted)}\r
.booking-widget__inner:has(canvas) button{transition:transform .42s cubic-bezier(.2,1.55,.35,1),background-color .25s ease-out}\r
.booking-widget__inner:has(canvas) .booking-widget__service{padding:14px 10px;gap:8px}\r
.booking-widget__inner:has(canvas) .booking-widget__card{min-width:0;padding:clamp(14px,2cqi,28px)}\r
@container(min-width:940px){.booking-widget__inner:has(canvas){grid-template-columns:minmax(235px,.9fr) minmax(0,1.32fr) minmax(325px,1.08fr);gap:12px}}\r
@media(prefers-reduced-motion:no-preference){.booking-widget__inner:has(canvas) button:enabled:hover{transform:translateY(-2px) scale(1.025)}\r
.booking-widget__inner:has(canvas) button:enabled:active{transform:scale(.96)}}\r
@media(prefers-reduced-motion:reduce){.booking-widget__inner:has(canvas) button{transition:none}}\r
.booking-widget__inner:has(canvas) .booking-widget__day:disabled{color:var(--bk-muted);opacity:.7}.booking-widget__inner:has(canvas) .booking-widget__book:disabled{opacity:.65}.booking-widget__inner:has(canvas) .booking-widget__service-meta{font-size:13px}\r
`;export{e as default};