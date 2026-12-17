var e=`.video-hero {\r
  --vh-bg: var(--cg-bg, #0e0e0c);\r
  --vh-fg: var(--cg-fg, #f2eee6);\r
  --vh-muted: var(--cg-muted, rgba(242, 238, 230, 0.7));\r
  --vh-line: var(--cg-border, rgba(242, 238, 230, 0.22));\r
  --vh-shade: var(--cg-hero-shade, linear-gradient(180deg, rgba(14, 14, 12, 0.35) 0%, rgba(14, 14, 12, 0.1) 35%, rgba(14, 14, 12, 0.82) 100%));\r
  --vh-ink: var(--cg-ink, #121210);\r
  position: relative;\r
  display: flex;\r
  container-type: inline-size;\r
  background: var(--vh-bg);\r
  color: var(--vh-fg);\r
  overflow: hidden;\r
  isolation: isolate;\r
}\r
\r
.video-hero[data-theme='light'] {\r
  --vh-bg: var(--cg-bg, #e9e4d8);\r
  --vh-fg: var(--cg-fg, #121210);\r
  --vh-muted: var(--cg-muted, rgba(18, 18, 16, 0.7));\r
  --vh-line: var(--cg-border, rgba(18, 18, 16, 0.2));\r
  --vh-shade: var(--cg-hero-shade, linear-gradient(180deg, rgba(244, 241, 234, 0.3) 0%, rgba(244, 241, 234, 0.15) 35%, rgba(244, 241, 234, 0.92) 100%));\r
}\r
\r
.video-hero__media {\r
  position: absolute;\r
  inset: 0;\r
  z-index: -1;\r
}\r
\r
.video-hero__video {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  object-fit: cover;\r
}\r
\r
.video-hero__scene {\r
  position: absolute;\r
  inset: -10%;\r
  filter: blur(60px) saturate(1.1);\r
}\r
\r
.video-hero__blob {\r
  position: absolute;\r
  width: 60%;\r
  aspect-ratio: 1;\r
  border-radius: 50%;\r
  opacity: 0.75;\r
  animation: vh-drift 18s ease-in-out infinite alternate;\r
}\r
\r
.video-hero__blob:nth-child(1) {\r
  top: 5%;\r
  left: -5%;\r
  background: var(--vh-accent);\r
  opacity: 0.55;\r
}\r
\r
.video-hero__blob:nth-child(2) {\r
  top: 30%;\r
  right: -10%;\r
  background: #4d6a73;\r
  animation-duration: 23s;\r
  animation-delay: -6s;\r
}\r
\r
.video-hero__blob:nth-child(3) {\r
  bottom: -20%;\r
  left: 25%;\r
  background: #6b5a45;\r
  animation-duration: 27s;\r
  animation-delay: -12s;\r
}\r
\r
.video-hero[data-theme='light'] .video-hero__blob:nth-child(2) {\r
  background: #a9c0c4;\r
}\r
\r
.video-hero[data-theme='light'] .video-hero__blob:nth-child(3) {\r
  background: #d8c4a6;\r
}\r
\r
@keyframes vh-drift {\r
  0% {\r
    transform: translate(0, 0) scale(1);\r
  }\r
  50% {\r
    transform: translate(12%, -8%) scale(1.15);\r
  }\r
  100% {\r
    transform: translate(-8%, 10%) scale(0.92);\r
  }\r
}\r
\r
.video-hero__sweep {\r
  position: absolute;\r
  top: -20%;\r
  bottom: -20%;\r
  left: -40%;\r
  width: 40%;\r
  background: var(--cg-decoration, linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.18), transparent));\r
  transform: skewX(-18deg);\r
  animation: vh-sweep 11s ease-in-out infinite;\r
}\r
\r
@keyframes vh-sweep {\r
  0%,\r
  20% {\r
    left: -40%;\r
  }\r
  80%,\r
  100% {\r
    left: 120%;\r
  }\r
}\r
\r
.video-hero[data-paused] .video-hero__blob,\r
.video-hero[data-paused] .video-hero__sweep,\r
.video-hero[data-paused] .video-hero__ring-fill {\r
  animation-play-state: paused;\r
}\r
\r
.video-hero__grain {\r
  position: absolute;\r
  inset: 0;\r
  opacity: 0.16;\r
  mix-blend-mode: overlay;\r
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");\r
  pointer-events: none;\r
}\r
\r
.video-hero__shade {\r
  position: absolute;\r
  inset: 0;\r
  background: var(--vh-shade);\r
}\r
\r
.video-hero__inner {\r
  position: relative;\r
  display: flex;\r
  flex-direction: column;\r
  justify-content: flex-end;\r
  gap: clamp(36px, 6cqi, 72px);\r
  width: 100%;\r
  max-width: 1320px;\r
  margin: 0 auto;\r
  padding: clamp(110px, 14cqi, 160px) clamp(20px, 5cqi, 56px) clamp(24px, 4cqi, 44px);\r
}\r
\r
.video-hero__copy {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: flex-start;\r
  gap: 20px;\r
  max-width: var(--cg-hero-copy-width, 980px);\r
}\r
\r
.video-hero__eyebrow {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r
  font-size: 12px;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
  color: var(--vh-muted);\r
  animation: vh-fade 0.8s 0.1s both;\r
}\r
\r
.video-hero__eyebrow::before {\r
  content: '';\r
  width: 26px;\r
  height: 1px;\r
  background: var(--vh-accent);\r
}\r
\r
.video-hero__title {\r
  margin: 0;\r
  font-size: var(--cg-hero-title-size, clamp(2.5rem, 10cqi, 6.75rem));\r
  font-weight: var(--cg-hero-title-weight, 600);\r
  line-height: 0.98;\r
  letter-spacing: -0.045em;\r
  text-wrap: balance;\r
}\r
\r
.video-hero__word {\r
  display: inline-block;\r
  margin-right: 0.22em;\r
  animation: vh-rise 1s cubic-bezier(0.2, 0.8, 0.2, 1) both;\r
  animation-delay: calc(0.2s + var(--vh-i) * 70ms);\r
}\r
\r
@keyframes vh-rise {\r
  from {\r
    opacity: 0;\r
    filter: blur(8px);\r
    transform: translateY(0.45em);\r
  }\r
  to {\r
    opacity: 1;\r
    filter: none;\r
    transform: none;\r
  }\r
}\r
\r
@keyframes vh-fade {\r
  from {\r
    opacity: 0;\r
    transform: translateY(10px);\r
  }\r
  to {\r
    opacity: 1;\r
    transform: none;\r
  }\r
}\r
\r
.video-hero__text {\r
  max-width: 34em;\r
  margin: 0;\r
  color: var(--vh-muted);\r
  font-size: clamp(1rem, 1.8cqi, 1.2rem);\r
  line-height: 1.55;\r
  animation: vh-fade 0.8s 0.6s both;\r
}\r
\r
.video-hero__actions {\r
  display: flex;\r
  flex-wrap: wrap;\r
  align-items: center;\r
  gap: 12px;\r
  margin-top: 6px;\r
  animation: vh-fade 0.8s 0.75s both;\r
}\r
\r
.video-hero__primary {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  height: 52px;\r
  padding: 0 24px;\r
  border-radius: 999px;\r
  background: var(--vh-accent);\r
  color: var(--vh-ink);\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
  white-space: nowrap;\r
  transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);\r
}\r
\r
.video-hero__primary:hover {\r
  transform: translateY(-2px);\r
}\r
\r
.video-hero__secondary {\r
  display: inline-flex;\r
  align-items: center;\r
  height: 52px;\r
  padding: 0 22px;\r
  border: 1px solid var(--vh-line);\r
  border-radius: 999px;\r
  color: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  text-decoration: none;\r
  white-space: nowrap;\r
  backdrop-filter: blur(10px);\r
  transition: border-color 0.25s;\r
}\r
\r
.video-hero__secondary:hover {\r
  border-color: var(--vh-fg);\r
}\r
\r
.video-hero__film {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 12px;\r
  height: 52px;\r
  padding: 0 8px;\r
  border: 0;\r
  background: none;\r
  color: inherit;\r
  font: inherit;\r
  font-size: 15px;\r
  font-weight: 500;\r
  cursor: pointer;\r
}\r
\r
.video-hero__film-icon {\r
  display: grid;\r
  place-items: center;\r
  width: 40px;\r
  height: 40px;\r
  border: 1px solid var(--vh-line);\r
  border-radius: 50%;\r
  transition:\r
    background-color 0.25s,\r
    border-color 0.25s,\r
    color 0.25s;\r
}\r
\r
.video-hero__film:hover .video-hero__film-icon {\r
  border-color: var(--vh-accent);\r
  background: var(--vh-accent);\r
  color: var(--vh-ink);\r
}\r
\r
.video-hero__play {\r
  width: 16px;\r
  height: 16px;\r
  fill: currentColor;\r
}\r
\r
.video-hero__bar {\r
  display: flex;\r
  align-items: flex-end;\r
  justify-content: space-between;\r
  gap: 20px;\r
  padding-top: 22px;\r
  border-top: 1px solid var(--vh-line);\r
}\r
\r
.video-hero__stats {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 18px clamp(24px, 5cqi, 64px);\r
  margin: 0;\r
}\r
\r
.video-hero__stat {\r
  display: flex;\r
  flex-direction: column-reverse;\r
  gap: 4px;\r
  animation: vh-fade 0.8s both;\r
  animation-delay: calc(0.9s + var(--vh-i) * 100ms);\r
}\r
\r
.video-hero__stat-label {\r
  color: var(--vh-muted);\r
  font-size: 13px;\r
}\r
\r
.video-hero__stat-value {\r
  margin: 0;\r
  font-size: clamp(1.35rem, 3cqi, 2rem);\r
  font-weight: 600;\r
  letter-spacing: -0.03em;\r
  font-variant-numeric: tabular-nums;\r
}\r
\r
.video-hero__toggle {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  flex: none;\r
  width: 48px;\r
  height: 48px;\r
  padding: 0;\r
  border: 0;\r
  border-radius: 50%;\r
  background: none;\r
  color: inherit;\r
  cursor: pointer;\r
}\r
\r
.video-hero__toggle:focus-visible {\r
  outline: 2px solid var(--cg-focus,var(--vh-fg));\r
  outline-offset: 3px;\r
}\r
\r
.video-hero__ring {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  transform: rotate(-90deg);\r
}\r
\r
.video-hero__ring-track {\r
  fill: none;\r
  stroke: var(--vh-line);\r
  stroke-width: 2;\r
}\r
\r
.video-hero__ring-fill {\r
  fill: none;\r
  stroke: var(--vh-accent);\r
  stroke-width: 2;\r
  stroke-linecap: round;\r
  stroke-dasharray: 1;\r
  stroke-dashoffset: 1;\r
  transition: stroke-dashoffset 0.25s linear;\r
}\r
\r
.video-hero__ring-fill[data-scene] {\r
  animation: vh-ring 11s linear infinite;\r
}\r
\r
@keyframes vh-ring {\r
  from {\r
    stroke-dashoffset: 1;\r
  }\r
  to {\r
    stroke-dashoffset: 0;\r
  }\r
}\r
\r
.video-hero__toggle-icon {\r
  width: 16px;\r
  height: 16px;\r
  fill: currentColor;\r
}\r
\r
.video-hero__player {\r
  position: absolute;\r
  inset: 0;\r
  z-index: 5;\r
  display: grid;\r
  place-items: center;\r
  padding: clamp(16px, 5cqi, 64px);\r
  background: rgba(8, 8, 7, 0.86);\r
  backdrop-filter: blur(14px);\r
  animation: vh-fade 0.35s both;\r
}\r
\r
.video-hero__player-video {\r
  width: 100%;\r
  max-width: 1100px;\r
  max-height: 100%;\r
  border-radius: 18px;\r
  background: #000;\r
  outline: none;\r
}\r
\r
.video-hero__close {\r
  position: absolute;\r
  top: 18px;\r
  right: 18px;\r
  display: grid;\r
  place-items: center;\r
  width: 44px;\r
  height: 44px;\r
  border: 1px solid rgba(242, 238, 230, 0.25);\r
  border-radius: 50%;\r
  background: rgba(14, 14, 12, 0.6);\r
  color: var(--cg-paper, #f2eee6);\r
  cursor: pointer;\r
}\r
\r
.video-hero__close-icon {\r
  width: 18px;\r
  height: 18px;\r
  fill: none;\r
  stroke: currentColor;\r
  stroke-width: 2;\r
  stroke-linecap: round;\r
}\r
\r
@container (max-width: 520px) {\r
  .video-hero__stat:nth-child(n + 3) {\r
    display: none;\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .video-hero__blob,\r
  .video-hero__sweep,\r
  .video-hero__ring-fill[data-scene],\r
  .video-hero__word,\r
  .video-hero__eyebrow,\r
  .video-hero__text,\r
  .video-hero__actions,\r
  .video-hero__stat {\r
    animation: none;\r
  }\r
}\r
\r
/* light theme on narrow screens: the copy sits over the picture, so the scrim follows the page background */\r
@media (max-width: 760px) {\r
  .video-hero[data-theme='light'] {\r
    --vh-shade: var(--cg-hero-shade, linear-gradient(180deg, color-mix(in srgb, var(--vh-bg) 55%, transparent) 0%, color-mix(in srgb, var(--vh-bg) 78%, transparent) 45%, color-mix(in srgb, var(--vh-bg) 94%, transparent) 100%));\r
  }\r
}\r
`;export{e as default};