var e=`import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from 'react';

// Styles ship inside the component so this file works on its own.
const STYLES = \`.fitness-template{--kn-bg: var(--cg-bg, #0b0b0c);--kn-panel: var(--cg-card, #141416);--kn-card: var(--cg-card, #1a1a1d);--kn-fg: var(--cg-fg, #f3f2ec);--kn-stage: #08080a;--kn-stage-fg: #f3f2ec;--kn-warn: #ff7a45;--kn-signal: var(--kn-accent);--kn-display: var(--cg-font-display, "Big Shoulders Display", "Arial Narrow", Impact, ui-sans-serif, sans-serif);--kn-sans: var(--cg-font-body, Manrope, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif);--kn-gutter: clamp(18px, 3.2cqi, 56px);--kn-pad: max(var(--kn-gutter), calc((100cqi - 1760px)/2) );--kn-space: clamp(96px, 10cqi, 176px);--kn-nav: 76px;--kn-ease: cubic-bezier(.2, .7, .1, 1);--kn-snap: cubic-bezier(.7, 0, .2, 1);container-type:inline-size;position:relative;overflow-x:clip;background:var(--kn-bg);color:var(--kn-fg);font-family:var(--kn-sans);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.fitness-template[data-theme=light]{--kn-bg: var(--cg-bg, #f1f0ea);--kn-panel: var(--cg-card, #e6e4dc);--kn-card: var(--cg-card, #fbfaf5);--kn-fg: var(--cg-fg, #0e0e10);--kn-warn: #a3360b;--kn-signal: color-mix(in srgb, var(--kn-accent) 28%, #0e0e10)}.fitness-template{--kn-muted: var(--cg-muted, color-mix(in srgb, var(--kn-fg) 66%, transparent));--kn-faint: color-mix(in srgb, var(--kn-fg) 66%, transparent);--kn-line: var(--cg-border, color-mix(in srgb, var(--kn-fg) 13%, transparent));--kn-line-strong: color-mix(in srgb, var(--kn-fg) 28%, transparent)}.fitness-template *,.fitness-template *:before,.fitness-template *:after{box-sizing:border-box}:where(.fitness-template) :where(h1,h2,h3,p,figure,dl,dd,ul,ol,blockquote,fieldset,legend,address){margin:0;padding:0}:where(.fitness-template) :where(ul,ol){list-style:none}:where(.fitness-template) :where(img,svg,video){display:block;max-width:100%}:where(.fitness-template) :where(a){color:inherit;text-decoration:none}:where(.fitness-template) :where(button,input,select){font:inherit;color:inherit;letter-spacing:inherit}:where(.fitness-template) :where(button){cursor:pointer;background:none;border:0;padding:0}:where(.fitness-template) :where(fieldset){border:0;min-width:0}:where(.fitness-template) :where(address){font-style:normal}:where(.fitness-template) :where(h1,h2,h3){font-weight:400}.fitness-template :focus-visible{outline:2px solid var(--kn-signal);outline-offset:3px}.fitness-template ::selection{background:var(--kn-accent);color:var(--kn-on-accent)}.fitness-template svg path{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.fitness-template__sr,.fitness-template__filters input,.fitness-template__billing input,.fitness-template__form fieldset input{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}.fitness-template__mark{width:28px;height:28px;flex:none}.fitness-template__mark path{fill:var(--kn-accent);stroke:none}.fitness-template__brand{display:inline-flex;align-items:center;gap:10px;font-family:var(--kn-display);font-weight:900;font-size:30px;line-height:1;letter-spacing:.01em;text-transform:uppercase}.fitness-template__eyebrow{display:inline-flex;align-items:center;gap:12px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--kn-signal)}.fitness-template__eyebrow:before{content:"";width:28px;height:3px;background:currentColor}.fitness-template__eyebrow--on-dark{color:var(--kn-accent)}.fitness-template__eyebrow--on-accent{color:var(--kn-on-accent)}.fitness-template__title{font-family:var(--kn-display);font-weight:900;font-size:clamp(54px,8.4cqi,156px);line-height:.86;letter-spacing:-.005em;text-transform:uppercase;text-wrap:balance}.fitness-template__title em,.fitness-template__hero-title em{font-style:normal;color:var(--kn-signal)}.fitness-template[data-theme=light] .fitness-template__title em{color:inherit;background:linear-gradient(transparent 58%,var(--kn-accent) 58%,var(--kn-accent) 92%,transparent 92%);-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:0 .04em}.fitness-template__results .fitness-template__title em{color:var(--kn-accent);background:none}.fitness-template__lead{max-width:50ch;font-size:clamp(16px,1.25cqi,19px);color:var(--kn-muted);text-wrap:pretty}.fitness-template__section{padding:var(--kn-space) var(--kn-pad)}.fitness-template__head{display:grid;gap:22px;margin-bottom:clamp(40px,5cqi,80px)}.fitness-template__head--row{grid-template-columns:1fr auto;align-items:end;column-gap:48px}.fitness-template__head--row .fitness-template__head>div,.fitness-template__head--row>div{display:grid;gap:22px}.fitness-template__head--row .fitness-template__lead{max-width:40ch}.fitness-template__head--center{justify-items:center;text-align:center}.fitness-template__button{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 28px;border-radius:999px;background:var(--kn-accent);color:var(--kn-on-accent);font-weight:800;font-size:15px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;transition:transform .35s var(--kn-ease),box-shadow .35s var(--kn-ease),background .3s}.fitness-template__button:hover{transform:translateY(-2px);box-shadow:0 14px 34px -14px color-mix(in srgb,var(--kn-accent) 80%,transparent)}.fitness-template__button:active{transform:translateY(0) scale(.98)}.fitness-template__button--ghost{background:transparent;color:var(--kn-fg);box-shadow:inset 0 0 0 1.5px var(--kn-line-strong)}.fitness-template__button--ghost:hover{box-shadow:inset 0 0 0 1.5px var(--kn-fg)}.fitness-template__text-link{display:inline-flex;align-items:center;gap:8px;font-weight:800;font-size:14px;letter-spacing:.08em;text-transform:uppercase;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px;text-decoration-color:var(--kn-signal)}.fitness-template__text-link svg{width:18px;height:18px;transition:transform .35s var(--kn-ease)}.fitness-template__text-link:hover svg{transform:translate(4px)}.fitness-template__inline-link{font-weight:700;color:var(--kn-fg);text-decoration:underline;text-decoration-color:var(--kn-signal);text-decoration-thickness:2px;text-underline-offset:4px}.fitness-template__meter{display:inline-flex;align-items:flex-end;gap:3px;height:22px}.fitness-template__meter i{width:6px;height:calc(6px + var(--kn-i) * 3.2px);background:var(--kn-line-strong);transform-origin:bottom}.fitness-template__meter i[data-on]{background:var(--kn-signal)}.fitness-template__meter b{margin-left:8px;font-size:13px;font-weight:700;line-height:1}[data-shown] .fitness-template__meter i[data-on]{animation:kn-meter .6s var(--kn-ease) both;animation-delay:calc(var(--kn-i) * 80ms + .2s)}@keyframes kn-meter{0%{transform:scaleY(.15)}}.fitness-template [data-reveal]{opacity:0;transform:translateY(32px);transition:opacity .8s var(--kn-ease),transform .9s var(--kn-ease);transition-delay:calc(var(--kn-i, 0) * 90ms)}.fitness-template [data-reveal][data-shown]{opacity:1;transform:none}.fitness-template__nav{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:clamp(14px,2cqi,32px);height:var(--kn-nav);padding:0 var(--kn-pad);color:var(--kn-stage-fg);transition:background .4s,color .4s,box-shadow .4s}.fitness-template__nav[data-scrolled],.fitness-template__nav[data-open]{background:color-mix(in srgb,var(--kn-bg) 86%,transparent);color:var(--kn-fg);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4);box-shadow:0 1px 0 var(--kn-line)}.fitness-template__nav-links{display:flex;gap:clamp(16px,2cqi,34px);margin-left:auto;font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}.fitness-template__nav-links a{position:relative;padding:6px 0}.fitness-template__nav-links a:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--kn-accent);transform:scaleX(0);transform-origin:right;transition:transform .4s var(--kn-ease)}.fitness-template__nav-links a:hover:after{transform:scaleX(1);transform-origin:left}.fitness-template__live{display:inline-flex;align-items:center;gap:9px;padding:8px 14px;border-radius:999px;box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 26%,transparent);font-size:13px;font-weight:700;white-space:nowrap}.fitness-template__live i{width:8px;height:8px;border-radius:50%;background:color-mix(in srgb,currentColor 50%,transparent)}.fitness-template__live[data-on] i{background:var(--kn-accent);box-shadow:0 0 0 0 var(--kn-accent);animation:kn-ping 1.8s infinite}@keyframes kn-ping{70%{box-shadow:0 0 0 8px transparent}to{box-shadow:0 0 0 0 transparent}}.fitness-template__nav-cta{min-height:44px;padding:0 20px;border-radius:999px;background:var(--kn-accent);color:var(--kn-on-accent);font-weight:800;font-size:13px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;transition:transform .3s var(--kn-ease)}.fitness-template__nav-cta:hover{transform:translateY(-1px)}.fitness-template__burger{display:none;position:relative;width:44px;height:44px;border-radius:50%;box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 26%,transparent)}.fitness-template__burger i{position:absolute;left:13px;right:13px;height:2px;background:currentColor;transition:transform .4s var(--kn-ease)}.fitness-template__burger i:first-child{top:18px}.fitness-template__burger i:last-child{top:24px}.fitness-template__burger[aria-expanded=true] i:first-child{transform:translateY(3px) rotate(45deg)}.fitness-template__burger[aria-expanded=true] i:last-child{transform:translateY(-3px) rotate(-45deg)}.fitness-template__sheet{position:absolute;top:100%;left:0;right:0;display:grid;gap:28px;padding:24px var(--kn-pad) 32px;background:var(--kn-bg);color:var(--kn-fg);box-shadow:0 1px 0 var(--kn-line),0 30px 40px -20px #00000080}.fitness-template__sheet[hidden]{display:none}.fitness-template__sheet ul{display:grid}.fitness-template__sheet li{border-bottom:1px solid var(--kn-line);animation:kn-rise .5s var(--kn-ease) both;animation-delay:calc(var(--kn-i) * 50ms)}.fitness-template__sheet a{display:flex;align-items:baseline;gap:14px;padding:12px 0;font-family:var(--kn-display);font-weight:900;font-size:40px;line-height:1;text-transform:uppercase}.fitness-template__sheet a span{font-family:var(--kn-sans);font-size:12px;font-weight:700;color:var(--kn-signal)}@keyframes kn-rise{0%{opacity:0;transform:translateY(14px)}}.fitness-template__hero{position:relative;display:grid;grid-template-rows:auto 1fr auto;min-height:max(680px,100svh);margin-top:calc(var(--kn-nav) * -1);padding:calc(var(--kn-nav) + 18px) var(--kn-pad) 0;background:var(--kn-stage);color:var(--kn-stage-fg);overflow:hidden;isolation:isolate}.fitness-template__hero-media{position:absolute;inset:-6% 0 0;z-index:-2;transform:translateY(calc(var(--kn-p, 0) * 10%))}.fitness-template__hero-media img,.fitness-template__hero-media video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(.35) contrast(1.08)}.fitness-template__hero-media img{opacity:0;animation:kn-reel 24s linear infinite,kn-drift 24s linear infinite;animation-delay:calc(var(--kn-i) * 6s)}.fitness-template__hero-media img:first-child{opacity:1}@keyframes kn-reel{0%{opacity:0}4%{opacity:1}25%{opacity:1}29%{opacity:0}to{opacity:0}}@keyframes kn-drift{0%{transform:scale(1.04)}29%{transform:scale(1.16) translate(-1.5%)}to{transform:scale(1.16) translate(-1.5%)}}.fitness-template__hero:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,#08080ab8,#08080a1a 30%,#08080a59 58%,#08080af0),linear-gradient(90deg,rgb(8 8 10 / .62) 0%,transparent 70%)}.fitness-template__hero-grain{position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.5;background:var(--cg-decoration, repeating-linear-gradient(0deg, rgb(255 255 255 / .035) 0 1px, transparent 1px 3px)),var(--cg-decoration, radial-gradient(60% 50% at 85% 85%, color-mix(in srgb, var(--kn-accent) 22%, transparent), transparent 70%))}.fitness-template__hero-top{display:flex;justify-content:space-between;gap:20px;padding-bottom:18px;border-bottom:1px solid rgb(243 242 236 / .18);font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#f3f2ecb8}.fitness-template__timecode{display:inline-flex;align-items:center;gap:9px;font-variant-numeric:tabular-nums}.fitness-template__timecode i{width:9px;height:9px;border-radius:50%;background:#ff3b30;animation:kn-blink 1.2s steps(2,jump-none) infinite}@keyframes kn-blink{50%{opacity:.2}}.fitness-template__hero-body{align-self:end;display:grid;gap:clamp(20px,2.4cqi,36px);padding:clamp(48px,6cqi,96px) 0 clamp(36px,4cqi,64px)}.fitness-template__hero-title{display:grid;font-family:var(--kn-display);font-weight:900;font-size:clamp(92px,19cqi,340px);line-height:.8;letter-spacing:-.01em;text-transform:uppercase;transform:translateY(calc(var(--kn-p, 0) * -14%))}.fitness-template__hero-title span{display:block;animation:kn-title 1.1s var(--kn-ease) both;animation-delay:calc(.15s + var(--kn-i) * .12s)}.fitness-template__hero-title em{color:var(--kn-accent)}@keyframes kn-title{0%{opacity:0;transform:translateY(40%) skewY(4deg)}}.fitness-template__hero-row{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 48px}.fitness-template__hero-row>p{max-width:46ch;font-size:clamp(16px,1.3cqi,20px);color:#f3f2ecd1}.fitness-template__hero-actions{display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px}.fitness-template__play{display:inline-flex;align-items:center;gap:14px;font-weight:800;font-size:15px;letter-spacing:.06em;text-transform:uppercase}.fitness-template__play>span{position:relative;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #f3f2ec80;transition:background .3s,color .3s}.fitness-template__play>span:after{content:"";position:absolute;inset:-1px;border-radius:50%;border:1.5px solid var(--kn-accent);animation:kn-ring 2.4s var(--kn-ease) infinite}@keyframes kn-ring{0%{transform:scale(1);opacity:.9}to{transform:scale(1.6);opacity:0}}.fitness-template__play svg{width:18px;height:18px;margin-left:3px}.fitness-template__play svg path,.fitness-template__film svg rect,.fitness-template__film-bar>button svg path{fill:currentColor;stroke:none}.fitness-template__play:hover>span{background:var(--kn-accent);color:var(--kn-on-accent)}.fitness-template__hero-stats{display:grid;grid-template-columns:repeat(4,1fr);margin:0 calc(var(--kn-pad) * -1);padding:0 var(--kn-pad);border-top:1px solid rgb(243 242 236 / .18);background:#08080a66;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}.fitness-template__hero-stats>div{display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:4px;padding:22px 20px calc(26px + 1.4cqi);border-left:1px solid rgb(243 242 236 / .18)}.fitness-template__hero-stats>div:first-child{border-left:0;padding-left:0}.fitness-template__hero-stats dt{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#f3f2eca8}.fitness-template__hero-stats dd{font-family:var(--kn-display);font-weight:900;font-size:clamp(38px,4cqi,64px);line-height:1;font-variant-numeric:tabular-nums}.fitness-template__hero-today{color:var(--kn-accent)}.fitness-template__film{margin: auto;width:min(1180px,94vw);max-width:none;max-height:none;padding:0;border:0;background:transparent;color:#f3f2ec;overflow:visible}.fitness-template__film::backdrop{background:#050506db;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.fitness-template__film[open]{animation:kn-pop .45s var(--kn-ease)}@keyframes kn-pop{0%{opacity:0;transform:scale(.96)}}.fitness-template__film-frame{position:relative;aspect-ratio:16 / 9;max-height:86vh;overflow:hidden;border-radius:6px;background:#050506}.fitness-template__film-frame img,.fitness-template__film-video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.fitness-template__film-frame img{opacity:0;transition:opacity .9s}.fitness-template__film-frame img[data-on]{opacity:1}.fitness-template__film-frame img[data-on][data-playing]{animation:kn-zoom 4.2s linear both}@keyframes kn-zoom{0%{transform:scale(1)}to{transform:scale(1.1)}}.fitness-template__film-frame:after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(transparent,#050506d9);pointer-events:none}.fitness-template__film-caption{position:absolute;z-index:2;left:28px;bottom:64px;font-family:var(--kn-display);font-weight:900;font-size:clamp(26px,3.4vw,48px);line-height:1;text-transform:uppercase}.fitness-template__film-caption span{color:var(--kn-accent)}.fitness-template__film-bar{position:absolute;z-index:2;left:20px;right:20px;bottom:18px;display:flex;align-items:center;gap:16px}.fitness-template__film-bar>button{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--kn-accent);color:var(--kn-on-accent);flex:none}.fitness-template__film-bar>button svg{width:14px;height:14px}.fitness-template__film-bar ol{display:flex;flex:1;gap:6px}.fitness-template__film-bar li{flex:1}.fitness-template__film-bar li button{display:block;width:100%;padding:10px 0}.fitness-template__film-bar li i{display:block;height:4px;background:var(--kn-accent);transform-origin:left;box-shadow:0 0 0 0 transparent;border-radius:2px}.fitness-template__film-bar li button{background:linear-gradient(#f3f2ec47,#f3f2ec47) center / 100% 4px no-repeat}.fitness-template__film-close{position:absolute;z-index:3;top:14px;right:14px;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#05050699;color:#f3f2ec}.fitness-template__film-close svg{width:18px;height:18px}.fitness-template__band{position:relative;z-index:2;display:grid;margin:0 -2%;transform:rotate(-1.6deg)}.fitness-template__band-row{display:flex;overflow:hidden;padding:clamp(10px,1.2cqi,18px) 0}.fitness-template__band-row[data-row="0"]{background:var(--kn-accent);color:var(--kn-on-accent)}.fitness-template__band-row[data-row="1"]{background:var(--kn-stage);color:var(--kn-stage-fg)}.fitness-template__band-row ul{display:flex;flex:none;animation:kn-marquee 32s linear infinite}.fitness-template__band-row[data-row="1"] ul{animation-direction:reverse;animation-duration:40s}.fitness-template__band-row li{display:flex;align-items:center;gap:clamp(18px,2cqi,34px);padding-right:clamp(18px,2cqi,34px);font-family:var(--kn-display);font-weight:900;font-size:clamp(34px,4.4cqi,76px);line-height:1;text-transform:uppercase;white-space:nowrap}.fitness-template__band-row[data-row="1"] li{color:transparent;-webkit-text-stroke:1.5px var(--kn-stage-fg)}.fitness-template__band-row svg{width:clamp(18px,2cqi,30px);height:clamp(18px,2cqi,30px)}.fitness-template__band-row svg path{fill:currentColor;stroke:none}.fitness-template__band-row[data-row="1"] svg{color:var(--kn-accent)}@keyframes kn-marquee{to{transform:translate(-100%)}}.fitness-template__programs{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,1.6cqi,24px)}.fitness-template__program{display:flex;flex-direction:column;background:var(--kn-panel);border-radius:4px;overflow:hidden}.fitness-template__program figure{position:relative;aspect-ratio:4 / 3;overflow:hidden;background:var(--kn-stage)}.fitness-template__program img{width:100%;height:100%;object-fit:cover;filter:grayscale(.85) contrast(1.05);transition:transform 1s var(--kn-ease),filter .6s}.fitness-template__program:hover img{transform:scale(1.06);filter:none}.fitness-template__program-num{position:absolute;top:14px;left:16px;font-family:var(--kn-display);font-weight:900;font-size:56px;line-height:1;color:transparent;-webkit-text-stroke:1.5px #f3f2ec}.fitness-template__program-body{display:grid;gap:14px;flex:1;align-content:start;padding:clamp(22px,2.2cqi,32px)}.fitness-template__program-line{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--kn-signal)}.fitness-template__program h3{font-family:var(--kn-display);font-weight:900;font-size:clamp(42px,3.8cqi,60px);line-height:.9;text-transform:uppercase}.fitness-template__program-body>p:not(.fitness-template__program-line){color:var(--kn-muted);text-wrap:pretty}.fitness-template__program dl{display:grid;grid-template-columns:auto 1fr 1fr;gap:14px;margin-top:6px;padding:16px 0;border-block:1px solid var(--kn-line)}.fitness-template__program dt{margin-bottom:6px;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--kn-faint)}.fitness-template__program dd{font-weight:700}.fitness-template__program .fitness-template__text-link{justify-self:start;margin-top:4px}.fitness-template__schedule{background:var(--kn-panel)}.fitness-template__days{display:grid;grid-template-columns:repeat(7,1fr);border-bottom:1px solid var(--kn-line-strong)}.fitness-template__days button{display:grid;gap:2px;padding:14px 8px 12px;text-align:left;border-radius:4px 4px 0 0;transition:background .3s,color .3s}.fitness-template__days button span{font-family:var(--kn-display);font-weight:900;font-size:clamp(28px,3cqi,46px);line-height:1;text-transform:uppercase}.fitness-template__days button small{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--kn-signal)}.fitness-template__days button:hover{background:var(--kn-line)}.fitness-template__days button[aria-selected=true]{background:var(--kn-accent);color:var(--kn-on-accent)}.fitness-template__days button[aria-selected=true] small{color:inherit}.fitness-template__filters{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:22px 0 10px}.fitness-template__filters legend{float:left;margin-right:8px;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--kn-faint)}.fitness-template__filters label{position:relative;padding:8px 16px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--kn-line-strong);font-size:14px;font-weight:700;cursor:pointer;transition:background .3s,color .3s,box-shadow .3s}.fitness-template__filters label:hover{box-shadow:inset 0 0 0 1px var(--kn-fg)}.fitness-template__filters label[data-on]{background:var(--kn-fg);color:var(--kn-bg);box-shadow:none}.fitness-template__filters label:has(:focus-visible),.fitness-template__billing label:has(:focus-visible),.fitness-template__form fieldset label:has(:focus-visible){outline:2px solid var(--kn-signal);outline-offset:3px}.fitness-template__rows ul{display:grid}.fitness-template__row{display:grid;grid-template-columns:120px minmax(150px,1.1fr) minmax(170px,1.2fr) 64px minmax(150px,1fr) 132px;align-items:center;gap:20px;padding:18px 12px;border-bottom:1px solid var(--kn-line);animation:kn-rise .5s var(--kn-ease) both;transition:background .3s}.fitness-template__row:hover{background:var(--kn-line)}.fitness-template__row[data-done]{opacity:.45}.fitness-template__row-time{display:grid}.fitness-template__row-time b{font-family:var(--kn-display);font-weight:900;font-size:30px;line-height:1;font-variant-numeric:tabular-nums}.fitness-template__row-time span,.fitness-template__row-class p{font-size:13px;color:var(--kn-muted)}.fitness-template__row-class h3{font-family:var(--kn-display);font-weight:900;font-size:30px;line-height:1;text-transform:uppercase}.fitness-template__row-coach{display:flex;align-items:center;gap:12px;font-weight:600}.fitness-template__row-coach img{width:38px;height:38px;border-radius:50%;object-fit:cover;background:var(--kn-line)}.fitness-template__row-spots{display:grid;gap:6px;font-size:13px;font-weight:700}.fitness-template__row-spots[data-low]{color:var(--kn-warn)}.fitness-template__row-bar{display:block;height:4px;background:var(--kn-line);overflow:hidden}.fitness-template__row-bar i{display:block;height:100%;background:var(--kn-signal);transform-origin:left;transition:transform .6s var(--kn-ease)}.fitness-template__row-spots[data-low] .fitness-template__row-bar i{background:var(--kn-warn)}.fitness-template__book{min-height:44px;padding:0 18px;border-radius:999px;box-shadow:inset 0 0 0 1.5px var(--kn-line-strong);font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;transition:background .3s,color .3s,box-shadow .3s}.fitness-template__book:hover:not(:disabled){box-shadow:inset 0 0 0 1.5px var(--kn-fg)}.fitness-template__book[aria-pressed=true]{background:var(--kn-accent);color:var(--kn-on-accent);box-shadow:none}.fitness-template__book:disabled{cursor:default;color:var(--kn-faint);box-shadow:none}.fitness-template__empty{padding:40px 12px;color:var(--kn-muted)}.fitness-template__coaches{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(14px,1.6cqi,24px)}.fitness-template__coach{display:grid;gap:12px;perspective:1400px}.fitness-template__coach-card{position:relative;aspect-ratio:3 / 4;transform-style:preserve-3d;transition:transform .8s var(--kn-snap)}.fitness-template__coach[data-flipped] .fitness-template__coach-card{transform:rotateY(180deg)}@media(hover:hover)and (pointer:fine){.fitness-template__coach-card:hover{transform:rotateY(180deg)}}.fitness-template__coach-front,.fitness-template__coach-back{position:absolute;inset:0;border-radius:4px;overflow:hidden;-webkit-backface-visibility:hidden;backface-visibility:hidden}.fitness-template__coach-front{background:var(--kn-stage);color:var(--kn-stage-fg)}.fitness-template__coach-front img{width:100%;height:100%;object-fit:cover;filter:grayscale(.4)}.fitness-template__coach-front>div{position:absolute;inset:auto 0 0;padding:60px 20px 20px;background:linear-gradient(transparent,#08080ae6)}.fitness-template__coach-front h3,.fitness-template__coach-back blockquote{font-family:var(--kn-display);font-weight:900;line-height:.92;text-transform:uppercase}.fitness-template__coach-front h3{font-size:clamp(30px,2.6cqi,42px)}.fitness-template__coach-front p{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--kn-accent)}.fitness-template__coach-back{display:flex;flex-direction:column;gap:18px;padding:clamp(20px,2cqi,30px);background:var(--kn-accent);color:var(--kn-on-accent);transform:rotateY(180deg)}.fitness-template__coach-since{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}.fitness-template__coach-back blockquote{font-size:clamp(30px,2.6cqi,44px)}.fitness-template__coach-back ul{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}.fitness-template__coach-back li{padding:5px 11px;border-radius:999px;box-shadow:inset 0 0 0 1.5px currentColor;font-size:12px;font-weight:700}.fitness-template__coach-back .fitness-template__text-link{text-decoration-color:currentColor;align-self:flex-start}.fitness-template__coach-turn{display:inline-flex;align-items:center;gap:8px;justify-self:start;min-height:36px;font-size:13px;font-weight:700;color:var(--kn-muted)}.fitness-template__coach-turn:hover{color:var(--kn-fg)}.fitness-template__coach-turn svg{width:18px;height:18px}.fitness-template__results{position:relative;padding:var(--kn-space) var(--kn-pad);background:var(--kn-stage);color:var(--kn-stage-fg);isolation:isolate;overflow:hidden}.fitness-template__results:before{content:"";position:absolute;inset:0;z-index:-1;background:var(--cg-decoration, radial-gradient(50% 60% at 10% 0%, color-mix(in srgb, var(--kn-accent) 16%, transparent), transparent 70%)),var(--cg-decoration, linear-gradient(rgb(243 242 236 / .05) 1px, transparent 1px) 0 0 / 100% 64px)}.fitness-template__results-inner{display:grid;gap:clamp(40px,5cqi,80px)}.fitness-template__results .fitness-template__head{margin-bottom:0}.fitness-template__numbers{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid rgb(243 242 236 / .18)}.fitness-template__numbers>div{display:flex;flex-direction:column;gap:10px;padding:28px 24px 0 0}.fitness-template__numbers dd{font-family:var(--kn-display);font-weight:900;font-size:clamp(68px,8cqi,150px);line-height:.85;color:var(--kn-accent);font-variant-numeric:tabular-nums}.fitness-template__numbers dt{max-width:18ch;font-size:14px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#f3f2ecb3}.fitness-template__stories{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,1.6cqi,24px)}.fitness-template__stories>li{display:grid;grid-template-rows:auto 1fr;background:#f3f2ec0d;border:1px solid rgb(243 242 236 / .12);border-radius:4px;overflow:hidden}.fitness-template__stories img{width:100%;aspect-ratio:3 / 2;object-fit:cover;filter:grayscale(.6)}.fitness-template__stories li>div{display:grid;gap:10px;padding:24px}.fitness-template__story-who{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#f3f2eca8}.fitness-template__stories h3{font-family:var(--kn-display);font-weight:900;font-size:34px;line-height:1;text-transform:uppercase}.fitness-template__story-numbers{display:flex;align-items:center;gap:14px;font-family:var(--kn-display);font-weight:900;font-size:clamp(44px,4cqi,64px);line-height:1}.fitness-template__story-numbers span{color:#f3f2ec80}.fitness-template__story-numbers b{font-weight:inherit;color:var(--kn-accent)}.fitness-template__story-numbers small{margin-left:4px;font-size:.42em}.fitness-template__story-numbers svg{width:40px;height:20px;color:#f3f2ec80}.fitness-template__story-bar{display:block;height:6px;margin-top:4px;background:#f3f2ec1f}.fitness-template__story-bar i{display:block;height:100%;background:var(--kn-accent);transform-origin:left;transform:scaleX(var(--kn-from));transition:transform 1.6s var(--kn-ease) .4s}[data-shown]>div>.fitness-template__story-bar i{transform:scaleX(1)}.fitness-template__billing{position:relative;display:inline-grid;grid-template-columns:1fr 1fr;margin-top:10px;padding:5px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--kn-line-strong)}.fitness-template__billing label{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 22px;border-radius:999px;font-weight:800;font-size:14px;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:color .35s}.fitness-template__billing label[data-on]{color:var(--kn-on-accent)}.fitness-template__billing small{font-size:11px;letter-spacing:.04em;text-transform:none;opacity:.75}.fitness-template__billing>i{position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);border-radius:999px;background:var(--kn-accent);transition:transform .5s var(--kn-snap)}.fitness-template__billing>i[data-yearly]{transform:translate(100%)}.fitness-template__plans{display:grid;grid-template-columns:repeat(3,1fr);align-items:stretch;gap:clamp(14px,1.6cqi,24px);max-width:1440px;margin:0 auto}.fitness-template__plan{display:flex;flex-direction:column;gap:14px;padding:clamp(26px,2.6cqi,40px);border-radius:4px;background:var(--kn-panel);box-shadow:inset 0 0 0 1px var(--kn-line)}.fitness-template__plan[data-featured]{background:var(--kn-accent);color:var(--kn-on-accent);box-shadow:none}@container (min-width: 900px){.fitness-template__plan[data-featured]{margin-block:-18px;padding-block:calc(clamp(26px,2.6cqi,40px) + 18px)}}.fitness-template__plan-note{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--kn-signal)}.fitness-template__plan[data-featured] .fitness-template__plan-note{color:inherit}.fitness-template__plan h3{font-family:var(--kn-display);font-weight:900;font-size:clamp(38px,3.2cqi,52px);line-height:.95;text-transform:uppercase}.fitness-template__plan-price{display:flex;align-items:flex-start;gap:4px;font-family:var(--kn-display);font-weight:900;line-height:.85}.fitness-template__plan-price span{font-size:40px;margin-top:6px}.fitness-template__plan-price b{font-weight:inherit;font-size:clamp(88px,8cqi,132px);font-variant-numeric:tabular-nums;animation:kn-price .5s var(--kn-ease)}@keyframes kn-price{0%{opacity:0;transform:translateY(18px)}}.fitness-template__plan-price small{align-self:flex-end;margin:0 0 10px 6px;font-family:var(--kn-sans);font-size:14px;font-weight:700;line-height:1.2;opacity:.8}.fitness-template__plan[data-featured] .fitness-template__plan-price small,.fitness-template__plan[data-featured] .fitness-template__plan-bill{opacity:1}.fitness-template__plan-bill{font-size:14px;opacity:.75}.fitness-template__plan>ul{display:grid;gap:10px;padding:20px 0;margin-bottom:auto;border-top:1px solid var(--kn-line)}.fitness-template__plan[data-featured]>ul{border-color:color-mix(in srgb,currentColor 22%,transparent)}.fitness-template__plan>ul li{display:flex;gap:10px;font-weight:600}.fitness-template__plan>ul svg{width:20px;height:20px;flex:none;margin-top:2px;color:var(--kn-signal)}.fitness-template__plan[data-featured]>ul svg{color:inherit}.fitness-template__plan .fitness-template__button{width:100%}.fitness-template__plan[data-featured] .fitness-template__button{background:var(--kn-on-accent);color:var(--kn-accent)}.fitness-template__gallery-wrap{padding-top:0}.fitness-template__gallery{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:clamp(200px,20cqi,340px);gap:clamp(10px,1.2cqi,18px)}.fitness-template__gallery li[data-size=wide]{grid-column:span 2}.fitness-template__gallery li[data-size=tall]{grid-row:span 2}.fitness-template__gallery figure{position:relative;height:100%;border-radius:4px;overflow:hidden;background:var(--kn-stage)}.fitness-template__gallery img{width:100%;height:120%;object-fit:cover;transform:translateY(calc(var(--kn-p, .5) * -16%));filter:grayscale(.5);transition:filter .6s}.fitness-template__gallery figure:hover img{filter:none}.fitness-template__gallery figcaption{position:absolute;left:14px;bottom:14px;padding:6px 12px;border-radius:999px;background:var(--kn-accent);color:var(--kn-on-accent);font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}.fitness-template__quotes{display:grid;justify-items:center;gap:36px;text-align:center;border-top:1px solid var(--kn-line)}.fitness-template__quote{position:relative;display:grid;gap:28px;max-width:1100px}.fitness-template__quote:before{content:"\\\\201c";justify-self:center;height:.5em;font-family:var(--kn-display);font-weight:900;font-size:clamp(120px,12cqi,200px);line-height:.8;color:var(--kn-signal)}.fitness-template__quote blockquote{font-size:clamp(24px,3cqi,46px);font-weight:700;line-height:1.22;letter-spacing:-.02em;text-wrap:balance;animation:kn-rise .6s var(--kn-ease)}.fitness-template__quote figcaption{display:grid;gap:2px}.fitness-template__quote figcaption b{font-family:var(--kn-display);font-weight:900;font-size:26px;text-transform:uppercase}.fitness-template__quote figcaption span{font-size:14px;color:var(--kn-muted)}.fitness-template__quote-nav{display:flex;align-items:center;gap:18px}.fitness-template__quote-nav>button{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--kn-line-strong);transition:background .3s,color .3s,box-shadow .3s}.fitness-template__quote-nav>button:hover{background:var(--kn-accent);color:var(--kn-on-accent);box-shadow:none}.fitness-template__quote-nav svg{width:20px;height:20px}.fitness-template__quote-nav ol{display:flex;gap:4px}.fitness-template__quote-nav ol button{display:block;width:32px;height:24px;background:linear-gradient(var(--kn-line-strong),var(--kn-line-strong)) center / 100% 4px no-repeat;transition:background-color .3s}.fitness-template__quote-nav ol button[aria-current]{background-image:linear-gradient(var(--kn-signal),var(--kn-signal))}.fitness-template__faq{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(32px,6cqi,120px);align-items:start;border-top:1px solid var(--kn-line)}.fitness-template__faq .fitness-template__head{position:sticky;top:calc(var(--kn-nav) + 24px);margin-bottom:0}.fitness-template__faq-list{border-top:1px solid var(--kn-line-strong)}.fitness-template__faq-list details{border-bottom:1px solid var(--kn-line-strong)}.fitness-template__faq-list summary{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:24px 0;font-size:clamp(18px,1.6cqi,24px);font-weight:700;letter-spacing:-.01em;cursor:pointer;list-style:none}.fitness-template__faq-list summary::-webkit-details-marker{display:none}.fitness-template__faq-list summary i{position:relative;width:36px;height:36px;flex:none;border-radius:50%;box-shadow:inset 0 0 0 1.5px var(--kn-line-strong);transition:background .3s,transform .4s var(--kn-ease)}.fitness-template__faq-list summary i:before,.fitness-template__faq-list summary i:after{content:"";position:absolute;top:50%;left:50%;width:14px;height:2px;margin:-1px 0 0 -7px;background:currentColor;transition:transform .4s var(--kn-ease)}.fitness-template__faq-list summary i:after{transform:rotate(90deg)}.fitness-template__faq-list details[open] summary i{background:var(--kn-accent);color:var(--kn-on-accent);box-shadow:none}.fitness-template__faq-list details[open] summary i:after{transform:rotate(0)}.fitness-template__faq-list details p{max-width:60ch;padding:0 56px 26px 0;color:var(--kn-muted);animation:kn-rise .4s var(--kn-ease)}.fitness-template__trial{position:relative;padding:var(--kn-space) var(--kn-pad);background:var(--kn-accent);color:var(--kn-on-accent);isolation:isolate;overflow:hidden;scroll-margin-top:var(--kn-nav)}.fitness-template__trial:before{content:"";position:absolute;inset:0;z-index:-1;opacity:.12;background:var(--cg-decoration, repeating-linear-gradient(-55deg, currentColor 0 2px, transparent 2px 22px))}.fitness-template__trial-inner{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);align-items:center;gap:clamp(32px,5cqi,96px)}.fitness-template__trial-inner>div:first-child{display:grid;gap:24px}.fitness-template__trial-title{font-family:var(--kn-display);font-weight:900;font-size:clamp(64px,10cqi,190px);line-height:.82;text-transform:uppercase}.fitness-template__trial-title span{display:block;color:transparent;-webkit-text-stroke:2px currentColor;-webkit-text-stroke-color:var(--kn-on-accent)}.fitness-template__trial-text{max-width:40ch;font-size:clamp(16px,1.3cqi,20px);font-weight:600}.fitness-template__form,.fitness-template__trial-done{display:grid;gap:18px;padding:clamp(24px,2.6cqi,40px);border-radius:6px;background:var(--kn-stage);color:var(--kn-stage-fg);box-shadow:0 40px 80px -40px #0009}.fitness-template__form>label{display:grid;gap:8px}.fitness-template__form>label span,.fitness-template__form legend{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#f3f2ecb3}.fitness-template__form input:not([type=radio]){width:100%;min-height:52px;padding:0 16px;border:0;border-radius:4px;background:#f3f2ec14;box-shadow:inset 0 0 0 1px #f3f2ec29;font-size:16px;transition:box-shadow .3s}.fitness-template__form input::placeholder{color:#f3f2ec6b}.fitness-template__form input:not([type=radio]):focus-visible{outline:2px solid var(--kn-accent);outline-offset:2px}.fitness-template__form legend{margin-bottom:10px}.fitness-template__form fieldset>div{display:flex;flex-wrap:wrap;gap:6px}.fitness-template__form fieldset label{position:relative;padding:8px 14px;border-radius:999px;box-shadow:inset 0 0 0 1px #f3f2ec3d;font-size:14px;font-weight:700;cursor:pointer;transition:background .3s,color .3s}.fitness-template__form fieldset label[data-on]{background:var(--kn-accent);color:var(--kn-on-accent);box-shadow:none}.fitness-template__form .fitness-template__button{width:100%;margin-top:6px}.fitness-template__form :focus-visible,.fitness-template__trial-done :focus-visible{outline-color:var(--kn-accent)}.fitness-template__trial-done{justify-items:start;animation:kn-pop .45s var(--kn-ease)}.fitness-template__trial-done svg{width:52px;height:52px;padding:12px;border-radius:50%;background:var(--kn-accent);color:var(--kn-on-accent)}.fitness-template__trial-done p{font-size:20px;font-weight:700;line-height:1.35}.fitness-template__trial-done .fitness-template__text-link{text-decoration-color:var(--kn-accent)}.fitness-template__footer{padding:clamp(64px,7cqi,120px) var(--kn-pad) 28px;scroll-margin-top:var(--kn-nav)}.fitness-template__footer-grid{display:grid;grid-template-columns:1.3fr 1fr 1.1fr 1.2fr;gap:40px;padding-bottom:clamp(48px,5cqi,80px);font-size:15px}.fitness-template__footer-grid>div{display:grid;gap:14px;align-content:start}.fitness-template__footer-grid p,.fitness-template__footer-grid address{color:var(--kn-muted)}.fitness-template__footer-title{font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--kn-faint)}.fitness-template__open{display:inline-flex;align-items:center;gap:10px;font-weight:700}.fitness-template__open i{width:9px;height:9px;border-radius:50%;background:var(--kn-faint)}.fitness-template__open[data-open]{color:var(--kn-fg)}.fitness-template__open[data-open] i{background:var(--kn-signal);animation:kn-ping 1.8s infinite}.fitness-template__hours{display:grid;gap:4px}.fitness-template__hours>div{display:flex;justify-content:space-between;gap:16px;padding:3px 0;color:var(--kn-muted);font-variant-numeric:tabular-nums}.fitness-template__hours>div[data-today]{color:var(--kn-fg);font-weight:700;box-shadow:0 2px 0 var(--kn-signal)}.fitness-template__hours dt{font-weight:700}.fitness-template__news{display:flex;gap:8px}.fitness-template__news label{flex:1}.fitness-template__news input{width:100%;min-height:52px;padding:0 18px;border:0;border-radius:999px;background:var(--kn-panel);box-shadow:inset 0 0 0 1px var(--kn-line);font-size:15px}.fitness-template__news button{display:grid;place-items:center;width:52px;height:52px;flex:none;border-radius:50%;background:var(--kn-accent);color:var(--kn-on-accent);transition:transform .3s var(--kn-ease)}.fitness-template__news button:hover{transform:rotate(-30deg)}.fitness-template__news svg{width:20px;height:20px}.fitness-template__joined{color:var(--kn-fg)!important;font-weight:700}.fitness-template__wordmark{width:100%;height:auto;overflow:visible}.fitness-template__wordmark text{font-family:var(--kn-display);font-weight:900;font-size:100px;fill:var(--kn-fg)}.fitness-template__footer-base{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 32px;margin-top:24px;padding-top:20px;border-top:1px solid var(--kn-line);font-size:13px;color:var(--kn-muted)}.fitness-template__footer-base ul{display:flex;gap:22px}.fitness-template__footer-base a:hover{color:var(--kn-fg)}.fitness-template__to-top{display:inline-flex;align-items:center;gap:8px;font-weight:700}.fitness-template__to-top svg{width:16px;height:16px}@container (max-width: 1240px){.fitness-template__live{display:none}.fitness-template__row{grid-template-columns:100px minmax(130px,1fr) minmax(150px,1.1fr) 52px minmax(130px,1fr) 124px;gap:14px}.fitness-template__coaches{grid-template-columns:repeat(2,1fr)}.fitness-template__footer-grid{grid-template-columns:1fr 1fr}}@container (max-width: 980px){.fitness-template__nav-links,.fitness-template__nav-cta{display:none}.fitness-template__brand{margin-right:auto}.fitness-template__burger{display:block}.fitness-template__programs{grid-template-columns:repeat(2,1fr)}.fitness-template__row{grid-template-columns:88px 1fr auto;grid-template-areas:"time class book" "time coach book" "time spots spots";row-gap:10px}.fitness-template__row-time{grid-area:time;align-self:start}.fitness-template__row-class{grid-area:class}.fitness-template__row-coach{grid-area:coach}.fitness-template__row>.fitness-template__meter{display:none}.fitness-template__row-spots{grid-area:spots}.fitness-template__book{grid-area:book;align-self:start}.fitness-template__numbers{grid-template-columns:repeat(2,1fr)}.fitness-template__numbers>div{padding-bottom:28px}.fitness-template__stories,.fitness-template__plans{grid-template-columns:1fr;max-width:620px}.fitness-template__stories{max-width:none}.fitness-template__stories>li{grid-template-rows:none;grid-template-columns:.8fr 1fr}.fitness-template__stories img{height:100%;aspect-ratio:auto}.fitness-template__faq,.fitness-template__trial-inner{grid-template-columns:1fr}.fitness-template__faq .fitness-template__head{position:static}.fitness-template__head--row{grid-template-columns:1fr}.fitness-template__gallery{grid-template-columns:repeat(2,1fr)}}@container (max-width: 640px){.fitness-template{--kn-nav: 64px}.fitness-template__brand{font-size:26px}.fitness-template__hero-top span:last-child{display:none}.fitness-template__hero-actions,.fitness-template__hero-actions .fitness-template__button{width:100%}.fitness-template__hero-stats{grid-template-columns:1fr 1fr}.fitness-template__hero-stats>div{padding:16px 14px 18px}.fitness-template__hero-stats>div:nth-child(odd){border-left:0;padding-left:0}.fitness-template__hero-stats>div:nth-child(n+3){border-top:1px solid rgb(243 242 236 / .18)}.fitness-template__programs,.fitness-template__coaches{grid-template-columns:1fr}.fitness-template__days{display:flex;overflow-x:auto;scrollbar-width:none;margin:0 calc(var(--kn-pad) * -1);padding:0 var(--kn-pad)}.fitness-template__days button{flex:0 0 auto;min-width:64px}.fitness-template__row{grid-template-columns:70px 1fr auto;padding:16px 0;column-gap:12px}.fitness-template__row-time b,.fitness-template__row-class h3{font-size:24px}.fitness-template__book{padding:0 14px}.fitness-template__stories>li{grid-template-columns:1fr}.fitness-template__stories img{aspect-ratio:3 / 2}.fitness-template__gallery{grid-auto-rows:180px}.fitness-template__gallery li[data-size=tall]{grid-row:span 1}.fitness-template__billing label{padding:0 14px}.fitness-template__billing small{display:none}.fitness-template__footer-grid{grid-template-columns:1fr}.fitness-template__faq-list details p{padding-right:0}}@media(prefers-reduced-motion:reduce){.fitness-template *,.fitness-template *:before,.fitness-template *:after{animation:none!important;transition-duration:.01ms!important;transition-delay:0s!important}.fitness-template [data-reveal]{opacity:1;transform:none}.fitness-template__hero-media,.fitness-template__hero-title,.fitness-template__gallery img{transform:none}.fitness-template__hero-media img:not(:first-child){display:none}.fitness-template__coach-card,.fitness-template__coach[data-flipped] .fitness-template__coach-card,.fitness-template__coach-card:hover{transform:none}.fitness-template__coach-back{transform:none;opacity:0;visibility:hidden}.fitness-template__coach[data-flipped] .fitness-template__coach-back{opacity:1;visibility:visible}.fitness-template__story-bar i{transform:scaleX(1)}}@media(forced-colors:active){.fitness-template__meter i[data-on],.fitness-template__row-bar i,.fitness-template__story-bar i,.fitness-template__billing>i{background:CanvasText}}
/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
\`;

/**
 * FitnessStudioTemplate — a whole site for a bold fitness studio, with
 * sections made only for it: a navbar that shows the class running right
 * now, a full-screen hero that plays like a film (or your own video), a
 * disciplines band, programs with an intensity meter, a live weekly class
 * schedule with day tabs, filters, spots left and booking, coaches on cards
 * that turn over, member results that count up, membership pricing with a
 * monthly or yearly switch, a gallery of the floor, member quotes, questions
 * and answers, a free-week sign-up and a footer with live hours and the
 * name across the full width. Change the words and photos right here.
 * Dark or light theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Big Shoulders Display and Manrope from Google Fonts (set
 * fonts={false} to load your own).
 */
export interface FitnessStudioTemplateProps {
  /** Studio name, used in the navbar, the copy and the big footer wordmark. */
  brand?: string;
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** One accent colour for buttons, meters and highlights. Text on it turns dark or light by itself. */
  accent?: string;
  /** Set to 'none' to drop the decorative gradients. */
  decoration?: 'default' | 'none';
  /** Optional video file for the hero background. Without it the hero plays a photo reel. */
  videoSrc?: string | undefined;
  /** Load Big Shoulders Display and Manrope from Google Fonts. */
  fonts?: boolean;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null> | undefined;
  /**
   * Called for every form on the page with the form's name and its values. Return a promise to wait for your server and
   * throw to show an error. Without it the page says that nothing was sent.
   */
  onSubmit?: (form: string, values: Record<string, string>) => void | Promise<void>;
  className?: string;
}

const PHOTO = {
  hero: '1534438327276-14e5300c3a48',
  strength: '1541534741688-6078c6bfb5c5',
  hiit: '1599058917765-a780eda07a3e',
  boxing: '1517438322307-e67111335449',
  ring: '1495555687398-3f50d6e79e1e',
  ride: '1520877880798-5ee004e3f11e',
  flow: '1544367567-0f2fcb009e0b',
  recovery: '1518611012118-696072aa579a',
  pushup: '1594737625785-a6cbdabd333c',
  squat: '1574680096145-d05b474e2155',
  dumbbell: '1532384748853-8f54a8f476e2',
  dumbbells: '1576678927484-cc907957088c',
  floor: '1593079831268-3381b0db4a77',
  studio: '1518310383802-640c2de311b2',
  maya: '1548690312-e3b507d8c110',
  leo: '1567013127542-490d757e51fc',
  priya: '1550345332-09e3ac987658',
  diego: '1611672585731-fa10603fb9e0',
};

const WIDTHS = [480, 800, 1200, 1800, 2400];

/** One Unsplash photo at a given width (and an optional height for a fixed crop). */
function photo(id: string, w: number, h?: number) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=78&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;
}
function srcSet(id: string, max = 2400) {
  return WIDTHS.filter((w) => w <= max)
    .map((w) => \`\${photo(id, w)} \${w}w\`)
    .join(', ');
}

const PHONE = '+1 (416) 555-0187';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;
const ZONE = 'America/Toronto';
const STREET = '88 Foundry Lane, unit 2';
const CITY = 'Toronto, ON M6K 1X9';

const NAV = [
  { label: 'Programs', href: '#kn-programs' },
  { label: 'Schedule', href: '#kn-schedule' },
  { label: 'Coaches', href: '#kn-coaches' },
  { label: 'Membership', href: '#kn-membership' },
  { label: 'Visit', href: '#kn-visit' },
];

/** Opening hours in minutes from midnight, Sunday first. */
const HOURS: [number, number][] = [
  [480, 1140],
  [330, 1320],
  [330, 1320],
  [330, 1320],
  [330, 1320],
  [330, 1260],
  [420, 1140],
];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
/** Schedule tabs run Monday to Sunday. */
const WEEK = [1, 2, 3, 4, 5, 6, 0];

type Kind = 'strength' | 'hiit' | 'boxing' | 'ride' | 'flow' | 'recovery';

const PROGRAMS: { key: Kind; name: string; line: string; text: string; level: number; length: string; burn: string; photo: string; alt: string }[] = [
  {
    key: 'strength',
    name: 'Strength',
    line: 'Barbells, coached',
    text: 'Small groups on the platforms, a coach on every lift and a plan that adds weight week by week.',
    level: 4,
    length: '55 min',
    burn: '450 kcal',
    photo: PHOTO.strength,
    alt: 'A woman gripping a loaded barbell in the rack',
  },
  {
    key: 'hiit',
    name: 'HIIT',
    line: 'Short, sharp, done',
    text: 'Intervals on rowers, sleds and the floor, timed to the beat. You will hate the last round and love the rest.',
    level: 5,
    length: '40 min',
    burn: '620 kcal',
    photo: PHOTO.hiit,
    alt: 'A man swinging heavy battle ropes on the gym floor',
  },
  {
    key: 'boxing',
    name: 'Boxing',
    line: 'Pads, bags, footwork',
    text: 'Real technique from coaches who fought, then rounds on the bags. Gloves and wraps are on us for your first month.',
    level: 4,
    length: '50 min',
    burn: '580 kcal',
    photo: PHOTO.boxing,
    alt: 'A coach holding pads for a boxer in white gloves',
  },
  {
    key: 'ride',
    name: 'Ride',
    line: 'Lights down, legs up',
    text: 'Forty-five minutes on the bikes with the lights down, a live leaderboard and a playlist built for every climb.',
    level: 3,
    length: '45 min',
    burn: '520 kcal',
    photo: PHOTO.ride,
    alt: 'A row of riders on indoor bikes in a class',
  },
  {
    key: 'flow',
    name: 'Flow',
    line: 'Strong, slow yoga',
    text: 'Heated vinyasa that builds real strength in your hips and shoulders, with time to breathe at the end.',
    level: 2,
    length: '60 min',
    burn: '300 kcal',
    photo: PHOTO.flow,
    alt: 'A woman holding a low lunge yoga pose at sunset',
  },
  {
    key: 'recovery',
    name: 'Recovery',
    line: 'Mobility and breath',
    text: 'Rollers, bands and long holds for tired legs and stiff backs. The class most members wish they had found sooner.',
    level: 1,
    length: '35 min',
    burn: '150 kcal',
    photo: PHOTO.recovery,
    alt: 'A class stretching on mats in a bright room',
  },
];

const COACHES = [
  {
    key: 'maya',
    name: 'Maya Okafor',
    role: 'Head of strength',
    photo: PHOTO.maya,
    alt: 'Coach Maya with battle ropes over her shoulders',
    quote: 'Lift with good form, then lift a little more.',
    tags: ['Powerlifting', 'Women’s strength', 'Return from injury'],
    since: 'Coaching since 2014',
  },
  {
    key: 'leo',
    name: 'Leo Brandt',
    role: 'Boxing lead',
    photo: PHOTO.leo,
    alt: 'Coach Leo training in the gym',
    quote: 'Fast hands come from slow practice.',
    tags: ['Amateur champion', 'Pad work', 'Conditioning'],
    since: '42 amateur fights',
  },
  {
    key: 'priya',
    name: 'Priya Nair',
    role: 'Flow and recovery',
    photo: PHOTO.priya,
    alt: 'Coach Priya in black and white, mid workout',
    quote: 'Strong is also knowing when to rest.',
    tags: ['500h yoga teacher', 'Mobility', 'Breath work'],
    since: 'Teaching since 2016',
  },
  {
    key: 'diego',
    name: 'Diego Santos',
    role: 'Ride and HIIT',
    photo: PHOTO.diego,
    alt: 'Coach Diego between sets in the gym',
    quote: 'The last minute is where you change.',
    tags: ['Endurance', 'Cycling', 'Interval design'],
    since: 'Ex pro cyclist',
  },
];
type CoachKey = (typeof COACHES)[number]['key'];

/** The base week: each row is [start minutes, class, coach, length, room, places]. */
const BASE: [number, Kind, CoachKey, number, string, number][] = [
  [360, 'ride', 'diego', 45, 'Ride room', 24],
  [420, 'strength', 'maya', 55, 'Platforms', 12],
  [720, 'hiit', 'diego', 40, 'The floor', 20],
  [1050, 'boxing', 'leo', 50, 'Ring room', 16],
  [1110, 'strength', 'maya', 55, 'Platforms', 12],
  [1155, 'flow', 'priya', 60, 'Studio two', 22],
  [1215, 'recovery', 'priya', 35, 'Studio two', 18],
];
const WEEKEND: [number, Kind, CoachKey, number, string, number][] = [
  [480, 'ride', 'diego', 45, 'Ride room', 24],
  [540, 'hiit', 'diego', 40, 'The floor', 20],
  [600, 'boxing', 'leo', 50, 'Ring room', 16],
  [660, 'strength', 'maya', 55, 'Platforms', 12],
  [960, 'flow', 'priya', 60, 'Studio two', 22],
];

interface Session {
  id: string;
  start: number;
  kind: Kind;
  coach: CoachKey;
  length: number;
  room: string;
  places: number;
  taken: number;
}

/** Classes for a weekday (0 is Sunday). The same each week, with some places already taken. */
function sessionsFor(day: number): Session[] {
  const rows = day === 0 || day === 6 ? WEEKEND : BASE;
  return rows
    .filter((_, i) => !(day === 3 && i === 2) && !(day === 5 && i === 6))
    .map(([start, kind, coach, length, room, places], i) => {
      const seed = (day * 37 + i * 11 + start) % 97;
      const taken = seed % 5 === 0 ? places : Math.min(places, Math.round((places * (35 + (seed % 60))) / 100));
      return { id: \`\${day}-\${start}\`, start, kind, coach, length, room, places, taken };
    });
}

const STORIES = [
  { name: 'Hannah, 34', what: 'Deadlift', from: 55, to: 120, unit: 'kg', time: 'in 9 months', photo: PHOTO.squat, alt: 'A woman lifting a barbell, in black and white' },
  { name: 'Marcus, 41', what: '5 km row', from: 24, to: 19, unit: 'min', time: 'in 14 weeks', photo: PHOTO.pushup, alt: 'A man doing push-ups on a pair of dumbbells' },
  { name: 'Ana, 28', what: 'Classes a month', from: 4, to: 18, unit: '', time: 'since joining', photo: PHOTO.dumbbell, alt: 'A woman training with a dumbbell' },
];

const NUMBERS = [
  { value: 52, suffix: '', label: 'classes every week' },
  { value: 12, suffix: '', label: 'coaches on the floor' },
  { value: 4.9, suffix: '', label: 'average member rating', decimals: 1 },
  { value: 93, suffix: '%', label: 'still training after a year' },
];

const PLANS = [
  {
    name: 'Ten pack',
    note: 'For busy weeks',
    month: 180,
    year: 180,
    unit: '10 classes',
    fixed: true,
    perks: ['Any class, any coach', 'Valid for 3 months', 'Share with a friend', 'Towel and lockers'],
    featured: false,
  },
  {
    name: 'Unlimited',
    note: 'Most members',
    month: 189,
    year: 157,
    unit: 'a month',
    fixed: false,
    perks: ['Every class, every day', 'Book 14 days ahead', 'Two guest passes a month', 'A progress check each quarter', 'Freeze up to 8 weeks'],
    featured: true,
  },
  {
    name: 'Kinetik Black',
    note: 'Coached all the way',
    month: 269,
    year: 224,
    unit: 'a month',
    fixed: false,
    perks: ['Everything in Unlimited', 'A coach and a plan made for you', 'Monthly body scan', 'Recovery room any time', 'Priority on full classes'],
    featured: false,
  },
];

const GALLERY = [
  { photo: PHOTO.floor, alt: 'The main training floor with rows of machines', caption: 'The floor', size: 'wide' },
  { photo: PHOTO.ride, alt: 'Riders on the bikes in the ride room', caption: 'Ride room', size: 'base' },
  { photo: PHOTO.ring, alt: 'Two boxers sparring in the ring room', caption: 'Ring room', size: 'tall' },
  { photo: PHOTO.studio, alt: 'A dumbbell class in the bright brick studio', caption: 'Studio two', size: 'base' },
  { photo: PHOTO.dumbbells, alt: 'Dumbbells racked in a long row', caption: 'Free weights', size: 'wide' },
];

const QUOTES = [
  {
    text: 'I walked in unable to do a push-up. Eight months later I am doing them on the rings, and the coaches still know my name every morning.',
    name: 'Jordan P.',
    since: 'Member since 2024',
  },
  {
    text: 'The 6 AM ride is the best hour of my day. The room is dark, the music is loud and nobody cares what you look like.',
    name: 'Selin K.',
    since: 'Member since 2023',
  },
  {
    text: 'I tried four gyms before this one. Here the classes are small enough that someone actually fixes your form.',
    name: 'Tomás R.',
    since: 'Member since 2025',
  },
  {
    text: 'Leo’s boxing class is the only thing that fully clears my head after work. I have not missed a Thursday in a year.',
    name: 'Grace L.',
    since: 'Member since 2024',
  },
];

const FAQ = [
  {
    q: 'I have never trained before. Is this for me?',
    a: 'Yes. Every class has an easier and a harder version of each move, and your first visit starts with a 15 minute walk-through with a coach.',
  },
  {
    q: 'What happens in the free week?',
    a: 'Seven days of any class you like, a locker, a towel and one progress check. No card needed, and nothing renews on its own.',
  },
  {
    q: 'Can I pause my membership?',
    a: 'Unlimited and Black members can freeze for up to eight weeks a year for travel, injury or anything else. Just tell the front desk.',
  },
  {
    q: 'How far ahead can I book?',
    a: 'Members book 14 days ahead, ten-pack holders 7 days. Cancel up to 4 hours before a class to keep your place for someone else.',
  },
  {
    q: 'Is there parking and somewhere to shower?',
    a: 'Free parking behind the building after 5 PM and on weekends, plus eight private showers with towels and products.',
  },
];

const KIND_NAMES: Record<Kind, string> = {
  strength: 'Strength',
  hiit: 'HIIT',
  boxing: 'Boxing',
  ride: 'Ride',
  flow: 'Flow',
  recovery: 'Recovery',
};

const REEL = [
  { photo: PHOTO.hero, label: 'Opening the floor, 5:30 AM' },
  { photo: PHOTO.strength, label: 'Strength, the heavy day' },
  { photo: PHOTO.boxing, label: 'Boxing, round six' },
  { photo: PHOTO.ride, label: 'Ride, lights down' },
];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Manrope:wght@400;500;600;700&display=swap';

function useFonts(on: boolean) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

function textOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '#0b0b0c';
  const n = parseInt(m[1]!, 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  // Pick whichever of near-black and white reads better on the accent.
  return (l + 0.05) / 0.0535 >= 1.05 / (l + 0.05) ? '#0b0b0c' : '#ffffff';
}

function clock(m: number) {
  const h = Math.floor(m / 60) % 24;
  const min = m % 60;
  return \`\${h % 12 || 12}:\${String(min).padStart(2, '0')} \${h < 12 ? 'AM' : 'PM'}\`;
}

/** The studio's own day and time, read in its time zone. Unknown until the page is running. */
function useStudioClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  if (!now) return { known: false, weekday: -1, minutes: 0 };
  const parts = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
    timeZone: ZONE,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return {
    known: true,
    weekday: DAY_SHORT.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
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
      { root: scrollContainer?.current ?? null, threshold: 0.12 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/** Sets --kn-p (0 to 1) on every [data-scroll] element as it passes through the view. */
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
      const view = !(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect();
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);
      items.forEach((item) => {
        if (still.matches) {
          item.style.setProperty('--kn-p', '0.5');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--kn-p', Math.min(1, Math.max(0, p)).toFixed(4));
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

/** A number that counts up once it scrolls into view. */
function Count({
  value,
  decimals = 0,
  suffix = '',
  scrollContainer,
}: {
  value: number;
  decimals?: number | undefined;
  suffix?: string | undefined;
  scrollContainer?: RefObject<HTMLElement | null> | undefined;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = requestAnimationFrame(() => setShown(0));
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const begin = performance.now();
        const tick = (t: number) => {
          const k = Math.min(1, Math.max(0, (t - begin) / 1400));
          setShown(value * (1 - Math.pow(1 - k, 3)));
          if (k < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { root: scrollContainer?.current ?? null, threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, scrollContainer]);
  return (
    <span ref={ref}>
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** The studio's mark: three rising bars, like a level meter. */
function Mark() {
  return (
    <svg className="fitness-template__mark" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M3 25 L9 25 L12 15 L6 15 Z" />
      <path d="M10.5 25 L16.5 25 L21 9 L15 9 Z" />
      <path d="M18 25 L24 25 L27 3 L21 3 Z" />
    </svg>
  );
}

/** Intensity from 1 to 5, drawn as five rising bars. */
function Meter({ level, label = true }: { level: number; label?: boolean }) {
  return (
    <span className="fitness-template__meter" role="img" aria-label={\`Intensity \${level} of 5\`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} data-on={n <= level ? '' : undefined} style={{ '--kn-i': n } as CSSProperties} />
      ))}
      {label ? <b aria-hidden="true">{level}/5</b> : null}
    </span>
  );
}

/** The brand name, stretched to fill the full width of the footer. */
function Wordmark({ text }: { text: string }) {
  const ref = useRef<SVGTextElement>(null);
  const [box, setBox] = useState('0 -80 1000 100');
  useLayoutEffect(() => {
    const fit = () => {
      const b = ref.current?.getBBox();
      if (b && b.width) setBox(\`\${b.x} \${b.y} \${b.width} \${b.height}\`);
    };
    fit();
    document.fonts?.ready.then(fit);
    // The display font can arrive after the first fit, so measure again when it does.
    document.fonts?.addEventListener('loadingdone', fit);
    return () => document.fonts?.removeEventListener('loadingdone', fit);
  }, [text]);
  return (
    <svg className="fitness-template__wordmark" viewBox={box} aria-hidden="true">
      <text ref={ref} x="0" y="0">
        {text.toUpperCase()}
      </text>
    </svg>
  );
}

/** A running timecode for the hero, like the corner of a camera. */
function Timecode() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const begin = performance.now();
    const id = window.setInterval(() => setT(Math.floor((performance.now() - begin) / 1000)), 1000);
    return () => window.clearInterval(id);
  }, []);
  const s = 754 + t;
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <span className="fitness-template__timecode" aria-hidden="true">
      <i />
      REC {pad(Math.floor(s / 3600))}:{pad(Math.floor(s / 60) % 60)}:{pad(s % 60)}
    </span>
  );
}

/** The film dialog: a short reel of the studio with play, pause and chapters. */
function Film({ open, onClose, videoSrc }: { open: boolean; onClose: () => void; videoSrc?: string | undefined }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setChapter(0);
      setProgress(0);
      setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open || !playing || videoSrc) return;
    let frame = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const step = (t - last) / 4200;
      last = t;
      setProgress((p) => {
        const next = p + step;
        if (next >= 1) {
          setChapter((c) => (c + 1) % REEL.length);
          return 0;
        }
        return next;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [open, playing, videoSrc]);

  const current = REEL[chapter]!;
  return (
    <dialog
      ref={ref}
      className="fitness-template__film"
      aria-label="Studio film"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="fitness-template__film-frame">
        {videoSrc ? (
          <video src={videoSrc} controls autoPlay playsInline className="fitness-template__film-video" />
        ) : (
          <>
            {REEL.map((r, i) => (
              <img
                key={r.photo}
                src={photo(r.photo, 1800)}
                alt={i === chapter ? r.label : ''}
                data-on={i === chapter ? '' : undefined}
                data-playing={playing ? '' : undefined}
                loading="lazy"
                decoding="async"
              />
            ))}
            <p className="fitness-template__film-caption" aria-live="polite">
              <span>{String(chapter + 1).padStart(2, '0')}</span> {current.label}
            </p>
            <div className="fitness-template__film-bar">
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? (
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <rect x="4" y="3" width="4" height="14" />
                    <rect x="12" y="3" width="4" height="14" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 3 L17 10 L5 17 Z" />
                  </svg>
                )}
              </button>
              <ol>
                {REEL.map((r, i) => (
                  <li key={r.photo}>
                    <button
                      type="button"
                      aria-label={\`Chapter \${i + 1}: \${r.label}\`}
                      aria-current={i === chapter ? 'true' : undefined}
                      onClick={() => {
                        setChapter(i);
                        setProgress(0);
                      }}
                    >
                      <i style={{ transform: \`scaleX(\${i < chapter ? 1 : i === chapter ? progress : 0})\` }} />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </>
        )}
        <button type="button" className="fitness-template__film-close" onClick={onClose} aria-label="Close the film">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 4 L16 16 M16 4 L4 16" />
          </svg>
        </button>
      </div>
    </dialog>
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

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function FitnessStudioTemplate({
  brand = 'Kinetik',
  theme = 'dark',
  accent = '#D4FF3F',
  decoration = 'default',
  videoSrc,
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}: FitnessStudioTemplateProps) {
  const [held, setHeld] = useState(false);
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

  const trial = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [film, setFilm] = useState(false);
  const [picked, setDay] = useState<number | null>(null);
  const [filter, setFilter] = useState<Kind | 'all'>('all');
  const [booked, setBooked] = useState<string[]>([]);
  const [bookNote, setBookNote] = useState('');
  const [flipped, setFlipped] = useState('');
  const [yearly, setYearly] = useState(false);
  const [quote, setQuote] = useState(0);
  const [goal, setGoal] = useState<Kind>('strength');
  const [sent, setSent] = useState('');
  const [joined, setJoined] = useState(false);
  const studio = useStudioClock();
  useFonts(fonts);
  useReveal(root, scrollContainer);
  useScrollProgress(root, scrollContainer, setScrolled);


  // The class running right now, or the next one today.
  const todays = studio.known ? sessionsFor(studio.weekday) : [];
  const running = todays.find((s) => studio.minutes >= s.start && studio.minutes < s.start + s.length);
  const next = todays.find((s) => s.start > studio.minutes);
  const live = running
    ? \`\${KIND_NAMES[running.kind]} on now\`
    : next
      ? \`Next: \${KIND_NAMES[next.kind]} \${clock(next.start)}\`
      : studio.known
        ? 'Classes again tomorrow'
        : 'Classes from 5:30 AM';
  const hours = studio.known ? HOURS[studio.weekday]! : null;
  const open = !!hours && studio.minutes >= hours[0] && studio.minutes < hours[1];

  // The schedule opens on today, once the page knows the studio's day.
  const day = picked ?? (studio.known ? studio.weekday : 1);
  const list = sessionsFor(day).filter((s) => filter === 'all' || s.kind === filter);
  const past = (s: Session) => studio.known && day === studio.weekday && s.start + s.length <= studio.minutes;

  const book = (s: Session) => {
    const mine = booked.includes(s.id);
    const full = s.taken >= s.places;
    setBooked((b) => (mine ? b.filter((x) => x !== s.id) : [...b, s.id]));
    setBookNote(
      mine
        ? \`\${KIND_NAMES[s.kind]} at \${clock(s.start)} cancelled.\`
        : full
          ? \`You are on the waitlist for \${KIND_NAMES[s.kind]} at \${clock(s.start)}.\`
          : \`Booked: \${KIND_NAMES[s.kind]} on \${DAY_NAMES[day]} at \${clock(s.start)}.\`,
    );
  };

  const startTrial = (kind?: Kind) => {
    if (kind) setGoal(kind);
    setSent('');
    setMenu(false);
    trial.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim().split(' ')[0] || 'there';
    void deliver('trial', e.currentTarget, { goal: KIND_NAMES[goal] }, () =>
      setSent(\`See you soon, \${name}. Your free week of \${KIND_NAMES[goal]} and everything else starts on your first visit.\`),
    );
  };

  const style = {
    '--kn-accent': \`var(--cg-accent, \${accent})\`,
    '--kn-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,
  } as CSSProperties;

  const q = QUOTES[quote]!;

  return (
    <div ref={root} className={\`fitness-template \${className}\`} data-theme={theme} style={style}>
      <style>{STYLES}</style>
      {/* ── Navbar ─────────────────────────────────────────── */}
      <nav
        className="fitness-template__nav"
        data-scrolled={scrolled ? '' : undefined}
        data-open={menu ? '' : undefined}
        aria-label="Main"
      >
        <a href="#kn-top" className="fitness-template__brand" onClick={() => setMenu(false)}>
          <Mark />
          <span>{brand}</span>
        </a>
        <ul className="fitness-template__nav-links">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href}>{n.label}</a>
            </li>
          ))}
        </ul>
        <a href="#kn-schedule" className="fitness-template__live" data-on={running ? '' : undefined}>
          <i aria-hidden="true" />
          {live}
        </a>
        <button type="button" className="fitness-template__nav-cta" onClick={() => startTrial()}>
          Book a class
        </button>
        <button
          type="button"
          className="fitness-template__burger"
          data-menu-button="" aria-expanded={menu}
          aria-controls="kn-sheet"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          onClick={() => setMenu((m) => !m)}
        >
          <i />
          <i />
        </button>
        <div id="kn-sheet" className="fitness-template__sheet" hidden={!menu}>
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} style={{ '--kn-i': i } as CSSProperties}>
                <a href={n.href} onClick={() => setMenu(false)}>
                  <span>0{i + 1}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="fitness-template__button" onClick={() => startTrial()}>
            Start your free week
          </button>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────── */}
      <header id="kn-top" className="fitness-template__hero" data-scroll>
        <div className="fitness-template__hero-media" aria-hidden="true">
          {videoSrc ? (
            <video src={videoSrc} poster={photo(PHOTO.hero, 1800)} autoPlay muted loop playsInline />
          ) : (
            REEL.map((r, i) => (
              <img
                key={r.photo}
                src={photo(r.photo, 1800)}
                srcSet={srcSet(r.photo)}
                sizes="100vw"
                alt=""
                fetchPriority={i === 0 ? 'high' : 'low'}
                loading={i === 0 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ '--kn-i': i, animationPlayState: held ? 'paused' : undefined } as CSSProperties}
              />
            ))
          )}
        </div>
        <div className="fitness-template__hero-grain" aria-hidden="true" />
        <div className="fitness-template__hero-top">
          <Timecode />
          <span>
            {STREET.split(',')[0]}, {CITY.split(',')[0]}
          </span>
        </div>
        <div className="fitness-template__hero-body">
          <p className="fitness-template__eyebrow fitness-template__eyebrow--on-dark">Strength, boxing, ride and flow</p>
          <h1 className="fitness-template__hero-title">
            <span style={{ '--kn-i': 0 } as CSSProperties}>Train</span>
            <span style={{ '--kn-i': 1 } as CSSProperties}>
              <em>louder</em>.
            </span>
          </h1>
          <div className="fitness-template__hero-row">
            <p>
              {brand} is a coached studio for people who want to get properly strong, sweat hard and still be smiling on the way out.
              Small classes, real coaches, no mirrors full of selfies.
            </p>
            <div className="fitness-template__hero-actions">
              <button type="button" className="fitness-template__button" onClick={() => startTrial()}>
                Start your free week
              </button>
              <button type="button" className="fitness-template__play" onClick={() => setFilm(true)}>
                <span aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <path d="M6 3.5 L16.5 10 L6 16.5 Z" />
                  </svg>
                </span>
                Watch the film
              </button>
            </div>
          </div>
        </div>
        <dl className="fitness-template__hero-stats">
          {NUMBERS.slice(0, 3).map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>
                <Count value={n.value} decimals={n.decimals} suffix={n.suffix} scrollContainer={scrollContainer} />
              </dd>
            </div>
          ))}
          <div>
            <dt>Today</dt>
            <dd className="fitness-template__hero-today">{studio.known ? (open ? 'Open' : 'Closed') : 'Open daily'}</dd>
          </div>
        </dl>
      </header>
      <Film open={film} onClose={() => setFilm(false)} videoSrc={videoSrc} />

      {/* ── Disciplines band ───────────────────────────────── */}
      <section className="fitness-template__band" aria-label="Disciplines">
        {[0, 1].map((row) => (
          <div key={row} className="fitness-template__band-row" data-row={row}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || row === 1 ? true : undefined} style={{ animationPlayState: held ? 'paused' : undefined }}>
                {(row === 0
                  ? ['Strength', 'HIIT', 'Boxing', 'Ride', 'Flow', 'Recovery']
                  : ['Lift heavy', 'Breathe deep', 'Hit harder', 'Ride fast', 'Rest well', 'Show up']
                ).map((w) => (
                  <li key={w}>
                    {w}
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" />
                    </svg>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px calc(2% + 16px)' }}>
          <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />
        </div>
      </section>

      {/* ── Programs ───────────────────────────────────────── */}
      <section id="kn-programs" className="fitness-template__section" aria-labelledby="kn-programs-title">
        <div className="fitness-template__head" data-reveal>
          <p className="fitness-template__eyebrow">01 / Programs</p>
          <h2 id="kn-programs-title" className="fitness-template__title">
            Six ways to <em>sweat</em>.
          </h2>
          <p className="fitness-template__lead">Pick the one you love, or mix them all. Every class shows how hard it hits before you book.</p>
        </div>
        <ul className="fitness-template__programs">
          {PROGRAMS.map((p, i) => (
            <li key={p.key} className="fitness-template__program" data-reveal style={{ '--kn-i': i % 3 } as CSSProperties}>
              <figure>
                <img
                  src={photo(p.photo, 900, 675)}
                  srcSet={\`\${photo(p.photo, 600, 450)} 600w, \${photo(p.photo, 900, 675)} 900w, \${photo(p.photo, 1200, 900)} 1200w\`}
                  sizes="(max-width: 700px) 100vw, 33vw"
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="fitness-template__program-num" aria-hidden="true">
                  0{i + 1}
                </span>
              </figure>
              <div className="fitness-template__program-body">
                <p className="fitness-template__program-line">{p.line}</p>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <dl>
                  <div>
                    <dt>Intensity</dt>
                    <dd>
                      <Meter level={p.level} />
                    </dd>
                  </div>
                  <div>
                    <dt>Length</dt>
                    <dd>{p.length}</dd>
                  </div>
                  <div>
                    <dt>Burn</dt>
                    <dd>{p.burn}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className="fitness-template__text-link"
                  onClick={() => {
                    setFilter(p.key);
                    document.getElementById('kn-schedule')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  See {p.name} times
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10 H15 M11 5 L16 10 L11 15" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Schedule ───────────────────────────────────────── */}
      <section id="kn-schedule" className="fitness-template__section fitness-template__schedule" aria-labelledby="kn-schedule-title">
        <div className="fitness-template__head fitness-template__head--row" data-reveal>
          <div>
            <p className="fitness-template__eyebrow">02 / This week</p>
            <h2 id="kn-schedule-title" className="fitness-template__title">
              Class <em>schedule</em>
            </h2>
          </div>
          <p className="fitness-template__lead">Times are studio time in Toronto. Tap Book to hold a place, and tap again to cancel.</p>
        </div>

        <div className="fitness-template__days" role="tablist" aria-label="Day of the week">
          {WEEK.map((d) => (
            <button
              key={d}
              type="button"
              role="tab"
              id={\`kn-day-\${d}\`}
              aria-selected={d === day}
              aria-controls="kn-day-panel"
              tabIndex={d === day ? 0 : -1}
              onClick={() => setDay(d)}
              onKeyDown={(e) => {
                const at = WEEK.indexOf(d);
                const go = e.key === 'ArrowRight' ? at + 1 : e.key === 'ArrowLeft' ? at - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? 6 : null;
                if (go === null) return;
                e.preventDefault();
                const target = WEEK[(go + 7) % 7]!;
                setDay(target);
                (e.currentTarget.parentElement?.querySelector(\`#kn-day-\${target}\`) as HTMLElement | null)?.focus();
              }}
            >
              <span>{DAY_SHORT[d]}</span>
              {studio.known && d === studio.weekday ? <small>Today</small> : <small aria-hidden="true">&nbsp;</small>}
            </button>
          ))}
        </div>

        <fieldset className="fitness-template__filters">
          <legend>Show</legend>
          {(['all', ...PROGRAMS.map((p) => p.key)] as (Kind | 'all')[]).map((k) => (
            <label key={k} data-on={filter === k ? '' : undefined}>
              <input type="radio" name="kn-filter" value={k} checked={filter === k} onChange={() => setFilter(k)} />
              {k === 'all' ? 'All classes' : KIND_NAMES[k]}
            </label>
          ))}
        </fieldset>

        <div id="kn-day-panel" role="tabpanel" aria-labelledby={\`kn-day-\${day}\`} className="fitness-template__rows">
          {list.length === 0 ? (
            <p className="fitness-template__empty">
              No {filter === 'all' ? '' : KIND_NAMES[filter]} classes on {DAY_NAMES[day]}.{' '}
              <button type="button" className="fitness-template__text-link" onClick={() => setFilter('all')}>
                Show every class
              </button>
            </p>
          ) : (
            <ul>
              {list.map((s) => {
                const coach = COACHES.find((c) => c.key === s.coach)!;
                const mine = booked.includes(s.id);
                const taken = s.taken + (mine && s.taken < s.places ? 1 : 0);
                const left = s.places - taken;
                const full = s.taken >= s.places;
                const done = past(s);
                const level = PROGRAMS.find((p) => p.key === s.kind)!.level;
                return (
                  <li key={s.id} className="fitness-template__row" data-kind={s.kind} data-done={done ? '' : undefined}>
                    <p className="fitness-template__row-time">
                      <b>{clock(s.start)}</b>
                      <span>{s.length} min</span>
                    </p>
                    <div className="fitness-template__row-class">
                      <h3>{KIND_NAMES[s.kind]}</h3>
                      <p>{s.room}</p>
                    </div>
                    <p className="fitness-template__row-coach">
                      <img src={photo(coach.photo, 96, 96)} alt="" loading="lazy" decoding="async" />
                      <span>{coach.name}</span>
                    </p>
                    <Meter level={level} label={false} />
                    <p className="fitness-template__row-spots" data-low={left <= 3 ? '' : undefined}>
                      <span className="fitness-template__row-bar" aria-hidden="true">
                        <i style={{ transform: \`scaleX(\${taken / s.places})\` }} />
                      </span>
                      {full ? (mine ? 'On the waitlist' : 'Full') : left === 0 ? 'Last place is yours' : \`\${left} of \${s.places} left\`}
                    </p>
                    <button
                      type="button"
                      className="fitness-template__book"
                      aria-pressed={mine}
                      disabled={done}
                      aria-label={\`\${mine ? 'Cancel' : full ? 'Join the waitlist for' : 'Book'} \${KIND_NAMES[s.kind]} at \${clock(s.start)} with \${coach.name}\`}
                      onClick={() => book(s)}
                    >
                      {done ? 'Done' : mine ? (full ? 'Waitlisted' : 'Booked') : full ? 'Waitlist' : 'Book'}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <p className="fitness-template__sr" aria-live="polite">
          {bookNote}
        </p>
      </section>

      {/* ── Coaches ────────────────────────────────────────── */}
      <section id="kn-coaches" className="fitness-template__section" aria-labelledby="kn-coaches-title">
        <div className="fitness-template__head" data-reveal>
          <p className="fitness-template__eyebrow">03 / Coaches</p>
          <h2 id="kn-coaches-title" className="fitness-template__title">
            The people who <em>push</em> you.
          </h2>
          <p className="fitness-template__lead">Every coach holds a real qualification and teaches at least ten classes a week. Turn a card to meet them.</p>
        </div>
        <ul className="fitness-template__coaches">
          {COACHES.map((c, i) => {
            const on = flipped === c.key;
            return (
              <li
                key={c.key}
                className="fitness-template__coach"
                data-flipped={on ? '' : undefined}
                data-reveal
                style={{ '--kn-i': i } as CSSProperties}
              >
                <div className="fitness-template__coach-card">
                  <div className="fitness-template__coach-front">
                    <img
                      src={photo(c.photo, 800, 1040)}
                      srcSet={\`\${photo(c.photo, 500, 650)} 500w, \${photo(c.photo, 800, 1040)} 800w\`}
                      sizes="(max-width: 700px) 90vw, 25vw"
                      alt={c.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <h3>{c.name}</h3>
                      <p>{c.role}</p>
                    </div>
                  </div>
                  <div className="fitness-template__coach-back">
                    <p className="fitness-template__coach-since">{c.since}</p>
                    <blockquote>“{c.quote}”</blockquote>
                    <ul aria-label={\`\${c.name} specialises in\`}>
                      {c.tags.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <button type="button" className="fitness-template__text-link" tabIndex={on ? 0 : -1} onClick={() => startTrial()}>
                      Train with {c.name.split(' ')[0]}
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M4 10 H15 M11 5 L16 10 L11 15" />
                      </svg>
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="fitness-template__coach-turn"
                  aria-expanded={on}
                  onClick={() => setFlipped(on ? '' : c.key)}
                >
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 10 A7 7 0 0 1 16 6 M16 2 V6 H12 M17 10 A7 7 0 0 1 4 14 M4 18 V14 H8" />
                  </svg>
                  {on ? 'Turn back' : \`More about \${c.name.split(' ')[0]}\`}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Results ────────────────────────────────────────── */}
      <section className="fitness-template__results" aria-labelledby="kn-results-title">
        <div className="fitness-template__results-inner">
          <div className="fitness-template__head" data-reveal>
            <p className="fitness-template__eyebrow fitness-template__eyebrow--on-dark">04 / Results</p>
            <h2 id="kn-results-title" className="fitness-template__title">
              Progress you can <em>count</em>.
            </h2>
          </div>
          <dl className="fitness-template__numbers">
            {NUMBERS.map((n) => (
              <div key={n.label} data-reveal>
                <dd>
                  <Count value={n.value} decimals={n.decimals} suffix={n.suffix} scrollContainer={scrollContainer} />
                </dd>
                <dt>{n.label}</dt>
              </div>
            ))}
          </dl>
          <ul className="fitness-template__stories">
            {STORIES.map((s, i) => {
              const up = s.to > s.from;
              const ratio = up ? s.from / s.to : s.to / s.from;
              return (
                <li key={s.name} data-reveal style={{ '--kn-i': i, '--kn-from': ratio } as CSSProperties}>
                  <img src={photo(s.photo, 720, 480)} alt={s.alt} loading="lazy" decoding="async" />
                  <div>
                    <p className="fitness-template__story-who">
                      {s.name} · {s.time}
                    </p>
                    <h3>{s.what}</h3>
                    <p className="fitness-template__story-numbers">
                      <span>
                        {s.from}
                        {s.unit && <small>{s.unit}</small>}
                      </span>
                      <svg viewBox="0 0 40 20" aria-label={up ? 'up to' : 'down to'} role="img">
                        <path d="M2 10 H36 M30 4 L37 10 L30 16" />
                      </svg>
                      <b>
                        {s.to}
                        {s.unit && <small>{s.unit}</small>}
                      </b>
                    </p>
                    <span className="fitness-template__story-bar" aria-hidden="true">
                      <i />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Membership ─────────────────────────────────────── */}
      <section id="kn-membership" className="fitness-template__section" aria-labelledby="kn-membership-title">
        <div className="fitness-template__head fitness-template__head--center" data-reveal>
          <p className="fitness-template__eyebrow">05 / Membership</p>
          <h2 id="kn-membership-title" className="fitness-template__title">
            Pick your <em>pace</em>.
          </h2>
          <p className="fitness-template__lead">No joining fee, no contracts longer than a month, and your first week is free on every plan.</p>
          <div className="fitness-template__billing" role="radiogroup" aria-label="Billing">
            <label data-on={!yearly ? '' : undefined}>
              <input type="radio" name="kn-billing" checked={!yearly} onChange={() => setYearly(false)} />
              Monthly
            </label>
            <label data-on={yearly ? '' : undefined}>
              <input type="radio" name="kn-billing" checked={yearly} onChange={() => setYearly(true)} />
              Yearly <small>2 months free</small>
            </label>
            <i aria-hidden="true" data-yearly={yearly ? '' : undefined} />
          </div>
        </div>
        <ul className="fitness-template__plans">
          {PLANS.map((p, i) => {
            const price = yearly ? p.year : p.month;
            return (
              <li
                key={p.name}
                className="fitness-template__plan"
                data-featured={p.featured ? '' : undefined}
                data-reveal
                style={{ '--kn-i': i } as CSSProperties}
              >
                <p className="fitness-template__plan-note">{p.note}</p>
                <h3>{p.name === 'Kinetik Black' ? \`\${brand} Black\` : p.name}</h3>
                <p className="fitness-template__plan-price">
                  <span>$</span>
                  <b key={\`\${p.name}-\${yearly}\`}>{price}</b>
                  <small>{p.unit}</small>
                </p>
                <p className="fitness-template__plan-bill">
                  {p.fixed ? '$18 a class, no expiry worries' : yearly ? \`Billed $\${(price * 12).toLocaleString('en-US')} once a year\` : 'Billed monthly, cancel any time'}
                </p>
                <ul>
                  {p.perks.map((perk) => (
                    <li key={perk}>
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M4 10.5 L8.5 15 L16 5.5" />
                      </svg>
                      {perk}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={p.featured ? 'fitness-template__button' : 'fitness-template__button fitness-template__button--ghost'}
                  onClick={() => startTrial()}
                >
                  Start free, then {p.name === 'Ten pack' ? 'buy the pack' : 'join'}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Gallery ────────────────────────────────────────── */}
      <section className="fitness-template__section fitness-template__gallery-wrap" aria-labelledby="kn-gallery-title">
        <div className="fitness-template__head fitness-template__head--row" data-reveal>
          <div>
            <p className="fitness-template__eyebrow">06 / The space</p>
            <h2 id="kn-gallery-title" className="fitness-template__title">
              1,400 m² of <em>floor</em>.
            </h2>
          </div>
          <p className="fitness-template__lead">Four rooms, eight private showers, a recovery room with cold plunge, and coffee at the front desk.</p>
        </div>
        <ul className="fitness-template__gallery">
          {GALLERY.map((g, i) => (
            <li key={g.caption} data-size={g.size} data-reveal style={{ '--kn-i': i } as CSSProperties} data-scroll>
              <figure>
                <img
                  src={photo(g.photo, 1200)}
                  srcSet={\`\${photo(g.photo, 800)} 800w, \${photo(g.photo, 1200)} 1200w, \${photo(g.photo, 1800)} 1800w\`}
                  sizes="(max-width: 700px) 100vw, 50vw"
                  alt={g.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{g.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Member quotes ──────────────────────────────────── */}
      <section className="fitness-template__section fitness-template__quotes" aria-roledescription="carousel" aria-label="What members say">
        <p className="fitness-template__eyebrow">07 / Members</p>
        <figure className="fitness-template__quote" aria-live="polite">
          <blockquote key={quote}>
            <p>{q.text}</p>
          </blockquote>
          <figcaption>
            <b>{q.name}</b>
            <span>{q.since}</span>
          </figcaption>
        </figure>
        <div className="fitness-template__quote-nav">
          <button
            type="button"
            aria-label="Previous quote"
            onClick={() => setQuote((n) => (n + QUOTES.length - 1) % QUOTES.length)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M16 10 H5 M9 5 L4 10 L9 15" />
            </svg>
          </button>
          <ol>
            {QUOTES.map((x, i) => (
              <li key={x.name}>
                <button type="button" aria-label={\`Quote \${i + 1} of \${QUOTES.length}\`} aria-current={i === quote ? 'true' : undefined} onClick={() => setQuote(i)} />
              </li>
            ))}
          </ol>
          <button type="button" aria-label="Next quote" onClick={() => setQuote((n) => (n + 1) % QUOTES.length)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10 H15 M11 5 L16 10 L11 15" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <section className="fitness-template__section fitness-template__faq" aria-labelledby="kn-faq-title">
        <div className="fitness-template__head" data-reveal>
          <p className="fitness-template__eyebrow">08 / Questions</p>
          <h2 id="kn-faq-title" className="fitness-template__title">
            Before you <em>start</em>.
          </h2>
          <p className="fitness-template__lead">
            Something else? Call us on{' '}
            <a href={TEL} className="fitness-template__inline-link">
              {PHONE}
            </a>{' '}
            and a coach will pick up.
          </p>
        </div>
        <div className="fitness-template__faq-list">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0 ? true : undefined}>
              <summary>
                <span>{f.q}</span>
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Free week ──────────────────────────────────────── */}
      <section ref={trial} id="kn-trial" className="fitness-template__trial" aria-labelledby="kn-trial-title">
        <div className="fitness-template__trial-inner">
          <div>
            <p className="fitness-template__eyebrow fitness-template__eyebrow--on-accent">Free for 7 days</p>
            <h2 id="kn-trial-title" className="fitness-template__trial-title">
              Your first week <span>is on us.</span>
            </h2>
            <p className="fitness-template__trial-text">Every class, a locker and a progress check. No card, and nothing renews by itself.</p>
          </div>
          {sent ? (
            <div className="fitness-template__trial-done" role="status">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10.5 L8.5 15 L16 5.5" />
              </svg>
              <p>{sent}</p>
              <button type="button" className="fitness-template__text-link" onClick={() => setSent('')}>
                Sign up someone else
              </button>
            </div>
          ) : (
            <form className="fitness-template__form" onSubmit={send}>
              <label>
                <span>Your name</span>
                <input name="name" autoComplete="name" required placeholder="Alex Morgan" />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required placeholder="alex@example.com" />
              </label>
              <fieldset>
                <legend>What do you want to try first?</legend>
                <div>
                  {PROGRAMS.map((p) => (
                    <label key={p.key} data-on={goal === p.key ? '' : undefined}>
                      <input type="radio" name="kn-goal" value={p.key} checked={goal === p.key} onChange={() => setGoal(p.key)} />
                      {p.name}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="fitness-template__button">
                Claim my free week
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer id="kn-visit" className="fitness-template__footer">
        <div className="fitness-template__footer-grid">
          <div className="fitness-template__footer-brand">
            <a href="#kn-top" className="fitness-template__brand">
              <Mark />
              <span>{brand}</span>
            </a>
            <p>A coached strength, boxing, ride and flow studio in Toronto.</p>
            <p className="fitness-template__open" data-open={open ? '' : undefined}>
              <i aria-hidden="true" />
              {studio.known && hours ? (open ? \`Open now until \${clock(hours[1])}\` : \`Closed now, opens \${clock(HOURS[(studio.weekday + (studio.minutes >= hours[1] ? 1 : 0)) % 7]![0])}\`) : 'Open every day'}
            </p>
          </div>
          <div>
            <h2 className="fitness-template__footer-title">Visit</h2>
            <address>
              {STREET}
              <br />
              {CITY}
              <br />
              <a href={TEL} className="fitness-template__inline-link">
                {PHONE}
              </a>
            </address>
          </div>
          <div>
            <h2 className="fitness-template__footer-title">Hours</h2>
            <dl className="fitness-template__hours">
              {WEEK.map((d) => (
                <div key={d} data-today={studio.known && d === studio.weekday ? '' : undefined}>
                  <dt>{DAY_SHORT[d]}</dt>
                  <dd>
                    {clock(HOURS[d]![0])} to {clock(HOURS[d]![1])}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="fitness-template__footer-title">The weekly plan</h2>
            <p>One workout, one recipe and the week’s new classes, every Monday.</p>
            {joined ? (
              <p className="fitness-template__joined" role="status">
                You are on the list. See you Monday.
              </p>
            ) : (
              <form
                className="fitness-template__news"
                onSubmit={(e) => {
                  e.preventDefault();
                  void deliver('newsletter', e.currentTarget, {}, () => setJoined(true));
                }}
              >
                <label>
                  <span className="fitness-template__sr">Email for the weekly plan</span>
                  <input type="email" required autoComplete="email" placeholder="you@example.com" />
                </label>
                <button type="submit" aria-label="Join the weekly plan">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10 H15 M11 5 L16 10 L11 15" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
        <Wordmark text={brand} />
        <div className="fitness-template__footer-base">
          <p>
            © {brand} Studio. All rights reserved.
          </p>
          <ul>
            <li>
              <a href="#kn-top">Instagram</a>
            </li>
            <li>
              <a href="#kn-top">Strava club</a>
            </li>
            <li>
              <a href="#kn-top">Careers</a>
            </li>
          </ul>
          <a href="#kn-top" className="fitness-template__to-top">
            Back to top
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 16 V5 M5 9 L10 4 L15 9" />
            </svg>
          </a>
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