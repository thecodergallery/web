var e=`import {\r
  useCallback,\r
  useEffect,\r
  useLayoutEffect,\r
  useRef,\r
  useState,\r
  type CSSProperties,\r
  type FormEvent,\r
  type KeyboardEvent,\r
  type PointerEvent,\r
  type RefObject,\r
} from 'react';\r
\r
// Styles ship inside the component so this file works on its own.\r
const STYLES = \`.construction-template{--ct-bg:var(--cg-bg,#e8e5df);--ct-fg:var(--cg-fg,#121212);--ct-panel:var(--cg-card,#dedad2);--ct-paper:#f3f1ec;--ct-muted:var(--cg-muted,color-mix(in srgb, var(--ct-fg) 62%, var(--ct-bg)));--ct-faint:color-mix(in srgb, var(--ct-fg) 34%, var(--ct-bg));--ct-line:var(--cg-border,color-mix(in srgb, var(--ct-fg) 14%, transparent));--ct-line-strong:color-mix(in srgb, var(--ct-fg) 32%, transparent);--ct-accent-ink:color-mix(in srgb, var(--ct-accent) 82%, #000);--ct-photo-ink:#f4f2ee;--ct-blueprint:#0f2f5c;--ct-sans:var(--cg-font-body,"Archivo", "Helvetica Neue", Arial, ui-sans-serif, system-ui, sans-serif);--ct-display:var(--cg-font-display,var(--cg-font-body,"Archivo", "Helvetica Neue", Arial, ui-sans-serif, system-ui, sans-serif));--ct-mono:var(--cg-font-body,"JetBrains Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace);--ct-gutter:clamp(16px, 2.6cqi, 48px);--ct-max:1840px;--ct-pad:max(var(--ct-gutter), calc((100cqi - var(--ct-max)) / 2));--ct-gap:clamp(12px, 1.6cqi, 28px);--ct-space:clamp(84px, 9cqi, 168px);--ct-ease:cubic-bezier(.16, 1, .3, 1);--ct-vh:100svh;background:var(--ct-bg);color:var(--ct-fg);font-family:var(--ct-sans);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizelegibility;color-scheme:light;font-size:16px;line-height:1.5;position:relative;overflow-x:clip;container:ct/inline-size}.construction-template[data-theme=dark]{--ct-bg:var(--cg-bg,#0e0f10);--ct-fg:var(--cg-fg,#e9e6e0);--ct-panel:var(--cg-card,#16181a);--ct-paper:#121416;--ct-line:var(--cg-border,color-mix(in srgb, var(--ct-fg) 12%, transparent));--ct-line-strong:color-mix(in srgb, var(--ct-fg) 28%, transparent);--ct-accent-ink:var(--ct-accent);color-scheme:dark}.construction-template :where(h1,h2,h3,h4,p,figure,dl,dd,ul,ol,blockquote,fieldset){margin:0;padding:0}.construction-template :where(ul,ol){list-style:none}.construction-template :where(p){text-wrap:pretty}.construction-template :where(fieldset){border:0;min-width:0}.construction-template :where(legend){padding:0}.construction-template :where(img){max-width:100%;display:block}.construction-template :where(a){color:inherit;text-decoration:none}.construction-template :where(button,input){font:inherit;color:inherit}.construction-template *,.construction-template :before,.construction-template :after{box-sizing:border-box}.construction-template :focus-visible{outline:2px solid var(--ct-accent);outline-offset:3px}.construction-template ::selection{background:var(--ct-accent);color:var(--ct-on-accent)}.construction-template section[id]{scroll-margin-top:72px}.construction-template .ct-main{z-index:1;isolation:isolate;position:relative}.construction-template .ct-pic{object-fit:cover;width:100%;height:100%}.construction-template .ct-arrow{fill:none;stroke:currentColor;stroke-width:1.7px;stroke-linecap:square;width:1.15em;height:1.15em;transition:translate .4s var(--ct-ease);flex-shrink:0}.construction-template .ct-arrow--up{rotate:-90deg}.construction-template .ct-btn{height:50px;font:500 15px/1 var(--ct-sans);white-space:nowrap;cursor:pointer;background:0 0;border:1px solid #0000;border-radius:0;align-items:center;gap:.7em;padding:0 22px;transition:background-color .3s,color .3s,border-color .3s;display:inline-flex}.construction-template .ct-btn:hover .ct-arrow{translate:4px}.construction-template .ct-btn--accent{background:var(--ct-accent);color:var(--ct-on-accent)}.construction-template .ct-btn--accent:hover{background:var(--ct-fg);color:var(--ct-bg)}.construction-template .ct-btn--line{border-color:var(--ct-line-strong)}.construction-template .ct-btn--line:hover{border-color:var(--ct-fg);background:var(--ct-fg);color:var(--ct-bg)}.construction-template .ct-label{font:500 12px/1 var(--ct-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ct-muted);align-items:center;gap:.9em;display:flex}.construction-template .ct-label span{color:var(--ct-accent-ink);border:1px solid;padding:4px 6px}.construction-template .ct-h2{font:650 clamp(44px, 6.6cqi, 128px) / .88 var(--ct-display);letter-spacing:-.01em;text-transform:uppercase;text-wrap:balance;padding-bottom:.06em;font-stretch:62.5%}.construction-template .ct-h2 em{color:var(--ct-muted);font-style:normal;font-weight:250}.construction-template .ct-head{column-gap:var(--ct-gap);grid-template-columns:repeat(12,minmax(0,1fr));align-items:start;margin-bottom:clamp(36px,4.6cqi,80px);display:grid}.construction-template .ct-head>.ct-label{grid-column:1/3;padding-top:.6em}.construction-template .ct-head>.ct-h2{grid-column:3/-1}.construction-template .ct-tag{font:500 11px/1 var(--ct-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ct-accent-ink);display:inline-block}.construction-template .ct-meter{background:var(--ct-line-strong);width:72px;height:3px;display:inline-block}.construction-template .ct-meter i{background:var(--ct-accent);height:100%;display:block}.construction-template .ct-corners{z-index:2;pointer-events:none;color:var(--ct-photo-ink);position:absolute;inset:12px}.construction-template .ct-corners i{border:0 solid;width:16px;height:16px;position:absolute}.construction-template .ct-corners i:first-child{border-width:1.5px 0 0 1.5px;top:0;left:0}.construction-template .ct-corners i:nth-child(2){border-width:1.5px 1.5px 0 0;top:0;right:0}.construction-template .ct-corners i:nth-child(3){border-width:0 0 1.5px 1.5px;bottom:0;left:0}.construction-template .ct-corners i:nth-child(4){border-width:0 1.5px 1.5px 0;bottom:0;right:0}.construction-template .ct-chip{position:absolute;bottom:14px;left:14px}.construction-template [data-reveal]{opacity:0;transition:opacity .9s var(--ct-ease), translate 1.1s var(--ct-ease);transition-delay:calc(var(--ct-i,0) * 80ms);translate:0 28px}.construction-template [data-reveal][data-shown]{opacity:1;translate:0}.construction-template .ct-topbar{padding:10px var(--ct-pad);border-bottom:1px solid var(--ct-line);font:500 11px/1.2 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted);grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;display:grid}.construction-template .ct-topbar__live{color:var(--ct-fg);align-items:center;gap:.7em;display:inline-flex}.construction-template .ct-topbar__live i,.construction-template .ct-foot__time i{background:var(--ct-accent);flex-shrink:0;width:7px;height:7px;animation:2.4s ease-out infinite ct-ping}.construction-template .ct-topbar__end{text-align:right;transition:color .3s}.construction-template .ct-topbar__end:hover{color:var(--ct-fg)}.construction-template .ct-nav{z-index:40;height:72px;padding:0 var(--ct-pad);border-bottom:1px solid var(--ct-line);transition:background-color .4s, height .4s var(--ct-ease);grid-template-columns:1fr auto 1fr;align-items:center;gap:24px;display:grid;position:sticky;top:0}.construction-template .ct-nav[data-scrolled]{background:color-mix(in srgb, var(--ct-bg) 86%, transparent);backdrop-filter:blur(16px)saturate(1.2);height:62px}.construction-template .ct-nav[data-open]{backdrop-filter:none;background:0 0;border-bottom-color:#0000}.construction-template .ct-brand{z-index:2;font:700 18px/1 var(--ct-display);letter-spacing:.02em;text-transform:uppercase;white-space:nowrap;justify-self:start;align-items:center;gap:12px;font-stretch:112%;display:inline-flex;position:relative}.construction-template .ct-mark{fill:none;stroke:currentColor;stroke-width:1.6px;flex-shrink:0;width:28px;height:28px}.construction-template .ct-mark circle{fill:var(--ct-accent);stroke:none}.construction-template .ct-nav__links{gap:clamp(18px,2.4cqi,40px);display:flex}.construction-template .ct-nav__link{align-items:center;gap:10px;font-size:15px;font-weight:500;transition:color .3s;display:inline-flex}.construction-template .ct-nav__link i,.construction-template .ct-menu__links i,.construction-template .ct-axes i{border:1px solid var(--ct-line-strong);width:22px;height:22px;font:500 10px/1 var(--ct-mono);color:var(--ct-muted);border-radius:50%;place-items:center;font-style:normal;transition:background-color .3s,color .3s,border-color .3s;display:inline-grid}.construction-template .ct-nav__link:hover i{background:var(--ct-accent);border-color:var(--ct-accent);color:var(--ct-on-accent)}.construction-template .ct-nav__end{z-index:2;justify-content:flex-end;align-items:center;gap:22px;display:flex;position:relative}.construction-template .ct-nav__el{font:500 12px/1 var(--ct-mono);font-variant-numeric:tabular-nums;white-space:nowrap;align-items:baseline;gap:6px;display:inline-flex}.construction-template .ct-nav__el b{color:var(--ct-accent-ink);font-weight:500}.construction-template .ct-nav__el span{text-align:right;min-width:6ch}.construction-template .ct-nav__cta{height:44px;padding:0 18px;font-size:14px}.construction-template .ct-nav__toggle{border:1px solid var(--ct-line-strong);background:var(--ct-bg);height:44px;font:500 14px/1 var(--ct-sans);cursor:pointer;border-radius:0;align-items:center;gap:12px;padding:0 16px;display:none}.construction-template .ct-nav__toggle-icon{width:18px;height:8px;position:relative}.construction-template .ct-nav__toggle-icon:before,.construction-template .ct-nav__toggle-icon:after{content:"";width:100%;height:1.5px;transition:translate .5s var(--ct-ease), rotate .5s var(--ct-ease);background:currentColor;position:absolute;left:0}.construction-template .ct-nav__toggle-icon:before{top:0}.construction-template .ct-nav__toggle-icon:after{bottom:0}.construction-template .ct-nav[data-open] .ct-nav__toggle-icon:before{translate:0 3.25px;rotate:45deg}.construction-template .ct-nav[data-open] .ct-nav__toggle-icon:after{translate:0 -3.25px;rotate:-45deg}.construction-template .ct-menu{z-index:1;height:calc(var(--ct-vh) - var(--ct-menu-top,0px));padding:104px var(--ct-pad) 28px;background:var(--ct-panel);clip-path:inset(0 0 100%);visibility:hidden;transition:clip-path .7s var(--ct-ease), visibility 0s .7s;grid-template-rows:1fr auto;grid-template-columns:minmax(0,1fr) minmax(0,.7fr);gap:24px 40px;display:grid;position:absolute;top:0;left:0;right:0}.construction-template .ct-nav[data-open] .ct-menu{clip-path:inset(0);visibility:visible;transition:clip-path .7s var(--ct-ease)}.construction-template .ct-menu__links{flex-direction:column;justify-content:center;display:flex}.construction-template .ct-menu__links a{border-bottom:1px solid var(--ct-line);font:650 clamp(44px, 9cqi, 112px) / 1 var(--ct-display);text-transform:uppercase;opacity:0;transition:opacity .6s var(--ct-ease), translate .8s var(--ct-ease), color .3s;align-items:center;gap:18px;padding:4px 0;font-stretch:62.5%;display:flex;translate:0 28px}.construction-template .ct-nav[data-open] .ct-menu__links a{opacity:1;transition-delay:calc(.2s + var(--ct-i) * 60ms);translate:0}.construction-template .ct-menu__links a:hover{color:var(--ct-accent-ink)}.construction-template .ct-menu__photo{background:var(--ct-bg);position:relative;overflow:hidden}.construction-template .ct-menu__foot{font:500 12px/1.4 var(--ct-mono);letter-spacing:.04em;text-transform:uppercase;color:var(--ct-muted);flex-wrap:wrap;grid-column:1/-1;justify-content:space-between;gap:12px 24px;display:flex}.construction-template .ct-hero{column-gap:var(--ct-gap);padding:clamp(56px, 5cqi, 96px) var(--ct-pad) clamp(40px, 4cqi, 72px);grid-template-columns:repeat(12,minmax(0,1fr));display:grid;position:relative}.construction-template .ct-axes{inset:0 var(--ct-pad);z-index:0;pointer-events:none;grid-template-columns:repeat(6,minmax(0,1fr));display:grid;position:absolute}.construction-template .ct-axes span{border-left:1px dashed var(--ct-line);position:relative}.construction-template .ct-axes span:last-child{border-right:1px dashed var(--ct-line)}.construction-template .ct-axes i{background:var(--ct-bg);width:22px;height:22px;position:absolute;top:16px;left:-11px}.construction-template .ct-axes span:last-child:after{content:"G";border:1px solid var(--ct-line-strong);background:var(--ct-bg);width:22px;height:22px;font:500 10px/1 var(--ct-mono);color:var(--ct-muted);border-radius:50%;place-items:center;display:grid;position:absolute;top:16px;right:-11px}.construction-template .ct-hero__body{z-index:1;flex-direction:column;grid-column:1/8;justify-content:space-between;gap:clamp(28px,3cqi,56px);padding-top:clamp(8px,1cqi,24px);display:flex;position:relative}.construction-template .ct-eyebrow{font:500 11.5px/1.3 var(--ct-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ct-muted);flex-wrap:wrap;gap:6px 14px;display:flex}.construction-template .ct-eyebrow span+span:before{content:"/";color:var(--ct-faint);margin-right:14px}.construction-template .ct-hero__title{font:680 clamp(56px, 10.4cqi, 240px) / .84 var(--ct-display);letter-spacing:-.012em;text-transform:uppercase;flex-direction:column;font-stretch:62.5%;display:flex}.construction-template .ct-hero__line{margin-bottom:-.1em;padding-bottom:.1em;display:block;overflow:hidden}.construction-template .ct-hero__line>span{animation:ct-rise 1.2s var(--ct-ease) forwards;animation-delay:calc(.1s + var(--ct-i) * .12s);display:inline-block;translate:0 115%}.construction-template .ct-hero__title em{color:var(--ct-accent-ink);font-style:normal}.construction-template .ct-hero__foot{grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:24px 40px;display:grid}.construction-template .ct-hero__foot p{max-width:40ch;color:var(--ct-muted);font-size:clamp(16px,1.3cqi,20px);line-height:1.5}.construction-template .ct-hero__actions{flex-wrap:wrap;gap:10px;display:flex}.construction-template .ct-hero__media{z-index:1;grid-area:1/8/auto/-1;padding:0 0 36px 36px;position:relative}.construction-template .ct-hero__frame{background:var(--ct-panel);clip-path:inset(100% 0 0);height:clamp(460px,46cqi,880px);animation:ct-wipe 1.4s var(--ct-ease) .3s forwards;position:relative;overflow:hidden}.construction-template .ct-hero__frame .ct-pic{scale:1.14;translate:0 calc((var(--ct-p,.5) - .5) * 10%)}.construction-template .ct-hero__media figcaption{z-index:3;background:color-mix(in srgb, var(--ct-bg) 88%, transparent);backdrop-filter:blur(10px);font:500 11px/1.2 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:12px 14px;display:flex;position:absolute;bottom:50px;left:50px}.construction-template .ct-dim{color:var(--ct-accent-ink);pointer-events:none;position:absolute}.construction-template .ct-dim:before,.construction-template .ct-dim:after{content:"";background:currentColor;position:absolute}.construction-template .ct-dim b{background:var(--ct-bg);font:500 10.5px/1 var(--ct-mono);letter-spacing:.04em;white-space:nowrap;padding:3px 6px;position:absolute}.construction-template .ct-dim--v{background:currentColor;width:1px;top:0;bottom:36px;left:14px}.construction-template .ct-dim--v:before,.construction-template .ct-dim--v:after{width:13px;height:1px;left:-6px}.construction-template .ct-dim--v:before{top:0}.construction-template .ct-dim--v:after{bottom:0}.construction-template .ct-dim--v b{top:50%;left:0;translate:-50% -50%;rotate:-90deg}.construction-template .ct-dim--h{background:currentColor;height:1px;bottom:14px;left:36px;right:0}.construction-template .ct-dim--h:before,.construction-template .ct-dim--h:after{width:1px;height:13px;top:-6px}.construction-template .ct-dim--h:before{left:0}.construction-template .ct-dim--h:after{right:0}.construction-template .ct-dim--h b{top:0;left:50%;translate:-50% -50%}.construction-template .ct-hero__stats{background:var(--ct-bg);z-index:1;border-top:1px solid var(--ct-line-strong);grid-column:1/-1;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:clamp(40px,5cqi,88px);display:grid;position:relative}.construction-template .ct-hero__stats:before{content:"";background:repeating-linear-gradient(to right, var(--ct-line-strong) 0 1px, transparent 1px 14px);height:7px;position:absolute;top:0;left:0;right:0}.construction-template .ct-hero__stats>div{flex-direction:column-reverse;justify-content:flex-end;gap:10px;padding:22px 20px 0 0;display:flex}.construction-template .ct-hero__stats>div+div{border-left:1px solid var(--ct-line);padding-left:20px}.construction-template .ct-hero__stats dd{font:650 clamp(40px, 4.8cqi, 92px) / .9 var(--ct-display);font-variant-numeric:tabular-nums;font-stretch:62.5%}.construction-template .ct-hero__stats dt{font:500 11px/1.3 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted)}.construction-template .ct-creds{margin:0 var(--ct-pad);border-top:1px solid var(--ct-line);border-bottom:1px solid var(--ct-line);grid-template-columns:repeat(5,minmax(0,1fr));display:grid}.construction-template .ct-creds li{flex-direction:column;gap:6px;padding:22px 20px;display:flex}.construction-template .ct-creds li+li{border-left:1px solid var(--ct-line)}.construction-template .ct-creds b{font:700 22px/1 var(--ct-display);letter-spacing:.01em;font-stretch:85%}.construction-template .ct-creds span{color:var(--ct-muted);font-size:13.5px}.construction-template .ct-practice{column-gap:var(--ct-gap);padding:var(--ct-space) var(--ct-pad);grid-template-columns:repeat(12,minmax(0,1fr));display:grid}.construction-template .ct-practice>.ct-label{grid-column:1/3;padding-top:.9em}.construction-template .ct-practice__text{font:400 clamp(28px, 3.7cqi, 70px) / 1.12 var(--ct-sans);letter-spacing:-.025em;text-wrap:pretty;grid-column:3/-1}.construction-template .ct-practice__text em{color:var(--ct-accent-ink);font-style:normal}.construction-template .ct-practice__photo{aspect-ratio:4/5;margin-top:var(--ct-space);background:var(--ct-panel);grid-column:1/6;position:relative;overflow:hidden}.construction-template .ct-practice__photo .ct-pic,.construction-template .ct-safety__photo .ct-pic{scale:1.16;translate:0 calc((var(--ct-p,.5) - .5) * -12%)}.construction-template .ct-practice__photo figcaption,.construction-template .ct-safety__photo figcaption{z-index:3;background:color-mix(in srgb, var(--ct-bg) 88%, transparent);font:500 11px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;padding:8px 11px;position:absolute;bottom:28px;left:28px}.construction-template .ct-practice__side{margin-top:var(--ct-space);flex-direction:column;grid-column:7/-1;justify-content:space-between;gap:48px;display:flex}.construction-template .ct-practice__note{border-top:1px solid var(--ct-line-strong);max-width:44ch;color:var(--ct-muted);padding-top:18px;font-size:clamp(16px,1.3cqi,20px)}.construction-template .ct-facts{border-top:1px solid var(--ct-line-strong);grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.construction-template .ct-fact{border-bottom:1px solid var(--ct-line);flex-direction:column-reverse;justify-content:flex-end;gap:12px;padding:24px 20px 32px 0;display:flex}.construction-template .ct-fact:nth-child(2n){border-left:1px solid var(--ct-line);padding-left:20px}.construction-template .ct-fact dd{font:650 clamp(56px, 6.8cqi, 140px) / .86 var(--ct-display);font-variant-numeric:tabular-nums;font-stretch:62.5%}.construction-template .ct-fact dt{max-width:24ch;color:var(--ct-muted);font-size:14px}.construction-template .ct-services{padding:0 var(--ct-pad) var(--ct-space)}.construction-template .ct-cols{gap:clamp(6px,.6cqi,12px);height:clamp(520px,42cqi,800px);display:flex}.construction-template .ct-col{min-width:0;color:var(--ct-photo-ink);cursor:pointer;outline-offset:-3px;transition:flex-grow .9s var(--ct-ease);background:#1a1a1a;flex:1 1 0;position:relative;overflow:hidden}.construction-template .ct-col[data-active]{cursor:default;flex-grow:3.6}.construction-template .ct-col>.ct-pic{filter:grayscale()contrast(1.05)brightness(.82);transition:filter .8s ease, scale 1.4s var(--ct-ease);position:absolute;inset:0;scale:1.06}.construction-template .ct-col[data-active]>.ct-pic{filter:none;scale:1}.construction-template .ct-col__shade{background:linear-gradient(#08080840,#08080826 45%,#080808d1);position:absolute;inset:0}.construction-template .ct-col__num{font:500 12px/1 var(--ct-mono);letter-spacing:.06em;position:absolute;top:18px;left:18px}.construction-template .ct-col__spine{writing-mode:vertical-rl;font:650 clamp(22px, 1.8cqi, 30px) / 1 var(--ct-display);text-transform:uppercase;white-space:nowrap;font-stretch:62.5%;transition:opacity .4s;position:absolute;bottom:26px;left:50%;translate:-50%;rotate:180deg}.construction-template .ct-col[data-active] .ct-col__spine{opacity:0}.construction-template .ct-col__body{opacity:0;width:min(600px,100%);min-width:360px;padding:clamp(22px,2.2cqi,36px);transition:opacity .3s,translate .3s;position:absolute;bottom:0;left:0;translate:0 20px}.construction-template .ct-col[data-active] .ct-col__body{opacity:1;transition:opacity .7s .35s, translate .9s var(--ct-ease) .35s;translate:0}.construction-template .ct-col__body h3{font:650 clamp(34px, 3.4cqi, 64px) / .9 var(--ct-display);text-transform:uppercase;font-stretch:62.5%}.construction-template .ct-col__body p{opacity:.86;max-width:42ch;margin-top:14px;font-size:16px}.construction-template .ct-col__body ul{flex-wrap:wrap;gap:6px;margin-top:20px;display:flex}.construction-template .ct-col__body li{font:500 10.5px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;border:1px solid #f4f2ee5c;padding:7px 10px}.construction-template .ct-work{padding:0 var(--ct-pad) var(--ct-space)}.construction-template .ct-feature{position:relative}.construction-template .ct-feature__photo{background:var(--ct-panel);height:clamp(480px,50cqi,980px);position:relative;overflow:hidden}.construction-template .ct-feature__photo .ct-pic{scale:1.12;translate:0 calc((var(--ct-p,.5) - .5) * 10%)}.construction-template .ct-block{z-index:3;background:var(--ct-bg);border-top:1px solid var(--ct-line-strong);border-left:1px solid var(--ct-line-strong);width:min(600px,46%);position:absolute;bottom:0;right:0}.construction-template .ct-block__title{padding:22px 22px 24px}.construction-template .ct-block__title h3{font:650 clamp(32px, 3cqi, 56px) / .9 var(--ct-display);text-transform:uppercase;margin-top:12px;font-stretch:62.5%}.construction-template .ct-block__title p{max-width:46ch;color:var(--ct-muted);margin-top:12px;font-size:15px}.construction-template .ct-block__rows,.construction-template .ct-plan__rows{grid-template-columns:repeat(3,minmax(0,1fr));display:grid}.construction-template .ct-block__rows>div{border-top:1px solid var(--ct-line-strong);padding:12px 16px 14px}.construction-template .ct-block__rows>div:not(:nth-child(3n+1)){border-left:1px solid var(--ct-line-strong)}.construction-template .ct-block__rows dt,.construction-template .ct-plan__rows dt{font:500 10.5px/1.2 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted)}.construction-template .ct-block__rows dd,.construction-template .ct-plan__rows dd{margin-top:6px;font-size:15px;font-weight:500}.construction-template .ct-filter{flex-wrap:wrap;gap:8px;margin:clamp(48px,5cqi,88px) 0 clamp(24px,2.4cqi,40px);display:flex}.construction-template .ct-filter button,.construction-template .ct-seg button{border:1px solid var(--ct-line-strong);cursor:pointer;background:0 0;border-radius:0;height:44px;padding:0 18px;font-size:14px;font-weight:500;transition:background-color .3s,color .3s,border-color .3s}.construction-template .ct-filter button:hover,.construction-template .ct-seg button:hover{border-color:var(--ct-fg)}.construction-template .ct-filter button[aria-pressed=true],.construction-template .ct-seg button[aria-pressed=true]{border-color:var(--ct-fg);background:var(--ct-fg);color:var(--ct-bg)}.construction-template .ct-filter sup{font:500 10px/1 var(--ct-mono);opacity:.6;margin-left:6px}.construction-template .ct-grid{gap:clamp(40px, 4cqi, 72px) var(--ct-gap);grid-template-columns:repeat(12,minmax(0,1fr));display:grid}.construction-template .ct-card{animation:ct-in .8s var(--ct-ease) both;animation-delay:calc(var(--ct-i) * 70ms);grid-column:span 4}.construction-template .ct-card[data-size=l]{grid-column:span 7}.construction-template .ct-card[data-size=m]{grid-column:span 5}.construction-template .ct-card__photo{background:var(--ct-panel);height:clamp(320px,32cqi,640px);display:block;position:relative;overflow:hidden}.construction-template .ct-card[data-size=s] .ct-card__photo{height:clamp(260px,24cqi,460px)}.construction-template .ct-card__photo .ct-pic{transition:scale 1.2s var(--ct-ease)}.construction-template .ct-card__photo:hover .ct-pic{scale:1.05}.construction-template .ct-card__code{background:var(--ct-bg);font:500 11px/1 var(--ct-mono);letter-spacing:.04em;padding:6px 8px;position:absolute;top:14px;left:14px}.construction-template .ct-card__view{background:var(--ct-accent);color:var(--ct-on-accent);opacity:0;transition:opacity .4s, translate .5s var(--ct-ease);align-items:center;gap:8px;padding:11px 14px;font-size:14px;font-weight:500;display:inline-flex;position:absolute;bottom:14px;right:14px;translate:0 10px}.construction-template .ct-card__photo:hover .ct-card__view,.construction-template .ct-card__photo:focus-visible .ct-card__view{opacity:1;translate:0}.construction-template .ct-card h3{font:650 clamp(26px, 2.3cqi, 42px) / .95 var(--ct-display);text-transform:uppercase;margin-top:18px;font-stretch:62.5%}.construction-template .ct-card__meta{font:500 11px/1.3 var(--ct-mono);letter-spacing:.04em;text-transform:uppercase;color:var(--ct-muted);flex-wrap:wrap;gap:6px 0;margin-top:10px;display:flex}.construction-template .ct-card__meta span+span:before{content:"·";color:var(--ct-faint);margin:0 10px}.construction-template .ct-rise{background-color:var(--ct-paper);background-image:var(--cg-decoration,linear-gradient(var(--ct-line) 1px, transparent 1px)), var(--cg-decoration,linear-gradient(90deg, var(--ct-line) 1px, transparent 1px));border-top:1px solid var(--ct-line);border-bottom:1px solid var(--ct-line);background-size:32px 32px;position:relative}.construction-template .ct-rise__stage{height:var(--ct-vh);padding:88px var(--ct-pad) clamp(20px, 2.4cqi, 40px);flex-direction:column;gap:clamp(16px,2cqi,32px);display:flex;position:sticky;top:0;overflow:hidden}.construction-template .ct-rise:not([data-pinned=true]) .ct-rise__stage{height:auto;padding:var(--ct-space) var(--ct-pad);position:static}.construction-template .ct-rise__head{column-gap:var(--ct-gap);grid-template-columns:repeat(12,minmax(0,1fr));align-items:start;display:grid}.construction-template .ct-rise__head>.ct-label{grid-column:1/3;padding-top:.6em}.construction-template .ct-rise__head>.ct-h2{grid-column:3/-1;font-size:clamp(38px,4.6cqi,92px)}.construction-template .ct-rise__body{column-gap:var(--ct-gap);flex:1;grid-template-columns:repeat(12,minmax(0,1fr));min-height:0;display:grid}.construction-template .ct-rise__drawing{flex-direction:column;grid-column:1/7;min-height:0;display:flex}.construction-template .ct-tower{flex:1;width:100%;min-height:0;overflow:visible}.construction-template .ct-rise:not([data-pinned=true]) .ct-tower{aspect-ratio:420/600;flex:none;height:auto;max-height:72svh}.construction-template .ct-tower line,.construction-template .ct-tower rect{vector-effect:non-scaling-stroke}.construction-template .ct-tower__survey line{stroke:var(--ct-line-strong);stroke-dasharray:4 6}.construction-template .ct-tower__survey circle{fill:var(--ct-paper);stroke:var(--ct-line-strong)}.construction-template .ct-tower__survey text{fill:var(--ct-muted);font:500 11px var(--ct-mono);text-anchor:middle}.construction-template .ct-tower__ground{stroke:var(--ct-fg);stroke-width:1.5px}.construction-template .ct-tower__footing{fill:var(--ct-panel);stroke:var(--ct-fg)}.construction-template .ct-tower__hatch{stroke:var(--ct-fg);stroke-width:.8px;opacity:.55}.construction-template .ct-tower__column{stroke:var(--ct-fg);stroke-width:2.4px}.construction-template .ct-tower__slab{fill:var(--ct-fg)}.construction-template .ct-tower__glass{fill:color-mix(in srgb, var(--ct-fg) 16%, transparent)}.construction-template .ct-tower__light{fill:#ffcf87}.construction-template .ct-tower__crane line{stroke:var(--ct-accent);stroke-width:1.4px}.construction-template .ct-tower__crane .ct-tower__jib{stroke-width:3px}.construction-template .ct-tower__crane .ct-tower__cable{stroke:var(--ct-fg);stroke-width:.8px}.construction-template .ct-tower__load{fill:var(--ct-accent)}.construction-template .ct-tower__dim line{stroke:var(--ct-accent-ink)}.construction-template .ct-tower__dim text{fill:var(--ct-accent-ink);font:500 12px var(--ct-mono);text-anchor:middle}.construction-template .ct-tower__trees circle{fill:none;stroke:var(--ct-fg);stroke-width:1.2px}.construction-template .ct-rise__meter{border-top:1px solid var(--ct-line-strong);font:500 12px/1 var(--ct-mono);letter-spacing:.04em;text-transform:uppercase;color:var(--ct-muted);align-items:center;gap:16px;padding-top:12px;display:flex}.construction-template .ct-rise__meter b{color:var(--ct-fg);font-variant-numeric:tabular-nums;font-weight:500}.construction-template .ct-rise__meter .ct-meter{flex:1}.construction-template .ct-steps{border-bottom:1px solid var(--ct-line);grid-column:8/-1;align-self:start;margin-top:clamp(24px,6vh,96px)}.construction-template .ct-steps li{border-top:1px solid var(--ct-line);color:var(--ct-faint);grid-template-columns:72px minmax(0,1fr);column-gap:16px;padding:clamp(10px,1.1cqi,18px) 0;transition:color .4s;display:grid;position:relative}.construction-template .ct-steps li[data-done],.construction-template .ct-steps li[data-current]{color:var(--ct-fg)}.construction-template .ct-steps li:before{content:"";background:var(--ct-accent);transform-origin:top;width:3px;transition:scale .5s var(--ct-ease);position:absolute;top:-1px;bottom:0;left:-14px;scale:1 0}.construction-template .ct-steps li[data-current]:before{scale:1}.construction-template .ct-steps__week{font:500 12px/1 var(--ct-mono);color:var(--ct-accent-ink);padding-top:.5em}.construction-template .ct-steps h3{font:650 clamp(22px, 2cqi, 36px) / 1 var(--ct-display);text-transform:uppercase;font-stretch:62.5%}.construction-template .ct-steps p{max-width:46ch;max-height:0;color:var(--ct-muted);opacity:0;transition:max-height .6s var(--ct-ease), opacity .5s, margin .6s var(--ct-ease);grid-column:2;font-size:15px;overflow:hidden}.construction-template .ct-steps li[data-current] p,.construction-template .ct-rise:not([data-pinned=true]) .ct-steps p{opacity:1;max-height:8em;margin-top:8px}.construction-template .ct-plan{padding:var(--ct-space) var(--ct-pad)}.construction-template .ct-plan__frame{background:var(--ct-panel);cursor:ew-resize;touch-action:pan-y;-webkit-user-select:none;user-select:none;height:clamp(420px,50cqi,940px);position:relative;overflow:hidden}.construction-template .ct-plan__frame>.ct-pic,.construction-template .ct-plan__drawing{position:absolute;inset:0}.construction-template .ct-plan__drawing{background:var(--ct-blueprint)}.construction-template .ct-plan__drawing .ct-pic{filter:grayscale()invert()contrast(1.9)brightness(.85);mix-blend-mode:screen;opacity:.62}.construction-template .ct-plan__grid{background-image:var(--cg-decoration,linear-gradient(#e6eeff1f 1px, transparent 1px)), var(--cg-decoration,linear-gradient(90deg, #e6eeff1f 1px, transparent 1px));background-size:32px 32px;position:absolute;inset:0}.construction-template .ct-plan__note{font:500 11px/1 var(--ct-mono);letter-spacing:.04em;text-transform:uppercase;color:#e6eeff;white-space:nowrap;border:1px solid #e6eeff99;padding:6px 9px;position:absolute}.construction-template .ct-plan__note--a{top:16%;left:16%}.construction-template .ct-plan__note--b{top:46%;left:30%}.construction-template .ct-plan__note--c{bottom:14%;left:8%}.construction-template .ct-plan__tag{z-index:2;font:500 11px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;pointer-events:none;padding:8px 11px;position:absolute;top:18px}.construction-template .ct-plan__tag--l{background:var(--ct-blueprint);color:#fff;left:18px}.construction-template .ct-plan__tag--r{background:var(--ct-bg);right:18px}.construction-template .ct-plan__handle{z-index:3;background:var(--ct-accent);outline:none;width:2px;position:absolute;top:0;bottom:0;translate:-1px}.construction-template .ct-plan__handle span{background:var(--ct-accent);width:52px;height:52px;color:var(--ct-on-accent);transition:scale .3s var(--ct-ease);place-items:center;display:grid;position:absolute;top:50%;left:50%;translate:-50% -50%}.construction-template .ct-plan__handle:focus-visible span{outline:2px solid var(--ct-fg);outline-offset:3px}.construction-template .ct-plan__frame:active .ct-plan__handle span{scale:.92}.construction-template .ct-plan__handle svg{fill:none;stroke:currentColor;stroke-width:1.8px;width:22px;height:22px}.construction-template .ct-plan__rows{border-bottom:1px solid var(--ct-line);grid-template-columns:repeat(4,minmax(0,1fr))}.construction-template .ct-plan__rows>div{padding:16px 16px 18px 0}.construction-template .ct-plan__rows>div+div{border-left:1px solid var(--ct-line);padding-left:16px}.construction-template .ct-safety{column-gap:var(--ct-gap);padding:0 var(--ct-pad) var(--ct-space);grid-template-columns:repeat(12,minmax(0,1fr));align-items:center;display:grid}.construction-template .ct-safety__photo{aspect-ratio:4/5;background:var(--ct-panel);grid-column:1/6;position:relative;overflow:hidden}.construction-template .ct-safety__body{grid-column:7/-1}.construction-template .ct-safety__count{font:680 clamp(120px, 15cqi, 300px) / .8 var(--ct-display);font-variant-numeric:tabular-nums;letter-spacing:-.015em;color:var(--ct-accent-ink);margin-top:clamp(20px,2.4cqi,40px);font-stretch:62.5%}.construction-template .ct-safety__line{font:650 clamp(24px, 2.4cqi, 42px) / 1 var(--ct-display);text-transform:uppercase;margin-top:18px;font-stretch:62.5%}.construction-template .ct-safety__line span{font:500 12px/1.3 var(--ct-mono);letter-spacing:.04em;color:var(--ct-muted);margin-top:12px;display:block}.construction-template .ct-safety__list{column-gap:var(--ct-gap);grid-template-columns:repeat(2,minmax(0,1fr));margin-top:clamp(36px,4cqi,64px);display:grid}.construction-template .ct-safety__list li{border-top:1px solid var(--ct-line);flex-direction:column;gap:6px;padding:16px 0 18px;display:flex}.construction-template .ct-safety__list b{font:500 12px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase}.construction-template .ct-safety__list span{color:var(--ct-muted);font-size:15px}.construction-template .ct-words{column-gap:var(--ct-gap);padding:var(--ct-space) var(--ct-pad);background:var(--ct-panel);grid-template-columns:repeat(12,minmax(0,1fr));display:grid}.construction-template .ct-words__mark{font:700 clamp(140px, 16cqi, 300px) / .7 var(--ct-display);color:var(--ct-accent);grid-area:1/1/3/3;font-stretch:62.5%}.construction-template .ct-words__stack{grid-area:1/3/auto/9;display:grid}.construction-template .ct-quote{opacity:0;pointer-events:none;transition:opacity .6s ease, translate .9s var(--ct-ease);grid-area:1/1;translate:0 18px}.construction-template .ct-quote[data-on]{opacity:1;pointer-events:auto;translate:0}.construction-template .ct-quote p{max-width:26ch;font:400 clamp(28px, 3.2cqi, 60px) / 1.1 var(--ct-sans);letter-spacing:-.025em;text-wrap:pretty}.construction-template .ct-quote figcaption{flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin-top:28px;display:flex}.construction-template .ct-quote b{font-size:16px;font-weight:600}.construction-template .ct-quote figcaption span{font:500 12px/1 var(--ct-mono);letter-spacing:.04em;text-transform:uppercase;color:var(--ct-muted)}.construction-template .ct-words__photo{aspect-ratio:4/5;background:var(--ct-bg);grid-area:1/10/3/-1;position:relative;overflow:hidden}.construction-template .ct-words__photo .ct-pic{opacity:0;transition:opacity .8s ease, scale 1.6s var(--ct-ease);position:absolute;inset:0;scale:1.08}.construction-template .ct-words__photo .ct-pic.ct-is-on{opacity:1;scale:1}.construction-template .ct-words__tag{z-index:3;background:color-mix(in srgb, var(--ct-bg) 88%, transparent);font:500 11px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;padding:8px 11px;position:absolute;bottom:28px;left:28px}.construction-template .ct-words__nav{grid-area:2/3/auto/9;align-self:end;gap:12px;margin-top:clamp(32px,4cqi,56px);display:flex}.construction-template .ct-words__nav button{text-align:left;cursor:pointer;background:0 0;border:0;gap:8px;width:72px;padding:6px 0;display:grid}.construction-template .ct-words__nav span{font:500 11px/1 var(--ct-mono);color:var(--ct-muted)}.construction-template .ct-words__nav [aria-pressed=true] span{color:var(--ct-fg)}.construction-template .ct-words__nav i{background:var(--ct-line-strong);height:2px;display:block;position:relative;overflow:hidden}.construction-template .ct-words__nav [aria-pressed=true] i:after{content:"";background:var(--ct-accent);transform-origin:0;animation:8s linear forwards ct-fill;position:absolute;inset:0}.construction-template .ct-estimate{column-gap:var(--ct-gap);padding:var(--ct-space) var(--ct-pad);grid-template-columns:repeat(12,minmax(0,1fr));align-items:start;display:grid}.construction-template .ct-estimate__intro{grid-column:1/6;position:sticky;top:96px}.construction-template .ct-estimate__intro .ct-h2{margin-top:24px;font-size:clamp(44px,5.2cqi,104px)}.construction-template .ct-estimate__lead{max-width:40ch;color:var(--ct-muted);margin-top:24px;font-size:clamp(16px,1.3cqi,19px)}.construction-template .ct-estimate__contact{border-bottom:1px solid var(--ct-line);margin-top:clamp(32px,4cqi,64px)}.construction-template .ct-estimate__contact li{border-top:1px solid var(--ct-line);justify-content:space-between;align-items:baseline;gap:16px;padding:16px 0;font-size:17px;font-weight:500;display:flex}.construction-template .ct-estimate__contact span{font:500 11px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted)}.construction-template .ct-sheet{background:var(--ct-paper);border:1px solid var(--ct-line-strong);grid-column:7/-1;gap:28px;padding:clamp(26px,3cqi,52px);display:grid;position:relative}.construction-template .ct-sheet .ct-corners{color:var(--ct-accent);inset:8px}.construction-template .ct-sheet__head{border-bottom:1px solid var(--ct-line);font:500 11px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted);justify-content:space-between;gap:16px;padding-bottom:14px;display:flex}.construction-template .ct-field legend,.construction-template .ct-field__label{justify-content:space-between;align-items:baseline;gap:12px;width:100%;font-size:15px;font-weight:600;display:flex}.construction-template .ct-field legend{justify-content:flex-start;gap:0}.construction-template .ct-field legend i,.construction-template .ct-field__label i{border:1px solid var(--ct-accent-ink);width:20px;height:20px;font:500 10px/1 var(--ct-mono);color:var(--ct-accent-ink);border-radius:50%;place-items:center;margin-right:8px;font-style:normal;display:inline-grid}.construction-template .ct-field__label b{font:500 14px/1 var(--ct-mono);font-variant-numeric:tabular-nums}.construction-template .ct-seg{flex-wrap:wrap;gap:6px;margin-top:12px;display:flex}.construction-template .ct-seg button{height:42px;padding:0 16px}.construction-template .ct-range{-webkit-appearance:none;appearance:none;cursor:pointer;background:0 0;width:100%;height:28px;margin:14px 0 0}.construction-template .ct-range::-webkit-slider-runnable-track{background:linear-gradient(to right, var(--ct-accent) var(--ct-fill), var(--ct-line-strong) var(--ct-fill));height:2px}.construction-template .ct-range::-moz-range-track{background:linear-gradient(to right, var(--ct-accent) var(--ct-fill), var(--ct-line-strong) var(--ct-fill));height:2px}.construction-template .ct-range::-webkit-slider-thumb{border:3px solid var(--ct-paper);background:var(--ct-accent);-webkit-appearance:none;appearance:none;width:20px;height:20px;margin-top:-9px}.construction-template .ct-range::-moz-range-thumb{border:3px solid var(--ct-paper);background:var(--ct-accent);border-radius:0;width:14px;height:14px}.construction-template .ct-ruler{background:repeating-linear-gradient(to right, var(--ct-line-strong) 0 1px, transparent 1px 10%) top / 100% 6px no-repeat;font:500 10px/1 var(--ct-mono);color:var(--ct-muted);justify-content:space-between;padding-top:10px;display:flex}.construction-template .ct-calc{border-top:1px dashed var(--ct-line-strong);gap:10px;padding-top:20px;display:grid}.construction-template .ct-calc>div{justify-content:space-between;align-items:baseline;gap:16px;display:flex}.construction-template .ct-calc dt{font:500 11px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted)}.construction-template .ct-calc dd{font:500 14px/1.2 var(--ct-mono);font-variant-numeric:tabular-nums;text-align:right}.construction-template .ct-calc__total{margin-top:6px}.construction-template .ct-calc__total dd{font:680 clamp(34px, 3.2cqi, 60px) / 1 var(--ct-display);color:var(--ct-accent-ink);font-stretch:62.5%}.construction-template .ct-inputs{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;display:grid}.construction-template .ct-inputs span{font:500 10.5px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted);margin-bottom:4px;display:block}.construction-template .ct-inputs input{border:0;border-bottom:1px solid var(--ct-line-strong);background:0 0;border-radius:0;outline:none;width:100%;height:44px;padding:0;font-size:16px;transition:border-color .3s}.construction-template .ct-inputs input:focus{border-bottom-color:var(--ct-accent)}.construction-template .ct-sheet__send{justify-self:start}.construction-template .ct-sheet__note{font:500 10.5px/1.5 var(--ct-mono);color:var(--ct-muted);margin-top:-12px}.construction-template .ct-sheet--done{align-content:start;gap:18px}.construction-template .ct-sheet--done h3{font:650 clamp(36px, 3.6cqi, 64px) / .92 var(--ct-display);text-transform:uppercase;font-stretch:62.5%}.construction-template .ct-sheet--done p{max-width:44ch;color:var(--ct-muted)}.construction-template .ct-sheet--done .ct-btn{justify-self:start;margin-top:8px}.construction-template .ct-foot{z-index:1;border-top:1px solid var(--ct-line);position:relative}.construction-template .ct-foot__cta{height:clamp(440px,44cqi,780px);color:var(--ct-photo-ink);background:#151515;align-items:end;display:grid;position:relative;overflow:hidden}.construction-template .ct-foot__cta>.ct-pic{scale:1.12;translate:0 calc((var(--ct-p,.5) - .5) * 10%);position:absolute;inset:0}.construction-template .ct-foot__cta:after{content:"";background:linear-gradient(#0a0a0a1a 30%,#0a0a0acc);position:absolute;inset:0}.construction-template .ct-foot__cta-body{z-index:1;padding:0 var(--ct-pad) clamp(32px, 4cqi, 64px);flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:24px;display:flex;position:relative}.construction-template .ct-foot__cta h2{max-width:18ch;font:680 clamp(52px, 8cqi, 170px) / .86 var(--ct-display);text-transform:uppercase;padding-bottom:.06em;font-stretch:62.5%}.construction-template .ct-foot__cta h2 em{color:var(--ct-accent);font-style:normal;display:block}.construction-template .ct-foot__grid{gap:40px var(--ct-gap);padding:clamp(56px, 6cqi, 104px) var(--ct-pad) clamp(40px, 4cqi, 72px);grid-template-columns:1.4fr 2fr 1fr 1fr;display:grid}.construction-template .ct-foot__about p{max-width:34ch;color:var(--ct-muted);margin-top:20px;font-size:15px}.construction-template .ct-foot__offices{gap:var(--ct-gap);grid-template-columns:repeat(3,minmax(0,1fr));display:grid}.construction-template .ct-foot__offices li{border-top:1px solid var(--ct-line-strong);flex-direction:column;gap:6px;padding-top:14px;display:flex}.construction-template .ct-foot__offices b{font-size:16px;font-weight:600}.construction-template .ct-foot__offices span{color:var(--ct-muted);font-size:14px}.construction-template .ct-foot__time{font:500 12px/1 var(--ct-mono);font-variant-numeric:tabular-nums;align-items:center;gap:8px;margin-top:6px;display:inline-flex}.construction-template .ct-foot__col b{font:500 11px/1 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted)}.construction-template .ct-foot__col ul{gap:10px;margin-top:16px;display:grid}.construction-template .ct-foot__col a{font-size:15px;transition:color .3s}.construction-template .ct-foot__col a:hover{color:var(--ct-accent-ink)}.construction-template .ct-wordmark{width:calc(100% - var(--ct-pad) * 2);margin:0 var(--ct-pad);display:block;overflow:visible}.construction-template .ct-wordmark text{fill:var(--ct-fg);font:800 100px/1 var(--ct-display);letter-spacing:-.02em;text-transform:uppercase;font-stretch:125%}.construction-template .ct-foot__base{padding:20px var(--ct-pad) 28px;border-top:1px solid var(--ct-line);font:500 11px/1.3 var(--ct-mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ct-muted);flex-wrap:wrap;justify-content:space-between;gap:12px 24px;margin-top:clamp(20px,2.4cqi,40px);display:flex}.construction-template .ct-foot__base a{align-items:center;gap:8px;transition:color .3s;display:inline-flex}.construction-template .ct-foot__base a:hover{color:var(--ct-fg)}@keyframes ct-rise{to{translate:0}}@keyframes ct-wipe{to{clip-path:inset(0)}}@keyframes ct-in{0%{opacity:0;translate:0 24px}to{opacity:1;translate:0}}@keyframes ct-ping{0%{box-shadow:0 0 0 0 color-mix(in srgb, var(--ct-accent) 60%, transparent)}80%,to{box-shadow:0 0 0 8px #0000}}@keyframes ct-fill{0%{scale:0 1}to{scale:1}}@container ct (width<=1099px){.construction-template .ct-nav__el{display:none}.construction-template .ct-creds{grid-template-columns:repeat(3,minmax(0,1fr))}.construction-template .ct-creds li:nth-child(4){border-left:0}.construction-template .ct-creds li:nth-child(n+4){border-top:1px solid var(--ct-line)}.construction-template .ct-foot__grid{grid-template-columns:2fr 1fr 1fr}.construction-template .ct-foot__offices{grid-area:2/1/auto/-1}}@container ct (width<=899px){.construction-template .ct-nav{grid-template-columns:1fr auto}.construction-template .ct-nav__links{display:none}.construction-template .ct-nav__toggle{display:inline-flex}.construction-template .ct-head,.construction-template .ct-rise__head{grid-template-columns:minmax(0,1fr);row-gap:18px}.construction-template .ct-head>.ct-label,.construction-template .ct-head>.ct-h2,.construction-template .ct-rise__head>.ct-label,.construction-template .ct-rise__head>.ct-h2{grid-column:1}.construction-template .ct-axes{grid-template-columns:repeat(3,minmax(0,1fr))}.construction-template .ct-axes span:nth-child(n+4){display:none}.construction-template .ct-axes span:nth-child(3){border-right:1px dashed var(--ct-line)}.construction-template .ct-hero__body,.construction-template .ct-hero__media{grid-column:1/-1}.construction-template .ct-hero__media{grid-row:2;margin-top:clamp(36px,6cqi,56px)}.construction-template .ct-hero__frame{aspect-ratio:5/4;height:auto}.construction-template .ct-hero__title{font-size:clamp(60px,15.5cqi,160px)}.construction-template .ct-hero__stats{grid-template-columns:repeat(2,minmax(0,1fr))}.construction-template .ct-hero__stats>div:nth-child(3){border-left:0;padding-left:0}.construction-template .ct-hero__stats>div:nth-child(n+3){padding-top:28px}.construction-template .ct-practice>.ct-label,.construction-template .ct-practice__text,.construction-template .ct-practice__photo,.construction-template .ct-facts{grid-column:1/-1}.construction-template .ct-practice__text{margin-top:22px}.construction-template .ct-practice__photo{aspect-ratio:4/3}.construction-template .ct-facts{margin-top:36px}.construction-template .ct-cols{flex-direction:column;height:auto}.construction-template .ct-col{height:96px;transition:height .8s var(--ct-ease);flex:none}.construction-template .ct-col[data-active]{height:clamp(420px,90cqi,560px)}.construction-template .ct-col__num{top:50%;translate:0 -50%}.construction-template .ct-col[data-active] .ct-col__num{top:18px;translate:0}.construction-template .ct-col__spine{writing-mode:horizontal-tb;top:50%;bottom:auto;left:64px;translate:0 -50%;rotate:0deg}.construction-template .ct-col__body{min-width:0}.construction-template .ct-block{border-top:0;border-left:0;width:100%;position:static}.construction-template .ct-block__title{padding:22px 0 24px}.construction-template .ct-block__rows{grid-template-columns:repeat(2,minmax(0,1fr))}.construction-template .ct-block__rows>div{padding-left:0}.construction-template .ct-block__rows>div:not(:nth-child(3n+1)){border-left:0}.construction-template .ct-block__rows>div:nth-child(2n){border-left:1px solid var(--ct-line-strong);padding-left:16px}.construction-template .ct-feature__photo{height:clamp(320px,70cqi,560px)}.construction-template .ct-card,.construction-template .ct-card[data-size=l],.construction-template .ct-card[data-size=m]{grid-column:span 6}.construction-template .ct-card__photo,.construction-template .ct-card[data-size=s] .ct-card__photo{aspect-ratio:4/3;height:auto}.construction-template .ct-card__view{opacity:1;translate:0}.construction-template .ct-rise__body{flex-direction:column;gap:36px;display:flex}.construction-template .ct-rise__drawing{align-items:center}.construction-template .ct-rise__meter{align-self:stretch}.construction-template .ct-steps li:before,.construction-template .ct-card__meta span:nth-child(3){display:none}.construction-template .ct-steps{align-self:stretch;margin-top:0}.construction-template .ct-topbar{grid-template-columns:auto 1fr}.construction-template .ct-topbar>span:first-child{display:none}.construction-template .ct-topbar__end{white-space:nowrap}.construction-template .ct-plan__frame{height:clamp(360px,80cqi,620px)}.construction-template .ct-plan__rows{grid-template-columns:repeat(2,minmax(0,1fr))}.construction-template .ct-plan__rows>div:nth-child(3){border-left:0;padding-left:0}.construction-template .ct-plan__rows>div:nth-child(n+3){border-top:1px solid var(--ct-line)}.construction-template .ct-safety{row-gap:40px}.construction-template .ct-safety__photo,.construction-template .ct-safety__body{grid-column:1/-1}.construction-template .ct-safety__photo{aspect-ratio:4/3}.construction-template .ct-words__mark{grid-area:auto/1/auto/-1;height:.5em}.construction-template .ct-words__stack,.construction-template .ct-words__nav,.construction-template .ct-words__photo{grid-area:auto/1/auto/-1}.construction-template .ct-words__photo{aspect-ratio:4/3;order:3;margin-top:40px}.construction-template .ct-practice__side{grid-column:1/-1;margin-top:40px}.construction-template .ct-estimate{row-gap:40px}.construction-template .ct-estimate__intro,.construction-template .ct-sheet{grid-column:1/-1}.construction-template .ct-estimate__intro{position:static}.construction-template .ct-menu{grid-template-columns:minmax(0,1fr)}.construction-template .ct-menu__photo{display:none}}@container ct (width<=599px){.construction-template .ct-eyebrow span:nth-child(3){flex-basis:100%}.construction-template .ct-eyebrow span:nth-child(3):before{content:none}.construction-template .ct-topbar{grid-template-columns:1fr;justify-items:center}.construction-template .ct-topbar>span:first-child,.construction-template .ct-topbar__end,.construction-template .ct-nav__cta{display:none}.construction-template .ct-brand{font-size:16px}.construction-template .ct-hero__title{font-size:clamp(56px,18cqi,120px)}.construction-template .ct-hero__foot{grid-template-columns:minmax(0,1fr)}.construction-template .ct-hero__actions .ct-btn{flex:1;justify-content:center}.construction-template .ct-hero__media{padding:0 0 30px 30px}.construction-template .ct-hero__frame{aspect-ratio:4/5}.construction-template .ct-hero__media figcaption{bottom:40px;left:40px;right:10px}.construction-template .ct-hero__media figcaption .ct-meter{display:none}.construction-template .ct-dim--v{bottom:30px;left:10px}.construction-template .ct-dim--h{bottom:10px;left:30px}.construction-template .ct-creds{grid-template-columns:repeat(2,minmax(0,1fr))}.construction-template .ct-creds li:nth-child(n){border-left:0;border-top:1px solid var(--ct-line)}.construction-template .ct-creds li:nth-child(-n+2){border-top:0}.construction-template .ct-creds li:nth-child(2n){border-left:1px solid var(--ct-line)}.construction-template .ct-creds li{padding:18px 14px}.construction-template .ct-fact:nth-child(2n){padding-left:14px}.construction-template .ct-card,.construction-template .ct-card[data-size=l],.construction-template .ct-card[data-size=m]{grid-column:1/-1}.construction-template .ct-safety__list,.construction-template .ct-inputs{grid-template-columns:minmax(0,1fr)}.construction-template .ct-sheet__send{justify-content:center;justify-self:stretch}.construction-template .ct-calc>div{flex-direction:column;align-items:flex-start;gap:6px}.construction-template .ct-calc dd{text-align:left}.construction-template .ct-plan__note--b{display:none}.construction-template .ct-foot__grid{grid-template-columns:repeat(2,minmax(0,1fr))}.construction-template .ct-foot__about{grid-column:1/-1}.construction-template .ct-foot__offices{grid-row:auto;grid-template-columns:minmax(0,1fr)}.construction-template .ct-foot__cta-body .ct-btn{justify-content:center;width:100%}}@media (prefers-reduced-motion:reduce){.construction-template *,.construction-template :before,.construction-template :after{transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important}.construction-template [data-reveal]{opacity:1;translate:none}}\`;\r
\r
/**\r
 * ConstructionTemplate — a whole site for a general contractor, drawn like a\r
 * set of building plans, with sections made only for it: a licence bar, a\r
 * navbar with grid-line letters and a live elevation readout that climbs as\r
 * you scroll, a full-width hero laid out on a structural grid with a\r
 * dimensioned photo, credentials, the practice in numbers, services as\r
 * columns that open up, a featured project with a drawing title block and\r
 * projects you can filter, a pinned "how we build" section where a tower\r
 * rises floor by floor as you scroll, a drawing-to-built photo slider, a\r
 * live safety record, client words, a quote sheet that prices the job as\r
 * you choose, and a footer with live office clocks and a full-width\r
 * wordmark.\r
 * Change the words, numbers and photos right here to fit your company.\r
 * Light or dark theme, one accent colour. Zero dependencies.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own, or swap photo() for your own image URLs.\r
 * Fonts: Archivo and JetBrains Mono from Google Fonts (set fonts={false} to\r
 * load your own).\r
 */\r
export interface ConstructionTemplateProps {\r
  /** Company name, in the navbar, the copy and the big footer wordmark. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** Show the drawing grids behind the page, or none for flat backgrounds. */\r
  decoration?: 'default' | 'none';\r
  /** One accent colour for buttons, dimension marks and highlights. Text on it turns dark or light by itself. */\r
  accent?: string;\r
  /** Load Archivo and JetBrains Mono from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  hero: '1601074231509-dce351c05199',\r
  menu: '1591955506264-3f5a6834570a',\r
  aerial: '1504307651254-35680f356dfd',\r
  homes: '1613490493576-7fde63acd811',\r
  commercial: '1497366754035-f200968a6e72',\r
  renovation: '1618832515490-e181c4794a45',\r
  structure: '1527335988388-b40ee248d80c',\r
  precon: '1772442198624-4fc4d7281e89',\r
  lakeside: '1787088988806-7ec503692b85',\r
  glow: '1748063578185-3d68121b11ff',\r
  black: '1627141234469-24711efb373c',\r
  aframe: '1768578927091-2f02d499ac61',\r
  lobby: '1758448500688-3ababa93fd67',\r
  studio: '1497366811353-6870744d04b2',\r
  gallery: '1771678040857-51d00a11be7a',\r
  cubes: '1479839672679-a46483c0e7c8',\r
  pool: '1600596542815-ffad4c1539a9',\r
  crew: '1768926968986-a88590ce5025',\r
  dusk: '1535732759880-bbd5c7265e3f',\r
};\r
\r
const WIDTHS = [320, 640, 960, 1400, 2000, 2600];\r
\r
/** One Unsplash photo at a given width. */\r
function photo(id: string, w: number) {\r
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop&q=76&w=\${w}\`;\r
}\r
\r
interface PicProps {\r
  id: string;\r
  alt: string;\r
  /** Widest file to offer, in pixels. */\r
  max?: number;\r
  /** How wide the photo shows, so the browser picks the right file. */\r
  sizes?: string;\r
  eager?: boolean;\r
  className?: string;\r
}\r
\r
function Pic({ id, alt, max = 2000, sizes = '100vw', eager = false, className = 'ct-pic' }: PicProps) {\r
  const widths = WIDTHS.filter((w) => w <= max);\r
  return (\r
    <img\r
      className={className}\r
      src={photo(id, widths[widths.length - 1]!)}\r
      srcSet={widths.map((w) => \`\${photo(id, w)} \${w}w\`).join(', ')}\r
      sizes={sizes}\r
      alt={alt}\r
      loading={eager ? 'eager' : 'lazy'}\r
      decoding="async"\r
      draggable={false}\r
    />\r
  );\r
}\r
\r
const LICENCE = 'Licensed general contractor · BC 48120';\r
const PHONE = '+1 604 555 0142';\r
const EMAIL = 'build@example.com';\r
const SITES_LIVE = 14;\r
\r
/** Grid-line letters, as on a structural plan. Each nav link gets one. */\r
const AXES = ['A', 'B', 'C', 'D', 'E', 'F'];\r
\r
const LINKS = [\r
  { label: 'Services', href: '#ct-services' },\r
  { label: 'Projects', href: '#ct-projects' },\r
  { label: 'Method', href: '#ct-method' },\r
  { label: 'Safety', href: '#ct-safety' },\r
];\r
\r
const CREDENTIALS = [\r
  { code: 'ISO 9001', text: 'Quality management' },\r
  { code: 'ISO 45001', text: 'Health and safety' },\r
  { code: 'LEED', text: 'Gold building partner' },\r
  { code: 'COR', text: 'Certificate of recognition' },\r
  { code: '$10M', text: 'Bonded and insured' },\r
];\r
\r
const FACTS = [\r
  { value: 96, suffix: '%', decimals: 0, label: 'Projects handed over on the agreed date' },\r
  { value: 1.8, suffix: '%', decimals: 1, label: 'Average budget variance, last five years' },\r
  { value: 420, suffix: '', decimals: 0, label: 'Buildings handed over since 1998' },\r
  { value: 0, suffix: '', decimals: 0, label: 'Lost-time injuries this year' },\r
];\r
\r
interface Service {\r
  name: string;\r
  text: string;\r
  scope: string[];\r
  photo: string;\r
  alt: string;\r
}\r
\r
const SERVICES: Service[] = [\r
  {\r
    name: 'New homes',\r
    text: 'Custom houses from bare land to keys in the door, on one fixed price agreed before we dig.',\r
    scope: ['Site survey and groundworks', 'Concrete, timber or steel frame', 'Passive house detailing'],\r
    photo: PHOTO.homes,\r
    alt: 'A white modern house with a long pool in front',\r
  },\r
  {\r
    name: 'Commercial fit-out',\r
    text: 'Offices, clinics and shops built around your opening date, with work done at night when it has to be.',\r
    scope: ['Glazed partitions and joinery', 'Mechanical and electrical', 'Out-of-hours programmes'],\r
    photo: PHOTO.commercial,\r
    alt: 'A bright office corridor lined with black-framed glass walls',\r
  },\r
  {\r
    name: 'Renovation',\r
    text: 'Kitchens, bathrooms and whole-house refits, lived-in or empty, with dust walls and a clean site every evening.',\r
    scope: ['Structural openings', 'Kitchens and bathrooms', 'Heritage repair'],\r
    photo: PHOTO.renovation,\r
    alt: 'A kitchen in the middle of a renovation, cabinets covered in plastic',\r
  },\r
  {\r
    name: 'Structure',\r
    text: 'Steel frames, new foundations and beam replacements by our own crews, signed off by our engineers.',\r
    scope: ['Steel erection', 'Underpinning', 'Seismic upgrades'],\r
    photo: PHOTO.structure,\r
    alt: 'A steel building frame going up next to two tower cranes',\r
  },\r
  {\r
    name: 'Pre-construction',\r
    text: 'Drawings, costings and permits worked out together, so the price you sign is the price you pay.',\r
    scope: ['Feasibility and budgets', 'Permits and inspections', 'Design and build'],\r
    photo: PHOTO.precon,\r
    alt: 'A man holding up a sheet of building drawings',\r
  },\r
];\r
\r
interface Project {\r
  code: string;\r
  name: string;\r
  kind: string;\r
  place: string;\r
  area: string;\r
  weeks: number;\r
  year: number;\r
  photo: string;\r
  alt: string;\r
}\r
\r
const FEATURED = {\r
  name: 'Lakeside Residence',\r
  line: 'A low stone and glass house on a sloping lot, built around three old cedars we were asked to keep.',\r
  photo: PHOTO.lakeside,\r
  alt: 'A long single-storey house with a stone wall and a glass front facing a green lawn',\r
  sheet: [\r
    ['Client', 'Private'],\r
    ['Type', 'New home'],\r
    ['Area', '4,200 sq ft'],\r
    ['Duration', '41 weeks'],\r
    ['Handed over', 'June 2026'],\r
    ['Sheet', 'P-01 / 08'],\r
  ],\r
};\r
\r
const PROJECTS: Project[] = [\r
  { code: 'P-02', name: 'Ridge House', kind: 'Homes', place: 'West Vancouver', area: '3,800 sq ft', weeks: 38, year: 2026, photo: PHOTO.glow, alt: 'A white modern house with warm lights on at dusk' },\r
  { code: 'P-03', name: 'Fenwick Lobby', kind: 'Commercial', place: 'Downtown', area: '6,400 sq ft', weeks: 16, year: 2025, photo: PHOTO.lobby, alt: 'A building lobby with a stone reception desk and a timber wall' },\r
  { code: 'P-04', name: 'Cedar Pair', kind: 'Homes', place: 'Squamish', area: '2 × 1,900 sq ft', weeks: 30, year: 2025, photo: PHOTO.aframe, alt: 'Two dark A-frame houses with tall windows on a lawn' },\r
  { code: 'P-05', name: 'Kerr Street Infill', kind: 'Renovation', place: 'Kitsilano', area: '2,600 sq ft', weeks: 22, year: 2026, photo: PHOTO.black, alt: 'A modern black and timber house beside an older home' },\r
  { code: 'P-06', name: 'Northlight Studio', kind: 'Commercial', place: 'Mount Pleasant', area: '9,800 sq ft', weeks: 24, year: 2024, photo: PHOTO.studio, alt: 'An open office with black window frames and a concrete ceiling' },\r
  { code: 'P-07', name: 'Atrium Gallery', kind: 'Renovation', place: 'Gastown', area: '5,100 sq ft', weeks: 19, year: 2024, photo: PHOTO.gallery, alt: 'A white double-height interior with columns and tall windows' },\r
  { code: 'P-08', name: 'Block Twelve', kind: 'Commercial', place: 'Seattle', area: '48 units', weeks: 64, year: 2025, photo: PHOTO.cubes, alt: 'A white apartment building made of stacked boxes against a blue sky' },\r
];\r
\r
const KINDS = ['All', 'Homes', 'Commercial', 'Renovation'];\r
\r
/** Card sizes on the 12-column grid, by position after filtering. */\r
const SIZES = ['l', 'm', 'm', 'l', 's', 's', 's'];\r
\r
const PHASES = [\r
  { week: 'Wk 0', title: 'Survey and ground', text: 'We walk the site, test the soil and send a fixed, itemised price within five working days.' },\r
  { week: 'Wk 4', title: 'Foundations', text: 'Excavation, footings and the slab, inspected and signed off before anything goes up.' },\r
  { week: 'Wk 9', title: 'Frame', text: 'Columns and floors rise level by level. A photo report lands in your inbox every Friday.' },\r
  { week: 'Wk 22', title: 'Envelope', text: 'Roof, windows and cladding close the building in, so the inside trades can start.' },\r
  { week: 'Wk 30', title: 'Fit-out', text: 'Services, joinery and finishes, chosen with you on site, with the snag list cleared as we go.' },\r
  { week: 'Wk 41', title: 'Handover', text: 'A final walk-through, a clean site, the drawings as built and a ten year warranty in writing.' },\r
];\r
\r
const FLOORS = 12;\r
const FLOOR_HEIGHT = 3.6;\r
\r
const SAFETY_SINCE = new Date('2020-06-01T07:00:00');\r
const SAFETY = [\r
  { name: 'ISO 45001', text: 'Audited every year by an outside body' },\r
  { name: 'OSHA 30', text: 'Held by every site lead and foreman' },\r
  { name: '4 walks', text: 'Safety walks on every site, every week' },\r
  { name: 'Stop work', text: 'Anyone on site can stop the job, no questions asked' },\r
];\r
\r
const QUOTES = [\r
  {\r
    text: 'They gave us a date in March and handed us the keys on that date. Two years on, nothing has needed fixing.',\r
    name: 'Amara Okafor',\r
    role: 'Owner, Ridge House',\r
    photo: PHOTO.glow,\r
    alt: 'A white modern house with warm lights on at dusk',\r
  },\r
  {\r
    text: 'We stayed open through the whole fit-out. They worked nights, cleaned every morning and our guests never knew.',\r
    name: 'Daniel Reyes',\r
    role: 'Operations, Fenwick',\r
    photo: PHOTO.lobby,\r
    alt: 'A building lobby with a stone reception desk and a timber wall',\r
  },\r
  {\r
    text: 'The price in the contract was the price on the last invoice. In thirty years of developing, that is a first.',\r
    name: 'Helen Marsh',\r
    role: 'Developer, Block Twelve',\r
    photo: PHOTO.cubes,\r
    alt: 'A white apartment building made of stacked boxes against a blue sky',\r
  },\r
];\r
\r
interface JobType {\r
  name: string;\r
  /** Build cost per square foot, low and high, in dollars. */\r
  rate: [number, number];\r
  /** Weeks per 1,000 sq ft, and the weeks every job takes whatever its size. */\r
  pace: [number, number];\r
}\r
\r
const JOB_TYPES: JobType[] = [\r
  { name: 'New home', rate: [340, 440], pace: [6, 16] },\r
  { name: 'Extension', rate: [290, 390], pace: [6, 8] },\r
  { name: 'Renovation', rate: [180, 300], pace: [4, 4] },\r
  { name: 'Commercial', rate: [150, 260], pace: [1.6, 8] },\r
];\r
\r
const FINISHES = [\r
  { name: 'Essential', factor: 1 },\r
  { name: 'Premium', factor: 1.25 },\r
  { name: 'Bespoke', factor: 1.6 },\r
];\r
\r
const STARTS = ['Within 3 months', '3 to 6 months', 'Later'];\r
\r
const AREA_MIN = 200;\r
const AREA_MAX = 20000;\r
\r
const OFFICES = [\r
  { city: 'Vancouver', zone: 'America/Vancouver', street: '1180 Granville Street' },\r
  { city: 'Seattle', zone: 'America/Los_Angeles', street: '410 Western Avenue' },\r
  { city: 'Calgary', zone: 'America/Edmonton', street: '220 9 Avenue SW' },\r
];\r
\r
const FOOTER_LINKS = [\r
  { title: 'Company', links: ['About us', 'Careers', 'Our crews', 'Press'] },\r
  { title: 'Follow', links: ['Instagram', 'LinkedIn', 'YouTube'] },\r
];\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=JetBrains+Mono:wght@400;500&display=swap';\r
\r
/** Text colour that reads on the accent: dark ink on light accents, white on dark ones. */\r
function inkOn(hex: string) {\r
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());\r
  if (!m) return '#111111';\r
  const full = m[1]!.length === 3 ? m[1]!.replace(/./g, (c) => c + c) : m[1];\r
  const [r, g, b] = [0, 2, 4].map((i) => {\r
    const c = parseInt(full!.slice(i, i + 2), 16) / 255;\r
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;\r
  });\r
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! > 0.36 ? '#111111' : '#ffffff';\r
}\r
\r
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));\r
\r
/** Money in a short form: $640k, $1.24M. */\r
function money(n: number) {\r
  if (n >= 1e6) return \`$\${(n / 1e6).toFixed(2)}M\`;\r
  return \`$\${Math.round(n / 1000)}k\`;\r
}\r
\r
/** The area slider moves along a curve, so small jobs get as much room as big ones. */\r
const areaFromSlider = (t: number) => Math.round((AREA_MIN * (AREA_MAX / AREA_MIN) ** t) / 50) * 50;\r
const sliderFromArea = (a: number) => Math.log(a / AREA_MIN) / Math.log(AREA_MAX / AREA_MIN);\r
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
/** The current time, updated every 30 seconds. null until the page runs in a browser. */\r
function useNow() {\r
  const [now, setNow] = useState<Date | null>(null);\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const id = window.setInterval(() => setNow(new Date()), 30000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      window.clearInterval(id);\r
    };\r
  }, []);\r
  return now;\r
}\r
\r
/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */\r
function useReveal(root: RefObject<HTMLElement | null>) {\r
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
      { threshold: 0.12 },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [root]);\r
}\r
\r
/**\r
 * Scroll effects, once per frame:\r
 * - --ct-p on every [data-scroll]: 0 when its top meets the bottom of the view, 1 when its bottom leaves the top.\r
 * - the [data-rise] section gets the height it needs to stay pinned while the reader scrolls through it,\r
 *   and reports how far through it the reader is, from 0 to 1. On narrow or short screens it stays unpinned\r
 *   and reports how far its drawing has crossed the view instead.\r
 * - the elevation readout in the navbar turns how far down the page the reader is into metres.\r
 * - --ct-vh on the root: the height of the view, for parts that fill it.\r
 */\r
function useScrollFx(\r
  root: RefObject<HTMLElement | null>,\r
  scrollContainer: RefObject<HTMLElement | null> | undefined,\r
  onScrolled: (scrolled: boolean) => void,\r
  onRise: (progress: number, pinned: boolean) => void,\r
  onElevation: (text: string) => void,\r
) {\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el) return;\r
    const target: HTMLElement | Window = scrollContainer?.current ?? window;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-scroll]'));\r
    const rise = el.querySelector<HTMLElement>('[data-rise]');\r
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');\r
    let frame = 0;\r
    let pinned = false;\r
    const view = () => (!(target instanceof HTMLElement) ? { top: 0, height: window.innerHeight } : target.getBoundingClientRect());\r
\r
    const measure = () => {\r
      const v = view();\r
      el.style.setProperty('--ct-vh', \`\${Math.round(v.height)}px\`);\r
      pinned = el.clientWidth >= 900 && v.height >= 520 && !still.matches;\r
      if (rise) {\r
        rise.dataset['pinned'] = pinned ? 'true' : 'false';\r
        rise.style.height = pinned ? \`\${Math.round(v.height * 3.4)}px\` : '';\r
      }\r
    };\r
\r
    const update = () => {\r
      frame = 0;\r
      const v = view();\r
      const top = !(target instanceof HTMLElement) ? window.scrollY : target.scrollTop;\r
      const max =\r
        !(target instanceof HTMLElement) ? document.documentElement.scrollHeight - window.innerHeight : target.scrollHeight - target.clientHeight;\r
      onScrolled(top > 24);\r
      const metres = clamp(max > 0 ? top / max : 0) * FLOORS * FLOOR_HEIGHT * 2;\r
      onElevation(\`+\${metres.toFixed(2).padStart(5, '0')}\`);\r
      items.forEach((item) => {\r
        if (still.matches) {\r
          item.style.setProperty('--ct-p', '0.5');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (v.top + v.height - r.top) / (v.height + r.height);\r
        item.style.setProperty('--ct-p', clamp(p).toFixed(4));\r
      });\r
      if (rise) {\r
        if (!pinned) {\r
          // Stacked layout: the tower builds while its drawing crosses the screen, done when it is 70% of the way up.\r
          const d = (rise.querySelector('.ct-rise__drawing') ?? rise).getBoundingClientRect();\r
          onRise(still.matches ? 1 : clamp((v.top + v.height - d.top) / (d.height + v.height * 0.3)), false);\r
        } else {\r
          const r = rise.getBoundingClientRect();\r
          onRise(clamp((v.top - r.top) / Math.max(1, r.height - v.height)), true);\r
        }\r
      }\r
    };\r
\r
    const queue = () => {\r
      if (!frame) frame = requestAnimationFrame(update);\r
    };\r
    const resize = () => {\r
      measure();\r
      queue();\r
    };\r
    measure();\r
    update();\r
    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;\r
    ro?.observe(el);\r
    document.fonts?.ready.then(resize);\r
    target.addEventListener('scroll', queue, { passive: true });\r
    window.addEventListener('resize', resize);\r
    return () => {\r
      cancelAnimationFrame(frame);\r
      ro?.disconnect();\r
      target.removeEventListener('scroll', queue);\r
      window.removeEventListener('resize', resize);\r
    };\r
  }, [root, scrollContainer, onScrolled, onRise, onElevation]);\r
}\r
\r
/** A number that counts up the first time it scrolls into view. */\r
function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {\r
  const ref = useRef<HTMLSpanElement>(null);\r
  const done = useRef(false);\r
  const [shown, setShown] = useState(value);\r
  useEffect(() => {\r
    const el = ref.current;\r
    if (done.current || !el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {\r
      const settle = requestAnimationFrame(() => setShown(value));\r
      return () => cancelAnimationFrame(settle);\r
    }\r
    let raf = requestAnimationFrame(() => setShown(0));\r
    const io = new IntersectionObserver(\r
      ([e]) => {\r
        if (!e!.isIntersecting) return;\r
        io.disconnect();\r
        done.current = true;\r
        const start = performance.now();\r
        const tick = (t: number) => {\r
          const k = clamp((t - start) / 1800);\r
          setShown(value * (1 - (1 - k) ** 4));\r
          if (k < 1) raf = requestAnimationFrame(tick);\r
        };\r
        raf = requestAnimationFrame(tick);\r
      },\r
      { threshold: 0.5 },\r
    );\r
    io.observe(el);\r
    return () => {\r
      io.disconnect();\r
      cancelAnimationFrame(raf);\r
    };\r
  }, [value]);\r
  return (\r
    <span ref={ref}>\r
      {shown.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}\r
      {suffix}\r
    </span>\r
  );\r
}\r
\r
function Arrow({ className = 'ct-arrow' }: { className?: string }) {\r
  return (\r
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">\r
      <path d="M5 12h14M13 6l6 6-6 6" />\r
    </svg>\r
  );\r
}\r
\r
/** The company mark: a site plan with one corner cut and a survey point. */\r
function Mark() {\r
  return (\r
    <svg className="ct-mark" viewBox="0 0 32 32" aria-hidden="true">\r
      <path d="M3 3h18l8 8v18H3z" />\r
      <path d="M3 16h26M16 3v26" />\r
      <circle cx="16" cy="16" r="3.2" />\r
    </svg>\r
  );\r
}\r
\r
/** Crosshair marks in the corners of a frame, as on a drawing sheet. */\r
function Corners() {\r
  return (\r
    <span className="ct-corners" aria-hidden="true">\r
      <i />\r
      <i />\r
      <i />\r
      <i />\r
    </span>\r
  );\r
}\r
\r
/** A big wordmark that always fills the full width, whatever the name. */\r
function Wordmark({ text }: { text: string }) {\r
  const ref = useRef<SVGTextElement>(null);\r
  const [box, setBox] = useState('0 -80 1000 100');\r
  useLayoutEffect(() => {\r
    const fit = () => {\r
      const b = ref.current?.getBBox();\r
      if (b && b.width) setBox(\`\${b.x} \${b.y} \${b.width} \${b.height}\`);\r
    };\r
    fit();\r
    // Measure again once the web fonts arrive, since they change the width of the word.\r
    const fonts = document.fonts;\r
    fonts?.ready.then(fit);\r
    fonts?.addEventListener('loadingdone', fit);\r
    const late = window.setTimeout(fit, 1500);\r
    return () => {\r
      fonts?.removeEventListener('loadingdone', fit);\r
      window.clearTimeout(late);\r
    };\r
  }, [text]);\r
  return (\r
    <svg className="ct-wordmark" viewBox={box} aria-hidden="true">\r
      <text ref={ref} x="0" y="0">\r
        {text}\r
      </text>\r
    </svg>\r
  );\r
}\r
\r
/** The tower in the Method section. It builds itself as progress goes from 0 to 1. */\r
function Tower({ progress }: { progress: number }) {\r
  const n = PHASES.length;\r
  // How far each stage of the build has come, from 0 to 1.\r
  const stage = (i: number) => clamp(progress * n - i);\r
  const ground = stage(0);\r
  const footing = stage(1);\r
  const frame = stage(2);\r
  const envelope = stage(3);\r
  const fitout = stage(4);\r
  const handover = stage(5);\r
\r
  const base = 520;\r
  const floorH = 34;\r
  const left = 110;\r
  const width = 200;\r
  const built = frame * FLOORS;\r
  const top = base - built * floorH;\r
  const craneTop = Math.min(base - 120, top - 46);\r
  const hook = 250 + Math.sin(progress * 9) * 30;\r
  const col = (c: number) => left + (c * width) / 3;\r
\r
  return (\r
    <svg className="ct-tower" viewBox="0 0 420 600" role="img" aria-label={\`A building, \${Math.round(built)} of \${FLOORS} floors up\`}>\r
      <defs>\r
        <pattern id="ct-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">\r
          <path d="M0 0v7" className="ct-tower__hatch" />\r
        </pattern>\r
      </defs>\r
      {/* Survey grid with the grid-line letters */}\r
      <g className="ct-tower__survey" style={{ opacity: 0.35 + 0.65 * (1 - handover) }}>\r
        {AXES.slice(0, 4).map((a, i) => (\r
          <g key={a} style={{ opacity: ground }}>\r
            <line x1={col(i)} y1="40" x2={col(i)} y2="580" />\r
            <circle cx={col(i)} cy="24" r="11" />\r
            <text x={col(i)} y="28">\r
              {a}\r
            </text>\r
          </g>\r
        ))}\r
      </g>\r
      {/* Ground and foundations */}\r
      <line x1="10" y1={base} x2="410" y2={base} className="ct-tower__ground" />\r
      <rect x={left - 14} y={base} width={(width + 28) * footing} height="40" className="ct-tower__footing" />\r
      <rect x={left - 14} y={base} width={(width + 28) * footing} height="40" fill="url(#ct-hatch)" />\r
      {/* Frame, glass and lights, floor by floor */}\r
      {Array.from({ length: FLOORS }, (_, f) => {\r
        const k = clamp(built - f);\r
        if (k <= 0) return null;\r
        const y = base - (f + 1) * floorH;\r
        const glass = clamp(envelope * FLOORS - f);\r
        return (\r
          <g key={f}>\r
            {[0, 1, 2, 3].map((c) => (\r
              <line key={c} className="ct-tower__column" x1={col(c)} y1={base - f * floorH} x2={col(c)} y2={base - f * floorH - floorH * k} />\r
            ))}\r
            <rect x={left - 6} y={y} width={width + 12} height="5" className="ct-tower__slab" style={{ opacity: k >= 1 ? 1 : 0 }} />\r
            {[0, 1, 2].map((c) => (\r
              <rect\r
                key={c}\r
                x={col(c) + 5}\r
                y={y + 8}\r
                width={width / 3 - 10}\r
                height={floorH - 11}\r
                className="ct-tower__glass"\r
                style={{ opacity: glass }}\r
              />\r
            ))}\r
            {[0, 1, 2].map((c) => (\r
              <rect\r
                key={\`light\${c}\`}\r
                x={col(c) + 5}\r
                y={y + 8}\r
                width={width / 3 - 10}\r
                height={floorH - 11}\r
                className="ct-tower__light"\r
                style={{ opacity: clamp(fitout * 2.2 - ((f * 7 + c * 5) % 11) / 11) * 0.85 }}\r
              />\r
            ))}\r
          </g>\r
        );\r
      })}\r
      {/* Roof */}\r
      <rect x={left - 6} y={top - 10} width={width + 12} height="10" className="ct-tower__slab" style={{ opacity: envelope >= 1 ? 1 : 0 }} />\r
      {/* Tower crane: climbs with the frame and leaves at handover */}\r
      <g className="ct-tower__crane" style={{ opacity: 1 - handover }}>\r
        <line x1="344" y1={base} x2="344" y2={craneTop} />\r
        <line x1="354" y1={base} x2="354" y2={craneTop} />\r
        {Array.from({ length: Math.max(1, Math.floor((base - craneTop) / 14)) }, (_, i) => (\r
          <line key={i} x1="344" y1={base - i * 14} x2="354" y2={base - (i + 1) * 14} />\r
        ))}\r
        <line x1="180" y1={craneTop} x2="412" y2={craneTop} className="ct-tower__jib" />\r
        <line x1="349" y1={craneTop - 24} x2="180" y2={craneTop} />\r
        <line x1="349" y1={craneTop - 24} x2="412" y2={craneTop} />\r
        <rect x="394" y={craneTop} width="16" height="12" className="ct-tower__load" />\r
        <line x1={hook} y1={craneTop} x2={hook} y2={craneTop + 36 + frame * 24} className="ct-tower__cable" />\r
        <rect x={hook - 9} y={craneTop + 36 + frame * 24} width="18" height="8" className="ct-tower__load" />\r
      </g>\r
      {/* Height, dimensioned */}\r
      <g className="ct-tower__dim" style={{ opacity: built > 0.2 ? 1 : 0 }}>\r
        <line x1="70" y1={base} x2="70" y2={top} />\r
        <line x1="62" y1={base} x2="78" y2={base} />\r
        <line x1="62" y1={top} x2="78" y2={top} />\r
        <text x="58" y={(base + top) / 2} transform={\`rotate(-90 58 \${(base + top) / 2})\`}>\r
          {(built * FLOOR_HEIGHT).toFixed(1)} m\r
        </text>\r
      </g>\r
      {/* Trees go in at handover */}\r
      <g className="ct-tower__trees" style={{ opacity: handover }}>\r
        {[38, 78, 372, 404].map((x, i) => (\r
          <circle key={x} cx={x} cy={base - 14 - (i % 2) * 6} r={12 + (i % 2) * 5} />\r
        ))}\r
      </g>\r
    </svg>\r
  );\r
}\r
\r
export default function ConstructionTemplate({\r
  brand = 'Halvard Build',\r
  theme = 'light',\r
  decoration = 'default',\r
  accent = '#FF5B1F',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: ConstructionTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const elevation = useRef<HTMLSpanElement>(null);\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  // How far down the screen the navbar sits when the menu opens, so the menu ends at the bottom of the screen.\r
  const [menuTop, setMenuTop] = useState(0);\r
  const [service, setService] = useState(0);\r
  const [kind, setKind] = useState('All');\r
  const [rise, setRise] = useState({ progress: 1, pinned: false });\r
  const [plan, setPlan] = useState(50);\r
  const [quote, setQuote] = useState(0);\r
  const now = useNow();\r
  useFonts(fonts);\r
\r
  const onRise = useCallback((progress: number, pinned: boolean) => {\r
    setRise((r) => (Math.abs(r.progress - progress) < 0.002 && r.pinned === pinned ? r : { progress, pinned }));\r
  }, []);\r
  // Written straight to the DOM so scrolling never re-renders the page.\r
  const onElevation = useCallback((text: string) => {\r
    if (elevation.current) elevation.current.textContent = text;\r
  }, []);\r
  useScrollFx(root, scrollContainer, setScrolled, onRise, onElevation);\r
  useReveal(root);\r
\r
  // Close the menu with Escape.\r
  useEffect(() => {\r
    if (!menu) return;\r
    const onKey = (e: globalThis.KeyboardEvent) => {\r
      if (e.key === 'Escape') setMenu(false);\r
    };\r
    window.addEventListener('keydown', onKey);\r
    return () => window.removeEventListener('keydown', onKey);\r
  }, [menu]);\r
\r
  // Client words turn over every 8 seconds.\r
  useEffect(() => {\r
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const id = window.setTimeout(() => setQuote((q) => (q + 1) % QUOTES.length), 8000);\r
    return () => window.clearTimeout(id);\r
  }, [quote]);\r
\r
  const style = {\r
    '--cg-decoration': decoration === 'none' ? 'none' : undefined,\r
    '--ct-accent': \`var(--cg-accent, \${accent})\`,\r
    '--ct-on-accent': inkOn(accent),\r
  } as CSSProperties;\r
  const projects = PROJECTS.filter((p) => kind === 'All' || p.kind === kind);\r
  const phase = Math.min(PHASES.length - 1, Math.floor(rise.progress * PHASES.length));\r
  // The week counter follows the stage list, so it reads Wk 9 when Frame starts.\r
  const weekAt = PHASES.map((ph) => Number(ph.week.replace(/\\D/g, '')));\r
  const stageAt = Math.min(rise.progress * PHASES.length - phase, 1);\r
  const week = Math.round(phase < PHASES.length - 1 ? weekAt[phase]! + stageAt * (weekAt[phase + 1]! - weekAt[phase]!) : weekAt[phase]!);\r
\r
  // Drawing-to-built slider\r
  const planFrame = useRef<HTMLDivElement>(null);\r
  const dragging = useRef(false);\r
  const movePlan = (clientX: number) => {\r
    const r = planFrame.current?.getBoundingClientRect();\r
    if (r) setPlan(clamp(((clientX - r.left) / r.width) * 100, 0, 100));\r
  };\r
  const planKey = (e: KeyboardEvent<HTMLDivElement>) => {\r
    const step = e.shiftKey ? 10 : 2;\r
    if (e.key === 'ArrowLeft') setPlan((p) => clamp(p - step, 0, 100));\r
    else if (e.key === 'ArrowRight') setPlan((p) => clamp(p + step, 0, 100));\r
    else if (e.key === 'Home') setPlan(0);\r
    else if (e.key === 'End') setPlan(100);\r
    else return;\r
    e.preventDefault();\r
  };\r
\r
  // Safety record, counted from the date of the last lost-time injury.\r
  const safeMs = now ? now.getTime() - SAFETY_SINCE.getTime() : 0;\r
  const safeDays = Math.floor(safeMs / 86400000);\r
  const safeHours = Math.floor((safeMs % 86400000) / 3600000);\r
  const safeMinutes = Math.floor((safeMs % 3600000) / 60000);\r
\r
  // Quote sheet\r
  const [job, setJob] = useState(0);\r
  const [area, setArea] = useState(2400);\r
  const [finish, setFinish] = useState(1);\r
  const [start, setStart] = useState(0);\r
  const [sent, setSent] = useState<string | null>(null);\r
  const type = JOB_TYPES[job]!;\r
  const factor = FINISHES[finish]!.factor;\r
  const low = area * type.rate[0] * factor;\r
  const high = area * type.rate[1] * factor;\r
  const weeks = Math.round(type.pace[1] + (area / 1000) * type.pace[0] * (0.85 + factor * 0.15));\r
  const send = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    setSent(\`Q-\${new Date().getFullYear()}-\${String(Math.floor(1000 + Math.random() * 9000))}\`);\r
  };\r
\r
  return (\r
    <div ref={root} className={\`construction-template \${className}\`} data-theme={theme} style={style}>\r
      <style>{STYLES}</style>\r
      {/* Licence bar */}\r
      <div className="ct-topbar">\r
        <span>{LICENCE}</span>\r
        <span className="ct-topbar__live">\r
          <i aria-hidden="true" />\r
          {SITES_LIVE} sites live now\r
        </span>\r
        <a href={\`tel:\${PHONE.replace(/\\s/g, '')}\`} className="ct-topbar__end">\r
          Mon to Fri, 7:00 to 17:00 · {PHONE}\r
        </a>\r
      </div>\r
\r
      {/* Navbar */}\r
      <header className="ct-nav" data-scrolled={scrolled || undefined} data-open={menu || undefined}>\r
        <a className="ct-brand" href="#ct-top" onClick={() => setMenu(false)}>\r
          <Mark />\r
          <span>{brand}</span>\r
        </a>\r
        <nav className="ct-nav__links" aria-label="Main">\r
          {LINKS.map((l, i) => (\r
            <a key={l.href} href={l.href} className="ct-nav__link">\r
              <i>{AXES[i]}</i>\r
              {l.label}\r
            </a>\r
          ))}\r
        </nav>\r
        <div className="ct-nav__end">\r
          <span className="ct-nav__el" aria-hidden="true">\r
            <b>EL</b>\r
            <span ref={elevation}>+00.00</span>m\r
          </span>\r
          <a className="ct-btn ct-btn--accent ct-nav__cta" href="#ct-quote">\r
            Get a price\r
            <Arrow />\r
          </a>\r
          <button type="button" className="ct-nav__toggle" aria-expanded={menu} aria-controls="ct-menu"\r
            onClick={(e) => {\r
              setMenuTop(Math.max(0, Math.round(e.currentTarget.closest('header')?.getBoundingClientRect().top ?? 0)));\r
              setMenu((m) => !m);\r
            }}\r
          >\r
            <span>{menu ? 'Close' : 'Menu'}</span>\r
            <span className="ct-nav__toggle-icon" aria-hidden="true" />\r
          </button>\r
        </div>\r
        <div className="ct-menu" id="ct-menu" aria-hidden={!menu} style={{ '--ct-menu-top': \`\${menuTop}px\` } as CSSProperties}>\r
          <nav className="ct-menu__links" aria-label="Menu">\r
            {[...LINKS, { label: 'Get a price', href: '#ct-quote' }].map((l, i) => (\r
              <a key={l.href} href={l.href} tabIndex={menu ? 0 : -1} onClick={() => setMenu(false)} style={{ '--ct-i': i } as CSSProperties}>\r
                <i>{AXES[i]}</i>\r
                {l.label}\r
              </a>\r
            ))}\r
          </nav>\r
          <figure className="ct-menu__photo">\r
            <Pic id={PHOTO.menu} alt="Tower cranes above a building going up, in black and white" max={1400} sizes="40vw" />\r
          </figure>\r
          <div className="ct-menu__foot">\r
            <span>{PHONE}</span>\r
            <span>{EMAIL}</span>\r
          </div>\r
        </div>\r
      </header>\r
\r
      <main className="ct-main">\r
        {/* Hero */}\r
        <section className="ct-hero" id="ct-top">\r
          <div className="ct-axes" aria-hidden="true">\r
            {AXES.map((a) => (\r
              <span key={a}>\r
                <i>{a}</i>\r
              </span>\r
            ))}\r
          </div>\r
          <div className="ct-hero__body">\r
            <p className="ct-eyebrow">\r
              <span>General contractor</span>\r
              <span>Est. 1998</span>\r
              <span>Vancouver · Seattle · Calgary</span>\r
            </p>\r
            <h1 className="ct-hero__title">\r
              {['We build', 'what the', 'city keeps.'].map((line, i) => (\r
                <span key={line} className="ct-hero__line" style={{ '--ct-i': i } as CSSProperties}>\r
                  <span>{i === 2 ? <em>{line}</em> : line}</span>\r
                </span>\r
              ))}\r
            </h1>\r
            <div className="ct-hero__foot">\r
              <p>\r
                Homes, offices and the buildings in between, built by our own crews on one fixed price and handed over on the date we\r
                agree before we dig.\r
              </p>\r
              <div className="ct-hero__actions">\r
                <a className="ct-btn ct-btn--accent" href="#ct-quote">\r
                  Price your project\r
                  <Arrow />\r
                </a>\r
                <a className="ct-btn ct-btn--line" href="#ct-projects">\r
                  See the work\r
                </a>\r
              </div>\r
            </div>\r
          </div>\r
          <figure className="ct-hero__media" data-scroll>\r
            <div className="ct-hero__frame">\r
              <Pic id={PHOTO.hero} alt="A dark tower under construction with a yellow crane beside it" eager max={2000} sizes="(min-width: 900px) 42vw, 100vw" />\r
              <Corners />\r
            </div>\r
            <span className="ct-dim ct-dim--v" aria-hidden="true">\r
              <b>H 86.40</b>\r
            </span>\r
            <span className="ct-dim ct-dim--h" aria-hidden="true">\r
              <b>W 32.00</b>\r
            </span>\r
            <figcaption>\r
              <span>Fig. 01 · Harbour Tower</span>\r
              <span className="ct-meter" aria-hidden="true">\r
                <i style={{ width: '64%' }} />\r
              </span>\r
              <span>Level 14 of 22</span>\r
            </figcaption>\r
          </figure>\r
          <dl className="ct-hero__stats">\r
            {[\r
              ['420+', 'Buildings handed over'],\r
              ['28', 'Years on site'],\r
              ['310', 'People on our own payroll'],\r
              ['10 yr', 'Warranty, in writing'],\r
            ].map(([v, l]) => (\r
              <div key={l}>\r
                <dt>{l}</dt>\r
                <dd>{v}</dd>\r
              </div>\r
            ))}\r
          </dl>\r
        </section>\r
\r
        {/* Credentials */}\r
        <ul className="ct-creds" aria-label="Certificates and memberships">\r
          {CREDENTIALS.map((c, i) => (\r
            <li key={c.code} data-reveal style={{ '--ct-i': i } as CSSProperties}>\r
              <b>{c.code}</b>\r
              <span>{c.text}</span>\r
            </li>\r
          ))}\r
        </ul>\r
\r
        {/* Practice */}\r
        <section className="ct-practice">\r
          <p className="ct-label" data-reveal>\r
            <span>01</span> Practice\r
          </p>\r
          <p className="ct-practice__text" data-reveal>\r
            One crew, one schedule, one fixed price. Since 1998 we have poured, framed and finished <em>420 buildings</em>, and handed\r
            over every one with the keys, the drawings as built and a warranty in writing.\r
          </p>\r
          <figure className="ct-practice__photo" data-scroll data-reveal>\r
            <Pic id={PHOTO.aerial} alt="Two workers in hard hats on a concrete deck full of steel bars, seen from above" max={1400} sizes="(min-width: 900px) 40vw, 100vw" />\r
            <Corners />\r
            <figcaption>Section A–A · Deck pour, level 6</figcaption>\r
          </figure>\r
          <div className="ct-practice__side">\r
            <p className="ct-practice__note" data-reveal>\r
              No subcontracting chains. Our own carpenters, concrete crews and site leads build every job, and the person who prices it runs\r
              it to handover.\r
            </p>\r
            <dl className="ct-facts">\r
              {FACTS.map((f, i) => (\r
                <div key={f.label} className="ct-fact" data-reveal style={{ '--ct-i': i } as CSSProperties}>\r
                  <dt>{f.label}</dt>\r
                  <dd>\r
                    <CountUp value={f.value} decimals={f.decimals} suffix={f.suffix} />\r
                  </dd>\r
                </div>\r
              ))}\r
            </dl>\r
          </div>\r
        </section>\r
\r
        {/* Services */}\r
        <section className="ct-services" id="ct-services">\r
          <div className="ct-head">\r
            <p className="ct-label" data-reveal>\r
              <span>02</span> Services\r
            </p>\r
            <h2 className="ct-h2" data-reveal>\r
              Every trade, <em>one contract.</em>\r
            </h2>\r
          </div>\r
          <div className="ct-cols">\r
            {SERVICES.map((s, i) => (\r
              <article\r
                key={s.name}\r
                className="ct-col"\r
                data-active={service === i || undefined}\r
                tabIndex={0}\r
                onMouseEnter={() => setService(i)}\r
                onFocus={() => setService(i)}\r
                onClick={() => setService(i)}\r
              >\r
                <Pic id={s.photo} alt={s.alt} max={1400} sizes="(min-width: 900px) 50vw, 100vw" />\r
                <span className="ct-col__shade" aria-hidden="true" />\r
                <span className="ct-col__num">{String(i + 1).padStart(2, '0')}</span>\r
                <span className="ct-col__spine" aria-hidden="true">\r
                  {s.name}\r
                </span>\r
                <div className="ct-col__body">\r
                  <h3>{s.name}</h3>\r
                  <p>{s.text}</p>\r
                  <ul>\r
                    {s.scope.map((x) => (\r
                      <li key={x}>{x}</li>\r
                    ))}\r
                  </ul>\r
                </div>\r
              </article>\r
            ))}\r
          </div>\r
        </section>\r
\r
        {/* Projects */}\r
        <section className="ct-work" id="ct-projects">\r
          <div className="ct-head">\r
            <p className="ct-label" data-reveal>\r
              <span>03</span> Selected work\r
            </p>\r
            <h2 className="ct-h2" data-reveal>\r
              Handed over on the date <em>we promised.</em>\r
            </h2>\r
          </div>\r
          <article className="ct-feature" data-reveal>\r
            <div className="ct-feature__photo" data-scroll>\r
              <Pic id={FEATURED.photo} alt={FEATURED.alt} max={2600} sizes="100vw" />\r
              <Corners />\r
            </div>\r
            <div className="ct-block">\r
              <div className="ct-block__title">\r
                <span className="ct-tag">Featured project</span>\r
                <h3>{FEATURED.name}</h3>\r
                <p>{FEATURED.line}</p>\r
              </div>\r
              <dl className="ct-block__rows">\r
                {FEATURED.sheet.map(([k, v]) => (\r
                  <div key={k}>\r
                    <dt>{k}</dt>\r
                    <dd>{v}</dd>\r
                  </div>\r
                ))}\r
              </dl>\r
            </div>\r
          </article>\r
          <div className="ct-filter" role="group" aria-label="Filter projects">\r
            {KINDS.map((k) => (\r
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>\r
                {k}\r
                <sup>{k === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.kind === k).length}</sup>\r
              </button>\r
            ))}\r
          </div>\r
          <div className="ct-grid" key={kind}>\r
            {projects.map((p, i) => (\r
              <article key={p.code} className="ct-card" data-size={SIZES[i] ?? 's'} style={{ '--ct-i': i } as CSSProperties}>\r
                <a className="ct-card__photo" href="#ct-projects" aria-label={\`\${p.name}, \${p.place}\`}>\r
                  <Pic id={p.photo} alt={p.alt} max={1400} sizes="(min-width: 900px) 50vw, 100vw" />\r
                  <span className="ct-card__code">{p.code}</span>\r
                  <span className="ct-card__view" aria-hidden="true">\r
                    View project\r
                    <Arrow />\r
                  </span>\r
                </a>\r
                <h3>{p.name}</h3>\r
                <p className="ct-card__meta">\r
                  <span>{p.kind}</span>\r
                  <span>{p.place}</span>\r
                  <span>{p.area}</span>\r
                  <span>\r
                    {p.weeks} wks · {p.year}\r
                  </span>\r
                </p>\r
              </article>\r
            ))}\r
          </div>\r
        </section>\r
\r
        {/* Method: the tower rises as you scroll */}\r
        <section className="ct-rise" id="ct-method" data-rise>\r
          <div className="ct-rise__stage">\r
            <div className="ct-rise__head">\r
              <p className="ct-label">\r
                <span>04</span> Method\r
              </p>\r
              <h2 className="ct-h2">\r
                Bare ground to keys in <em>six stages.</em>\r
              </h2>\r
            </div>\r
            <div className="ct-rise__body">\r
              <div className="ct-rise__drawing">\r
                <Tower progress={rise.progress} />\r
                <div className="ct-rise__meter">\r
                  <span>\r
                    Week <b>{String(week).padStart(2, '0')}</b> / 41\r
                  </span>\r
                  <span className="ct-meter" aria-hidden="true">\r
                    <i style={{ width: \`\${rise.progress * 100}%\` }} />\r
                  </span>\r
                </div>\r
              </div>\r
              <ol className="ct-steps">\r
                {PHASES.map((p, i) => (\r
                  <li key={p.title} data-done={!rise.pinned || i < phase || undefined} data-current={(rise.pinned && i === phase) || undefined}>\r
                    <span className="ct-steps__week">{p.week}</span>\r
                    <h3>{p.title}</h3>\r
                    <p>{p.text}</p>\r
                  </li>\r
                ))}\r
              </ol>\r
            </div>\r
          </div>\r
        </section>\r
\r
        {/* Drawing to built */}\r
        <section className="ct-plan">\r
          <div className="ct-head">\r
            <p className="ct-label" data-reveal>\r
              <span>05</span> Drawing to keys\r
            </p>\r
            <h2 className="ct-h2" data-reveal>\r
              The drawing is the promise. <em>The house is the proof.</em>\r
            </h2>\r
          </div>\r
          <div\r
            className="ct-plan__frame"\r
            ref={planFrame}\r
            data-reveal\r
            onPointerDown={(e: PointerEvent<HTMLDivElement>) => {\r
              dragging.current = true;\r
              e.currentTarget.setPointerCapture(e.pointerId);\r
              movePlan(e.clientX);\r
            }}\r
            onPointerMove={(e) => {\r
              if (dragging.current) movePlan(e.clientX);\r
            }}\r
            onPointerUp={() => {\r
              dragging.current = false;\r
            }}\r
            onPointerCancel={() => {\r
              dragging.current = false;\r
            }}\r
          >\r
            <Pic id={PHOTO.pool} alt="The finished house: white walls, tall glass and a pool" max={2600} sizes="100vw" />\r
            <div className="ct-plan__drawing" style={{ clipPath: \`inset(0 \${100 - plan}% 0 0)\` }} aria-hidden="true">\r
              <Pic id={PHOTO.pool} alt="" max={2600} sizes="100vw" />\r
              <span className="ct-plan__grid" />\r
              <span className="ct-plan__note ct-plan__note--a">Roof slab · +7.20</span>\r
              <span className="ct-plan__note ct-plan__note--b">Glazing type G-03</span>\r
              <span className="ct-plan__note ct-plan__note--c">Pool deck · ±0.00</span>\r
            </div>\r
            <span className="ct-plan__tag ct-plan__tag--l">Drawing A-201</span>\r
            <span className="ct-plan__tag ct-plan__tag--r">Built, 2025</span>\r
            <div\r
              className="ct-plan__handle"\r
              style={{ left: \`\${plan}%\` }}\r
              role="slider"\r
              tabIndex={0}\r
              aria-label="Compare the drawing with the finished house"\r
              aria-valuemin={0}\r
              aria-valuemax={100}\r
              aria-valuenow={Math.round(plan)}\r
              onKeyDown={planKey}\r
            >\r
              <span>\r
                <svg viewBox="0 0 24 24" aria-hidden="true">\r
                  <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />\r
                </svg>\r
              </span>\r
            </div>\r
          </div>\r
          <dl className="ct-plan__rows">\r
            {[\r
              ['Project', 'Westcliff House'],\r
              ['Architect', 'Studio Lund'],\r
              ['Duration', '44 weeks'],\r
              ['Budget variance', '+0.9%'],\r
            ].map(([k, v]) => (\r
              <div key={k}>\r
                <dt>{k}</dt>\r
                <dd>{v}</dd>\r
              </div>\r
            ))}\r
          </dl>\r
        </section>\r
\r
        {/* Safety */}\r
        <section className="ct-safety" id="ct-safety">\r
          <figure className="ct-safety__photo" data-scroll>\r
            <Pic id={PHOTO.crew} alt="Two workers in hard hats and safety vests building a steel frame" max={1400} sizes="(min-width: 900px) 45vw, 100vw" />\r
            <Corners />\r
            <figcaption>Crew briefing at 6:45, on every site, every day</figcaption>\r
          </figure>\r
          <div className="ct-safety__body">\r
            <p className="ct-label" data-reveal>\r
              <span>06</span> Safety record\r
            </p>\r
            <p className="ct-safety__count" data-reveal>\r
              {now ? <CountUp value={safeDays} /> : '0'}\r
            </p>\r
            <p className="ct-safety__line" data-reveal>\r
              days since our last lost-time injury\r
              <span>{now ? \`and \${safeHours} h \${String(safeMinutes).padStart(2, '0')} min, still counting\` : 'and still counting'}</span>\r
            </p>\r
            <ul className="ct-safety__list">\r
              {SAFETY.map((s, i) => (\r
                <li key={s.name} data-reveal style={{ '--ct-i': i } as CSSProperties}>\r
                  <b>{s.name}</b>\r
                  <span>{s.text}</span>\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
        </section>\r
\r
        {/* Client words */}\r
        <section className="ct-words" aria-label="What clients say">\r
          <span className="ct-words__mark" aria-hidden="true">\r
            “\r
          </span>\r
          <div className="ct-words__stack">\r
            {QUOTES.map((q, i) => (\r
              <figure key={q.name} className="ct-quote" data-on={quote === i || undefined} aria-hidden={quote !== i}>\r
                <blockquote>\r
                  <p>{q.text}</p>\r
                </blockquote>\r
                <figcaption>\r
                  <b>{q.name}</b>\r
                  <span>{q.role}</span>\r
                </figcaption>\r
              </figure>\r
            ))}\r
          </div>\r
          <div className="ct-words__photo" data-reveal>\r
            {QUOTES.map((q, i) => (\r
              <Pic key={q.name} id={q.photo} alt={quote === i ? q.alt : ''} max={1400} sizes="(min-width: 900px) 32vw, 100vw" className={\`ct-pic\${quote === i ? ' ct-is-on' : ''}\`} />\r
            ))}\r
            <Corners />\r
            <span className="ct-words__tag">{QUOTES[quote]!.role.split(', ')[1]}</span>\r
          </div>\r
          <div className="ct-words__nav">\r
            {QUOTES.map((q, i) => (\r
              <button key={q.name} type="button" aria-pressed={quote === i} aria-label={\`Show what \${q.name} said\`} onClick={() => setQuote(i)}>\r
                <span>{String(i + 1).padStart(2, '0')}</span>\r
                <i />\r
              </button>\r
            ))}\r
          </div>\r
        </section>\r
\r
        {/* Quote sheet */}\r
        <section className="ct-estimate" id="ct-quote">\r
          <div className="ct-estimate__intro">\r
            <p className="ct-label" data-reveal>\r
              <span>07</span> Price your project\r
            </p>\r
            <h2 className="ct-h2" data-reveal>\r
              A rough price now. <em>A fixed one in five days.</em>\r
            </h2>\r
            <p className="ct-estimate__lead" data-reveal>\r
              Choose what you are building and how big it is. After one free visit to the site, we send a fixed, itemised price.\r
            </p>\r
            <ul className="ct-estimate__contact" data-reveal>\r
              <li>\r
                <span>Call</span>\r
                {PHONE}\r
              </li>\r
              <li>\r
                <span>Write</span>\r
                {EMAIL}\r
              </li>\r
            </ul>\r
          </div>\r
          {sent ? (\r
            <div className="ct-sheet ct-sheet--done" role="status">\r
              <Corners />\r
              <span className="ct-tag">Request {sent}</span>\r
              <h3>Thank you. Your request is in.</h3>\r
              <p>\r
                A project lead will call you within one working day to book a site visit for your {type.name.toLowerCase()} of{' '}\r
                {area.toLocaleString('en-US')} sq ft.\r
              </p>\r
              <button type="button" className="ct-btn ct-btn--line" onClick={() => setSent(null)}>\r
                Price another project\r
              </button>\r
            </div>\r
          ) : (\r
            <form className="ct-sheet" onSubmit={send}>\r
              <Corners />\r
              <div className="ct-sheet__head" aria-hidden="true">\r
                <span>Estimate sheet</span>\r
                <span>Rev. A</span>\r
              </div>\r
              <fieldset className="ct-field">\r
                <legend>\r
                  <i>1</i> What are you building?\r
                </legend>\r
                <div className="ct-seg">\r
                  {JOB_TYPES.map((t, i) => (\r
                    <button key={t.name} type="button" aria-pressed={job === i} onClick={() => setJob(i)}>\r
                      {t.name}\r
                    </button>\r
                  ))}\r
                </div>\r
              </fieldset>\r
              <div className="ct-field">\r
                <label htmlFor="ct-area" className="ct-field__label">\r
                  <span>\r
                    <i>2</i> Floor area\r
                  </span>\r
                  <b>{area.toLocaleString('en-US')} sq ft</b>\r
                </label>\r
                <input\r
                  id="ct-area"\r
                  className="ct-range"\r
                  type="range"\r
                  min={0}\r
                  max={1000}\r
                  value={Math.round(sliderFromArea(area) * 1000)}\r
                  onChange={(e) => setArea(areaFromSlider(Number(e.target.value) / 1000))}\r
                  style={{ '--ct-fill': \`\${sliderFromArea(area) * 100}%\` } as CSSProperties}\r
                />\r
                <span className="ct-ruler" aria-hidden="true">\r
                  <span>200</span>\r
                  <span>2,000</span>\r
                  <span>20,000</span>\r
                </span>\r
              </div>\r
              <fieldset className="ct-field">\r
                <legend>\r
                  <i>3</i> Finish\r
                </legend>\r
                <div className="ct-seg">\r
                  {FINISHES.map((f, i) => (\r
                    <button key={f.name} type="button" aria-pressed={finish === i} onClick={() => setFinish(i)}>\r
                      {f.name}\r
                    </button>\r
                  ))}\r
                </div>\r
              </fieldset>\r
              <fieldset className="ct-field">\r
                <legend>\r
                  <i>4</i> When do you want to start?\r
                </legend>\r
                <div className="ct-seg">\r
                  {STARTS.map((s, i) => (\r
                    <button key={s} type="button" aria-pressed={start === i} onClick={() => setStart(i)}>\r
                      {s}\r
                    </button>\r
                  ))}\r
                </div>\r
              </fieldset>\r
              <dl className="ct-calc" aria-live="polite">\r
                <div>\r
                  <dt>Rate</dt>\r
                  <dd>\r
                    \${Math.round(type.rate[0] * factor)} to \${Math.round(type.rate[1] * factor)} / sq ft\r
                  </dd>\r
                </div>\r
                <div>\r
                  <dt>Build time</dt>\r
                  <dd>about {weeks} weeks</dd>\r
                </div>\r
                <div className="ct-calc__total">\r
                  <dt>Rough price</dt>\r
                  <dd>\r
                    {money(low)} to {money(high)}\r
                  </dd>\r
                </div>\r
              </dl>\r
              <div className="ct-inputs">\r
                <label>\r
                  <span>Name</span>\r
                  <input name="name" autoComplete="name" required />\r
                </label>\r
                <label>\r
                  <span>Email</span>\r
                  <input name="email" type="email" autoComplete="email" required />\r
                </label>\r
                <label>\r
                  <span>Phone (optional)</span>\r
                  <input name="phone" type="tel" autoComplete="tel" />\r
                </label>\r
              </div>\r
              <button type="submit" className="ct-btn ct-btn--accent ct-sheet__send">\r
                Ask for a fixed price\r
                <Arrow />\r
              </button>\r
              <p className="ct-sheet__note">A rough guide from our 2026 prices, not an offer. Taxes and permit fees are extra.</p>\r
            </form>\r
          )}\r
        </section>\r
      </main>\r
\r
      {/* Footer */}\r
      <footer className="ct-foot">\r
        <div className="ct-foot__cta" data-scroll>\r
          <Pic id={PHOTO.dusk} alt="" max={2600} sizes="100vw" />\r
          <div className="ct-foot__cta-body">\r
            <h2>\r
              Let’s build something <em>that outlasts us.</em>\r
            </h2>\r
            <a className="ct-btn ct-btn--accent" href="#ct-quote">\r
              Book a site visit\r
              <Arrow />\r
            </a>\r
          </div>\r
        </div>\r
        <div className="ct-foot__grid">\r
          <div className="ct-foot__about">\r
            <a className="ct-brand" href="#ct-top">\r
              <Mark />\r
              <span>{brand}</span>\r
            </a>\r
            <p>General contractor for homes, commercial fit-outs and renovation. Building in the Pacific Northwest since 1998.</p>\r
          </div>\r
          <ul className="ct-foot__offices">\r
            {OFFICES.map((o) => (\r
              <li key={o.city}>\r
                <b>{o.city}</b>\r
                <span>{o.street}</span>\r
                <span className="ct-foot__time">\r
                  <i aria-hidden="true" />\r
                  {now\r
                    ? new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: o.zone }).format(now)\r
                    : '--:--'}{' '}\r
                  local time\r
                </span>\r
              </li>\r
            ))}\r
          </ul>\r
          {FOOTER_LINKS.map((c) => (\r
            <div key={c.title} className="ct-foot__col">\r
              <b>{c.title}</b>\r
              <ul>\r
                {c.links.map((l) => (\r
                  <li key={l}>\r
                    <a href="#ct-top">{l}</a>\r
                  </li>\r
                ))}\r
              </ul>\r
            </div>\r
          ))}\r
        </div>\r
        <Wordmark text={brand} />\r
        <div className="ct-foot__base">\r
          <span>\r
            © {now ? now.getFullYear() : 2026} {brand}\r
          </span>\r
          <span>{LICENCE}</span>\r
          <a href="#ct-top">\r
            Back to ground · EL ±0.00\r
            <Arrow className="ct-arrow ct-arrow--up" />\r
          </a>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};