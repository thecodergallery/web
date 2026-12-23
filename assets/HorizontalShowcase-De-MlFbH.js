var e=`.cg-hs {
  --hs-accent: var(--cg-accent, var(--hs-accent-prop, #ead2a4));
  --hs-focus: var(--cg-focus, var(--hs-accent));
  --hs-vh: var(--hs-vh-prop, var(--hs-vh-js, 100svh));
  --hs-pad: clamp(20px, 5cqi, 72px);
  --hs-gap: clamp(16px, 2.2cqi, 32px);
  --hs-card: clamp(260px, 32cqi, 420px);
  position: relative;
  box-sizing: border-box;
  display: block;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  container: hs / inline-size;
  isolation: isolate;
  color: var(--hs-fg);
  background:
    radial-gradient(70% 50% at 100% 0%, var(--hs-glow), transparent 70%),
    linear-gradient(180deg, transparent 60%, var(--hs-glow-2)),
    var(--hs-bg);
  font-family: var(--cg-font-body, ui-sans-serif, system-ui, sans-serif);
}
.cg-hs[data-theme='dark'] {
  --hs-bg: var(--cg-bg, #0f0e0c);
  --hs-fg: var(--cg-fg, #f4efe6);
  --hs-muted: var(--cg-muted, #bdb4a6);
  --hs-card-bg: var(--cg-card, #1a1815);
  --hs-card-fg: var(--cg-card-fg, var(--hs-fg));
  --hs-line: var(--cg-border, rgb(244 239 230 / 0.14));
  --hs-strong: color-mix(in oklab, var(--hs-accent) 88%, #fff);
  --hs-glow: color-mix(in oklab, var(--hs-accent) 13%, transparent);
  --hs-glow-2: color-mix(in oklab, var(--hs-accent) 6%, transparent);
  --hs-ph-a: color-mix(in oklab, var(--hs-accent) 34%, var(--hs-card-bg));
  --hs-ph-b: color-mix(in oklab, var(--hs-accent) 6%, var(--hs-card-bg));
}
.cg-hs[data-theme='light'] {
  --hs-bg: var(--cg-bg, #f4f0e8);
  --hs-fg: var(--cg-fg, #1b1916);
  --hs-muted: var(--cg-muted, #4f483f);
  --hs-card-bg: var(--cg-card, #fffdf8);
  --hs-card-fg: var(--cg-card-fg, var(--hs-fg));
  --hs-line: var(--cg-border, rgb(27 25 22 / 0.14));
  --hs-strong: color-mix(in oklab, var(--hs-accent) 32%, #1b1916);
  --hs-glow: color-mix(in oklab, var(--hs-accent) 30%, transparent);
  --hs-glow-2: color-mix(in oklab, var(--hs-accent) 14%, transparent);
  --hs-ph-a: color-mix(in oklab, var(--hs-accent) 72%, #fff);
  --hs-ph-b: color-mix(in oklab, var(--hs-accent) 22%, #fff);
}
.cg-hs[data-decoration='none'] {
  background: var(--hs-bg);
}

/* Header: headline on the left, text, link and progress on the right. */
.cg-hs__head {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 18px 48px;
  align-items: end;
  padding: clamp(48px, 7cqi, 96px) var(--hs-pad) clamp(24px, 3cqi, 40px);
}
.cg-hs__intro,
.cg-hs__aside {
  min-width: 0;
}
.cg-hs__eyebrow {
  margin: 0 0 14px;
  color: var(--hs-strong);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.22em;
  line-height: 1.4;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-hs__title {
  max-width: 18ch;
  margin: 0;
  color: var(--hs-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(32px, 5cqi, 64px);
  font-weight: 560;
  letter-spacing: -0.03em;
  line-height: 1.02;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.cg-hs__text {
  max-width: 46ch;
  margin: 0;
  color: var(--hs-muted);
  font-size: clamp(15px, 1.5cqi, 17px);
  line-height: 1.6;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}
.cg-hs__all {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  margin-top: 14px;
  padding: 0 2px;
  border-bottom: 1px solid var(--hs-strong);
  color: var(--hs-fg);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.cg-hs__arrow {
  flex: none;
  color: var(--hs-strong);
  transition: transform 0.25s ease;
}
.cg-hs__all:hover .cg-hs__arrow {
  transform: translateX(3px);
}
.cg-hs__all:focus-visible {
  outline: 2px solid var(--hs-focus);
  outline-offset: 3px;
}
.cg-hs__progress {
  display: none;
  align-items: center;
  gap: 14px;
  margin-top: 18px;
  color: var(--hs-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.cg-hs__count {
  flex: none;
  color: var(--hs-fg);
}
.cg-hs__bar {
  position: relative;
  flex: 1 1 auto;
  min-width: 48px;
  max-width: 220px;
  height: 2px;
  overflow: hidden;
  background: var(--hs-line);
}
.cg-hs__fill {
  position: absolute;
  inset: 0;
  background: var(--hs-strong);
  transform: scaleX(var(--hs-p, 0));
  transform-origin: 0 50%;
}
.cg-hs__cue {
  flex: none;
}

/* Stacked layout: the default, for narrow containers and reduced motion. */
.cg-hs__reel {
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: var(--hs-gap);
  margin: 0;
  padding: 0 var(--hs-pad) clamp(48px, 7cqi, 96px);
  list-style: none;
}
.cg-hs__item {
  position: relative;
  min-width: 0;
}
.cg-hs__card {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border: 1px solid var(--hs-line);
  border-radius: 6px;
  background: var(--hs-card-bg);
  color: var(--hs-card-fg);
  text-decoration: none;
}
a.cg-hs__card:focus-visible {
  outline: 2px solid var(--hs-focus);
  outline-offset: 3px;
}
.cg-hs__media {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--hs-ph-b);
}
.cg-hs__shift {
  position: absolute;
  inset: 0;
}
.cg-hs__img,
.cg-hs__ph {
  display: block;
  width: 100%;
  height: 100%;
  transition: transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.cg-hs__img {
  object-fit: cover;
}
.cg-hs__ph {
  position: relative;
  background:
    radial-gradient(120% 90% at 20% 0%, color-mix(in oklab, var(--hs-accent) 24%, transparent), transparent 60%),
    linear-gradient(calc(150deg + var(--i, 0) * 41deg), var(--hs-ph-a), var(--hs-ph-b) 78%);
}
.cg-hs[data-decoration='none'] .cg-hs__ph {
  background: var(--hs-ph-b);
}
.cg-hs__num {
  position: absolute;
  bottom: 12px;
  left: 18px;
  color: var(--hs-card-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(56px, 7cqi, 96px);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.05em;
  line-height: 1;
}
a.cg-hs__card:hover .cg-hs__img,
a.cg-hs__card:hover .cg-hs__ph,
a.cg-hs__card:focus-visible .cg-hs__img,
a.cg-hs__card:focus-visible .cg-hs__ph {
  transform: scale(1.05);
}
.cg-hs__cap {
  position: relative;
  display: grid;
  gap: 6px;
  padding: 16px 52px 18px 18px;
  border-top: 1px solid var(--hs-line);
}
.cg-hs__meta {
  color: var(--hs-muted);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.12em;
  line-height: 1.5;
  text-transform: uppercase;
  overflow-wrap: anywhere;
}
.cg-hs__name {
  margin: 0;
  color: var(--hs-card-fg);
  font-family: var(--cg-font-display, var(--cg-font-body, ui-sans-serif, system-ui, sans-serif));
  font-size: clamp(19px, 2cqi, 24px);
  font-weight: 560;
  letter-spacing: -0.015em;
  line-height: 1.2;
  overflow-wrap: anywhere;
}
.cg-hs__go {
  position: absolute;
  top: 16px;
  right: 16px;
  color: var(--hs-strong);
  transition: transform 0.25s ease;
}
a.cg-hs__card:hover .cg-hs__go,
a.cg-hs__card:focus-visible .cg-hs__go {
  transform: translate(2px, -2px);
}
.cg-hs__empty {
  margin: 0;
  padding: 0 var(--hs-pad) clamp(48px, 7cqi, 96px);
  color: var(--hs-muted);
  font-size: 15px;
  line-height: 1.6;
}

@container hs (min-width: 768px) {
  .cg-hs__head {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  }
}

/* Reel layout: wide containers with motion allowed. The pinned view stays while the reel travels. */
@media (prefers-reduced-motion: no-preference) {
  @container hs (min-width: 768px) {
    .cg-hs__track {
      --hs-run: max(0px, calc(var(--hs-pad) * 2 + var(--hs-n, 0) * var(--hs-card) + (var(--hs-n, 0) - 1) * var(--hs-gap) - 100cqi));
      height: calc(var(--hs-vh) + var(--hs-run));
    }
    .cg-hs__pin {
      position: sticky;
      top: 0;
      display: grid;
      grid-template-rows: auto minmax(0, 1fr);
      grid-template-columns: minmax(0, 1fr);
      height: var(--hs-vh);
      overflow: hidden;
      overflow: clip;
    }
    /* Before the script runs (or without it), the reel can still be scrolled sideways by hand. */
    .cg-hs__pin:not([data-ready]) {
      overflow-x: auto;
    }
    .cg-hs__head {
      padding-top: clamp(32px, 5cqi, 72px);
    }
    .cg-hs__progress {
      display: flex;
    }
    .cg-hs__reel {
      display: flex;
      align-items: center;
      width: max-content;
      min-height: 0;
      padding-top: 4px;
      padding-bottom: clamp(24px, 4cqi, 56px);
      transform: translate3d(calc(var(--hs-p, 0) * var(--hs-run) * -1), 0, 0);
      will-change: transform;
    }
    .cg-hs__item {
      flex: none;
      width: var(--hs-card);
      height: min(100%, calc(var(--hs-card) * 1.35));
    }
    .cg-hs__media {
      aspect-ratio: auto;
      min-height: 40%;
    }
    /* Images drift a little against the reel. */
    .cg-hs__shift {
      inset: 0 -8%;
      transform: translate3d(clamp(-6%, calc((var(--hs-p, 0) - var(--hs-at, 0)) * -9%), 6%), 0, 0);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .cg-hs__img,
  .cg-hs__ph,
  .cg-hs__go,
  .cg-hs__arrow {
    transition: none;
  }
}

@media (forced-colors: active) {
  .cg-hs {
    background: Canvas;
    color: CanvasText;
  }
  .cg-hs__eyebrow,
  .cg-hs__title,
  .cg-hs__text,
  .cg-hs__progress,
  .cg-hs__count,
  .cg-hs__meta,
  .cg-hs__name,
  .cg-hs__num,
  .cg-hs__empty {
    color: CanvasText;
  }
  .cg-hs__all,
  .cg-hs__arrow {
    border-color: LinkText;
    color: LinkText;
  }
  .cg-hs__bar {
    background: GrayText;
  }
  .cg-hs__fill {
    background: CanvasText;
  }
  .cg-hs__card {
    border-color: CanvasText;
    background: Canvas;
  }
  .cg-hs__go {
    color: LinkText;
  }
  .cg-hs__ph {
    background: Canvas;
  }
  .cg-hs__cap {
    border-top-color: CanvasText;
  }
}

.cg-hs[data-format] .cg-hs__pin{--hs-card:min(68cqi,940px)}
.cg-hs[data-format=portrait] .cg-hs__pin{--hs-card:min(35cqi,500px)}
.cg-hs[data-format] .cg-hs__media{isolation:isolate;box-shadow:0 0 50px color-mix(in srgb,var(--hs-accent) calc(var(--strength)*40%),transparent)}
.cg-hs[data-format] .cg-hs__shift{inset:-6% -10%;transform:skewX(var(--slant,0deg)) scale(var(--zoom,1));filter:var(--bend,none)}
.cg-hs[data-format] .cg-hs__media:after{content:'';position:absolute;inset:0;pointer-events:none;background:var(--noise);opacity:calc(.48 * var(--texture));mix-blend-mode:overlay}
.cg-hs[data-format] .cg-hs__card{border-radius:0}
.cg-hs[data-format] .cg-hs__title{font-weight:500;letter-spacing:-.07em}
.cg-hs[data-format] .cg-hs__img{transition:transform .85s cubic-bezier(.18,1.32,.28,1)}
@container hs (max-width:767px){.cg-hs[data-format=portrait] .cg-hs__media{aspect-ratio:4/5}}
@media(prefers-reduced-motion:reduce){.cg-hs[data-format] .cg-hs__img{transform:none!important;transition:none}}
`;export{e as default};