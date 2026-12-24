var e=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// Styles ship inside the component so this file works on its own.
const STYLES = \`.dental-template{--dc-bg:var(--cg-bg, #f4f2ed);--dc-panel:var(--cg-card, #e9e6de);--dc-card:var(--cg-card, #fcfbf8);--dc-fg:var(--cg-fg, #0d1626);--dc-stage:#0d1626;--dc-ok:#2f8a57;--dc-accent-ink:var(--dc-accent);--dc-display:"Funnel Display", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;--dc-sans:"Funnel Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;--dc-gutter:clamp(18px, 3.2cqi, 56px);--dc-pad:max(var(--dc-gutter), calc((100cqi - 1760px) / 2));--dc-space:clamp(96px, 10cqi, 184px);--dc-radius:clamp(20px, 2.2cqi, 36px);--dc-ease:cubic-bezier(.2, .7, .1, 1);background:var(--dc-bg);color:var(--dc-fg);font-family:var(--dc-sans);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-size:16px;line-height:1.6;position:relative;overflow-x:clip;container-type:inline-size}
.dental-template[data-theme=dark]{--dc-bg:var(--cg-bg, #0a101c);--dc-panel:var(--cg-card, #111a2b);--dc-card:var(--cg-card, #152038);--dc-fg:var(--cg-fg, #edf0f5);--dc-stage:#060b14;--dc-ok:#5fc48a;--dc-accent-ink:color-mix(in srgb, var(--dc-accent) 55%, #fff)}
.dental-template{--dc-muted:var(--cg-muted, color-mix(in srgb, var(--dc-fg) 64%, transparent));--dc-faint:color-mix(in srgb, var(--dc-fg) 66%, transparent);--dc-line:var(--cg-border, color-mix(in srgb, var(--dc-fg) 12%, transparent));--dc-line-strong:color-mix(in srgb, var(--dc-fg) 26%, transparent)}
.dental-template *,.dental-template :before,.dental-template :after{box-sizing:border-box}
@layer base{:where(.dental-template) :where(h1,h2,h3,p,figure,dl,dd,ul,ol,blockquote,fieldset,legend){margin:0;padding:0}
:where(.dental-template) :where(ul,ol){list-style:none}
:where(.dental-template) :where(img,svg){max-width:100%;display:block}
:where(.dental-template) :where(a){color:inherit;text-decoration:none}
:where(.dental-template) :where(button,input,select){font:inherit;color:inherit;letter-spacing:inherit}
:where(.dental-template) :where(button){cursor:pointer;background:0 0;border:0;padding:0}
:where(.dental-template) :where(h1,h2,h3){font-weight:400}}
.dental-template :focus-visible{outline:2px solid var(--dc-accent-ink);outline-offset:3px}
.dental-template ::selection{background:var(--dc-accent);color:var(--dc-on-accent)}
.dental-template em{color:var(--dc-accent-ink);font-style:normal}
.dental-template__sr{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}
.dental-template__section{padding:var(--dc-space) var(--dc-pad) 0}
.dental-template__head{gap:18px;margin-bottom:clamp(40px,5cqi,84px);display:grid}
.dental-template__head--split{flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:24px 64px;display:flex}
.dental-template__head--split>div{gap:18px;display:grid}
.dental-template__head-note{max-width:36ch;color:var(--dc-muted);font-size:clamp(16px,1.15cqi,19px)}
.dental-template__kicker,.dental-template__info-label{letter-spacing:.14em;text-transform:uppercase;color:var(--dc-muted);align-items:center;gap:10px;font-size:12.5px;font-weight:600;display:flex}
.dental-template__kicker:before{content:"";background:var(--dc-accent);border-radius:50%;width:7px;height:7px}
.dental-template__h2{font-family:var(--dc-display);letter-spacing:-.03em;max-width:16ch;padding-bottom:.06em;font-size:clamp(42px,5.6cqi,108px);line-height:1.02}
.dental-template__fine{color:var(--dc-muted);font-size:13.5px}
.dental-template__button{background:var(--dc-accent);color:var(--dc-on-accent);white-space:nowrap;transition:transform .4s var(--dc-ease), box-shadow .4s var(--dc-ease), opacity .3s;border-radius:999px;justify-content:center;align-items:center;gap:12px;padding:15px 24px;font-size:15px;font-weight:600;display:inline-flex}
.dental-template__button span{transition:transform .4s var(--dc-ease)}
.dental-template__button:hover:not(:disabled){box-shadow:0 18px 34px -18px var(--dc-accent);transform:translateY(-2px)}
.dental-template__button:hover:not(:disabled) span{transform:translate(4px)}
.dental-template__button:disabled{opacity:.45;cursor:not-allowed}
.dental-template__button--big{padding:20px 32px;font-size:17px}
.dental-template__ghost{border:1px solid var(--dc-line-strong);white-space:nowrap;border-radius:999px;align-items:center;padding:14px 22px;font-size:15px;font-weight:500;transition:background .3s,border-color .3s;display:inline-flex}
.dental-template__ghost:hover{background:var(--dc-panel);border-color:var(--dc-fg)}
.dental-template__status{color:var(--dc-muted);white-space:nowrap;text-transform:none;letter-spacing:0;align-items:center;gap:8px;font-size:13px;font-weight:500;display:inline-flex}
.dental-template__status i{background:var(--dc-faint);border-radius:50%;width:8px;height:8px}
.dental-template__status[data-open] i{background:var(--dc-ok);box-shadow:0 0 0 0 var(--dc-ok);animation:dc-ping 2.4s var(--dc-ease) infinite}
@keyframes dc-ping{0%{box-shadow:0 0 0 0 color-mix(in srgb, var(--dc-ok) 60%, transparent)}
70%,to{box-shadow:0 0 0 8px #0000}}
.dental-template [data-reveal]{opacity:0;transition:opacity .9s var(--dc-ease), transform .9s var(--dc-ease);transition-delay:calc(var(--dc-i,0) * 80ms);transform:translateY(26px)}
.dental-template [data-reveal][data-shown]{opacity:1;transform:none}
.dental-template__mark{width:1em;height:1em;fill:var(--dc-accent)}
.dental-template__nav{z-index:20;padding:14px var(--dc-pad);position:sticky;top:0}
.dental-template__nav-pill{border:1px solid var(--dc-line);background:color-mix(in srgb, var(--dc-card) 70%, transparent);backdrop-filter:blur(18px)saturate(1.3);transition:box-shadow .5s var(--dc-ease), background .5s;border-radius:999px;align-items:center;gap:18px;padding:8px 8px 8px 20px;display:flex}
.dental-template__nav[data-scrolled] .dental-template__nav-pill,.dental-template__nav[data-open] .dental-template__nav-pill{background:color-mix(in srgb, var(--dc-card) 92%, transparent);box-shadow:0 18px 40px -28px color-mix(in srgb, var(--dc-stage) 70%, transparent)}
.dental-template__brand{font-family:var(--dc-display);letter-spacing:-.02em;white-space:nowrap;align-items:center;gap:10px;margin-right:auto;font-size:21px;font-weight:500;display:flex}
.dental-template__brand .dental-template__mark{width:22px;height:22px}
.dental-template__nav-links{gap:4px;display:flex}
.dental-template__nav-links a{color:var(--dc-muted);border-radius:999px;padding:9px 14px;font-size:14.5px;font-weight:500;transition:color .3s,background .3s;display:block}
.dental-template__nav-links a:hover{color:var(--dc-fg);background:var(--dc-panel)}
.dental-template__nav-cta{background:var(--dc-fg);color:var(--dc-bg);white-space:nowrap;border-radius:999px;padding:12px 20px;font-size:14.5px;font-weight:600;transition:background .3s}
.dental-template__nav-cta:hover{background:var(--dc-accent);color:var(--dc-on-accent)}
.dental-template__burger{background:var(--dc-panel);border-radius:50%;width:46px;height:46px;display:none;position:relative}
.dental-template__burger-lines,.dental-template__burger-lines:before{height:1.6px;transition:transform .4s var(--dc-ease);background:currentColor;position:absolute;left:14px;right:14px}
.dental-template__burger-lines{top:19px}
.dental-template__burger-lines:before{content:"";top:7px;left:0;right:0}
.dental-template__nav[data-open] .dental-template__burger-lines{transform:translateY(3.5px)rotate(45deg)}
.dental-template__nav[data-open] .dental-template__burger-lines:before{transform:translateY(-7px)rotate(-90deg)}
.dental-template__sheet{left:var(--dc-pad);right:var(--dc-pad);border-radius:var(--dc-radius);background:var(--dc-card);border:1px solid var(--dc-line);box-shadow:0 30px 60px -30px color-mix(in srgb, var(--dc-stage) 60%, transparent);clip-path:inset(0 0 100% 0 round var(--dc-radius));visibility:hidden;transition:clip-path .55s var(--dc-ease), visibility 0s .55s;padding:28px 24px 22px;position:absolute;top:calc(100% - 4px)}
.dental-template__nav[data-open] .dental-template__sheet{clip-path:inset(0 0 0 0 round var(--dc-radius));visibility:visible;transition:clip-path .55s var(--dc-ease), visibility 0s}
.dental-template__sheet li{opacity:0;transition:opacity .45s var(--dc-ease), transform .45s var(--dc-ease);transform:translateY(12px)}
.dental-template__nav[data-open] .dental-template__sheet li{opacity:1;transition-delay:calc(.1s + var(--dc-i,0) * 55ms);transform:none}
.dental-template__sheet a{font-family:var(--dc-display);letter-spacing:-.03em;padding:8px 0;font-size:clamp(30px,8cqi,44px);line-height:1.15;display:block}
.dental-template__sheet-foot{border-top:1px solid var(--dc-line);color:var(--dc-muted);flex-wrap:wrap;justify-content:space-between;gap:8px 20px;margin-top:22px;padding-top:18px;font-size:14px;display:flex}
.dental-template__sheet-foot a{color:var(--dc-fg);font-weight:600}
.dental-template__hero{padding:clamp(36px, 5.5cqi, 96px) var(--dc-pad) 0}
.dental-template__eyebrow{border:1px solid var(--dc-line);color:var(--dc-muted);border-radius:999px;align-items:center;gap:10px;padding:8px 16px 8px 10px;font-size:14px;font-weight:500;display:inline-flex}
.dental-template__eyebrow span{background:var(--dc-accent);width:18px;height:18px;box-shadow:inset 0 0 0 5px color-mix(in srgb, var(--dc-on-accent) 85%, transparent);border-radius:50%}
.dental-template__title{font-family:var(--dc-display);letter-spacing:-.04em;margin-top:clamp(22px,3cqi,44px);font-size:clamp(46px,9.4cqi,200px);font-weight:400;line-height:.98}
.dental-template__line{margin-bottom:-.22em;padding-bottom:.22em;display:block;overflow:hidden}
.dental-template__line>span{animation:dc-line 1.2s var(--dc-ease) both;animation-delay:calc(.1s + var(--dc-i,0) * .11s);display:block}
@keyframes dc-line{0%{transform:translateY(115%)}}
.dental-template__title em{white-space:nowrap;display:inline-block;position:relative}
.dental-template__arc{width:100%;height:.2em;position:absolute;bottom:-.1em;left:0;overflow:visible}
.dental-template__arc path{fill:none;stroke:var(--dc-accent-ink);stroke-width:3px;stroke-linecap:round;vector-effect:non-scaling-stroke}
.dental-template__arc{animation:dc-draw 1.3s var(--dc-ease) 1s both}
@keyframes dc-draw{0%{clip-path:inset(0 100% 0 0)}
to{clip-path:inset(0)}}
.dental-template__rise{animation:dc-rise 1s var(--dc-ease) both;animation-delay:calc(.15s + var(--dc-i,0) * .1s)}
@keyframes dc-rise{0%{opacity:0;transform:translateY(18px)}}
.dental-template__hero-foot{grid-template-columns:minmax(0,1.25fr) auto minmax(0,1fr);align-items:end;gap:28px clamp(28px,4cqi,80px);margin-top:clamp(28px,3.6cqi,60px);display:grid}
.dental-template__lede{max-width:44ch;color:var(--dc-muted);font-size:clamp(17px,1.3cqi,21px);line-height:1.55}
.dental-template__actions{flex-wrap:wrap;gap:10px;display:flex}
.dental-template__proof{justify-content:flex-end;align-items:center;gap:14px;font-size:14px;line-height:1.4;display:flex}
.dental-template__proof strong{font-family:var(--dc-display);font-size:22px;font-weight:500}
.dental-template__proof span{color:var(--dc-muted)}
.dental-template__faces{display:flex}
.dental-template__faces img{object-fit:cover;border:3px solid var(--dc-bg);background:var(--dc-panel);border-radius:50%;width:44px;height:44px;margin-left:-12px}
.dental-template__faces img:first-child{margin-left:0}
.dental-template__hero-media{--e:clamp(0, calc((var(--dc-p,0) - .16) * 3.2), 1);margin:clamp(36px, 4.6cqi, 76px) calc(var(--dc-pad) * -1) 0;position:relative}
.dental-template__hero-frame{aspect-ratio:16/7.2;background:var(--dc-panel);clip-path:inset(0 calc(var(--dc-pad) * (1 - var(--e))) round calc(var(--dc-radius) * (1 - var(--e))));overflow:hidden}
.dental-template__hero-frame img{object-fit:cover;object-position:50% 40%;width:100%;height:100%;transform:scale(calc(1.14 - var(--e) * .14));transform-origin:50% 30%}
.dental-template__slot{right:calc(var(--dc-pad) + clamp(14px, 2cqi, 34px));background:color-mix(in srgb, var(--dc-card) 88%, transparent);backdrop-filter:blur(14px);color:var(--dc-fg);border-radius:22px;grid-template-columns:auto auto;align-items:center;gap:2px 22px;padding:16px 18px 16px 22px;display:grid;position:absolute;bottom:clamp(14px,2cqi,34px);box-shadow:0 20px 50px -24px #050a1480}
.dental-template__slot>span{letter-spacing:.12em;text-transform:uppercase;color:var(--dc-muted);grid-column:1;font-size:12px;font-weight:600}
.dental-template__slot>strong{font-family:var(--dc-display);letter-spacing:-.02em;grid-column:1;font-size:clamp(18px,1.6cqi,24px);font-weight:500}
.dental-template__slot a{background:var(--dc-accent);color:var(--dc-on-accent);white-space:nowrap;border-radius:999px;grid-area:1/2/3;padding:12px 18px;font-size:14px;font-weight:600}
.dental-template__ticker{padding:26px var(--dc-pad);border-bottom:1px solid var(--dc-line);align-items:center;gap:clamp(20px,3cqi,56px);display:flex}
.dental-template__ticker>p{letter-spacing:.14em;text-transform:uppercase;color:var(--dc-muted);flex:none;font-size:12.5px;font-weight:600}
.dental-template__ticker-track{flex:1;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,#0000,#000 8% 92%,#0000);mask-image:linear-gradient(90deg,#0000,#000 8% 92%,#0000)}
.dental-template__ticker ul{width:max-content;animation:44s linear infinite dc-ticker;display:flex}
.dental-template__ticker:hover ul{animation-play-state:paused}
.dental-template__ticker li{font-family:var(--dc-display);letter-spacing:-.02em;color:var(--dc-faint);white-space:nowrap;padding-right:clamp(36px,4cqi,72px);font-size:clamp(20px,2cqi,30px)}
@keyframes dc-ticker{to{transform:translate(-50%)}}
.dental-template__finder-grid{grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);align-items:start;gap:clamp(32px,5cqi,110px);display:grid}
.dental-template__reasons{border-top:1px solid var(--dc-line)}
.dental-template__reasons button{border-bottom:1px solid var(--dc-line);text-align:left;width:100%;color:var(--dc-faint);grid-template-columns:3.2em 1fr auto;align-items:center;padding:clamp(14px,1.5cqi,24px) 0;transition:color .35s;display:grid}
.dental-template__reasons button:hover,.dental-template__reasons button[aria-selected=true]{color:var(--dc-fg)}
.dental-template__reason-no{letter-spacing:.1em;font-variant-numeric:tabular-nums;font-size:13px;font-weight:600}
.dental-template__reasons button[aria-selected=true] .dental-template__reason-no{color:var(--dc-accent-ink)}
.dental-template__reason-label{font-family:var(--dc-display);letter-spacing:-.03em;transition:transform .5s var(--dc-ease);font-size:clamp(24px,2.6cqi,46px);line-height:1.12}
.dental-template__reasons button[aria-selected=true] .dental-template__reason-label{transform:translate(8px)}
.dental-template__reason-arrow{opacity:0;width:42px;height:42px;transition:opacity .4s, transform .5s var(--dc-ease);border-radius:50%;place-items:center;font-size:17px;display:grid;transform:translate(-10px)}
.dental-template__reasons button[aria-selected=true] .dental-template__reason-arrow{opacity:1;background:var(--dc-accent);color:var(--dc-on-accent);transform:none}
.dental-template__answer{border-radius:var(--dc-radius);background:var(--dc-card);border:1px solid var(--dc-line);position:sticky;top:104px;overflow:hidden}
.dental-template__answer-photos{aspect-ratio:16/10;background:var(--dc-panel);position:relative;overflow:hidden}
.dental-template__answer-photos img{object-fit:cover;opacity:0;width:100%;height:100%;transition:opacity .7s var(--dc-ease), transform 1.2s var(--dc-ease);position:absolute;inset:0;transform:scale(1.06)}
.dental-template__answer-photos img[data-on]{opacity:1;transform:none}
.dental-template__answer-body{animation:dc-rise .7s var(--dc-ease) both;justify-items:start;gap:16px;padding:clamp(24px,2.6cqi,44px);display:grid}
.dental-template__answer-body h3{font-family:var(--dc-display);letter-spacing:-.03em;font-size:clamp(28px,2.6cqi,44px);line-height:1.08}
.dental-template__answer-body>p{max-width:48ch;color:var(--dc-muted);font-size:16.5px}
.dental-template__answer-body dl{border-block:1px solid var(--dc-line);grid-template-columns:repeat(3,minmax(0,1fr));width:100%;margin:6px 0 10px;display:grid}
.dental-template__answer-body dl>div{padding:16px 16px 16px 0}
.dental-template__answer-body dl>div+div{border-left:1px solid var(--dc-line);padding-left:16px}
.dental-template__answer-body dt{color:var(--dc-muted);font-size:12.5px}
.dental-template__answer-body dd{font-family:var(--dc-display);letter-spacing:-.02em;margin:4px 0 0;font-size:clamp(18px,1.6cqi,24px)}
.dental-template__studio-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5cqi,110px);display:grid}
.dental-template__studio-pin{border-radius:var(--dc-radius);background:var(--dc-panel);height:clamp(360px,36cqi,700px);position:sticky;top:104px;overflow:hidden}
.dental-template__studio-pin img{object-fit:cover;opacity:0;width:100%;height:100%;transition:opacity .8s var(--dc-ease), transform 1.6s var(--dc-ease);position:absolute;inset:0;transform:scale(1.08)}
.dental-template__studio-pin img[data-on]{opacity:1;transform:none}
.dental-template__studio-count{background:color-mix(in srgb, var(--dc-card) 86%, transparent);backdrop-filter:blur(10px);font-variant-numeric:tabular-nums;color:var(--dc-fg);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;position:absolute;bottom:18px;left:18px}
.dental-template__comforts li{border-top:1px solid var(--dc-line);opacity:.3;min-height:clamp(280px,30cqi,480px);transition:opacity .6s var(--dc-ease);flex-direction:column;justify-content:center;gap:14px;display:flex}
.dental-template__comforts li[data-on]{opacity:1}
.dental-template__comfort-photo{display:none!important}
.dental-template__comfort-no{letter-spacing:.1em;color:var(--dc-accent-ink);font-size:13px;font-weight:600}
.dental-template__comforts h3{font-family:var(--dc-display);letter-spacing:-.035em;font-size:clamp(30px,3.2cqi,58px);line-height:1.05}
.dental-template__comforts p{max-width:40ch;color:var(--dc-muted);font-size:clamp(16px,1.2cqi,19px)}
.dental-template__shade{border-radius:calc(var(--dc-radius) * 1.3);background:var(--dc-panel);grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);align-items:stretch;gap:clamp(28px,4cqi,80px);padding:clamp(24px,4.4cqi,84px);display:grid}
.dental-template__shade-copy{align-content:start;gap:22px;display:grid}
.dental-template__shade-text{max-width:44ch;color:var(--dc-muted);font-size:17px}
.dental-template__swatches,.dental-template__days,.dental-template__times{border:0;min-width:0}
.dental-template__swatches legend,.dental-template__days legend,.dental-template__times legend,.dental-template__range>span,.dental-template__field>span{width:100%;color:var(--dc-muted);justify-content:space-between;align-items:center;margin-bottom:10px;font-size:13px;font-weight:600;display:flex}
.dental-template__swatches>div{grid-template-columns:repeat(8,minmax(0,1fr));gap:8px;display:grid}
.dental-template__swatches button{aspect-ratio:3/4;background:var(--dc-swatch);color:#5b4a2e;transition:transform .35s var(--dc-ease), box-shadow .35s;border:1px solid #1410081a;border-radius:10px 10px 45% 45%;place-items:end center;padding-bottom:8px;font-size:11.5px;font-weight:600;display:grid}
.dental-template__swatches button:hover{transform:translateY(-3px)}
.dental-template__swatches button[aria-pressed=true]{box-shadow:0 0 0 2px var(--dc-panel), 0 0 0 4px var(--dc-accent);transform:translateY(-5px)}
.dental-template__range{display:block}
.dental-template__range output{font-family:var(--dc-display);color:var(--dc-fg);font-size:22px}
.dental-template__range input{-webkit-appearance:none;appearance:none;background:var(--cg-decoration, linear-gradient(90deg, var(--dc-accent) var(--dc-fill,50%), var(--dc-line-strong) var(--dc-fill,50%)));cursor:pointer;border-radius:999px;width:100%;height:6px}
.dental-template__range input::-webkit-slider-thumb{-webkit-appearance:none;background:var(--dc-card);border:2px solid var(--dc-accent);border-radius:50%;width:28px;height:28px;box-shadow:0 6px 16px -6px #050a1480}
.dental-template__range input::-moz-range-thumb{background:var(--dc-card);border:2px solid var(--dc-accent);border-radius:50%;width:24px;height:24px}
.dental-template__shade-view{border-radius:var(--dc-radius);background:var(--dc-stage);color:#f2f4f8;align-content:center;justify-items:center;gap:clamp(20px,2.6cqi,40px);padding:clamp(28px,4cqi,72px) clamp(20px,3cqi,56px);display:grid}
.dental-template__teeth{width:min(100%,520px);overflow:visible}
.dental-template__gum{fill:#d4908e}
.dental-template__edge{fill:none;stroke:#96afc833;stroke-width:6px;stroke-linecap:round}
.dental-template__tooth{stroke:#281c0a2e;stroke-width:1px;transition:fill .7s var(--dc-ease)}
.dental-template__shine{fill:none;stroke:#fff9;stroke-width:3.5px;stroke-linecap:round}
.dental-template__shade-result{text-align:center;justify-items:center;gap:6px;display:grid}
.dental-template__shade-names{font-family:var(--dc-display);letter-spacing:-.03em;align-items:baseline;gap:16px;font-size:clamp(36px,4.2cqi,76px);line-height:1;display:flex}
.dental-template__shade-names span{color:#f2f4f873}
.dental-template__shade-result>p:last-child{color:#f2f4f8b3;font-size:15px}
.dental-template__facts{margin:var(--dc-space) var(--dc-pad) 0;border-block:1px solid var(--dc-line);grid-template-columns:repeat(4,minmax(0,1fr));display:grid}
.dental-template__facts>div{align-content:space-between;gap:18px;min-height:clamp(170px,15cqi,260px);padding:clamp(22px,2.4cqi,40px) clamp(16px,2cqi,34px);display:grid}
.dental-template__facts>div+div{border-left:1px solid var(--dc-line)}
.dental-template__fact{font-family:var(--dc-display);letter-spacing:-.045em;font-variant-numeric:tabular-nums;font-size:clamp(48px,5.6cqi,108px);font-weight:300;line-height:1}
.dental-template__fact-label{max-width:24ch;color:var(--dc-muted);font-size:15px}
.dental-template__team{grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(14px,1.6cqi,28px);display:grid}
.dental-template__team figure{gap:16px;display:grid}
.dental-template__portrait{aspect-ratio:4/5;border-radius:var(--dc-radius);background:var(--dc-panel);overflow:hidden}
.dental-template__portrait img{object-fit:cover;filter:grayscale()contrast(1.04);width:100%;height:100%;transition:filter .8s var(--dc-ease), transform 1.2s var(--dc-ease);transform:scale(1.02)}
.dental-template__team li:hover .dental-template__portrait img{filter:none;transform:scale(1.06)}
.dental-template__team figcaption{gap:2px;display:grid}
.dental-template__team strong{font-family:var(--dc-display);letter-spacing:-.02em;font-size:clamp(21px,1.7cqi,28px);font-weight:500}
.dental-template__team figcaption span{color:var(--dc-muted);font-size:15px}
.dental-template__team figcaption em{margin-top:8px;font-size:14px}
.dental-template__fees-grid{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:start;gap:clamp(24px,4cqi,80px);display:grid}
.dental-template__toggle{background:var(--dc-panel);border-radius:999px;gap:4px;margin-bottom:18px;padding:4px;display:inline-flex}
.dental-template__toggle button{color:var(--dc-muted);border-radius:999px;padding:10px 18px;font-size:14px;font-weight:600;transition:background .35s,color .35s}
.dental-template__toggle button[aria-pressed=true]{background:var(--dc-fg);color:var(--dc-bg)}
.dental-template__fee-table ul{border-top:1px solid var(--dc-line);margin-bottom:16px}
.dental-template__fee-table li{border-bottom:1px solid var(--dc-line);align-items:baseline;gap:12px;padding:clamp(15px,1.5cqi,22px) 0;display:flex}
.dental-template__fee-table li>span:first-child{font-family:var(--dc-display);letter-spacing:-.02em;font-size:clamp(18px,1.6cqi,26px)}
.dental-template__fee-dots{border-bottom:1px dotted var(--dc-line-strong);flex:1;min-width:20px;transform:translateY(-5px)}
.dental-template__fee-table s{color:var(--dc-faint);font-size:14px}
.dental-template__fee-table strong{font-family:var(--dc-display);letter-spacing:-.02em;font-variant-numeric:tabular-nums;font-size:clamp(18px,1.6cqi,26px);font-weight:500}
.dental-template__fee-table strong[data-free]{color:var(--dc-accent-ink)}
.dental-template__plan{border-radius:var(--dc-radius);background:var(--dc-accent);color:var(--dc-on-accent);gap:20px;padding:clamp(26px,3cqi,48px);display:grid}
.dental-template__plan-name{letter-spacing:.14em;text-transform:uppercase;opacity:.8;font-size:13px;font-weight:600}
.dental-template__plan-price{align-items:baseline;gap:10px;display:flex}
.dental-template__plan-price strong{font-family:var(--dc-display);letter-spacing:-.05em;font-size:clamp(64px,7cqi,128px);font-weight:300;line-height:.95}
.dental-template__plan ul{border-top:1px solid color-mix(in srgb, currentColor 25%, transparent);gap:10px;padding-top:18px;display:grid}
.dental-template__plan li{gap:12px;font-size:16px;display:flex}
.dental-template__plan li:before{content:"";border-bottom:2px solid;border-left:2px solid;flex:none;width:14px;height:8px;margin-top:7px;transform:rotate(-45deg)}
.dental-template__plan-cta{background:var(--dc-on-accent);color:var(--dc-accent);transition:transform .4s var(--dc-ease);border-radius:999px;justify-self:start;padding:13px 20px;font-size:14.5px;font-weight:600}
.dental-template__plan-cta:hover{transform:translateY(-2px)}
.dental-template__reviews{grid-template-columns:minmax(0,.8fr) minmax(0,1.6fr);align-items:start;gap:clamp(32px,5cqi,110px);display:grid}
.dental-template__score{gap:14px;display:grid}
.dental-template__score-big{font-family:var(--dc-display);letter-spacing:-.06em;font-size:clamp(120px,15cqi,290px);font-weight:300;line-height:.88}
.dental-template__score-note{color:var(--dc-muted)}
.dental-template__bars{gap:8px;max-width:380px;margin-top:12px;display:grid}
.dental-template__bars li{color:var(--dc-muted);font-variant-numeric:tabular-nums;grid-template-columns:54px 1fr 40px;align-items:center;gap:12px;font-size:13px;display:grid}
.dental-template__bars li span:last-child{text-align:right}
.dental-template__bar{background:var(--dc-line);border-radius:999px;height:6px;overflow:hidden}
.dental-template__bar i{height:100%;width:var(--dc-w);border-radius:inherit;background:var(--dc-accent);transform-origin:0;transition:transform 1.4s var(--dc-ease) .3s;display:block;transform:scaleX(0)}
.dental-template__score[data-shown] .dental-template__bar i{transform:none}
.dental-template__quotes{grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(14px,1.6cqi,28px);display:grid}
.dental-template__quotes li{border-radius:var(--dc-radius);background:var(--dc-card);border:1px solid var(--dc-line);align-content:space-between;gap:28px;padding:clamp(24px,2.6cqi,44px);display:grid}
.dental-template__quotes li:first-child{grid-column:1/-1}
.dental-template__quotes blockquote p{font-family:var(--dc-display);letter-spacing:-.02em;font-size:clamp(20px,1.8cqi,30px);line-height:1.3}
.dental-template__quotes li:first-child blockquote p{font-size:clamp(24px,2.6cqi,44px);line-height:1.18}
.dental-template__who{color:var(--dc-muted);align-items:center;gap:14px;font-size:14px;line-height:1.4;display:flex}
.dental-template__who strong{color:var(--dc-fg)}
.dental-template__who img,.dental-template__who>span{object-fit:cover;background:var(--dc-panel);border-radius:50%;flex:none;width:46px;height:46px}
.dental-template__who>span{background:var(--dc-accent);color:var(--dc-on-accent);font-family:var(--dc-display);place-items:center;font-size:20px;display:grid}
.dental-template__visit{scroll-margin-top:80px}
.dental-template__visit-grid{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start;gap:clamp(24px,4cqi,80px);display:grid}
.dental-template__book{border-radius:calc(var(--dc-radius) * 1.2);background:var(--dc-panel);padding:clamp(22px,3cqi,48px)}
.dental-template__book form{gap:26px;display:grid}
.dental-template__field{min-width:0;display:block}
.dental-template__field select,.dental-template__field input{border:1px solid var(--dc-line);background:var(--dc-card);border-radius:14px;outline:none;width:100%;padding:15px 16px;font-size:16px;transition:border-color .3s}
.dental-template__field select{-webkit-appearance:none;appearance:none;background-image:var(--cg-decoration, linear-gradient(45deg,#0000 50%,currentColor 50%)),var(--cg-decoration, linear-gradient(135deg,currentColor 50%,#0000 50%));background-position:calc(100% - 22px) 52%,calc(100% - 16px) 52%;background-repeat:no-repeat;background-size:6px 6px;padding-right:44px}
.dental-template__field select:focus,.dental-template__field input:focus{border-color:var(--dc-accent-ink)}
.dental-template__field input::placeholder{color:var(--dc-faint)}
.dental-template__days>div{scroll-snap-type:x mandatory;scrollbar-width:none;gap:8px;padding:2px 2px 8px;display:flex;overflow-x:auto;-webkit-mask-image:linear-gradient(90deg,#000 85%,#0000);mask-image:linear-gradient(90deg,#000 85%,#0000)}
.dental-template__days>div::-webkit-scrollbar{display:none}
.dental-template__days button,.dental-template__day-ghost{border:1px solid var(--dc-line);background:var(--dc-card);scroll-snap-align:start;border-radius:18px;flex:none;justify-items:center;gap:2px;width:78px;padding:12px 6px;transition:background .3s,color .3s,border-color .3s;display:grid}
.dental-template__day-ghost{opacity:.6;height:88px}
.dental-template__days button span{color:var(--dc-muted);font-size:12px;font-weight:600}
.dental-template__days button strong{font-family:var(--dc-display);font-size:26px;font-weight:500;line-height:1.1}
.dental-template__days button:hover{border-color:var(--dc-line-strong)}
.dental-template__days button[aria-pressed=true]{background:var(--dc-fg);border-color:var(--dc-fg);color:var(--dc-bg)}
.dental-template__days button[aria-pressed=true] span{color:color-mix(in srgb, var(--dc-bg) 70%, transparent)}
.dental-template__times>div{grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;min-height:48px;display:grid}
.dental-template__times button{border:1px solid var(--dc-line);background:var(--dc-card);font-variant-numeric:tabular-nums;border-radius:999px;padding:12px 8px;font-size:14.5px;font-weight:600;transition:background .3s,color .3s,border-color .3s}
.dental-template__times button:hover:not(:disabled){border-color:var(--dc-accent-ink)}
.dental-template__times button:disabled{color:var(--dc-faint);cursor:not-allowed;background:0 0;text-decoration:line-through}
.dental-template__times button[aria-pressed=true]{background:var(--dc-accent);border-color:var(--dc-accent);color:var(--dc-on-accent)}
.dental-template__pair{grid-template-columns:1fr 1fr;gap:14px;display:grid}
.dental-template__submit{width:100%;padding-block:18px;font-size:16px}
.dental-template__done{animation:dc-rise .7s var(--dc-ease) both;justify-items:start;gap:14px;padding:clamp(10px,2cqi,30px) 0;display:grid}
.dental-template__done .dental-template__mark{width:56px;height:56px}
.dental-template__done h3{font-family:var(--dc-display);letter-spacing:-.035em;font-size:clamp(34px,3.6cqi,60px);line-height:1.05}
.dental-template__done>p:first-of-type{font-size:18px}
.dental-template__info{gap:0;display:grid}
.dental-template__info-block{border-top:1px solid var(--dc-line);gap:12px;padding:24px 0;font-size:17px;display:grid}
.dental-template__info-block:first-child{border-top:0;padding-top:0}
.dental-template__info-label{justify-content:space-between}
.dental-template__hours{gap:2px;font-size:15.5px;display:grid}
.dental-template__hours li{color:var(--dc-muted);border-radius:10px;justify-content:space-between;gap:16px;margin-inline:-12px;padding:6px 12px;display:flex}
.dental-template__hours li[data-today]{background:var(--dc-panel);color:var(--dc-fg);font-weight:600}
.dental-template__emergency{border-radius:var(--dc-radius);background:var(--dc-stage);color:#f2f4f8;transition:transform .4s var(--dc-ease);gap:4px;margin-top:8px;padding:clamp(22px,2.4cqi,34px);display:grid}
.dental-template__emergency:hover{transform:translateY(-3px)}
.dental-template__emergency span{color:#f2f4f8ad;font-size:14px}
.dental-template__emergency strong{font-family:var(--dc-display);letter-spacing:-.03em;font-size:clamp(26px,2.6cqi,40px);font-weight:400}
.dental-template__faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);align-items:start;gap:clamp(28px,5cqi,110px);display:grid}
.dental-template__faq-list{border-top:1px solid var(--dc-line)}
.dental-template__faq details{border-bottom:1px solid var(--dc-line)}
.dental-template__faq summary{font-family:var(--dc-display);letter-spacing:-.025em;cursor:pointer;justify-content:space-between;align-items:center;gap:24px;padding:clamp(18px,1.8cqi,28px) 0;font-size:clamp(20px,1.9cqi,32px);line-height:1.2;list-style:none;display:flex}
.dental-template__faq summary::-webkit-details-marker{display:none}
.dental-template__faq summary span{border:1px solid var(--dc-line-strong);width:38px;height:38px;transition:transform .5s var(--dc-ease), background .3s;border-radius:50%;flex:none;position:relative}
.dental-template__faq summary span:before,.dental-template__faq summary span:after{content:"";background:currentColor;width:12px;height:1.6px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}
.dental-template__faq summary span:after{transform:translate(-50%,-50%)rotate(90deg)}
.dental-template__faq details[open] summary span{background:var(--dc-accent);border-color:var(--dc-accent);color:var(--dc-on-accent);transform:rotate(45deg)}
.dental-template__faq details p{max-width:62ch;color:var(--dc-muted);padding-bottom:26px;font-size:17px}
.dental-template__footer{margin-top:var(--dc-space);padding:clamp(56px, 7cqi, 120px) var(--dc-pad) 28px;background:var(--dc-stage);color:#eef1f6;border-radius:calc(var(--dc-radius) * 1.4) calc(var(--dc-radius) * 1.4) 0 0;--dc-line: #eef1f624;--dc-muted: #eef1f69e}
.dental-template__footer em{color:color-mix(in srgb, var(--dc-accent) 55%, #fff)}
.dental-template__cta{flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:28px;padding-bottom:clamp(48px,6cqi,100px);display:flex}
.dental-template__cta h2{font-family:var(--dc-display);letter-spacing:-.025em;padding-bottom:.06em;font-size:clamp(48px,8cqi,164px);line-height:1}
.dental-template__footer-cols{border-top:1px solid var(--dc-line);grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;padding-top:32px;font-size:15.5px;display:grid}
.dental-template__footer-cols>div{align-content:start;gap:12px;display:grid}
.dental-template__footer-cols ul{gap:4px;display:grid}
.dental-template__footer-cols a{color:#eef1f6db;transition:color .3s}
.dental-template__footer-cols a:hover{color:#fff}
.dental-template__wordmark{width:100%;height:auto;margin-top:clamp(48px,6cqi,110px);overflow:visible}
.dental-template__wordmark text{font-family:var(--dc-display);letter-spacing:-.025em;fill:color-mix(in srgb, var(--dc-accent) 55%, #fff);font-size:100px;font-weight:500}
.dental-template__legal{color:var(--dc-muted);flex-wrap:wrap;justify-content:space-between;gap:10px 24px;margin-top:26px;font-size:13px;display:flex}
@container (width<=1180px){.dental-template__nav-links{display:none}
.dental-template__burger{display:block}
.dental-template__hero-foot{grid-template-columns:minmax(0,1fr) auto}
.dental-template__proof{grid-column:1/-1;justify-content:flex-start}
.dental-template__team{grid-template-columns:repeat(2,minmax(0,1fr))}
.dental-template__reviews{grid-template-columns:1fr}}
@container (width<=900px){.dental-template__hero-foot,.dental-template__finder-grid,.dental-template__fees-grid,.dental-template__visit-grid,.dental-template__faq,.dental-template__shade{grid-template-columns:minmax(0,1fr)}
.dental-template__hero-frame{aspect-ratio:4/3.6}
.dental-template__answer{position:relative;top:0}
.dental-template__studio-grid{grid-template-columns:minmax(0,1fr)}
.dental-template__studio-pin{display:none}
.dental-template__comforts{gap:48px;display:grid}
.dental-template__comforts li{opacity:1;border-top:0;min-height:0;padding-top:0}
.dental-template__comfort-photo{aspect-ratio:4/3;object-fit:cover;border-radius:var(--dc-radius);background:var(--dc-panel);width:100%;margin-bottom:6px;display:block!important}
.dental-template__facts{grid-template-columns:repeat(2,minmax(0,1fr))}
.dental-template__facts>div:nth-child(3){border-left:0}
.dental-template__facts>div:nth-child(n+3){border-top:1px solid var(--dc-line)}
.dental-template__footer-cols{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (width<=720px){.dental-template__status{display:none}
.dental-template__sheet-foot span,.dental-template__info-label .dental-template__status{display:inline-flex}
.dental-template__quotes{grid-template-columns:minmax(0,1fr)}
.dental-template__team{scroll-snap-type:x mandatory;margin-inline:calc(var(--dc-pad) * -1);padding-inline:var(--dc-pad);scroll-padding-inline:var(--dc-pad);scrollbar-width:none;display:flex;overflow-x:auto}
.dental-template__team li{scroll-snap-align:start;flex:none;width:72%}
.dental-template__portrait img{filter:none}
.dental-template__swatches>div{grid-template-columns:repeat(8,minmax(0,1fr));gap:5px}
.dental-template__swatches button{padding-bottom:5px;font-size:10px}
.dental-template__pair,.dental-template__answer-body dl{grid-template-columns:minmax(0,1fr)}
.dental-template__answer-body dl>div+div{border-left:0;border-top:1px solid var(--dc-line);padding-left:0}
.dental-template__answer-body dl>div{justify-content:space-between;align-items:baseline;padding:12px 0;display:flex}
.dental-template__answer-body dd{margin:0}
.dental-template__ticker{flex-direction:column;align-items:stretch;gap:14px}}
@container (width<=520px){.dental-template__nav{padding-top:10px}
.dental-template__nav-cta{display:none}
.dental-template__nav-pill{padding-left:16px}
.dental-template__hero-frame{aspect-ratio:4/4.6}
.dental-template__slot{left:calc(var(--dc-pad) + 12px);right:calc(var(--dc-pad) + 12px);padding:14px 14px 14px 18px;bottom:12px}
.dental-template__actions>*{flex:auto}
.dental-template__fee-table li{flex-wrap:wrap}
.dental-template__fee-dots{display:none}
.dental-template__fee-table li>span:first-child{flex:60%}
.dental-template__footer-cols{grid-template-columns:minmax(0,1fr)}
.dental-template__cta .dental-template__button--big{width:100%}}
@media (prefers-reduced-motion:reduce){.dental-template *,.dental-template :before,.dental-template :after{transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}
.dental-template [data-reveal]{opacity:1;transform:none}
.dental-template__ticker ul{animation:none}}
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
 * DentalClinicTemplate — a whole site for a dental clinic, set up like a calm
 * modern studio in porcelain white and cobalt, with sections made only for
 * it: a floating pill navbar that knows if the clinic is open, a big type
 * hero whose photo widens to the full page as you scroll, a ticker of
 * insurers, a "what brings you in?" treatment finder, a pinned story about
 * the rooms, a whitening shade guide you can play with, numbers that count
 * up, the team, fees with a membership toggle, reviews, a booking card with
 * real days and free times, questions and answers, and a footer whose
 * wordmark fills the full width. Change the words and photos right here.
 * Dark or light theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Funnel Display and Funnel Sans from Google Fonts (set fonts={false}
 * to load your own).
 */

const PHOTO = {
  hero: '1777331903190-341a3dd0441b',
  chair: '1728342057953-94bfad8f0e7e',
  room: '1629909613654-28e377c37b09',
  plant: '1603472218083-7a8eb036e840',
  lounge: '1637665759389-41818b867562',
  mirror: '1698749778813-ad5f2814e50f',
  tools: '1606811856475-5e6fcdc6e509',
  implant: '1771442873035-474765b40ac6',
  aligner: '1777793636393-a0fec488f3fb',
  smile: '1654373535457-383a0a4d00f9',
  checkup: '1663755489920-5e09f66d011a',
  child: '1631051103633-24959376b92d',
  mei: '1758600587683-d86675a2f6e9',
  daniel: '1758691463582-11aea602cd4a',
  arjun: '1612349317150-e413f6a5b16d',
  clara: '1559839734-2b71ea197ec2',
  hannah: '1489278353717-f64c6ee8a4d2',
  amara: '1684607632599-748b1792a116',
};

const WIDTHS = [480, 800, 1200, 1800, 2400];

/** One Unsplash photo at a given width (and an optional height for a fixed crop). */
function photo(id, w, h) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=78&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;
}
function srcSet(id, max = 2400) {
  return WIDTHS.filter((w) => w <= max)
    .map((w) => \`\${photo(id, w)} \${w}w\`)
    .join(', ');
}

const PHONE = '+1 (604) 555-0142';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;
const ZONE = 'America/Vancouver';
const STREET = '1180 Marine Drive, second floor';
const CITY = 'North Vancouver, BC V7P 1S8';

const NAV = [
  { label: 'Treatments', href: '#dc-treatments' },
  { label: 'The studio', href: '#dc-studio' },
  { label: 'Team', href: '#dc-team' },
  { label: 'Fees', href: '#dc-fees' },
  { label: 'Visit', href: '#dc-visit' },
];

/** Opening hours in minutes from midnight, Sunday first. null is closed. */
const HOURS = [null, [480, 1140], [480, 1140], [480, 1140], [480, 1140], [480, 1020], [540, 900]];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const INSURERS = [
  'Pacific Blue Cross',
  'Sun Life',
  'Manulife',
  'Canada Life',
  'Green Shield',
  'Desjardins',
  'Great-West',
  'Equitable',
];

const REASONS = [
  {
    key: 'checkup',
    label: 'A check-up',
    title: 'Check-up and clean',
    text: 'A full exam, a gentle clean with our hygienist and photos of every tooth, so you see exactly what we see.',
    time: '50 min',
    price: '$145',
    plan: 'Included',
    photo: PHOTO.checkup,
    alt: 'A dentist in blue gloves checking a smiling man’s teeth in a bright room',
  },
  {
    key: 'pain',
    label: 'A toothache',
    title: 'Same-day emergency visit',
    text: 'Call before 11 and we will see you today. We find the cause, stop the pain and talk you through every option first.',
    time: '30 min',
    price: '$95',
    plan: '$0',
    photo: PHOTO.tools,
    alt: 'A dental mirror and a probe resting on a white surface',
  },
  {
    key: 'whiter',
    label: 'Whiter teeth',
    title: 'Whitening, made to measure',
    text: 'Custom trays you wear at home and one visit to check the shade. Most people go six to eight shades lighter.',
    time: '2 visits',
    price: '$420',
    plan: '$336',
    photo: PHOTO.smile,
    alt: 'A close-up of a smile with even, white teeth',
  },
  {
    key: 'straighter',
    label: 'Straighter teeth',
    title: 'Clear aligners',
    text: 'A 3D scan instead of moulds, a preview of your new smile before you start, and aligners almost nobody notices.',
    time: '6 to 14 months',
    price: 'from $3,200',
    plan: 'from $2,880',
    photo: PHOTO.aligner,
    alt: 'A woman pressing a clear aligner onto her upper teeth',
  },
  {
    key: 'missing',
    label: 'A missing tooth',
    title: 'Implants and crowns',
    text: 'A titanium root and a porcelain crown, shaped in our own lab and matched to the teeth around it.',
    time: '3 visits',
    price: 'from $3,900',
    plan: 'from $3,510',
    photo: PHOTO.implant,
    alt: 'A gloved hand holding a dental implant with its porcelain crown',
  },
  {
    key: 'child',
    label: 'My child’s visit',
    title: 'Dentistry for children',
    text: 'A ride up and down in the chair, a count of every tooth and a sticker on the way out. Under fives come free.',
    time: '30 min',
    price: '$70',
    plan: 'Included',
    photo: PHOTO.child,
    alt: 'A smiling boy giving a thumbs up from the dental chair',
  },
  {
    key: 'nervous',
    label: 'I’m nervous',
    title: 'Calm care, at your pace',
    text: 'A longer first visit with no treatment at all, just a chat. Lift a hand and we stop. Gentle sedation if you would like it.',
    time: '45 min',
    price: 'Free',
    plan: 'Free',
    photo: PHOTO.plant,
    alt: 'A quiet corner with a leather chair and a tall green plant',
  },
];

const COMFORTS = [
  {
    title: 'Rooms with windows',
    text: 'Every treatment room looks out over trees, not a wall. Daylight is calmer, and it helps us match the shade of a crown.',
    photo: PHOTO.chair,
    alt: 'A white dental chair in a bright room with a tall window',
  },
  {
    title: 'A lounge, not a waiting room',
    text: 'Fresh coffee, soft chairs and no television. Most people wait less than five minutes, but you will not mind if you do.',
    photo: PHOTO.lounge,
    alt: 'Two pale blue armchairs and a potted plant against a soft blue wall',
  },
  {
    title: 'Lift a hand and we stop',
    text: 'We agree a signal before we begin. Raise your hand and everything pauses, no questions asked, for as long as you need.',
    photo: PHOTO.room,
    alt: 'A tidy treatment room with a dental chair and white cabinets',
  },
  {
    title: 'Numbing that does not sting',
    text: 'A cool gel first, then a slow, warmed anaesthetic. Most patients tell us they never felt the needle at all.',
    photo: PHOTO.mirror,
    alt: 'A dental mirror held up in front of a softly blurred dental chair',
  },
];

/** The classic shade guide, lightest first. */
const SHADES = [
  { name: 'B1', hex: '#f4efe2' },
  { name: 'A1', hex: '#f0e7d3' },
  { name: 'B2', hex: '#ece0c7' },
  { name: 'D2', hex: '#e8ddca' },
  { name: 'A2', hex: '#e9d9bb' },
  { name: 'C1', hex: '#e5dac6' },
  { name: 'C2', hex: '#dfd1b5' },
  { name: 'D4', hex: '#ddcca9' },
  { name: 'A3', hex: '#e1c99f' },
  { name: 'D3', hex: '#dacaad' },
  { name: 'B3', hex: '#dfc495' },
  { name: 'A3.5', hex: '#d8bb8d' },
  { name: 'B4', hex: '#d6b683' },
  { name: 'C3', hex: '#cfbd9b' },
  { name: 'A4', hex: '#ccae7f' },
  { name: 'C4', hex: '#c2a984' },
];

/** Six front teeth along a gentle smile line: x, width, height, drop. */
// Six upper front teeth: canine, lateral, central, central, lateral, canine.
// x and w place each tooth, b is the biting edge, gum is the top of the gum arch over it.
const TEETH = [
  { x: 14, w: 54, b: 128, gum: 30, canine: true },
  { x: 72, w: 56, b: 126, gum: 37, canine: false },
  { x: 132, w: 68, b: 146, gum: 31, canine: false },
  { x: 204, w: 68, b: 146, gum: 31, canine: false },
  { x: 276, w: 56, b: 126, gum: 37, canine: false },
  { x: 336, w: 54, b: 128, gum: 30, canine: true },
];

const FACTS = [
  { value: 18, decimals: 0, suffix: '', label: 'Years on Marine Drive' },
  { value: 12400, decimals: 0, suffix: '+', label: 'Patients who call us their dentist' },
  { value: 4.9, decimals: 1, suffix: '', label: 'Average from 1,240 reviews' },
  { value: 97, decimals: 0, suffix: '%', label: 'Seen the same day they called in pain' },
];

const TEAM = [
  { name: 'Dr Mei Tan', role: 'Principal dentist', good: 'Nervous patients and second opinions', photo: PHOTO.mei },
  { name: 'Dr Daniel Reyes', role: 'Implant dentist', good: 'Implants, crowns and bridges', photo: PHOTO.daniel },
  { name: 'Dr Arjun Mehta', role: 'Orthodontist', good: 'Clear aligners for grown-ups', photo: PHOTO.arjun },
  { name: 'Clara Novak', role: 'Hygienist', good: 'Deep cleans and fresh starts', photo: PHOTO.clara },
];

const FEES = [
  { name: 'New patient exam and X-rays', price: 145, plan: 0 },
  { name: 'Hygienist clean', price: 120, plan: 0 },
  { name: 'Emergency visit', price: 95, plan: 0 },
  { name: 'White filling', price: 180, plan: 162 },
  { name: 'Whitening, home kit', price: 420, plan: 336 },
  { name: 'Porcelain crown', price: 1350, plan: 1215 },
];

const PLAN = {
  name: 'Studio Plan',
  price: 24,
  items: [
    'Two check-ups and cleans a year',
    'All X-rays and emergency visits',
    '10% off treatment, 20% off whitening',
    'Cancel any month, no forms',
  ],
};

const STARS = [
  { stars: 5, share: 91 },
  { stars: 4, share: 7 },
  { stars: 3, share: 1 },
  { stars: 2, share: 1 },
  { stars: 1, share: 0 },
];

const REVIEWS = [
  {
    text: 'I had not been to a dentist in eleven years. Dr Tan spent the first visit just talking, and I booked my clean on the way out.',
    name: 'Hannah W.',
    meta: 'Patient since 2023',
    photo: PHOTO.hannah,
  },
  {
    text: 'Clear prices before anything started and a room with a view of the trees. My kids now ask when they can go back.',
    name: 'Amara O.',
    meta: 'Family plan',
    photo: PHOTO.amara,
  },
  {
    text: 'Called at 8 with a cracked molar, sat in the chair at 10:20 and was back at work by lunch. Calm, quick and kind.',
    name: 'Ravi S.',
    meta: 'Emergency visit',
    photo: '',
  },
];

const FAQ = [
  {
    q: 'Do you take new patients?',
    a: 'Yes, every week. Book online or call, and we will find you a first visit within seven days, usually sooner.',
  },
  {
    q: 'Do you bill my insurance directly?',
    a: 'We send the claim for you with most plans, so you only pay your share on the day. Bring your plan card to the first visit.',
  },
  {
    q: 'I am very nervous. What happens first?',
    a: 'A free 45 minute visit with no treatment. We talk, show you the room and agree a stop signal. You decide what happens next.',
  },
  {
    q: 'How much does a check-up cost?',
    a: 'A new patient exam with X-rays is $145, and a clean with our hygienist is $120. Both are included in the Studio Plan.',
  },
  {
    q: 'Can I come in the evening?',
    a: 'We are open until 7 pm Monday to Thursday and on Saturday mornings, so you rarely need to miss work or school.',
  },
];

const SLOTS = ['8:00', '9:10', '10:20', '11:40', '1:30', '2:50', '4:10', '5:30'];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:ital,wght@0,300..800;1,300..800&display=swap';

function useFonts(on) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

/** Dark or light text for a background colour, whichever reads better. */
function textOn(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1], 16);
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.4 ? '#0d1626' : '#ffffff';
}

/** A time of day in minutes, written like "7 pm" or "10:20 am". */
function clock(m) {
  const h = Math.floor(m / 60);
  return \`\${((h + 11) % 12) + 1}\${m % 60 ? \`:\${String(m % 60).padStart(2, '0')}\` : ''} \${h >= 12 ? 'pm' : 'am'}\`;
}

/** Minutes from midnight for a slot like "1:30" (times before 8 are afternoon). */
function slotMinutes(slot) {
  const [h, m] = slot.split(':').map(Number);
  return (h < 8 ? h + 12 : h) * 60 + m;
}
function slotLabel(slot) {
  return clock(slotMinutes(slot));
}

/** The next open days, starting today. */
function openDays(now, count) {
  const days = [];
  for (let i = 0; days.length < count && i < 30; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    if (!HOURS[d.getDay()]) continue;
    days.push({
      key: d.toDateString(),
      offset: i,
      weekday: d.getDay(),
      date: d.getDate(),
      month: d.toLocaleString('en-US', { month: 'short' }),
    });
  }
  return days;
}

/** The times on a day, and whether each one is already booked. */
function daySlots(day, now) {
  const hours = HOURS[day.weekday];
  const nowMin = now.getHours() * 60 + now.getMinutes();
  return SLOTS.filter((s) => hours && slotMinutes(s) >= hours[0] && slotMinutes(s) + 50 <= hours[1]).map((s) => {
    const seed = (day.date * 37 + slotMinutes(s) * 11 + day.weekday * 5) % 7;
    const past = day.offset === 0 && slotMinutes(s) < nowMin + 60;
    return { slot: s, taken: past || seed === 0 || seed === 3 };
  });
}

function dayName(day) {
  if (day.offset === 0) return 'Today';
  if (day.offset === 1) return 'Tomorrow';
  return DAY_NAMES[day.weekday];
}

/** Whether the clinic is open right now, in its own time zone. */
function useClinicClock() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  if (!now) return { now, known: false, open: false, weekday: -1, note: '' };
  const parts = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
    timeZone: ZONE,
  }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t)?.value ?? '';
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const hours = HOURS[weekday];
  const open = !!hours && minutes >= hours[0] && minutes < hours[1];
  const note = open && hours ? \`Open until \${clock(hours[1])}\` : 'Closed now';
  return { now, known: true, open, weekday, note };
}

/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */
function useReveal(root, scrollContainer) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll('[data-reveal]'));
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

/**
 * Writes --dc-p on every [data-scroll] element once per frame: 0 when the
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.
 * Also reports whether the page has scrolled, for the navbar.
 */
function useScrollProgress(root, scrollContainer, onScrolled) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target = scrollContainer?.current ?? window;
    const items = Array.from(el.querySelectorAll('[data-scroll]'));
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
          item.style.setProperty('--dc-p', '1');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--dc-p', Math.min(1, Math.max(0, p)).toFixed(4));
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
function Count({ value, decimals, suffix, scrollContainer }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const resetFrame = requestAnimationFrame(() => setN(0));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let begin = -1;
        const tick = (t) => {
          if (begin < 0) begin = t;
          const p = Math.min(1, Math.max(0, (t - begin) / 1700));
          setN(value * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { root: scrollContainer?.current ?? null, threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(resetFrame);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, scrollContainer]);
  return (
    <span ref={ref}>
      {Math.max(0, n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** A small porcelain tooth for the logo. */
function Mark() {
  return (
    <svg className="dental-template__mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M9.5 4.5c2.6 0 4 1.4 6.5 1.4s3.9-1.4 6.5-1.4c4 0 6 3.2 6 7.2 0 4.6-2.2 7.4-3.2 11.6-.7 2.9-1.3 5.2-3.1 5.2-2.4 0-2.2-6.9-6.2-6.9s-3.8 6.9-6.2 6.9c-1.8 0-2.4-2.3-3.1-5.2-1-4.2-3.2-7-3.2-11.6 0-4 2-7.2 6-7.2Z" />
    </svg>
  );
}

/** A wordmark that fills its row exactly, whatever the name. */
function Wordmark({ text }) {
  const ref = useRef(null);
  const [box, setBox] = useState('0 -80 1000 100');
  useLayoutEffect(() => {
    const fit = () => {
      const b = ref.current?.getBBox();
      if (b && b.width) setBox(\`\${b.x} \${b.y} \${b.width} \${b.height}\`);
    };
    fit();
    document.fonts?.ready.then(fit);
  }, [text]);
  return (
    <svg
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
      className="dental-template__wordmark"
      viewBox={box}
      aria-hidden="true"
    >
      <text ref={ref} x="0" y="0">
        {text}
      </text>
    </svg>
  );
}

/** Six front teeth in one shade. */
function toothPath({ x, w, b, canine }) {
  const top = 10;
  const inset = w * 0.06;
  const left = x + inset;
  const right = x + w - inset;
  if (canine) {
    const mid = x + w / 2;
    return \`M\${x} \${top} H\${x + w} C\${right + 2} \${b - 46} \${right} \${b - 14} \${mid + 9} \${b + 1} Q\${mid} \${b + 8} \${mid - 9} \${b + 1} C\${left} \${b - 14} \${left - 2} \${b - 46} \${x} \${top} Z\`;
  }
  const r = w * 0.3;
  return \`M\${x} \${top} H\${x + w} C\${right + 2} \${b - r * 2} \${right} \${b} \${right - r} \${b} Q\${x + w / 2} \${b + 3} \${left + r} \${b} C\${left} \${b} \${left - 2} \${b - r * 2} \${x} \${top} Z\`;
}

const GUM_TOP = 'M0 46 C2 14 70 0 202 0 C334 0 402 14 404 46';
const TEETH_CLIP = \`\${GUM_TOP} V160 H0 Z\`;

function gumPath() {
  const edge = 46;
  const papilla = 56;
  let d = GUM_TOP;
  for (let i = TEETH.length - 1; i >= 0; i--) {
    const t = TEETH[i];
    const startX = i === TEETH.length - 1 ? 404 : t.x + t.w + 2;
    const endX = i === 0 ? 0 : t.x - 2;
    const startY = i === TEETH.length - 1 ? edge : papilla;
    const endY = i === 0 ? edge : papilla;
    if (i === TEETH.length - 1) d += \` L\${startX} \${startY}\`;
    d += \` Q\${t.x + t.w / 2} \${2 * t.gum - papilla} \${endX} \${endY}\`;
  }
  return \`\${d} Z\`;
}

const GUM = gumPath();

function Teeth({ hex, name }) {
  return (
    <svg
      className="dental-template__teeth"
      viewBox="0 0 404 160"
      role="img"
      aria-label={\`Six front teeth in shade \${name}\`}
    >
      <defs>
        <clipPath id="dental-template-teeth-clip">
          <path d={TEETH_CLIP} />
        </clipPath>
      </defs>
      <g clipPath="url(#dental-template-teeth-clip)">
        {TEETH.map((t, i) => (
          <g key={i}>
            <path className="dental-template__tooth" style={{ fill: hex }} d={toothPath(t)} />
            <path
              className="dental-template__edge"
              d={\`M\${t.x + t.w * 0.2} \${t.b - 16} Q\${t.x + t.w / 2} \${t.b - 8} \${t.x + t.w * 0.8} \${t.b - 16}\`}
            />
            <path
              className="dental-template__shine"
              d={\`M\${t.x + t.w * 0.26} \${t.gum + 26} Q\${t.x + t.w * 0.2} \${(t.gum + t.b) / 2} \${t.x + t.w * 0.3} \${t.b - 26}\`}
            />
          </g>
        ))}
      </g>
      <path className="dental-template__gum" d={GUM} />
    </svg>
  );
}

/** Reads the typed fields of a form: the field name (or its label) and its value. Choices made with buttons are added by the page. */
function readForm(form) {
  const values = {};
  for (const el of Array.from(form?.elements ?? [])) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
      continue;
    // Sliders and unnamed lists hold the page's own numbers and keys. The page adds the readable value itself.
    if (el.type === 'range' || (el instanceof HTMLSelectElement && !el.name)) continue;
    if (el.type === 'radio' || (el instanceof HTMLInputElement && el.type === 'checkbox' && !el.checked)) continue;
    const key =
      el.name ||
      (el.type === 'email'
        ? 'email'
        : (el.labels?.[0]?.querySelector('span')?.textContent ?? el.labels?.[0]?.textContent ?? el.id).trim());
    if (key) values[key] = el.value;
  }
  return values;
}

/**
 * While the phone menu is open Tab stays in it and on its button, Escape closes it and goes back to the button,
 * and the page behind it does not scroll.
 */
function useMenuTrap(root, open, close) {
  const end = useRef(close);
  useEffect(() => {
    end.current = close;
  });
  useEffect(() => {
    if (!open) return;
    const button = root.current?.querySelector('[data-menu-button]');
    const panel = document.getElementById(button?.getAttribute('aria-controls') ?? '');
    if (!button || !panel || !button.getClientRects().length) return;
    const page = document.documentElement;
    const before = page.style.overflow;
    page.style.overflow = 'hidden';
    const key = (e) => {
      if (e.key === 'Escape') {
        end.current();
        button.focus();
      }
      if (e.key !== 'Tab') return;
      const stops = [button, ...panel.querySelectorAll('a[href], button:not(:disabled), input')].filter(
        (el) => el.getClientRects().length,
      );
      const at = stops.indexOf(document.activeElement);
      e.preventDefault();
      stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
    };
    // A link closes the menu, so focus goes on to the section it leads to.
    const follow = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href').slice(1));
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
function PauseButton({ held, onToggle, style = {} }) {
  return (
    <button
      type="button"
      data-cg-pause=""
      aria-label={held ? 'Play animation' : 'Pause animation'}
      style={style}
      onClick={onToggle}
    >
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

/** @param {Record<string, any>} props */
export default function DentalClinicTemplate({
  brand = 'Porcelain',
  email = '',
  theme = 'light',
  decoration = 'default',
  accent = '#2B4BD8',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`hello@\${handle}.example\`;
  const [held, setHeld] = useState(false);
  const root = useRef(null);
  // Forms go to onSubmit. Without it the page says that nothing was sent instead of pretending.
  const [notice, setNotice] = useState('');
  const sending = useRef(false);
  const deliver = async (name, form, chosen, done) => {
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
      const answer = place?.querySelector('[role="status"]');
      if (!answer) return;
      const box = answer.getBoundingClientRect();
      if (box.top < 60 || box.bottom > window.innerHeight)
        answer.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (document.activeElement && document.activeElement !== document.body) return;
      answer.tabIndex = -1;
      answer.style.outline = 'none';
      answer.focus({ preventScroll: true });
    }, 80);
  };

  const booking = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [reason, setReason] = useState(0);
  const [comfort, setComfort] = useState(0);
  const [start, setStart] = useState(8);
  const [days, setDays] = useState(10);
  const [plan, setPlan] = useState(false);
  const [dayKey, setDayKey] = useState('');
  const [slot, setSlot] = useState('');
  const [visitReason, setVisitReason] = useState(REASONS[0].key);
  const [sent, setSent] = useState('');
  const clinic = useClinicClock();
  useFonts(fonts);
  useReveal(root, scrollContainer);
  useScrollProgress(root, scrollContainer, setScrolled);

  // The comfort in the middle of the view is the one shown in the pinned photo.
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const items = Array.from(el.querySelectorAll('[data-comfort]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setComfort(Number(e.target.dataset['comfort']));
        });
      },
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [scrollContainer]);

  const calendar = clinic.now ? openDays(clinic.now, 10) : [];
  const freeDay = calendar.find((d) => clinic.now && daySlots(d, clinic.now).some((s) => !s.taken));
  const activeDay = calendar.find((d) => d.key === dayKey) ?? freeDay;
  const times = activeDay && clinic.now ? daySlots(activeDay, clinic.now) : [];
  const firstSlot = freeDay && clinic.now ? daySlots(freeDay, clinic.now).find((s) => !s.taken) : undefined;
  const firstFree = freeDay && firstSlot ? \`\${dayName(freeDay)}, \${slotLabel(firstSlot.slot)}\` : '';

  const shade = Math.max(0, start - Math.round((days / 14) * 8));
  const lighter = start - shade;
  const picked = REASONS[reason];

  const bookThis = () => {
    setVisitReason(picked.key);
    setSent('');
    booking.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const send = (e) => {
    e.preventDefault();
    if (!activeDay || !slot) return;
    const code =
      brand
        .replace(/[^a-z]/gi, '')
        .slice(0, 2)
        .toUpperCase() || 'DC';
    const day = \`\${dayName(activeDay)} \${activeDay.date} \${activeDay.month}\`;
    const reference = \`\${code}-\${Math.floor(1000 + Math.random() * 9000)}\`;
    void deliver(
      'booking',
      e.currentTarget,
      { reason: visitReason, day, date: String(activeDay.key), time: slotLabel(slot), reference },
      () => setSent(\`\${day}, \${slotLabel(slot)}. Reference \${reference}.\`),
    );
  };

  const style = {
    fontFamily: 'var(--cg-font-body, revert-layer)',
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,
    '--dc-accent': \`var(--cg-accent, \${accent})\`,
    '--dc-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
  };

  return (
    <div ref={root} className={\`dental-template \${className}\`} data-theme={theme} style={style}>
      <style>{STYLES}</style>
      {/* ── Navbar ─────────────────────────────────────────── */}
      <nav
        className="dental-template__nav"
        data-scrolled={scrolled ? '' : undefined}
        data-open={menu ? '' : undefined}
        aria-label="Main"
      >
        <div className="dental-template__nav-pill">
          <a
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            href="#dc-top"
            className="dental-template__brand"
            onClick={() => setMenu(false)}
          >
            <Mark />
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{brand}</span>
          </a>
          <ul className="dental-template__nav-links">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
          <span className="dental-template__status" data-open={clinic.open ? '' : undefined}>
            <i aria-hidden="true" />
            {clinic.known ? clinic.note : 'Mon to Sat'}
          </span>
          <a href="#dc-visit" className="dental-template__nav-cta">
            Book a visit
          </a>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            className="dental-template__burger"
            data-menu-button=""
            aria-expanded={menu}
            aria-controls="dc-sheet"
            onClick={() => setMenu((m) => !m)}
          >
            <span className="dental-template__burger-lines" aria-hidden="true" />
            <span className="dental-template__sr">{menu ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
        <div id="dc-sheet" className="dental-template__sheet">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.href} style={{ '--dc-i': i }}>
                <a href={n.href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="dental-template__sheet-foot">
            <a href={TEL} tabIndex={menu ? 0 : -1}>
              {PHONE}
            </a>
            <span>{clinic.known ? clinic.note : 'Mon to Sat'}</span>
          </div>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────── */}
      <header id="dc-top" className="dental-template__hero">
        <p className="dental-template__eyebrow dental-template__rise" style={{ '--dc-i': 0 }}>
          <span aria-hidden="true" />
          Dental studio in North Vancouver
        </p>
        <h1
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          className="dental-template__title"
        >
          <span className="dental-template__line">
            <span style={{ '--dc-i': 1 }}>Dentistry that feels</span>
          </span>
          <span className="dental-template__line">
            <span style={{ '--dc-i': 2 }}>
              like a{' '}
              <em>
                deep breath.
                <svg
                  className="dental-template__arc"
                  viewBox="0 0 400 40"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M6 8 Q200 44 394 8" />
                </svg>
              </em>
            </span>
          </span>
        </h1>
        <div className="dental-template__hero-foot">
          <p className="dental-template__lede dental-template__rise" style={{ '--dc-i': 3 }}>
            Gentle, unhurried care for the whole family, in bright rooms with a view of the trees. Clear prices before
            we start, and same-day help when it hurts.
          </p>
          <div className="dental-template__actions dental-template__rise" style={{ '--dc-i': 4 }}>
            <a href="#dc-visit" className="dental-template__button">
              Book a visit <span aria-hidden="true">→</span>
            </a>
            <a href={TEL} className="dental-template__ghost">
              Call {PHONE}
            </a>
          </div>
          <div className="dental-template__proof dental-template__rise" style={{ '--dc-i': 5 }}>
            <div className="dental-template__faces" aria-hidden="true">
              {[PHOTO.hannah, PHOTO.amara, PHOTO.mei].map((p) => (
                <img key={p} src={photo(p, 96, 96)} alt="" loading="lazy" />
              ))}
            </div>
            <p>
              <strong>4.9</strong> from 1,240 reviews
              <br />
              <span>New patients welcome this week</span>
            </p>
          </div>
        </div>
        <figure className="dental-template__hero-media" data-scroll>
          <div className="dental-template__hero-frame">
            <img
              src={photo(PHOTO.hero, 1800)}
              srcSet={srcSet(PHOTO.hero)}
              sizes="100vw"
              alt="A dentist in a light shirt chatting with a smiling patient in a bright treatment room"
              fetchPriority="high"
            />
          </div>
          <figcaption className="dental-template__slot">
            <span>Next free visit</span>
            <strong>{firstFree || 'Tomorrow morning'}</strong>
            <a href="#dc-visit">
              Take it <span aria-hidden="true">→</span>
            </a>
          </figcaption>
        </figure>
      </header>

      {/* ── Insurers ticker ────────────────────────────────── */}
      <section className="dental-template__ticker" aria-label="Insurance plans we bill directly">
        <p>We bill your plan directly</p>
        <div className="dental-template__ticker-track">
          <ul style={{ animationPlayState: held ? 'paused' : undefined }}>
            {[...INSURERS, ...INSURERS].map((name, i) => (
              <li key={i} aria-hidden={i >= INSURERS.length ? true : undefined}>
                {name}
              </li>
            ))}
          </ul>
        </div>
        <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />
      </section>

      {/* ── Treatment finder ───────────────────────────────── */}
      <section id="dc-treatments" className="dental-template__section dental-template__finder">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">01 · Treatments</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            What brings you <em>in?</em>
          </h2>
        </div>
        <div className="dental-template__finder-grid">
          <div
            className="dental-template__reasons"
            role="tablist"
            aria-label="Reasons for a visit"
            aria-orientation="vertical"
            data-reveal
          >
            {REASONS.map((r, i) => (
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={r.key}
                type="button"
                role="tab"
                id={\`dc-reason-\${r.key}\`}
                aria-selected={reason === i}
                aria-controls="dc-reason-panel"
                tabIndex={reason === i ? 0 : -1}
                onClick={() => setReason(i)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
                  e.preventDefault();
                  const next = (reason + (e.key === 'ArrowDown' ? 1 : -1) + REASONS.length) % REASONS.length;
                  setReason(next);
                  e.currentTarget.parentElement?.children[next]?.focus();
                }}
              >
                <span className="dental-template__reason-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="dental-template__reason-label">{r.label}</span>
                <span className="dental-template__reason-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            ))}
          </div>
          <article
            id="dc-reason-panel"
            className="dental-template__answer"
            role="tabpanel"
            aria-labelledby={\`dc-reason-\${picked.key}\`}
            data-reveal
          >
            <div className="dental-template__answer-photos">
              {REASONS.map((r, i) => (
                <img
                  key={r.key}
                  src={photo(r.photo, 1200, 900)}
                  srcSet={\`\${photo(r.photo, 800, 600)} 800w, \${photo(r.photo, 1200, 900)} 1200w, \${photo(r.photo, 1600, 1200)} 1600w\`}
                  sizes="(min-width: 900px) 50vw, 100vw"
                  alt={i === reason ? r.alt : ''}
                  data-on={i === reason ? '' : undefined}
                  loading="lazy"
                />
              ))}
            </div>
            <div className="dental-template__answer-body" key={picked.key}>
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
                {picked.title}
              </h3>
              <p>{picked.text}</p>
              <dl>
                <div>
                  <dt>Time in the chair</dt>
                  <dd>{picked.time}</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
                    {picked.price}
                  </dd>
                </div>
                <div>
                  <dt>With the plan</dt>
                  <dd>{picked.plan}</dd>
                </div>
              </dl>
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                className="dental-template__button"
                onClick={bookThis}
              >
                Book this visit <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* ── The studio (pinned photo) ─────────────────────── */}
      <section id="dc-studio" className="dental-template__section dental-template__studio">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">02 · The studio</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            Built for calm, <em>down to the chairs.</em>
          </h2>
        </div>
        <div className="dental-template__studio-grid">
          <div className="dental-template__studio-pin" aria-hidden="true">
            {COMFORTS.map((c, i) => (
              <img
                key={c.title}
                src={photo(c.photo, 1200, 1500)}
                srcSet={\`\${photo(c.photo, 800, 1000)} 800w, \${photo(c.photo, 1200, 1500)} 1200w\`}
                sizes="45vw"
                alt=""
                data-on={i === comfort ? '' : undefined}
                loading="lazy"
              />
            ))}
            <span className="dental-template__studio-count">
              {String(comfort + 1).padStart(2, '0')} / {String(COMFORTS.length).padStart(2, '0')}
            </span>
          </div>
          <ol className="dental-template__comforts">
            {COMFORTS.map((c, i) => (
              <li key={c.title} data-comfort={i} data-on={i === comfort ? '' : undefined}>
                <img
                  className="dental-template__comfort-photo"
                  src={photo(c.photo, 900, 700)}
                  alt={c.alt}
                  loading="lazy"
                />
                <span className="dental-template__comfort-no">{String(i + 1).padStart(2, '0')}</span>
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Shade guide ───────────────────────────────────── */}
      <section className="dental-template__section dental-template__shade-wrap">
        <div className="dental-template__shade" data-reveal>
          <div className="dental-template__shade-copy">
            <p className="dental-template__kicker">03 · Whitening</p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="dental-template__h2"
            >
              See your shade <em>before you start.</em>
            </h2>
            <p className="dental-template__shade-text">
              Pick the shade closest to your teeth today, then slide to see where our two-week home whitening usually
              takes it.
            </p>
            <fieldset className="dental-template__swatches">
              <legend>Your shade today</legend>
              <div>
                {SHADES.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={start === i}
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--dc-swatch': s.hex }}
                    onClick={() => setStart(i)}
                  >
                    <span className="dental-template__sr">Shade </span>
                    {s.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="dental-template__range">
              <span>
                Days of whitening <output>{days}</output>
              </span>
              <input
                type="range"
                min={0}
                max={14}
                aria-label="Days of whitening"
                aria-valuetext={\`\${days} days\`}
                step={1}
                value={days}
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--dc-fill': \`\${(days / 14) * 100}%\` }}
                onChange={(e) => setDays(Number(e.target.value))}
              />
            </label>
          </div>
          <div className="dental-template__shade-view">
            <Teeth hex={SHADES[shade].hex} name={SHADES[shade].name} />
            <div className="dental-template__shade-result" aria-live="polite">
              <p className="dental-template__shade-names">
                <span>{SHADES[start].name}</span>
                <span aria-hidden="true">→</span>
                <strong>{SHADES[shade].name}</strong>
              </p>
              <p>
                {lighter > 0
                  ? \`\${lighter} \${lighter === 1 ? 'shade' : 'shades'} lighter after \${days} \${days === 1 ? 'day' : 'days'}.\`
                  : start === 0
                    ? 'Already the lightest shade on the guide.'
                    : 'Slide to start whitening.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Numbers ────────────────────────────────────────── */}
      <section className="dental-template__facts" aria-label="The clinic in numbers">
        {FACTS.map((f, i) => (
          <div key={f.label} data-reveal style={{ '--dc-i': i }}>
            <p className="dental-template__fact">
              <Count value={f.value} decimals={f.decimals} suffix={f.suffix} scrollContainer={scrollContainer} />
            </p>
            <p className="dental-template__fact-label">{f.label}</p>
          </div>
        ))}
      </section>

      {/* ── Team ───────────────────────────────────────────── */}
      <section id="dc-team" className="dental-template__section">
        <div className="dental-template__head dental-template__head--split" data-reveal>
          <div>
            <p className="dental-template__kicker">04 · The team</p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="dental-template__h2"
            >
              Four people, <em>one standard.</em>
            </h2>
          </div>
          <p className="dental-template__head-note">
            The same dentist at every visit, unless you would like to switch. No rotating locums, and no rushing.
          </p>
        </div>
        <ul className="dental-template__team">
          {TEAM.map((t, i) => (
            <li key={t.name} data-reveal style={{ '--dc-i': i }}>
              <figure>
                <div className="dental-template__portrait">
                  <img
                    src={photo(t.photo, 800, 1000)}
                    srcSet={\`\${photo(t.photo, 500, 625)} 500w, \${photo(t.photo, 800, 1000)} 800w\`}
                    sizes="(min-width: 900px) 25vw, 70vw"
                    alt={\`Portrait of \${t.name}\`}
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                  <em>Good with {t.good.toLowerCase()}</em>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Fees ───────────────────────────────────────────── */}
      <section id="dc-fees" className="dental-template__section dental-template__fees">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">05 · Fees</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            Prices, <em>in writing.</em>
          </h2>
        </div>
        <div className="dental-template__fees-grid">
          <div className="dental-template__fee-table" data-reveal>
            <div className="dental-template__toggle" role="group" aria-label="Show prices">
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                aria-pressed={!plan}
                onClick={() => setPlan(false)}
              >
                Pay per visit
              </button>
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                aria-pressed={plan}
                onClick={() => setPlan(true)}
              >
                With the {PLAN.name}
              </button>
            </div>
            <ul>
              {FEES.map((f) => {
                const value = plan ? f.plan : f.price;
                return (
                  <li key={f.name}>
                    <span>{f.name}</span>
                    <span className="dental-template__fee-dots" aria-hidden="true" />
                    {plan && f.plan < f.price && <s>\${f.price.toLocaleString('en-US')}</s>}
                    <strong data-free={value === 0 ? '' : undefined}>
                      {value === 0 ? 'Included' : \`$\${value.toLocaleString('en-US')}\`}
                    </strong>
                  </li>
                );
              })}
            </ul>
            <p className="dental-template__fine">
              Prices in CAD. You get a written plan with every price before any treatment starts.
            </p>
          </div>
          <aside className="dental-template__plan" data-reveal>
            <p className="dental-template__plan-name">{PLAN.name}</p>
            <p className="dental-template__plan-price">
              <strong>\${PLAN.price}</strong>
              <span>a month</span>
            </p>
            <ul>
              {PLAN.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a href="#dc-visit" className="dental-template__plan-cta">
              Join at your first visit <span aria-hidden="true">→</span>
            </a>
          </aside>
        </div>
      </section>

      {/* ── Reviews ────────────────────────────────────────── */}
      <section className="dental-template__section dental-template__reviews" aria-labelledby="dc-reviews-title">
        <div className="dental-template__score" data-reveal>
          <p className="dental-template__kicker">06 · Reviews</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            id="dc-reviews-title"
            className="dental-template__score-big"
          >
            4.9
          </h2>
          <p className="dental-template__score-note">Average from 1,240 reviews on Google</p>
          <ul className="dental-template__bars">
            {STARS.map((s) => (
              <li key={s.stars}>
                <span>{s.stars} star</span>
                <span className="dental-template__bar">
                  <i style={{ '--dc-w': \`\${s.share}%\` }} />
                </span>
                <span>{s.share}%</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="dental-template__quotes">
          {REVIEWS.map((r, i) => (
            <li key={r.name} data-reveal style={{ '--dc-i': i }}>
              <blockquote>
                <p>“{r.text}”</p>
              </blockquote>
              <div className="dental-template__who">
                {r.photo ? (
                  <img src={photo(r.photo, 120, 120)} alt="" loading="lazy" />
                ) : (
                  <span aria-hidden="true">{r.name.slice(0, 1)}</span>
                )}
                <p>
                  <strong>{r.name}</strong>
                  <br />
                  {r.meta}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Booking and visit ──────────────────────────────── */}
      <section id="dc-visit" ref={booking} className="dental-template__section dental-template__visit">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">07 · Book</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            Pick a time. <em>We will do the rest.</em>
          </h2>
        </div>
        <div className="dental-template__visit-grid">
          <div className="dental-template__book" data-reveal>
            {sent ? (
              <div className="dental-template__done" role="status">
                <Mark />
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
                  You are booked in.
                </h3>
                <p>{sent}</p>
                <p className="dental-template__fine">
                  We sent the details by text. Reply to it any time to move or cancel.
                </p>
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="button"
                  className="dental-template__ghost"
                  onClick={() => {
                    setSent('');
                    setSlot('');
                  }}
                >
                  Book another visit
                </button>
              </div>
            ) : (
              <form onSubmit={send}>
                <label className="dental-template__field">
                  <span>What is it for?</span>
                  <select
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    value={visitReason}
                    onChange={(e) => setVisitReason(e.target.value)}
                  >
                    {REASONS.map((r) => (
                      <option
                        style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                        key={r.key}
                        value={r.key}
                      >
                        {r.title}
                      </option>
                    ))}
                  </select>
                </label>
                <fieldset className="dental-template__days">
                  <legend>Day</legend>
                  <div>
                    {calendar.length === 0
                      ? Array.from({ length: 7 }, (_, i) => <span key={i} className="dental-template__day-ghost" />)
                      : calendar.map((d) => (
                          <button
                            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                            key={d.key}
                            type="button"
                            aria-pressed={activeDay?.key === d.key}
                            onClick={() => {
                              setDayKey(d.key);
                              setSlot('');
                            }}
                          >
                            <span>{d.offset < 2 ? dayName(d) : DAY_NAMES[d.weekday].slice(0, 3)}</span>
                            <strong>{d.date}</strong>
                            <span>{d.month}</span>
                          </button>
                        ))}
                  </div>
                </fieldset>
                <fieldset className="dental-template__times">
                  <legend>Time</legend>
                  <div>
                    {times.map((t) => (
                      <button
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        key={t.slot}
                        type="button"
                        disabled={t.taken}
                        aria-pressed={slot === t.slot}
                        onClick={() => setSlot(t.slot)}
                      >
                        {slotLabel(t.slot)}
                        {t.taken && <span className="dental-template__sr"> (taken)</span>}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <div className="dental-template__pair">
                  <label className="dental-template__field">
                    <span>Name</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="dental-template__field">
                    <span>Mobile</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="For a reminder text"
                    />
                  </label>
                </div>
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="submit"
                  className="dental-template__button dental-template__submit"
                  disabled={!slot}
                >
                  {slot && activeDay ? \`Book \${dayName(activeDay)} at \${slotLabel(slot)}\` : 'Choose a time'}
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
          <aside className="dental-template__info" data-reveal>
            <div className="dental-template__info-block">
              <p className="dental-template__info-label">Find us</p>
              <p>
                {STREET}
                <br />
                {CITY}
              </p>
              <p className="dental-template__fine">Free parking behind the building. The 239 bus stops at the door.</p>
            </div>
            <div className="dental-template__info-block">
              <p className="dental-template__info-label">
                Hours
                {clinic.known && (
                  <span className="dental-template__status" data-open={clinic.open ? '' : undefined}>
                    <i aria-hidden="true" />
                    {clinic.open ? 'Open now' : 'Closed now'}
                  </span>
                )}
              </p>
              <ul className="dental-template__hours">
                {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                  const h = HOURS[d];
                  return (
                    <li key={d} data-today={clinic.weekday === d ? '' : undefined}>
                      <span>{DAY_NAMES[d]}</span>
                      <span>{h ? \`\${clock(h[0])} to \${clock(h[1])}\` : 'Closed'}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
            <a href={TEL} className="dental-template__emergency">
              <span>Toothache or a broken tooth?</span>
              <strong>{PHONE}</strong>
              <span>Call before 11 for a same-day visit</span>
            </a>
          </aside>
        </div>
      </section>

      {/* ── Questions ──────────────────────────────────────── */}
      <section className="dental-template__section dental-template__faq">
        <div className="dental-template__head" data-reveal>
          <p className="dental-template__kicker">08 · Questions</p>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="dental-template__h2"
          >
            Good to <em>know.</em>
          </h2>
        </div>
        <div className="dental-template__faq-list" data-reveal>
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <span aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="dental-template__footer">
        <div className="dental-template__cta" data-reveal>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>
            Your smile, <em>looked after.</em>
          </h2>
          <a href="#dc-visit" className="dental-template__button dental-template__button--big">
            Book a visit <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="dental-template__footer-cols">
          <div>
            <p className="dental-template__info-label">Visit</p>
            <p>
              {STREET}
              <br />
              {CITY}
            </p>
          </div>
          <div>
            <p className="dental-template__info-label">Talk to us</p>
            <p>
              <a href={TEL}>{PHONE}</a>
              <br />
              <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>
            </p>
          </div>
          <div>
            <p className="dental-template__info-label">Explore</p>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="dental-template__info-label">Follow</p>
            <ul>
              <li>
                <a href="#dc-top">Instagram</a>
              </li>
              <li>
                <a href="#dc-top">Google reviews</a>
              </li>
            </ul>
          </div>
        </div>
        <Wordmark text={brand} />
        <div className="dental-template__legal">
          <span>
            © {brand}
            {/dental/i.test(brand) ? '' : ' Dental Studio'}. Prices in CAD.
          </span>
          <a href="#dc-top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
      <div
        role="status"
        style={{
          position: 'fixed',
          insetInline: 16,
          bottom: 16,
          zIndex: 90,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {notice && (
          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              margin: 0,
              padding: '10px 10px 10px 16px',
              borderRadius: 10,
              background: '#16161a',
              color: '#fff',
              font: '500 14px/1.4 system-ui, sans-serif',
              pointerEvents: 'auto',
            }}
          >
            {notice}
            <button
              type="button"
              onClick={() => setNotice('')}
              style={{
                flex: 'none',
                minHeight: 32,
                padding: '0 12px',
                border: 0,
                borderRadius: 6,
                background: '#fff',
                color: '#16161a',
                font: 'inherit',
                cursor: 'pointer',
              }}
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