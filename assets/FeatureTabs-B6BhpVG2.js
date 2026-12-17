var e=`.feature-tabs {\r
  --ft-bg: var(--cg-bg, #121210);\r
  --ft-fg: var(--cg-fg, #ece8df);\r
  --ft-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --ft-line: var(--cg-border, rgba(236, 232, 223, 0.14));\r
  --ft-panel: var(--cg-card, #1c1c19);\r
  --ft-soft: rgba(236, 232, 223, 0.08);\r
  container-type: inline-size;\r
  background: var(--ft-bg);\r
  color: var(--ft-fg);\r
}\r
\r
.feature-tabs[data-theme='light'] {\r
  --ft-bg: var(--cg-bg, #f0f7ff);\r
  --ft-fg: var(--cg-fg, #182347);\r
  --ft-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --ft-line: var(--cg-border, rgba(18, 18, 16, 0.12));\r
  --ft-panel: var(--cg-card, #ffffff);\r
  --ft-soft: rgba(18, 18, 16, 0.06);\r
}\r
\r
.feature-tabs__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.feature-tabs__head {\r
  max-width: 720px;\r
  margin-bottom: clamp(36px, 5cqi, 64px);\r
}\r
\r
.feature-tabs__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--ft-muted);\r
}\r
\r
.feature-tabs__title {\r
  margin: 18px 0 0;\r
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);\r
  font-weight: 600;\r
  line-height: 1;\r
  letter-spacing: -0.04em;\r
}\r
\r
.feature-tabs__text {\r
  max-width: 30em;\r
  margin: 18px 0 0;\r
  color: var(--ft-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.feature-tabs__body {\r
  display: grid;\r
  gap: clamp(28px, 4cqi, 56px);\r
}\r
\r
.feature-tabs__list {\r
  display: flex;\r
  flex-direction: column;\r
}\r
\r
.feature-tabs__tab {\r
  display: grid;\r
  gap: 0;\r
  padding: 22px 0 0;\r
  border: 0;\r
  border-top: 1px solid var(--ft-line);\r
  background: none;\r
  color: var(--ft-muted);\r
  font: inherit;\r
  text-align: left;\r
  cursor: pointer;\r
  transition: color 0.3s;\r
}\r
\r
.feature-tabs__tab:hover,\r
.feature-tabs__tab[data-active] {\r
  color: var(--ft-fg);\r
}\r
\r
.feature-tabs__tab:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--ft-fg));\r
  outline-offset: 4px;\r
  border-radius: 4px;\r
}\r
\r
.feature-tabs__tab-title {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 14px;\r
  font-size: clamp(1.125rem, 2cqi, 1.375rem);\r
  font-weight: 500;\r
  letter-spacing: -0.015em;\r
}\r
\r
.feature-tabs__num {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 0.62em;\r
  letter-spacing: 0.06em;\r
  color: var(--ft-muted);\r
}\r
\r
.feature-tabs__tab-text {\r
  display: grid;\r
  grid-template-rows: 0fr;\r
  transition: grid-template-rows 0.45s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.feature-tabs__tab-text span {\r
  min-height: 0;\r
  overflow: hidden;\r
  padding-left: calc(clamp(1.125rem, 2cqi, 1.375rem) * 0.62 * 2.4 + 14px);\r
  color: var(--ft-muted);\r
  font-size: 15px;\r
  line-height: 1.55;\r
  opacity: 0;\r
  transition: opacity 0.3s;\r
}\r
\r
.feature-tabs__tab[data-active] .feature-tabs__tab-text {\r
  grid-template-rows: 1fr;\r
}\r
\r
.feature-tabs__tab[data-active] .feature-tabs__tab-text span {\r
  padding-top: 10px;\r
  opacity: 1;\r
  transition-delay: 0.1s;\r
}\r
\r
.feature-tabs__bar {\r
  display: block;\r
  height: 2px;\r
  margin-top: 22px;\r
  overflow: hidden;\r
}\r
\r
.feature-tabs__fill {\r
  display: block;\r
  height: 100%;\r
  background: var(--ft-accent);\r
  transform: scaleX(0);\r
  transform-origin: left;\r
}\r
\r
.feature-tabs__tab[data-active] .feature-tabs__fill {\r
  transform: scaleX(1);\r
}\r
\r
.feature-tabs[data-auto] .feature-tabs__tab[data-active] .feature-tabs__fill {\r
  animation: ft-fill var(--ft-interval) linear forwards;\r
}\r
\r
.feature-tabs[data-paused] .feature-tabs__tab[data-active] .feature-tabs__fill {\r
  animation-play-state: paused;\r
}\r
\r
.feature-tabs__screen {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  min-height: 340px;\r
  overflow: hidden;\r
  border: 1px solid var(--ft-line);\r
  border-radius: 22px;\r
  background: var(--ft-panel);\r
}\r
\r
.feature-tabs__chrome {\r
  display: flex;\r
  align-items: center;\r
  gap: 7px;\r
  height: 46px;\r
  padding: 0 18px;\r
  border-bottom: 1px solid var(--ft-line);\r
  color: var(--ft-muted);\r
  font-size: 13px;\r
}\r
\r
.feature-tabs__chrome i {\r
  width: 10px;\r
  height: 10px;\r
  border-radius: 50%;\r
  background: var(--ft-line);\r
}\r
\r
.feature-tabs__chrome span {\r
  margin-left: 10px;\r
}\r
\r
.feature-tabs__view {\r
  display: flex;\r
  flex: 1;\r
  flex-direction: column;\r
  justify-content: center;\r
  padding: clamp(22px, 4cqi, 40px);\r
  animation: ft-in 0.5s cubic-bezier(0.3, 0.7, 0.2, 1);\r
}\r
\r
.feature-tabs__img {\r
  width: 100%;\r
  height: 100%;\r
  border-radius: 12px;\r
  object-fit: cover;\r
}\r
\r
.feature-tabs__tasks {\r
  display: grid;\r
  gap: 10px;\r
  margin: 0;\r
  padding: 0;\r
  list-style: none;\r
}\r
\r
.feature-tabs__tasks li {\r
  display: flex;\r
  align-items: center;\r
  gap: 14px;\r
  padding: 14px 16px;\r
  border-radius: 12px;\r
  background: var(--ft-soft);\r
  font-size: 15px;\r
  animation: ft-rise 0.45s calc(var(--d) * 90ms) both;\r
}\r
\r
.feature-tabs__check {\r
  position: relative;\r
  flex: none;\r
  width: 20px;\r
  height: 20px;\r
  border: 1.5px solid var(--ft-line);\r
  border-radius: 6px;\r
  animation: ft-tick 0.3s calc(var(--d) * 90ms + 500ms) both;\r
}\r
\r
.feature-tabs__check::after {\r
  content: '';\r
  position: absolute;\r
  left: 6px;\r
  top: 2px;\r
  width: 5px;\r
  height: 10px;\r
  border: solid var(--cg-ink, #121210);\r
  border-width: 0 2px 2px 0;\r
  transform: rotate(45deg) scale(0);\r
  animation: ft-pop 0.3s calc(var(--d) * 90ms + 600ms) both;\r
}\r
\r
.feature-tabs__chart {\r
  display: flex;\r
  flex: 1;\r
  flex-direction: column;\r
  gap: 24px;\r
}\r
\r
.feature-tabs__kpi {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 12px;\r
  color: var(--ft-muted);\r
  font-size: 14px;\r
}\r
\r
.feature-tabs__kpi b {\r
  color: var(--ft-fg);\r
  font-size: clamp(2rem, 4cqi, 2.75rem);\r
  font-weight: 600;\r
  letter-spacing: -0.04em;\r
}\r
\r
.feature-tabs__bars {\r
  display: flex;\r
  flex: 1;\r
  align-items: flex-end;\r
  gap: 10px;\r
  min-height: 160px;\r
  border-bottom: 1px solid var(--ft-line);\r
}\r
\r
.feature-tabs__bars i {\r
  flex: 1;\r
  height: var(--h);\r
  border-radius: 6px 6px 0 0;\r
  background: var(--ft-soft);\r
  transform-origin: bottom;\r
  animation: ft-grow 0.7s calc(var(--d) * 70ms) cubic-bezier(0.3, 0.7, 0.2, 1) both;\r
}\r
\r
.feature-tabs__bars i:nth-child(6) {\r
  background: var(--ft-accent);\r
}\r
\r
.feature-tabs__chat {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 12px;\r
}\r
\r
.feature-tabs__chat p {\r
  align-self: flex-start;\r
  max-width: 78%;\r
  margin: 0;\r
  padding: 12px 16px;\r
  border-radius: 18px 18px 18px 6px;\r
  background: var(--ft-soft);\r
  font-size: 15px;\r
  line-height: 1.45;\r
  animation: ft-rise 0.45s calc(var(--d) * 110ms) both;\r
}\r
\r
.feature-tabs__chat p[data-me] {\r
  align-self: flex-end;\r
  border-radius: 18px 18px 6px 18px;\r
  background: var(--ft-accent);\r
  color: var(--cg-ink, #121210);\r
}\r
\r
.feature-tabs__typing {\r
  display: flex;\r
  align-self: flex-start;\r
  gap: 4px;\r
  padding: 14px 16px;\r
  border-radius: 18px;\r
  background: var(--ft-soft);\r
  animation: ft-rise 0.45s calc(var(--d) * 110ms) both;\r
}\r
\r
.feature-tabs__typing i {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: var(--ft-muted);\r
  animation: ft-dot 1.2s infinite;\r
}\r
\r
.feature-tabs__typing i:nth-child(2) {\r
  animation-delay: 0.15s;\r
}\r
\r
.feature-tabs__typing i:nth-child(3) {\r
  animation-delay: 0.3s;\r
}\r
\r
.feature-tabs__code {\r
  display: grid;\r
  gap: 4px;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: clamp(13px, 1.6cqi, 15px);\r
}\r
\r
.feature-tabs__code p {\r
  margin: 0;\r
  padding: 8px 12px;\r
  border-left: 2px solid transparent;\r
  border-radius: 6px;\r
  animation: ft-rise 0.4s calc(var(--d) * 90ms) both;\r
}\r
\r
.feature-tabs__code p[data-indent] {\r
  margin-left: 28px;\r
  border-left-color: var(--ft-line);\r
  border-radius: 0 6px 6px 0;\r
}\r
\r
.feature-tabs__code b {\r
  color: var(--ft-accent);\r
  font-weight: 600;\r
}\r
\r
@container (min-width: 820px) {\r
  .feature-tabs__body {\r
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);\r
    align-items: stretch;\r
  }\r
  .feature-tabs__screen {\r
    min-height: 440px;\r
  }\r
}\r
\r
@keyframes ft-fill {\r
  from {\r
    transform: scaleX(0);\r
  }\r
  to {\r
    transform: scaleX(1);\r
  }\r
}\r
\r
@keyframes ft-in {\r
  from {\r
    opacity: 0;\r
    transform: translateY(10px);\r
  }\r
}\r
\r
@keyframes ft-rise {\r
  from {\r
    opacity: 0;\r
    transform: translateY(8px);\r
  }\r
}\r
\r
@keyframes ft-grow {\r
  from {\r
    transform: scaleY(0);\r
  }\r
}\r
\r
@keyframes ft-tick {\r
  to {\r
    border-color: var(--ft-accent);\r
    background: var(--ft-accent);\r
  }\r
}\r
\r
@keyframes ft-pop {\r
  to {\r
    transform: rotate(45deg) scale(1);\r
  }\r
}\r
\r
@keyframes ft-dot {\r
  0%,\r
  60%,\r
  100% {\r
    opacity: 0.35;\r
    transform: none;\r
  }\r
  30% {\r
    opacity: 1;\r
    transform: translateY(-3px);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .feature-tabs__view,\r
  .feature-tabs__tasks li,\r
  .feature-tabs__chat p,\r
  .feature-tabs__typing,\r
  .feature-tabs__code p,\r
  .feature-tabs__bars i,\r
  .feature-tabs__typing i {\r
    animation: none;\r
  }\r
  .feature-tabs__check,\r
  .feature-tabs__check::after {\r
    animation-duration: 0s;\r
    animation-delay: 0s;\r
  }\r
  .feature-tabs__tab-text,\r
  .feature-tabs__tab-text span {\r
    transition: none;\r
  }\r
}\r
`;export{e as default};