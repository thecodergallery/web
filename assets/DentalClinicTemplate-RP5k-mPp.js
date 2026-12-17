var e=`import {\r
  useEffect,\r
  useLayoutEffect,\r
  useRef,\r
  useState,\r
  type CSSProperties,\r
  type FormEvent,\r
  type RefObject,\r
} from 'react';\r
\r
// Styles ship inside the component so this file works on its own.\r
const STYLES = \`.dental-template{--dc-bg:var(--cg-bg, #f4f2ed);--dc-panel:var(--cg-card, #e9e6de);--dc-card:var(--cg-card, #fcfbf8);--dc-fg:var(--cg-fg, #0d1626);--dc-stage:#0d1626;--dc-ok:#2f8a57;--dc-accent-ink:var(--dc-accent);--dc-display:"Funnel Display", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;--dc-sans:"Funnel Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;--dc-gutter:clamp(18px, 3.2cqi, 56px);--dc-pad:max(var(--dc-gutter), calc((100cqi - 1760px) / 2));--dc-space:clamp(96px, 10cqi, 184px);--dc-radius:clamp(20px, 2.2cqi, 36px);--dc-ease:cubic-bezier(.2, .7, .1, 1);background:var(--dc-bg);color:var(--dc-fg);font-family:var(--dc-sans);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-size:16px;line-height:1.6;position:relative;overflow-x:clip;container-type:inline-size}\r
.dental-template[data-theme=dark]{--dc-bg:var(--cg-bg, #0a101c);--dc-panel:var(--cg-card, #111a2b);--dc-card:var(--cg-card, #152038);--dc-fg:var(--cg-fg, #edf0f5);--dc-stage:#060b14;--dc-ok:#5fc48a;--dc-accent-ink:color-mix(in srgb, var(--dc-accent) 55%, #fff)}\r
.dental-template{--dc-muted:var(--cg-muted, color-mix(in srgb, var(--dc-fg) 64%, transparent));--dc-faint:color-mix(in srgb, var(--dc-fg) 40%, transparent);--dc-line:var(--cg-border, color-mix(in srgb, var(--dc-fg) 12%, transparent));--dc-line-strong:color-mix(in srgb, var(--dc-fg) 26%, transparent)}\r
.dental-template *,.dental-template :before,.dental-template :after{box-sizing:border-box}\r
:where(.dental-template) :where(h1,h2,h3,p,figure,dl,dd,ul,ol,blockquote,fieldset,legend){margin:0;padding:0}\r
:where(.dental-template) :where(ul,ol){list-style:none}\r
:where(.dental-template) :where(img,svg){max-width:100%;display:block}\r
:where(.dental-template) :where(a){color:inherit;text-decoration:none}\r
:where(.dental-template) :where(button,input,select){font:inherit;color:inherit;letter-spacing:inherit}\r
:where(.dental-template) :where(button){cursor:pointer;background:0 0;border:0;padding:0}\r
:where(.dental-template) :where(h1,h2,h3){font-weight:400}\r
.dental-template :focus-visible{outline:2px solid var(--dc-accent-ink);outline-offset:3px}\r
.dental-template ::selection{background:var(--dc-accent);color:var(--dc-on-accent)}\r
.dental-template em{color:var(--dc-accent-ink);font-style:normal}\r
.dental-template__sr{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}\r
.dental-template__section{padding:var(--dc-space) var(--dc-pad) 0}\r
.dental-template__head{gap:18px;margin-bottom:clamp(40px,5cqi,84px);display:grid}\r
.dental-template__head--split{flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:24px 64px;display:flex}\r
.dental-template__head--split>div{gap:18px;display:grid}\r
.dental-template__head-note{max-width:36ch;color:var(--dc-muted);font-size:clamp(16px,1.15cqi,19px)}\r
.dental-template__kicker,.dental-template__info-label{letter-spacing:.14em;text-transform:uppercase;color:var(--dc-muted);align-items:center;gap:10px;font-size:12.5px;font-weight:600;display:flex}\r
.dental-template__kicker:before{content:"";background:var(--dc-accent);border-radius:50%;width:7px;height:7px}\r
.dental-template__h2{font-family:var(--dc-display);letter-spacing:-.03em;max-width:16ch;padding-bottom:.06em;font-size:clamp(42px,5.6cqi,108px);line-height:1.02}\r
.dental-template__fine{color:var(--dc-muted);font-size:13.5px}\r
.dental-template__button{background:var(--dc-accent);color:var(--dc-on-accent);white-space:nowrap;transition:transform .4s var(--dc-ease), box-shadow .4s var(--dc-ease), opacity .3s;border-radius:999px;justify-content:center;align-items:center;gap:12px;padding:15px 24px;font-size:15px;font-weight:600;display:inline-flex}\r
.dental-template__button span{transition:transform .4s var(--dc-ease)}\r
.dental-template__button:hover:not(:disabled){box-shadow:0 18px 34px -18px var(--dc-accent);transform:translateY(-2px)}\r
.dental-template__button:hover:not(:disabled) span{transform:translate(4px)}\r
.dental-template__button:disabled{opacity:.45;cursor:not-allowed}\r
.dental-template__button--big{padding:20px 32px;font-size:17px}\r
.dental-template__ghost{border:1px solid var(--dc-line-strong);white-space:nowrap;border-radius:999px;align-items:center;padding:14px 22px;font-size:15px;font-weight:500;transition:background .3s,border-color .3s;display:inline-flex}\r
.dental-template__ghost:hover{background:var(--dc-panel);border-color:var(--dc-fg)}\r
.dental-template__status{color:var(--dc-muted);white-space:nowrap;text-transform:none;letter-spacing:0;align-items:center;gap:8px;font-size:13px;font-weight:500;display:inline-flex}\r
.dental-template__status i{background:var(--dc-faint);border-radius:50%;width:8px;height:8px}\r
.dental-template__status[data-open] i{background:var(--dc-ok);box-shadow:0 0 0 0 var(--dc-ok);animation:dc-ping 2.4s var(--dc-ease) infinite}\r
@keyframes dc-ping{0%{box-shadow:0 0 0 0 color-mix(in srgb, var(--dc-ok) 60%, transparent)}\r
70%,to{box-shadow:0 0 0 8px #0000}}\r
.dental-template [data-reveal]{opacity:0;transition:opacity .9s var(--dc-ease), transform .9s var(--dc-ease);transition-delay:calc(var(--dc-i,0) * 80ms);transform:translateY(26px)}\r
.dental-template [data-reveal][data-shown]{opacity:1;transform:none}\r
.dental-template__mark{width:1em;height:1em;fill:var(--dc-accent)}\r
.dental-template__nav{z-index:20;padding:14px var(--dc-pad);position:sticky;top:0}\r
.dental-template__nav-pill{border:1px solid var(--dc-line);background:color-mix(in srgb, var(--dc-card) 70%, transparent);backdrop-filter:blur(18px)saturate(1.3);transition:box-shadow .5s var(--dc-ease), background .5s;border-radius:999px;align-items:center;gap:18px;padding:8px 8px 8px 20px;display:flex}\r
.dental-template__nav[data-scrolled] .dental-template__nav-pill,.dental-template__nav[data-open] .dental-template__nav-pill{background:color-mix(in srgb, var(--dc-card) 92%, transparent);box-shadow:0 18px 40px -28px color-mix(in srgb, var(--dc-stage) 70%, transparent)}\r
.dental-template__brand{font-family:var(--dc-display);letter-spacing:-.02em;white-space:nowrap;align-items:center;gap:10px;margin-right:auto;font-size:21px;font-weight:500;display:flex}\r
.dental-template__brand .dental-template__mark{width:22px;height:22px}\r
.dental-template__nav-links{gap:4px;display:flex}\r
.dental-template__nav-links a{color:var(--dc-muted);border-radius:999px;padding:9px 14px;font-size:14.5px;font-weight:500;transition:color .3s,background .3s;display:block}\r
.dental-template__nav-links a:hover{color:var(--dc-fg);background:var(--dc-panel)}\r
.dental-template__nav-cta{background:var(--dc-fg);color:var(--dc-bg);white-space:nowrap;border-radius:999px;padding:12px 20px;font-size:14.5px;font-weight:600;transition:background .3s}\r
.dental-template__nav-cta:hover{background:var(--dc-accent);color:var(--dc-on-accent)}\r
.dental-template__burger{background:var(--dc-panel);border-radius:50%;width:46px;height:46px;display:none;position:relative}\r
.dental-template__burger-lines,.dental-template__burger-lines:before{height:1.6px;transition:transform .4s var(--dc-ease);background:currentColor;position:absolute;left:14px;right:14px}\r
.dental-template__burger-lines{top:19px}\r
.dental-template__burger-lines:before{content:"";top:7px;left:0;right:0}\r
.dental-template__nav[data-open] .dental-template__burger-lines{transform:translateY(3.5px)rotate(45deg)}\r
.dental-template__nav[data-open] .dental-template__burger-lines:before{transform:translateY(-7px)rotate(-90deg)}\r
.dental-template__sheet{left:var(--dc-pad);right:var(--dc-pad);border-radius:var(--dc-radius);background:var(--dc-card);border:1px solid var(--dc-line);box-shadow:0 30px 60px -30px color-mix(in srgb, var(--dc-stage) 60%, transparent);clip-path:inset(0 0 100% 0 round var(--dc-radius));visibility:hidden;transition:clip-path .55s var(--dc-ease), visibility 0s .55s;padding:28px 24px 22px;position:absolute;top:calc(100% - 4px)}\r
.dental-template__nav[data-open] .dental-template__sheet{clip-path:inset(0 0 0 0 round var(--dc-radius));visibility:visible;transition:clip-path .55s var(--dc-ease), visibility 0s}\r
.dental-template__sheet li{opacity:0;transition:opacity .45s var(--dc-ease), transform .45s var(--dc-ease);transform:translateY(12px)}\r
.dental-template__nav[data-open] .dental-template__sheet li{opacity:1;transition-delay:calc(.1s + var(--dc-i,0) * 55ms);transform:none}\r
.dental-template__sheet a{font-family:var(--dc-display);letter-spacing:-.03em;padding:8px 0;font-size:clamp(30px,8cqi,44px);line-height:1.15;display:block}\r
.dental-template__sheet-foot{border-top:1px solid var(--dc-line);color:var(--dc-muted);flex-wrap:wrap;justify-content:space-between;gap:8px 20px;margin-top:22px;padding-top:18px;font-size:14px;display:flex}\r
.dental-template__sheet-foot a{color:var(--dc-fg);font-weight:600}\r
.dental-template__hero{padding:clamp(36px, 5.5cqi, 96px) var(--dc-pad) 0}\r
.dental-template__eyebrow{border:1px solid var(--dc-line);color:var(--dc-muted);border-radius:999px;align-items:center;gap:10px;padding:8px 16px 8px 10px;font-size:14px;font-weight:500;display:inline-flex}\r
.dental-template__eyebrow span{background:var(--dc-accent);width:18px;height:18px;box-shadow:inset 0 0 0 5px color-mix(in srgb, var(--dc-on-accent) 85%, transparent);border-radius:50%}\r
.dental-template__title{font-family:var(--dc-display);letter-spacing:-.04em;margin-top:clamp(22px,3cqi,44px);font-size:clamp(46px,9.4cqi,200px);font-weight:400;line-height:.98}\r
.dental-template__line{margin-bottom:-.22em;padding-bottom:.22em;display:block;overflow:hidden}\r
.dental-template__line>span{animation:dc-line 1.2s var(--dc-ease) both;animation-delay:calc(.1s + var(--dc-i,0) * .11s);display:block}\r
@keyframes dc-line{0%{transform:translateY(115%)}}\r
.dental-template__title em{white-space:nowrap;display:inline-block;position:relative}\r
.dental-template__arc{width:100%;height:.2em;position:absolute;bottom:-.1em;left:0;overflow:visible}\r
.dental-template__arc path{fill:none;stroke:var(--dc-accent-ink);stroke-width:3px;stroke-linecap:round;vector-effect:non-scaling-stroke}\r
.dental-template__arc{animation:dc-draw 1.3s var(--dc-ease) 1s both}\r
@keyframes dc-draw{0%{clip-path:inset(0 100% 0 0)}\r
to{clip-path:inset(0)}}\r
.dental-template__rise{animation:dc-rise 1s var(--dc-ease) both;animation-delay:calc(.15s + var(--dc-i,0) * .1s)}\r
@keyframes dc-rise{0%{opacity:0;transform:translateY(18px)}}\r
.dental-template__hero-foot{grid-template-columns:minmax(0,1.25fr) auto minmax(0,1fr);align-items:end;gap:28px clamp(28px,4cqi,80px);margin-top:clamp(28px,3.6cqi,60px);display:grid}\r
.dental-template__lede{max-width:44ch;color:var(--dc-muted);font-size:clamp(17px,1.3cqi,21px);line-height:1.55}\r
.dental-template__actions{flex-wrap:wrap;gap:10px;display:flex}\r
.dental-template__proof{justify-content:flex-end;align-items:center;gap:14px;font-size:14px;line-height:1.4;display:flex}\r
.dental-template__proof strong{font-family:var(--dc-display);font-size:22px;font-weight:500}\r
.dental-template__proof span{color:var(--dc-muted)}\r
.dental-template__faces{display:flex}\r
.dental-template__faces img{object-fit:cover;border:3px solid var(--dc-bg);background:var(--dc-panel);border-radius:50%;width:44px;height:44px;margin-left:-12px}\r
.dental-template__faces img:first-child{margin-left:0}\r
.dental-template__hero-media{--e:clamp(0, calc((var(--dc-p,0) - .16) * 3.2), 1);margin:clamp(36px, 4.6cqi, 76px) calc(var(--dc-pad) * -1) 0;position:relative}\r
.dental-template__hero-frame{aspect-ratio:16/7.2;background:var(--dc-panel);clip-path:inset(0 calc(var(--dc-pad) * (1 - var(--e))) round calc(var(--dc-radius) * (1 - var(--e))));overflow:hidden}\r
.dental-template__hero-frame img{object-fit:cover;object-position:50% 40%;width:100%;height:100%;transform:scale(calc(1.14 - var(--e) * .14));transform-origin:50% 30%}\r
.dental-template__slot{right:calc(var(--dc-pad) + clamp(14px, 2cqi, 34px));background:color-mix(in srgb, var(--dc-card) 88%, transparent);backdrop-filter:blur(14px);color:var(--dc-fg);border-radius:22px;grid-template-columns:auto auto;align-items:center;gap:2px 22px;padding:16px 18px 16px 22px;display:grid;position:absolute;bottom:clamp(14px,2cqi,34px);box-shadow:0 20px 50px -24px #050a1480}\r
.dental-template__slot>span{letter-spacing:.12em;text-transform:uppercase;color:var(--dc-muted);grid-column:1;font-size:12px;font-weight:600}\r
.dental-template__slot>strong{font-family:var(--dc-display);letter-spacing:-.02em;grid-column:1;font-size:clamp(18px,1.6cqi,24px);font-weight:500}\r
.dental-template__slot a{background:var(--dc-accent);color:var(--dc-on-accent);white-space:nowrap;border-radius:999px;grid-area:1/2/3;padding:12px 18px;font-size:14px;font-weight:600}\r
.dental-template__ticker{padding:26px var(--dc-pad);border-bottom:1px solid var(--dc-line);align-items:center;gap:clamp(20px,3cqi,56px);display:flex}\r
.dental-template__ticker>p{letter-spacing:.14em;text-transform:uppercase;color:var(--dc-muted);flex:none;font-size:12.5px;font-weight:600}\r
.dental-template__ticker-track{flex:1;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,#0000,#000 8% 92%,#0000);mask-image:linear-gradient(90deg,#0000,#000 8% 92%,#0000)}\r
.dental-template__ticker ul{width:max-content;animation:44s linear infinite dc-ticker;display:flex}\r
.dental-template__ticker:hover ul{animation-play-state:paused}\r
.dental-template__ticker li{font-family:var(--dc-display);letter-spacing:-.02em;color:var(--dc-faint);white-space:nowrap;padding-right:clamp(36px,4cqi,72px);font-size:clamp(20px,2cqi,30px)}\r
@keyframes dc-ticker{to{transform:translate(-50%)}}\r
.dental-template__finder-grid{grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);align-items:start;gap:clamp(32px,5cqi,110px);display:grid}\r
.dental-template__reasons{border-top:1px solid var(--dc-line)}\r
.dental-template__reasons button{border-bottom:1px solid var(--dc-line);text-align:left;width:100%;color:var(--dc-faint);grid-template-columns:3.2em 1fr auto;align-items:center;padding:clamp(14px,1.5cqi,24px) 0;transition:color .35s;display:grid}\r
.dental-template__reasons button:hover,.dental-template__reasons button[aria-selected=true]{color:var(--dc-fg)}\r
.dental-template__reason-no{letter-spacing:.1em;font-variant-numeric:tabular-nums;font-size:13px;font-weight:600}\r
.dental-template__reasons button[aria-selected=true] .dental-template__reason-no{color:var(--dc-accent-ink)}\r
.dental-template__reason-label{font-family:var(--dc-display);letter-spacing:-.03em;transition:transform .5s var(--dc-ease);font-size:clamp(24px,2.6cqi,46px);line-height:1.12}\r
.dental-template__reasons button[aria-selected=true] .dental-template__reason-label{transform:translate(8px)}\r
.dental-template__reason-arrow{opacity:0;width:42px;height:42px;transition:opacity .4s, transform .5s var(--dc-ease);border-radius:50%;place-items:center;font-size:17px;display:grid;transform:translate(-10px)}\r
.dental-template__reasons button[aria-selected=true] .dental-template__reason-arrow{opacity:1;background:var(--dc-accent);color:var(--dc-on-accent);transform:none}\r
.dental-template__answer{border-radius:var(--dc-radius);background:var(--dc-card);border:1px solid var(--dc-line);position:sticky;top:104px;overflow:hidden}\r
.dental-template__answer-photos{aspect-ratio:16/10;background:var(--dc-panel);position:relative;overflow:hidden}\r
.dental-template__answer-photos img{object-fit:cover;opacity:0;width:100%;height:100%;transition:opacity .7s var(--dc-ease), transform 1.2s var(--dc-ease);position:absolute;inset:0;transform:scale(1.06)}\r
.dental-template__answer-photos img[data-on]{opacity:1;transform:none}\r
.dental-template__answer-body{animation:dc-rise .7s var(--dc-ease) both;justify-items:start;gap:16px;padding:clamp(24px,2.6cqi,44px);display:grid}\r
.dental-template__answer-body h3{font-family:var(--dc-display);letter-spacing:-.03em;font-size:clamp(28px,2.6cqi,44px);line-height:1.08}\r
.dental-template__answer-body>p{max-width:48ch;color:var(--dc-muted);font-size:16.5px}\r
.dental-template__answer-body dl{border-block:1px solid var(--dc-line);grid-template-columns:repeat(3,minmax(0,1fr));width:100%;margin:6px 0 10px;display:grid}\r
.dental-template__answer-body dl>div{padding:16px 16px 16px 0}\r
.dental-template__answer-body dl>div+div{border-left:1px solid var(--dc-line);padding-left:16px}\r
.dental-template__answer-body dt{color:var(--dc-muted);font-size:12.5px}\r
.dental-template__answer-body dd{font-family:var(--dc-display);letter-spacing:-.02em;margin:4px 0 0;font-size:clamp(18px,1.6cqi,24px)}\r
.dental-template__studio-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5cqi,110px);display:grid}\r
.dental-template__studio-pin{border-radius:var(--dc-radius);background:var(--dc-panel);height:clamp(360px,36cqi,700px);position:sticky;top:104px;overflow:hidden}\r
.dental-template__studio-pin img{object-fit:cover;opacity:0;width:100%;height:100%;transition:opacity .8s var(--dc-ease), transform 1.6s var(--dc-ease);position:absolute;inset:0;transform:scale(1.08)}\r
.dental-template__studio-pin img[data-on]{opacity:1;transform:none}\r
.dental-template__studio-count{background:color-mix(in srgb, var(--dc-card) 86%, transparent);backdrop-filter:blur(10px);font-variant-numeric:tabular-nums;color:var(--dc-fg);border-radius:999px;padding:8px 14px;font-size:13px;font-weight:600;position:absolute;bottom:18px;left:18px}\r
.dental-template__comforts li{border-top:1px solid var(--dc-line);opacity:.3;min-height:clamp(280px,30cqi,480px);transition:opacity .6s var(--dc-ease);flex-direction:column;justify-content:center;gap:14px;display:flex}\r
.dental-template__comforts li[data-on]{opacity:1}\r
.dental-template__comfort-photo{display:none!important}\r
.dental-template__comfort-no{letter-spacing:.1em;color:var(--dc-accent-ink);font-size:13px;font-weight:600}\r
.dental-template__comforts h3{font-family:var(--dc-display);letter-spacing:-.035em;font-size:clamp(30px,3.2cqi,58px);line-height:1.05}\r
.dental-template__comforts p{max-width:40ch;color:var(--dc-muted);font-size:clamp(16px,1.2cqi,19px)}\r
.dental-template__shade{border-radius:calc(var(--dc-radius) * 1.3);background:var(--dc-panel);grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);align-items:stretch;gap:clamp(28px,4cqi,80px);padding:clamp(24px,4.4cqi,84px);display:grid}\r
.dental-template__shade-copy{align-content:start;gap:22px;display:grid}\r
.dental-template__shade-text{max-width:44ch;color:var(--dc-muted);font-size:17px}\r
.dental-template__swatches,.dental-template__days,.dental-template__times{border:0;min-width:0}\r
.dental-template__swatches legend,.dental-template__days legend,.dental-template__times legend,.dental-template__range>span,.dental-template__field>span{width:100%;color:var(--dc-muted);justify-content:space-between;align-items:center;margin-bottom:10px;font-size:13px;font-weight:600;display:flex}\r
.dental-template__swatches>div{grid-template-columns:repeat(8,minmax(0,1fr));gap:8px;display:grid}\r
.dental-template__swatches button{aspect-ratio:3/4;background:var(--dc-swatch);color:#5b4a2e;transition:transform .35s var(--dc-ease), box-shadow .35s;border:1px solid #1410081a;border-radius:10px 10px 45% 45%;place-items:end center;padding-bottom:8px;font-size:11.5px;font-weight:600;display:grid}\r
.dental-template__swatches button:hover{transform:translateY(-3px)}\r
.dental-template__swatches button[aria-pressed=true]{box-shadow:0 0 0 2px var(--dc-panel), 0 0 0 4px var(--dc-accent);transform:translateY(-5px)}\r
.dental-template__range{display:block}\r
.dental-template__range output{font-family:var(--dc-display);color:var(--dc-fg);font-size:22px}\r
.dental-template__range input{-webkit-appearance:none;appearance:none;background:var(--cg-decoration, linear-gradient(90deg, var(--dc-accent) var(--dc-fill,50%), var(--dc-line-strong) var(--dc-fill,50%)));cursor:pointer;border-radius:999px;width:100%;height:6px}\r
.dental-template__range input::-webkit-slider-thumb{-webkit-appearance:none;background:var(--dc-card);border:2px solid var(--dc-accent);border-radius:50%;width:28px;height:28px;box-shadow:0 6px 16px -6px #050a1480}\r
.dental-template__range input::-moz-range-thumb{background:var(--dc-card);border:2px solid var(--dc-accent);border-radius:50%;width:24px;height:24px}\r
.dental-template__shade-view{border-radius:var(--dc-radius);background:var(--dc-stage);color:#f2f4f8;align-content:center;justify-items:center;gap:clamp(20px,2.6cqi,40px);padding:clamp(28px,4cqi,72px) clamp(20px,3cqi,56px);display:grid}\r
.dental-template__teeth{width:min(100%,520px);overflow:visible}\r
.dental-template__gum{fill:#d4908e}\r
.dental-template__edge{fill:none;stroke:#96afc833;stroke-width:6px;stroke-linecap:round}\r
.dental-template__tooth{stroke:#281c0a2e;stroke-width:1px;transition:fill .7s var(--dc-ease)}\r
.dental-template__shine{fill:none;stroke:#fff9;stroke-width:3.5px;stroke-linecap:round}\r
.dental-template__shade-result{text-align:center;justify-items:center;gap:6px;display:grid}\r
.dental-template__shade-names{font-family:var(--dc-display);letter-spacing:-.03em;align-items:baseline;gap:16px;font-size:clamp(36px,4.2cqi,76px);line-height:1;display:flex}\r
.dental-template__shade-names span{color:#f2f4f873}\r
.dental-template__shade-result>p:last-child{color:#f2f4f8b3;font-size:15px}\r
.dental-template__facts{margin:var(--dc-space) var(--dc-pad) 0;border-block:1px solid var(--dc-line);grid-template-columns:repeat(4,minmax(0,1fr));display:grid}\r
.dental-template__facts>div{align-content:space-between;gap:18px;min-height:clamp(170px,15cqi,260px);padding:clamp(22px,2.4cqi,40px) clamp(16px,2cqi,34px);display:grid}\r
.dental-template__facts>div+div{border-left:1px solid var(--dc-line)}\r
.dental-template__fact{font-family:var(--dc-display);letter-spacing:-.045em;font-variant-numeric:tabular-nums;font-size:clamp(48px,5.6cqi,108px);font-weight:300;line-height:1}\r
.dental-template__fact-label{max-width:24ch;color:var(--dc-muted);font-size:15px}\r
.dental-template__team{grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(14px,1.6cqi,28px);display:grid}\r
.dental-template__team figure{gap:16px;display:grid}\r
.dental-template__portrait{aspect-ratio:4/5;border-radius:var(--dc-radius);background:var(--dc-panel);overflow:hidden}\r
.dental-template__portrait img{object-fit:cover;filter:grayscale()contrast(1.04);width:100%;height:100%;transition:filter .8s var(--dc-ease), transform 1.2s var(--dc-ease);transform:scale(1.02)}\r
.dental-template__team li:hover .dental-template__portrait img{filter:none;transform:scale(1.06)}\r
.dental-template__team figcaption{gap:2px;display:grid}\r
.dental-template__team strong{font-family:var(--dc-display);letter-spacing:-.02em;font-size:clamp(21px,1.7cqi,28px);font-weight:500}\r
.dental-template__team figcaption span{color:var(--dc-muted);font-size:15px}\r
.dental-template__team figcaption em{margin-top:8px;font-size:14px}\r
.dental-template__fees-grid{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);align-items:start;gap:clamp(24px,4cqi,80px);display:grid}\r
.dental-template__toggle{background:var(--dc-panel);border-radius:999px;gap:4px;margin-bottom:18px;padding:4px;display:inline-flex}\r
.dental-template__toggle button{color:var(--dc-muted);border-radius:999px;padding:10px 18px;font-size:14px;font-weight:600;transition:background .35s,color .35s}\r
.dental-template__toggle button[aria-pressed=true]{background:var(--dc-fg);color:var(--dc-bg)}\r
.dental-template__fee-table ul{border-top:1px solid var(--dc-line);margin-bottom:16px}\r
.dental-template__fee-table li{border-bottom:1px solid var(--dc-line);align-items:baseline;gap:12px;padding:clamp(15px,1.5cqi,22px) 0;display:flex}\r
.dental-template__fee-table li>span:first-child{font-family:var(--dc-display);letter-spacing:-.02em;font-size:clamp(18px,1.6cqi,26px)}\r
.dental-template__fee-dots{border-bottom:1px dotted var(--dc-line-strong);flex:1;min-width:20px;transform:translateY(-5px)}\r
.dental-template__fee-table s{color:var(--dc-faint);font-size:14px}\r
.dental-template__fee-table strong{font-family:var(--dc-display);letter-spacing:-.02em;font-variant-numeric:tabular-nums;font-size:clamp(18px,1.6cqi,26px);font-weight:500}\r
.dental-template__fee-table strong[data-free]{color:var(--dc-accent-ink)}\r
.dental-template__plan{border-radius:var(--dc-radius);background:var(--dc-accent);color:var(--dc-on-accent);gap:20px;padding:clamp(26px,3cqi,48px);display:grid}\r
.dental-template__plan-name{letter-spacing:.14em;text-transform:uppercase;opacity:.8;font-size:13px;font-weight:600}\r
.dental-template__plan-price{align-items:baseline;gap:10px;display:flex}\r
.dental-template__plan-price strong{font-family:var(--dc-display);letter-spacing:-.05em;font-size:clamp(64px,7cqi,128px);font-weight:300;line-height:.95}\r
.dental-template__plan ul{border-top:1px solid color-mix(in srgb, currentColor 25%, transparent);gap:10px;padding-top:18px;display:grid}\r
.dental-template__plan li{gap:12px;font-size:16px;display:flex}\r
.dental-template__plan li:before{content:"";border-bottom:2px solid;border-left:2px solid;flex:none;width:14px;height:8px;margin-top:7px;transform:rotate(-45deg)}\r
.dental-template__plan-cta{background:var(--dc-on-accent);color:var(--dc-accent);transition:transform .4s var(--dc-ease);border-radius:999px;justify-self:start;padding:13px 20px;font-size:14.5px;font-weight:600}\r
.dental-template__plan-cta:hover{transform:translateY(-2px)}\r
.dental-template__reviews{grid-template-columns:minmax(0,.8fr) minmax(0,1.6fr);align-items:start;gap:clamp(32px,5cqi,110px);display:grid}\r
.dental-template__score{gap:14px;display:grid}\r
.dental-template__score-big{font-family:var(--dc-display);letter-spacing:-.06em;font-size:clamp(120px,15cqi,290px);font-weight:300;line-height:.88}\r
.dental-template__score-note{color:var(--dc-muted)}\r
.dental-template__bars{gap:8px;max-width:380px;margin-top:12px;display:grid}\r
.dental-template__bars li{color:var(--dc-muted);font-variant-numeric:tabular-nums;grid-template-columns:54px 1fr 40px;align-items:center;gap:12px;font-size:13px;display:grid}\r
.dental-template__bars li span:last-child{text-align:right}\r
.dental-template__bar{background:var(--dc-line);border-radius:999px;height:6px;overflow:hidden}\r
.dental-template__bar i{height:100%;width:var(--dc-w);border-radius:inherit;background:var(--dc-accent);transform-origin:0;transition:transform 1.4s var(--dc-ease) .3s;display:block;transform:scaleX(0)}\r
.dental-template__score[data-shown] .dental-template__bar i{transform:none}\r
.dental-template__quotes{grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(14px,1.6cqi,28px);display:grid}\r
.dental-template__quotes li{border-radius:var(--dc-radius);background:var(--dc-card);border:1px solid var(--dc-line);align-content:space-between;gap:28px;padding:clamp(24px,2.6cqi,44px);display:grid}\r
.dental-template__quotes li:first-child{grid-column:1/-1}\r
.dental-template__quotes blockquote p{font-family:var(--dc-display);letter-spacing:-.02em;font-size:clamp(20px,1.8cqi,30px);line-height:1.3}\r
.dental-template__quotes li:first-child blockquote p{font-size:clamp(24px,2.6cqi,44px);line-height:1.18}\r
.dental-template__who{color:var(--dc-muted);align-items:center;gap:14px;font-size:14px;line-height:1.4;display:flex}\r
.dental-template__who strong{color:var(--dc-fg)}\r
.dental-template__who img,.dental-template__who>span{object-fit:cover;background:var(--dc-panel);border-radius:50%;flex:none;width:46px;height:46px}\r
.dental-template__who>span{background:var(--dc-accent);color:var(--dc-on-accent);font-family:var(--dc-display);place-items:center;font-size:20px;display:grid}\r
.dental-template__visit{scroll-margin-top:80px}\r
.dental-template__visit-grid{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start;gap:clamp(24px,4cqi,80px);display:grid}\r
.dental-template__book{border-radius:calc(var(--dc-radius) * 1.2);background:var(--dc-panel);padding:clamp(22px,3cqi,48px)}\r
.dental-template__book form{gap:26px;display:grid}\r
.dental-template__field{min-width:0;display:block}\r
.dental-template__field select,.dental-template__field input{border:1px solid var(--dc-line);background:var(--dc-card);border-radius:14px;outline:none;width:100%;padding:15px 16px;font-size:16px;transition:border-color .3s}\r
.dental-template__field select{-webkit-appearance:none;appearance:none;background-image:var(--cg-decoration, linear-gradient(45deg,#0000 50%,currentColor 50%)),var(--cg-decoration, linear-gradient(135deg,currentColor 50%,#0000 50%));background-position:calc(100% - 22px) 52%,calc(100% - 16px) 52%;background-repeat:no-repeat;background-size:6px 6px;padding-right:44px}\r
.dental-template__field select:focus,.dental-template__field input:focus{border-color:var(--dc-accent-ink)}\r
.dental-template__field input::placeholder{color:var(--dc-faint)}\r
.dental-template__days>div{scroll-snap-type:x mandatory;scrollbar-width:none;gap:8px;padding:2px 2px 8px;display:flex;overflow-x:auto;-webkit-mask-image:linear-gradient(90deg,#000 85%,#0000);mask-image:linear-gradient(90deg,#000 85%,#0000)}\r
.dental-template__days>div::-webkit-scrollbar{display:none}\r
.dental-template__days button,.dental-template__day-ghost{border:1px solid var(--dc-line);background:var(--dc-card);scroll-snap-align:start;border-radius:18px;flex:none;justify-items:center;gap:2px;width:78px;padding:12px 6px;transition:background .3s,color .3s,border-color .3s;display:grid}\r
.dental-template__day-ghost{opacity:.6;height:88px}\r
.dental-template__days button span{color:var(--dc-muted);font-size:12px;font-weight:600}\r
.dental-template__days button strong{font-family:var(--dc-display);font-size:26px;font-weight:500;line-height:1.1}\r
.dental-template__days button:hover{border-color:var(--dc-line-strong)}\r
.dental-template__days button[aria-pressed=true]{background:var(--dc-fg);border-color:var(--dc-fg);color:var(--dc-bg)}\r
.dental-template__days button[aria-pressed=true] span{color:color-mix(in srgb, var(--dc-bg) 70%, transparent)}\r
.dental-template__times>div{grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;min-height:48px;display:grid}\r
.dental-template__times button{border:1px solid var(--dc-line);background:var(--dc-card);font-variant-numeric:tabular-nums;border-radius:999px;padding:12px 8px;font-size:14.5px;font-weight:600;transition:background .3s,color .3s,border-color .3s}\r
.dental-template__times button:hover:not(:disabled){border-color:var(--dc-accent-ink)}\r
.dental-template__times button:disabled{color:var(--dc-faint);cursor:not-allowed;background:0 0;text-decoration:line-through}\r
.dental-template__times button[aria-pressed=true]{background:var(--dc-accent);border-color:var(--dc-accent);color:var(--dc-on-accent)}\r
.dental-template__pair{grid-template-columns:1fr 1fr;gap:14px;display:grid}\r
.dental-template__submit{width:100%;padding-block:18px;font-size:16px}\r
.dental-template__done{animation:dc-rise .7s var(--dc-ease) both;justify-items:start;gap:14px;padding:clamp(10px,2cqi,30px) 0;display:grid}\r
.dental-template__done .dental-template__mark{width:56px;height:56px}\r
.dental-template__done h3{font-family:var(--dc-display);letter-spacing:-.035em;font-size:clamp(34px,3.6cqi,60px);line-height:1.05}\r
.dental-template__done>p:first-of-type{font-size:18px}\r
.dental-template__info{gap:0;display:grid}\r
.dental-template__info-block{border-top:1px solid var(--dc-line);gap:12px;padding:24px 0;font-size:17px;display:grid}\r
.dental-template__info-block:first-child{border-top:0;padding-top:0}\r
.dental-template__info-label{justify-content:space-between}\r
.dental-template__hours{gap:2px;font-size:15.5px;display:grid}\r
.dental-template__hours li{color:var(--dc-muted);border-radius:10px;justify-content:space-between;gap:16px;margin-inline:-12px;padding:6px 12px;display:flex}\r
.dental-template__hours li[data-today]{background:var(--dc-panel);color:var(--dc-fg);font-weight:600}\r
.dental-template__emergency{border-radius:var(--dc-radius);background:var(--dc-stage);color:#f2f4f8;transition:transform .4s var(--dc-ease);gap:4px;margin-top:8px;padding:clamp(22px,2.4cqi,34px);display:grid}\r
.dental-template__emergency:hover{transform:translateY(-3px)}\r
.dental-template__emergency span{color:#f2f4f8ad;font-size:14px}\r
.dental-template__emergency strong{font-family:var(--dc-display);letter-spacing:-.03em;font-size:clamp(26px,2.6cqi,40px);font-weight:400}\r
.dental-template__faq{grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);align-items:start;gap:clamp(28px,5cqi,110px);display:grid}\r
.dental-template__faq-list{border-top:1px solid var(--dc-line)}\r
.dental-template__faq details{border-bottom:1px solid var(--dc-line)}\r
.dental-template__faq summary{font-family:var(--dc-display);letter-spacing:-.025em;cursor:pointer;justify-content:space-between;align-items:center;gap:24px;padding:clamp(18px,1.8cqi,28px) 0;font-size:clamp(20px,1.9cqi,32px);line-height:1.2;list-style:none;display:flex}\r
.dental-template__faq summary::-webkit-details-marker{display:none}\r
.dental-template__faq summary span{border:1px solid var(--dc-line-strong);width:38px;height:38px;transition:transform .5s var(--dc-ease), background .3s;border-radius:50%;flex:none;position:relative}\r
.dental-template__faq summary span:before,.dental-template__faq summary span:after{content:"";background:currentColor;width:12px;height:1.6px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}\r
.dental-template__faq summary span:after{transform:translate(-50%,-50%)rotate(90deg)}\r
.dental-template__faq details[open] summary span{background:var(--dc-accent);border-color:var(--dc-accent);color:var(--dc-on-accent);transform:rotate(45deg)}\r
.dental-template__faq details p{max-width:62ch;color:var(--dc-muted);padding-bottom:26px;font-size:17px}\r
.dental-template__footer{margin-top:var(--dc-space);padding:clamp(56px, 7cqi, 120px) var(--dc-pad) 28px;background:var(--dc-stage);color:#eef1f6;border-radius:calc(var(--dc-radius) * 1.4) calc(var(--dc-radius) * 1.4) 0 0;--dc-line:var(--cg-border, #eef1f624);--dc-muted:var(--cg-muted, #eef1f69e)}\r
.dental-template__footer em{color:color-mix(in srgb, var(--dc-accent) 55%, #fff)}\r
.dental-template__cta{flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:28px;padding-bottom:clamp(48px,6cqi,100px);display:flex}\r
.dental-template__cta h2{font-family:var(--dc-display);letter-spacing:-.025em;padding-bottom:.06em;font-size:clamp(48px,8cqi,164px);line-height:1}\r
.dental-template__footer-cols{border-top:1px solid var(--dc-line);grid-template-columns:repeat(4,minmax(0,1fr));gap:28px;padding-top:32px;font-size:15.5px;display:grid}\r
.dental-template__footer-cols>div{align-content:start;gap:12px;display:grid}\r
.dental-template__footer-cols ul{gap:4px;display:grid}\r
.dental-template__footer-cols a{color:#eef1f6db;transition:color .3s}\r
.dental-template__footer-cols a:hover{color:#fff}\r
.dental-template__wordmark{width:100%;height:auto;margin-top:clamp(48px,6cqi,110px);overflow:visible}\r
.dental-template__wordmark text{font-family:var(--dc-display);letter-spacing:-.025em;fill:color-mix(in srgb, var(--dc-accent) 55%, #fff);font-size:100px;font-weight:500}\r
.dental-template__legal{color:var(--dc-muted);flex-wrap:wrap;justify-content:space-between;gap:10px 24px;margin-top:26px;font-size:13px;display:flex}\r
@container (width<=1180px){.dental-template__nav-links{display:none}\r
.dental-template__burger{display:block}\r
.dental-template__hero-foot{grid-template-columns:minmax(0,1fr) auto}\r
.dental-template__proof{grid-column:1/-1;justify-content:flex-start}\r
.dental-template__team{grid-template-columns:repeat(2,minmax(0,1fr))}\r
.dental-template__reviews{grid-template-columns:1fr}}\r
@container (width<=900px){.dental-template__hero-foot,.dental-template__finder-grid,.dental-template__fees-grid,.dental-template__visit-grid,.dental-template__faq,.dental-template__shade{grid-template-columns:minmax(0,1fr)}\r
.dental-template__hero-frame{aspect-ratio:4/3.6}\r
.dental-template__answer{position:relative;top:0}\r
.dental-template__studio-grid{grid-template-columns:minmax(0,1fr)}\r
.dental-template__studio-pin{display:none}\r
.dental-template__comforts{gap:48px;display:grid}\r
.dental-template__comforts li{opacity:1;border-top:0;min-height:0;padding-top:0}\r
.dental-template__comfort-photo{aspect-ratio:4/3;object-fit:cover;border-radius:var(--dc-radius);background:var(--dc-panel);width:100%;margin-bottom:6px;display:block!important}\r
.dental-template__facts{grid-template-columns:repeat(2,minmax(0,1fr))}\r
.dental-template__facts>div:nth-child(3){border-left:0}\r
.dental-template__facts>div:nth-child(n+3){border-top:1px solid var(--dc-line)}\r
.dental-template__footer-cols{grid-template-columns:repeat(2,minmax(0,1fr))}}\r
@container (width<=720px){.dental-template__status{display:none}\r
.dental-template__sheet-foot span,.dental-template__info-label .dental-template__status{display:inline-flex}\r
.dental-template__quotes{grid-template-columns:minmax(0,1fr)}\r
.dental-template__team{scroll-snap-type:x mandatory;margin-inline:calc(var(--dc-pad) * -1);padding-inline:var(--dc-pad);scroll-padding-inline:var(--dc-pad);scrollbar-width:none;display:flex;overflow-x:auto}\r
.dental-template__team li{scroll-snap-align:start;flex:none;width:72%}\r
.dental-template__portrait img{filter:none}\r
.dental-template__swatches>div{grid-template-columns:repeat(8,minmax(0,1fr));gap:5px}\r
.dental-template__swatches button{padding-bottom:5px;font-size:10px}\r
.dental-template__pair,.dental-template__answer-body dl{grid-template-columns:minmax(0,1fr)}\r
.dental-template__answer-body dl>div+div{border-left:0;border-top:1px solid var(--dc-line);padding-left:0}\r
.dental-template__answer-body dl>div{justify-content:space-between;align-items:baseline;padding:12px 0;display:flex}\r
.dental-template__answer-body dd{margin:0}\r
.dental-template__ticker{flex-direction:column;align-items:stretch;gap:14px}}\r
@container (width<=520px){.dental-template__nav{padding-top:10px}\r
.dental-template__nav-cta{display:none}\r
.dental-template__nav-pill{padding-left:16px}\r
.dental-template__hero-frame{aspect-ratio:4/4.6}\r
.dental-template__slot{left:calc(var(--dc-pad) + 12px);right:calc(var(--dc-pad) + 12px);padding:14px 14px 14px 18px;bottom:12px}\r
.dental-template__actions>*{flex:auto}\r
.dental-template__fee-table li{flex-wrap:wrap}\r
.dental-template__fee-dots{display:none}\r
.dental-template__fee-table li>span:first-child{flex:60%}\r
.dental-template__footer-cols{grid-template-columns:minmax(0,1fr)}\r
.dental-template__cta .dental-template__button--big{width:100%}}\r
@media (prefers-reduced-motion:reduce){.dental-template *,.dental-template :before,.dental-template :after{transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}\r
.dental-template [data-reveal]{opacity:1;transform:none}\r
.dental-template__ticker ul{animation:none}}\`;\r
\r
/**\r
 * DentalClinicTemplate — a whole site for a dental clinic, set up like a calm\r
 * modern studio in porcelain white and cobalt, with sections made only for\r
 * it: a floating pill navbar that knows if the clinic is open, a big type\r
 * hero whose photo widens to the full page as you scroll, a ticker of\r
 * insurers, a "what brings you in?" treatment finder, a pinned story about\r
 * the rooms, a whitening shade guide you can play with, numbers that count\r
 * up, the team, fees with a membership toggle, reviews, a booking card with\r
 * real days and free times, questions and answers, and a footer whose\r
 * wordmark fills the full width. Change the words and photos right here.\r
 * Dark or light theme, one accent colour. Zero dependencies.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own, or swap photo() for your own image URLs.\r
 * Fonts: Funnel Display and Funnel Sans from Google Fonts (set fonts={false}\r
 * to load your own).\r
 */\r
export interface DentalClinicTemplateProps {\r
  /** Clinic name, used in the navbar and the big footer wordmark. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** One accent colour for buttons, the shade guide and highlights. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Load Funnel Display and Funnel Sans from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  hero: '1777331903190-341a3dd0441b',\r
  chair: '1728342057953-94bfad8f0e7e',\r
  room: '1629909613654-28e377c37b09',\r
  plant: '1603472218083-7a8eb036e840',\r
  lounge: '1637665759389-41818b867562',\r
  mirror: '1698749778813-ad5f2814e50f',\r
  tools: '1606811856475-5e6fcdc6e509',\r
  implant: '1771442873035-474765b40ac6',\r
  aligner: '1777793636393-a0fec488f3fb',\r
  smile: '1654373535457-383a0a4d00f9',\r
  checkup: '1663755489920-5e09f66d011a',\r
  child: '1631051103633-24959376b92d',\r
  mei: '1758600587683-d86675a2f6e9',\r
  daniel: '1758691463582-11aea602cd4a',\r
  arjun: '1612349317150-e413f6a5b16d',\r
  clara: '1559839734-2b71ea197ec2',\r
  hannah: '1489278353717-f64c6ee8a4d2',\r
  amara: '1684607632599-748b1792a116',\r
};\r
\r
const WIDTHS = [480, 800, 1200, 1800, 2400];\r
\r
/** One Unsplash photo at a given width (and an optional height for a fixed crop). */\r
function photo(id: string, w: number, h?: number) {\r
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=78&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;\r
}\r
function srcSet(id: string, max = 2400) {\r
  return WIDTHS.filter((w) => w <= max)\r
    .map((w) => \`\${photo(id, w)} \${w}w\`)\r
    .join(', ');\r
}\r
\r
const PHONE = '+1 (604) 555-0142';\r
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;\r
const ZONE = 'America/Vancouver';\r
const STREET = '1180 Marine Drive, second floor';\r
const CITY = 'North Vancouver, BC V7P 1S8';\r
\r
const NAV = [\r
  { label: 'Treatments', href: '#dc-treatments' },\r
  { label: 'The studio', href: '#dc-studio' },\r
  { label: 'Team', href: '#dc-team' },\r
  { label: 'Fees', href: '#dc-fees' },\r
  { label: 'Visit', href: '#dc-visit' },\r
];\r
\r
/** Opening hours in minutes from midnight, Sunday first. null is closed. */\r
const HOURS: ([number, number] | null)[] = [null, [480, 1140], [480, 1140], [480, 1140], [480, 1140], [480, 1020], [540, 900]];\r
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];\r
\r
const INSURERS = ['Pacific Blue Cross', 'Sun Life', 'Manulife', 'Canada Life', 'Green Shield', 'Desjardins', 'Great-West', 'Equitable'];\r
\r
const REASONS = [\r
  {\r
    key: 'checkup',\r
    label: 'A check-up',\r
    title: 'Check-up and clean',\r
    text: 'A full exam, a gentle clean with our hygienist and photos of every tooth, so you see exactly what we see.',\r
    time: '50 min',\r
    price: '$145',\r
    plan: 'Included',\r
    photo: PHOTO.checkup,\r
    alt: 'A dentist in blue gloves checking a smiling man’s teeth in a bright room',\r
  },\r
  {\r
    key: 'pain',\r
    label: 'A toothache',\r
    title: 'Same-day emergency visit',\r
    text: 'Call before 11 and we will see you today. We find the cause, stop the pain and talk you through every option first.',\r
    time: '30 min',\r
    price: '$95',\r
    plan: '$0',\r
    photo: PHOTO.tools,\r
    alt: 'A dental mirror and a probe resting on a white surface',\r
  },\r
  {\r
    key: 'whiter',\r
    label: 'Whiter teeth',\r
    title: 'Whitening, made to measure',\r
    text: 'Custom trays you wear at home and one visit to check the shade. Most people go six to eight shades lighter.',\r
    time: '2 visits',\r
    price: '$420',\r
    plan: '$336',\r
    photo: PHOTO.smile,\r
    alt: 'A close-up of a smile with even, white teeth',\r
  },\r
  {\r
    key: 'straighter',\r
    label: 'Straighter teeth',\r
    title: 'Clear aligners',\r
    text: 'A 3D scan instead of moulds, a preview of your new smile before you start, and aligners almost nobody notices.',\r
    time: '6 to 14 months',\r
    price: 'from $3,200',\r
    plan: 'from $2,880',\r
    photo: PHOTO.aligner,\r
    alt: 'A woman pressing a clear aligner onto her upper teeth',\r
  },\r
  {\r
    key: 'missing',\r
    label: 'A missing tooth',\r
    title: 'Implants and crowns',\r
    text: 'A titanium root and a porcelain crown, shaped in our own lab and matched to the teeth around it.',\r
    time: '3 visits',\r
    price: 'from $3,900',\r
    plan: 'from $3,510',\r
    photo: PHOTO.implant,\r
    alt: 'A gloved hand holding a dental implant with its porcelain crown',\r
  },\r
  {\r
    key: 'child',\r
    label: 'My child’s visit',\r
    title: 'Dentistry for children',\r
    text: 'A ride up and down in the chair, a count of every tooth and a sticker on the way out. Under fives come free.',\r
    time: '30 min',\r
    price: '$70',\r
    plan: 'Included',\r
    photo: PHOTO.child,\r
    alt: 'A smiling boy giving a thumbs up from the dental chair',\r
  },\r
  {\r
    key: 'nervous',\r
    label: 'I’m nervous',\r
    title: 'Calm care, at your pace',\r
    text: 'A longer first visit with no treatment at all, just a chat. Lift a hand and we stop. Gentle sedation if you would like it.',\r
    time: '45 min',\r
    price: 'Free',\r
    plan: 'Free',\r
    photo: PHOTO.plant,\r
    alt: 'A quiet corner with a leather chair and a tall green plant',\r
  },\r
];\r
\r
const COMFORTS = [\r
  {\r
    title: 'Rooms with windows',\r
    text: 'Every treatment room looks out over trees, not a wall. Daylight is calmer, and it helps us match the shade of a crown.',\r
    photo: PHOTO.chair,\r
    alt: 'A white dental chair in a bright room with a tall window',\r
  },\r
  {\r
    title: 'A lounge, not a waiting room',\r
    text: 'Fresh coffee, soft chairs and no television. Most people wait less than five minutes, but you will not mind if you do.',\r
    photo: PHOTO.lounge,\r
    alt: 'Two pale blue armchairs and a potted plant against a soft blue wall',\r
  },\r
  {\r
    title: 'Lift a hand and we stop',\r
    text: 'We agree a signal before we begin. Raise your hand and everything pauses, no questions asked, for as long as you need.',\r
    photo: PHOTO.room,\r
    alt: 'A tidy treatment room with a dental chair and white cabinets',\r
  },\r
  {\r
    title: 'Numbing that does not sting',\r
    text: 'A cool gel first, then a slow, warmed anaesthetic. Most patients tell us they never felt the needle at all.',\r
    photo: PHOTO.mirror,\r
    alt: 'A dental mirror held up in front of a softly blurred dental chair',\r
  },\r
];\r
\r
/** The classic shade guide, lightest first. */\r
const SHADES = [\r
  { name: 'B1', hex: '#f4efe2' },\r
  { name: 'A1', hex: '#f0e7d3' },\r
  { name: 'B2', hex: '#ece0c7' },\r
  { name: 'D2', hex: '#e8ddca' },\r
  { name: 'A2', hex: '#e9d9bb' },\r
  { name: 'C1', hex: '#e5dac6' },\r
  { name: 'C2', hex: '#dfd1b5' },\r
  { name: 'D4', hex: '#ddcca9' },\r
  { name: 'A3', hex: '#e1c99f' },\r
  { name: 'D3', hex: '#dacaad' },\r
  { name: 'B3', hex: '#dfc495' },\r
  { name: 'A3.5', hex: '#d8bb8d' },\r
  { name: 'B4', hex: '#d6b683' },\r
  { name: 'C3', hex: '#cfbd9b' },\r
  { name: 'A4', hex: '#ccae7f' },\r
  { name: 'C4', hex: '#c2a984' },\r
];\r
\r
/** Six front teeth along a gentle smile line: x, width, height, drop. */\r
// Six upper front teeth: canine, lateral, central, central, lateral, canine.\r
// x and w place each tooth, b is the biting edge, gum is the top of the gum arch over it.\r
const TEETH = [\r
  { x: 14, w: 54, b: 128, gum: 30, canine: true },\r
  { x: 72, w: 56, b: 126, gum: 37, canine: false },\r
  { x: 132, w: 68, b: 146, gum: 31, canine: false },\r
  { x: 204, w: 68, b: 146, gum: 31, canine: false },\r
  { x: 276, w: 56, b: 126, gum: 37, canine: false },\r
  { x: 336, w: 54, b: 128, gum: 30, canine: true },\r
];\r
\r
\r
const FACTS = [\r
  { value: 18, decimals: 0, suffix: '', label: 'Years on Marine Drive' },\r
  { value: 12400, decimals: 0, suffix: '+', label: 'Patients who call us their dentist' },\r
  { value: 4.9, decimals: 1, suffix: '', label: 'Average from 1,240 reviews' },\r
  { value: 97, decimals: 0, suffix: '%', label: 'Seen the same day they called in pain' },\r
];\r
\r
const TEAM = [\r
  { name: 'Dr Mei Tan', role: 'Principal dentist', good: 'Nervous patients and second opinions', photo: PHOTO.mei },\r
  { name: 'Dr Daniel Reyes', role: 'Implant dentist', good: 'Implants, crowns and bridges', photo: PHOTO.daniel },\r
  { name: 'Dr Arjun Mehta', role: 'Orthodontist', good: 'Clear aligners for grown-ups', photo: PHOTO.arjun },\r
  { name: 'Clara Novak', role: 'Hygienist', good: 'Deep cleans and fresh starts', photo: PHOTO.clara },\r
];\r
\r
const FEES = [\r
  { name: 'New patient exam and X-rays', price: 145, plan: 0 },\r
  { name: 'Hygienist clean', price: 120, plan: 0 },\r
  { name: 'Emergency visit', price: 95, plan: 0 },\r
  { name: 'White filling', price: 180, plan: 162 },\r
  { name: 'Whitening, home kit', price: 420, plan: 336 },\r
  { name: 'Porcelain crown', price: 1350, plan: 1215 },\r
];\r
\r
const PLAN = {\r
  name: 'Studio Plan',\r
  price: 24,\r
  items: ['Two check-ups and cleans a year', 'All X-rays and emergency visits', '10% off treatment, 20% off whitening', 'Cancel any month, no forms'],\r
};\r
\r
const STARS = [\r
  { stars: 5, share: 91 },\r
  { stars: 4, share: 7 },\r
  { stars: 3, share: 1 },\r
  { stars: 2, share: 1 },\r
  { stars: 1, share: 0 },\r
];\r
\r
const REVIEWS = [\r
  {\r
    text: 'I had not been to a dentist in eleven years. Dr Tan spent the first visit just talking, and I booked my clean on the way out.',\r
    name: 'Hannah W.',\r
    meta: 'Patient since 2023',\r
    photo: PHOTO.hannah,\r
  },\r
  {\r
    text: 'Clear prices before anything started and a room with a view of the trees. My kids now ask when they can go back.',\r
    name: 'Amara O.',\r
    meta: 'Family plan',\r
    photo: PHOTO.amara,\r
  },\r
  {\r
    text: 'Called at 8 with a cracked molar, sat in the chair at 10:20 and was back at work by lunch. Calm, quick and kind.',\r
    name: 'Ravi S.',\r
    meta: 'Emergency visit',\r
    photo: '',\r
  },\r
];\r
\r
const FAQ = [\r
  {\r
    q: 'Do you take new patients?',\r
    a: 'Yes, every week. Book online or call, and we will find you a first visit within seven days, usually sooner.',\r
  },\r
  {\r
    q: 'Do you bill my insurance directly?',\r
    a: 'We send the claim for you with most plans, so you only pay your share on the day. Bring your plan card to the first visit.',\r
  },\r
  {\r
    q: 'I am very nervous. What happens first?',\r
    a: 'A free 45 minute visit with no treatment. We talk, show you the room and agree a stop signal. You decide what happens next.',\r
  },\r
  {\r
    q: 'How much does a check-up cost?',\r
    a: 'A new patient exam with X-rays is $145, and a clean with our hygienist is $120. Both are included in the Studio Plan.',\r
  },\r
  {\r
    q: 'Can I come in the evening?',\r
    a: 'We are open until 7 pm Monday to Thursday and on Saturday mornings, so you rarely need to miss work or school.',\r
  },\r
];\r
\r
const SLOTS = ['8:00', '9:10', '10:20', '11:40', '1:30', '2:50', '4:10', '5:30'];\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Funnel+Sans:ital,wght@0,300..800;1,300..800&display=swap';\r
\r
function useFonts(on: boolean) {\r
  useEffect(() => {\r
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;\r
    const link = document.createElement('link');\r
    link.rel = 'stylesheet';\r
    link.href = FONTS_URL;\r
    document.head.appendChild(link);\r
  }, [on]);\r
}\r
\r
/** Dark or light text for a background colour, whichever reads better. */\r
function textOn(hex: string) {\r
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());\r
  if (!m) return '#ffffff';\r
  const n = parseInt(m[1]!, 16);\r
  const lin = (c: number) => {\r
    const s = c / 255;\r
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);\r
  };\r
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);\r
  return l > 0.4 ? '#0d1626' : '#ffffff';\r
}\r
\r
/** A time of day in minutes, written like "7 pm" or "10:20 am". */\r
function clock(m: number) {\r
  const h = Math.floor(m / 60);\r
  return \`\${((h + 11) % 12) + 1}\${m % 60 ? \`:\${String(m % 60).padStart(2, '0')}\` : ''} \${h >= 12 ? 'pm' : 'am'}\`;\r
}\r
\r
/** Minutes from midnight for a slot like "1:30" (times before 8 are afternoon). */\r
function slotMinutes(slot: string) {\r
  const [h, m] = slot.split(':').map(Number);\r
  return (h! < 8 ? h! + 12 : h!) * 60 + m!;\r
}\r
function slotLabel(slot: string) {\r
  return clock(slotMinutes(slot));\r
}\r
\r
interface Day {\r
  key: string;\r
  offset: number;\r
  weekday: number;\r
  date: number;\r
  month: string;\r
}\r
\r
/** The next open days, starting today. */\r
function openDays(now: Date, count: number): Day[] {\r
  const days: Day[] = [];\r
  for (let i = 0; days.length < count && i < 30; i++) {\r
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);\r
    if (!HOURS[d.getDay()]) continue;\r
    days.push({\r
      key: d.toDateString(),\r
      offset: i,\r
      weekday: d.getDay(),\r
      date: d.getDate(),\r
      month: d.toLocaleString('en-US', { month: 'short' }),\r
    });\r
  }\r
  return days;\r
}\r
\r
/** The times on a day, and whether each one is already booked. */\r
function daySlots(day: Day, now: Date) {\r
  const hours = HOURS[day.weekday];\r
  const nowMin = now.getHours() * 60 + now.getMinutes();\r
  return SLOTS.filter((s) => hours && slotMinutes(s) >= hours[0] && slotMinutes(s) + 50 <= hours[1]).map((s) => {\r
    const seed = (day.date * 37 + slotMinutes(s) * 11 + day.weekday * 5) % 7;\r
    const past = day.offset === 0 && slotMinutes(s) < nowMin + 60;\r
    return { slot: s, taken: past || seed === 0 || seed === 3 };\r
  });\r
}\r
\r
function dayName(day: Day) {\r
  if (day.offset === 0) return 'Today';\r
  if (day.offset === 1) return 'Tomorrow';\r
  return DAY_NAMES[day.weekday];\r
}\r
\r
/** Whether the clinic is open right now, in its own time zone. */\r
function useClinicClock() {\r
  const [now, setNow] = useState<Date | null>(null);\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const id = window.setInterval(() => setNow(new Date()), 30000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      window.clearInterval(id);\r
    };\r
  }, []);\r
  if (!now) return { now, known: false, open: false, weekday: -1, note: '' };\r
  const parts = new Intl.DateTimeFormat('en-US', {\r
    hour: '2-digit',\r
    minute: '2-digit',\r
    weekday: 'short',\r
    hourCycle: 'h23',\r
    timeZone: ZONE,\r
  }).formatToParts(now);\r
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';\r
  const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));\r
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));\r
  const hours = HOURS[weekday];\r
  const open = !!hours && minutes >= hours[0] && minutes < hours[1];\r
  const note = open && hours ? \`Open until \${clock(hours[1])}\` : 'Closed now';\r
  return { now, known: true, open, weekday, note };\r
}\r
\r
/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */\r
function useReveal(root: RefObject<HTMLElement | null>, scrollContainer?: RefObject<HTMLElement | null>) {\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el) return;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));\r
    if (!('IntersectionObserver' in window)) {\r
      items.forEach((i) => i.setAttribute('data-shown', ''));\r
      return;\r
    }\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        entries.forEach((e) => {\r
          if (e.isIntersecting) {\r
            e.target.setAttribute('data-shown', '');\r
            io.unobserve(e.target);\r
          }\r
        });\r
      },\r
      { root: scrollContainer?.current ?? null, threshold: 0.12 },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [root, scrollContainer]);\r
}\r
\r
/**\r
 * Writes --dc-p on every [data-scroll] element once per frame: 0 when the\r
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.\r
 * Also reports whether the page has scrolled, for the navbar.\r
 */\r
function useScrollProgress(\r
  root: RefObject<HTMLElement | null>,\r
  scrollContainer: RefObject<HTMLElement | null> | undefined,\r
  onScrolled: (scrolled: boolean) => void,\r
) {\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el) return;\r
    const target: HTMLElement | Window = scrollContainer?.current ?? window;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    let frame = 0;\r
    const update = () => {\r
      frame = 0;\r
      const view = !(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect();\r
      onScrolled((!(target instanceof HTMLElement) ? window.scrollY : target.scrollTop) > 24);\r
      items.forEach((item) => {\r
        if (still.matches) {\r
          item.style.setProperty('--dc-p', '1');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (view.top + view.height - r.top) / (view.height + r.height);\r
        item.style.setProperty('--dc-p', Math.min(1, Math.max(0, p)).toFixed(4));\r
      });\r
    };\r
    const queue = () => {\r
      if (!frame) frame = requestAnimationFrame(update);\r
    };\r
    update();\r
    target.addEventListener('scroll', queue, { passive: true });\r
    window.addEventListener('resize', queue);\r
    return () => {\r
      cancelAnimationFrame(frame);\r
      target.removeEventListener('scroll', queue);\r
      window.removeEventListener('resize', queue);\r
    };\r
  }, [root, scrollContainer, onScrolled]);\r
}\r
\r
/** A number that counts up once it scrolls into view. */\r
function Count({\r
  value,\r
  decimals,\r
  suffix,\r
  scrollContainer,\r
}: {\r
  value: number;\r
  decimals: number;\r
  suffix: string;\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
}) {\r
  const ref = useRef<HTMLSpanElement>(null);\r
  const [n, setN] = useState(value);\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (!el || !('IntersectionObserver' in window)) return;\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    let raf = 0;\r
    const resetFrame = requestAnimationFrame(() => setN(0));\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (!e!.isIntersecting) return;\r
        io.disconnect();\r
        let begin = -1;\r
        const tick = (t: number) => {\r
          if (begin < 0) begin = t;\r
          const p = Math.min(1, Math.max(0, (t - begin) / 1700));\r
          setN(value * (1 - Math.pow(1 - p, 4)));\r
          if (p < 1) raf = requestAnimationFrame(tick);\r
        };\r
        raf = requestAnimationFrame(tick);\r
      },\r
      { root: scrollContainer?.current ?? null, threshold: 0.4 },\r
    );\r
    io.observe(el);\r
    return () => {\r
      cancelAnimationFrame(resetFrame);\r
      io.disconnect();\r
      cancelAnimationFrame(raf);\r
    };\r
  }, [value, scrollContainer]);\r
  return (\r
    <span ref={ref}>\r
      {Math.max(0, n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}\r
      {suffix}\r
    </span>\r
  );\r
}\r
\r
/** A small porcelain tooth for the logo. */\r
function Mark() {\r
  return (\r
    <svg className="dental-template__mark" viewBox="0 0 32 32" aria-hidden="true">\r
      <path d="M9.5 4.5c2.6 0 4 1.4 6.5 1.4s3.9-1.4 6.5-1.4c4 0 6 3.2 6 7.2 0 4.6-2.2 7.4-3.2 11.6-.7 2.9-1.3 5.2-3.1 5.2-2.4 0-2.2-6.9-6.2-6.9s-3.8 6.9-6.2 6.9c-1.8 0-2.4-2.3-3.1-5.2-1-4.2-3.2-7-3.2-11.6 0-4 2-7.2 6-7.2Z" />\r
    </svg>\r
  );\r
}\r
\r
/** A wordmark that fills its row exactly, whatever the name. */\r
function Wordmark({ text }: { text: string }) {\r
  const ref = useRef<SVGTextElement>(null);\r
  const [box, setBox] = useState('0 -80 1000 100');\r
  useLayoutEffect(() => {\r
    const fit = () => {\r
      const b = ref.current?.getBBox();\r
      if (b && b.width) setBox(\`\${b.x} \${b.y} \${b.width} \${b.height}\`);\r
    };\r
    fit();\r
    document.fonts?.ready.then(fit);\r
  }, [text]);\r
  return (\r
    <svg style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__wordmark" viewBox={box} aria-hidden="true">\r
      <text ref={ref} x="0" y="0">\r
        {text}\r
      </text>\r
    </svg>\r
  );\r
}\r
\r
/** Six front teeth in one shade. */\r
function toothPath({ x, w, b, canine }: (typeof TEETH)[number]) {\r
  const top = 10;\r
  const inset = w * 0.06;\r
  const left = x + inset;\r
  const right = x + w - inset;\r
  if (canine) {\r
    const mid = x + w / 2;\r
    return \`M\${x} \${top} H\${x + w} C\${right + 2} \${b - 46} \${right} \${b - 14} \${mid + 9} \${b + 1} Q\${mid} \${b + 8} \${mid - 9} \${b + 1} C\${left} \${b - 14} \${left - 2} \${b - 46} \${x} \${top} Z\`;\r
  }\r
  const r = w * 0.3;\r
  return \`M\${x} \${top} H\${x + w} C\${right + 2} \${b - r * 2} \${right} \${b} \${right - r} \${b} Q\${x + w / 2} \${b + 3} \${left + r} \${b} C\${left} \${b} \${left - 2} \${b - r * 2} \${x} \${top} Z\`;\r
}\r
\r
const GUM_TOP = 'M0 46 C2 14 70 0 202 0 C334 0 402 14 404 46';\r
const TEETH_CLIP = \`\${GUM_TOP} V160 H0 Z\`;\r
\r
function gumPath() {\r
  const edge = 46;\r
  const papilla = 56;\r
  let d = GUM_TOP;\r
  for (let i = TEETH.length - 1; i >= 0; i--) {\r
    const t = TEETH[i]!;\r
    const startX = i === TEETH.length - 1 ? 404 : t.x + t.w + 2;\r
    const endX = i === 0 ? 0 : t.x - 2;\r
    const startY = i === TEETH.length - 1 ? edge : papilla;\r
    const endY = i === 0 ? edge : papilla;\r
    if (i === TEETH.length - 1) d += \` L\${startX} \${startY}\`;\r
    d += \` Q\${t.x + t.w / 2} \${2 * t.gum - papilla} \${endX} \${endY}\`;\r
  }\r
  return \`\${d} Z\`;\r
}\r
\r
const GUM = gumPath();\r
\r
function Teeth({ hex, name }: { hex: string; name: string }) {\r
  return (\r
    <svg className="dental-template__teeth" viewBox="0 0 404 160" role="img" aria-label={\`Six front teeth in shade \${name}\`}>\r
      <defs>\r
        <clipPath id="dental-template-teeth-clip">\r
          <path d={TEETH_CLIP} />\r
        </clipPath>\r
      </defs>\r
      <g clipPath="url(#dental-template-teeth-clip)">\r
        {TEETH.map((t, i) => (\r
          <g key={i}>\r
            <path className="dental-template__tooth" style={{ fill: hex }} d={toothPath(t)} />\r
            <path\r
              className="dental-template__edge"\r
              d={\`M\${t.x + t.w * 0.2} \${t.b - 16} Q\${t.x + t.w / 2} \${t.b - 8} \${t.x + t.w * 0.8} \${t.b - 16}\`}\r
            />\r
            <path\r
              className="dental-template__shine"\r
              d={\`M\${t.x + t.w * 0.26} \${t.gum + 26} Q\${t.x + t.w * 0.2} \${(t.gum + t.b) / 2} \${t.x + t.w * 0.3} \${t.b - 26}\`}\r
            />\r
          </g>\r
        ))}\r
      </g>\r
      <path className="dental-template__gum" d={GUM} />\r
    </svg>\r
  );\r
}\r
\r
export default function DentalClinicTemplate({\r
  brand = 'Porcelain',\r
  theme = 'light',\r
  decoration = 'default',\r
  accent = '#2B4BD8',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: DentalClinicTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const booking = useRef<HTMLElement>(null);\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  const [reason, setReason] = useState(0);\r
  const [comfort, setComfort] = useState(0);\r
  const [start, setStart] = useState(8);\r
  const [days, setDays] = useState(10);\r
  const [plan, setPlan] = useState(false);\r
  const [dayKey, setDayKey] = useState('');\r
  const [slot, setSlot] = useState('');\r
  const [visitReason, setVisitReason] = useState(REASONS[0]!.key);\r
  const [sent, setSent] = useState('');\r
  const clinic = useClinicClock();\r
  useFonts(fonts);\r
  useReveal(root, scrollContainer);\r
  useScrollProgress(root, scrollContainer, setScrolled);\r
\r
  // Close the phone menu with Escape.\r
  useEffect(() => {\r
    if (!menu) return;\r
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);\r
    window.addEventListener('keydown', key);\r
    return () => window.removeEventListener('keydown', key);\r
  }, [menu]);\r
\r
  // The comfort in the middle of the view is the one shown in the pinned photo.\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el || !('IntersectionObserver' in window)) return;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-comfort]'));\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        entries.forEach((e) => {\r
          if (e.isIntersecting) setComfort(Number((e.target as HTMLElement).dataset['comfort']));\r
        });\r
      },\r
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [scrollContainer]);\r
\r
  const calendar = clinic.now ? openDays(clinic.now, 10) : [];\r
  const freeDay = calendar.find((d) => clinic.now && daySlots(d, clinic.now).some((s) => !s.taken));\r
  const activeDay = calendar.find((d) => d.key === dayKey) ?? freeDay;\r
  const times = activeDay && clinic.now ? daySlots(activeDay, clinic.now) : [];\r
  const firstSlot = freeDay && clinic.now ? daySlots(freeDay, clinic.now).find((s) => !s.taken) : undefined;\r
  const firstFree = freeDay && firstSlot ? \`\${dayName(freeDay)}, \${slotLabel(firstSlot.slot)}\` : '';\r
\r
  const shade = Math.max(0, start - Math.round((days / 14) * 8));\r
  const lighter = start - shade;\r
  const picked = REASONS[reason]!;\r
\r
  const bookThis = () => {\r
    setVisitReason(picked.key);\r
    setSent('');\r
    booking.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });\r
  };\r
\r
  const send = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    if (!activeDay || !slot) return;\r
    const code = brand.replace(/[^a-z]/gi, '').slice(0, 2).toUpperCase() || 'DC';\r
    setSent(\`\${dayName(activeDay)} \${activeDay.date} \${activeDay.month}, \${slotLabel(slot)}. Reference \${code}-\${Math.floor(1000 + Math.random() * 9000)}.\`);\r
  };\r
\r
  const style = {\r
    fontFamily: 'var(--cg-font-body, revert-layer)',\r
    '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--dc-accent': \`var(--cg-accent, \${accent})\`,\r
    '--dc-on-accent': textOn(accent),\r
  } as CSSProperties;\r
\r
  return (\r
    <div ref={root} className={\`dental-template \${className}\`} data-theme={theme} style={style}>\r
      <style>{STYLES}</style>\r
      {/* ── Navbar ─────────────────────────────────────────── */}\r
      <nav\r
        className="dental-template__nav"\r
        data-scrolled={scrolled ? '' : undefined}\r
        data-open={menu ? '' : undefined}\r
        aria-label="Main"\r
      >\r
        <div className="dental-template__nav-pill">\r
          <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} href="#dc-top" className="dental-template__brand" onClick={() => setMenu(false)}>\r
            <Mark />\r
            <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{brand}</span>\r
          </a>\r
          <ul className="dental-template__nav-links">\r
            {NAV.map((n) => (\r
              <li key={n.href}>\r
                <a href={n.href}>{n.label}</a>\r
              </li>\r
            ))}\r
          </ul>\r
          <span className="dental-template__status" data-open={clinic.open ? '' : undefined}>\r
            <i aria-hidden="true" />\r
            {clinic.known ? clinic.note : 'Mon to Sat'}\r
          </span>\r
          <a href="#dc-visit" className="dental-template__nav-cta">\r
            Book a visit\r
          </a>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            type="button"\r
            className="dental-template__burger"\r
            aria-expanded={menu}\r
            aria-controls="dc-sheet"\r
            onClick={() => setMenu((m) => !m)}\r
          >\r
            <span className="dental-template__burger-lines" aria-hidden="true" />\r
            <span className="dental-template__sr">{menu ? 'Close menu' : 'Open menu'}</span>\r
          </button>\r
        </div>\r
        <div id="dc-sheet" className="dental-template__sheet">\r
          <ul>\r
            {NAV.map((n, i) => (\r
              <li key={n.href} style={{ '--dc-i': i } as CSSProperties}>\r
                <a href={n.href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)}>\r
                  {n.label}\r
                </a>\r
              </li>\r
            ))}\r
          </ul>\r
          <div className="dental-template__sheet-foot">\r
            <a href={TEL} tabIndex={menu ? 0 : -1}>\r
              {PHONE}\r
            </a>\r
            <span>{clinic.known ? clinic.note : 'Mon to Sat'}</span>\r
          </div>\r
        </div>\r
      </nav>\r
\r
      {/* ── Hero ───────────────────────────────────────────── */}\r
      <header id="dc-top" className="dental-template__hero">\r
        <p className="dental-template__eyebrow dental-template__rise" style={{ '--dc-i': 0 } as CSSProperties}>\r
          <span aria-hidden="true" />\r
          Dental studio in North Vancouver\r
        </p>\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__title">\r
          <span className="dental-template__line">\r
            <span style={{ '--dc-i': 1 } as CSSProperties}>Dentistry that feels</span>\r
          </span>\r
          <span className="dental-template__line">\r
            <span style={{ '--dc-i': 2 } as CSSProperties}>\r
              like a{' '}\r
              <em>\r
                deep breath.\r
                <svg className="dental-template__arc" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">\r
                  <path d="M6 8 Q200 44 394 8" />\r
                </svg>\r
              </em>\r
            </span>\r
          </span>\r
        </h1>\r
        <div className="dental-template__hero-foot">\r
          <p className="dental-template__lede dental-template__rise" style={{ '--dc-i': 3 } as CSSProperties}>\r
            Gentle, unhurried care for the whole family, in bright rooms with a view of the trees. Clear prices before we start,\r
            and same-day help when it hurts.\r
          </p>\r
          <div className="dental-template__actions dental-template__rise" style={{ '--dc-i': 4 } as CSSProperties}>\r
            <a href="#dc-visit" className="dental-template__button">\r
              Book a visit <span aria-hidden="true">→</span>\r
            </a>\r
            <a href={TEL} className="dental-template__ghost">\r
              Call {PHONE}\r
            </a>\r
          </div>\r
          <div className="dental-template__proof dental-template__rise" style={{ '--dc-i': 5 } as CSSProperties}>\r
            <div className="dental-template__faces" aria-hidden="true">\r
              {[PHOTO.hannah, PHOTO.amara, PHOTO.mei].map((p) => (\r
                <img key={p} src={photo(p, 96, 96)} alt="" loading="lazy" />\r
              ))}\r
            </div>\r
            <p>\r
              <strong>4.9</strong> from 1,240 reviews\r
              <br />\r
              <span>New patients welcome this week</span>\r
            </p>\r
          </div>\r
        </div>\r
        <figure className="dental-template__hero-media" data-scroll>\r
          <div className="dental-template__hero-frame">\r
            <img\r
              src={photo(PHOTO.hero, 1800)}\r
              srcSet={srcSet(PHOTO.hero)}\r
              sizes="100vw"\r
              alt="A dentist in a light shirt chatting with a smiling patient in a bright treatment room"\r
              fetchPriority="high"\r
            />\r
          </div>\r
          <figcaption className="dental-template__slot">\r
            <span>Next free visit</span>\r
            <strong>{firstFree || 'Tomorrow morning'}</strong>\r
            <a href="#dc-visit">\r
              Take it <span aria-hidden="true">→</span>\r
            </a>\r
          </figcaption>\r
        </figure>\r
      </header>\r
\r
      {/* ── Insurers ticker ────────────────────────────────── */}\r
      <section className="dental-template__ticker" aria-label="Insurance plans we bill directly">\r
        <p>We bill your plan directly</p>\r
        <div className="dental-template__ticker-track">\r
          <ul>\r
            {[...INSURERS, ...INSURERS].map((name, i) => (\r
              <li key={i} aria-hidden={i >= INSURERS.length ? true : undefined}>\r
                {name}\r
              </li>\r
            ))}\r
          </ul>\r
        </div>\r
      </section>\r
\r
      {/* ── Treatment finder ───────────────────────────────── */}\r
      <section id="dc-treatments" className="dental-template__section dental-template__finder">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">01 · Treatments</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            What brings you <em>in?</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__finder-grid">\r
          <div className="dental-template__reasons" role="tablist" aria-label="Reasons for a visit" aria-orientation="vertical" data-reveal>\r
            {REASONS.map((r, i) => (\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                key={r.key}\r
                type="button"\r
                role="tab"\r
                id={\`dc-reason-\${r.key}\`}\r
                aria-selected={reason === i}\r
                aria-controls="dc-reason-panel"\r
                tabIndex={reason === i ? 0 : -1}\r
                onClick={() => setReason(i)}\r
                onKeyDown={(e) => {\r
                  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;\r
                  e.preventDefault();\r
                  const next = (reason + (e.key === 'ArrowDown' ? 1 : -1) + REASONS.length) % REASONS.length;\r
                  setReason(next);\r
                  (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();\r
                }}\r
              >\r
                <span className="dental-template__reason-no">{String(i + 1).padStart(2, '0')}</span>\r
                <span className="dental-template__reason-label">{r.label}</span>\r
                <span className="dental-template__reason-arrow" aria-hidden="true">\r
                  →\r
                </span>\r
              </button>\r
            ))}\r
          </div>\r
          <article\r
            id="dc-reason-panel"\r
            className="dental-template__answer"\r
            role="tabpanel"\r
            aria-labelledby={\`dc-reason-\${picked.key}\`}\r
            data-reveal\r
          >\r
            <div className="dental-template__answer-photos">\r
              {REASONS.map((r, i) => (\r
                <img\r
                  key={r.key}\r
                  src={photo(r.photo, 1200, 900)}\r
                  srcSet={\`\${photo(r.photo, 800, 600)} 800w, \${photo(r.photo, 1200, 900)} 1200w, \${photo(r.photo, 1600, 1200)} 1600w\`}\r
                  sizes="(min-width: 900px) 50vw, 100vw"\r
                  alt={i === reason ? r.alt : ''}\r
                  data-on={i === reason ? '' : undefined}\r
                  loading="lazy"\r
                />\r
              ))}\r
            </div>\r
            <div className="dental-template__answer-body" key={picked.key}>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{picked.title}</h3>\r
              <p>{picked.text}</p>\r
              <dl>\r
                <div>\r
                  <dt>Time in the chair</dt>\r
                  <dd>{picked.time}</dd>\r
                </div>\r
                <div>\r
                  <dt>Price</dt>\r
                  <dd style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{picked.price}</dd>\r
                </div>\r
                <div>\r
                  <dt>With the plan</dt>\r
                  <dd>{picked.plan}</dd>\r
                </div>\r
              </dl>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" className="dental-template__button" onClick={bookThis}>\r
                Book this visit <span aria-hidden="true">→</span>\r
              </button>\r
            </div>\r
          </article>\r
        </div>\r
      </section>\r
\r
      {/* ── The studio (pinned photo) ─────────────────────── */}\r
      <section id="dc-studio" className="dental-template__section dental-template__studio">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">02 · The studio</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            Built for calm, <em>down to the chairs.</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__studio-grid">\r
          <div className="dental-template__studio-pin" aria-hidden="true">\r
            {COMFORTS.map((c, i) => (\r
              <img\r
                key={c.title}\r
                src={photo(c.photo, 1200, 1500)}\r
                srcSet={\`\${photo(c.photo, 800, 1000)} 800w, \${photo(c.photo, 1200, 1500)} 1200w\`}\r
                sizes="45vw"\r
                alt=""\r
                data-on={i === comfort ? '' : undefined}\r
                loading="lazy"\r
              />\r
            ))}\r
            <span className="dental-template__studio-count">\r
              {String(comfort + 1).padStart(2, '0')} / {String(COMFORTS.length).padStart(2, '0')}\r
            </span>\r
          </div>\r
          <ol className="dental-template__comforts">\r
            {COMFORTS.map((c, i) => (\r
              <li key={c.title} data-comfort={i} data-on={i === comfort ? '' : undefined}>\r
                <img className="dental-template__comfort-photo" src={photo(c.photo, 900, 700)} alt={c.alt} loading="lazy" />\r
                <span className="dental-template__comfort-no">{String(i + 1).padStart(2, '0')}</span>\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{c.title}</h3>\r
                <p>{c.text}</p>\r
              </li>\r
            ))}\r
          </ol>\r
        </div>\r
      </section>\r
\r
      {/* ── Shade guide ───────────────────────────────────── */}\r
      <section className="dental-template__section dental-template__shade-wrap">\r
        <div className="dental-template__shade" data-reveal>\r
          <div className="dental-template__shade-copy">\r
            <p className="dental-template__kicker">03 · Whitening</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
              See your shade <em>before you start.</em>\r
            </h2>\r
            <p className="dental-template__shade-text">\r
              Pick the shade closest to your teeth today, then slide to see where our two-week home whitening usually takes it.\r
            </p>\r
            <fieldset className="dental-template__swatches">\r
              <legend>Your shade today</legend>\r
              <div>\r
                {SHADES.map((s, i) => (\r
                  <button\r
                    key={s.name}\r
                    type="button"\r
                    aria-pressed={start === i}\r
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--dc-swatch': s.hex } as CSSProperties}\r
                    onClick={() => setStart(i)}\r
                  >\r
                    <span className="dental-template__sr">Shade </span>\r
                    {s.name}\r
                  </button>\r
                ))}\r
              </div>\r
            </fieldset>\r
            <label className="dental-template__range">\r
              <span>\r
                Days of whitening <output>{days}</output>\r
              </span>\r
              <input\r
                type="range"\r
                min={0}\r
                max={14}\r
                step={1}\r
                value={days}\r
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--dc-fill': \`\${(days / 14) * 100}%\` } as CSSProperties}\r
                onChange={(e) => setDays(Number(e.target.value))}\r
              />\r
            </label>\r
          </div>\r
          <div className="dental-template__shade-view">\r
            <Teeth hex={SHADES[shade]!.hex} name={SHADES[shade]!.name} />\r
            <div className="dental-template__shade-result" aria-live="polite">\r
              <p className="dental-template__shade-names">\r
                <span>{SHADES[start]!.name}</span>\r
                <span aria-hidden="true">→</span>\r
                <strong>{SHADES[shade]!.name}</strong>\r
              </p>\r
              <p>\r
                {lighter > 0\r
                  ? \`\${lighter} \${lighter === 1 ? 'shade' : 'shades'} lighter after \${days} \${days === 1 ? 'day' : 'days'}.\`\r
                  : start === 0\r
                    ? 'Already the lightest shade on the guide.'\r
                    : 'Slide to start whitening.'}\r
              </p>\r
            </div>\r
          </div>\r
        </div>\r
      </section>\r
\r
      {/* ── Numbers ────────────────────────────────────────── */}\r
      <section className="dental-template__facts" aria-label="The clinic in numbers">\r
        {FACTS.map((f, i) => (\r
          <div key={f.label} data-reveal style={{ '--dc-i': i } as CSSProperties}>\r
            <p className="dental-template__fact">\r
              <Count value={f.value} decimals={f.decimals} suffix={f.suffix} scrollContainer={scrollContainer} />\r
            </p>\r
            <p className="dental-template__fact-label">{f.label}</p>\r
          </div>\r
        ))}\r
      </section>\r
\r
      {/* ── Team ───────────────────────────────────────────── */}\r
      <section id="dc-team" className="dental-template__section">\r
        <div className="dental-template__head dental-template__head--split" data-reveal>\r
          <div>\r
            <p className="dental-template__kicker">04 · The team</p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
              Four people, <em>one standard.</em>\r
            </h2>\r
          </div>\r
          <p className="dental-template__head-note">\r
            The same dentist at every visit, unless you would like to switch. No rotating locums, and no rushing.\r
          </p>\r
        </div>\r
        <ul className="dental-template__team">\r
          {TEAM.map((t, i) => (\r
            <li key={t.name} data-reveal style={{ '--dc-i': i } as CSSProperties}>\r
              <figure>\r
                <div className="dental-template__portrait">\r
                  <img\r
                    src={photo(t.photo, 800, 1000)}\r
                    srcSet={\`\${photo(t.photo, 500, 625)} 500w, \${photo(t.photo, 800, 1000)} 800w\`}\r
                    sizes="(min-width: 900px) 25vw, 70vw"\r
                    alt={\`Portrait of \${t.name}\`}\r
                    loading="lazy"\r
                  />\r
                </div>\r
                <figcaption>\r
                  <strong>{t.name}</strong>\r
                  <span>{t.role}</span>\r
                  <em>Good with {t.good.toLowerCase()}</em>\r
                </figcaption>\r
              </figure>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      {/* ── Fees ───────────────────────────────────────────── */}\r
      <section id="dc-fees" className="dental-template__section dental-template__fees">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">05 · Fees</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            Prices, <em>in writing.</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__fees-grid">\r
          <div className="dental-template__fee-table" data-reveal>\r
            <div className="dental-template__toggle" role="group" aria-label="Show prices">\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-pressed={!plan} onClick={() => setPlan(false)}>\r
                Pay per visit\r
              </button>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="button" aria-pressed={plan} onClick={() => setPlan(true)}>\r
                With the {PLAN.name}\r
              </button>\r
            </div>\r
            <ul>\r
              {FEES.map((f) => {\r
                const value = plan ? f.plan : f.price;\r
                return (\r
                  <li key={f.name}>\r
                    <span>{f.name}</span>\r
                    <span className="dental-template__fee-dots" aria-hidden="true" />\r
                    {plan && f.plan < f.price && <s>\${f.price.toLocaleString('en-US')}</s>}\r
                    <strong data-free={value === 0 ? '' : undefined}>\r
                      {value === 0 ? 'Included' : \`$\${value.toLocaleString('en-US')}\`}\r
                    </strong>\r
                  </li>\r
                );\r
              })}\r
            </ul>\r
            <p className="dental-template__fine">Prices in CAD. You get a written plan with every price before any treatment starts.</p>\r
          </div>\r
          <aside className="dental-template__plan" data-reveal>\r
            <p className="dental-template__plan-name">{PLAN.name}</p>\r
            <p className="dental-template__plan-price">\r
              <strong>\${PLAN.price}</strong>\r
              <span>a month</span>\r
            </p>\r
            <ul>\r
              {PLAN.items.map((item) => (\r
                <li key={item}>{item}</li>\r
              ))}\r
            </ul>\r
            <a href="#dc-visit" className="dental-template__plan-cta">\r
              Join at your first visit <span aria-hidden="true">→</span>\r
            </a>\r
          </aside>\r
        </div>\r
      </section>\r
\r
      {/* ── Reviews ────────────────────────────────────────── */}\r
      <section className="dental-template__section dental-template__reviews" aria-labelledby="dc-reviews-title">\r
        <div className="dental-template__score" data-reveal>\r
          <p className="dental-template__kicker">06 · Reviews</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} id="dc-reviews-title" className="dental-template__score-big">\r
            4.9\r
          </h2>\r
          <p className="dental-template__score-note">Average from 1,240 reviews on Google</p>\r
          <ul className="dental-template__bars">\r
            {STARS.map((s) => (\r
              <li key={s.stars}>\r
                <span>{s.stars} star</span>\r
                <span className="dental-template__bar">\r
                  <i style={{ '--dc-w': \`\${s.share}%\` } as CSSProperties} />\r
                </span>\r
                <span>{s.share}%</span>\r
              </li>\r
            ))}\r
          </ul>\r
        </div>\r
        <ul className="dental-template__quotes">\r
          {REVIEWS.map((r, i) => (\r
            <li key={r.name} data-reveal style={{ '--dc-i': i } as CSSProperties}>\r
              <blockquote>\r
                <p>“{r.text}”</p>\r
              </blockquote>\r
              <div className="dental-template__who">\r
                {r.photo ? <img src={photo(r.photo, 120, 120)} alt="" loading="lazy" /> : <span aria-hidden="true">{r.name.slice(0, 1)}</span>}\r
                <p>\r
                  <strong>{r.name}</strong>\r
                  <br />\r
                  {r.meta}\r
                </p>\r
              </div>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      {/* ── Booking and visit ──────────────────────────────── */}\r
      <section id="dc-visit" ref={booking} className="dental-template__section dental-template__visit">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">07 · Book</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            Pick a time. <em>We will do the rest.</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__visit-grid">\r
          <div className="dental-template__book" data-reveal>\r
            {sent ? (\r
              <div className="dental-template__done" role="status">\r
                <Mark />\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>You are booked in.</h3>\r
                <p>{sent}</p>\r
                <p className="dental-template__fine">We sent the details by text. Reply to it any time to move or cancel.</p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  className="dental-template__ghost"\r
                  onClick={() => {\r
                    setSent('');\r
                    setSlot('');\r
                  }}\r
                >\r
                  Book another visit\r
                </button>\r
              </div>\r
            ) : (\r
              <form onSubmit={send}>\r
                <label className="dental-template__field">\r
                  <span>What is it for?</span>\r
                  <select style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} value={visitReason} onChange={(e) => setVisitReason(e.target.value)}>\r
                    {REASONS.map((r) => (\r
                      <option style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} key={r.key} value={r.key}>\r
                        {r.title}\r
                      </option>\r
                    ))}\r
                  </select>\r
                </label>\r
                <fieldset className="dental-template__days">\r
                  <legend>Day</legend>\r
                  <div>\r
                    {calendar.length === 0\r
                      ? Array.from({ length: 7 }, (_, i) => <span key={i} className="dental-template__day-ghost" />)\r
                      : calendar.map((d) => (\r
                          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                            key={d.key}\r
                            type="button"\r
                            aria-pressed={activeDay?.key === d.key}\r
                            onClick={() => {\r
                              setDayKey(d.key);\r
                              setSlot('');\r
                            }}\r
                          >\r
                            <span>{d.offset < 2 ? dayName(d) : DAY_NAMES[d.weekday]!.slice(0, 3)}</span>\r
                            <strong>{d.date}</strong>\r
                            <span>{d.month}</span>\r
                          </button>\r
                        ))}\r
                  </div>\r
                </fieldset>\r
                <fieldset className="dental-template__times">\r
                  <legend>Time</legend>\r
                  <div>\r
                    {times.map((t) => (\r
                      <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        key={t.slot}\r
                        type="button"\r
                        disabled={t.taken}\r
                        aria-pressed={slot === t.slot}\r
                        onClick={() => setSlot(t.slot)}\r
                      >\r
                        {slotLabel(t.slot)}\r
                        {t.taken && <span className="dental-template__sr"> (taken)</span>}\r
                      </button>\r
                    ))}\r
                  </div>\r
                </fieldset>\r
                <div className="dental-template__pair">\r
                  <label className="dental-template__field">\r
                    <span>Name</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} name="name" autoComplete="name" required placeholder="Your full name" />\r
                  </label>\r
                  <label className="dental-template__field">\r
                    <span>Mobile</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} name="phone" type="tel" autoComplete="tel" required placeholder="For a reminder text" />\r
                  </label>\r
                </div>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="submit" className="dental-template__button dental-template__submit" disabled={!slot}>\r
                  {slot && activeDay ? \`Book \${dayName(activeDay)} at \${slotLabel(slot)}\` : 'Choose a time'}\r
                  <span aria-hidden="true">→</span>\r
                </button>\r
              </form>\r
            )}\r
          </div>\r
          <aside className="dental-template__info" data-reveal>\r
            <div className="dental-template__info-block">\r
              <p className="dental-template__info-label">Find us</p>\r
              <p>\r
                {STREET}\r
                <br />\r
                {CITY}\r
              </p>\r
              <p className="dental-template__fine">Free parking behind the building. The 239 bus stops at the door.</p>\r
            </div>\r
            <div className="dental-template__info-block">\r
              <p className="dental-template__info-label">\r
                Hours\r
                {clinic.known && (\r
                  <span className="dental-template__status" data-open={clinic.open ? '' : undefined}>\r
                    <i aria-hidden="true" />\r
                    {clinic.open ? 'Open now' : 'Closed now'}\r
                  </span>\r
                )}\r
              </p>\r
              <ul className="dental-template__hours">\r
                {[1, 2, 3, 4, 5, 6, 0].map((d) => {\r
                  const h = HOURS[d];\r
                  return (\r
                    <li key={d} data-today={clinic.weekday === d ? '' : undefined}>\r
                      <span>{DAY_NAMES[d]}</span>\r
                      <span>{h ? \`\${clock(h[0])} to \${clock(h[1])}\` : 'Closed'}</span>\r
                    </li>\r
                  );\r
                })}\r
              </ul>\r
            </div>\r
            <a href={TEL} className="dental-template__emergency">\r
              <span>Toothache or a broken tooth?</span>\r
              <strong>{PHONE}</strong>\r
              <span>Call before 11 for a same-day visit</span>\r
            </a>\r
          </aside>\r
        </div>\r
      </section>\r
\r
      {/* ── Questions ──────────────────────────────────────── */}\r
      <section className="dental-template__section dental-template__faq">\r
        <div className="dental-template__head" data-reveal>\r
          <p className="dental-template__kicker">08 · Questions</p>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="dental-template__h2">\r
            Good to <em>know.</em>\r
          </h2>\r
        </div>\r
        <div className="dental-template__faq-list" data-reveal>\r
          {FAQ.map((f, i) => (\r
            <details key={f.q} open={i === 0}>\r
              <summary>\r
                {f.q}\r
                <span aria-hidden="true" />\r
              </summary>\r
              <p>{f.a}</p>\r
            </details>\r
          ))}\r
        </div>\r
      </section>\r
\r
      {/* ── Footer ─────────────────────────────────────────── */}\r
      <footer className="dental-template__footer">\r
        <div className="dental-template__cta" data-reveal>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>\r
            Your smile, <em>looked after.</em>\r
          </h2>\r
          <a href="#dc-visit" className="dental-template__button dental-template__button--big">\r
            Book a visit <span aria-hidden="true">→</span>\r
          </a>\r
        </div>\r
        <div className="dental-template__footer-cols">\r
          <div>\r
            <p className="dental-template__info-label">Visit</p>\r
            <p>\r
              {STREET}\r
              <br />\r
              {CITY}\r
            </p>\r
          </div>\r
          <div>\r
            <p className="dental-template__info-label">Talk to us</p>\r
            <p>\r
              <a href={TEL}>{PHONE}</a>\r
              <br />\r
              <a href="mailto:hello@example.com">hello@example.com</a>\r
            </p>\r
          </div>\r
          <div>\r
            <p className="dental-template__info-label">Explore</p>\r
            <ul>\r
              {NAV.map((n) => (\r
                <li key={n.href}>\r
                  <a href={n.href}>{n.label}</a>\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
          <div>\r
            <p className="dental-template__info-label">Follow</p>\r
            <ul>\r
              <li>\r
                <a href="#dc-top">Instagram</a>\r
              </li>\r
              <li>\r
                <a href="#dc-top">Google reviews</a>\r
              </li>\r
            </ul>\r
          </div>\r
        </div>\r
        <Wordmark text={brand} />\r
        <div className="dental-template__legal">\r
          <span>© {brand} Dental Studio. Prices in CAD.</span>\r
          <a href="#dc-top">\r
            Back to top <span aria-hidden="true">↑</span>\r
          </a>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};