var e=`import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type RefObject,
} from 'react';

// Styles ship inside the component so this file works on its own.
const STYLES = \`.event-template{--of-bg: var(--cg-bg, #f1eee7);--of-card: var(--cg-card, #f8f6f1);--of-panel: #e6e1d6;--of-fg: var(--cg-fg, #161514);--of-ink: #161514;--of-paper: #f1eee7;--of-signal: color-mix(in srgb, var(--of-accent) 86%, #000000);--of-display: var(--cg-font-display, Anybody, "Arial Narrow", "Helvetica Neue", sans-serif);--of-sans: var(--cg-font-body, "Instrument Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif);--of-mono: "Martian Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;--of-tabs: 58px;--of-gutter: clamp(18px, 3.4cqi, 60px);--of-pad: max(var(--of-gutter), calc((100cqi - 1600px)/2) );--of-pad-r: calc(var(--of-pad) + var(--of-tabs));--of-space: clamp(80px, 8.6cqi, 156px);--of-ease: cubic-bezier(.25, .7, .2, 1);container-type:inline-size;position:relative;overflow-x:clip;background:var(--of-bg);color:var(--of-fg);font-family:var(--of-sans);font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.event-template[data-theme=dark]{--of-bg: var(--cg-bg, #141312);--of-card: var(--cg-card, #1c1b19);--of-panel: #23221f;--of-fg: var(--cg-fg, #ece8e0);--of-signal: color-mix(in srgb, var(--of-accent) 62%, #ffffff)}.event-template{--of-muted: var(--cg-muted, color-mix(in srgb, var(--of-fg) 70%, transparent));--of-faint: color-mix(in srgb, var(--of-fg) 66%, transparent);--of-line: var(--cg-border, color-mix(in srgb, var(--of-fg) 14%, transparent));--of-line-strong: color-mix(in srgb, var(--of-fg) 34%, transparent);--of-soft: color-mix(in srgb, var(--of-accent) 12%, var(--of-bg))}.event-template *,.event-template *:before,.event-template *:after{box-sizing:border-box}:where(.event-template) :where(h1,h2,h3,p,figure,dl,dd,ul,ol){margin:0;padding:0}:where(.event-template) :where(ul,ol){list-style:none}:where(.event-template) :where(img,svg){display:block;max-width:100%}:where(.event-template) :where(a){color:inherit;text-decoration:none}:where(.event-template) :where(button,input,select){font:inherit;color:inherit;letter-spacing:inherit}:where(.event-template) :where(button){cursor:pointer;background:none;border:0;padding:0}:where(.event-template) :where(h1,h2,h3){font-family:var(--of-display);font-weight:700;line-height:1.02;letter-spacing:-.01em;text-wrap:balance}.event-template :focus-visible{outline:2px solid var(--of-signal);outline-offset:3px}.event-template [tabindex="-1"]:focus{outline:none}.event-template .ev-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.event-template .ev-label,.event-template .ev-kicker{font-family:var(--of-mono);font-size:11px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--of-muted)}.event-template .ev-kicker{color:var(--of-signal)}.event-template .ev-arrow{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s var(--of-ease)}.event-template .ev-button{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:52px;padding:0 24px;border-radius:999px;background:var(--of-accent);color:var(--of-on-accent);font-size:15px;font-weight:600;white-space:nowrap;transition:background-color .3s var(--of-ease),color .3s var(--of-ease)}.event-template .ev-button:hover:not(:is(:disabled, [aria-disabled='true'])){background:var(--of-fg);color:var(--of-bg)}.event-template .ev-button:hover:not(:is(:disabled, [aria-disabled='true'])) .ev-arrow,.event-template .ev-link:hover .ev-arrow{transform:translate(3px)}.event-template .ev-button:is(:disabled, [aria-disabled='true']){opacity:.45;cursor:not-allowed}.event-template .ev-button[data-wide]{width:100%}.event-template .ev-link{display:inline-flex;align-items:center;gap:8px;min-height:40px;font-size:15px;font-weight:600;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}.event-template .ev-tabs{position:sticky;top:0;z-index:40;height:0}.event-template .ev-tabs__row{position:absolute;top:22px;right:0}.event-template .ev-tabs__row ol{display:flex;flex-direction:column;align-items:flex-end;gap:3px}.event-template .ev-tab{display:flex;align-items:center;gap:10px;width:46px;padding:12px 0;border:1px solid var(--of-line-strong);border-left:0;border-radius:0 8px 8px 0;background:var(--of-card);color:var(--of-muted);writing-mode:vertical-rl;transform:rotate(180deg) translate(0);font-size:12.5px;font-weight:600;letter-spacing:.02em;white-space:nowrap;transition:width .35s var(--of-ease),background-color .3s var(--of-ease),color .3s var(--of-ease),border-color .3s var(--of-ease)}.event-template .ev-tab__n{font-family:var(--of-mono);font-size:10px;font-weight:400;writing-mode:horizontal-tb;transform:rotate(180deg)}.event-template .ev-tab:hover{color:var(--of-fg);border-color:var(--of-fg)}.event-template .ev-tab[aria-current=true]{width:58px;background:var(--of-fg);border-color:var(--of-fg);color:var(--of-bg)}.event-template .ev-tab[data-kind=tickets]{background:var(--of-accent);border-color:var(--of-accent);color:var(--of-on-accent)}.event-template .ev-tab[data-kind=tickets][aria-current=true]{box-shadow:inset -4px 0 0 var(--of-fg)}.event-template .ev-page{display:block}.event-template .ev-hero{display:grid;gap:clamp(28px,3.4cqi,56px);padding:22px var(--of-pad-r) 0 var(--of-pad)}.event-template .ev-hero__mast{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:10px 28px;padding-bottom:18px;border-bottom:2px solid var(--of-fg)}.event-template .ev-brand{font-family:var(--of-display);font-size:clamp(30px,3cqi,46px);font-weight:800;font-stretch:140%;font-variation-settings:"wdth" 140;line-height:1;letter-spacing:-.02em}.event-template .ev-brand__year{color:var(--of-signal)}.event-template .ev-hero__meta{display:flex;flex-wrap:wrap;gap:6px 22px;font-family:var(--of-mono);font-size:12px;letter-spacing:.04em;text-transform:uppercase}.event-template .ev-hero__meta span+span:before{content:"";display:inline-block;width:6px;height:6px;margin-right:22px;border-radius:50%;background:var(--of-signal);vertical-align:.1em}.event-template .ev-hero__grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,330px);gap:clamp(28px,4cqi,80px);align-items:start}.event-template .ev-poster{display:grid;gap:clamp(12px,1.4cqi,22px);text-align:center}.event-template .ev-poster__title{justify-self:center;max-width:30ch;font-family:var(--of-sans);font-size:clamp(18px,1.5cqi,23px);font-weight:500;line-height:1.35;letter-spacing:0}.event-template .ev-poster__hint{font-family:var(--of-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--of-muted)}.event-template .ev-bill{display:flex;flex-wrap:wrap;justify-content:center;align-items:baseline;gap:.05em 0}.event-template .ev-bill li{display:inline-flex;align-items:baseline}.event-template .ev-bill li+li:before{content:"/";padding:0 .32em;color:var(--of-signal);font-weight:400}.event-template .ev-bill__name{font-family:var(--of-display);line-height:1;text-transform:uppercase;text-decoration:underline;text-decoration-color:transparent;text-decoration-thickness:.06em;text-underline-offset:.12em;transition:color .25s var(--of-ease),text-decoration-color .25s var(--of-ease)}.event-template .ev-bill__name:hover{text-decoration-color:currentColor}.event-template .ev-bill__name[aria-pressed=true]{color:var(--of-signal);text-decoration-color:currentColor}.event-template .ev-bill[data-tier="1"]{font-size:clamp(38px,5.6cqi,104px);padding-bottom:.08em;border-bottom:1px solid var(--of-line)}.event-template .ev-bill[data-tier="1"]{flex-direction:column;align-items:center}.event-template .ev-bill[data-tier="1"] li{font-size:inherit}.event-template .ev-bill[data-tier="1"] li+li:before{content:none}.event-template .ev-bill[data-tier="1"] .ev-bill__name{font-size:1em;font-weight:800;font-stretch:120%;font-variation-settings:"wdth" 120;letter-spacing:-.025em}.event-template .ev-bill[data-tier="2"]{font-size:clamp(24px,3cqi,52px);padding-bottom:.2em;border-bottom:1px solid var(--of-line)}.event-template .ev-bill[data-tier="2"] .ev-bill__name{font-size:1em;font-weight:700;font-stretch:85%;font-variation-settings:"wdth" 85}.event-template .ev-bill[data-tier="3"]{font-size:clamp(17px,1.8cqi,30px)}.event-template .ev-bill[data-tier="3"] .ev-bill__name{font-size:1em;font-weight:600;font-stretch:62%;font-variation-settings:"wdth" 62;letter-spacing:.02em}.event-template .ev-badge{position:relative;padding-top:26px}.event-template .ev-badge__clip{position:absolute;top:0;left:50%;width:54px;height:34px;border:2px solid var(--of-fg);border-bottom:0;border-radius:8px 8px 0 0;transform:translate(-50%)}.event-template .ev-badge__clip:after{content:"";position:absolute;left:50%;top:22px;width:22px;height:6px;border-radius:3px;background:var(--of-bg);border:2px solid var(--of-fg);transform:translate(-50%)}.event-template .ev-badge__card{position:relative;display:grid;gap:6px;padding:16px 16px 14px;border:1px solid var(--of-line-strong);border-radius:12px;background:var(--of-card)}.event-template .ev-badge__head{display:flex;justify-content:space-between;padding-bottom:10px;font-family:var(--of-mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase}.event-template .ev-badge__head span:last-child{padding:2px 8px;border-radius:999px;background:var(--of-accent);color:var(--of-on-accent)}.event-template .ev-badge__photo{width:100%;aspect-ratio:4 / 5;height:auto;margin-bottom:8px;border-radius:6px;object-fit:cover;background:var(--of-panel);filter:grayscale(1) contrast(1.05);animation:of-fade .45s var(--of-ease) both}@keyframes of-fade{0%{opacity:0}}.event-template .ev-badge__name{font-family:var(--of-display);font-size:28px;font-weight:800;font-stretch:110%;font-variation-settings:"wdth" 110;line-height:1}.event-template .ev-badge__role{font-size:14px;color:var(--of-muted)}.event-template .ev-badge__talk{padding-top:8px;border-top:1px dashed var(--of-line-strong);font-size:17px;font-weight:500;line-height:1.3}.event-template .ev-badge__slot{display:flex;flex-wrap:wrap;gap:4px 12px;font-family:var(--of-mono);font-size:11px;color:var(--of-muted)}.event-template .ev-hero__foot{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;align-items:end;gap:20px clamp(24px,3cqi,56px);padding:22px 0;border-top:2px solid var(--of-fg);border-bottom:1px solid var(--of-line)}.event-template .ev-count{display:grid;gap:6px}.event-template .ev-count__parts{display:flex;flex-wrap:wrap;gap:4px 20px;font-size:14px;color:var(--of-muted)}.event-template .ev-count__parts b{font-family:var(--of-display);font-size:clamp(30px,2.8cqi,44px);font-weight:800;font-variant-numeric:tabular-nums;line-height:1;color:var(--of-fg)}.event-template .ev-early{display:grid;gap:10px}.event-template .ev-early strong{color:var(--of-fg);font-weight:500}.event-template .ev-early__bar{height:10px;border:1px solid var(--of-fg);border-radius:999px;padding:2px}.event-template .ev-early__bar i{display:block;height:100%;border-radius:999px;background:var(--of-accent)}.event-template .ev-section{padding:var(--of-space) var(--of-pad-r) 0 var(--of-pad);scroll-margin-top:0}.event-template .ev-head{display:grid;grid-template-columns:120px minmax(0,1fr) minmax(0,.7fr);gap:14px clamp(20px,3cqi,56px);align-items:start;padding-top:16px;margin-bottom:clamp(32px,4cqi,64px);border-top:2px solid var(--of-fg)}.event-template .ev-head h2{font-size:clamp(34px,4.4cqi,74px);font-stretch:92%;font-variation-settings:"wdth" 92}.event-template .ev-head>p:last-child{padding-top:6px;color:var(--of-muted);font-size:clamp(16px,1.15cqi,18px)}.event-template .ev-head>p:last-child a{color:var(--of-fg);text-decoration:underline;text-underline-offset:3px}.event-template .ev-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px}.event-template .ev-chips button{display:inline-flex;align-items:center;gap:10px;min-height:42px;padding:0 16px;border:1px solid var(--of-line-strong);border-radius:999px;font-size:14px;font-weight:500;transition:background-color .25s var(--of-ease),color .25s var(--of-ease),border-color .25s var(--of-ease)}.event-template .ev-chips button:hover{border-color:var(--of-fg)}.event-template .ev-chips button[aria-pressed=true]{background:var(--of-fg);border-color:var(--of-fg);color:var(--of-bg)}.event-template .ev-chips__n{font-family:var(--of-mono);font-size:11px;opacity:.75}.event-template .ev-people{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));border-top:1px solid var(--of-line-strong);border-left:1px solid var(--of-line)}.event-template .ev-person{display:grid;grid-template-columns:104px minmax(0,1fr);gap:18px;align-items:start;padding:20px;border-right:1px solid var(--of-line);border-bottom:1px solid var(--of-line);animation:of-fade .4s var(--of-ease) both}.event-template .ev-person img{width:104px;height:130px;border-radius:4px;object-fit:cover;background:var(--of-panel);filter:grayscale(1);transition:filter .4s var(--of-ease)}.event-template .ev-person:hover img,.event-template .ev-person[data-open] img{filter:none}.event-template .ev-person__text{display:grid;gap:4px;min-width:0}.event-template .ev-person__topic{font-family:var(--of-mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--of-signal)}.event-template .ev-person h3{font-size:24px;font-stretch:100%}.event-template .ev-person__role{font-size:14px;color:var(--of-muted)}.event-template .ev-person__talk{padding-top:6px;font-size:16px;font-weight:500;line-height:1.35}.event-template .ev-person__slot{font-family:var(--of-mono);font-size:11px;color:var(--of-muted)}.event-template .ev-person .ev-link{justify-self:start;min-height:36px;font-size:14px}.event-template .ev-person__bio{font-size:15px;color:var(--of-muted)}.event-template .ev-person__bio[hidden]{display:none}.event-template .ev-board-tools{display:grid;grid-template-columns:minmax(200px,260px) minmax(0,1fr);gap:18px clamp(20px,3cqi,48px);align-items:end;margin-bottom:18px}.event-template .ev-select,.event-template .ev-scrub{display:grid;gap:8px}.event-template .ev-select select{min-height:48px;padding:0 14px;border:1px solid var(--of-line-strong);border-radius:8px;background:var(--of-card);font-size:16px}.event-template .ev-scrub__out{margin-left:8px;padding:2px 8px;border-radius:999px;background:var(--of-fg);color:var(--of-bg);font-variant-numeric:tabular-nums}.event-template .ev-scrub input{width:100%;height:48px;margin:0;background:transparent;accent-color:var(--of-accent);cursor:pointer;appearance:none;-webkit-appearance:none}.event-template .ev-scrub input::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:repeating-linear-gradient(90deg,var(--of-line-strong) 0 1px,transparent 1px 10%),var(--of-line)}.event-template .ev-scrub input::-moz-range-track{height:4px;border-radius:2px;background:var(--of-line)}.event-template .ev-scrub input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;margin-top:-9px;border:2px solid var(--of-bg);border-radius:50%;background:var(--of-accent);box-shadow:0 0 0 1px var(--of-fg)}.event-template .ev-scrub input::-moz-range-thumb{width:18px;height:18px;border:2px solid var(--of-bg);border-radius:50%;background:var(--of-accent);box-shadow:0 0 0 1px var(--of-fg)}.event-template .ev-scrub input:focus-visible{outline-offset:0}.event-template .ev-now{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:22px;border:1px solid var(--of-fg);border-radius:10px;overflow:hidden}.event-template .ev-now__room{display:grid;gap:4px;align-content:start;padding:16px 18px;background:var(--of-card)}.event-template .ev-now__room+.ev-now__room{border-left:1px solid var(--of-line-strong)}.event-template .ev-now__title{font-size:18px;font-weight:600;line-height:1.3}.event-template .ev-now__room[data-free] .ev-now__title{color:var(--of-muted)}.event-template .ev-now__meta{font-size:14px;color:var(--of-muted)}.event-template .ev-board-wrap{overflow-x:auto;border:1px solid var(--of-line-strong);border-radius:10px;background:var(--of-card)}.event-template .ev-board{--of-row: 7px;position:relative;display:grid;grid-template-columns:64px repeat(3,minmax(190px,1fr));grid-template-rows:44px repeat(var(--of-rows),var(--of-row));min-width:660px;padding:0 12px 12px 0;column-gap:8px;background-image:repeating-linear-gradient(to bottom,transparent 0 calc(var(--of-row) * 12 - 1px),var(--of-line) calc(var(--of-row) * 12 - 1px) calc(var(--of-row) * 12));background-position:0 44px;background-repeat:no-repeat;background-size:100% calc(100% - 56px)}.event-template .ev-board__room{grid-row:1;align-self:center;font-family:var(--of-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase}.event-template .ev-board__hour{grid-column:1;align-self:start;padding-left:12px;font-family:var(--of-mono);font-size:10.5px;color:var(--of-muted);transform:translateY(-.6em)}.event-template .ev-board__line{position:absolute;left:52px;right:0;top:calc(44px + var(--of-at) * var(--of-row));z-index:3;height:0;border-top:2px solid var(--of-accent);pointer-events:none;transition:top .18s var(--of-ease)}.event-template .ev-board__line b{position:absolute;left:-48px;top:-10px;padding:1px 5px;border-radius:4px;background:var(--of-accent);color:var(--of-on-accent);font-family:var(--of-mono);font-size:10px;font-weight:500}.event-template .ev-slot{position:relative;z-index:1;display:grid;align-content:start;gap:2px;min-width:0;margin:2px 0;padding:8px 10px;overflow:hidden;border:1px solid var(--of-line-strong);border-left:3px solid var(--of-fg);border-radius:4px;background:var(--of-bg);transition:background-color .25s var(--of-ease),border-color .25s var(--of-ease),opacity .25s var(--of-ease)}.event-template .ev-slot[data-all]{border:1px dashed var(--of-line-strong);background:transparent;text-align:center;justify-items:center}.event-template .ev-slot[data-kind=Workshop]{border-left-style:double;border-left-width:4px}.event-template .ev-slot[data-live]{border-color:var(--of-accent);background:var(--of-soft)}.event-template .ev-slot__time{font-family:var(--of-mono);font-size:10px;color:var(--of-muted)}.event-template .ev-slot__title{font-family:var(--of-sans);font-size:14px;font-weight:600;line-height:1.25;letter-spacing:0}.event-template .ev-slot__time{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.event-template .ev-slot__who{font-family:var(--of-sans);font-size:11.5px}.event-template .ev-slot[data-short]{grid-auto-flow:column;justify-content:start;align-items:baseline;gap:10px;padding-top:5px;padding-bottom:5px}.event-template .ev-slot[data-short][data-all]{justify-content:center}.event-template .ev-tickets{display:grid;grid-template-columns:minmax(0,1fr) minmax(290px,360px);gap:clamp(20px,2.6cqi,44px);align-items:start}.event-template .ev-tiers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.event-template .ev-tier{display:grid;grid-template-rows:auto auto 1fr auto;gap:14px;padding:20px;border:1px solid var(--of-line-strong);border-radius:12px;transition:border-color .25s var(--of-ease),background-color .25s var(--of-ease)}.event-template .ev-tier[data-picked]{border-color:var(--of-fg);background:var(--of-card)}.event-template .ev-tier__top{display:grid;gap:10px}.event-template .ev-tier h3{font-size:22px;font-stretch:100%}.event-template .ev-tier__price{display:flex;align-items:baseline;gap:10px}.event-template .ev-tier__price strong{font-family:var(--of-display);font-size:clamp(36px,3.2cqi,50px);font-weight:800;line-height:1;font-variant-numeric:tabular-nums}.event-template .ev-tier__price s,.event-template .ev-tier__line{font-size:15px;color:var(--of-muted)}.event-template .ev-tier__list{display:grid;gap:6px;align-content:start;padding-top:12px;border-top:1px dashed var(--of-line-strong);font-size:14.5px}.event-template .ev-tier__list li{display:flex;gap:10px}.event-template .ev-tier__list li:before{content:"+";flex:none;font-family:var(--of-mono);color:var(--of-signal)}.event-template .ev-stepper{display:grid;grid-template-columns:44px 1fr 44px;align-items:center;border:1px solid var(--of-line-strong);border-radius:999px}.event-template .ev-stepper button{display:grid;place-items:center;height:44px;border-radius:999px}.event-template .ev-stepper button:hover:not(:is(:disabled, [aria-disabled='true'])){background:var(--of-fg);color:var(--of-bg)}.event-template .ev-stepper button:is(:disabled, [aria-disabled='true']){opacity:.35;cursor:not-allowed}.event-template .ev-stepper svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}.event-template .ev-stepper output{font-family:var(--of-mono);font-size:16px;text-align:center}.event-template .ev-receipt{position:sticky;top:24px;display:grid;gap:16px;padding:22px;border:1px solid var(--of-fg);border-radius:12px;background:var(--of-card)}.event-template .ev-receipt__title{font-family:var(--of-display);font-size:26px;font-weight:800;line-height:1}.event-template .ev-receipt__empty{color:var(--of-muted)}.event-template .ev-receipt__lines{display:grid;font-family:var(--of-mono);font-size:12.5px}.event-template .ev-receipt__lines div{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px dashed var(--of-line-strong)}.event-template .ev-receipt__lines dd{font-variant-numeric:tabular-nums;white-space:nowrap}.event-template .ev-receipt__lines [data-k=team]{color:var(--of-signal)}.event-template .ev-receipt__lines [data-k=total]{padding-top:14px;border-bottom:0;font-family:var(--of-sans);font-size:17px;font-weight:600}.event-template .ev-receipt__lines [data-k=total] dd{font-family:var(--of-display);font-size:28px;font-weight:800;line-height:1}.event-template .ev-receipt__note:empty{display:none}.event-template .ev-receipt__note{padding:10px 12px;border-radius:8px;background:var(--of-soft);font-size:14px}.event-template .ev-receipt__fine{font-size:13px;color:var(--of-muted)}.event-template .ev-venue{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(24px,3.4cqi,64px);align-items:start}.event-template .ev-plan{display:grid;gap:10px;padding:clamp(14px,1.6cqi,24px);border:1px solid var(--of-line-strong);border-radius:12px;background:var(--of-card)}.event-template .ev-plan svg{width:100%;height:auto}.event-template .ev-plan__outline{fill:none;stroke:var(--of-fg);stroke-width:1.2}.event-template .ev-plan__room{cursor:pointer}.event-template .ev-plan__room rect{fill:transparent;stroke:var(--of-fg);stroke-width:.6;transition:fill .25s var(--of-ease)}.event-template .ev-plan__room:hover rect{fill:var(--of-soft)}.event-template .ev-plan__room[data-on] rect{fill:var(--of-accent);stroke:var(--of-accent)}.event-template .ev-plan__room text{fill:var(--of-fg);font-family:var(--of-mono);font-size:4.2px;letter-spacing:.04em;text-transform:uppercase}.event-template .ev-plan__room[data-on] text{fill:var(--of-on-accent)}.event-template .ev-plan__door{stroke:var(--of-signal);stroke-width:3}.event-template .ev-plan figcaption{font-size:13px;color:var(--of-muted)}.event-template .ev-venue__side{display:grid;gap:22px}.event-template .ev-spaces{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.event-template .ev-spaces button{display:grid;gap:2px;min-height:54px;padding:8px 12px;border:1px solid var(--of-line-strong);border-radius:8px;text-align:left;font-size:15px;font-weight:500;transition:background-color .25s var(--of-ease),color .25s var(--of-ease),border-color .25s var(--of-ease)}.event-template .ev-spaces button:hover{border-color:var(--of-fg)}.event-template .ev-spaces button[aria-pressed=true]{background:var(--of-fg);border-color:var(--of-fg);color:var(--of-bg)}.event-template .ev-spaces__seats{font-family:var(--of-mono);font-size:10.5px;font-weight:400;opacity:.8}.event-template .ev-space{display:grid;gap:8px;padding-top:18px;border-top:2px solid var(--of-fg);animation:of-fade .35s var(--of-ease) both}.event-template .ev-space h3{font-size:30px}.event-template .ev-space__level{font-family:var(--of-mono);font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--of-signal)}.event-template .ev-space ul{display:grid;gap:4px;font-size:15px;color:var(--of-muted)}.event-template .ev-space li:before{content:"\\\\2014  "}.event-template .ev-route div{display:grid;grid-template-columns:90px minmax(0,1fr);gap:12px;padding:10px 0;border-top:1px solid var(--of-line);font-size:15px}.event-template .ev-route dt{font-family:var(--of-mono);font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--of-muted);padding-top:3px}.event-template .ev-wall{display:grid;border-top:1px solid var(--of-line-strong)}.event-template .ev-wall__tier{display:grid;grid-template-columns:140px minmax(0,1fr);gap:16px;align-items:center;padding:22px 0;border-bottom:1px solid var(--of-line)}.event-template .ev-wall__tier ul{display:flex;flex-wrap:wrap;align-items:center;gap:14px clamp(24px,3.6cqi,64px)}.event-template .ev-wall__tier:first-child li{font-size:clamp(40px,4.6cqi,76px)!important}.event-template .ev-wall li{font-size:clamp(22px,2cqi,32px);line-height:1}.event-template .ev-wall li[data-style=wide]{font-family:var(--of-display);font-weight:800;font-stretch:150%;font-variation-settings:"wdth" 150;letter-spacing:-.03em}.event-template .ev-wall li[data-style=tight]{font-family:var(--of-display);font-weight:700;font-stretch:55%;font-variation-settings:"wdth" 55}.event-template .ev-wall li[data-style=mono]{font-family:var(--of-mono);font-size:clamp(18px,1.6cqi,26px);font-weight:500}.event-template .ev-wall li[data-style=serif]{font-family:Georgia,Times New Roman,serif;font-style:italic}.event-template .ev-wall li[data-style=caps]{font-family:var(--of-sans);font-weight:600;letter-spacing:.24em;font-size:clamp(16px,1.4cqi,22px)}.event-template .ev-packs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:28px}.event-template .ev-pack{display:grid;gap:8px;align-content:start;padding:18px;border:1px solid var(--of-line-strong);border-radius:12px}.event-template .ev-pack__name{font-family:var(--of-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--of-muted)}.event-template .ev-pack__price{font-family:var(--of-display);font-size:32px;font-weight:800;line-height:1}.event-template .ev-pack ul{display:grid;gap:4px;font-size:14.5px;color:var(--of-muted)}.event-template .ev-pack--ask{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;border-color:var(--of-fg);background:var(--of-fg);color:var(--of-bg);font-size:18px;font-weight:600;transition:background-color .25s var(--of-ease),color .25s var(--of-ease),border-color .25s var(--of-ease)}.event-template .ev-pack--ask:hover{background:var(--of-accent);border-color:var(--of-accent);color:var(--of-on-accent)}.event-template .ev-index{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(20px,3.4cqi,64px);align-items:start}.event-template .ev-index__list{display:grid;border-top:1px solid var(--of-line-strong)}.event-template .ev-index__list button{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:baseline;min-height:56px;padding:14px 12px 14px 0;border-bottom:1px solid var(--of-line);text-align:left;font-size:17px;font-weight:500;color:var(--of-muted);transition:color .25s var(--of-ease)}.event-template .ev-index__list button:hover,.event-template .ev-index__list button[aria-selected=true]{color:var(--of-fg)}.event-template .ev-index__list button[aria-selected=true] .ev-index__n{color:var(--of-signal)}.event-template .ev-index__n{font-family:var(--of-mono);font-size:11px}.event-template .ev-index__answer{position:sticky;top:24px;display:grid;gap:16px;padding:clamp(20px,2.4cqi,36px);border-radius:12px;background:var(--of-fg);color:var(--of-bg);font-size:clamp(17px,1.3cqi,20px);line-height:1.5}.event-template .ev-index__answer:focus-visible{outline-color:var(--of-fg);outline-offset:4px}.event-template .ev-index__answer>p:last-child{animation:of-fade .35s var(--of-ease) both}.event-template .ev-index__q{font-family:var(--of-display);font-size:clamp(26px,2.4cqi,38px);font-weight:800;line-height:1.05}.event-template .ev-foot{display:grid;gap:clamp(36px,4cqi,64px);padding:var(--of-space) var(--of-pad-r) 28px var(--of-pad)}.event-template .ev-stub{display:grid;grid-template-columns:minmax(0,1fr) 0 minmax(200px,260px);border:2px solid var(--of-fg);border-radius:16px;background:var(--of-card)}.event-template .ev-stub__main{display:grid;gap:14px;padding:clamp(24px,3cqi,48px)}.event-template .ev-stub__main h2{font-size:clamp(48px,7.4cqi,132px);font-weight:800;font-stretch:120%;font-variation-settings:"wdth" 120;letter-spacing:-.03em;line-height:.92}.event-template .ev-stub__where{max-width:52ch;color:var(--of-muted)}.event-template .ev-stub__actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;padding-top:6px}.event-template .ev-stub__tear{position:relative;border-left:2px dashed var(--of-line-strong)}.event-template .ev-stub__tear:before,.event-template .ev-stub__tear:after{content:"";position:absolute;left:-14px;width:26px;height:26px;border:2px solid var(--of-fg);border-radius:50%;background:var(--of-bg)}.event-template .ev-stub__tear:before{top:-14px;clip-path:inset(50% 0 0 0)}.event-template .ev-stub__tear:after{bottom:-14px;clip-path:inset(0 0 50% 0)}.event-template .ev-stub__end{display:grid;align-content:space-between;gap:14px;padding:clamp(20px,2.4cqi,36px)}.event-template .ev-stub__admit{font-family:var(--of-display);font-size:30px;font-weight:800;font-stretch:60%;font-variation-settings:"wdth" 60;text-transform:uppercase;line-height:1}.event-template .ev-stub__code{font-family:var(--of-mono);font-size:12px;letter-spacing:.06em;color:var(--of-muted)}.event-template .ev-stub__bars{width:100%;height:64px;fill:var(--of-fg)}.event-template .ev-past{display:grid;gap:14px}.event-template .ev-past ol{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border-top:1px solid var(--of-line-strong)}.event-template .ev-past li{display:grid;gap:2px;padding:14px 12px 0 0;font-size:14px;color:var(--of-muted)}.event-template .ev-past li b{font-family:var(--of-display);font-size:28px;font-weight:800;color:var(--of-fg);line-height:1}.event-template .ev-past li:last-child b{color:var(--of-signal)}.event-template .ev-legal{display:flex;flex-wrap:wrap;gap:8px 28px;padding-top:18px;border-top:1px solid var(--of-line);font-size:13px;color:var(--of-muted)}.event-template .ev-legal span{margin-right:auto}.event-template .ev-legal a{text-decoration:underline;text-underline-offset:3px}.event-template .ev-legal a:hover{color:var(--of-fg)}@container (max-width: 1100px){.event-template .ev-head,.event-template .ev-tickets{grid-template-columns:minmax(0,1fr)}.event-template .ev-receipt{position:static}.event-template .ev-packs{grid-template-columns:repeat(2,minmax(0,1fr))}}@container (max-width: 860px){.event-template .ev-hero__grid{grid-template-columns:minmax(0,1fr)}.event-template .ev-badge{justify-self:center;width:min(100%,340px)}.event-template .ev-hero__foot{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.event-template .ev-hero__foot .ev-button{grid-column:1 / -1}.event-template .ev-tiers,.event-template .ev-venue,.event-template .ev-index{grid-template-columns:minmax(0,1fr)}.event-template .ev-index__answer{position:static}.event-template .ev-past ol{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:12px}}@container (max-width: 760px){.event-template .ev-hero,.event-template .ev-section,.event-template .ev-foot{--of-pad-r: var(--of-pad)}.event-template .ev-hero__meta span+span:before{display:none}.event-template .ev-tabs{height:auto;background:var(--of-bg);border-bottom:1px solid var(--of-line-strong)}.event-template .ev-tabs__row{position:static;overflow-x:auto;scrollbar-width:none}.event-template .ev-tabs__row::-webkit-scrollbar{display:none}.event-template .ev-tabs__row ol{flex-direction:row;align-items:flex-start;gap:3px;width:max-content;padding:0 var(--of-pad)}.event-template .ev-tab{width:auto;height:40px;padding:0 12px;border:1px solid var(--of-line-strong);border-top:0;border-radius:0 0 8px 8px;writing-mode:horizontal-tb;transform:none;gap:8px;transition:height .35s var(--of-ease),background-color .3s var(--of-ease),color .3s var(--of-ease)}.event-template .ev-tab__n{transform:none}.event-template .ev-tab[aria-current=true]{width:auto;height:48px}.event-template .ev-tab[data-kind=tickets][aria-current=true]{box-shadow:inset 0 -4px 0 var(--of-fg)}.event-template .ev-section,.event-template .ev-hero,.event-template .ev-foot{scroll-margin-top:56px}.event-template .ev-now{grid-template-columns:minmax(0,1fr)}.event-template .ev-now__room+.ev-now__room{border-left:0;border-top:1px solid var(--of-line-strong)}.event-template .ev-board-tools,.event-template .ev-stub{grid-template-columns:minmax(0,1fr)}.event-template .ev-stub__tear{height:0;border-left:0;border-top:2px dashed var(--of-line-strong)}.event-template .ev-stub__tear:before,.event-template .ev-stub__tear:after{display:none}.event-template .ev-wall__tier{grid-template-columns:minmax(0,1fr)}}@container (max-width: 520px){.event-template .ev-hero__foot{grid-template-columns:minmax(0,1fr)}.event-template .ev-person{grid-template-columns:80px minmax(0,1fr);padding:16px 12px}.event-template .ev-person img{width:80px;height:100px}.event-template .ev-packs,.event-template .ev-spaces{grid-template-columns:minmax(0,1fr)}.event-template .ev-past ol{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(prefers-reduced-motion:reduce){.event-template *,.event-template *:before,.event-template *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}@media(forced-colors:active){.event-template .ev-tab[aria-current=true],.event-template .ev-bill__name[aria-pressed=true]{outline:2px solid CanvasText}.event-template .ev-board__line{border-top-color:Highlight}}\`;

/**
 * EventTemplate — a whole site for a two-day conference, with sections made
 * only for it: divider tabs down the right edge of the page like a printed
 * programme (a row of tabs along the top on phones), a festival-poster
 * lineup hero where names are set by billing and the one you point at
 * shows its speaker, talk and slot in a fixed badge, a live countdown and
 * an early-bird bar, speakers with a topic filter and bios, the agenda as a
 * rooms-by-time board with a time slider that shows what is on in every
 * room, ticket tiers with quantities, a team discount and a receipt, a
 * drawn venue plan you can pick rooms on, sponsors by tier with packages,
 * a question index and a save-the-date ticket stub with Add to calendar.
 * Change the words, speakers, sessions and prices right here. Light or dark
 * theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN. Replace the ids in SPEAKERS with your own.
 * Fonts: Anybody, Instrument Sans and Martian Mono from Google Fonts (set
 * fonts={false} to load your own).
 */
export interface EventTemplateProps {
  /** Event name, used in the tabs, the hero, the copy and the ticket stub. */
  brand?: string;
  /** Contact address. Without it a sample address is made from the brand. */
  email?: string;
  /** Colour theme for the whole page. */
  theme?: 'light' | 'dark';
  /** One accent colour for the Tickets tab, buttons and highlights. Text on it turns dark or light by itself. */
  accent?: string;
  /** Currency sign shown before every price. */
  currency?: string;
  /** Load Anybody, Instrument Sans and Martian Mono from Google Fonts. */
  fonts?: boolean;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>;
  /**
   * Called for every form on the page with the form's name and its values. Return a promise to wait for your server and
   * throw to show an error. Without it the page says that nothing was sent.
   */
  onSubmit?: (form: string, values: Record<string, string>) => void | Promise<void>;
  className?: string;
}

/* ── The event ───────────────────────────────────────── */
const EDITION = 'Seventh edition';
const CITY = 'Lisbon';
const VENUE = 'Armazém 7';
const STREET = 'Rua do Açúcar 7, Marvila';
const DAYS = [
  { key: 'd1', label: 'Thursday 13 May', short: 'Thu 13' },
  { key: 'd2', label: 'Friday 14 May', short: 'Fri 14' },
] as const;
/** Doors open and the last session ends, in UTC (Lisbon is UTC+1 in May). */
const STARTS_UTC = Date.UTC(2027, 4, 13, 7, 30);
const ENDS_UTC = Date.UTC(2027, 4, 14, 17, 30);
const SEATS = 400;
const SEATS_LEFT = 142;
const TEAM_SIZE = 5;
const TEAM_OFF = 0.15;

const TABS = [
  { id: 'ev-top', label: 'Lineup' },
  { id: 'ev-speakers', label: 'Speakers' },
  { id: 'ev-agenda', label: 'Agenda' },
  { id: 'ev-tickets', label: 'Tickets' },
  { id: 'ev-venue', label: 'Venue' },
  { id: 'ev-sponsors', label: 'Sponsors' },
  { id: 'ev-questions', label: 'Questions' },
  { id: 'ev-date', label: 'Save the date' },
];

type Topic = 'Interfaces' | 'Systems' | 'Type' | 'Tools';
const TOPICS: Topic[] = ['Interfaces', 'Systems', 'Type', 'Tools'];

interface Speaker {
  id: number;
  name: string;
  role: string;
  topic: Topic;
  /** 1 = headliner, 2 = main bill, 3 = also on the bill. */
  tier: 1 | 2 | 3;
  talk: string;
  bio: string;
  photo: string;
}

const SPEAKERS: Speaker[] = [
  {
    id: 1,
    name: 'Ines Calado',
    role: 'Design engineer, Vellum',
    topic: 'Interfaces',
    tier: 1,
    talk: 'Interfaces that admit they are loading',
    bio: 'Ines leads the interface team at Vellum and has spent ten years making slow things feel honest. The opening keynote is about skeletons, optimistic updates and when to just say "one moment".',
    photo: '1494790108377-be9c29b29330',
  },
  {
    id: 2,
    name: 'Tomás Rey',
    role: 'Type designer, Foundry Norte',
    topic: 'Type',
    tier: 1,
    talk: 'Variable fonts at small sizes',
    bio: 'Tomás draws text faces for screens and teaches type at the university in Porto. Expect live axis tweaking at 12 pixels and a few fonts that never shipped.',
    photo: '1507003211169-0a1dd7228f2d',
  },
  {
    id: 3,
    name: 'Amara Osei',
    role: 'Staff engineer, Lattice',
    topic: 'Systems',
    tier: 1,
    talk: 'A design system with no components',
    bio: 'Amara rebuilt Lattice’s design system around tokens, rules and lint checks instead of a widget library. Day two opens with what that bought them and what it cost.',
    photo: '1531123897727-8f129e1688ce',
  },
  {
    id: 4,
    name: 'Jonas Weil',
    role: 'Creative coder',
    topic: 'Interfaces',
    tier: 2,
    talk: 'Physics you can feel in a toggle',
    bio: 'Jonas makes small interactions feel physical without a physics engine. Springs, friction and the maths of a satisfying click, with every demo on the projector.',
    photo: '1500648767791-00dcc994a43e',
  },
  {
    id: 5,
    name: 'Mei Lindqvist',
    role: 'Accessibility lead, Harbor',
    topic: 'Systems',
    tier: 2,
    talk: 'Focus order is a layout problem',
    bio: 'Mei audits products for a living and runs Harbor’s accessibility guild. The talk shows how grid and flex choices decide where a keyboard goes next.',
    photo: '1544005313-94ddf0286df2',
  },
  {
    id: 6,
    name: 'Rafael Moura',
    role: 'Founder, Tidy Tools',
    topic: 'Tools',
    tier: 2,
    talk: 'Build the tool before the feature',
    bio: 'Rafael builds internal tools that teams actually open. A case for spending the first week of a project on the thing that makes the other weeks faster.',
    photo: '1506794778202-cad84cf45f1d',
  },
  {
    id: 7,
    name: 'Sasha Novak',
    role: 'Product designer, Fieldwork',
    topic: 'Interfaces',
    tier: 2,
    talk: 'Motion that respects people',
    bio: 'Sasha designs motion systems with reduced-motion in mind from the first sketch. How to keep meaning when the animation is switched off.',
    photo: '1534528741775-53994a69daeb',
  },
  {
    id: 8,
    name: 'Dev Raman',
    role: 'Engineer, Quarry',
    topic: 'Systems',
    tier: 3,
    talk: 'CSS layers in a ten-year-old codebase',
    bio: 'Dev untangled 40,000 lines of CSS without a rewrite. Cascade layers, a strangler pattern and a lot of patience.',
    photo: '1519085360753-af0119f7cbe7',
  },
  {
    id: 9,
    name: 'Lena Fischer',
    role: 'Lettering artist',
    topic: 'Type',
    tier: 3,
    talk: 'Hand-drawn type on the web',
    bio: 'Lena turns brush lettering into fonts and SVG that still read well on a phone. Process, tools and the mistakes worth making.',
    photo: '1438761681033-6461ffad8d80',
  },
  {
    id: 10,
    name: 'Kofi Mensah',
    role: 'Tools engineer, Parallax',
    topic: 'Tools',
    tier: 3,
    talk: 'Your linter is a design tool',
    bio: 'Kofi writes the lint rules that keep a 300-person product consistent. Rules as documentation, and when a rule should be a suggestion.',
    photo: '1472099645785-5658abf4ff4e',
  },
  {
    id: 11,
    name: 'Clara Duarte',
    role: 'Researcher, Tessera',
    topic: 'Interfaces',
    tier: 3,
    talk: 'The first three seconds',
    bio: 'Clara studies what people do before they read anything. Eye tracking, first clicks and what that means for the top of a page.',
    photo: '1517841905240-472988babdf9',
  },
  {
    id: 12,
    name: 'Hugo Laurent',
    role: 'Engineer, Pixelmill',
    topic: 'Tools',
    tier: 3,
    talk: 'Shipping a canvas editor to a million people',
    bio: 'Hugo works on Pixelmill’s editor, which runs on old laptops and new tablets alike. Rendering, undo and the bugs only real users find.',
    photo: '1539571696357-5a69c17a67c6',
  },
];

type Room = 'Main hall' | 'Studio' | 'Workshop room';
const ROOMS: Room[] = ['Main hall', 'Studio', 'Workshop room'];

interface Session {
  day: 'd1' | 'd2';
  /** One room, or null for everyone (doors, lunch, breaks). */
  room: Room | null;
  /** Minutes from midnight, Lisbon time. */
  start: number;
  end: number;
  title: string;
  kind: 'Keynote' | 'Talk' | 'Workshop' | 'Panel' | 'Break' | 'Social';
  speakers: number[];
}

const t = (h: number, m = 0) => h * 60 + m;

const SESSIONS: Session[] = [
  {
    day: 'd1',
    room: null,
    start: t(8, 30),
    end: t(9, 30),
    title: 'Doors, badges and coffee',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(9, 30),
    end: t(10, 15),
    title: 'Interfaces that admit they are loading',
    kind: 'Keynote',
    speakers: [1],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(10, 30),
    end: t(11, 10),
    title: 'Physics you can feel in a toggle',
    kind: 'Talk',
    speakers: [4],
  },
  {
    day: 'd1',
    room: 'Studio',
    start: t(10, 30),
    end: t(11, 10),
    title: 'CSS layers in a ten-year-old codebase',
    kind: 'Talk',
    speakers: [8],
  },
  {
    day: 'd1',
    room: 'Workshop room',
    start: t(10, 30),
    end: t(12, 10),
    title: 'Variable type, hands on',
    kind: 'Workshop',
    speakers: [2],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(11, 30),
    end: t(12, 10),
    title: 'Focus order is a layout problem',
    kind: 'Talk',
    speakers: [5],
  },
  {
    day: 'd1',
    room: 'Studio',
    start: t(11, 30),
    end: t(12, 10),
    title: 'Hand-drawn type on the web',
    kind: 'Talk',
    speakers: [9],
  },
  {
    day: 'd1',
    room: null,
    start: t(12, 15),
    end: t(13, 45),
    title: 'Lunch in the yard',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(14, 0),
    end: t(14, 40),
    title: 'Variable fonts at small sizes',
    kind: 'Talk',
    speakers: [2],
  },
  {
    day: 'd1',
    room: 'Studio',
    start: t(14, 0),
    end: t(14, 40),
    title: 'Your linter is a design tool',
    kind: 'Talk',
    speakers: [10],
  },
  {
    day: 'd1',
    room: 'Workshop room',
    start: t(14, 0),
    end: t(15, 40),
    title: 'Audit a focus order',
    kind: 'Workshop',
    speakers: [5],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(15, 0),
    end: t(15, 40),
    title: 'The first three seconds',
    kind: 'Talk',
    speakers: [11],
  },
  {
    day: 'd1',
    room: 'Studio',
    start: t(15, 0),
    end: t(15, 40),
    title: 'Lightning talks, eight minutes each',
    kind: 'Talk',
    speakers: [],
  },
  {
    day: 'd1',
    room: null,
    start: t(15, 40),
    end: t(16, 15),
    title: 'Break and pastéis',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd1',
    room: 'Main hall',
    start: t(16, 15),
    end: t(17, 0),
    title: 'Open floor: what we would delete',
    kind: 'Panel',
    speakers: [1, 3, 6],
  },
  {
    day: 'd1',
    room: null,
    start: t(17, 15),
    end: t(18, 30),
    title: 'Social on the roof',
    kind: 'Social',
    speakers: [],
  },
  {
    day: 'd2',
    room: null,
    start: t(8, 30),
    end: t(9, 30),
    title: 'Coffee and late badges',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(9, 30),
    end: t(10, 15),
    title: 'A design system with no components',
    kind: 'Keynote',
    speakers: [3],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(10, 30),
    end: t(11, 10),
    title: 'Motion that respects people',
    kind: 'Talk',
    speakers: [7],
  },
  {
    day: 'd2',
    room: 'Studio',
    start: t(10, 30),
    end: t(11, 10),
    title: 'Show and tell: your side project',
    kind: 'Talk',
    speakers: [],
  },
  {
    day: 'd2',
    room: 'Workshop room',
    start: t(10, 30),
    end: t(12, 10),
    title: 'Build a token pipeline',
    kind: 'Workshop',
    speakers: [3],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(11, 30),
    end: t(12, 10),
    title: 'Build the tool before the feature',
    kind: 'Talk',
    speakers: [6],
  },
  {
    day: 'd2',
    room: 'Studio',
    start: t(11, 30),
    end: t(12, 10),
    title: 'Portfolio reviews, ten at a time',
    kind: 'Talk',
    speakers: [],
  },
  {
    day: 'd2',
    room: null,
    start: t(12, 15),
    end: t(13, 45),
    title: 'Lunch in the yard',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(14, 0),
    end: t(14, 40),
    title: 'Shipping a canvas editor to a million people',
    kind: 'Talk',
    speakers: [12],
  },
  {
    day: 'd2',
    room: 'Workshop room',
    start: t(14, 0),
    end: t(15, 40),
    title: 'Prototype with real data',
    kind: 'Workshop',
    speakers: [12],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(15, 0),
    end: t(15, 40),
    title: 'Ask the speakers anything',
    kind: 'Panel',
    speakers: [4, 7, 9],
  },
  {
    day: 'd2',
    room: 'Studio',
    start: t(15, 0),
    end: t(15, 40),
    title: 'Tool demos from the floor',
    kind: 'Talk',
    speakers: [],
  },
  {
    day: 'd2',
    room: null,
    start: t(15, 40),
    end: t(16, 15),
    title: 'Break and goodbyes',
    kind: 'Break',
    speakers: [],
  },
  {
    day: 'd2',
    room: 'Main hall',
    start: t(16, 15),
    end: t(16, 45),
    title: 'Closing, and next year',
    kind: 'Talk',
    speakers: [],
  },
];

const BOARD_START = t(8, 30);
const BOARD_END = t(18, 30);
const STEP = 5;

interface Tier {
  id: 'day' | 'full' | 'plus';
  name: string;
  price: number;
  was: number;
  line: string;
  includes: string[];
}

const TIERS: Tier[] = [
  {
    id: 'day',
    name: 'Day pass',
    price: 290,
    was: 360,
    line: 'Pick Thursday or Friday at the door.',
    includes: ['All talks that day', 'Lunch and coffee', 'Talk recordings'],
  },
  {
    id: 'full',
    name: 'Full pass',
    price: 490,
    was: 590,
    line: 'Both days, the roof social and every recording.',
    includes: ['All talks, both days', 'Lunch and coffee, both days', 'Roof social on Thursday', 'Talk recordings'],
  },
  {
    id: 'plus',
    name: 'Full pass and workshop',
    price: 690,
    was: 820,
    line: 'Everything in Full, plus one hands-on workshop.',
    includes: ['Everything in the Full pass', 'One workshop, 24 seats each', 'Workshop files to keep'],
  },
];

interface Space {
  id: string;
  name: string;
  level: string;
  seats: string;
  use: string;
  notes: string[];
  /** x, y, width, height in a 200 x 120 plan. */
  box: [number, number, number, number];
}

const SPACES: Space[] = [
  {
    id: 'hall',
    name: 'Main hall',
    level: 'Ground floor',
    seats: '420 seats',
    use: 'Keynotes, main talks and the panels.',
    notes: ['Step-free from the yard', 'Hearing loop in rows A to F', 'Live captions on the side screen'],
    box: [8, 8, 104, 62],
  },
  {
    id: 'studio',
    name: 'Studio',
    level: 'Ground floor',
    seats: '140 seats',
    use: 'Second-track talks, lightning talks and demos.',
    notes: ['Step-free', 'Captions on screen'],
    box: [118, 8, 74, 40],
  },
  {
    id: 'workshop',
    name: 'Workshop room',
    level: 'Ground floor',
    seats: '24 at tables',
    use: 'Hands-on workshops. Bring a laptop, power at every seat.',
    notes: ['Step-free', 'Tables at two heights'],
    box: [118, 54, 74, 34],
  },
  {
    id: 'yard',
    name: 'The yard',
    level: 'Outside',
    seats: 'Standing',
    use: 'Lunch, coffee and the sponsor stands.',
    notes: ['Shade sails over half', 'Water refills'],
    box: [8, 76, 62, 36],
  },
  {
    id: 'quiet',
    name: 'Quiet room',
    level: 'Ground floor',
    seats: '12 chairs',
    use: 'No talking, low light, for a break from the crowd.',
    notes: ['Open all day', 'Prayer mats on request'],
    box: [74, 76, 38, 36],
  },
  {
    id: 'desk',
    name: 'Badge desk',
    level: 'Entrance',
    seats: 'Cloakroom too',
    use: 'Badges, cloakroom and help all day.',
    notes: ['Opens 8:30 both days', 'Lost and found'],
    box: [118, 94, 74, 18],
  },
];

const SPONSORS: {
  tier: string;
  names: {
    name: string;
    style: 'wide' | 'mono' | 'serif' | 'tight' | 'caps';
  }[];
}[] = [
  { tier: 'Lead partner', names: [{ name: 'Lattice', style: 'wide' }] },
  {
    tier: 'Partners',
    names: [
      { name: 'Fieldwork', style: 'serif' },
      { name: 'parallax/', style: 'mono' },
      { name: 'TESSERA', style: 'caps' },
    ],
  },
  {
    tier: 'Friends',
    names: [
      { name: 'Quarry', style: 'tight' },
      { name: 'Pixelmill', style: 'wide' },
      { name: 'vellum', style: 'serif' },
      { name: 'Tidy Tools', style: 'mono' },
      { name: 'HARBOR', style: 'caps' },
    ],
  },
];

const PACKAGES = [
  {
    name: 'Friend',
    price: 3000,
    gets: ['Logo on the site and stage', 'Two full passes'],
  },
  {
    name: 'Partner',
    price: 8000,
    gets: ['A stand in the yard', 'Five full passes', 'A slot in the lightning talks'],
  },
  {
    name: 'Lead',
    price: 18000,
    gets: ['Name on the roof social', 'Ten full passes', 'A workshop of your own'],
  },
];

const QUESTIONS = [
  {
    id: 'refund',
    q: 'Can I get a refund?',
    a: 'Yes, in full until 1 April 2027 and half until 1 May. After that you can pass your ticket to a colleague by email at no cost.',
  },
  {
    id: 'talks',
    q: 'Will the talks be recorded?',
    a: 'Every talk on the main hall and Studio stages is filmed and captioned. Ticket holders get the recordings two weeks after the event, and they go public six months later.',
  },
  {
    id: 'access',
    q: 'Is the venue accessible?',
    a: 'All rooms are step-free from the street. The main hall has a hearing loop and live captions, and the quiet room is open all day. Tell us what you need when you book and we will plan for it.',
  },
  {
    id: 'food',
    q: 'What is the food like?',
    a: 'Lunch is from a local kitchen, vegetarian by default with vegan, gluten-free and halal choices marked. Add allergies to your ticket and the kitchen will see them.',
  },
  {
    id: 'stipend',
    q: 'Do you have diversity tickets?',
    a: 'Forty free full passes go to people under-represented in tech, with a travel stipend for half of them. Applications open in January.',
  },
  {
    id: 'conduct',
    q: 'Is there a code of conduct?',
    a: 'Yes. Everyone at the event agrees to it: speakers, sponsors, staff and you. Any team member in a black lanyard can help, and the badge desk has a private number that is answered all day.',
  },
];

const EDITIONS = [
  { year: '2021', city: 'Online', talks: 18 },
  { year: '2022', city: 'Porto', talks: 22 },
  { year: '2023', city: 'Porto', talks: 26 },
  { year: '2024', city: 'Lisbon', talks: 30 },
  { year: '2025', city: 'Lisbon', talks: 32 },
  { year: '2026', city: 'Lisbon', talks: 34 },
];

/* ── Helpers ─────────────────────────────────────────── */
function portrait(id: string, w: number) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&crop=faces&q=76&w=\${w}&h=\${Math.round(w * 1.25)}\`;
}

function clock(min: number) {
  return \`\${String(Math.floor(min / 60)).padStart(2, '0')}:\${String(min % 60).padStart(2, '0')}\`;
}

function money(n: number, sign: string) {
  return \`\${sign}\${Math.round(n).toLocaleString('en-US')}\`;
}

function speaker(id: number) {
  return SPEAKERS.find((s) => s.id === id)!;
}

/** The speaker's own slot: the first session they lead. */
function slotOf(id: number) {
  return SESSIONS.find((s) => s.speakers[0] === id && s.kind !== 'Workshop') ?? SESSIONS.find((s) => s.speakers.includes(id));
}

function dayLabel(day: 'd1' | 'd2') {
  return DAYS.find((d) => d.key === day)!;
}

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..800&family=Instrument+Sans:wght@400;500;600&family=Martian+Mono:wght@400;500&display=swap';

function useFonts(on: boolean) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

function luminance(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1]!, 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

/** Pick whichever of near-black and white reads better on the accent. */
function textOn(hex: string) {
  const l = luminance(hex);
  if (l === null) return '#ffffff';
  const dark = 0.0076;
  return (l + 0.05) / (dark + 0.05) >= 1.05 / (l + 0.05) ? '#161514' : '#ffffff';
}

/** Time left until doors open, refreshed every 30 seconds. Null until the page is in the browser. */
function useCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 30000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, []);
  return now;
}

/** Which section is under the top third of the view, for the tabs. */
function useCurrent(root: RefObject<HTMLDivElement | null>, scrollContainer?: RefObject<HTMLElement | null>) {
  const [current, setCurrent] = useState(TABS[0]!.id);
  useEffect(() => {
    const scroller: HTMLElement | Window = scrollContainer?.current ?? window;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = root.current;
      if (!el) return;
      const top = scroller instanceof Window ? 0 : scroller.getBoundingClientRect().top;
      const height = scroller instanceof Window ? window.innerHeight : scroller.clientHeight;
      let pick = TABS[0]!.id;
      for (const tab of TABS) {
        const section = el.querySelector<HTMLElement>(\`#\${tab.id}\`);
        if (section && section.getBoundingClientRect().top - top <= height * 0.34) pick = tab.id;
      }
      // At the very bottom, the last section counts even if it is short.
      const atEnd =
        scroller instanceof Window
          ? window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
          : scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
      if (atEnd && el.getBoundingClientRect().bottom - top <= height + 4) pick = TABS[TABS.length - 1]!.id;
      setCurrent(pick);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [root, scrollContainer]);
  return current;
}

function stillMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** A calendar file and a Google Calendar link for the two days. */
function calendarLinks(brand: string) {
  const stamp = (ms: number) =>
    new Date(ms)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\\.\\d{3}/, '');
  const where = \`\${VENUE}, \${STREET}, \${CITY}\`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CoderGallery//EventTemplate//EN',
    'BEGIN:VEVENT',
    \`UID:\${brand.toLowerCase().replace(/\\W+/g, '-')}-2027@example\`,
    \`DTSTAMP:\${stamp(STARTS_UTC)}\`,
    \`DTSTART:\${stamp(STARTS_UTC)}\`,
    \`DTEND:\${stamp(ENDS_UTC)}\`,
    \`SUMMARY:\${brand} 2027\`,
    \`LOCATION:\${where.replace(/,/g, '\\\\,')}\`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\\r\\n');
  const google = \`https://calendar.google.com/calendar/render?action=TEMPLATE&text=\${encodeURIComponent(\`\${brand} 2027\`)}&dates=\${stamp(STARTS_UTC)}/\${stamp(ENDS_UTC)}&location=\${encodeURIComponent(where)}\`;
  return {
    file: \`data:text/calendar;charset=utf-8,\${encodeURIComponent(ics)}\`,
    google,
  };
}

/** Bars for the stub's barcode, the same every time for the same name. */
function barcode(seed: string) {
  let h = 2166136261;
  const bars: number[] = [];
  for (let i = 0; i < 46; i++) {
    h ^= seed.charCodeAt(i % seed.length) + i;
    h = Math.imul(h, 16777619) >>> 0;
    bars.push(1 + (h % 3));
  }
  return bars;
}

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" className="ev-arrow">
    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
  </svg>
);

/* ── The page ────────────────────────────────────────── */
/** Reads the typed fields of a form: the field name (or its label) and its value. Choices made with buttons are added by the page. */
function readForm(form: HTMLFormElement | null) {
  const values: Record<string, string> = {};
  for (const el of Array.from(form?.elements ?? [])) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement)) continue;
    // Sliders and unnamed lists hold the page's own numbers and keys. The page adds the readable value itself.
    if (el.type === 'range' || (el instanceof HTMLSelectElement && !el.name)) continue;
    if (el.type === 'radio' || (el instanceof HTMLInputElement && el.type === 'checkbox' && !el.checked)) continue;
    const key = el.name || (el.type === 'email' ? 'email' : (el.labels?.[0]?.querySelector('span')?.textContent ?? el.labels?.[0]?.textContent ?? el.id).trim());
    if (key) values[key] = el.value;
  }
  return values;
}

export default function EventTemplate({
  brand = 'Offset',
  email = '',
  theme = 'light',
  accent = '#C73E1D',
  currency = '€',
  fonts = true,
  scrollContainer = undefined,
  onSubmit,
  className = '',
}: EventTemplateProps) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`hello@\${handle}.example\`;
  const SPONSOR_EMAIL = email || \`partners@\${handle}.example\`;
  const root = useRef<HTMLDivElement>(null);
  // Forms go to onSubmit. Without it the page says that nothing was sent instead of pretending.
  const [notice, setNotice] = useState('');
  const sending = useRef(false);
  const deliver = async (name: string, form: HTMLFormElement | null, chosen: Record<string, string>, done: () => void) => {
    if (sending.current) return;
    const place = form?.parentElement;
    const values = { ...readForm(form), ...chosen };
    setNotice('');
    if (onSubmit) {
      sending.current = true;
      try {
        await onSubmit(name, values);
      } catch {
        setNotice('That did not go through. Please try again.');
        return;
      } finally {
        sending.current = false;
      }
    } else setNotice('Demo form: nothing was sent. Connect it with the onSubmit prop.');
    done();
    // The form is often replaced by its answer. Move focus there, so keyboard users keep their place.
    window.setTimeout(() => {
      const answer = place?.querySelector<HTMLElement>('[role="status"]');
      if (!answer) return;
      const box = answer.getBoundingClientRect();
      if (box.top < 60 || box.bottom > window.innerHeight) answer.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (document.activeElement && document.activeElement !== document.body) return;
      answer.tabIndex = -1;
      answer.style.outline = 'none';
      answer.focus({ preventScroll: true });
    }, 80);
  };

  const strip = useRef<HTMLElement>(null);
  const questionTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [featured, setFeatured] = useState(1);
  const [topic, setTopic] = useState<Topic | 'All'>('All');
  const [openBio, setOpenBio] = useState<number | null>(null);
  const [day, setDay] = useState<'d1' | 'd2'>('d1');
  const [at, setAt] = useState(t(11, 20));
  const [qty, setQty] = useState<Record<Tier['id'], number>>({
    day: 0,
    full: 1,
    plus: 0,
  });
  const [checkout, setCheckout] = useState('');
  const [space, setSpace] = useState('hall');
  const [question, setQuestion] = useState(0);
  const now = useCountdown();
  const current = useCurrent(root, scrollContainer);
  useFonts(fonts);

  // On phones the tabs are one row: keep the current tab in view inside that row.
  useEffect(() => {
    const row = strip.current;
    const tab = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: tab.offsetLeft - row.clientWidth / 2 + tab.offsetWidth / 2,
      behavior: stillMotion() ? 'auto' : 'smooth',
    });
  }, [current]);

  const go = (id: string, e?: ReactMouseEvent) => {
    const target = root.current?.querySelector<HTMLElement>(\`#\${id}\`);
    if (!target) return;
    e?.preventDefault();
    target.scrollIntoView({
      behavior: stillMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
    target.querySelector<HTMLElement>('[data-anchor]')?.focus({ preventScroll: true });
  };

  const star = speaker(featured);
  const starSlot = slotOf(featured);

  const countdown = useMemo(() => {
    if (now === null) return null;
    if (now >= ENDS_UTC) return { done: true, parts: [] as [string, string][] };
    if (now >= STARTS_UTC) return { live: true, parts: [] as [string, string][] };
    const left = STARTS_UTC - now;
    const d = Math.floor(left / 86400000);
    const h = Math.floor((left % 86400000) / 3600000);
    const m = Math.floor((left % 3600000) / 60000);
    return {
      parts: [
        [String(d), d === 1 ? 'day' : 'days'],
        [String(h).padStart(2, '0'), 'hours'],
        [String(m).padStart(2, '0'), 'minutes'],
      ] as [string, string][],
    };
  }, [now]);

  const shown = SPEAKERS.filter((s) => topic === 'All' || s.topic === topic);

  // Agenda: what is on in each room at the slider's time.
  const daySessions = SESSIONS.filter((s) => s.day === day);
  const onAt = (room: Room) => daySessions.find((s) => (s.room === room || s.room === null) && s.start <= at && at < s.end) ?? null;
  const nextIn = (room: Room) =>
    daySessions.filter((s) => (s.room === room || s.room === null) && s.start > at).sort((a, b) => a.start - b.start)[0] ?? null;
  const row = (min: number) => (min - BOARD_START) / STEP + 2;

  const showInAgenda = (id: number) => {
    const slot = slotOf(id);
    if (!slot) return;
    setDay(slot.day);
    setAt(slot.start + 10);
    go('ev-agenda');
  };

  // Tickets.
  const count = qty.day + qty.full + qty.plus;
  const subtotal = TIERS.reduce((sum, tier) => sum + tier.price * qty[tier.id], 0);
  const team = count >= TEAM_SIZE ? subtotal * TEAM_OFF : 0;
  const total = subtotal - team;
  const change = (id: Tier['id'], by: number) => {
    setCheckout('');
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(20, q[id] + by)) }));
  };

  const place = SPACES.find((s) => s.id === space)!;
  const cal = useMemo(() => calendarLinks(brand), [brand]);
  const bars = useMemo(() => barcode(brand), [brand]);

  const onQuestionKey = (e: ReactKeyboardEvent, i: number) => {
    let next = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % QUESTIONS.length;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + QUESTIONS.length) % QUESTIONS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = QUESTIONS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setQuestion(next);
    questionTabs.current[next]?.focus();
  };

  const openConduct = (e: ReactMouseEvent) => {
    setQuestion(QUESTIONS.findIndex((q) => q.id === 'conduct'));
    go('ev-questions', e);
  };

  const style = {
    '--of-accent': accent,
    '--of-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
  } as CSSProperties;
  const tiers: Speaker['tier'][] = [1, 2, 3];

  return (
    <div ref={root} className={\`event-template \${className}\`} data-theme={theme} style={style}>
      <style>{STYLES}</style>
      {/* ── Divider tabs (the navigation) ─────────────────── */}
      <div className="ev-tabs">
        <nav ref={strip} className="ev-tabs__row" aria-label={\`\${brand} sections\`}>
          <ol>
            {TABS.map((tab, i) => (
              <li key={tab.id} style={{ '--of-i': i } as CSSProperties}>
                <a
                  href={\`#\${tab.id}\`}
                  className="ev-tab"
                  data-kind={tab.id === 'ev-tickets' ? 'tickets' : undefined}
                  aria-current={current === tab.id ? 'true' : undefined}
                  onClick={(e) => go(tab.id, e)}
                >
                  <span className="ev-tab__n" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="ev-tab__label">{tab.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <main className="ev-page">
        {/* ── Hero: the lineup poster ─────────────────────── */}
        <section id="ev-top" className="ev-hero" aria-labelledby="ev-title">
          <header className="ev-hero__mast">
            <p className="ev-brand">
              <span className="ev-brand__name">{brand}</span>
              <span className="ev-brand__year">/27</span>
            </p>
            <p className="ev-hero__meta">
              <span>{EDITION}</span>
              <span>
                {VENUE}, {CITY}
              </span>
              <span>13 and 14 May 2027</span>
            </p>
          </header>

          <div className="ev-hero__grid">
            <div className="ev-poster">
              <h1 id="ev-title" className="ev-poster__title" tabIndex={-1} data-anchor>
                Two days on design and engineering, by the people who build it.
              </h1>
              <p className="ev-poster__hint" id="ev-lineup-hint">
                Point at a name to meet them.
              </p>
              {tiers.map((tier) => (
                <ul key={tier} className="ev-bill" data-tier={tier} aria-describedby="ev-lineup-hint">
                  {SPEAKERS.filter((s) => s.tier === tier).map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        className="ev-bill__name"
                        aria-pressed={featured === s.id}
                        aria-controls="ev-badge"
                        onClick={() => setFeatured(s.id)}
                        onMouseEnter={() => setFeatured(s.id)}
                        onFocus={() => setFeatured(s.id)}
                      >
                        {s.name}
                      </button>
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            <aside className="ev-badge" id="ev-badge" aria-live="polite" aria-label="Speaker badge">
              <div className="ev-badge__clip" aria-hidden="true" />
              <div className="ev-badge__card">
                <p className="ev-badge__head">
                  <span>{brand} 2027</span>
                  <span>Speaker</span>
                </p>
                <img
                  key={star.id}
                  className="ev-badge__photo"
                  src={portrait(star.photo, 480)}
                  alt={\`Portrait of \${star.name}\`}
                  width={480}
                  height={600}
                />
                <p className="ev-badge__name">{star.name}</p>
                <p className="ev-badge__role">{star.role}</p>
                <p className="ev-badge__talk">{star.talk}</p>
                {starSlot && (
                  <p className="ev-badge__slot">
                    <span>{dayLabel(starSlot.day).short} May</span>
                    <span>
                      {clock(starSlot.start)} to {clock(starSlot.end)}
                    </span>
                    <span>{starSlot.room ?? 'All rooms'}</span>
                  </p>
                )}
                <button type="button" className="ev-link" onClick={() => showInAgenda(star.id)}>
                  See it in the agenda <Arrow />
                </button>
              </div>
            </aside>
          </div>

          <div className="ev-hero__foot">
            <div className="ev-count" aria-live="off">
              <p className="ev-label">Doors open 08:30, Lisbon time</p>
              {countdown === null ? (
                <p className="ev-count__parts" aria-hidden="true">
                  <span>
                    <b>--</b> days
                  </span>
                </p>
              ) : countdown.live ? (
                <p className="ev-count__parts">
                  <b>On now</b>
                </p>
              ) : countdown.done ? (
                <p className="ev-count__parts">
                  <b>See you next year</b>
                </p>
              ) : (
                <p className="ev-count__parts">
                  {countdown.parts.map(([n, unit]) => (
                    <span key={unit}>
                      <b>{n}</b> {unit}
                    </span>
                  ))}
                </p>
              )}
            </div>
            <div className="ev-early">
              <p className="ev-label">
                Early bird: <strong>{SEATS_LEFT}</strong> of {SEATS} left
              </p>
              <div
                className="ev-early__bar"
                role="meter"
                aria-label="Early-bird tickets left"
                aria-valuemin={0}
                aria-valuemax={SEATS}
                aria-valuenow={SEATS_LEFT}
              >
                <i style={{ width: \`\${(SEATS_LEFT / SEATS) * 100}%\` }} />
              </div>
            </div>
            <a href="#ev-tickets" className="ev-button" onClick={(e) => go('ev-tickets', e)}>
              Get tickets from {money(TIERS[0]!.price, currency)} <Arrow />
            </a>
          </div>
        </section>

        {/* ── Speakers ────────────────────────────────────── */}
        <section id="ev-speakers" className="ev-section" aria-labelledby="ev-speakers-title">
          <div className="ev-head">
            <p className="ev-kicker">Speakers</p>
            <h2 id="ev-speakers-title" tabIndex={-1} data-anchor>
              Twelve people who ship for a living.
            </h2>
            <p>No sponsored talks. Every speaker is paid, and every talk is new for {brand}.</p>
          </div>
          <div className="ev-chips" role="group" aria-label="Filter speakers by topic">
            {(['All', ...TOPICS] as const).map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={topic === name}
                onClick={() => {
                  setTopic(name);
                  setOpenBio(null);
                }}
              >
                {name}
                <span className="ev-chips__n">{name === 'All' ? SPEAKERS.length : SPEAKERS.filter((s) => s.topic === name).length}</span>
              </button>
            ))}
          </div>
          <p className="ev-sr" aria-live="polite">
            {shown.length} speakers shown
          </p>
          <ul className="ev-people">
            {shown.map((s) => {
              const slot = slotOf(s.id);
              const open = openBio === s.id;
              return (
                <li key={s.id} className="ev-person" data-open={open || undefined}>
                  <img src={portrait(s.photo, 360)} alt="" width={360} height={450} loading="lazy" />
                  <div className="ev-person__text">
                    <p className="ev-person__topic">{s.topic}</p>
                    <h3>{s.name}</h3>
                    <p className="ev-person__role">{s.role}</p>
                    <p className="ev-person__talk">{s.talk}</p>
                    {slot && (
                      <p className="ev-person__slot">
                        {dayLabel(slot.day).short} · {clock(slot.start)} · {slot.room ?? 'All rooms'}
                      </p>
                    )}
                    <button
                      type="button"
                      className="ev-link"
                      aria-expanded={open}
                      aria-controls={\`ev-bio-\${s.id}\`}
                      onClick={() => setOpenBio(open ? null : s.id)}
                    >
                      {open ? 'Hide bio' : 'Read bio'}
                    </button>
                    <p id={\`ev-bio-\${s.id}\`} className="ev-person__bio" hidden={!open}>
                      {s.bio}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── Agenda: rooms by time ───────────────────────── */}
        <section id="ev-agenda" className="ev-section" aria-labelledby="ev-agenda-title">
          <div className="ev-head">
            <p className="ev-kicker">Agenda</p>
            <h2 id="ev-agenda-title" tabIndex={-1} data-anchor>
              Three rooms, one clock.
            </h2>
            <p>Slide the time to see what is on in every room. All times are Lisbon time.</p>
          </div>

          <div className="ev-board-tools">
            <label className="ev-select">
              <span className="ev-label">Day</span>
              <select value={day} onChange={(e) => setDay(e.target.value as 'd1' | 'd2')}>
                {DAYS.map((d) => (
                  <option key={d.key} value={d.key}>
                    {d.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="ev-scrub">
              <span className="ev-label">
                Time <output className="ev-scrub__out">{clock(at)}</output>
              </span>
              <input
                type="range"
                min={BOARD_START}
                max={BOARD_END - STEP}
                step={STEP}
                value={at}
                aria-label="Time on the agenda"
                aria-valuetext={clock(at)}
                onChange={(e) => setAt(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="ev-now" aria-live="polite">
            <p className="ev-sr">
              At {clock(at)} on {dayLabel(day).label}:
            </p>
            {ROOMS.map((room) => {
              const on = onAt(room);
              const next = nextIn(room);
              return (
                <div key={room} className="ev-now__room" data-free={!on || undefined}>
                  <p className="ev-label">{room}</p>
                  {on ? (
                    <>
                      <p className="ev-now__title">{on.title}</p>
                      <p className="ev-now__meta">
                        {on.kind}
                        {on.speakers.length > 0 && \`, \${on.speakers.map((id) => speaker(id).name).join(', ')}\`} · until {clock(on.end)}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="ev-now__title">Free</p>
                      <p className="ev-now__meta">{next ? \`Next: \${next.title} at \${clock(next.start)}\` : 'Nothing more today'}</p>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="ev-board-wrap" role="region" aria-label={\`Full agenda for \${dayLabel(day).label}\`} tabIndex={0}>
            <div
              className="ev-board"
              style={
                {
                  '--of-rows': (BOARD_END - BOARD_START) / STEP,
                  '--of-at': (at - BOARD_START) / STEP,
                } as CSSProperties
              }
            >
              <span className="ev-board__corner" aria-hidden="true" />
              {ROOMS.map((room, i) => (
                <p key={room} className="ev-board__room" style={{ gridColumn: i + 2 }}>
                  {room}
                </p>
              ))}
              {Array.from({ length: (BOARD_END - BOARD_START) / 60 }, (_, i) => BOARD_START + i * 60).map((min) => (
                <span key={min} className="ev-board__hour" style={{ gridRow: row(min) }} aria-hidden="true">
                  {clock(min)}
                </span>
              ))}
              <span className="ev-board__line" aria-hidden="true">
                <b>{clock(at)}</b>
              </span>
              {daySessions.map((s) => {
                const live = s.start <= at && at < s.end;
                const col = s.room === null ? '2 / -1' : String(ROOMS.indexOf(s.room) + 2);
                return (
                  <article
                    key={\`\${s.room}-\${s.start}\`}
                    className="ev-slot"
                    data-kind={s.kind}
                    data-all={s.room === null || undefined}
                    data-live={live || undefined}
                    data-short={s.end - s.start < 40 || undefined}
                    style={{
                      gridColumn: col,
                      gridRow: \`\${row(s.start)} / \${row(s.end)}\`,
                    }}
                  >
                    <p className="ev-slot__time">
                      {clock(s.start)} to {clock(s.end)}
                      <span className="ev-sr">, {s.room ?? 'all rooms'}</span>
                      {s.speakers.length > 0 && (
                        <span className="ev-slot__who"> · {s.speakers.map((id) => speaker(id).name).join(', ')}</span>
                      )}
                    </p>
                    <h3 className="ev-slot__title">{s.title}</h3>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Tickets ─────────────────────────────────────── */}
        <section id="ev-tickets" className="ev-section" aria-labelledby="ev-tickets-title">
          <div className="ev-head">
            <p className="ev-kicker">Tickets</p>
            <h2 id="ev-tickets-title" tabIndex={-1} data-anchor>
              Early-bird prices, while {SEATS_LEFT} last.
            </h2>
            <p>
              Bring {TEAM_SIZE} or more and the whole order is {TEAM_OFF * 100}% off. Prices include VAT.
            </p>
          </div>
          <div className="ev-tickets">
            <ul className="ev-tiers">
              {TIERS.map((tier) => (
                <li key={tier.id} className="ev-tier" data-picked={qty[tier.id] > 0 || undefined}>
                  <div className="ev-tier__top">
                    <h3>{tier.name}</h3>
                    <p className="ev-tier__price">
                      <strong>{money(tier.price, currency)}</strong>
                      <s>
                        <span className="ev-sr">was </span>
                        {money(tier.was, currency)}
                      </s>
                    </p>
                  </div>
                  <p className="ev-tier__line">{tier.line}</p>
                  <ul className="ev-tier__list">
                    {tier.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="ev-stepper" role="group" aria-label={\`\${tier.name} quantity\`}>
                    <button
                      type="button"
                      aria-label={\`One fewer \${tier.name}\`}
                      aria-disabled={qty[tier.id] === 0 || undefined}
                      onClick={() => change(tier.id, -1)}
                    >
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5 10h10" />
                      </svg>
                    </button>
                    <output aria-live="polite">
                      {qty[tier.id]}
                      <span className="ev-sr"> {tier.name}</span>
                    </output>
                    <button
                      type="button"
                      aria-label={\`One more \${tier.name}\`}
                      aria-disabled={qty[tier.id] === 20 || undefined}
                      onClick={() => change(tier.id, 1)}
                    >
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M5 10h10M10 5v10" />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="ev-receipt" aria-labelledby="ev-receipt-title" role="region">
              <p className="ev-receipt__title" id="ev-receipt-title">
                Your order
              </p>
              {count === 0 ? (
                <p className="ev-receipt__empty">No passes yet. Pick a quantity on the left.</p>
              ) : (
                <dl className="ev-receipt__lines">
                  {TIERS.filter((tier) => qty[tier.id] > 0).map((tier) => (
                    <div key={tier.id}>
                      <dt>
                        {qty[tier.id]} × {tier.name}
                      </dt>
                      <dd>{money(tier.price * qty[tier.id], currency)}</dd>
                    </div>
                  ))}
                  <div data-k="team">
                    <dt>{team > 0 ? \`Team of \${count}, \${TEAM_OFF * 100}% off\` : \`Team discount from \${TEAM_SIZE} passes\`}</dt>
                    <dd>{team > 0 ? \`−\${money(team, currency)}\` : \`\${TEAM_SIZE - count} to go\`}</dd>
                  </div>
                  <div data-k="total">
                    <dt>Total, VAT included</dt>
                    <dd>{money(total, currency)}</dd>
                  </div>
                </dl>
              )}
              <button
                type="button"
                className="ev-button"
                data-wide
                disabled={count === 0}
                onClick={() =>
                  void deliver(
                    'tickets',
                    null,
                    { day: String(qty.day), full: String(qty.full), plus: String(qty.plus), total: money(total, currency) },
                    () => setCheckout(\`\${count} \${count === 1 ? 'pass' : 'passes'} for \${money(total, currency)}.\`),
                  )
                }
              >
                Continue to payment <Arrow />
              </button>
              <p className="ev-receipt__note" aria-live="polite">
                {checkout}
              </p>
              <p className="ev-receipt__fine">Students and people between jobs pay half. Write to {EMAIL}.</p>
            </div>
          </div>
        </section>

        {/* ── Venue plan ──────────────────────────────────── */}
        <section id="ev-venue" className="ev-section" aria-labelledby="ev-venue-title">
          <div className="ev-head">
            <p className="ev-kicker">Venue</p>
            <h2 id="ev-venue-title" tabIndex={-1} data-anchor>
              {VENUE}, an old sugar warehouse by the river.
            </h2>
            <p>
              {STREET}, {CITY}. Every room is on one level and step-free from the street.
            </p>
          </div>
          <div className="ev-venue">
            <figure className="ev-plan">
              <svg viewBox="0 0 200 120" aria-hidden="true">
                <rect className="ev-plan__outline" x="2" y="2" width="196" height="116" />
                {SPACES.map((s) => (
                  <g key={s.id} className="ev-plan__room" data-on={space === s.id || undefined} onClick={() => setSpace(s.id)}>
                    <rect x={s.box[0]} y={s.box[1]} width={s.box[2]} height={s.box[3]} />
                    <text x={s.box[0] + 4} y={s.box[1] + 8}>
                      {s.name}
                    </text>
                  </g>
                ))}
                <path className="ev-plan__door" d="M196 100v10" />
              </svg>
              <figcaption>
                Ground floor plan. The street door is the red mark on the right. Pick a space to see what happens there.
              </figcaption>
            </figure>
            <div className="ev-venue__side">
              <div className="ev-spaces" role="group" aria-label="Spaces in the venue">
                {SPACES.map((s) => (
                  <button key={s.id} type="button" aria-pressed={space === s.id} onClick={() => setSpace(s.id)}>
                    <span>{s.name}</span>
                    <span className="ev-spaces__seats">{s.seats}</span>
                  </button>
                ))}
              </div>
              <div className="ev-space" aria-live="polite">
                <h3>{place.name}</h3>
                <p className="ev-space__level">
                  {place.level} · {place.seats}
                </p>
                <p>{place.use}</p>
                <ul>
                  {place.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
              <dl className="ev-route">
                <div>
                  <dt>Metro</dt>
                  <dd>Red line to Chelas, then a 9-minute walk</dd>
                </div>
                <div>
                  <dt>Train</dt>
                  <dd>Braço de Prata station, 6 minutes on foot</dd>
                </div>
                <div>
                  <dt>Airport</dt>
                  <dd>About 18 minutes by taxi</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ── Sponsors ────────────────────────────────────── */}
        <section id="ev-sponsors" className="ev-section" aria-labelledby="ev-sponsors-title">
          <div className="ev-head">
            <p className="ev-kicker">Sponsors</p>
            <h2 id="ev-sponsors-title" tabIndex={-1} data-anchor>
              The teams that keep tickets fair.
            </h2>
            <p>Sponsors pay for the stipends, the captions and the coffee. They never buy a talk.</p>
          </div>
          <div className="ev-wall">
            {SPONSORS.map((group) => (
              <div key={group.tier} className="ev-wall__tier">
                <p className="ev-label">{group.tier}</p>
                <ul>
                  {group.names.map((n) => (
                    <li key={n.name} data-style={n.style}>
                      {n.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="ev-packs">
            {PACKAGES.map((p) => (
              <div key={p.name} className="ev-pack">
                <p className="ev-pack__name">{p.name}</p>
                <p className="ev-pack__price">{money(p.price, currency)}</p>
                <ul>
                  {p.gets.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
            ))}
            <a className="ev-pack ev-pack--ask" href={\`mailto:\${SPONSOR_EMAIL}?subject=\${encodeURIComponent(\`\${brand} 2027 sponsorship\`)}\`}>
              <span>Ask for the sponsor pack</span>
              <Arrow />
            </a>
          </div>
        </section>

        {/* ── Questions ───────────────────────────────────── */}
        <section id="ev-questions" className="ev-section" aria-labelledby="ev-questions-title">
          <div className="ev-head">
            <p className="ev-kicker">Questions</p>
            <h2 id="ev-questions-title" tabIndex={-1} data-anchor>
              Before you book.
            </h2>
            <p>
              Anything else, write to <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>.
            </p>
          </div>
          <div className="ev-index">
            <div className="ev-index__list" role="tablist" aria-orientation="vertical" aria-label="Questions">
              {QUESTIONS.map((q, i) => (
                <button
                  key={q.id}
                  ref={(el) => {
                    questionTabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={\`ev-q-\${q.id}\`}
                  aria-selected={question === i}
                  aria-controls="ev-answer"
                  tabIndex={question === i ? 0 : -1}
                  onClick={() => setQuestion(i)}
                  onKeyDown={(e) => onQuestionKey(e, i)}
                >
                  <span className="ev-index__n" aria-hidden="true">
                    Q{i + 1}
                  </span>
                  {q.q}
                </button>
              ))}
            </div>
            <div
              className="ev-index__answer"
              id="ev-answer"
              role="tabpanel"
              aria-labelledby={\`ev-q-\${QUESTIONS[question]!.id}\`}
              tabIndex={0}
            >
              <p className="ev-index__q">{QUESTIONS[question]!.q}</p>
              <p key={question}>{QUESTIONS[question]!.a}</p>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer: save-the-date stub ────────────────────── */}
      <footer id="ev-date" className="ev-foot" aria-labelledby="ev-date-title">
        <div className="ev-stub">
          <div className="ev-stub__main">
            <p className="ev-kicker">Save the date</p>
            <h2 id="ev-date-title" tabIndex={-1} data-anchor>
              13—14 May 2027
            </h2>
            <p className="ev-stub__where">
              {brand}, {VENUE}, {STREET}, {CITY}
            </p>
            <div className="ev-stub__actions">
              <a className="ev-button" href={cal.file} download={\`\${brand.toLowerCase().replace(/\\W+/g, '-')}-2027.ics\`}>
                Add to calendar
              </a>
              <a className="ev-link" href={cal.google} target="_blank" rel="noreferrer">
                Google Calendar <Arrow />
              </a>
            </div>
          </div>
          <div className="ev-stub__tear" aria-hidden="true" />
          <div className="ev-stub__end">
            <p className="ev-stub__admit">Admit one</p>
            <p className="ev-stub__code">{brand.toUpperCase()}·27·LIS</p>
            <svg
              className="ev-stub__bars"
              viewBox={\`0 0 \${bars.reduce((a, b) => a + b + 1, 0)} 40\`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {
                bars.reduce<{ x: number; els: ReactElement[] }>(
                  (acc, w, i) => {
                    if (i % 2 === 0) acc.els.push(<rect key={i} x={acc.x} y={0} width={w} height={40} />);
                    acc.x += w + 1;
                    return acc;
                  },
                  { x: 0, els: [] },
                ).els
              }
            </svg>
          </div>
        </div>

        <div className="ev-past">
          <p className="ev-label">Past editions</p>
          <ol>
            {EDITIONS.map((e) => (
              <li key={e.year}>
                <b>{e.year}</b>
                <span>{e.city}</span>
                <span>{e.talks} talks</span>
              </li>
            ))}
          </ol>
        </div>

        <p className="ev-legal">
          <span>© 2027 {brand}. A conference by people who make things for screens.</span>
          <a href="#ev-questions" onClick={openConduct}>
            Code of conduct
          </a>
          <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>
        </p>
      </footer>
      <div
        role="status"
        style={{ position: 'fixed', insetInline: 16, bottom: 16, zIndex: 90, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}
      >
        {notice && (
          <p
            style={{ display: 'flex', alignItems: 'center', gap: 12, margin: 0, padding: '10px 10px 10px 16px', borderRadius: 10, background: '#16161a', color: '#fff', font: '500 14px/1.4 system-ui, sans-serif', pointerEvents: 'auto' }}
          >
            {notice}
            <button
              type="button"
              onClick={() => setNotice('')}
              style={{ flex: 'none', minHeight: 32, padding: '0 12px', border: 0, borderRadius: 6, background: '#fff', color: '#16161a', font: 'inherit', cursor: 'pointer' }}
            >
              Close
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
`;export{e as default};