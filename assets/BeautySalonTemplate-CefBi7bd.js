var e=`import { useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type RefObject } from 'react';

// Styles ship inside the component so this file works on its own.
const STYLES = \`.beauty-template{--au-bg: var(--cg-bg, #f8f2eb);--au-panel: var(--cg-card, #f1e7dc);--au-card: var(--cg-card, #fffaf5);--au-fg: var(--cg-fg, #2a1d18);--au-gold: #74521f;--au-blush: #edd5ca;--au-ink: #2a1d18;--au-cream: #fbf5ee;--au-signal: color-mix(in srgb, var(--au-accent) 55%, #3b2019);--au-display: var(--cg-font-display, "Cormorant Garamond", "Cormorant", Garamond, "Times New Roman", serif);--au-sans: var(--cg-font-body, Jost, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif);--au-gutter: clamp(18px, 3.4cqi, 60px);--au-pad: max(var(--au-gutter), calc((100cqi - 1640px)/2) );--au-space: clamp(88px, 9cqi, 160px);--au-nav: 78px;--au-radius: 22px;--au-ease: cubic-bezier(.22, .8, .2, 1);container-type:inline-size;position:relative;overflow-x:clip;background:var(--au-bg);color:var(--au-fg);font-family:var(--au-sans);font-size:16px;font-weight:400;line-height:1.65;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.beauty-template[data-theme=dark]{--au-bg: var(--cg-bg, #16100e);--au-panel: var(--cg-card, #201714);--au-card: var(--cg-card, #281d19);--au-fg: var(--cg-fg, #f4e9df);--au-gold: #dcbb81;--au-blush: #3a2621;--au-signal: color-mix(in srgb, var(--au-accent) 72%, #ffffff)}.beauty-template{--au-muted: var(--cg-muted, color-mix(in srgb, var(--au-fg) 72%, transparent));--au-line: var(--cg-border, color-mix(in srgb, var(--au-fg) 14%, transparent));--au-line-strong: color-mix(in srgb, var(--au-fg) 30%, transparent);--au-soft: color-mix(in srgb, var(--au-accent) 16%, var(--au-bg))}.beauty-template *,.beauty-template *:before,.beauty-template *:after{box-sizing:border-box}:where(.beauty-template) :where(h1,h2,h3,p,figure,dl,dd,ul,ol,blockquote,fieldset,legend,address,table){margin:0;padding:0}:where(.beauty-template) :where(ul,ol){list-style:none}:where(.beauty-template) :where(img,svg){display:block;max-width:100%}:where(.beauty-template) :where(a){color:inherit;text-decoration:none}:where(.beauty-template) :where(button,input,select,textarea){font:inherit;color:inherit;letter-spacing:inherit}:where(.beauty-template) :where(button){cursor:pointer;background:none;border:0;padding:0}:where(.beauty-template) :where(fieldset){border:0;min-width:0}:where(.beauty-template) :where(address){font-style:normal}:where(.beauty-template) :where(table){border-collapse:collapse}:where(.beauty-template) :where(h1,h2,h3){font-family:var(--au-display);font-weight:500;line-height:1.02;letter-spacing:-.015em;text-wrap:balance}.beauty-template :where(h1,h2) em{font-style:italic;font-weight:400;color:var(--au-signal)}.beauty-template :focus-visible{outline:2px solid var(--au-signal);outline-offset:3px;border-radius:6px}.beauty-template__sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.beauty-template__muted{color:var(--au-muted)}.beauty-template [data-reveal]{opacity:0;transform:translateY(26px);transition:opacity 1s var(--au-ease),transform 1.1s var(--au-ease);transition-delay:calc(var(--au-i, 0) * .11s)}.beauty-template [data-reveal][data-shown]{opacity:1;transform:none}.beauty-template__eyebrow{display:inline-flex;align-items:center;gap:10px;font-family:var(--au-sans);font-size:12px;font-weight:500;letter-spacing:.22em;line-height:1.4;text-transform:uppercase;color:var(--au-gold)}.beauty-template__eyebrow svg{width:12px;height:12px;fill:currentColor}.beauty-template__button,.beauty-template__ghost{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:52px;padding:0 28px;border-radius:999px;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;transition:background-color .35s var(--au-ease),color .35s var(--au-ease),transform .35s var(--au-ease),box-shadow .35s var(--au-ease)}.beauty-template__button{background:var(--au-accent);color:var(--au-on-accent);box-shadow:0 10px 30px -14px color-mix(in srgb,var(--au-accent) 80%,transparent)}.beauty-template__button:hover{transform:translateY(-2px);box-shadow:0 16px 36px -14px color-mix(in srgb,var(--au-accent) 90%,transparent)}.beauty-template__ghost{border:1px solid var(--au-line-strong)}.beauty-template__ghost:hover{background:var(--au-fg);color:var(--au-bg)}.beauty-template__button[data-wide],.beauty-template__ghost[data-wide]{width:100%}.beauty-template__button svg,.beauty-template__link svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;transition:transform .35s var(--au-ease)}.beauty-template__button:hover svg,.beauty-template__link:hover svg{transform:translate(4px)}.beauty-template__link{display:inline-flex;align-items:center;gap:10px;padding:6px 0;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;background:linear-gradient(currentColor,currentColor) 0 100% / 100% 1px no-repeat;transition:background-size .45s var(--au-ease)}.beauty-template__link:hover{background-size:40% 1px}.beauty-template__arch{position:relative;overflow:hidden;border-radius:999px 999px var(--au-radius) var(--au-radius);background:var(--au-panel);isolation:isolate}.beauty-template__arch img{width:100%;height:100%;object-fit:cover}.beauty-template__head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.8fr);align-items:end;gap:18px clamp(24px,5cqi,96px);margin-bottom:clamp(40px,5cqi,72px)}.beauty-template__head .beauty-template__eyebrow{grid-column:1 / -1}.beauty-template__head h2{font-size:clamp(44px,6.4cqi,104px)}.beauty-template__head>p:last-child:not(.beauty-template__eyebrow){max-width:44ch;color:var(--au-muted);font-size:clamp(16px,1.25cqi,19px);justify-self:end}.beauty-template__glow{position:absolute;inset:-10% -10% auto auto;width:min(70cqi,1000px);aspect-ratio:1;pointer-events:none;z-index:0;background:var( --cg-decoration, radial-gradient(closest-side, color-mix(in srgb, var(--au-accent) 30%, transparent), transparent) );opacity:.8}.beauty-template__glow[data-side=left]{inset:auto auto -20% -18%}.beauty-template__glow[data-side=right]{inset:-30% -16% auto auto}.beauty-template__booked:empty{display:none}.beauty-template__booked{margin-top:14px;padding:14px 18px;border-radius:14px;background:var(--au-soft);border:1px solid color-mix(in srgb,var(--au-accent) 35%,transparent);font-size:15px}.beauty-template__notice{display:flex;align-items:center;justify-content:center;gap:10px;padding:9px var(--au-pad);background:var(--au-ink);color:var(--au-cream);font-size:13px;letter-spacing:.02em;text-align:center}.beauty-template[data-theme=dark] .beauty-template__notice{background:color-mix(in srgb,var(--au-accent) 18%,#0e0908)}.beauty-template__notice svg{flex:none;width:11px;height:11px;fill:#e7c88f}.beauty-template__notice button{margin-left:4px;text-decoration:underline;text-underline-offset:3px}.beauty-template__notice :focus-visible{outline-color:#e7c88f}.beauty-template__nav{position:sticky;top:0;z-index:30;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px;height:var(--au-nav);padding:0 var(--au-pad);background:color-mix(in srgb,var(--au-bg) 88%,transparent);-webkit-backdrop-filter:blur(16px) saturate(1.2);backdrop-filter:blur(16px) saturate(1.2);border-bottom:1px solid transparent;transition:border-color .4s var(--au-ease),height .4s var(--au-ease)}.beauty-template__nav[data-scrolled]{border-bottom-color:var(--au-line);height:66px}.beauty-template__nav-links{display:flex;gap:clamp(16px,2.2cqi,36px);font-size:13px;font-weight:500;letter-spacing:.12em;text-transform:uppercase}.beauty-template__nav-links a{position:relative;padding:6px 0}.beauty-template__nav-links a:after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .4s var(--au-ease)}.beauty-template__nav-links a:hover:after{transform:scaleX(1);transform-origin:left}.beauty-template__brand{display:inline-flex;align-items:center;gap:10px;font-family:var(--au-display);font-size:clamp(28px,2.4cqi,36px);font-weight:500;letter-spacing:.06em;line-height:1}.beauty-template__brand svg{width:16px;height:16px;fill:var(--au-gold);transition:transform .8s var(--au-ease)}.beauty-template__brand:hover svg{transform:rotate(90deg)}.beauty-template__nav-end{display:flex;align-items:center;justify-content:flex-end;gap:18px}.beauty-template__status{display:inline-flex;align-items:center;gap:9px;font-size:13px;color:var(--au-muted);white-space:nowrap}.beauty-template__status i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--au-line-strong)}.beauty-template__status[data-open] i{background:#4f9a6c;box-shadow:0 0 #4f9a6c80;animation:au-pulse 2.4s infinite}@keyframes au-pulse{70%{box-shadow:0 0 0 8px #4f9a6c00}to{box-shadow:0 0 #4f9a6c00}}.beauty-template__nav-cta{min-height:44px;padding:0 22px;border-radius:999px;border:1px solid var(--au-fg);font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;transition:background-color .35s var(--au-ease),color .35s var(--au-ease)}.beauty-template__nav-cta:hover{background:var(--au-fg);color:var(--au-bg)}.beauty-template__burger{display:none;justify-self:end;width:46px;height:46px;border-radius:50%;border:1px solid var(--au-line-strong);place-content:center;gap:6px}.beauty-template__burger i{display:block;width:18px;height:1.5px;background:currentColor;transition:transform .4s var(--au-ease)}.beauty-template__nav[data-open] .beauty-template__burger i:first-child{transform:translateY(3.75px) rotate(45deg)}.beauty-template__nav[data-open] .beauty-template__burger i:last-child{transform:translateY(-3.75px) rotate(-45deg)}.beauty-template__sheet{position:absolute;top:100%;left:0;right:0;padding:28px var(--au-pad) 34px;background:var(--au-bg);border-bottom:1px solid var(--au-line);box-shadow:0 30px 60px -30px #2a1d1859}.beauty-template__sheet[hidden]{display:none}.beauty-template__sheet ul{display:grid;gap:4px;margin-bottom:22px}.beauty-template__sheet li{animation:au-rise .6s var(--au-ease) both;animation-delay:calc(var(--au-i) * 60ms)}.beauty-template__sheet a{display:block;padding:8px 0;font-family:var(--au-display);font-size:34px;line-height:1.1;border-bottom:1px solid var(--au-line)}.beauty-template__sheet-note{margin-bottom:18px;color:var(--au-muted);font-size:14px}.beauty-template__sheet .beauty-template__button{width:100%}@keyframes au-rise{0%{opacity:0;transform:translateY(14px)}}.beauty-template__hero{position:relative;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);align-items:center;gap:clamp(32px,5cqi,96px);min-height:min(calc(100svh - var(--au-nav) - 38px),980px);padding:clamp(40px,5cqi,88px) var(--au-pad) clamp(64px,7cqi,120px);isolation:isolate}.beauty-template__hero>.beauty-template__glow{inset:-18% -12% auto auto}.beauty-template__hero-copy{position:relative;z-index:1;display:grid;justify-items:start;gap:clamp(22px,2.2cqi,34px);animation:au-rise 1.1s var(--au-ease) both}.beauty-template__hero-title{font-size:clamp(56px,8.4cqi,152px);line-height:.92;letter-spacing:-.03em}.beauty-template__hero-title em{padding-right:.06em}.beauty-template__hero-lead{max-width:46ch;font-size:clamp(17px,1.35cqi,21px);color:var(--au-muted)}.beauty-template__hero-actions{display:flex;flex-wrap:wrap;align-items:center;gap:18px 30px}.beauty-template__hero-facts{display:flex;flex-wrap:wrap;gap:18px clamp(28px,3.4cqi,56px);width:100%;padding-top:clamp(20px,2cqi,30px);border-top:1px solid var(--au-line)}.beauty-template__hero-facts dt{font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--au-muted)}.beauty-template__hero-facts dd{display:flex;align-items:center;gap:10px;font-family:var(--au-display);font-size:clamp(32px,2.8cqi,44px);line-height:1.2}.beauty-template__hero-art{position:relative;justify-self:center;width:min(100%,600px);padding:0 0 6% 10%}.beauty-template__hero-main{aspect-ratio:.78;box-shadow:0 40px 80px -40px #2a1d1873;animation:au-unveil 1.6s var(--au-ease) both}.beauty-template__hero-main img{transform:scale(calc(1.14 - var(--au-p, .5) * .12))}@keyframes au-unveil{0%{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}.beauty-template__hero-round{position:absolute;left:0;bottom:14%;width:34%;aspect-ratio:1;border-radius:50%;overflow:hidden;border:6px solid var(--au-bg);box-shadow:0 24px 50px -24px #2a1d1880;translate:0 calc((.5 - var(--au-p, .5)) * 60px);animation:au-rise 1.4s .5s var(--au-ease) both}.beauty-template__hero-round img{width:100%;height:100%;object-fit:cover}.beauty-template__hero-chair{position:absolute;right:-4%;bottom:0;display:grid;justify-items:start;gap:2px;min-width:230px;padding:18px 22px;border-radius:18px;background:var(--au-card);border:1px solid var(--au-line);box-shadow:0 24px 50px -26px #2a1d1873;animation:au-rise 1.2s .8s var(--au-ease) both}.beauty-template__hero-chair span{font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--au-gold)}.beauty-template__hero-chair strong{font-family:var(--au-display);font-size:26px;font-weight:500;line-height:1.2}.beauty-template__hero-chair button{display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--au-signal)}.beauty-template__hero-chair button svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.5}.beauty-template__hero-ring{position:absolute;top:-4%;right:-6%;width:26%;overflow:visible;animation:au-spin 36s linear infinite}.beauty-template__hero-ring text{font-family:var(--au-sans);font-size:14px;font-weight:500;text-transform:uppercase;fill:var(--au-gold)}@keyframes au-spin{to{transform:rotate(360deg)}}.beauty-template__promise{padding:0 var(--au-pad)}.beauty-template__promise ul{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--au-line);border-bottom:1px solid var(--au-line)}.beauty-template__promise li{display:flex;gap:14px;padding:clamp(22px,2.4cqi,34px) clamp(14px,2cqi,30px)}.beauty-template__promise li+li{border-left:1px solid var(--au-line)}.beauty-template__promise svg{flex:none;width:14px;height:14px;margin-top:6px;fill:var(--au-gold)}.beauty-template__promise strong{display:block;font-family:var(--au-display);font-size:22px;font-weight:500;line-height:1.2}.beauty-template__promise span{display:block;margin-top:4px;font-size:14px;color:var(--au-muted)}.beauty-template__menu{padding:var(--au-space) var(--au-pad) 0}.beauty-template__tabs{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:clamp(30px,3.4cqi,52px)}.beauty-template__tabs [role=tab]{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;border:1px solid var(--au-line-strong);font-family:var(--au-display);font-size:24px;line-height:1;transition:background-color .35s var(--au-ease),color .35s var(--au-ease),border-color .35s var(--au-ease)}.beauty-template__tabs [role=tab] small{font-family:var(--au-sans);font-size:12px;opacity:.75}.beauty-template__tabs [role=tab]:hover{border-color:var(--au-fg)}.beauty-template__tabs [role=tab][aria-selected=true]{background:var(--au-fg);border-color:var(--au-fg);color:var(--au-bg)}.beauty-template__menu-panel{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:clamp(32px,5cqi,100px);align-items:start}.beauty-template__menu-panel:focus-visible{outline-offset:12px}.beauty-template__menu-art{position:sticky;top:calc(var(--au-nav) + 24px);display:grid;gap:20px;animation:au-rise .9s var(--au-ease) both}.beauty-template__menu-art .beauty-template__arch{aspect-ratio:.82}.beauty-template__menu-art figcaption{display:grid;gap:6px}.beauty-template__menu-art strong{font-family:var(--au-display);font-size:28px;font-weight:500;line-height:1.15}.beauty-template__menu-art span{color:var(--au-muted);max-width:42ch}.beauty-template__services{border-top:1px solid var(--au-line-strong)}.beauty-template__service{padding:clamp(22px,2.4cqi,32px) 0;border-bottom:1px solid var(--au-line);animation:au-rise .8s var(--au-ease) both;animation-delay:calc(var(--au-i, 0) * 80ms)}.beauty-template__service-top{display:flex;align-items:baseline;gap:16px}.beauty-template__service h3{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;font-size:clamp(26px,2.5cqi,38px);line-height:1.1}.beauty-template__service-top>i{flex:1;min-width:24px;border-bottom:1px dotted var(--au-line-strong);transform:translateY(-6px)}.beauty-template__price{font-family:var(--au-display);font-size:clamp(26px,2.5cqi,38px);font-weight:500;line-height:1.1;white-space:nowrap}.beauty-template__price small{font-family:var(--au-sans);font-size:13px;font-weight:400;color:var(--au-muted)}.beauty-template__badge{padding:4px 11px;border-radius:999px;background:var(--au-soft);border:1px solid color-mix(in srgb,var(--au-accent) 40%,transparent);font-family:var(--au-sans);font-size:11px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;line-height:1.4}.beauty-template__service-bottom{display:flex;align-items:center;gap:12px 22px;margin-top:10px}.beauty-template__service-bottom p{flex:1;color:var(--au-muted)}.beauty-template__time{font-size:13px;letter-spacing:.08em;color:var(--au-muted);white-space:nowrap}.beauty-template__service-bottom button{min-height:40px;padding:0 18px;border-radius:999px;border:1px solid var(--au-line-strong);font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;transition:background-color .35s var(--au-ease),color .35s var(--au-ease),border-color .35s var(--au-ease)}.beauty-template__service-bottom button:hover{background:var(--au-accent);border-color:var(--au-accent);color:var(--au-on-accent)}.beauty-template__results{position:relative;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:center;gap:clamp(36px,6cqi,120px);margin-top:var(--au-space);padding:var(--au-space) var(--au-pad);background:var(--au-panel);overflow:hidden;isolation:isolate}.beauty-template__results-copy{position:relative;z-index:1;display:grid;gap:22px;justify-items:start}.beauty-template__results-copy h2{font-size:clamp(44px,6cqi,96px)}.beauty-template__results-copy>p:not(.beauty-template__eyebrow){max-width:42ch;color:var(--au-muted)}.beauty-template__chips{display:flex;flex-wrap:wrap;gap:8px}.beauty-template__chips button{min-height:44px;padding:0 20px;border-radius:999px;border:1px solid var(--au-line-strong);font-size:14px;transition:background-color .35s var(--au-ease),color .35s var(--au-ease)}.beauty-template__chips button[aria-pressed=true]{background:var(--au-fg);border-color:var(--au-fg);color:var(--au-bg)}.beauty-template__results-copy>.beauty-template__results-note{min-height:3.3em;font-family:var(--au-display);font-size:24px;font-style:italic;line-height:1.35;color:var(--au-fg)}.beauty-template__results-art{position:relative;z-index:1}.beauty-template__compare{position:relative;aspect-ratio:.86;overflow:hidden;border-radius:999px 999px var(--au-radius) var(--au-radius);background:var(--au-bg);cursor:ew-resize;touch-action:pan-y;user-select:none;-webkit-user-select:none;box-shadow:0 40px 80px -40px #2a1d1873}.beauty-template__compare img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}.beauty-template__compare-before{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--au-pos, 50%)) 0 0)}.beauty-template__compare-before img{filter:saturate(.45) contrast(.86) brightness(.92) sepia(.12)}.beauty-template__compare-tag{position:absolute;bottom:22px;padding:6px 14px;border-radius:999px;background:#16100ea8;color:#fbf5ee;font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.beauty-template__compare-tag[data-side=before]{left:22px}.beauty-template__compare-tag[data-side=after]{right:22px}.beauty-template__compare-line{position:absolute;top:0;bottom:0;left:var(--au-pos, 50%);width:2px;margin-left:-1px;background:#fbf5ee;box-shadow:0 0 12px #00000040;pointer-events:none}.beauty-template__compare-line i{position:absolute;top:50%;left:50%;display:grid;place-items:center;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:var(--au-accent);color:var(--au-on-accent);border:3px solid #fbf5ee;box-shadow:0 10px 24px -8px #0006;transition:transform .3s var(--au-ease)}.beauty-template__compare:hover .beauty-template__compare-line i{transform:scale(1.08)}.beauty-template__compare-line svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.beauty-template__compare-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;pointer-events:none}.beauty-template__compare:has(.beauty-template__compare-range:focus-visible) .beauty-template__compare-line i{outline:3px solid #fbf5ee;outline-offset:3px;box-shadow:0 0 0 9px var(--au-signal)}.beauty-template__desk{padding:var(--au-space) var(--au-pad)}.beauty-template__desk-grid{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(320px,.75fr);gap:clamp(24px,3cqi,48px);align-items:start}.beauty-template__steps{display:grid;gap:14px}.beauty-template__step{padding:clamp(20px,2.2cqi,32px);border-radius:var(--au-radius);background:var(--au-card);border:1px solid var(--au-line)}.beauty-template__step legend{float:left;width:100%;display:flex;align-items:baseline;gap:14px;margin-bottom:18px;font-family:var(--au-display);font-size:28px;font-weight:500;line-height:1.1}.beauty-template__step legend+*{clear:both}.beauty-template__step legend span{font-family:var(--au-sans);font-size:12px;font-weight:500;letter-spacing:.18em;color:var(--au-gold)}.beauty-template__select{position:relative;display:block}.beauty-template__select select{width:100%;min-height:58px;padding:0 52px 0 20px;border-radius:14px;border:1px solid var(--au-line-strong);background:var(--au-bg);font-size:16px;appearance:none;-webkit-appearance:none;cursor:pointer}.beauty-template__select select:focus-visible{outline:2px solid var(--au-signal);outline-offset:2px}.beauty-template__select option,.beauty-template__select optgroup{background:var(--au-card);color:var(--au-fg)}.beauty-template__select svg{position:absolute;right:20px;top:50%;width:18px;height:18px;margin-top:-9px;fill:none;stroke:currentColor;stroke-width:1.6;pointer-events:none}.beauty-template__artist-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:10px}.beauty-template__days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px}.beauty-template__artist-pick label,.beauty-template__days label,.beauty-template__slots label,.beauty-template__amounts label{position:relative;display:block}.beauty-template__artist-pick input,.beauty-template__days input,.beauty-template__slots input,.beauty-template__amounts input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.beauty-template input:disabled{cursor:not-allowed}.beauty-template__pick{display:grid;justify-items:center;align-content:center;gap:2px;height:100%;padding:14px 6px 12px;border-radius:16px;border:1px solid var(--au-line);background:var(--au-bg);text-align:center;transition:border-color .3s var(--au-ease),background-color .3s var(--au-ease)}.beauty-template__pick img,.beauty-template__any{width:54px;height:54px;margin-bottom:6px;border-radius:50%;object-fit:cover}.beauty-template__any{display:grid;place-items:center;background:var(--au-soft)}.beauty-template__any svg{width:20px;height:20px;fill:var(--au-gold)}.beauty-template__pick b{font-weight:500;font-size:15px;line-height:1.3}.beauty-template__pick small{font-size:12px;color:var(--au-muted);line-height:1.3}.beauty-template__days .beauty-template__pick b{font-family:var(--au-display);font-size:30px;font-weight:500;line-height:1.1}.beauty-template__days .beauty-template__pick small:first-child{font-size:11px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--au-fg)}.beauty-template label:hover>input:not(:disabled)+.beauty-template__pick{border-color:var(--au-line-strong)}.beauty-template input:checked+.beauty-template__pick{border-color:var(--au-fg);background:var(--au-soft);box-shadow:inset 0 0 0 1px var(--au-fg)}.beauty-template input:focus-visible+.beauty-template__pick,.beauty-template__slots input:focus-visible+span,.beauty-template__amounts input:focus-visible+span{outline:2px solid var(--au-signal);outline-offset:3px}.beauty-template__days label[data-closed] .beauty-template__pick{background:repeating-linear-gradient(-45deg,transparent 0 6px,var(--au-line) 6px 7px)}.beauty-template__days input:disabled:not(:checked)+.beauty-template__pick b{color:var(--au-muted)}.beauty-template__slots{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}.beauty-template__slots span{display:grid;place-items:center;min-height:48px;border-radius:12px;border:1px solid var(--au-line-strong);font-size:15px;font-variant-numeric:tabular-nums;transition:background-color .3s var(--au-ease),color .3s var(--au-ease),border-color .3s var(--au-ease)}.beauty-template__slots label:hover input:not(:disabled)+span{border-color:var(--au-fg)}.beauty-template__slots input:checked+span{background:var(--au-fg);border-color:var(--au-fg);color:var(--au-bg)}.beauty-template__slots label[data-state=taken] span,.beauty-template__slots label[data-state=past] span{border-style:dashed;border-color:var(--au-line-strong);color:var(--au-muted);text-decoration:line-through}.beauty-template__legend{display:flex;gap:18px;margin-top:14px;font-size:13px;color:var(--au-muted)}.beauty-template__legend span{display:inline-flex;align-items:center;gap:8px}.beauty-template__legend i{width:14px;height:14px;border-radius:4px;border:1px solid var(--au-line-strong)}.beauty-template__legend i[data-state=taken]{border-style:dashed}.beauty-template__summary{position:sticky;top:calc(var(--au-nav) + 20px);display:grid;gap:18px;padding:clamp(24px,2.6cqi,38px);border-radius:var(--au-radius);background:var(--au-ink);color:var(--au-cream);--au-muted: color-mix(in srgb, var(--au-cream) 74%, transparent);--au-line: color-mix(in srgb, var(--au-cream) 16%, transparent);--au-line-strong: color-mix(in srgb, var(--au-cream) 40%, transparent);--au-signal: color-mix(in srgb, var(--au-accent) 72%, #ffffff);--au-soft: color-mix(in srgb, var(--au-accent) 22%, var(--au-ink));box-shadow:0 40px 80px -40px #2a1d1899;isolation:isolate;overflow:hidden}.beauty-template[data-theme=dark] .beauty-template__summary{background:var(--au-card);color:var(--au-fg);border:1px solid var(--au-line);--au-muted: color-mix(in srgb, var(--au-fg) 74%, transparent);--au-line: color-mix(in srgb, var(--au-fg) 14%, transparent);--au-line-strong: color-mix(in srgb, var(--au-fg) 36%, transparent)}.beauty-template__summary:before{content:"";position:absolute;inset:auto -30% -40% auto;width:90%;aspect-ratio:1;z-index:-1;background:var( --cg-decoration, radial-gradient(closest-side, color-mix(in srgb, var(--au-accent) 36%, transparent), transparent) )}.beauty-template__summary-kicker{font-size:11px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:var(--au-signal)}.beauty-template__summary h3{font-size:clamp(32px,2.8cqi,42px);line-height:1.05}.beauty-template__summary dl{display:grid;border-top:1px solid var(--au-line)}.beauty-template__summary dl div{display:flex;justify-content:space-between;gap:18px;padding:11px 0;border-bottom:1px solid var(--au-line);font-size:15px}.beauty-template__summary dt{color:var(--au-muted)}.beauty-template__summary dd{text-align:right}.beauty-template__fields{display:grid;gap:10px}.beauty-template__fields label{display:grid;gap:6px;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--au-muted)}.beauty-template__fields input,.beauty-template__inline input{width:100%;min-height:50px;padding:0 16px;border-radius:12px;border:1px solid var(--au-line-strong);background:transparent;font-size:16px;letter-spacing:0;text-transform:none;color:inherit}.beauty-template__fields input::placeholder,.beauty-template__inline input::placeholder{color:var(--au-muted);opacity:.62}.beauty-template__fields input:focus-visible,.beauty-template__inline input:focus-visible{outline:2px solid var(--au-signal);outline-offset:1px}.beauty-template__fine{font-size:13px;color:var(--au-muted);text-align:center}.beauty-template__summary .beauty-template__booked{margin:0;color:inherit}.beauty-template__artists{padding:var(--au-space) var(--au-pad);border-top:1px solid var(--au-line)}.beauty-template__team{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(20px,2.4cqi,40px)}.beauty-template__artist{display:grid;align-content:start;gap:10px}.beauty-template__artist:nth-child(2n){margin-top:clamp(0px,5cqi,80px)}.beauty-template__artist figure{position:relative;margin-bottom:10px}.beauty-template__artist .beauty-template__arch{aspect-ratio:.78}.beauty-template__artist .beauty-template__arch img{transition:transform 1.2s var(--au-ease)}.beauty-template__artist blockquote{position:absolute;left:12px;right:12px;bottom:12px;padding:16px 18px;border-radius:16px;background:color-mix(in srgb,var(--au-card) 94%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font-family:var(--au-display);font-size:19px;font-style:italic;line-height:1.3;opacity:0;transform:translateY(12px);transition:opacity .5s var(--au-ease),transform .5s var(--au-ease)}.beauty-template__artist:hover blockquote,.beauty-template__artist:focus-within blockquote{opacity:1;transform:none}.beauty-template__artist:hover .beauty-template__arch img{transform:scale(1.05)}.beauty-template__artist h3{font-size:clamp(28px,2.4cqi,36px)}.beauty-template__role{font-size:14px;color:var(--au-muted)}.beauty-template__skills{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 6px}.beauty-template__skills li{padding:4px 12px;border-radius:999px;border:1px solid var(--au-line-strong);font-size:12px}.beauty-template__artist .beauty-template__link{justify-self:start}.beauty-template__rituals{padding:var(--au-space) var(--au-pad);background:var(--au-panel)}.beauty-template__plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2cqi,30px);align-items:stretch}.beauty-template__plan{position:relative;display:flex;flex-direction:column;gap:16px;padding:clamp(56px,5cqi,84px) clamp(26px,2.8cqi,44px) clamp(26px,2.8cqi,44px);border-radius:240px 240px var(--au-radius) var(--au-radius);background:var(--au-card);border:1px solid var(--au-line);text-align:center;isolation:isolate;overflow:hidden}.beauty-template__plan[data-featured]{background:var(--au-ink);color:var(--au-cream);border-color:transparent;--au-muted: color-mix(in srgb, var(--au-cream) 74%, transparent);--au-line: color-mix(in srgb, var(--au-cream) 16%, transparent);--au-line-strong: color-mix(in srgb, var(--au-cream) 34%, transparent);--au-gold: #e2c38b;--au-signal: color-mix(in srgb, var(--au-accent) 72%, #ffffff);box-shadow:0 40px 80px -40px #2a1d1899}.beauty-template[data-theme=dark] .beauty-template__plan[data-featured]{background:color-mix(in srgb,var(--au-accent) 20%,#1d1411);border-color:color-mix(in srgb,var(--au-accent) 40%,transparent)}.beauty-template__plan[data-featured]:before{content:"";position:absolute;inset:-30% -30% auto;height:70%;z-index:-1;background:var( --cg-decoration, radial-gradient(closest-side, color-mix(in srgb, var(--au-accent) 40%, transparent), transparent) )}.beauty-template__plan-kind{display:grid;gap:10px;justify-items:center;font-size:12px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:var(--au-gold)}.beauty-template__plan-kind span{padding:4px 12px;border-radius:999px;border:1px solid var(--au-line-strong);color:var(--au-muted);letter-spacing:.12em;font-size:11px}.beauty-template__plan h3{font-size:clamp(34px,3cqi,48px)}.beauty-template__plan-price{display:flex;justify-content:center;align-items:baseline;gap:8px}.beauty-template__plan-price b{font-family:var(--au-display);font-size:clamp(52px,4.6cqi,72px);font-weight:500;line-height:1}.beauty-template__plan-price small{font-size:14px;color:var(--au-muted)}.beauty-template__plan-text{color:var(--au-muted)}.beauty-template__plan ul{display:grid;gap:10px;margin:6px 0 10px;padding-top:18px;border-top:1px solid var(--au-line);text-align:left}.beauty-template__plan li{display:flex;gap:12px;font-size:15px}.beauty-template__plan li svg{flex:none;width:11px;height:11px;margin-top:7px;fill:var(--au-gold)}.beauty-template__plan>button{margin-top:auto}.beauty-template__look{padding:var(--au-space) 0}.beauty-template__look-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:clamp(30px,3.6cqi,56px);padding:0 var(--au-pad)}.beauty-template__look-head h2{margin-top:14px;font-size:clamp(44px,6.4cqi,104px)}.beauty-template__look-nav{display:flex;gap:10px}.beauty-template__look-nav button,.beauty-template__quote-nav button{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;border:1px solid var(--au-line-strong);transition:background-color .3s var(--au-ease),color .3s var(--au-ease)}.beauty-template__look-nav button:hover,.beauty-template__quote-nav button:hover{background:var(--au-fg);color:var(--au-bg)}.beauty-template__look-nav button:first-child svg,.beauty-template__quote-nav button:first-child svg{transform:scaleX(-1)}.beauty-template__look-nav svg,.beauty-template__quote-nav svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.beauty-template__look-row{display:flex;align-items:flex-end;gap:clamp(14px,1.8cqi,28px);padding:8px var(--au-pad) 10px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 var(--au-pad);scrollbar-width:none;overscroll-behavior-x:contain}.beauty-template__look-row::-webkit-scrollbar{display:none}.beauty-template__look-row:focus-visible{outline-offset:-2px}.beauty-template__look-row li{flex:0 0 clamp(240px,26cqi,420px);scroll-snap-align:start}.beauty-template__look-row figure>img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:var(--au-radius);background:var(--au-panel)}.beauty-template__look-row li:nth-child(odd) figure>img{border-radius:999px 999px var(--au-radius) var(--au-radius)}.beauty-template__look-row li[data-tall] figure>img{aspect-ratio:.74}.beauty-template__look-row figcaption{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-top:14px}.beauty-template__look-row strong{font-family:var(--au-display);font-size:22px;font-weight:500;line-height:1.2}.beauty-template__look-row figcaption span{font-size:13px;color:var(--au-muted);white-space:nowrap}.beauty-template__reviews{display:grid;grid-template-columns:minmax(260px,.6fr) minmax(0,1.4fr);gap:clamp(36px,6cqi,120px);padding:var(--au-space) var(--au-pad);border-top:1px solid var(--au-line)}.beauty-template__score{display:grid;justify-items:start;align-content:start;gap:12px}.beauty-template__score-big{font-family:var(--au-display);font-size:clamp(96px,10cqi,160px);font-weight:500;line-height:.9;margin-top:10px}.beauty-template__score-big small{font-size:.3em;color:var(--au-muted)}.beauty-template__stars{display:inline-flex;gap:3px}.beauty-template__stars svg{width:17px;height:17px;fill:var(--au-line-strong)}.beauty-template__stars svg[data-on]{fill:var(--au-gold)}.beauty-template__hero-facts .beauty-template__stars svg{width:14px;height:14px}.beauty-template__bars{display:grid;gap:8px;width:100%;margin-top:14px;font-size:13px}.beauty-template__bars li{display:grid;grid-template-columns:54px 1fr 38px;align-items:center;gap:12px;color:var(--au-muted)}.beauty-template__bars li span:last-child{text-align:right;font-variant-numeric:tabular-nums}.beauty-template__bars i{height:4px;border-radius:4px;background:var(--au-line);overflow:hidden}.beauty-template__bars b{display:block;height:100%;background:var(--au-gold)}.beauty-template__quote{display:grid;align-content:space-between;gap:36px}.beauty-template__quote figure{display:grid;gap:26px;animation:au-rise .8s var(--au-ease) both}.beauty-template__quote blockquote{font-family:var(--au-display);font-size:clamp(30px,3.4cqi,54px);font-weight:400;font-style:italic;line-height:1.18;letter-spacing:-.01em;text-wrap:pretty}.beauty-template__quote figcaption{display:flex;align-items:center;gap:14px}.beauty-template__quote figcaption>span{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:var(--au-soft);font-family:var(--au-display);font-size:24px}.beauty-template__quote figcaption strong{display:block;font-weight:500}.beauty-template__quote figcaption small{font-size:14px;color:var(--au-muted)}.beauty-template__quote-nav{display:flex;align-items:center;gap:18px}.beauty-template__quote-nav p{font-family:var(--au-display);font-size:22px;font-variant-numeric:tabular-nums}.beauty-template__quote-nav p span{color:var(--au-muted)}.beauty-template__gift{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:clamp(36px,6cqi,120px);margin:0 var(--au-gutter);padding:clamp(56px,7cqi,120px) clamp(24px,6cqi,110px);border-radius:clamp(24px,3cqi,44px);background:var(--au-blush);overflow:hidden;isolation:isolate}.beauty-template__card-wrap{position:relative;z-index:1;perspective:1200px;display:grid;place-items:center}.beauty-template__card{position:relative;display:grid;grid-template-rows:auto 1fr auto auto;width:min(100%,480px);aspect-ratio:1.6;padding:clamp(20px,2.6cqi,36px);border-radius:22px;background:var( --cg-decoration, radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, var(--au-accent) 55%, transparent), transparent 60%) ),linear-gradient(140deg,#2d1f1a,#1b1310);color:#f6ebdf;box-shadow:0 40px 70px -30px #2a1d188c,inset 0 0 0 1px #e7c88f47;transform:rotateY(calc((var(--au-p, .5) - .5) * 24deg)) rotateX(calc((.5 - var(--au-p, .5)) * 10deg)) rotate(-4deg);overflow:hidden}.beauty-template__card:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,rgb(255 255 255 / .12) 45%,transparent 60%);transform:translate(calc((var(--au-p, .5) - .5) * 160%))}.beauty-template__card-brand{display:inline-flex;align-items:center;gap:8px;font-family:var(--au-display);font-size:clamp(22px,2cqi,30px);letter-spacing:.06em;line-height:1.1}.beauty-template__card-brand svg{width:14px;height:14px;fill:#e7c88f}.beauty-template__card-kind{align-self:end;font-size:11px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;color:#e7c88f}.beauty-template__card b{font-family:var(--au-display);font-size:clamp(52px,5.6cqi,88px);font-weight:500;line-height:1}.beauty-template__card-line{margin-top:6px;font-size:12px;letter-spacing:.08em;opacity:.8}.beauty-template__gift-copy{position:relative;z-index:1;display:grid;gap:20px;justify-items:start}.beauty-template__gift-copy h2{font-size:clamp(44px,5.4cqi,88px)}.beauty-template__gift-copy>p:not(.beauty-template__eyebrow){max-width:42ch;color:var(--au-muted)}.beauty-template__gift-form{display:grid;gap:16px;width:100%}.beauty-template__gift-form legend{margin-bottom:10px;font-size:12px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--au-muted)}.beauty-template__amounts{display:flex;flex-wrap:wrap;gap:8px}.beauty-template__amounts span{display:grid;place-items:center;min-width:84px;min-height:50px;padding:0 18px;border-radius:999px;border:1px solid var(--au-line-strong);font-family:var(--au-display);font-size:22px;transition:background-color .3s var(--au-ease),color .3s var(--au-ease)}.beauty-template__amounts input:checked+span{background:var(--au-fg);border-color:var(--au-fg);color:var(--au-bg)}.beauty-template__inline{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px}.beauty-template__inline>span{flex:1 0 100%;font-size:12px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--au-muted)}.beauty-template__inline>input,.beauty-template__inline>label{flex:1 1 220px}.beauty-template__inline input{min-height:52px;border-radius:999px;padding:0 22px;background:color-mix(in srgb,var(--au-bg) 60%,transparent)}.beauty-template__faq{padding:var(--au-space) var(--au-pad)}.beauty-template__faq-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(24px,4cqi,72px);align-items:start}.beauty-template__faq details{border-bottom:1px solid var(--au-line)}.beauty-template__faq details:nth-child(-n+2){border-top:1px solid var(--au-line)}.beauty-template__faq summary{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:24px 0;font-family:var(--au-display);font-size:clamp(22px,2cqi,30px);line-height:1.2;cursor:pointer;list-style:none}.beauty-template__faq summary::-webkit-details-marker{display:none}.beauty-template__faq summary i{position:relative;flex:none;width:34px;height:34px;border-radius:50%;border:1px solid var(--au-line-strong)}.beauty-template__faq summary i:before,.beauty-template__faq summary i:after{content:"";position:absolute;top:50%;left:50%;width:12px;height:1.5px;margin:-.75px 0 0 -6px;background:currentColor;transition:transform .4s var(--au-ease)}.beauty-template__faq summary i:after{transform:rotate(90deg)}.beauty-template__faq details[open] summary i:after{transform:rotate(0)}.beauty-template__faq details p{max-width:56ch;padding:0 50px 26px 0;color:var(--au-muted);animation:au-rise .5s var(--au-ease) both}.beauty-template__visit{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(36px,5cqi,100px);align-items:center;padding:0 var(--au-pad) var(--au-space)}.beauty-template__visit-copy{display:grid;gap:20px;justify-items:start}.beauty-template__visit-copy h2{font-size:clamp(42px,5cqi,80px)}.beauty-template__visit-copy address{font-size:18px}.beauty-template__contact{display:flex;flex-wrap:wrap;gap:6px 22px}.beauty-template__contact a{border-bottom:1px solid var(--au-line-strong);transition:border-color .3s}.beauty-template__contact a:hover{border-color:currentColor}.beauty-template__hours{width:100%;max-width:460px;font-size:15px}.beauty-template__hours tr{border-bottom:1px solid var(--au-line)}.beauty-template__hours th,.beauty-template__hours td{padding:9px 0;text-align:left;font-weight:400}.beauty-template__hours td{text-align:right;font-variant-numeric:tabular-nums;color:var(--au-muted)}.beauty-template__hours tr[data-today] th,.beauty-template__hours tr[data-today] td{font-weight:500;color:var(--au-fg)}.beauty-template__hours small{color:var(--au-signal);font-size:13px}.beauty-template__map{position:relative;overflow:hidden;border-radius:999px 999px var(--au-radius) var(--au-radius);border:1px solid var(--au-line)}.beauty-template__map svg{width:100%;height:auto}.beauty-template__map-bg{fill:var(--au-panel)}.beauty-template__map-park{fill:color-mix(in srgb,#6f9a72 26%,var(--au-panel))}.beauty-template__map-water{fill:color-mix(in srgb,#7aa3b8 30%,var(--au-panel))}.beauty-template__map-roads path{fill:none;stroke:var(--au-card);stroke-width:12}.beauty-template__map-roads path[data-main]{stroke:color-mix(in srgb,var(--au-gold) 40%,var(--au-card));stroke-width:18}.beauty-template__map-labels text{font-family:var(--au-sans);font-size:13px;letter-spacing:.1em;text-transform:uppercase;fill:var(--au-muted)}.beauty-template__map-pin circle:first-child{fill:color-mix(in srgb,var(--au-accent) 30%,transparent);transform-box:fill-box;transform-origin:center;animation:au-ping 2.8s var(--au-ease) infinite}.beauty-template__map-pin circle:last-child{fill:var(--au-accent);stroke:var(--au-card);stroke-width:4}@keyframes au-ping{0%{transform:scale(.4);opacity:1}to{transform:scale(1.3);opacity:0}}.beauty-template__map-station rect{fill:var(--au-fg)}.beauty-template__map-card{position:absolute;left:50%;bottom:clamp(14px,2cqi,28px);display:grid;width:min(86%,380px);padding:14px 20px;border-radius:16px;background:var(--au-card);border:1px solid var(--au-line);box-shadow:0 20px 40px -24px #2a1d1880;transform:translate(-50%);text-align:center}.beauty-template__map-card strong{font-family:var(--au-display);font-size:24px;font-weight:500}.beauty-template__map-card span{font-size:13px;color:var(--au-muted)}.beauty-template__footer{padding:clamp(56px,6cqi,100px) var(--au-pad) 28px;background:var(--au-ink);color:var(--au-cream);--au-fg: var(--au-cream);--au-bg: var(--au-ink);--au-muted: color-mix(in srgb, var(--au-cream) 72%, transparent);--au-line: color-mix(in srgb, var(--au-cream) 14%, transparent);--au-line-strong: color-mix(in srgb, var(--au-cream) 32%, transparent);--au-signal: color-mix(in srgb, var(--au-accent) 72%, #ffffff);--au-soft: color-mix(in srgb, var(--au-accent) 22%, var(--au-ink))}.beauty-template[data-theme=dark] .beauty-template__footer{background:#0e0908;--au-bg: #0e0908;border-top:1px solid rgb(244 233 223 / .1)}.beauty-template__footer-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(36px,5cqi,100px);padding-bottom:clamp(36px,4cqi,64px)}.beauty-template__footer-join{display:grid;gap:14px;align-content:start}.beauty-template__footer-join h2{font-size:clamp(34px,3.4cqi,54px)}.beauty-template__footer-join>p:not(.beauty-template__booked){color:var(--au-muted);max-width:44ch}.beauty-template__footer-join .beauty-template__inline{margin-top:6px}.beauty-template__footer-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.beauty-template__footer-cols h3{margin-bottom:14px;font-family:var(--au-sans);font-size:12px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:#e2c38b}.beauty-template__footer-cols ul{display:grid;gap:8px}.beauty-template__footer-cols a{color:var(--au-muted);transition:color .3s}.beauty-template__footer-cols a:hover{color:var(--au-cream)}.beauty-template__wordmark{font-family:var(--au-display);font-size:23cqi;font-weight:400;font-style:italic;line-height:.9;letter-spacing:-.03em;text-align:center;white-space:nowrap;color:transparent;background:linear-gradient(180deg,#e2c38bbf,#e2c38b0d 88%);-webkit-background-clip:text;background-clip:text;padding:.02em 0 .12em;user-select:none}.beauty-template__footer-base{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px 24px;padding-top:22px;border-top:1px solid var(--au-line);font-size:13px;color:var(--au-muted)}@media(hover:hover)and (pointer:fine){.beauty-template__look-row figure>img{transition:transform .9s var(--au-ease)}.beauty-template__look-row li:hover figure>img{transform:translateY(-6px)}}@container (max-width: 1180px){.beauty-template__nav{grid-template-columns:auto 1fr auto}.beauty-template__nav-links{display:none}.beauty-template__burger{display:grid}.beauty-template__team{grid-template-columns:repeat(2,minmax(0,1fr))}.beauty-template__artist:nth-child(2n){margin-top:0}.beauty-template__desk-grid{grid-template-columns:minmax(0,1fr)}.beauty-template__summary{position:relative;top:auto}.beauty-template__promise ul{grid-template-columns:repeat(2,minmax(0,1fr))}.beauty-template__promise li:nth-child(3){border-left:0}.beauty-template__promise li:nth-child(n+3){border-top:1px solid var(--au-line)}}@container (max-width: 900px){.beauty-template__hero,.beauty-template__results,.beauty-template__reviews,.beauty-template__gift,.beauty-template__visit,.beauty-template__footer-top,.beauty-template__menu-panel{grid-template-columns:minmax(0,1fr)}.beauty-template__hero{min-height:0}.beauty-template__hero-art{width:min(100%,520px)}.beauty-template__head{grid-template-columns:minmax(0,1fr)}.beauty-template__head>p:last-child:not(.beauty-template__eyebrow){justify-self:start}.beauty-template__menu-art{position:relative;top:auto;grid-template-columns:minmax(0,.8fr) minmax(0,1fr);align-items:end}.beauty-template__plans{grid-template-columns:minmax(0,1fr);max-width:520px;margin:0 auto}.beauty-template__faq-list{grid-template-columns:minmax(0,1fr)}.beauty-template__faq details:nth-child(2){border-top:0}.beauty-template__gift .beauty-template__card-wrap{order:2}.beauty-template__nav-end .beauty-template__status{display:none}}@container (max-width: 620px){.beauty-template__notice{font-size:12px}.beauty-template__nav{gap:12px}.beauty-template__nav-cta{padding:0 16px;min-height:40px}.beauty-template__hero-art{padding:0 0 12% 8%}.beauty-template__hero-chair{right:0;min-width:0;padding:14px 16px}.beauty-template__hero-chair strong{font-size:21px}.beauty-template__hero-ring{width:30%;right:-2%}.beauty-template__promise ul,.beauty-template__team{grid-template-columns:minmax(0,1fr)}.beauty-template__promise li{border-left:0!important;padding-left:0;padding-right:0}.beauty-template__promise li+li{border-top:1px solid var(--au-line)}.beauty-template__menu-art{grid-template-columns:minmax(0,1fr)}.beauty-template__menu-art .beauty-template__arch{aspect-ratio:1.1}.beauty-template__tabs [role=tab]{padding:0 18px;font-size:21px}.beauty-template__service-top{flex-wrap:wrap}.beauty-template__service-top>i{display:none}.beauty-template__service-bottom{flex-wrap:wrap}.beauty-template__service-bottom p{flex:1 0 100%}.beauty-template__days{grid-template-columns:repeat(4,minmax(0,1fr))}.beauty-template__artist-pick{grid-template-columns:repeat(2,minmax(0,1fr))}.beauty-template__look-head{flex-wrap:wrap}.beauty-template__look-row li{flex-basis:74cqi}.beauty-template__footer-cols{grid-template-columns:repeat(2,minmax(0,1fr))}.beauty-template__nav-end{gap:10px}.beauty-template__faq details p{padding-right:0}}@container (max-width: 420px){.beauty-template__nav-cta{display:none}.beauty-template__gift{margin:0 10px;padding-left:20px;padding-right:20px}.beauty-template__compare-line i{width:46px;height:46px;margin:-23px 0 0 -23px}}@media(prefers-reduced-motion:reduce){.beauty-template *,.beauty-template *:before,.beauty-template *:after{animation:none!important;transition-duration:.01ms!important;transition-delay:0s!important}.beauty-template [data-reveal]{opacity:1;transform:none}.beauty-template__hero-main img,.beauty-template__card:after{transform:none}.beauty-template__card{transform:rotate(-4deg)}.beauty-template__hero-round{translate:none}}@media(forced-colors:active){.beauty-template__compare-line,.beauty-template__bars b,.beauty-template__status i{background:CanvasText}.beauty-template__compare-line i{background:Canvas;border-color:CanvasText}.beauty-template input:checked+.beauty-template__pick,.beauty-template__slots input:checked+span,.beauty-template__amounts input:checked+span{outline:3px solid Highlight}}\`;

/**
 * BeautySalonTemplate — a whole site for a calm, high-end salon and spa,
 * with sections made only for it: a navbar with a centred wordmark and a
 * live "open now" note, an editorial hero in arched frames that shows the
 * next free chair, a service menu with Hair, Skin, Nails and Spa tabs and
 * real prices and times, a before-and-after slider you drag (or move with
 * the arrow keys), a booking desk where you pick a service, an artist, a day
 * and a time slot, the artists, rituals and memberships, a lookbook, guest
 * reviews, a gift card you can set the amount of, questions and answers,
 * visit details with today's hours and a footer. Change the words and photos
 * right here. Light or dark theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs. The demo
 * "before" pictures are the "after" photo dulled with a filter: use your own
 * real before-and-after pairs in RESULTS.
 * Fonts: Cormorant Garamond and Jost from Google Fonts (set fonts={false} to
 * load your own).
 */
export interface BeautySalonTemplateProps {
  /** Salon name, used in the navbar, the copy, the gift card and the footer wordmark. */
  brand?: string;
  /** Contact address. Without it a sample address is made from the brand. */
  email?: string;
  /** Colour theme for the whole page. */
  theme?: 'light' | 'dark';
  /** One accent colour for buttons, the slider handle and highlights. Text on it turns dark or light by itself. */
  accent?: string;
  /** Set to 'none' to drop the soft decorative glows. */
  decoration?: 'default' | 'none';
  /** Currency sign shown before every price. */
  currency?: string;
  /** Load Cormorant Garamond and Jost from Google Fonts. */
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

const PHOTO = {
  hero: '1519699047748-de8e457a634e',
  heroSmall: '1610992015732-2449b76344bc',
  hair: '1562322140-8baeececf3df',
  skin: '1570172619644-dfd03ed5d881',
  nails: '1607779097040-26e80aa78e66',
  spa: '1544161515-4ab6ce6db874',
  balayage: '1522337360788-8b13dee7a37e',
  glow: '1552693673-1bf958298935',
  brows: '1531746020798-e6953c6e8e04',
  wash: '1595476108010-b4d1f102b1b1',
  polish: '1519014816548-bf5fe059798b',
  floor: '1633681926035-ec1ac984418a',
  chair: '1521590832167-7bcbfaa6381f',
  glam: '1487412947147-5cebf100ffc2',
  oils: '1556760544-74068565f05c',
  mira: '1580489944761-15a19d654956',
  jonah: '1500648767791-00dcc994a43e',
  ines: '1531123897727-8f129e1688ce',
  lena: '1534528741775-53994a69daeb',
};

/** One Unsplash photo at a given width (and an optional height for a fixed crop, centred on faces if asked). */
function photo(id: string, w: number, h?: number, faces = false) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop\${faces ? '&crop=faces' : ''}&q=78&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;
}

const PHONE = '+1 (604) 555-0142';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;
const ZONE = 'America/Vancouver';
const STREET = '214 Marlowe Street';
const CITY = 'Vancouver, BC V6B 2K9';

const NAV = [
  { label: 'Menu', href: '#au-menu' },
  { label: 'Results', href: '#au-results' },
  { label: 'Artists', href: '#au-artists' },
  { label: 'Rituals', href: '#au-rituals' },
  { label: 'Visit', href: '#au-visit' },
];

/** Opening hours in minutes from midnight, Sunday first. null means closed. */
const HOURS: ([number, number] | null)[] = [
  [600, 1020],
  null,
  [600, 1200],
  [600, 1200],
  [600, 1260],
  [600, 1260],
  [540, 1140],
];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

type Cat = 'hair' | 'skin' | 'nails' | 'spa';
type ArtistKey = 'mira' | 'jonah' | 'ines' | 'lena';

interface Service {
  id: string;
  cat: Cat;
  name: string;
  note: string;
  minutes: number;
  price: number;
  from?: boolean;
  tag?: string;
}

const CATS: { key: Cat; name: string; line: string; text: string; photo: string; alt: string }[] = [
  {
    key: 'hair',
    name: 'Hair',
    line: 'Colour, cut and care',
    text: 'Hand-painted colour, precise cuts and slow treatments that leave hair glossy for weeks, not days.',
    photo: PHOTO.hair,
    alt: 'A stylist blow-drying a client’s hair in front of the mirror',
  },
  {
    key: 'skin',
    name: 'Skin',
    line: 'Facials and brows',
    text: 'Facials built around your skin on the day, with massage at every step and products we would use at home.',
    photo: PHOTO.skin,
    alt: 'A client relaxing during a facial with a soft mask',
  },
  {
    key: 'nails',
    name: 'Nails',
    line: 'Hands and feet',
    text: 'Clean, careful manicures and pedicures with long-wear colour and a hand massage that nobody rushes.',
    photo: PHOTO.nails,
    alt: 'Pastel and silver nails resting on a cream knit',
  },
  {
    key: 'spa',
    name: 'Spa',
    line: 'Massage and rituals',
    text: 'Warm stones, oils and a quiet room. Come in tired, leave an hour later feeling like yourself again.',
    photo: PHOTO.spa,
    alt: 'Warm oil poured into a therapist’s hand above a guest’s back',
  },
];

const SERVICE_LIST: Service[] = [
  {
    id: 'cut',
    cat: 'hair',
    name: 'Signature cut & finish',
    note: 'Consult, wash, cut and a blow-dry styled to you',
    minutes: 60,
    price: 95,
  },
  {
    id: 'balayage',
    cat: 'hair',
    name: 'Hand-painted balayage',
    note: 'Soft, lived-in colour with toner and gloss',
    minutes: 180,
    price: 260,
    from: true,
    tag: 'Most booked',
  },
  {
    id: 'gloss',
    cat: 'hair',
    name: 'Gloss & tone ritual',
    note: 'Shine, tone refresh and a bond treatment',
    minutes: 75,
    price: 120,
    tag: 'New',
  },
  {
    id: 'blowout',
    cat: 'hair',
    name: 'Silk blow-dry',
    note: 'Wash, scalp massage and a smooth, bouncy finish',
    minutes: 45,
    price: 60,
  },
  {
    id: 'facial',
    cat: 'skin',
    name: 'Aurelle glow facial',
    note: 'Double cleanse, enzyme peel, massage and mask',
    minutes: 60,
    price: 140,
    tag: 'Most booked',
  },
  {
    id: 'hydra',
    cat: 'skin',
    name: 'Deep hydration facial',
    note: 'For tight, tired skin, with a cooling jade finish',
    minutes: 75,
    price: 165,
  },
  {
    id: 'brows',
    cat: 'skin',
    name: 'Brow lamination & tint',
    note: 'Shaped, set and tinted to frame your face',
    minutes: 45,
    price: 85,
  },
  {
    id: 'lashes',
    cat: 'skin',
    name: 'Lash lift & tint',
    note: 'A natural curl that lasts six to eight weeks',
    minutes: 50,
    price: 90,
  },
  {
    id: 'mani',
    cat: 'nails',
    name: 'Classic manicure',
    note: 'Shape, cuticle care, hand massage and polish',
    minutes: 40,
    price: 45,
  },
  {
    id: 'gel',
    cat: 'nails',
    name: 'Gel manicure',
    note: 'Long-wear gel colour with a glass-like finish',
    minutes: 60,
    price: 65,
    tag: 'Most booked',
  },
  {
    id: 'pedi',
    cat: 'nails',
    name: 'Spa pedicure',
    note: 'Soak, scrub, mask and a long foot massage',
    minutes: 60,
    price: 75,
  },
  {
    id: 'art',
    cat: 'nails',
    name: 'Nail art add-on',
    note: 'Fine lines, chrome or hand-painted detail',
    minutes: 20,
    price: 20,
    from: true,
  },
  {
    id: 'massage',
    cat: 'spa',
    name: 'Slow massage',
    note: 'Full body, warm oils, pressure to your liking',
    minutes: 60,
    price: 130,
  },
  {
    id: 'stones',
    cat: 'spa',
    name: 'Hot stone ritual',
    note: 'Basalt stones, scalp massage and a foot soak',
    minutes: 90,
    price: 185,
    tag: 'Most booked',
  },
  {
    id: 'scrub',
    cat: 'spa',
    name: 'Body polish & wrap',
    note: 'Sugar scrub, warm wrap and rich body butter',
    minutes: 75,
    price: 150,
  },
  {
    id: 'couples',
    cat: 'spa',
    name: 'Side-by-side massage',
    note: 'Two guests, one room, sixty quiet minutes',
    minutes: 60,
    price: 250,
  },
];

const ARTISTS: {
  key: ArtistKey;
  name: string;
  role: string;
  years: number;
  cats: Cat[];
  skills: string[];
  quote: string;
  photo: string;
  alt: string;
}[] = [
  {
    key: 'mira',
    name: 'Mira Solano',
    role: 'Creative director, colour',
    years: 14,
    cats: ['hair'],
    skills: ['Balayage', 'Blonding', 'Gloss'],
    quote: 'Colour should look like you came back from a long holiday.',
    photo: PHOTO.mira,
    alt: 'Portrait of Mira, smiling, with her dark hair up in a bun',
  },
  {
    key: 'jonah',
    name: 'Jonah Reed',
    role: 'Senior stylist, cut',
    years: 9,
    cats: ['hair'],
    skills: ['Precision cuts', 'Curls', 'Blow-dry'],
    quote: 'A good cut grows out well. That is the whole test.',
    photo: PHOTO.jonah,
    alt: 'Portrait of Jonah in a light shirt',
  },
  {
    key: 'ines',
    name: 'Inès Okafor',
    role: 'Skin & spa therapist',
    years: 11,
    cats: ['skin', 'spa'],
    skills: ['Facials', 'Brows', 'Hot stones'],
    quote: 'Most skin just needs patience, water and a gentle hand.',
    photo: PHOTO.ines,
    alt: 'Portrait of Inès with short natural hair',
  },
  {
    key: 'lena',
    name: 'Lena Park',
    role: 'Nail artist & massage',
    years: 7,
    cats: ['nails', 'spa'],
    skills: ['Gel', 'Fine nail art', 'Pedicure'],
    quote: 'The best part of a manicure is the ten minutes of quiet.',
    photo: PHOTO.lena,
    alt: 'Portrait of Lena in soft blue light',
  },
];

const RESULTS = [
  {
    key: 'balayage',
    name: 'Balayage',
    note: 'Flat box dye to a soft, hand-painted honey blonde. Three hours with Mira.',
    photo: PHOTO.balayage,
    alt: 'A woman running her hands through long, honey-toned waves',
  },
  {
    key: 'glow',
    name: 'Skin glow',
    note: 'Dull, dry winter skin after one glow facial with Inès.',
    photo: PHOTO.glow,
    alt: 'A guest with calm, glowing skin during a facial',
  },
  {
    key: 'brows',
    name: 'Brows',
    note: 'Sparse brows laminated, shaped and tinted in forty-five minutes.',
    photo: PHOTO.brows,
    alt: 'Close portrait showing full, shaped brows',
  },
];

const RITUAL_LIST = [
  {
    name: 'The Sunday Reset',
    kind: 'Half-day ritual',
    price: 320,
    per: 'once',
    text: 'For when you need the whole afternoon. Lunch and tea in the garden room are on us.',
    items: ['Hot stone ritual (90 min)', 'Aurelle glow facial', 'Classic manicure', 'Garden room lunch'],
    save: 'Save $70',
  },
  {
    name: 'Aurelle Circle',
    kind: 'Monthly membership',
    price: 145,
    per: 'month',
    text: 'One treatment of your choice every month, a member price on everything else and first pick of new times.',
    items: [
      'Any one service up to $165',
      '15% off all other services',
      'Booking opens 7 days earlier',
      'Free gloss every season',
    ],
    save: 'Most loved',
    featured: true,
  },
  {
    name: 'Bridal Morning',
    kind: 'For you and three more',
    price: 780,
    per: 'party',
    text: 'A trial two weeks before, then hair, makeup and nails for the day. We can come to you.',
    items: [
      'Trial session for the bride',
      'Hair and makeup for four',
      'Gel nails for the bride',
      'Champagne and a quiet room',
    ],
    save: 'Book 3 months ahead',
  },
];

const LOOKBOOK = [
  {
    id: PHOTO.wash,
    title: 'Wash and scalp massage',
    by: 'Jonah',
    alt: 'A stylist washing a relaxed guest’s hair at the basin',
    tall: true,
  },
  {
    id: PHOTO.polish,
    title: 'Hand-lettered nail art',
    by: 'Lena',
    alt: 'Red nails with hand-painted lettering',
    tall: false,
  },
  {
    id: PHOTO.floor,
    title: 'The salon floor',
    by: 'Aurelle',
    alt: 'A bright salon with round mirrors and black chairs',
    tall: true,
  },
  {
    id: PHOTO.glam,
    title: 'Soft glam for evening',
    by: 'Inès',
    alt: 'Close view of lipstick being applied with a brush',
    tall: false,
  },
  {
    id: PHOTO.oils,
    title: 'Oils we blend in-house',
    by: 'Inès',
    alt: 'Small glass bottles of oil on a wooden table',
    tall: true,
  },
  {
    id: PHOTO.chair,
    title: 'Quiet chairs, no rush',
    by: 'Aurelle',
    alt: 'A rose-coloured salon chair in front of a long mirror',
    tall: false,
  },
];

const REVIEWS = [
  {
    text: 'I have been chasing this colour for years. Mira listened for twenty minutes before she touched a brush, and it is exactly what I pictured. Strangers keep asking.',
    name: 'Hannah W.',
    what: 'Balayage with Mira',
    stars: 5,
  },
  {
    text: 'The hot stone ritual is the calmest ninety minutes of my month. Nobody talks at you, the room is warm and the tea after is perfect.',
    name: 'Priya S.',
    what: 'Hot stone ritual with Inès',
    stars: 5,
  },
  {
    text: 'My gel nails lasted three full weeks without a chip, and Lena fixed a broken nail for free on the way out. Booked again before I left.',
    name: 'Camille D.',
    what: 'Gel manicure with Lena',
    stars: 5,
  },
  {
    text: 'Best cut I have had since moving here. It still sits right six weeks later, which never happens with my hair.',
    name: 'Marcus T.',
    what: 'Signature cut with Jonah',
    stars: 4,
  },
];

const RATING = { score: 4.9, count: 612, split: [94, 4, 1, 1, 0] };

const GIFT_AMOUNTS = [50, 100, 150, 250];

const FAQ = [
  {
    q: 'How early should I arrive?',
    a: 'Ten minutes is perfect. It gives you time for tea and a quick chat about what you want before we start.',
  },
  {
    q: 'Can I change or cancel my booking?',
    a: 'Yes, free of charge up to 24 hours before. Inside 24 hours we keep half the price, because the chair was held just for you.',
  },
  {
    q: 'Do I need a patch test for colour or lashes?',
    a: 'If you are new to us, yes. Pop in for a free five-minute patch test at least 48 hours before your colour or lash visit.',
  },
  {
    q: 'Which products do you use?',
    a: 'Vegan, cruelty-free colour and skin care from small makers, and refillable bottles wherever we can. Ask and we will show you the labels.',
  },
  {
    q: 'Is the salon step-free?',
    a: 'Yes. There is step-free entry from the street, a wide accessible washroom and a treatment room on the ground floor.',
  },
  {
    q: 'Do gift cards expire?',
    a: 'No. They never expire and work for any service, ritual or product in the salon.',
  },
];

/** Bookable start times, in minutes from midnight. */
const SLOTS = [600, 645, 690, 735, 780, 825, 870, 915, 960, 1005, 1050, 1095, 1140];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap';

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

/** Pick whichever of deep espresso and white reads better on the accent. */
function textOn(hex: string) {
  const l = luminance(hex);
  if (l === null) return '#2a1d18';
  const dark = 0.0137;
  return (l + 0.05) / (dark + 0.05) >= 1.05 / (l + 0.05) ? '#2a1d18' : '#ffffff';
}

function clock(m: number) {
  const h = Math.floor(m / 60) % 24;
  const min = m % 60;
  return \`\${h % 12 || 12}:\${String(min).padStart(2, '0')} \${h < 12 ? 'AM' : 'PM'}\`;
}
function shortClock(m: number) {
  const h = Math.floor(m / 60) % 24;
  const min = m % 60;
  return \`\${h % 12 || 12}\${min ? \`:\${String(min).padStart(2, '0')}\` : ''} \${h < 12 ? 'AM' : 'PM'}\`;
}
function length(m: number) {
  if (m < 60) return \`\${m} min\`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? \`\${h} h \${r} min\` : \`\${h} h\`;
}

/** The salon's own day and time, read in its time zone. Unknown until the page is running. */
function useSalonClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  if (!now) return { known: false, weekday: -1, minutes: 0, now: null };
  const parts = salonParts(now);
  return {
    known: true,
    weekday: DAY_SHORT.indexOf(parts.weekday),
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
    now,
  };
}

function salonParts(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hourCycle: 'h23',
    timeZone: ZONE,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return { weekday: get('weekday'), hour: get('hour'), minute: get('minute'), day: get('day'), month: get('month') };
}

/** The next seven days from the salon's today, with their weekday and date. */
function weekFrom(now: Date) {
  const days: { offset: number; weekday: number; label: string }[] = [];
  for (let i = 0; i < 7; i++) {
    const p = salonParts(new Date(now.getTime() + i * 86400000));
    days.push({ offset: i, weekday: DAY_SHORT.indexOf(p.weekday), label: \`\${p.day} \${p.month}\` });
  }
  return days;
}

/** A steady, made-up "already booked" pattern so the demo looks lived in. */
function isTaken(offset: number, artist: number, slot: number) {
  const n = Math.sin((offset + 1) * 12.9898 + (artist + 1) * 78.233 + (slot + 1) * 37.719) * 43758.5453;
  return n - Math.floor(n) < 0.42;
}

function useReveal(root: RefObject<HTMLElement | null>, scrollContainer?: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      items.forEach((i) => i.setAttribute('data-shown', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '');
            io.unobserve(e.target);
          }
        });
      },
      { root: scrollContainer?.current ?? null, threshold: 0.1 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/** Sets --au-p (0 to 1) on every [data-scroll] element as it passes through the view. */
function useScrollProgress(
  root: RefObject<HTMLElement | null>,
  scrollContainer: RefObject<HTMLElement | null> | undefined,
  onScrolled: (scrolled: boolean) => void,
) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target: HTMLElement | Window = scrollContainer?.current ?? window;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = !(target instanceof HTMLElement)
        ? { top: 0, height: window.innerHeight }
        : target.getBoundingClientRect();
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);
      items.forEach((item) => {
        if (still.matches) {
          item.style.setProperty('--au-p', '0.5');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--au-p', Math.min(1, Math.max(0, p)).toFixed(4));
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [root, scrollContainer, onScrolled]);
}

/** A small four-point sparkle, the salon's mark. */
function Spark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5Z" />
    </svg>
  );
}

function Stars({ value, label = true }: { value: number; label?: boolean }) {
  return (
    <span
      className="beauty-template__stars"
      role={label ? 'img' : undefined}
      aria-label={label ? \`\${value} out of 5 stars\` : undefined}
      aria-hidden={label ? undefined : true}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" data-on={i < Math.round(value) ? '' : undefined} aria-hidden="true">
          <path d="m10 1.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6Z" />
        </svg>
      ))}
    </span>
  );
}

const isEmail = (text: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(text.trim());

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** The before-and-after picture with its own drag handle and arrow-key control. */
function Compare({ result }: { result: (typeof RESULTS)[number] }) {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef(false);

  const move = (clientX: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r || !r.width) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={frame}
      className="beauty-template__compare"
      style={{ '--au-pos': \`\${pos}%\` } as CSSProperties}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).tagName === 'INPUT') return;
        drag.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => drag.current && move(e.clientX)}
      onPointerUp={() => {
        drag.current = false;
      }}
      onPointerCancel={() => {
        drag.current = false;
      }}
    >
      <img
        className="beauty-template__compare-after"
        src={photo(result.photo, 1200, 1400)}
        srcSet={\`\${photo(result.photo, 640, 747)} 640w, \${photo(result.photo, 1200, 1400)} 1200w\`}
        sizes="(max-width: 900px) 92vw, 46vw"
        alt={\`After: \${result.alt}\`}
        draggable={false}
      />
      <div className="beauty-template__compare-before" aria-hidden="true">
        <img
          src={photo(result.photo, 1200, 1400)}
          srcSet={\`\${photo(result.photo, 640, 747)} 640w, \${photo(result.photo, 1200, 1400)} 1200w\`}
          sizes="(max-width: 900px) 92vw, 46vw"
          alt=""
          draggable={false}
        />
      </div>
      <span className="beauty-template__compare-tag" data-side="before" aria-hidden="true">
        Before
      </span>
      <span className="beauty-template__compare-tag" data-side="after" aria-hidden="true">
        After
      </span>
      <span className="beauty-template__compare-line" aria-hidden="true">
        <i>
          <svg viewBox="0 0 24 24">
            <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
          </svg>
        </i>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        className="beauty-template__compare-range"
        aria-label={\`\${result.name}: show more of the before or the after photo\`}
        aria-valuetext={\`\${Math.round(pos)}% before\`}
      />
    </div>
  );
}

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

/**
 * While the phone menu is open Tab stays in it and on its button, Escape closes it and goes back to the button,
 * and the page behind it does not scroll.
 */
function useMenuTrap(root: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  const end = useRef(close);
  useEffect(() => {
    end.current = close;
  });
  useEffect(() => {
    if (!open) return;
    const button = root.current?.querySelector<HTMLElement>('[data-menu-button]');
    const panel = document.getElementById(button?.getAttribute('aria-controls') ?? '');
    if (!button || !panel || !button.getClientRects().length) return;
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = 'hidden';
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        end.current();
        button.focus();
      }
      if (e.key !== 'Tab') return;
      const stops = [button, ...panel.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input')].filter((el) => el.getClientRects().length);
      const at = stops.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
    };
    // A link closes the menu, so focus goes on to the section it leads to.
    const follow = (e: globalThis.MouseEvent) => {
      const link = (e.target as Element).closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href')!.slice(1));
      window.setTimeout(() => {
        const at = document.activeElement;
        if (at && at !== document.body && !panel.contains(at)) return;
        if (target && !target.matches('a, button, input, [tabindex]')) {
          target.tabIndex = -1;
          target.style.outline = 'none';
        }
        (target ?? button).focus({ preventScroll: true });
      }, 80);
    };
    const resize = () => !button.getClientRects().length && end.current();
    window.addEventListener('keydown', key);
    window.addEventListener('resize', resize);
    panel.addEventListener('click', follow);
    return () => {
      page.style.overflow = before;
      window.removeEventListener('keydown', key);
      window.removeEventListener('resize', resize);
      panel.removeEventListener('click', follow);
    };
  }, [open, root]);
}

export default function BeautySalonTemplate({
  brand = 'Aurelle',
  email = '',
  theme = 'light',
  accent = '#C98B7E',
  decoration = 'default',
  currency = '$',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}: BeautySalonTemplateProps) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  // The house treatment and the membership carry the salon's name.
  const named = (text: string) => text.replace('Aurelle', brand);
  const SERVICES = SERVICE_LIST.map((s) => ({ ...s, name: named(s.name) }));
  const RITUALS = RITUAL_LIST.map((r) => ({ ...r, name: named(r.name), items: r.items.map(named) }));
  const EMAIL = email || \`hello@\${handle}.example\`;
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

  const desk = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lookRef = useRef<HTMLUListElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [cat, setCat] = useState<Cat>('hair');
  const [result, setResult] = useState(0);
  const [serviceId, setServiceId] = useState('balayage');
  const [artist, setArtist] = useState<ArtistKey | 'any'>('any');
  const [dayPick, setDayPick] = useState<number | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [booked, setBooked] = useState('');
  const [review, setReview] = useState(0);
  const [gift, setGift] = useState(100);
  const [giftNote, setGiftNote] = useState('');
  const [joined, setJoined] = useState(false);
  const salon = useSalonClock();
  useFonts(fonts);
  useReveal(root, scrollContainer);
  useScrollProgress(root, scrollContainer, setScrolled);


  const hours = salon.known ? HOURS[salon.weekday] : undefined;
  const open = !!hours && salon.minutes >= hours[0] && salon.minutes < hours[1];
  const status = !salon.known
    ? 'Open Tuesday to Sunday'
    : open && hours
      ? \`Open now · until \${shortClock(hours[1])}\`
      : hours && salon.minutes < hours[0]
        ? \`Opens today at \${shortClock(hours[0])}\`
        : 'Closed now · see you tomorrow';

  // Booking: days come from the salon's own calendar once the page knows it.
  const week = salon.now ? weekFrom(salon.now) : null;
  const firstOpen =
    week?.find((d) => HOURS[d.weekday] && (d.offset > 0 || SLOTS.some((s) => s > salon.minutes + 30)))?.offset ?? 0;
  const dayOffset = dayPick ?? firstOpen;
  const day = week?.[dayOffset];
  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0]!;
  const artistsFor = ARTISTS.filter((a) => a.cats.includes(service.cat));
  const artistIndex = artist === 'any' ? -1 : ARTISTS.findIndex((a) => a.key === artist);

  const slotState = (offset: number, weekday: number, s: number, i: number) => {
    const h = HOURS[weekday];
    if (!h) return 'closed';
    if (s < h[0] || s + service.minutes > h[1]) return 'closed';
    if (salon.known && offset === 0 && s <= salon.minutes + 30) return 'past';
    const who = artistIndex >= 0 ? [artistIndex] : artistsFor.map((a) => ARTISTS.indexOf(a));
    return who.every((a) => isTaken(offset, a, i)) ? 'taken' : 'free';
  };

  // The next free chair, shown in the hero.
  let nextFree: string | null = null;
  let nextChair: { day: number; slot: number } | null = null;
  if (week) {
    for (const d of week) {
      const i = SLOTS.findIndex((s, n) => slotState(d.offset, d.weekday, s, n) === 'free');
      if (i >= 0) {
        nextFree = \`\${d.offset === 0 ? 'Today' : d.offset === 1 ? 'Tomorrow' : DAY_NAMES[d.weekday]} at \${clock(SLOTS[i]!)}\`;
        nextChair = { day: d.offset, slot: i };
        break;
      }
    }
  }

  const pickService = (id: string) => {
    setServiceId(id);
    const s = SERVICES.find((x) => x.id === id);
    if (s && artist !== 'any' && !ARTISTS.find((a) => a.key === artist)?.cats.includes(s.cat)) setArtist('any');
    setSlot(null);
    setBooked('');
  };

  const goBook = (opts?: { service?: string; artist?: ArtistKey }) => {
    if (opts?.service) pickService(opts.service);
    if (opts?.artist) {
      const a = ARTISTS.find((x) => x.key === opts.artist)!;
      setArtist(opts.artist);
      if (!a.cats.includes(service.cat) && !opts.service) {
        const first = SERVICES.find((s) => s.cat === a.cats[0]);
        if (first) setServiceId(first.id);
      }
      setSlot(null);
      setBooked('');
    }
    setMenu(false);
    desk.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const confirm = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (slot === null || !day) {
      setBooked('Pick a day and a time first, then confirm.');
      return;
    }
    const data = new FormData(e.currentTarget);
    const field = (key: string) => e.currentTarget.elements.namedItem(key) as HTMLInputElement | null;
    const name = String(data.get('name') ?? '')
      .trim()
      .split(' ')[0];
    const contact = String(data.get('contact') ?? '');
    if (!name) {
      setBooked('Tell us your name, so we know who is coming.');
      field('name')?.focus();
      return;
    }
    if (!isEmail(contact) && contact.replace(/\\D/g, '').length < 7) {
      setBooked('Add a phone number or an email address, so we can confirm.');
      field('contact')?.focus();
      return;
    }
    const who = artist === 'any' ? 'the first free artist' : ARTISTS.find((a) => a.key === artist)!.name.split(' ')[0];
    const text =
      \`Thank you\${name ? \`, \${name}\` : ''}. \${service.name} with \${who} is held for \${DAY_NAMES[day.weekday]} \${day.label} at \${clock(SLOTS[slot]!)}. We will send a confirmation shortly.\`;
    const chosen = { service: service.name, artist: who ?? '', day: day.label, time: clock(SLOTS[slot]!) };
    void deliver('booking', e.currentTarget, chosen, () => setBooked(text));
  };

  const onTabKey = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = CATS.length;
    let to = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (i + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (i - 1 + n) % n;
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = n - 1;
    if (to < 0) return;
    e.preventDefault();
    setCat(CATS[to]!.key);
    tabRefs.current[to]?.focus();
  };

  const scrollLook = (dir: 1 | -1) => {
    const el = lookRef.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: still ? 'auto' : 'smooth' });
  };

  const sendGift = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const to = String(data.get('to') ?? '').trim();
    const missing = !to ? 'to' : !isEmail(String(data.get('email') ?? '')) ? 'email' : '';
    if (missing) {
      setGiftNote(missing === 'to' ? 'Tell us who the card is for.' : 'Add the email address we should send it to.');
      (e.currentTarget.elements.namedItem(missing) as HTMLInputElement | null)?.focus();
      return;
    }
    void deliver('gift-card', e.currentTarget, { amount: \`\${currency}\${gift}\` }, () =>
      setGiftNote(\`A \${currency}\${gift} \${brand} gift card for \${to} is ready to send. It never expires.\`),
    );
  };

  const style = {
    '--au-accent': \`var(--cg-accent, \${accent})\`,
    '--au-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,
  } as CSSProperties;

  const activeCat = CATS.find((c) => c.key === cat)!;
  const r = REVIEWS[review]!;
  const res = RESULTS[result]!;
  const money = (n: number) => \`\${currency}\${n}\`;

  return (
    <div ref={root} className={\`beauty-template \${className}\`} data-theme={theme} style={style}>
      <style>{STYLES}</style>
      {/* ── Navbar ─────────────────────────────────────────── */}
      <div className="beauty-template__notice">
        <Spark />
        <p>
          New this season: the Gloss &amp; tone ritual, {money(120)} for 75 calm minutes.{' '}
          <button type="button" onClick={() => goBook({ service: 'gloss' })}>
            Book it
          </button>
        </p>
      </div>
      <nav
        className="beauty-template__nav"
        data-scrolled={scrolled ? '' : undefined}
        data-open={menu ? '' : undefined}
        aria-label="Main"
      >
        <ul className="beauty-template__nav-links">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href}>{n.label}</a>
            </li>
          ))}
        </ul>
        <a href="#au-top" className="beauty-template__brand" onClick={() => setMenu(false)}>
          <Spark />
          <span>{brand}</span>
        </a>
        <div className="beauty-template__nav-end">
          <a href="#au-visit" className="beauty-template__status" data-open={open ? '' : undefined}>
            <i aria-hidden="true" />
            {status}
          </a>
          <button type="button" className="beauty-template__nav-cta" onClick={() => goBook()}>
            Book a visit
          </button>
        </div>
        <button
          type="button"
          className="beauty-template__burger"
          data-menu-button="" aria-expanded={menu}
          aria-controls="au-sheet"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          onClick={() => setMenu((m) => !m)}
        >
          <i />
          <i />
        </button>
        <div id="au-sheet" className="beauty-template__sheet" hidden={!menu}>
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} style={{ '--au-i': i } as CSSProperties}>
                <a href={n.href} onClick={() => setMenu(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="beauty-template__sheet-note">{status}</p>
          <button type="button" className="beauty-template__button" onClick={() => goBook()}>
            Book a visit
          </button>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────── */}
      <header id="au-top" className="beauty-template__hero" data-scroll>
        <div className="beauty-template__glow" aria-hidden="true" />
        <div className="beauty-template__hero-copy">
          <p className="beauty-template__eyebrow">
            <Spark /> Hair · Skin · Nails · Spa
          </p>
          <h1 className="beauty-template__hero-title">
            The art of <em>unhurried</em> beauty.
          </h1>
          <p className="beauty-template__hero-lead">
            A calm salon and spa on {STREET.replace(/^\\d+\\s/, '')}, where every visit starts with tea and a proper
            conversation, and nobody watches the clock but us.
          </p>
          <div className="beauty-template__hero-actions">
            <button type="button" className="beauty-template__button" onClick={() => goBook()}>
              Book a visit <Arrow />
            </button>
            <a href="#au-menu" className="beauty-template__link">
              See the menu
            </a>
          </div>
          <dl className="beauty-template__hero-facts">
            <div>
              <dt>Guest rating</dt>
              <dd>
                {RATING.score} <Stars value={RATING.score} label={false} />
              </dd>
            </div>
            <div>
              <dt>Artists</dt>
              <dd>12</dd>
            </div>
            <div>
              <dt>Since</dt>
              <dd>2014</dd>
            </div>
          </dl>
        </div>
        <div className="beauty-template__hero-art">
          <figure className="beauty-template__arch beauty-template__hero-main">
            <img
              src={photo(PHOTO.hero, 1400, 1800)}
              srcSet={\`\${photo(PHOTO.hero, 640, 823)} 640w, \${photo(PHOTO.hero, 1000, 1286)} 1000w, \${photo(PHOTO.hero, 1400, 1800)} 1400w\`}
              sizes="(max-width: 900px) 80vw, 38vw"
              alt="A woman with soft natural curls against a blush pink wall"
              fetchPriority="high"
            />
          </figure>
          <figure className="beauty-template__hero-round">
            <img src={photo(PHOTO.heroSmall, 520, 520)} alt="Soft nude nails resting on a white throw" loading="lazy" />
          </figure>
          <div className="beauty-template__hero-chair" aria-live="polite">
            <span>Next free chair</span>
            <strong>{nextFree ?? 'Checking the book…'}</strong>
            <button type="button" 
              onClick={() => {
                if (nextChair) {
                  setDayPick(nextChair.day);
                  setSlot(nextChair.slot);
                  setBooked('');
                }
                goBook();
              }}
            >
              Take it <Arrow />
            </button>
          </div>
          <svg className="beauty-template__hero-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="au-ring" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
            </defs>
            <text>
              <textPath href="#au-ring" textLength="486" lengthAdjust="spacing">
                {\`\${brand} · salon & spa · since 2014 · \`}
              </textPath>
            </text>
          </svg>
        </div>
      </header>

      {/* ── Promise strip ──────────────────────────────────── */}
      <section className="beauty-template__promise" aria-label="What every visit includes">
        <ul>
          {[
            ['Tea and a real consult', 'Every visit starts with ten unhurried minutes.'],
            ['Clean, kind products', 'Vegan, cruelty-free and refillable where we can.'],
            ['Fix it free for 7 days', 'Not quite right? Come back and we will fix it.'],
            ['Step-free salon', 'Wide doors, an accessible washroom, ground-floor rooms.'],
          ].map(([t, d], i) => (
            <li key={t} data-reveal style={{ '--au-i': i } as CSSProperties}>
              <Spark />
              <div>
                <strong>{t}</strong>
                <span>{d}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Service menu ───────────────────────────────────── */}
      <section id="au-menu" className="beauty-template__menu" aria-labelledby="au-menu-title">
        <div className="beauty-template__head" data-reveal>
          <p className="beauty-template__eyebrow">
            <Spark /> The menu
          </p>
          <h2 id="au-menu-title">
            Treatments, <em>priced plainly.</em>
          </h2>
          <p>Every price includes the consult, the tea and the time it really takes. No surprise extras at the desk.</p>
        </div>
        <div className="beauty-template__tabs" role="tablist" aria-label="Treatment types">
          {CATS.map((c, i) => (
            <button
              key={c.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={\`au-tab-\${c.key}\`}
              aria-selected={cat === c.key}
              aria-controls="au-menu-panel"
              tabIndex={cat === c.key ? 0 : -1}
              onClick={() => setCat(c.key)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              <span>{c.name}</span>
              <small>{SERVICES.filter((s) => s.cat === c.key).length}</small>
            </button>
          ))}
        </div>
        <div
          id="au-menu-panel"
          className="beauty-template__menu-panel"
          role="tabpanel"
          aria-labelledby={\`au-tab-\${cat}\`}
          tabIndex={0}
        >
          <figure className="beauty-template__menu-art" key={activeCat.key}>
            <div className="beauty-template__arch">
              <img
                src={photo(activeCat.photo, 900, 1100)}
                srcSet={\`\${photo(activeCat.photo, 600, 733)} 600w, \${photo(activeCat.photo, 900, 1100)} 900w\`}
                sizes="(max-width: 900px) 90vw, 34vw"
                alt={activeCat.alt}
                loading="lazy"
              />
            </div>
            <figcaption>
              <strong>{activeCat.line}</strong>
              <span>{activeCat.text}</span>
            </figcaption>
          </figure>
          <ul className="beauty-template__services">
            {SERVICES.filter((s) => s.cat === cat).map((s, i) => (
              <li key={s.id} className="beauty-template__service" style={{ '--au-i': i } as CSSProperties}>
                <div className="beauty-template__service-top">
                  <h3>
                    {s.name}
                    {s.tag && <span className="beauty-template__badge">{s.tag}</span>}
                  </h3>
                  <i aria-hidden="true" />
                  <p className="beauty-template__price">
                    {s.from && <small>from </small>}
                    {money(s.price)}
                  </p>
                </div>
                <div className="beauty-template__service-bottom">
                  <p>{s.note}</p>
                  <span className="beauty-template__time">{length(s.minutes)}</span>
                  <button type="button" onClick={() => goBook({ service: s.id })} aria-label={\`Book \${s.name}\`}>
                    Book
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Before & after ─────────────────────────────────── */}
      <section id="au-results" className="beauty-template__results" aria-labelledby="au-results-title">
        <div className="beauty-template__glow" data-side="left" aria-hidden="true" />
        <div className="beauty-template__results-copy" data-reveal>
          <p className="beauty-template__eyebrow">
            <Spark /> Real results
          </p>
          <h2 id="au-results-title">
            Drag to see the <em>difference.</em>
          </h2>
          <p>
            Shared with our guests’ permission. Every after photo is taken in the salon, in daylight, before they leave.
          </p>
          <div className="beauty-template__chips" role="group" aria-label="Choose a result">
            {RESULTS.map((x, i) => (
              <button key={x.key} type="button" aria-pressed={result === i} onClick={() => setResult(i)}>
                {x.name}
              </button>
            ))}
          </div>
          <p className="beauty-template__results-note" aria-live="polite">
            {res.note}
          </p>
          <button
            type="button"
            className="beauty-template__link"
            onClick={() => goBook({ service: RESULTS[result]!.key === 'glow' ? 'facial' : res.key })}
          >
            Book this look <Arrow />
          </button>
        </div>
        <div className="beauty-template__results-art" data-reveal>
          <Compare key={res.key} result={res} />
        </div>
      </section>

      {/* ── Booking desk ───────────────────────────────────── */}
      <section id="au-book" ref={desk} className="beauty-template__desk" aria-labelledby="au-book-title">
        <div className="beauty-template__head" data-reveal>
          <p className="beauty-template__eyebrow">
            <Spark /> Book online
          </p>
          <h2 id="au-book-title">
            Choose your <em>moment.</em>
          </h2>
          <p>Four quick choices. We hold the chair for ten minutes while you confirm.</p>
        </div>
        <form className="beauty-template__desk-grid" onSubmit={confirm} noValidate>
          <div className="beauty-template__steps">
            <fieldset className="beauty-template__step">
              <legend>
                <span>01</span> Treatment
              </legend>
              <label className="beauty-template__select">
                <span className="beauty-template__sr">Treatment</span>
                <select value={serviceId} onChange={(e: ChangeEvent<HTMLSelectElement>) => pickService(e.target.value)}>
                  {CATS.map((c) => (
                    <optgroup key={c.key} label={c.name}>
                      {SERVICES.filter((s) => s.cat === c.key).map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} · {length(s.minutes)} · {s.from ? 'from ' : ''}
                          {money(s.price)}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </label>
            </fieldset>

            <fieldset className="beauty-template__step">
              <legend>
                <span>02</span> Artist
              </legend>
              <div className="beauty-template__artist-pick">
                <label>
                  <input
                    type="radio"
                    name="au-artist"
                    value="any"
                    checked={artist === 'any'}
                    onChange={() => {
                      setArtist('any');
                      setSlot(null);
                    }}
                  />
                  <span className="beauty-template__pick">
                    <i className="beauty-template__any" aria-hidden="true">
                      <Spark />
                    </i>
                    <b>Any artist</b>
                    <small>Soonest time</small>
                  </span>
                </label>
                {artistsFor.map((a) => (
                  <label key={a.key}>
                    <input
                      type="radio"
                      name="au-artist"
                      value={a.key}
                      checked={artist === a.key}
                      onChange={() => {
                        setArtist(a.key);
                        setSlot(null);
                      }}
                    />
                    <span className="beauty-template__pick">
                      <img src={photo(a.photo, 120, 120, true)} alt="" loading="lazy" />
                      <b>{a.name.split(' ')[0]}</b>
                      <small>{a.role.split(',')[0]}</small>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="beauty-template__step">
              <legend>
                <span>03</span> Day
              </legend>
              <div className="beauty-template__days">
                {(week ?? [0, 1, 2, 3, 4, 5, 6].map((i) => ({ offset: i, weekday: (2 + i) % 7, label: '' }))).map(
                  (d) => {
                    const closed = !HOURS[d.weekday];
                    return (
                      <label key={d.offset} data-closed={closed ? '' : undefined}>
                        <input
                          type="radio"
                          name="au-day"
                          value={d.offset}
                          disabled={closed || !week}
                          checked={!!week && dayOffset === d.offset}
                          onChange={() => {
                            setDayPick(d.offset);
                            setSlot(null);
                            setBooked('');
                          }}
                        />
                        <span className="beauty-template__pick">
                          <small>
                            {week ? (d.offset === 0 ? 'Today' : DAY_SHORT[d.weekday]) : DAY_SHORT[d.weekday]}
                          </small>
                          <b>{d.label ? d.label.split(' ')[0] : '·'}</b>
                          <small>{closed ? 'Closed' : d.label ? d.label.split(' ')[1] : ''}</small>
                        </span>
                      </label>
                    );
                  },
                )}
              </div>
            </fieldset>

            <fieldset className="beauty-template__step">
              <legend>
                <span>04</span> Time
              </legend>
              {day ? (
                <div className="beauty-template__slots">
                  {SLOTS.map((s, i) => {
                    const state = slotState(day.offset, day.weekday, s, i);
                    if (state === 'closed') return null;
                    return (
                      <label key={s} data-state={state}>
                        <input
                          type="radio"
                          name="au-slot"
                          value={s}
                          disabled={state !== 'free'}
                          checked={slot === i}
                          onChange={() => {
                            setSlot(i);
                            setBooked('');
                          }}
                        />
                        <span>
                          {shortClock(s)}
                          {state !== 'free' && (
                            <small className="beauty-template__sr"> ({state === 'past' ? 'passed' : 'booked'})</small>
                          )}
                        </span>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <p className="beauty-template__muted">Loading the salon’s calendar…</p>
              )}
              <p className="beauty-template__legend" aria-hidden="true">
                <span>
                  <i data-state="free" /> Free
                </span>
                <span>
                  <i data-state="taken" /> Booked
                </span>
              </p>
            </fieldset>
          </div>

          <aside className="beauty-template__summary" aria-label="Your booking">
            <p className="beauty-template__summary-kicker">Your visit</p>
            <h3>{service.name}</h3>
            <dl>
              <div>
                <dt>With</dt>
                <dd>{artist === 'any' ? 'First free artist' : ARTISTS.find((a) => a.key === artist)!.name}</dd>
              </div>
              <div>
                <dt>When</dt>
                <dd>
                  {day && slot !== null
                    ? \`\${DAY_SHORT[day.weekday]} \${day.label}, \${clock(SLOTS[slot]!)}\`
                    : 'Pick a day and time'}
                </dd>
              </div>
              <div>
                <dt>Takes</dt>
                <dd>{length(service.minutes)}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>
                  {service.from ? 'from ' : ''}
                  {money(service.price)}
                </dd>
              </div>
            </dl>
            <div className="beauty-template__fields">
              <label>
                <span>Your name</span>
                <input name="name" autoComplete="name" placeholder="Jordan Lee" />
              </label>
              <label>
                <span>Phone or email</span>
                <input name="contact" autoComplete="email" placeholder="jordan@example.com" />
              </label>
            </div>
            <button type="submit" className="beauty-template__button" data-wide>
              Confirm booking
            </button>
            <p className="beauty-template__fine">Free changes up to 24 hours before. Nothing to pay now.</p>
            <p className="beauty-template__booked" role="status">
              {booked}
            </p>
          </aside>
        </form>
      </section>

      {/* ── Artists ────────────────────────────────────────── */}
      <section id="au-artists" className="beauty-template__artists" aria-labelledby="au-artists-title">
        <div className="beauty-template__head" data-reveal>
          <p className="beauty-template__eyebrow">
            <Spark /> The artists
          </p>
          <h2 id="au-artists-title">
            Gentle hands, <em>sharp eyes.</em>
          </h2>
          <p>Everyone here trained for years before their first guest. Pick a favourite, or let us match you.</p>
        </div>
        <ul className="beauty-template__team">
          {ARTISTS.map((a, i) => (
            <li key={a.key} className="beauty-template__artist" data-reveal style={{ '--au-i': i } as CSSProperties}>
              <figure>
                <div className="beauty-template__arch">
                  <img
                    src={photo(a.photo, 700, 900, true)}
                    srcSet={\`\${photo(a.photo, 420, 540, true)} 420w, \${photo(a.photo, 700, 900, true)} 700w\`}
                    sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 22vw"
                    alt={a.alt}
                    loading="lazy"
                  />
                </div>
                <blockquote>“{a.quote}”</blockquote>
              </figure>
              <h3>{a.name}</h3>
              <p className="beauty-template__role">
                {a.role} · {a.years} years
              </p>
              <ul className="beauty-template__skills" aria-label={\`\${a.name.split(' ')[0]} is known for\`}>
                {a.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <button type="button" className="beauty-template__link" onClick={() => goBook({ artist: a.key })}>
                Book with {a.name.split(' ')[0]} <Arrow />
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Rituals & membership ───────────────────────────── */}
      <section id="au-rituals" className="beauty-template__rituals" aria-labelledby="au-rituals-title">
        <div className="beauty-template__head" data-reveal>
          <p className="beauty-template__eyebrow">
            <Spark /> Rituals &amp; membership
          </p>
          <h2 id="au-rituals-title">
            Make it a <em>habit.</em>
          </h2>
          <p>Longer visits put together for you, and a membership for the guests who come back every month.</p>
        </div>
        <ul className="beauty-template__plans">
          {RITUALS.map((p, i) => (
            <li
              key={p.name}
              className="beauty-template__plan"
              data-featured={p.featured ? '' : undefined}
              data-reveal
              style={{ '--au-i': i } as CSSProperties}
            >
              <p className="beauty-template__plan-kind">
                {p.kind}
                <span>{p.save}</span>
              </p>
              <h3>{p.name}</h3>
              <p className="beauty-template__plan-price">
                <b>{money(p.price)}</b>
                <small>{p.per === 'once' ? 'one visit' : \`per \${p.per}\`}</small>
              </p>
              <p className="beauty-template__plan-text">{p.text}</p>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>
                    <Spark />
                    {it}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={p.featured ? 'beauty-template__button' : 'beauty-template__ghost'}
                data-wide
                onClick={() => goBook()}
              >
                {p.per === 'month' ? 'Join the Circle' : \`Book \${p.name.replace(/^The /, '')}\`}
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Lookbook ───────────────────────────────────────── */}
      <section className="beauty-template__look" aria-labelledby="au-look-title">
        <div className="beauty-template__look-head" data-reveal>
          <div>
            <p className="beauty-template__eyebrow">
              <Spark /> Lookbook
            </p>
            <h2 id="au-look-title">
              From the <em>chair.</em>
            </h2>
          </div>
          <div className="beauty-template__look-nav">
            <button type="button" aria-label="Previous photos" onClick={() => scrollLook(-1)}>
              <Arrow />
            </button>
            <button type="button" aria-label="Next photos" onClick={() => scrollLook(1)}>
              <Arrow />
            </button>
          </div>
        </div>
        <ul
          ref={lookRef}
          className="beauty-template__look-row"
          tabIndex={0}
          aria-label="Lookbook photos, scroll sideways"
        >
          {LOOKBOOK.map((l, i) => (
            <li key={l.title} data-tall={l.tall ? '' : undefined} style={{ '--au-i': i } as CSSProperties}>
              <figure>
                <img
                  src={photo(l.id, 800, l.tall ? 1100 : 820)}
                  srcSet={\`\${photo(l.id, 500, l.tall ? 688 : 512)} 500w, \${photo(l.id, 800, l.tall ? 1100 : 820)} 800w\`}
                  sizes="(max-width: 700px) 72vw, 28vw"
                  alt={l.alt}
                  loading="lazy"
                />
                <figcaption>
                  <strong>{l.title}</strong>
                  <span>by {l.by === 'Aurelle' ? brand : l.by}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Reviews ────────────────────────────────────────── */}
      <section className="beauty-template__reviews" aria-labelledby="au-reviews-title">
        <div className="beauty-template__score" data-reveal>
          <h2 id="au-reviews-title" className="beauty-template__eyebrow">
            <Spark /> Guest words
          </h2>
          <p className="beauty-template__score-big">
            {RATING.score}
            <small>/5</small>
          </p>
          <Stars value={RATING.score} />
          <p className="beauty-template__muted">From {RATING.count} verified visits</p>
          <ul className="beauty-template__bars" aria-label="Rating breakdown">
            {RATING.split.map((p, i) => (
              <li key={i}>
                <span>
                  {5 - i} star{i < 4 ? 's' : ''}
                </span>
                <i aria-hidden="true">
                  <b style={{ width: \`\${p}%\` }} />
                </i>
                <span>{p}%</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="beauty-template__quote" data-reveal>
          <figure key={review} aria-live="polite">
            <Stars value={r.stars} />
            <blockquote>“{r.text}”</blockquote>
            <figcaption>
              <span aria-hidden="true">{r.name.slice(0, 1)}</span>
              <div>
                <strong>{r.name}</strong>
                <small>{r.what}</small>
              </div>
            </figcaption>
          </figure>
          <div className="beauty-template__quote-nav">
            <button
              type="button"
              aria-label="Previous review"
              onClick={() => setReview((v) => (v - 1 + REVIEWS.length) % REVIEWS.length)}
            >
              <Arrow />
            </button>
            <p>
              {review + 1} <span>/ {REVIEWS.length}</span>
            </p>
            <button type="button" aria-label="Next review" onClick={() => setReview((v) => (v + 1) % REVIEWS.length)}>
              <Arrow />
            </button>
          </div>
        </div>
      </section>

      {/* ── Gift card ──────────────────────────────────────── */}
      <section id="au-gift" className="beauty-template__gift" aria-labelledby="au-gift-title">
        <div className="beauty-template__glow" data-side="right" aria-hidden="true" />
        <div className="beauty-template__card-wrap" data-scroll aria-hidden="true">
          <div className="beauty-template__card">
            <span className="beauty-template__card-brand">
              <Spark /> {brand}
            </span>
            <span className="beauty-template__card-kind">Gift card</span>
            <b>{money(gift)}</b>
            <span className="beauty-template__card-line">For any treatment · never expires</span>
          </div>
        </div>
        <div className="beauty-template__gift-copy" data-reveal>
          <p className="beauty-template__eyebrow">
            <Spark /> Gift cards
          </p>
          <h2 id="au-gift-title">
            Give someone an <em>hour off.</em>
          </h2>
          <p>Sent by email in a minute, or wrapped at the desk. Good for any treatment, ritual or product.</p>
          <form onSubmit={sendGift} className="beauty-template__gift-form">
            <fieldset>
              <legend>Amount</legend>
              <div className="beauty-template__amounts">
                {GIFT_AMOUNTS.map((a) => (
                  <label key={a}>
                    <input
                      type="radio"
                      name="au-gift"
                      value={a}
                      checked={gift === a}
                      onChange={() => {
                        setGift(a);
                        setGiftNote('');
                      }}
                    />
                    <span>{money(a)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="beauty-template__inline">
              <span>Who is it for?</span>
              <input name="to" placeholder="Their name" autoComplete="off" />
            </label>
            <label className="beauty-template__inline">
              <span>Where should it go?</span>
              <input name="email" type="email" placeholder="Their email" autoComplete="off" />
              <button type="submit" className="beauty-template__button">
                Send gift card
              </button>
            </label>
            <p className="beauty-template__booked" role="status">
              {giftNote}
            </p>
          </form>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <section className="beauty-template__faq" aria-labelledby="au-faq-title">
        <div className="beauty-template__head" data-reveal>
          <p className="beauty-template__eyebrow">
            <Spark /> Good to know
          </p>
          <h2 id="au-faq-title">
            Before you <em>visit.</em>
          </h2>
        </div>
        <div className="beauty-template__faq-list">
          {FAQ.map((f, i) => (
            <details key={f.q} data-reveal style={{ '--au-i': i % 2 } as CSSProperties}>
              <summary>
                {f.q}
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Visit ──────────────────────────────────────────── */}
      <section id="au-visit" className="beauty-template__visit" aria-labelledby="au-visit-title">
        <div className="beauty-template__visit-copy" data-reveal>
          <p className="beauty-template__eyebrow">
            <Spark /> Visit us
          </p>
          <h2 id="au-visit-title">
            A quiet door on <em>{STREET.replace(/^\\d+\\s/, '')}.</em>
          </h2>
          <address>
            {STREET}
            <br />
            {CITY}
          </address>
          <p className="beauty-template__contact">
            <a href={TEL}>{PHONE}</a>
            <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>
          </p>
          <p className="beauty-template__status" data-open={open ? '' : undefined}>
            <i aria-hidden="true" />
            {status}
          </p>
          <table className="beauty-template__hours">
            <caption className="beauty-template__sr">Opening hours</caption>
            <tbody>
              {[2, 3, 4, 5, 6, 0, 1].map((d) => {
                const h = HOURS[d];
                const today = salon.known && salon.weekday === d;
                return (
                  <tr key={d} data-today={today ? '' : undefined}>
                    <th scope="row">
                      {DAY_NAMES[d]}
                      {today && <small> · today</small>}
                    </th>
                    <td>{h ? \`\${shortClock(h[0])} – \${shortClock(h[1])}\` : 'Closed'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="beauty-template__map" data-reveal>
          <svg
            viewBox="0 0 600 520"
            role="img"
            aria-label={\`Map: \${brand} at \${STREET}, two minutes from the Harbour station\`}
          >
            <rect width="600" height="520" className="beauty-template__map-bg" />
            <path
              className="beauty-template__map-park"
              d="M30 330c40-30 120-40 170-10s60 120 10 160-150 30-190-10-30-110 10-140Z"
            />
            <path
              className="beauty-template__map-water"
              d="M0 0h600v70c-60 25-140 30-210 10S230 60 150 85 40 110 0 95Z"
            />
            <g className="beauty-template__map-roads">
              <path d="M0 190h600M0 300h600M0 430h600M120 70v450M290 70v450M470 70v450" />
              <path d="M0 470 600 150" data-main />
            </g>
            <g className="beauty-template__map-labels">
              <text x="140" y="178">
                Marlowe St
              </text>
              <text x="478" y="268" transform="rotate(90 478 268)">
                Cordova Ave
              </text>
              <text x="70" y="410">
                Linden Park
              </text>
              <text x="312" y="336">
                Harbour Stn
              </text>
              <text x="230" y="54">
                The Inlet
              </text>
            </g>
            <g className="beauty-template__map-pin" transform="translate(380 190)">
              <circle r="34" />
              <circle r="14" />
            </g>
            <g className="beauty-template__map-station" transform="translate(290 300)">
              <rect x="-11" y="-11" width="22" height="22" rx="6" />
            </g>
          </svg>
          <div className="beauty-template__map-card">
            <strong>{brand}</strong>
            <span>2 min from Harbour station · street parking on Cordova</span>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="beauty-template__footer">
        <div className="beauty-template__footer-top">
          <div className="beauty-template__footer-join">
            <h2>Letters from the salon</h2>
            <p>New treatments, open times and one good hair tip a month. No spam, ever.</p>
            {joined ? (
              <p className="beauty-template__booked" role="status">
                Thank you. The next letter arrives at the start of the month.
              </p>
            ) : (
              <form
                className="beauty-template__inline"
                onSubmit={(e) => {
                  e.preventDefault();
                  void deliver('newsletter', e.currentTarget, {}, () => setJoined(true));
                }}
              >
                <label>
                  <span className="beauty-template__sr">Email address</span>
                  <input type="email" name="email" placeholder="Your email" autoComplete="email" required />
                </label>
                <button type="submit" className="beauty-template__button">
                  Sign up
                </button>
              </form>
            )}
          </div>
          <nav className="beauty-template__footer-cols" aria-label="Footer">
            <div>
              <h3>Visit</h3>
              <ul>
                <li>
                  <a href="#au-menu">Treatment menu</a>
                </li>
                <li>
                  <a href="#au-book">Book online</a>
                </li>
                <li>
                  <a href="#au-rituals">Membership</a>
                </li>
                <li>
                  <a href="#au-visit">Hours &amp; map</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Salon</h3>
              <ul>
                <li>
                  <a href="#au-artists">Our artists</a>
                </li>
                <li>
                  <a href="#au-results">Results</a>
                </li>
                <li>
                  <a href="#au-gift">Gift cards</a>
                </li>
                <li>
                  <a href={\`mailto:\${EMAIL}\`}>Careers</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Follow</h3>
              <ul>
                <li>
                  <a href="#au-top">Instagram</a>
                </li>
                <li>
                  <a href="#au-top">Pinterest</a>
                </li>
                <li>
                  <a href="#au-top">TikTok</a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <p className="beauty-template__wordmark" aria-hidden="true">
          {brand}
        </p>
        <div className="beauty-template__footer-base">
          <p>© {brand} Salon &amp; Spa</p>
          <p>
            {STREET}, {CITY}
          </p>
          <a href="#au-top">Back to top ↑</a>
        </div>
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