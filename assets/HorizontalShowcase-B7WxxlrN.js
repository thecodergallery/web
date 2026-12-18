var e=`.cg-hs {\r
  --hs-accent: var(--cg-accent, var(--hs-accent-prop, #ead2a4));\r
  --hs-focus: var(--cg-focus, var(--hs-accent));\r
  --hs-vh: var(--hs-vh-prop, var(--hs-vh-js, 100svh));\r
  --hs-pad: clamp(20px, 5cqi, 72px);\r
  --hs-gap: clamp(16px, 2.2cqi, 32px);\r
  --hs-card: clamp(260px, 32cqi, 420px);\r
  position: relative;\r
  box-sizing: border-box;\r
  display: block;\r
  width: 100%;\r
  max-width: 100%;\r
  min-width: 0;\r
  container: hs / inline-size;\r
  isolation: isolate;\r
  color: var(--hs-fg);\r
  background:\r
    radial-gradient(70% 50% at 100% 0%, var(--hs-glow), transparent 70%),\r
    linear-gradient(180deg, transparent 60%, var(--hs-glow-2)),\r
    var(--hs-bg);\r
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);\r
}\r
.cg-hs[data-theme='dark'] {\r
  --hs-bg: var(--cg-bg, #0f0e0c);\r
  --hs-fg: var(--cg-fg, #f4efe6);\r
  --hs-muted: var(--cg-muted, #bdb4a6);\r
  --hs-card-bg: var(--cg-card, #1a1815);\r
  --hs-card-fg: var(--cg-card-fg, var(--hs-fg));\r
  --hs-line: var(--cg-border, rgb(244 239 230 / 0.14));\r
  --hs-strong: color-mix(in oklab, var(--hs-accent) 88%, #fff);\r
  --hs-glow: color-mix(in oklab, var(--hs-accent) 13%, transparent);\r
  --hs-glow-2: color-mix(in oklab, var(--hs-accent) 6%, transparent);\r
  --hs-ph-a: color-mix(in oklab, var(--hs-accent) 34%, var(--hs-card-bg));\r
  --hs-ph-b: color-mix(in oklab, var(--hs-accent) 6%, var(--hs-card-bg));\r
}\r
.cg-hs[data-theme='light'] {\r
  --hs-bg: var(--cg-bg, #f4f0e8);\r
  --hs-fg: var(--cg-fg, #1b1916);\r
  --hs-muted: var(--cg-muted, #4f483f);\r
  --hs-card-bg: var(--cg-card, #fffdf8);\r
  --hs-card-fg: var(--cg-card-fg, var(--hs-fg));\r
  --hs-line: var(--cg-border, rgb(27 25 22 / 0.14));\r
  --hs-strong: color-mix(in oklab, var(--hs-accent) 32%, #1b1916);\r
  --hs-glow: color-mix(in oklab, var(--hs-accent) 30%, transparent);\r
  --hs-glow-2: color-mix(in oklab, var(--hs-accent) 14%, transparent);\r
  --hs-ph-a: color-mix(in oklab, var(--hs-accent) 72%, #fff);\r
  --hs-ph-b: color-mix(in oklab, var(--hs-accent) 22%, #fff);\r
}\r
.cg-hs[data-decoration='none'] {\r
  background: var(--hs-bg);\r
}\r
\r
/* Header: headline on the left, text, link and progress on the right. */\r
.cg-hs__head {\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr);\r
  gap: 18px 48px;\r
  align-items: end;\r
  padding: clamp(48px, 7cqi, 96px) var(--hs-pad) clamp(24px, 3cqi, 40px);\r
}\r
.cg-hs__intro,\r
.cg-hs__aside {\r
  min-width: 0;\r
}\r
.cg-hs__eyebrow {\r
  margin: 0 0 14px;\r
  color: var(--hs-strong);\r
  font-size: 12px;\r
  font-weight: 600;\r
  letter-spacing: 0.22em;\r
  line-height: 1.4;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-hs__title {\r
  max-width: 18ch;\r
  margin: 0;\r
  color: var(--hs-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(32px, 5cqi, 64px);\r
  font-weight: 560;\r
  letter-spacing: -0.03em;\r
  line-height: 1.02;\r
  text-wrap: balance;\r
  overflow-wrap: anywhere;\r
}\r
.cg-hs__text {\r
  max-width: 46ch;\r
  margin: 0;\r
  color: var(--hs-muted);\r
  font-size: clamp(15px, 1.5cqi, 17px);\r
  line-height: 1.6;\r
  text-wrap: pretty;\r
  overflow-wrap: anywhere;\r
}\r
.cg-hs__all {\r
  box-sizing: border-box;\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 10px;\r
  min-height: 44px;\r
  margin-top: 14px;\r
  padding: 0 2px;\r
  border-bottom: 1px solid var(--hs-strong);\r
  color: var(--hs-fg);\r
  font-size: 15px;\r
  font-weight: 600;\r
  text-decoration: none;\r
  overflow-wrap: anywhere;\r
}\r
.cg-hs__arrow {\r
  flex: none;\r
  color: var(--hs-strong);\r
  transition: transform 0.25s ease;\r
}\r
.cg-hs__all:hover .cg-hs__arrow {\r
  transform: translateX(3px);\r
}\r
.cg-hs__all:focus-visible {\r
  outline: 2px solid var(--hs-focus);\r
  outline-offset: 3px;\r
}\r
.cg-hs__progress {\r
  display: none;\r
  align-items: center;\r
  gap: 14px;\r
  margin-top: 18px;\r
  color: var(--hs-muted);\r
  font-size: 12px;\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: 0.14em;\r
  text-transform: uppercase;\r
}\r
.cg-hs__count {\r
  flex: none;\r
  color: var(--hs-fg);\r
}\r
.cg-hs__bar {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-width: 48px;\r
  max-width: 220px;\r
  height: 2px;\r
  overflow: hidden;\r
  background: var(--hs-line);\r
}\r
.cg-hs__fill {\r
  position: absolute;\r
  inset: 0;\r
  background: var(--hs-strong);\r
  transform: scaleX(var(--hs-p, 0));\r
  transform-origin: 0 50%;\r
}\r
.cg-hs__cue {\r
  flex: none;\r
}\r
\r
/* Stacked layout: the default, for narrow containers and reduced motion. */\r
.cg-hs__reel {\r
  box-sizing: border-box;\r
  display: grid;\r
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));\r
  gap: var(--hs-gap);\r
  margin: 0;\r
  padding: 0 var(--hs-pad) clamp(48px, 7cqi, 96px);\r
  list-style: none;\r
}\r
.cg-hs__item {\r
  position: relative;\r
  min-width: 0;\r
}\r
.cg-hs__card {\r
  box-sizing: border-box;\r
  display: flex;\r
  flex-direction: column;\r
  height: 100%;\r
  overflow: hidden;\r
  border: 1px solid var(--hs-line);\r
  border-radius: 6px;\r
  background: var(--hs-card-bg);\r
  color: var(--hs-card-fg);\r
  text-decoration: none;\r
}\r
a.cg-hs__card:focus-visible {\r
  outline: 2px solid var(--hs-focus);\r
  outline-offset: 3px;\r
}\r
.cg-hs__media {\r
  position: relative;\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  aspect-ratio: 4 / 3;\r
  overflow: hidden;\r
  background: var(--hs-ph-b);\r
}\r
.cg-hs__shift {\r
  position: absolute;\r
  inset: 0;\r
}\r
.cg-hs__img,\r
.cg-hs__ph {\r
  display: block;\r
  width: 100%;\r
  height: 100%;\r
  transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);\r
}\r
.cg-hs__img {\r
  object-fit: cover;\r
}\r
.cg-hs__ph {\r
  position: relative;\r
  background:\r
    radial-gradient(120% 90% at 20% 0%, color-mix(in oklab, var(--hs-accent) 24%, transparent), transparent 60%),\r
    linear-gradient(calc(150deg + var(--i, 0) * 41deg), var(--hs-ph-a), var(--hs-ph-b) 78%);\r
}\r
.cg-hs[data-decoration='none'] .cg-hs__ph {\r
  background: var(--hs-ph-b);\r
}\r
.cg-hs__num {\r
  position: absolute;\r
  bottom: 12px;\r
  left: 18px;\r
  color: var(--hs-card-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(56px, 7cqi, 96px);\r
  font-weight: 500;\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: -0.05em;\r
  line-height: 1;\r
}\r
a.cg-hs__card:hover .cg-hs__img,\r
a.cg-hs__card:hover .cg-hs__ph,\r
a.cg-hs__card:focus-visible .cg-hs__img,\r
a.cg-hs__card:focus-visible .cg-hs__ph {\r
  transform: scale(1.05);\r
}\r
.cg-hs__cap {\r
  position: relative;\r
  display: grid;\r
  gap: 6px;\r
  padding: 16px 52px 18px 18px;\r
  border-top: 1px solid var(--hs-line);\r
}\r
.cg-hs__meta {\r
  color: var(--hs-muted);\r
  font-size: 12px;\r
  font-variant-numeric: tabular-nums;\r
  letter-spacing: 0.12em;\r
  line-height: 1.5;\r
  text-transform: uppercase;\r
  overflow-wrap: anywhere;\r
}\r
.cg-hs__name {\r
  margin: 0;\r
  color: var(--hs-card-fg);\r
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));\r
  font-size: clamp(19px, 2cqi, 24px);\r
  font-weight: 560;\r
  letter-spacing: -0.015em;\r
  line-height: 1.2;\r
  overflow-wrap: anywhere;\r
}\r
.cg-hs__go {\r
  position: absolute;\r
  top: 16px;\r
  right: 16px;\r
  color: var(--hs-strong);\r
  transition: transform 0.25s ease;\r
}\r
a.cg-hs__card:hover .cg-hs__go,\r
a.cg-hs__card:focus-visible .cg-hs__go {\r
  transform: translate(2px, -2px);\r
}\r
.cg-hs__empty {\r
  margin: 0;\r
  padding: 0 var(--hs-pad) clamp(48px, 7cqi, 96px);\r
  color: var(--hs-muted);\r
  font-size: 15px;\r
  line-height: 1.6;\r
}\r
\r
@container hs (min-width: 768px) {\r
  .cg-hs__head {\r
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);\r
  }\r
}\r
\r
/* Reel layout: wide containers with motion allowed. The pinned view stays while the reel travels. */\r
@media (prefers-reduced-motion: no-preference) {\r
  @container hs (min-width: 768px) {\r
    .cg-hs__track {\r
      --hs-run: max(0px, calc(var(--hs-pad) * 2 + var(--hs-n, 0) * var(--hs-card) + (var(--hs-n, 0) - 1) * var(--hs-gap) - 100cqi));\r
      height: calc(var(--hs-vh) + var(--hs-run));\r
    }\r
    .cg-hs__pin {\r
      position: sticky;\r
      top: 0;\r
      display: grid;\r
      grid-template-rows: auto minmax(0, 1fr);\r
      grid-template-columns: minmax(0, 1fr);\r
      height: var(--hs-vh);\r
      overflow: hidden;\r
      overflow: clip;\r
    }\r
    /* Before the script runs (or without it), the reel can still be scrolled sideways by hand. */\r
    .cg-hs__pin:not([data-ready]) {\r
      overflow-x: auto;\r
    }\r
    .cg-hs__head {\r
      padding-top: clamp(32px, 5cqi, 72px);\r
    }\r
    .cg-hs__progress {\r
      display: flex;\r
    }\r
    .cg-hs__reel {\r
      display: flex;\r
      align-items: center;\r
      width: max-content;\r
      min-height: 0;\r
      padding-top: 4px;\r
      padding-bottom: clamp(24px, 4cqi, 56px);\r
      transform: translate3d(calc(var(--hs-p, 0) * var(--hs-run) * -1), 0, 0);\r
      will-change: transform;\r
    }\r
    .cg-hs__item {\r
      flex: none;\r
      width: var(--hs-card);\r
      height: min(100%, calc(var(--hs-card) * 1.35));\r
    }\r
    .cg-hs__media {\r
      aspect-ratio: auto;\r
      min-height: 40%;\r
    }\r
    /* Images drift a little against the reel. */\r
    .cg-hs__shift {\r
      inset: 0 -8%;\r
      transform: translate3d(clamp(-6%, calc((var(--hs-p, 0) - var(--hs-at, 0)) * -9%), 6%), 0, 0);\r
    }\r
  }\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .cg-hs__img,\r
  .cg-hs__ph,\r
  .cg-hs__go,\r
  .cg-hs__arrow {\r
    transition: none;\r
  }\r
}\r
\r
@media (forced-colors: active) {\r
  .cg-hs {\r
    background: Canvas;\r
    color: CanvasText;\r
  }\r
  .cg-hs__eyebrow,\r
  .cg-hs__title,\r
  .cg-hs__text,\r
  .cg-hs__progress,\r
  .cg-hs__count,\r
  .cg-hs__meta,\r
  .cg-hs__name,\r
  .cg-hs__num,\r
  .cg-hs__empty {\r
    color: CanvasText;\r
  }\r
  .cg-hs__all,\r
  .cg-hs__arrow {\r
    border-color: LinkText;\r
    color: LinkText;\r
  }\r
  .cg-hs__bar {\r
    background: GrayText;\r
  }\r
  .cg-hs__fill {\r
    background: CanvasText;\r
  }\r
  .cg-hs__card {\r
    border-color: CanvasText;\r
    background: Canvas;\r
  }\r
  .cg-hs__go {\r
    color: LinkText;\r
  }\r
  .cg-hs__ph {\r
    background: Canvas;\r
  }\r
  .cg-hs__cap {\r
    border-top-color: CanvasText;\r
  }\r
}\r
\r
.cg-hs[data-format] .cg-hs__pin{--hs-card:min(68cqi,940px)}\r
.cg-hs[data-format=portrait] .cg-hs__pin{--hs-card:min(35cqi,500px)}\r
.cg-hs[data-format] .cg-hs__media{isolation:isolate;box-shadow:0 0 50px color-mix(in srgb,var(--hs-accent) calc(var(--strength)*40%),transparent)}\r
.cg-hs[data-format] .cg-hs__shift{inset:-6% -10%;transform:skewX(var(--slant,0deg)) scale(var(--zoom,1));filter:var(--bend,none)}\r
.cg-hs[data-format] .cg-hs__media:after{content:'';position:absolute;inset:0;pointer-events:none;background:var(--noise);opacity:calc(.48 * var(--texture));mix-blend-mode:overlay}\r
.cg-hs[data-format] .cg-hs__card{border-radius:0}\r
.cg-hs[data-format] .cg-hs__title{font-weight:500;letter-spacing:-.07em}\r
.cg-hs[data-format] .cg-hs__img{transition:transform .85s cubic-bezier(.18,1.32,.28,1)}\r
@container hs (max-width:767px){.cg-hs[data-format=portrait] .cg-hs__media{aspect-ratio:4/5}}\r
@media(prefers-reduced-motion:reduce){.cg-hs[data-format] .cg-hs__img{transform:none!important;transition:none}}\r
`;export{e as default};