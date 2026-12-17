var e=`.bento-features {\r
  --bf-bg: var(--cg-bg, #071821);\r
  --bf-fg: var(--cg-fg, #f1faff);\r
  --bf-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));\r
  --bf-line: var(--cg-border, rgba(236, 232, 223, 0.12));\r
  --bf-card: var(--cg-card, #1a1a17);\r
  --bf-screen: #22221e;\r
  --bf-soft: rgba(236, 232, 223, 0.16);\r
  container-type: inline-size;\r
  background: var(--bf-bg);\r
  color: var(--bf-fg);\r
}\r
\r
.bento-features[data-theme='light'] {\r
  --bf-bg: var(--cg-bg, #f4f1ea);\r
  --bf-fg: var(--cg-fg, #121210);\r
  --bf-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));\r
  --bf-line: var(--cg-border, rgba(18, 18, 16, 0.1));\r
  --bf-card: var(--cg-card, #fbfaf6);\r
  --bf-screen: var(--cg-paper, #ece8df);\r
  --bf-soft: rgba(18, 18, 16, 0.14);\r
}\r
\r
.bento-features__inner {\r
  max-width: 1240px;\r
  margin: 0 auto;\r
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);\r
}\r
\r
.bento-features__head {\r
  max-width: 640px;\r
}\r
\r
.bento-features__eyebrow {\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--bf-muted);\r
}\r
\r
.bento-features__title {\r
  margin: 18px 0 0;\r
  font-size: clamp(2rem, 5cqi, 3.5rem);\r
  font-weight: 600;\r
  line-height: 1.02;\r
  letter-spacing: -0.035em;\r
  text-wrap: balance;\r
}\r
\r
.bento-features__text {\r
  margin: 18px 0 0;\r
  color: var(--bf-muted);\r
  font-size: clamp(1rem, 1.5cqi, 1.125rem);\r
  line-height: 1.55;\r
}\r
\r
.bento-features__grid {\r
  display: grid;\r
  gap: 14px;\r
  margin-top: clamp(36px, 5cqi, 56px);\r
}\r
\r
@container (min-width: 620px) {\r
  .bento-features__grid {\r
    grid-template-columns: repeat(2, minmax(0, 1fr));\r
  }\r
  .bento-features__card[data-wide] {\r
    grid-column: span 2;\r
  }\r
}\r
\r
@container (min-width: 760px) {\r
  .bento-features__grid {\r
    grid-template-columns: repeat(6, minmax(0, 1fr));\r
  }\r
  .bento-features__card {\r
    grid-column: span 2;\r
  }\r
  .bento-features__card[data-wide] {\r
    grid-column: span 4;\r
  }\r
}\r
\r
.bento-features__card {\r
  display: flex;\r
  flex-direction: column;\r
  padding: 14px 14px 22px;\r
  border: 1px solid var(--bf-line);\r
  border-radius: 22px;\r
  background: var(--bf-card);\r
  transition: border-color 0.25s;\r
}\r
\r
.bento-features__card[data-play] {\r
  border-color: var(--bf-soft);\r
}\r
\r
.bento-features__screen {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  height: 190px;\r
  overflow: hidden;\r
  border-radius: 14px;\r
  background: var(--bf-screen);\r
  font-size: 13px;\r
}\r
\r
.bento-features__card-title {\r
  margin: 20px 8px 0;\r
  font-size: 1.125rem;\r
  font-weight: 600;\r
  letter-spacing: -0.01em;\r
}\r
\r
.bento-features__card-text {\r
  margin: 8px 8px 0;\r
  color: var(--bf-muted);\r
  font-size: 0.9375rem;\r
  line-height: 1.5;\r
}\r
\r
/* every scene loops, but only runs while its card is on */\r
.bento-features__screen * {\r
  animation-play-state: paused !important;\r
}\r
\r
.bento-features__card[data-play] .bento-features__screen * {\r
  animation-play-state: running !important;\r
}\r
\r
/* search */\r
.bento-features__search {\r
  display: grid;\r
  gap: 8px;\r
  width: min(320px, 86%);\r
}\r
\r
.bento-features__field {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 40px;\r
  padding: 0 14px;\r
  border: 1px solid var(--bf-soft);\r
  border-radius: 10px;\r
  background: var(--bf-card);\r
}\r
\r
.bento-features__field svg {\r
  flex: none;\r
  width: 15px;\r
  height: 15px;\r
  color: var(--bf-muted);\r
}\r
\r
.bento-features__typed {\r
  position: relative;\r
  overflow: hidden;\r
  white-space: nowrap;\r
  animation: bento-features-type 4.2s steps(19, end) infinite;\r
}\r
\r
.bento-features__typed::after {\r
  content: '';\r
  position: absolute;\r
  top: 2px;\r
  right: 0;\r
  bottom: 2px;\r
  width: 2px;\r
  background: var(--bf-accent);\r
}\r
\r
.bento-features__result {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 30px;\r
  padding: 0 12px;\r
  border-radius: 8px;\r
  color: var(--bf-muted);\r
  animation: bento-features-result 4.2s calc(var(--bf-i) * 0.08s) infinite;\r
}\r
\r
.bento-features__result:first-of-type {\r
  background: var(--bf-soft);\r
  color: var(--bf-fg);\r
}\r
\r
.bento-features__result i {\r
  width: 6px;\r
  height: 6px;\r
  border-radius: 50%;\r
  background: var(--bf-accent);\r
}\r
\r
@keyframes bento-features-type {\r
  0%,\r
  8% {\r
    width: 100%;\r
  }\r
  18% {\r
    width: 0;\r
  }\r
  56%,\r
  100% {\r
    width: 100%;\r
  }\r
}\r
\r
@keyframes bento-features-result {\r
  0%,\r
  8% {\r
    opacity: 1;\r
    transform: none;\r
  }\r
  14%,\r
  58% {\r
    opacity: 0;\r
    transform: translateY(6px);\r
  }\r
  66%,\r
  100% {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
/* chart */\r
.bento-features__chart {\r
  display: flex;\r
  align-items: flex-end;\r
  gap: 10px;\r
  width: min(300px, 80%);\r
  height: 130px;\r
  border-bottom: 1px solid var(--bf-soft);\r
}\r
\r
.bento-features__chart i {\r
  flex: 1;\r
  height: var(--bf-h);\r
  border-radius: 6px 6px 2px 2px;\r
  background: var(--bf-soft);\r
  transform-origin: bottom;\r
  animation: bento-features-grow 3.2s calc(var(--bf-i) * 0.09s) cubic-bezier(0.3, 0.7, 0.2, 1) infinite;\r
}\r
\r
.bento-features__chart i[data-top] {\r
  background: var(--bf-accent);\r
}\r
\r
@keyframes bento-features-grow {\r
  0%,\r
  100% {\r
    transform: none;\r
  }\r
  30% {\r
    transform: scaleY(0.18);\r
  }\r
  62% {\r
    transform: none;\r
  }\r
}\r
\r
/* keys */\r
.bento-features__keys {\r
  display: grid;\r
  justify-items: center;\r
  gap: 16px;\r
}\r
\r
.bento-features__palette {\r
  display: grid;\r
  width: 200px;\r
  padding: 6px;\r
  border: 1px solid var(--bf-soft);\r
  border-radius: 12px;\r
  background: var(--bf-card);\r
  animation: bento-features-palette 3.6s infinite;\r
}\r
\r
.bento-features__palette span {\r
  padding: 6px 10px;\r
  border-radius: 7px;\r
  color: var(--bf-muted);\r
}\r
\r
.bento-features__palette span:first-child {\r
  background: var(--bf-soft);\r
  color: var(--bf-fg);\r
}\r
\r
.bento-features__caps {\r
  display: flex;\r
  gap: 8px;\r
}\r
\r
.bento-features__caps kbd {\r
  display: grid;\r
  place-items: center;\r
  width: 42px;\r
  height: 42px;\r
  border-radius: 10px;\r
  background: var(--bf-fg);\r
  color: var(--bf-bg);\r
  font-family: inherit;\r
  font-size: 16px;\r
  font-weight: 600;\r
  box-shadow: 0 4px 0 color-mix(in srgb, var(--bf-fg) 55%, #000);\r
  animation: bento-features-press 3.6s infinite;\r
}\r
\r
.bento-features__caps kbd + kbd {\r
  background: var(--bf-accent);\r
  color: var(--cg-ink, #121210);\r
  box-shadow: 0 4px 0 color-mix(in srgb, var(--bf-accent) 60%, #000);\r
  animation-delay: 0.12s;\r
}\r
\r
@keyframes bento-features-press {\r
  0%,\r
  30%,\r
  48%,\r
  100% {\r
    transform: none;\r
    box-shadow: 0 4px 0 color-mix(in srgb, var(--bf-fg) 55%, #000);\r
  }\r
  36%,\r
  42% {\r
    transform: translateY(3px);\r
    box-shadow: 0 1px 0 color-mix(in srgb, var(--bf-fg) 55%, #000);\r
  }\r
}\r
\r
.bento-features__caps kbd + kbd {\r
  animation-name: bento-features-press-accent;\r
}\r
\r
@keyframes bento-features-press-accent {\r
  0%,\r
  30%,\r
  48%,\r
  100% {\r
    transform: none;\r
    box-shadow: 0 4px 0 color-mix(in srgb, var(--bf-accent) 60%, #000);\r
  }\r
  36%,\r
  42% {\r
    transform: translateY(3px);\r
    box-shadow: 0 1px 0 color-mix(in srgb, var(--bf-accent) 60%, #000);\r
  }\r
}\r
\r
@keyframes bento-features-palette {\r
  0%,\r
  12% {\r
    opacity: 1;\r
    transform: none;\r
  }\r
  22%,\r
  40% {\r
    opacity: 0;\r
    transform: translateY(6px) scale(0.97);\r
  }\r
  50%,\r
  100% {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
/* sync */\r
.bento-features__sync {\r
  position: relative;\r
  width: min(280px, 82%);\r
}\r
\r
.bento-features__doc {\r
  display: grid;\r
  gap: 12px;\r
  padding: 20px;\r
  border: 1px solid var(--bf-soft);\r
  border-radius: 12px;\r
  background: var(--bf-card);\r
}\r
\r
.bento-features__doc i {\r
  height: 8px;\r
  border-radius: 4px;\r
  background: var(--bf-soft);\r
}\r
\r
.bento-features__cursor {\r
  --bf-tag: var(--bf-accent);\r
  position: absolute;\r
  top: 18px;\r
  left: 30%;\r
  display: flex;\r
  align-items: flex-start;\r
  gap: 2px;\r
  white-space: nowrap;\r
  animation: bento-features-a 5s ease-in-out infinite;\r
}\r
\r
.bento-features__cursor[data-who='b'] {\r
  --bf-tag: var(--bf-fg);\r
  top: 70px;\r
  left: 62%;\r
  animation-name: bento-features-b;\r
}\r
\r
.bento-features__cursor svg {\r
  width: 14px;\r
  height: 14px;\r
  fill: var(--bf-tag);\r
}\r
\r
.bento-features__cursor b {\r
  margin-top: 10px;\r
  padding: 3px 7px;\r
  border-radius: 6px;\r
  background: var(--bf-tag);\r
  color: var(--bf-bg);\r
  font-size: 11px;\r
  font-weight: 600;\r
  line-height: 1.2;\r
}\r
\r
.bento-features__cursor[data-who='a'] b {\r
  color: var(--cg-ink, #121210);\r
}\r
\r
@keyframes bento-features-a {\r
  0%,\r
  100% {\r
    transform: none;\r
  }\r
  35% {\r
    transform: translate(70px, 40px);\r
  }\r
  65% {\r
    transform: translate(20px, 60px);\r
  }\r
}\r
\r
@keyframes bento-features-b {\r
  0%,\r
  100% {\r
    transform: none;\r
  }\r
  40% {\r
    transform: translate(-90px, -30px);\r
  }\r
  70% {\r
    transform: translate(-40px, 10px);\r
  }\r
}\r
\r
/* status */\r
.bento-features__status {\r
  display: grid;\r
  gap: 14px;\r
  width: min(300px, 84%);\r
}\r
\r
.bento-features__ok {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-weight: 500;\r
}\r
\r
.bento-features__ok i {\r
  width: 8px;\r
  height: 8px;\r
  border-radius: 50%;\r
  background: var(--bf-accent);\r
  box-shadow: 0 0 0 0 var(--bf-accent);\r
  animation: bento-features-ping 1.8s infinite;\r
}\r
\r
.bento-features__uptime {\r
  display: flex;\r
  gap: 3px;\r
  height: 34px;\r
}\r
\r
.bento-features__uptime i {\r
  flex: 1;\r
  border-radius: 2px;\r
  background: var(--bf-accent);\r
  transform-origin: bottom;\r
  animation: bento-features-scan 2.4s calc(var(--bf-i) * 0.05s) ease-in-out infinite;\r
}\r
\r
.bento-features__uptime i[data-slow] {\r
  background: #d9a441;\r
}\r
\r
.bento-features__pct {\r
  color: var(--bf-muted);\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 11px;\r
}\r
\r
@keyframes bento-features-ping {\r
  0% {\r
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--bf-accent) 70%, transparent);\r
  }\r
  70%,\r
  100% {\r
    box-shadow: 0 0 0 9px color-mix(in srgb, var(--bf-accent) 0%, transparent);\r
  }\r
}\r
\r
@keyframes bento-features-scan {\r
  0%,\r
  60%,\r
  100% {\r
    transform: none;\r
  }\r
  30% {\r
    transform: scaleY(0.55);\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .bento-features__screen * {\r
    animation: none !important;\r
  }\r
}\r
\r
.bento-features[data-theme='dark'] {--bf-card: var(--cg-card, #102632); background-image: var(--cg-decoration, radial-gradient(ellipse at top right,#144656,transparent 65%));}\r
\r
@container (min-width:620px){[data-bf-span]{grid-column:span min(2,var(--bf-span)) !important}}\r
@container (min-width:760px){[data-bf-span]{grid-column:span var(--bf-span) !important}}\r
\r
@container (min-width: 760px) {\r
  [data-bf-columns] {\r
    grid-template-columns: repeat(var(--bf-columns), minmax(0, 1fr));\r
  }\r
  [data-bf-columns] > article {\r
    grid-column: span min(var(--bf-columns), var(--bf-span, 1)) !important;\r
  }\r
}\r
`;export{e as default};