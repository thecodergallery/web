var e=`import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from 'react';

// Styles ship inside the component so this file works on its own.
const STYLES = \`.hotel-template{--mr-bg: var(--cg-bg, #f3eee5);--mr-card: var(--cg-card, #fbf8f2);--mr-panel: #e9e2d5;--mr-fg: var(--cg-fg, #1b211e);--mr-ink: #141a17;--mr-paper: #f3eee5;--mr-signal: color-mix(in srgb, var(--mr-accent) 88%, #000000);--mr-display: var(--cg-font-display, Marcellus, "Trajan Pro", Optima, Georgia, serif);--mr-sans: var(--cg-font-body, Figtree, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif);--mr-gutter: clamp(18px, 3.6cqi, 64px);--mr-pad: max(var(--mr-gutter), calc((100cqi - 1680px)/2) );--mr-space: clamp(84px, 9cqi, 168px);--mr-ease: cubic-bezier(.25, .7, .2, 1);container-type:inline-size;position:relative;overflow-x:clip;background:var(--mr-bg);color:var(--mr-fg);font-family:var(--mr-sans);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.hotel-template[data-theme=dark]{--mr-bg: var(--cg-bg, #101512);--mr-card: var(--cg-card, #171e1a);--mr-panel: #1c2520;--mr-fg: var(--cg-fg, #ebe6db);--mr-signal: color-mix(in srgb, var(--mr-accent) 45%, #ffffff)}.hotel-template{--mr-muted: var(--cg-muted, color-mix(in srgb, var(--mr-fg) 70%, transparent));--mr-faint: color-mix(in srgb, var(--mr-fg) 66%, transparent);--mr-line: var(--cg-border, color-mix(in srgb, var(--mr-fg) 14%, transparent));--mr-line-strong: color-mix(in srgb, var(--mr-fg) 32%, transparent);--mr-soft: color-mix(in srgb, var(--mr-accent) 14%, var(--mr-bg))}.hotel-template *,.hotel-template *:before,.hotel-template *:after{box-sizing:border-box}:where(.hotel-template) :where(h1,h2,h3,p,figure,dl,dd,ul,ol,blockquote,fieldset,legend,address,table){margin:0;padding:0}:where(.hotel-template) :where(ul,ol){list-style:none}:where(.hotel-template) :where(img,svg){display:block;max-width:100%}:where(.hotel-template) :where(a){color:inherit;text-decoration:none}:where(.hotel-template) :where(button,input,select,textarea){font:inherit;color:inherit;letter-spacing:inherit}:where(.hotel-template) :where(button){cursor:pointer;background:none;border:0;padding:0}:where(.hotel-template) :where(fieldset){border:0;min-width:0}:where(.hotel-template) :where(address){font-style:normal}:where(.hotel-template) :where(table){border-collapse:collapse}:where(.hotel-template) :where(h1,h2,h3){font-family:var(--mr-display);font-weight:400;line-height:1.08;letter-spacing:-.005em;text-wrap:balance}.hotel-template :focus-visible{outline:2px solid var(--mr-signal);outline-offset:3px}.hotel-template [tabindex="-1"]:focus{outline:none}.hotel-template .ht-sr{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.hotel-template [data-reveal]{opacity:0;transform:translateY(18px);transition:opacity .9s var(--mr-ease),transform 1s var(--mr-ease);transition-delay:calc(var(--mr-i, 0) * .09s)}.hotel-template [data-reveal][data-shown]{opacity:1;transform:none}.hotel-template .ht-mark{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:1.4}.hotel-template .ht-kicker{font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--mr-signal)}.hotel-template .ht-button{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:50px;padding:0 24px;border-radius:2px;background:var(--mr-accent);color:var(--mr-on-accent);font-size:14px;font-weight:600;letter-spacing:.04em;white-space:nowrap;transition:background-color .3s var(--mr-ease),color .3s var(--mr-ease)}.hotel-template .ht-button:hover{background:var(--mr-fg);color:var(--mr-bg)}.hotel-template .ht-button[data-wide]{width:100%}.hotel-template .ht-button svg,.hotel-template .ht-folio__dates svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s var(--mr-ease)}.hotel-template .ht-button:hover svg{transform:translate(3px)}.hotel-template .ht-concierge{position:sticky;top:0;z-index:40;height:0}.hotel-template .ht-card{position:absolute;top:18px;right:var(--mr-pad);width:340px;color:var(--mr-fg)}.hotel-template .ht-bar { display: none; }.hotel-template .ht-card__tag{display:none}.hotel-template .ht-card__body{display:grid;gap:12px;padding:14px 16px 16px;background:var(--mr-card);border:1px solid var(--mr-line-strong);border-radius:3px;box-shadow:0 18px 40px -24px #141a1773}.hotel-template .ht-card__head{display:flex;align-items:center;justify-content:space-between;gap:12px}.hotel-template .ht-card__brand{display:inline-flex;align-items:center;gap:9px;font-family:var(--mr-display);font-size:22px;letter-spacing:.12em;text-transform:uppercase;line-height:1}.hotel-template .ht-card__brand .ht-mark{font-size:20px;color:var(--mr-signal)}.hotel-template .ht-card__floors{display:inline-flex;align-items:center;gap:9px;min-height:36px;padding:0 10px 0 6px;border:1px solid var(--mr-line-strong);border-radius:2px;font-size:13px;font-weight:500;transition:border-color .3s var(--mr-ease)}.hotel-template .ht-card__floors:hover,.hotel-template .ht-card__floors[aria-expanded=true]{border-color:var(--mr-fg)}.hotel-template .ht-card__lamp{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--mr-ink);color:#f3eee5;font-size:12px;font-weight:600;font-variant-numeric:tabular-nums}.hotel-template[data-theme=dark] .ht-card__lamp{background:var(--mr-paper);color:var(--mr-ink)}.hotel-template .ht-card__stay{display:grid;gap:2px;padding:10px 0;border-top:1px solid var(--mr-line);border-bottom:1px solid var(--mr-line);font-size:14px;line-height:1.4}.hotel-template .ht-card__stay span{color:var(--mr-muted)}.hotel-template .ht-card__stay strong{font-weight:600;font-variant-numeric:tabular-nums}.hotel-template .ht-card__reserve{min-height:44px}.hotel-template .ht-directory{padding-top:4px}.hotel-template .ht-card[data-compact]{width:auto}.hotel-template .ht-card[data-compact] .ht-card__body{grid-template-columns:auto auto auto;align-items:center;gap:10px;padding:8px 8px 8px 14px}.hotel-template .ht-card[data-compact] .ht-card__head{display:contents}.hotel-template .ht-card[data-compact] .ht-card__stay{display:none}.hotel-template .ht-card[data-compact] .ht-card__brand{margin-right:6px;font-size:18px}.hotel-template .ht-card[data-compact] .ht-card__reserve{min-height:36px;padding:0 16px}.hotel-template .ht-directory[hidden]{display:none}.hotel-template .ht-directory__title{margin-bottom:6px;font-size:11px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--mr-muted)}.hotel-template .ht-directory li{animation:mr-rise .45s var(--mr-ease) both;animation-delay:calc(var(--mr-i) * 30ms)}.hotel-template .ht-directory a{display:flex;align-items:center;gap:12px;min-height:38px;border-bottom:1px dotted var(--mr-line-strong);font-size:15px}.hotel-template .ht-directory b{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:50%;border:1px solid var(--mr-line-strong);font-size:12px;font-weight:600;font-variant-numeric:tabular-nums;transition:background-color .3s var(--mr-ease),color .3s var(--mr-ease)}.hotel-template .ht-directory a:hover b{border-color:var(--mr-fg)}.hotel-template .ht-directory a[aria-current] b{background:var(--mr-accent);border-color:var(--mr-accent);color:var(--mr-on-accent)}.hotel-template .ht-directory a[aria-current] span{font-weight:600}.hotel-template .ht-directory__desk{display:block;margin-top:12px;font-size:13px;color:var(--mr-muted);text-decoration:underline;text-underline-offset:3px}@keyframes mr-rise{0%{opacity:0;transform:translateY(6px)}}.hotel-template .ht-hero{display:grid;gap:clamp(28px,3.4cqi,56px);padding-top:22px}.hotel-template .ht-hero__letterhead{display:grid;gap:6px;min-height:64px;padding:0 var(--mr-pad);padding-right:calc(var(--mr-pad) + 360px)}.hotel-template .ht-hero__name{display:inline-flex;align-items:center;gap:12px;font-family:var(--mr-display);font-size:clamp(22px,1.9cqi,30px);letter-spacing:.16em;text-transform:uppercase;line-height:1}.hotel-template .ht-hero__name .ht-mark{color:var(--mr-signal)}.hotel-template .ht-hero__address{font-size:14px;color:var(--mr-muted)}.hotel-template .ht-ask{display:grid;gap:clamp(22px,2.6cqi,40px);padding:max(clamp(28px,6cqi,110px),104px) var(--mr-pad) 0}.hotel-template .ht-ask__line{font-family: var(--mr-display);font-weight: 400;max-width:25ch;font-size:clamp(40px,6.2cqi,116px);line-height:1.14;letter-spacing:-.01em}.hotel-template .ht-ask__lead{color:var(--mr-faint)}.hotel-template .ht-word{position:relative;display:inline-block;white-space:nowrap}.hotel-template .ht-word__shown{display:inline-block;padding-right:.06em;border-bottom:2px solid var(--mr-line-strong);color:var(--mr-signal);line-height:1.05;transition:border-color .3s var(--mr-ease)}.hotel-template .ht-word__shown:after{content:"";display:inline-block;width:.22em;height:.22em;margin-left:.16em;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-.22em) rotate(45deg);opacity:.7}.hotel-template .ht-word:hover .ht-word__shown{border-bottom-color:var(--mr-signal)}.hotel-template .ht-word select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px;appearance:none;-webkit-appearance:none}.hotel-template .ht-word select:disabled{cursor:progress}.hotel-template .ht-word select option{background:var(--mr-card);color:var(--mr-fg)}.hotel-template .ht-word:has(select:focus-visible) .ht-word__shown{outline:2px solid var(--mr-signal);outline-offset:6px;border-bottom-color:var(--mr-signal)}.hotel-template .ht-ask__stop{color:var(--mr-faint)}.hotel-template .ht-ask__foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px 32px;padding-top:22px;border-top:1px solid var(--mr-line)}.hotel-template .ht-ask__price{max-width:60ch;font-size:clamp(16px,1.3cqi,19px);color:var(--mr-muted)}.hotel-template .ht-ask__price strong{color:var(--mr-fg);font-weight:600;font-variant-numeric:tabular-nums}.hotel-template .ht-ask__note{font-size:15px;color:var(--mr-signal)}.hotel-template .ht-strip{position:relative;height:clamp(300px,40cqi,720px);overflow:hidden;background:var(--mr-panel)}.hotel-template .ht-strip img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 64%;opacity:0;transform:scale(1.03);transition:opacity 1s var(--mr-ease),transform 1.6s var(--mr-ease)}.hotel-template .ht-strip img[data-on]{opacity:1;transform:none}.hotel-template .ht-strip figcaption{position:absolute;left:var(--mr-pad);bottom:22px;display:grid;gap:2px;max-width:calc(100% - 2 * var(--mr-pad));padding:12px 16px;background:#141a17d1;color:#f3eee5;font-size:14px}.hotel-template .ht-strip figcaption span:first-child{font-family:var(--mr-display);font-size:20px}.hotel-template .ht-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:-18px var(--mr-pad) 0;border-bottom:1px solid var(--mr-line)}.hotel-template .ht-facts li{padding:18px 0 18px 18px;font-size:15px;color:var(--mr-muted)}.hotel-template .ht-facts li:first-child{padding-left:0}.hotel-template .ht-facts li+li{border-left:1px solid var(--mr-line)}.hotel-template .ht-facts b{display:block;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--mr-fg)}.hotel-template .ht-section{padding:var(--mr-space) var(--mr-pad) 0}.hotel-template .ht-head{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);align-items:end;gap:16px clamp(24px,5cqi,96px);margin-bottom:clamp(36px,4.6cqi,72px)}.hotel-template .ht-head .ht-kicker{grid-column:1 / -1}.hotel-template .ht-head h2{font-size:clamp(38px,4.8cqi,84px)}.hotel-template .ht-head>p:last-child{max-width:46ch;justify-self:end;color:var(--mr-muted);font-size:clamp(16px,1.2cqi,18px)}.hotel-template .ht-head>p:last-child a{color:var(--mr-fg);text-decoration:underline;text-underline-offset:3px}.hotel-template .ht-head--stack{grid-template-columns:1fr}.hotel-template .ht-head--stack>p:last-child{justify-self:start}.hotel-template .ht-rooms__grid{display:grid;grid-template-columns:minmax(240px,.36fr) minmax(0,1fr);gap:clamp(28px,4cqi,72px);align-items:start}.hotel-template .ht-rooms__list{position:sticky;top:24px;display:grid;border-top:1px solid var(--mr-line-strong)}.hotel-template .ht-rooms__pick{position:relative;display:grid;grid-template-columns:1fr auto;gap:4px 14px;padding:20px 0 20px 18px;border-bottom:1px solid var(--mr-line);text-align:left}.hotel-template .ht-rooms__pick:before{content:"";position:absolute;left:0;top:18px;bottom:18px;width:3px;background:var(--mr-accent);transform:scaleY(0);transition:transform .4s var(--mr-ease)}.hotel-template .ht-rooms__pick[aria-checked=true]:before{transform:none}.hotel-template .ht-rooms__pick-name{font-family:var(--mr-display);font-size:clamp(22px,1.9cqi,30px);line-height:1.15;color:var(--mr-muted);transition:color .3s var(--mr-ease)}.hotel-template .ht-rooms__pick:hover .ht-rooms__pick-name,.hotel-template .ht-rooms__pick[aria-checked=true] .ht-rooms__pick-name{color:var(--mr-fg)}.hotel-template .ht-rooms__pick-meta{grid-column:1;font-size:14px;color:var(--mr-muted)}.hotel-template .ht-rooms__pick-rate{grid-row:1 / 3;grid-column:2;align-self:center;font-size:14px;font-variant-numeric:tabular-nums;color:var(--mr-muted)}.hotel-template .ht-room{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(24px,3.4cqi,56px);animation:mr-fade .6s var(--mr-ease) both}@keyframes mr-fade{0%{opacity:0}}.hotel-template .ht-room__photos{display:grid;gap:10px;align-content:start}.hotel-template .ht-room__main{width:100%;aspect-ratio:7 / 5;object-fit:cover;background:var(--mr-panel)}.hotel-template .ht-room__thumbs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.hotel-template .ht-room__thumbs button{position:relative;overflow:hidden;aspect-ratio:7 / 5;background:var(--mr-panel)}.hotel-template .ht-room__thumbs img{width:100%;height:100%;object-fit:cover;opacity:.62;transition:opacity .3s var(--mr-ease)}.hotel-template .ht-room__thumbs button:hover img,.hotel-template .ht-room__thumbs button[aria-pressed=true] img{opacity:1}.hotel-template .ht-room__thumbs button[aria-pressed=true]:after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--mr-accent)}.hotel-template .ht-room__text{display:grid;gap:18px;align-content:start}.hotel-template .ht-room__text h3{font-size:clamp(34px,3.4cqi,56px)}.hotel-template .ht-room__line{font-family:var(--mr-display);font-size:21px;line-height:1.35;color:var(--mr-signal)}.hotel-template .ht-room__text>p:not([class]){color:var(--mr-muted)}.hotel-template .ht-room__specs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid var(--mr-line)}.hotel-template .ht-room__specs div{padding:12px 0;border-bottom:1px solid var(--mr-line)}.hotel-template .ht-room__specs div:nth-child(odd){padding-right:14px}.hotel-template .ht-room__specs dt{font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--mr-muted)}.hotel-template .ht-room__specs dd{font-size:15px}.hotel-template .ht-room__keeps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 14px;font-size:15px}.hotel-template .ht-room__keeps li{display:flex;gap:10px}.hotel-template .ht-room__keeps li:before{content:"";flex:none;width:10px;height:1px;margin-top:.8em;background:var(--mr-signal)}.hotel-template .ht-room__plan{display:grid;gap:8px;padding:16px;border:1px solid var(--mr-line);background:var(--mr-card)}.hotel-template .ht-room__plan figcaption{font-size:12px;color:var(--mr-muted)}.hotel-template .ht-plan{width:100%;height:auto}.hotel-template .ht-plan__wall{fill:none;stroke:var(--mr-fg);stroke-width:1.4}.hotel-template .ht-plan__part{fill:none;stroke:var(--mr-line-strong);stroke-width:.5}.hotel-template .ht-plan text{fill:var(--mr-muted);font-family:var(--mr-sans);font-size:3.6px;letter-spacing:.08em;text-transform:uppercase}.hotel-template .ht-plan__window{stroke:var(--mr-signal);stroke-width:2.4}.hotel-template .ht-room__foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding-top:6px}.hotel-template .ht-room__foot strong{font-family:var(--mr-display);font-size:30px;font-weight:400}.hotel-template .ht-room__foot p{color:var(--mr-muted)}.hotel-template .ht-stay__grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,380px);gap:clamp(24px,3cqi,56px);align-items:start}.hotel-template .ht-cal{padding:clamp(16px,2cqi,28px);border:1px solid var(--mr-line);background:var(--mr-card)}.hotel-template .ht-cal__bar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}.hotel-template .ht-cal__bar p{font-size:15px;font-weight:500}.hotel-template .ht-cal__bar button{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--mr-line-strong);border-radius:50%}.hotel-template .ht-cal__bar button:first-child svg{transform:rotate(180deg)}.hotel-template .ht-cal__bar button:is(:disabled, [aria-disabled='true']){opacity:.35;cursor:default}.hotel-template .ht-cal__bar svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.hotel-template .ht-cal__months{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(20px,2.6cqi,40px)}.hotel-template .ht-cal__wait{grid-column:1 / -1;height:360px}.hotel-template .ht-cal__name{margin-bottom:12px;font-family:var(--mr-display);font-size:26px}.hotel-template .ht-cal__name span{color:var(--mr-muted)}.hotel-template .ht-cal__week,.hotel-template .ht-cal__days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr))}.hotel-template .ht-cal__week span{padding-bottom:8px;font-size:11px;font-weight:600;letter-spacing:.14em;color:var(--mr-muted);text-align:center}.hotel-template .ht-cal__days{gap:2px}.hotel-template .ht-day{position:relative;display:grid;align-content:space-between;justify-items:start;min-height:56px;padding:6px 7px;border:1px solid transparent;text-align:left;font-variant-numeric:tabular-nums;transition:background-color .25s var(--mr-ease),border-color .25s var(--mr-ease),color .25s var(--mr-ease)}.hotel-template .ht-day:hover{border-color:var(--mr-line-strong)}.hotel-template .ht-day__n{font-size:15px;font-weight:500;line-height:1}.hotel-template .ht-day__rate{font-size:11.5px;line-height:1;color:var(--mr-muted)}.hotel-template .ht-day[data-state=past]{color:var(--mr-faint);cursor:default}.hotel-template .ht-day[data-state=past]:hover{border-color:transparent}.hotel-template .ht-day[data-state=full]{border:1px dashed var(--mr-line)}.hotel-template .ht-day[data-state=full] .ht-day__n{color:var(--mr-muted);text-decoration:line-through}.hotel-template .ht-day[data-state=in]{background:var(--mr-soft)}.hotel-template .ht-day[data-state=start],.hotel-template .ht-day[data-state=end]{background:var(--mr-accent);color:var(--mr-on-accent)}.hotel-template .ht-day[data-state=start] .ht-day__rate,.hotel-template .ht-day[data-state=end] .ht-day__rate{color:inherit;opacity:.85}.hotel-template .ht-day[data-state=end] .ht-day__rate{visibility:hidden}.hotel-template .ht-day[data-state=end-ok]{border-color:var(--mr-line-strong)}.hotel-template .ht-day[data-state=short] .ht-day__n{color:var(--mr-faint)}.hotel-template .ht-cal__legend{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:18px;font-size:13px;color:var(--mr-muted)}.hotel-template .ht-cal__legend span{display:inline-flex;align-items:center;gap:8px}.hotel-template .ht-cal__legend i{width:14px;height:14px}.hotel-template .ht-cal__legend i[data-k=in]{background:var(--mr-accent)}.hotel-template .ht-cal__legend i[data-k=full]{border:1px dashed var(--mr-line-strong)}.hotel-template .ht-cal__note{min-height:1.6em;margin-top:10px;font-size:15px;color:var(--mr-signal)}.hotel-template .ht-folio{position:sticky;top:24px;display:grid;gap:14px;padding:clamp(20px,2cqi,28px);background:var(--mr-ink);color:#f3eee5}.hotel-template .ht-folio .ht-kicker{color:color-mix(in srgb,var(--mr-accent) 40%,#ffffff)}.hotel-template .ht-folio__room{font-family:var(--mr-display);font-size:32px;line-height:1.1}.hotel-template .ht-folio__dates{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-size:15px;color:#f3eee5c7}.hotel-template .ht-folio__lines{width:100%;font-size:15px;font-variant-numeric:tabular-nums}.hotel-template .ht-folio__lines th{padding:9px 12px 9px 0;font-weight:400;text-align:left;color:#f3eee5c7}.hotel-template .ht-folio__lines td{padding:9px 0;text-align:right;white-space:nowrap}.hotel-template .ht-folio__lines tbody tr{border-bottom:1px dotted rgb(243 238 229 / .26)}.hotel-template .ht-folio__lines tfoot th,.hotel-template .ht-folio__lines tfoot td{padding-top:14px;color:#f3eee5;font-family:var(--mr-display);font-size:26px}.hotel-template .ht-folio__extras{justify-self:start;font-size:14px;text-decoration:underline;text-underline-offset:3px;color:#f3eee5db}.hotel-template .ht-folio :focus-visible{outline-color:#f3eee5}.hotel-template .ht-field{display:grid;gap:6px;font-size:13px;color:#f3eee5c7}.hotel-template .ht-field input{min-height:48px;padding:0 14px;border:1px solid rgb(243 238 229 / .3);border-radius:2px;background:transparent;color:#f3eee5;font-size:16px}.hotel-template .ht-field input:focus-visible{outline:2px solid #f3eee5;outline-offset:1px}.hotel-template .ht-folio .ht-button{background:#f3eee5;color:var(--mr-ink)}.hotel-template .ht-folio .ht-button:hover{background:var(--mr-accent);color:var(--mr-on-accent)}.hotel-template .ht-folio__fine{font-size:13px;color:#f3eee5b8}.hotel-template .ht-folio__sent:empty{display:none}.hotel-template .ht-folio__sent{padding:12px 14px;border:1px solid rgb(243 238 229 / .3);font-size:15px}.hotel-template .ht-house__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(28px,3cqi,48px) clamp(16px,2cqi,32px)}.hotel-template .ht-place{display:grid;gap:16px;align-content:start}.hotel-template .ht-place img{width:100%;aspect-ratio:4 / 3;object-fit:cover;background:var(--mr-panel)}.hotel-template .ht-place div{display:grid;gap:6px}.hotel-template .ht-place h3{font-size:clamp(24px,2cqi,32px)}.hotel-template .ht-place p{color:var(--mr-muted)}.hotel-template .ht-place__state{display:inline-flex;align-items:center;gap:9px;font-size:13px;font-weight:600;letter-spacing:.04em}.hotel-template .ht-place p.ht-place__state[data-open]{color:var(--mr-signal)}.hotel-template .ht-place__state i{flex:none;width:8px;height:8px;border-radius:50%;border:1px solid currentColor}.hotel-template .ht-place__state[data-open] i{background:currentColor}.hotel-template .ht-place__hours{font-size:14px;padding-top:8px;border-top:1px solid var(--mr-line)}.hotel-template .ht-extras{padding-left:0;padding-right:0}.hotel-template .ht-extras__inner{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(28px,5cqi,96px);padding:clamp(56px,6cqi,104px) var(--mr-pad);background:var(--mr-panel)}.hotel-template .ht-extras__inner .ht-head{margin-bottom:0;align-content:start}.hotel-template .ht-extras__list{display:grid;border-top:1px solid var(--mr-line-strong)}.hotel-template .ht-extra{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:16px;padding:18px 4px;border-bottom:1px solid var(--mr-line);cursor:pointer}.hotel-template .ht-extra input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.hotel-template .ht-extra__box{display:grid;place-items:center;width:24px;height:24px;border:1.5px solid var(--mr-line-strong);border-radius:2px;transition:background-color .25s var(--mr-ease),border-color .25s var(--mr-ease)}.hotel-template .ht-extra__box svg{width:16px;height:16px;fill:none;stroke:var(--mr-on-accent);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;opacity:0}.hotel-template .ht-extra input:checked~.ht-extra__box{background:var(--mr-accent);border-color:var(--mr-accent)}.hotel-template .ht-extra input:checked~.ht-extra__box svg{opacity:1}.hotel-template .ht-extra input:focus-visible~.ht-extra__box{outline:2px solid var(--mr-signal);outline-offset:3px}.hotel-template .ht-extra:hover .ht-extra__box{border-color:var(--mr-fg)}.hotel-template .ht-extra__text{display:grid}.hotel-template .ht-extra__text b{font-family:var(--mr-display);font-size:clamp(20px,1.6cqi,25px);font-weight:400;line-height:1.25}.hotel-template .ht-extra__text small{font-size:14px;color:var(--mr-muted)}.hotel-template .ht-extra__price{font-size:15px;font-variant-numeric:tabular-nums;text-align:right}.hotel-template .ht-extras__sum{padding-top:16px;font-size:15px;color:var(--mr-muted)}.hotel-template .ht-around__grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,5cqi,96px);align-items:center}.hotel-template .ht-rings{display:grid;gap:18px;justify-items:center}.hotel-template .ht-rings svg{width:min(100%,560px);height:auto;overflow:visible}.hotel-template .ht-rings__ring{fill:none;stroke:var(--mr-line-strong);stroke-width:.5}.hotel-template .ht-rings__axis{stroke:var(--mr-line);stroke-width:.4;stroke-dasharray:1.5 2.5}.hotel-template .ht-rings__min,.hotel-template .ht-rings__n{fill:var(--mr-muted);font-family:var(--mr-sans);font-size:5px;letter-spacing:.06em}.hotel-template .ht-rings__n{font-weight:600}.hotel-template .ht-rings__place circle{fill:var(--mr-fg);transition:r .3s var(--mr-ease)}.hotel-template .ht-rings__place line{stroke:var(--mr-signal);stroke-width:.7}.hotel-template .ht-rings__place[data-on] circle{fill:var(--mr-accent);stroke:var(--mr-bg);stroke-width:1.4}.hotel-template .ht-rings__place[data-dim]{opacity:.2}.hotel-template .ht-rings__door{fill:var(--mr-fg)}.hotel-template .ht-rings figcaption{display:grid;gap:2px;max-width:44ch;text-align:center}.hotel-template .ht-rings figcaption b{font-family:var(--mr-display);font-size:28px;font-weight:400}.hotel-template .ht-rings figcaption span{color:var(--mr-muted)}.hotel-template .ht-rings figcaption span:nth-child(2){font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--mr-signal)}.hotel-template .ht-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}.hotel-template .ht-chips button{min-height:40px;padding:0 16px;border:1px solid var(--mr-line-strong);border-radius:2px;font-size:14px;transition:background-color .25s var(--mr-ease),color .25s var(--mr-ease),border-color .25s var(--mr-ease)}.hotel-template .ht-chips button:hover{border-color:var(--mr-fg)}.hotel-template .ht-chips button[aria-pressed=true]{background:var(--mr-fg);border-color:var(--mr-fg);color:var(--mr-bg)}.hotel-template .ht-around__list{border-top:1px solid var(--mr-line-strong)}.hotel-template .ht-around__list button{display:grid;grid-template-columns:52px minmax(0,1fr) auto;align-items:baseline;gap:12px;width:100%;padding:14px 0;border-bottom:1px solid var(--mr-line);text-align:left}.hotel-template .ht-around__min{font-family:var(--mr-display);font-size:24px;font-variant-numeric:tabular-nums;color:var(--mr-muted)}.hotel-template .ht-around__name{font-size:17px}.hotel-template .ht-around__kind{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--mr-muted)}.hotel-template .ht-around__list button:hover .ht-around__name{text-decoration:underline;text-underline-offset:4px}.hotel-template .ht-around__list button[aria-pressed=true] .ht-around__min,.hotel-template .ht-around__list button[aria-pressed=true] .ht-around__name{color:var(--mr-signal)}.hotel-template .ht-guests__grid{display:grid;grid-template-columns:minmax(260px,.42fr) minmax(0,1fr);gap:clamp(28px,5cqi,96px);align-items:start}.hotel-template .ht-guests__score{position:sticky;top:24px;display:grid;gap:14px}.hotel-template .ht-guests__big{display:block;font-size:clamp(96px,11cqi,196px);line-height:.9;font-variant-numeric:tabular-nums}.hotel-template .ht-guests__score>p:not(.ht-kicker){max-width:32ch;color:var(--mr-muted)}.hotel-template .ht-scores{display:grid;gap:10px;margin-top:10px}.hotel-template .ht-scores div{display:grid;grid-template-columns:110px minmax(0,1fr);align-items:center;gap:12px;font-size:14px}.hotel-template .ht-scores dt{color:var(--mr-muted)}.hotel-template .ht-scores dd{display:grid;grid-template-columns:minmax(0,1fr) 30px;align-items:center;gap:10px;font-variant-numeric:tabular-nums;text-align:right}.hotel-template .ht-scores__bar{height:2px;background:var(--mr-line)}.hotel-template .ht-scores__bar i{display:block;height:100%;background:var(--mr-fg)}.hotel-template .ht-stays{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(20px,3cqi,48px)}.hotel-template .ht-entry{display:grid;gap:16px;align-content:space-between;padding:24px 0;border-top:1px solid var(--mr-line);animation:mr-fade .5s var(--mr-ease) both}.hotel-template .ht-entry blockquote p{font-family:var(--mr-display);font-size:clamp(19px,1.5cqi,23px);line-height:1.45}.hotel-template .ht-entry__who{display:grid;grid-template-columns:1fr auto;gap:2px 12px;font-size:14px}.hotel-template .ht-entry__who>span{grid-column:1}.hotel-template .ht-entry__who .ht-entry__meta{color:var(--mr-muted)}.hotel-template .ht-entry__who .ht-entry__score{grid-column:2;grid-row:1 / 3;align-self:center;padding:4px 9px;border:1px solid var(--mr-line-strong);color:var(--mr-fg);font-variant-numeric:tabular-nums}.hotel-template .ht-notes{padding-bottom:var(--mr-space)}.hotel-template .ht-notes__list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(20px,3cqi,56px);align-items:start}.hotel-template .ht-note{border-top:1px solid var(--mr-line-strong)}.hotel-template .ht-note summary{display:grid;grid-template-columns:40px minmax(0,1fr) 22px;align-items:center;gap:12px;min-height:72px;padding:14px 0;list-style:none;cursor:pointer}.hotel-template .ht-note summary::-webkit-details-marker{display:none}.hotel-template .ht-note__n{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--mr-muted)}.hotel-template .ht-note__q{font-family:var(--mr-display);font-size:clamp(20px,1.6cqi,25px);line-height:1.3}.hotel-template .ht-note__sign{position:relative;width:14px;height:14px;justify-self:end}.hotel-template .ht-note__sign:before,.hotel-template .ht-note__sign:after{content:"";position:absolute;left:0;top:50%;width:14px;height:1.5px;margin-top:-.75px;background:currentColor;transition:transform .35s var(--mr-ease)}.hotel-template .ht-note__sign:after{transform:rotate(90deg)}.hotel-template .ht-note[open] .ht-note__sign:after{transform:rotate(0)}.hotel-template .ht-note p{max-width:58ch;padding:0 0 22px 52px;color:var(--mr-muted)}.hotel-template .ht-footer{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:clamp(36px,5cqi,96px);padding:clamp(64px,7cqi,120px) var(--mr-pad) 0;background:var(--mr-ink);color:#f3eee5;--mr-fg: #f3eee5;--mr-muted: rgb(243 238 229 / .74);--mr-line: rgb(243 238 229 / .16);--mr-line-strong: rgb(243 238 229 / .34);--mr-signal: color-mix(in srgb, var(--mr-accent) 40%, #ffffff)}.hotel-template[data-theme=dark] .ht-footer{background:#0b0f0d;border-top:1px solid var(--mr-line)}.hotel-template .ht-footer__guide{display:grid;gap:22px;align-content:start}.hotel-template .ht-footer h2{max-width:16ch;font-size:clamp(38px,4.6cqi,80px)}.hotel-template .ht-ways{display:inline-flex;justify-self:start;border:1px solid var(--mr-line-strong)}.hotel-template .ht-ways button{min-height:46px;padding:0 20px;font-size:14px;font-weight:500;transition:background-color .25s var(--mr-ease),color .25s var(--mr-ease)}.hotel-template .ht-ways button+button{border-left:1px solid var(--mr-line-strong)}.hotel-template .ht-ways button[aria-selected=true]{background:#f3eee5;color:var(--mr-ink)}.hotel-template .ht-way{display:grid;gap:14px;max-width:720px}.hotel-template .ht-way__total{font-family:var(--mr-display);font-size:24px}.hotel-template .ht-way ol{border-top:1px solid var(--mr-line)}.hotel-template .ht-way li{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid var(--mr-line)}.hotel-template .ht-way__n{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;border:1px solid var(--mr-line-strong);font-size:13px;font-variant-numeric:tabular-nums}.hotel-template .ht-way__time{font-size:14px;color:var(--mr-muted);font-variant-numeric:tabular-nums}.hotel-template .ht-way__tip{font-size:15px;color:var(--mr-muted)}.hotel-template .ht-desk{display:grid;gap:24px;align-content:start}.hotel-template .ht-desk__card{display:grid;gap:6px;padding:22px;border:1px solid var(--mr-line-strong);font-size:15px;color:var(--mr-muted)}.hotel-template .ht-desk__card a{color:#f3eee5}.hotel-template .ht-desk__card a:hover{text-decoration:underline;text-underline-offset:3px}.hotel-template .ht-desk__label{font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--mr-signal)}.hotel-template .ht-desk__phone{font-family:var(--mr-display);font-size:clamp(26px,2.2cqi,34px);line-height:1.2;font-variant-numeric:tabular-nums}.hotel-template .ht-desk__times{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--mr-line);border-bottom:1px solid var(--mr-line)}.hotel-template .ht-desk__times div{padding:14px 0}.hotel-template .ht-desk__times div+div{padding-left:14px;border-left:1px solid var(--mr-line)}.hotel-template .ht-desk__times dt{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--mr-muted)}.hotel-template .ht-desk__times dd{font-size:15px}.hotel-template .ht-lift{display:inline-flex;align-items:center;gap:16px;justify-self:start;font-size:15px;font-weight:500}.hotel-template .ht-lift__panel{display:grid;grid-template-columns:auto auto;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--mr-line-strong);border-radius:3px}.hotel-template .ht-lift__floor{display:grid;place-items:center;min-width:32px;height:34px;padding:0 6px;background:#050706;color:#f3eee5;font-family:var(--mr-display);font-size:22px;font-variant-numeric:tabular-nums}.hotel-template .ht-lift__panel svg{width:14px;height:14px;fill:currentColor}.hotel-template .ht-lift:hover .ht-lift__panel{border-color:#f3eee5}.hotel-template .ht-lift:hover .ht-lift__panel svg{transform:translateY(-2px);transition:transform .3s var(--mr-ease)}.hotel-template .ht-footer :focus-visible{outline-color:#f3eee5}.hotel-template .ht-footer__base{grid-column:1 / -1;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding:22px 0 28px;border-top:1px solid var(--mr-line);font-size:13px;color:var(--mr-muted)}.hotel-template .ht-footer__base a:hover{color:#f3eee5;text-decoration:underline;text-underline-offset:3px}@container (max-width: 1100px){.hotel-template .ht-room,.hotel-template .ht-stay__grid{grid-template-columns:minmax(0,1fr)}.hotel-template .ht-folio{position:static}.hotel-template .ht-house__grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@container (max-width: 900px){.hotel-template .ht-head,.hotel-template .ht-rooms__grid,.hotel-template .ht-extras__inner,.hotel-template .ht-around__grid,.hotel-template .ht-guests__grid,.hotel-template .ht-footer{grid-template-columns:minmax(0,1fr)}.hotel-template .ht-head>p:last-child{justify-self:start}.hotel-template .ht-rooms__list,.hotel-template .ht-guests__score{position:static}.hotel-template .ht-rooms__list{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px}.hotel-template .ht-notes__list{grid-template-columns:minmax(0,1fr)}.hotel-template .ht-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.hotel-template .ht-facts li:nth-child(3){padding-left:0;border-left:0}.hotel-template .ht-facts li:nth-child(n+3){border-top:1px solid var(--mr-line)}}@container (max-width: 900px){.hotel-template .ht-ask{padding-top:clamp(24px,7cqi,64px)}.hotel-template .ht-concierge { height: 60px; background: var(--mr-bg); border-bottom: 1px solid var(--mr-line); } .hotel-template .ht-bar { display: flex; align-items: center; height: 100%; padding: 0 calc(var(--mr-pad) + 60px) 0 var(--mr-pad); } .hotel-template .ht-hero__name { display: none; } .hotel-template :is(section, header, footer) { scroll-margin-top: 60px; }.hotel-template .ht-card{top:6px;width:auto;display:grid;justify-items:end;gap:10px}.hotel-template .ht-card__tag{position:relative;display:grid;justify-items:center;align-content:start;gap:1px;width:44px;height:48px;padding-top:6px;border-radius:22px 22px 6px 6px;background:var(--mr-ink);color:#f3eee5;box-shadow:0 12px 24px -14px #141a1799;transform:rotate(-4deg);transition:transform .35s var(--mr-ease)}.hotel-template[data-theme=dark] .ht-card__tag{background:var(--mr-paper);color:var(--mr-ink)}.hotel-template .ht-card[data-open] .ht-card__tag{transform:none}.hotel-template .ht-card__hole{width:8px;height:8px;border-radius:50%;border:1.5px solid currentColor}.hotel-template .ht-card__tag-floor{font-family:var(--mr-display);font-size:22px;line-height:1}.hotel-template .ht-card__body{display:none;width:calc(100cqi - 2 * var(--mr-gutter));max-height:calc(100svh - 110px);overflow-y:auto}.hotel-template .ht-card[data-open] .ht-card__body{display:grid;animation:mr-rise .3s var(--mr-ease) both}.hotel-template .ht-card__floors{display:none}.hotel-template .ht-hero__letterhead{min-height:0;padding-right:var(--mr-pad)}}@container (max-width: 720px){.hotel-template .ht-ask__line{font-size:clamp(34px,10.4cqi,60px)}.hotel-template .ht-ask__foot .ht-button{width:100%}.hotel-template .ht-cal__months,.hotel-template .ht-house__grid,.hotel-template .ht-stays,.hotel-template .ht-rooms__list,.hotel-template .ht-room__keeps,.hotel-template .ht-desk__times{grid-template-columns:minmax(0,1fr)}.hotel-template .ht-desk__times div+div{padding-left:0;border-left:0;border-top:1px solid var(--mr-line)}.hotel-template .ht-ways{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));justify-self:stretch}.hotel-template .ht-ways button{padding:0 8px}.hotel-template .ht-note p{padding-left:0}.hotel-template .ht-extra{grid-template-columns:auto minmax(0,1fr)}.hotel-template .ht-extra__price{grid-column:2;text-align:left;color:var(--mr-muted)}}@container (max-width: 420px){.hotel-template .ht-day{min-height:48px;padding:4px}.hotel-template .ht-day__rate{font-size:10px}.hotel-template .ht-facts{grid-template-columns:minmax(0,1fr)}.hotel-template .ht-facts li,.hotel-template .ht-facts li:nth-child(3){padding-left:0;border-left:0}.hotel-template .ht-facts li+li{border-top:1px solid var(--mr-line)}}@media(prefers-reduced-motion:reduce){.hotel-template *,.hotel-template *:before,.hotel-template *:after{animation-duration:.01ms!important;animation-delay:0ms!important;transition-duration:.01ms!important}.hotel-template [data-reveal]{opacity:1;transform:none}}@media(forced-colors:active){.hotel-template .ht-day[data-state=start],.hotel-template .ht-day[data-state=end],.hotel-template .ht-day[data-state=in]{border:2px solid Highlight}.hotel-template .ht-word__shown{border-bottom-color:CanvasText}}\`;

/**
 * HotelTemplate — a whole site for a small boutique hotel, with sections
 * made only for it: a floating concierge card in the top corner that keeps
 * your stay (room, dates, total) and opens a lift-style directory of the
 * page, a hero whose headline is the booking form itself ("A Sea room for
 * two guests from Fri 12 to Sun 14"), a photo strip that follows the room
 * you pick, rooms and suites with a drawn floor plan, a two-month stay
 * calendar with a price on every night, sold-out nights and a minimum stay,
 * a reservation summary with taxes, what's open in the house right now,
 * extras that add to the total, a "minutes from the door" walking guide,
 * guest scores by category with a trip-type filter, house notes and an
 * arrival guide with a front desk strip and a lift back to the lobby.
 * Change the words, rooms, prices and photos right here. Light or dark theme,
 * one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Marcellus and Figtree from Google Fonts (set fonts={false} to load
 * your own).
 */
export interface HotelTemplateProps {
  /** Hotel name, used in the hero, the concierge card, the copy and the footer. */
  brand?: string;
  /** Contact address. Without it a sample address is made from the brand. */
  email?: string;
  /** Colour theme for the whole page. */
  theme?: 'light' | 'dark';
  /** One accent colour for buttons, chosen nights and highlights. Text on it turns dark or light by itself. */
  accent?: string;
  /** Currency sign shown before every price. */
  currency?: string;
  /** Load Marcellus and Figtree from Google Fonts. */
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
  gardenRoom: '1590490360182-c33d57733427',
  gardenTwin: '1595576508898-0ad5c879a061',
  seaRoom: '1618773928121-c32242e63f39',
  seaDeck: '1584132967334-10e028bd69f7',
  seaView: '1507525428034-b723cf961d3e',
  cornerRoom: '1611892440504-42a792e24d32',
  cornerSofa: '1631049307264-da0ec9d70304',
  cornerBath: '1584622650111-993a426fbf0a',
  suiteRoom: '1582719478250-c89cae4dc85b',
  suiteLounge: '1578683010236-d716f9a3f461',
  suiteTerrace: '1566073771259-6a8506099945',
  pool: '1571896349842-33c89424de2d',
  spa: '1540555700478-4be289fbecef',
  dining: '1414235077428-338989a2e8c0',
  bar: '1514362545857-3bc16c4c7d1b',
  gym: '1534438327276-14e5300c3a48',
  library: '1521587760476-6c12a4b040da',
};

/** One Unsplash photo at a given width (and an optional height for a fixed crop, held at a point from the top). */
function photo(id: string, w: number, h?: number, focusY?: number) {
  const focus = focusY === undefined ? '' : \`&crop=focalpoint&fp-x=0.5&fp-y=\${focusY}\`;
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop\${focus}&q=78&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;
}

const PHONE = '+351 220 145 300';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;
const ZONE = 'Europe/Lisbon';
const STREET = '18 Harbour Row';
const TOWN = 'Old Town, 4050-112';
const ROOM_COUNT = 34;
const MIN_NIGHTS = 2;
const MAX_NIGHTS = 14;
const TAX = 0.1;
const CHECK_IN = '3 PM';
const CHECK_OUT = '11 AM';

const FLOORS = [
  { id: 'ht-top', floor: 'L', label: 'Lobby' },
  { id: 'ht-rooms', floor: '1', label: 'Rooms and suites' },
  { id: 'ht-stay', floor: '2', label: 'Your stay' },
  { id: 'ht-house', floor: '3', label: 'In the house' },
  { id: 'ht-extras', floor: '4', label: 'Extras' },
  { id: 'ht-around', floor: '5', label: 'Around us' },
  { id: 'ht-guests', floor: '6', label: 'Guest book' },
  { id: 'ht-notes', floor: '7', label: 'House notes' },
  { id: 'ht-arrive', floor: '8', label: 'Getting here' },
];

type RoomKey = 'garden' | 'sea' | 'corner' | 'suite';

interface Room {
  key: RoomKey;
  name: string;
  short: string;
  rate: number;
  size: number;
  sleeps: number;
  bed: string;
  view: string;
  floor: string;
  line: string;
  text: string;
  keeps: string[];
  photos: { id: string; alt: string }[];
  /** Floor plan parts in a 100 x 64 box: x, y, width, height, label. */
  plan: [number, number, number, number, string][];
  /** Which side of the plan has the windows: top, right, bottom or left. */
  windows: ('t' | 'r' | 'b' | 'l')[];
}

const ROOMS: Room[] = [
  {
    key: 'garden',
    name: 'Garden room',
    short: 'Garden room',
    rate: 210,
    size: 22,
    sleeps: 2,
    bed: 'Queen bed or two singles',
    view: 'Courtyard lemon trees',
    floor: 'Ground and first floor',
    line: 'Quiet, green and cool on the hottest afternoon.',
    text: 'Our calmest rooms face the inner courtyard, where the lemon trees take the afternoon sun off the windows. Linen sheets, a deep shower and a writing desk by the glass.',
    keeps: ['Rain shower', 'Writing desk', 'Blackout linen blinds', 'Nespresso and loose tea'],
    photos: [
      { id: PHOTO.gardenRoom, alt: 'A made bed, a tufted sofa and long curtains in a calm hotel room' },
      { id: PHOTO.cornerBath, alt: 'A bright bathroom with a glass walk-in shower and a long basin' },
      { id: PHOTO.gardenTwin, alt: 'Two single beds made up side by side in a hotel room' },
    ],
    plan: [
      [4, 4, 52, 56, 'Bed'],
      [56, 4, 40, 26, 'Bath'],
      [56, 30, 40, 30, 'Desk'],
    ],
    windows: ['l'],
  },
  {
    key: 'sea',
    name: 'Sea room',
    short: 'Sea room',
    rate: 265,
    size: 28,
    sleeps: 2,
    bed: 'King bed',
    view: 'The harbour and open sea',
    floor: 'Second and third floor',
    line: 'Wake up to boats leaving the harbour.',
    text: 'A wide window and a small iron balcony over the water. The bed faces the sea, the bath has a window of its own, and the shutters fold away completely on warm nights.',
    keeps: ['French balcony', 'Bath with a window', 'Bed facing the sea', 'Minibar with local wine'],
    photos: [
      { id: PHOTO.seaRoom, alt: 'A wide made bed between two lamps in a warm hotel room' },
      { id: PHOTO.seaView, alt: 'Calm turquoise sea meeting a pale sandy shore at sunrise' },
      { id: PHOTO.seaDeck, alt: 'Loungers on a wooden deck beside a pool, with the sea behind' },
    ],
    plan: [
      [4, 4, 60, 44, 'Bed'],
      [64, 4, 32, 30, 'Bath'],
      [64, 34, 32, 14, 'Wardrobe'],
      [4, 48, 92, 12, 'Balcony'],
    ],
    windows: ['b'],
  },
  {
    key: 'corner',
    name: 'Corner studio',
    short: 'Corner studio',
    rate: 340,
    size: 38,
    sleeps: 3,
    bed: 'King bed and a sofa bed',
    view: 'Harbour on one side, rooftops on the other',
    floor: 'Fourth floor',
    line: 'Two walls of windows and room for three.',
    text: 'On the corner of the building, with light from two sides all day. There is a sofa that opens into a proper bed, a long table for slow breakfasts in and a walk-in wardrobe.',
    keeps: ['Windows on two sides', 'Sofa bed for a third guest', 'Breakfast table for four', 'Walk-in wardrobe'],
    photos: [
      { id: PHOTO.cornerRoom, alt: 'A wood-panelled room with a low bed and glass doors to a garden' },
      { id: PHOTO.cornerSofa, alt: 'A grey and white room with a wide bed and a tall window' },
    ],
    plan: [
      [4, 4, 50, 36, 'Bed'],
      [54, 4, 42, 36, 'Lounge'],
      [4, 40, 30, 20, 'Bath'],
      [34, 40, 20, 20, 'Robe'],
      [54, 40, 42, 20, 'Table'],
    ],
    windows: ['t', 'r'],
  },
  {
    key: 'suite',
    name: 'Harbour suite',
    short: 'Harbour suite',
    rate: 520,
    size: 56,
    sleeps: 4,
    bed: 'King bed, lounge with a sofa bed',
    view: 'Wide harbour view from a private terrace',
    floor: 'Fifth floor, two suites only',
    line: 'A lounge, a terrace and the best sunset in town.',
    text: 'A separate lounge with its own door, a deep stone bath and a terrace for two loungers and a table. The suites come with breakfast on the terrace and late checkout at no cost.',
    keeps: ['Private terrace', 'Separate lounge', 'Stone bath', 'Breakfast and late checkout included'],
    photos: [
      { id: PHOTO.suiteLounge, alt: 'An open suite with a lounge, a wide bed and a glass-walled bath' },
      { id: PHOTO.suiteRoom, alt: 'A bed in morning light beside tall windows and wooden floors' },
      { id: PHOTO.suiteTerrace, alt: 'Loungers by a pool on a terrace with a thatched roof' },
    ],
    plan: [
      [4, 4, 44, 38, 'Bed'],
      [48, 4, 48, 38, 'Lounge'],
      [4, 42, 26, 18, 'Bath'],
      [30, 42, 66, 18, 'Terrace'],
    ],
    windows: ['b', 'r'],
  },
];

const EXTRAS = [
  {
    id: 'breakfast',
    name: 'Breakfast in the courtyard',
    note: 'Per guest, each morning',
    price: 18,
    per: 'guest-night' as const,
  },
  { id: 'late', name: 'Late checkout at 2 PM', note: 'Once, on your last day', price: 40, per: 'stay' as const },
  { id: 'spa', name: 'An hour in the spa for two', note: 'Steam room, pool and tea', price: 120, per: 'stay' as const },
  { id: 'car', name: 'Car from the airport', note: 'Driver waits with your name', price: 65, per: 'stay' as const },
];
type ExtraId = (typeof EXTRAS)[number]['id'];

/** Opening hours in minutes from midnight. Several ranges for places that close between meals. */
const HOUSE = [
  {
    name: 'Courtyard restaurant',
    hours: [
      [420, 630],
      [1110, 1350],
    ] as [number, number][],
    hoursText: 'Breakfast 7 to 10:30, dinner 6:30 to 10:30',
    text: 'Fish from the morning market and vegetables from the hills.',
    photo: PHOTO.dining,
    alt: 'Plated dishes and wine glasses on a busy dinner table',
  },
  {
    name: 'Roof pool',
    hours: [[420, 1260]] as [number, number][],
    hoursText: 'Every day 7 AM to 9 PM',
    text: 'Salt water, heated from April to October.',
    photo: PHOTO.pool,
    alt: 'A lit pool beside the hotel at dusk, with umbrellas along the edge',
  },
  {
    name: 'Spa and steam room',
    hours: [[540, 1200]] as [number, number][],
    hoursText: 'Every day 9 AM to 8 PM',
    text: 'Two treatment rooms. Book a massage at the desk.',
    photo: PHOTO.spa,
    alt: 'A rolled towel, a bottle of oil and pink tulips',
  },
  {
    name: 'Harbour bar',
    hours: [[960, 1440]] as [number, number][],
    hoursText: 'Every day 4 PM to midnight',
    text: 'Port tasting on Thursdays, music on Saturdays.',
    photo: PHOTO.bar,
    alt: 'An amber cocktail with a sprig of rosemary on a bar',
  },
  {
    name: 'Gym',
    hours: [[0, 1440]] as [number, number][],
    hoursText: 'Open all day and night with your key',
    text: 'Free weights, two bikes and a rowing machine.',
    photo: PHOTO.gym,
    alt: 'A gym with rows of dumbbells on a rack',
  },
  {
    name: 'Library',
    hours: [[0, 1440]] as [number, number][],
    hoursText: 'Open all day and night',
    text: 'Borrow any book. Leave one behind if you like.',
    photo: PHOTO.library,
    alt: 'Tall shelves of books in a quiet library',
  },
];

type PlaceKind = 'Eat' | 'See' | 'Swim';
/** Places around the hotel: minutes on foot and the direction from the door in degrees (0 is north). */
const PLACES: { name: string; kind: PlaceKind; minutes: number; angle: number; text: string }[] = [
  {
    name: 'Fish market',
    kind: 'Eat',
    minutes: 3,
    angle: 300,
    text: 'Opens at 6. Go early for the grilled sardine stall.',
  },
  {
    name: 'Harbour steps',
    kind: 'See',
    minutes: 2,
    angle: 160,
    text: 'Where the ferries leave. Best seat in town at sunset.',
  },
  {
    name: 'Casa Lume bakery',
    kind: 'Eat',
    minutes: 6,
    angle: 40,
    text: 'Custard tarts out of the oven at 8 and again at 4.',
  },
  {
    name: 'Old tile museum',
    kind: 'See',
    minutes: 9,
    angle: 75,
    text: 'Four hundred years of blue and white tiles. Closed Mondays.',
  },
  {
    name: 'Praia Pequena',
    kind: 'Swim',
    minutes: 12,
    angle: 200,
    text: 'A small sandy cove with calm water and a beach bar.',
  },
  {
    name: 'Cathedral hill',
    kind: 'See',
    minutes: 14,
    angle: 20,
    text: 'A steep climb with the whole river at the top.',
  },
  {
    name: 'Tasca do Rio',
    kind: 'Eat',
    minutes: 8,
    angle: 245,
    text: 'Six tables and no menu. The desk can save you one.',
  },
  { name: 'Lido pools', kind: 'Swim', minutes: 15, angle: 130, text: 'Old seawater pools cut into the rocks.' },
];

const SCORES = [
  { label: 'Staff', value: 9.8 },
  { label: 'Cleanliness', value: 9.6 },
  { label: 'Location', value: 9.7 },
  { label: 'Comfort', value: 9.3 },
  { label: 'Breakfast', value: 9.4 },
  { label: 'Value', value: 8.9 },
];
const SCORE = { value: 9.4, count: 1286 };

type Trip = 'Couples' | 'Families' | 'Solo' | 'Work';
const TRIPS: Trip[] = ['Couples', 'Families', 'Solo', 'Work'];
const STAYS: { name: string; from: string; trip: Trip; room: string; when: string; score: number; text: string }[] = [
  {
    name: 'Hannah',
    from: 'Edinburgh',
    trip: 'Couples',
    room: 'Sea room',
    when: 'September',
    score: 10,
    text: 'We left the shutters open and woke to the fishing boats going out. The desk had a table for us at a place we would never have found.',
  },
  {
    name: 'Tomás',
    from: 'Madrid',
    trip: 'Work',
    room: 'Garden room',
    when: 'March',
    score: 9,
    text: 'Fast wifi, a real desk and silence. Breakfast in the courtyard before calls made the week feel like a holiday.',
  },
  {
    name: 'The Okafors',
    from: 'London',
    trip: 'Families',
    room: 'Harbour suite',
    when: 'July',
    score: 10,
    text: 'The kids slept in the lounge and we had the terrace to ourselves. They still talk about the lady who taught them to fold napkin boats.',
  },
  {
    name: 'Aiko',
    from: 'Osaka',
    trip: 'Solo',
    room: 'Garden room',
    when: 'May',
    score: 9,
    text: 'Felt safe and looked after without any fuss. The walking map from the desk was better than any app.',
  },
  {
    name: 'Marc and Léa',
    from: 'Lyon',
    trip: 'Couples',
    room: 'Corner studio',
    when: 'October',
    score: 9,
    text: 'Light from two sides all day. The roof pool at 7 AM, before anyone else, was the best part of the trip.',
  },
  {
    name: 'Priya',
    from: 'Toronto',
    trip: 'Solo',
    room: 'Sea room',
    when: 'June',
    score: 10,
    text: 'I asked for a quiet room and got a quiet room with a sea view. Small hotel, big care.',
  },
  {
    name: 'Daniel',
    from: 'Berlin',
    trip: 'Work',
    room: 'Corner studio',
    when: 'November',
    score: 9,
    text: 'Late arrival, warm welcome and a sandwich waiting in the room. The long table was perfect for working.',
  },
  {
    name: 'The Lindqvists',
    from: 'Malmö',
    trip: 'Families',
    room: 'Corner studio',
    when: 'August',
    score: 9,
    text: 'The sofa bed was a real bed. A cot was ready before we asked, and the beach is a short walk.',
  },
];

const NOTES = [
  {
    q: 'When can I check in and out?',
    a: \`Rooms are ready from \${CHECK_IN} and we ask for them back by \${CHECK_OUT}. Arriving early? Leave your bags with us and use the pool and showers on the roof.\`,
  },
  {
    q: 'What is your cancellation policy?',
    a: 'Cancel free of charge up to 7 days before you arrive. After that we keep the first night. Non-refundable rates are 10% lower and say so clearly when you book.',
  },
  {
    q: 'Do you welcome children and pets?',
    a: 'Children of every age, with cots and high chairs at no cost. Dogs up to 15 kg stay in Garden rooms for a small cleaning fee. Tell us their name and they get a bowl.',
  },
  {
    q: 'Is there parking?',
    a: 'The old town is car-free, so we park your car for you in a covered garage 4 minutes away, for a daily fee. The driver brings it back when you ask.',
  },
  {
    q: 'Can you help with special dates?',
    a: 'Tell us in your request. Flowers, a cake, a table with a view, a quiet proposal on the terrace. We have done all of these and keep them secret.',
  },
  {
    q: 'Is the hotel accessible?',
    a: 'There is a lift to every floor. Two Garden rooms have step-free showers, grab rails and wider doors. Ask the desk and we will hold one for you.',
  },
];

const ARRIVALS = [
  {
    key: 'air',
    label: 'By air',
    total: '35 minutes from the airport',
    steps: [
      { what: 'Land at the international airport', time: '' },
      { what: 'Take the violet metro line to Harbour', time: '28 min' },
      { what: 'Walk down Harbour Row, the blue door on the left', time: '4 min' },
    ],
    tip: 'Or let us send a car. The driver waits at arrivals with your name.',
  },
  {
    key: 'train',
    label: 'By train',
    total: '12 minutes from the central station',
    steps: [
      { what: 'Arrive at the central station', time: '' },
      { what: 'Take tram 1 towards the river, three stops', time: '8 min' },
      { what: 'Get off at Harbour, cross the square', time: '3 min' },
    ],
    tip: 'Trams run every 6 minutes from 6 AM to midnight.',
  },
  {
    key: 'car',
    label: 'By car',
    total: 'Leave the car with us at the edge of town',
    steps: [
      { what: 'Follow signs to the river and the old town', time: '' },
      { what: 'Stop at the drop-off on Quay Square and call the desk', time: '' },
      { what: 'We take your bags and park the car in a covered garage', time: '2 min' },
    ],
    tip: 'The old town streets are car-free and very narrow.',
  },
];

const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four'];

const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Marcellus&family=Figtree:wght@400;500;600&display=swap';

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
  const dark = 0.0128;
  return (l + 0.05) / (dark + 0.05) >= 1.05 / (l + 0.05) ? '#171c19' : '#ffffff';
}

/* ── Dates ─────────────────────────────────────────────
 * A day is a whole number: days since 1 January 1970 in the hotel's own
 * calendar. That keeps nights, ranges and prices simple and time-zone safe. */
const DAY_MS = 86400000;

function hotelNow(date: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: ZONE,
  }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return {
    day: Math.floor(Date.UTC(get('year'), get('month') - 1, get('day')) / DAY_MS),
    minutes: get('hour') * 60 + get('minute'),
  };
}

function dayParts(day: number) {
  const d = new Date(day * DAY_MS);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), date: d.getUTCDate(), weekday: d.getUTCDay() };
}
function firstOfMonth(y: number, m: number) {
  return Math.floor(Date.UTC(y, m, 1) / DAY_MS);
}
function short(day: number) {
  const p = dayParts(day);
  return \`\${DAY_SHORT[p.weekday]} \${p.date} \${MONTHS[p.m]!.slice(0, 3)}\`;
}
function long(day: number) {
  const p = dayParts(day);
  return \`\${DAY_LONG[p.weekday]} \${p.date} \${MONTHS[p.m]}\`;
}

/** A steady, made-up pattern so the demo calendar looks lived in. */
function noise(a: number, b: number) {
  const n = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return n - Math.floor(n);
}
function roomIndex(key: RoomKey) {
  return ROOMS.findIndex((r) => r.key === key);
}
/** The price of the night that starts on this day. Fridays and Saturdays cost more. */
function nightRate(room: Room, day: number) {
  const weekday = dayParts(day).weekday;
  const weekend = weekday === 5 || weekday === 6 ? 1.18 : 1;
  const drift = 0.94 + noise(day, roomIndex(room.key) + 3) * 0.12;
  return Math.round((room.rate * weekend * drift) / 5) * 5;
}
function soldOut(room: Room, day: number, today: number) {
  if (day - today < 2) return false;
  return noise(day + 7, roomIndex(room.key) + 11) < (room.key === 'suite' ? 0.24 : 0.13);
}
function rangeOk(room: Room, from: number, nights: number, today: number) {
  if (from < today || nights < MIN_NIGHTS || nights > MAX_NIGHTS) return false;
  for (let d = from; d < from + nights; d++) if (soldOut(room, d, today)) return false;
  return true;
}
/** The first stay of this length that is free, starting on or after a day. */
function firstFree(room: Room, from: number, nights: number, today: number) {
  for (let d = Math.max(from, today); d < today + 180; d++) if (rangeOk(room, d, nights, today)) return d;
  return from;
}
/** The coming Friday, at least two days out: the stay the page suggests first. */
function nextFriday(today: number) {
  let d = today + 2;
  while (dayParts(d).weekday !== 5) d++;
  return d;
}

function capital(t: string) {
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function clockText(m: number) {
  const h = Math.floor(m / 60) % 24;
  const min = m % 60;
  return \`\${h % 12 || 12}\${min ? \`:\${String(min).padStart(2, '0')}\` : ''} \${h < 12 ? 'AM' : 'PM'}\`;
}

function useHotelClock() {
  const [now, setNow] = useState<{ day: number; minutes: number } | null>(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(hotelNow(new Date())));
    const id = window.setInterval(() => setNow(hotelNow(new Date())), 60000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  return now;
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
      { root: scrollContainer?.current ?? null, threshold: 0.08 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/** Which floor (section) is in the middle of the view. */
function useFloor(root: RefObject<HTMLElement | null>, scrollContainer?: RefObject<HTMLElement | null>) {
  const [floor, setFloor] = useState(0);
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const sections = FLOORS.map((f) => el.querySelector<HTMLElement>(\`#\${f.id}\`));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = sections.indexOf(e.target as HTMLElement);
          if (i >= 0) setFloor(i);
        });
      },
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, [root, scrollContainer]);
  return floor;
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

/** The hotel's mark: a small arched window. */
function Mark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ht-mark">
      <path d="M5 21V10a7 7 0 0 1 14 0v11zM12 3v18M5 13h14" />
    </svg>
  );
}

/** A room's floor plan, drawn in hairlines. */
function Plan({ room }: { room: Room }) {
  return (
    <svg
      viewBox="0 0 100 64"
      className="ht-plan"
      role="img"
      aria-label={\`Floor plan of the \${room.name}, \${room.size} square metres\`}
    >
      <rect x="2" y="2" width="96" height="60" className="ht-plan__wall" />
      {room.plan.map(([x, y, w, h, label]) => (
        <g key={label}>
          <rect x={x} y={y} width={w} height={h} className="ht-plan__part" />
          <text x={x + w / 2} y={y + h / 2 + 1.4} textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
      {room.windows.map((side) => {
        const at = { t: [20, 2, 80, 2], b: [20, 62, 80, 62], l: [2, 14, 2, 50], r: [98, 14, 98, 50] }[side];
        return <line key={side} x1={at[0]} y1={at[1]} x2={at[2]} y2={at[3]} className="ht-plan__window" />;
      })}
    </svg>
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

export default function HotelTemplate({
  brand = 'Maren',
  email = '',
  theme = 'light',
  accent = '#2F5D4A',
  currency = '$',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}: HotelTemplateProps) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`desk@\${handle}.example\`;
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

  const card = useRef<HTMLDivElement>(null);
  const cardButton = useRef<HTMLButtonElement>(null);
  const calRef = useRef<HTMLDivElement>(null);
  const arriveTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const [roomKey, setRoomKey] = useState<RoomKey>('sea');
  const [guests, setGuests] = useState(2);
  const [arrivePick, setArrive] = useState<number | null>(null);
  const [nights, setNights] = useState(MIN_NIGHTS);
  const [pending, setPending] = useState<number | null>(null);
  const [calNote, setCalNote] = useState('');
  const [monthShift, setMonthShift] = useState(0);
  const [focusDay, setFocusDay] = useState<number | null>(null);
  const [shot, setShot] = useState(0);
  const [extras, setExtras] = useState<ExtraId[]>([]);
  const [place, setPlace] = useState(0);
  const [kind, setKind] = useState<PlaceKind | 'All'>('All');
  const [trip, setTrip] = useState<Trip | 'All'>('All');
  const [way, setWay] = useState(0);
  const [sent, setSent] = useState('');
  const now = useHotelClock();
  const floor = useFloor(root, scrollContainer);
  useFonts(fonts);
  useReveal(root, scrollContainer);

  const room = ROOMS.find((r) => r.key === roomKey)!;
  const today = now?.day ?? null;
  // Until a guest picks, suggest the coming weekend once the page knows the hotel's date.
  const arrive = arrivePick ?? (today !== null ? firstFree(room, nextFriday(today), MIN_NIGHTS, today) : null);

  // Close the concierge card with Escape or a click outside it.
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        cardButton.current?.focus();
      }
    };
    const click = (e: PointerEvent) => {
      if (card.current && !card.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', click);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('pointerdown', click);
    };
  }, [open]);

  const still = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = useCallback((id: string) => {
    setOpen(false);
    const target = root.current?.querySelector<HTMLElement>(\`#\${id}\`);
    if (!target) return;
    target.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' });
    target.focus({ preventScroll: true });
  }, []);

  const money = (n: number) => \`\${currency}\${n.toLocaleString('en-US')}\`;
  const valid = today !== null && arrive !== null && rangeOk(room, arrive, nights, today);
  const leave = arrive !== null ? arrive + nights : null;
  const nightly = arrive !== null ? Array.from({ length: nights }, (_, i) => nightRate(room, arrive + i)) : [];
  const roomTotal = nightly.reduce((a, b) => a + b, 0);
  const extraCost = (id: ExtraId) => {
    const x = EXTRAS.find((e) => e.id === id)!;
    if (room.key === 'suite' && (id === 'breakfast' || id === 'late')) return 0;
    return x.per === 'guest-night' ? x.price * guests * nights : x.price;
  };
  const extrasTotal = extras.reduce((sum, id) => sum + extraCost(id), 0);
  const tax = Math.round((roomTotal + extrasTotal) * TAX);
  const total = roomTotal + extrasTotal + tax;
  const fromRate =
    today !== null ? Math.min(...Array.from({ length: 30 }, (_, i) => nightRate(room, today + i))) : room.rate;

  /** Change the room and keep the stay valid: fewer guests if needed, and the nearest free dates. */
  const pickRoom = (key: RoomKey) => {
    const next = ROOMS.find((r) => r.key === key)!;
    setRoomKey(key);
    setShot(0);
    setPending(null);
    setSent('');
    if (guests > next.sleeps) setGuests(next.sleeps);
    if (today !== null && arrive !== null && !rangeOk(next, arrive, nights, today)) {
      const d = firstFree(next, arrive, nights, today);
      setArrive(d);
      setCalNote(
        \`The \${next.name} is full on some of those nights, so the nearest free dates are \${short(d)} to \${short(d + nights)}.\`,
      );
    } else setCalNote('');
  };

  const pickArrive = (d: number) => {
    if (today === null) return;
    setSent('');
    setPending(null);
    let n = nights;
    while (n <= MAX_NIGHTS && !rangeOk(room, d, n, today)) n++;
    if (n > MAX_NIGHTS) {
      setCalNote(\`\${short(d)} is full in the \${room.name}. Try another day.\`);
      return;
    }
    setArrive(d);
    setNights(n);
    setCalNote('');
  };

  const dayState = (d: number) => {
    if (today === null || d < today) return 'past';
    if (pending !== null) {
      if (d === pending) return 'start';
      if (
        d > pending &&
        d - pending >= MIN_NIGHTS &&
        d - pending <= MAX_NIGHTS &&
        rangeOk(room, pending, d - pending, today)
      )
        return 'end-ok';
      if (d > pending && d - pending < MIN_NIGHTS) return 'short';
    } else if (arrive !== null && valid) {
      if (d === arrive) return 'start';
      if (d === arrive + nights) return 'end';
      if (d > arrive && d < arrive + nights) return 'in';
    }
    return soldOut(room, d, today) ? 'full' : 'free';
  };

  const pickDay = (d: number) => {
    if (today === null || d < today) return;
    setSent('');
    if (pending === null || d <= pending) {
      if (soldOut(room, d, today)) {
        setCalNote(\`\${long(d)} is full in the \${room.name}. Pick another arrival day.\`);
        return;
      }
      setPending(d);
      setCalNote(\`Arriving \${long(d)}. Now pick the day you leave, at least \${MIN_NIGHTS} nights later.\`);
      return;
    }
    const n = d - pending;
    if (n < MIN_NIGHTS) {
      setCalNote(\`Stays are \${MIN_NIGHTS} nights or more. Pick \${short(pending + MIN_NIGHTS)} or later.\`);
      return;
    }
    if (!rangeOk(room, pending, n, today)) {
      setCalNote(\`One of those nights is full in the \${room.name}. Pick an earlier day to leave, or a new arrival.\`);
      return;
    }
    setArrive(pending);
    setNights(n);
    setPending(null);
    setCalNote(\`\${n} nights, \${long(pending)} to \${long(d)}.\`);
  };

  // The two months on show: this month plus the shift, and the month after.
  const base = today !== null ? dayParts(today) : null;
  const months = base
    ? [0, 1].map((k) => {
        const total = base.m + monthShift + k;
        const y = base.y + Math.floor(total / 12);
        const m = ((total % 12) + 12) % 12;
        const first = firstOfMonth(y, m);
        const days = firstOfMonth(y, m + 1) - first;
        return { y, m, first, days, lead: (dayParts(first).weekday + 6) % 7 };
      })
    : [];

  const onCalKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    const d = Number(t.dataset['day']);
    if (!Number.isFinite(d) || !t.dataset['day']) return;
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = d + step;
    const btn = calRef.current?.querySelector<HTMLButtonElement>(\`[data-day="\${next}"]\`);
    if (btn) {
      setFocusDay(next);
      btn.focus();
    } else if (months.length && today !== null) {
      const last = months[1]!.first + months[1]!.days - 1;
      if (next > last && monthShift < 10) setMonthShift((s) => s + 1);
      if (next < months[0]!.first && monthShift > 0) setMonthShift((s) => s - 1);
      setFocusDay(next);
      requestAnimationFrame(() => calRef.current?.querySelector<HTMLButtonElement>(\`[data-day="\${next}"]\`)?.focus());
    }
  };
  const tabDay = focusDay ?? pending ?? arrive ?? today;

  const toggleExtra = (id: ExtraId) => {
    setSent('');
    setExtras((xs) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id]));
  };

  const request = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!valid || arrive === null) {
      setSent('Pick your dates in the calendar first.');
      return;
    }
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '')
      .trim()
      .split(' ')[0];
    const text =
      \`Thank you\${name ? \`, \${name}\` : ''}. We are holding the \${room.name} for \${long(arrive)} to \${long(arrive + nights)} and will confirm by email within the hour. Nothing is charged until then.\`;
    const chosen = {
      room: room.name,
      arrive: long(arrive),
      leave: long(arrive + nights),
      nights: String(nights),
      guests: String(guests),
      extras: extras.join(', '),
    };
    void deliver('stay', e.currentTarget, chosen, () => setSent(text));
  };

  const onArriveKey = (e: ReactKeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = ARRIVALS.length;
    const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setWay(to);
    arriveTabs.current[to]?.focus();
  };

  // What's open in the house right now.
  const houseState = (hours: [number, number][]) => {
    if (!now) return { open: false, text: '' };
    const m = now.minutes;
    const live = hours.find(([a, b]) => m >= a && m < b);
    if (live)
      return {
        open: true,
        text: live[1] >= 1440 && live[0] === 0 ? 'Open now' : \`Open now, until \${clockText(live[1])}\`,
      };
    const next = hours.find(([a]) => a > m) ?? hours[0]!;
    return { open: false, text: \`Closed now, opens \${next[0] > m ? '' : 'tomorrow '}at \${clockText(next[0])}\` };
  };
  const openCount = now ? HOUSE.filter((h) => houseState(h.hours).open).length : null;

  const places = PLACES.filter((p) => kind === 'All' || p.kind === kind);
  const placeOn = places.includes(PLACES[place]!) ? PLACES[place]! : places[0]!;
  const stays = STAYS.filter((s) => trip === 'All' || s.trip === trip);

  const arriveOptions = today !== null ? Array.from({ length: 90 }, (_, i) => today + i) : [];
  const leaveOptions =
    arrive !== null ? Array.from({ length: MAX_NIGHTS - MIN_NIGHTS + 1 }, (_, i) => arrive + MIN_NIGHTS + i) : [];

  const summary =
    valid && arrive !== null && leave !== null
      ? \`\${short(arrive)} to \${short(leave)} · \${NUMBER_WORDS[guests]} \${guests === 1 ? 'guest' : 'guests'}\`
      : 'Choose your dates';

  const style = {
    '--mr-accent': \`var(--cg-accent, \${accent})\`,
    '--mr-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
  } as CSSProperties;

  const way0 = ARRIVALS[way]!;

  return (
    <div ref={root} className={\`hotel-template \${className}\`} data-theme={theme} style={style}>
      <style>{STYLES}</style>
      {/* ── Concierge card (the navigation) ───────────────── */}
      <div className="ht-concierge">
        <div className="ht-bar">
          <a href="#ht-top" className="ht-card__brand" onClick={(e) => (e.preventDefault(), go('ht-top'))}>
            <Mark />
            <span>{brand}</span>
          </a>
        </div>
        <div
          ref={card}
          className="ht-card"
          data-open={open ? '' : undefined}
          data-compact={floor > 0 && !open ? '' : undefined}
        >
          <button
            ref={cardButton}
            type="button"
            className="ht-card__tag"
            aria-expanded={open}
            aria-controls="ht-directory"
            aria-label={open ? 'Close the directory' : \`Open the directory, now on \${FLOORS[floor]!.label}\`}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="ht-card__hole" aria-hidden="true" />
            <span className="ht-card__tag-floor" aria-hidden="true">
              {FLOORS[floor]!.floor}
            </span>
          </button>
          <div className="ht-card__body">
            <div className="ht-card__head">
              <a href="#ht-top" className="ht-card__brand" onClick={(e) => (e.preventDefault(), go('ht-top'))}>
                <Mark />
                <span>{brand}</span>
              </a>
              <button
                type="button"
                className="ht-card__floors"
                aria-expanded={open}
                aria-controls="ht-directory"
                onClick={() => setOpen((o) => !o)}
              >
                <span className="ht-card__lamp" aria-hidden="true">
                  {FLOORS[floor]!.floor}
                </span>
                Directory
              </button>
            </div>
            <div className="ht-card__stay" aria-live="polite">
              <span>
                {room.short} · {summary}
              </span>
              <strong>{valid ? \`\${money(total)} in all\` : \`from \${money(fromRate)} a night\`}</strong>
            </div>
            <button type="button" className="ht-button ht-card__reserve" onClick={() => go('ht-stay')}>
              Reserve
              <Arrow />
            </button>
            <nav id="ht-directory" className="ht-directory" aria-label="Directory" hidden={!open}>
              <p className="ht-directory__title">Directory</p>
              <ol>
                {FLOORS.map((f, i) => (
                  <li key={f.id} style={{ '--mr-i': i } as CSSProperties}>
                    <a
                      href={\`#\${f.id}\`}
                      aria-current={floor === i ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        go(f.id);
                      }}
                    >
                      <b>{f.floor}</b>
                      <span>{f.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
              <a className="ht-directory__desk" href={TEL}>
                Front desk, day and night · {PHONE}
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* ── Hero: the booking sentence ─────────────────────── */}
      <header id="ht-top" className="ht-hero" tabIndex={-1}>
        <div className="ht-hero__letterhead">
          <p className="ht-hero__name">
            <Mark />
            <span>{brand}</span>
          </p>
          <p className="ht-hero__address">
            {ROOM_COUNT} rooms on the old harbour · {STREET}
          </p>
        </div>

        <form className="ht-ask" onSubmit={(e) => (e.preventDefault(), go('ht-stay'))}>
          <h1 className="ht-sr">Book a room for your dates</h1>
          <div className="ht-ask__line" role="group" aria-label="Your stay">
            <span className="ht-ask__lead">A</span>{' '}
            <label className="ht-word">
              <span className="ht-sr">Room</span>
              <span className="ht-word__shown" aria-hidden="true">
                {room.short}
              </span>
              <select value={roomKey} onChange={(e) => pickRoom(e.target.value as RoomKey)}>
                {ROOMS.map((r) => (
                  <option key={r.key} value={r.key}>
                    {r.name}
                  </option>
                ))}
              </select>
            </label>{' '}
            for{' '}
            <label className="ht-word">
              <span className="ht-sr">Guests</span>
              <span className="ht-word__shown" aria-hidden="true">
                {NUMBER_WORDS[guests]} {guests === 1 ? 'guest' : 'guests'}
              </span>
              <select value={guests} onChange={(e) => (setGuests(Number(e.target.value)), setSent(''))}>
                {Array.from({ length: room.sleeps }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
            </label>
            from{' '}
            <label className="ht-word">
              <span className="ht-sr">Arrive</span>
              <span className="ht-word__shown" aria-hidden="true">
                {arrive !== null ? short(arrive) : 'Friday'}
              </span>
              <select
                value={arrive ?? ''}
                disabled={today === null}
                onChange={(e) => pickArrive(Number(e.target.value))}
              >
                {arrive === null && <option value="">Friday</option>}
                {arriveOptions.map((d) => (
                  <option key={d} value={d} disabled={today !== null && soldOut(room, d, today)}>
                    {long(d)}
                    {today !== null && soldOut(room, d, today) ? ' (full)' : ''}
                  </option>
                ))}
              </select>
            </label>{' '}
            to{' '}
            <label className="ht-word">
              <span className="ht-sr">Leave</span>
              <span className="ht-word__shown" aria-hidden="true">
                {leave !== null ? short(leave) : 'Sunday'}
              </span>
              <select
                value={leave ?? ''}
                disabled={arrive === null}
                onChange={(e) => {
                  const d = Number(e.target.value);
                  if (arrive === null) return;
                  setNights(d - arrive);
                  setPending(null);
                  setSent('');
                  setCalNote('');
                }}
              >
                {leave === null && <option value="">Sunday</option>}
                {leaveOptions.map((d) => {
                  const ok = today !== null && arrive !== null && rangeOk(room, arrive, d - arrive, today);
                  return (
                    <option key={d} value={d} disabled={!ok}>
                      {long(d)}, {d - (arrive ?? 0)} nights{ok ? '' : ' (a night is full)'}
                    </option>
                  );
                })}
              </select>
            </label>
            <span className="ht-ask__stop">.</span>
          </div>
          <div className="ht-ask__foot">
            <p className="ht-ask__price" aria-live="polite">
              {valid ? (
                <>
                  <strong>{money(Math.round(roomTotal / nights))}</strong> a night on average,{' '}
                  <strong>{money(roomTotal)}</strong> for {nights} nights before tax.
                </>
              ) : (
                <>
                  From <strong>{money(fromRate)}</strong> a night. Free cancellation up to 7 days before.
                </>
              )}
            </p>
            <button type="submit" className="ht-button">
              Check the calendar
              <Arrow />
            </button>
          </div>
          {calNote && <p className="ht-ask__note">{calNote}</p>}
        </form>

        <figure className="ht-strip">
          {ROOMS.map((r) => (
            <img
              key={r.key}
              src={photo(r.photos[0]!.id, 2200, 900, 0.66)}
              srcSet={\`\${photo(r.photos[0]!.id, 900, 560, 0.66)} 900w, \${photo(r.photos[0]!.id, 1500, 700, 0.66)} 1500w, \${photo(r.photos[0]!.id, 2200, 900, 0.66)} 2200w\`}
              sizes="100vw"
              alt={r.key === roomKey ? r.photos[0]!.alt : ''}
              aria-hidden={r.key === roomKey ? undefined : true}
              data-on={r.key === roomKey ? '' : undefined}
              loading={r.key === 'sea' ? 'eager' : 'lazy'}
            />
          ))}
          <figcaption>
            <span>{room.name}</span>
            <span>
              {room.size} m² · {room.bed} · {room.view}
            </span>
          </figcaption>
        </figure>
        <ul className="ht-facts">
          <li>
            <b>Check-in</b> from {CHECK_IN}
          </li>
          <li>
            <b>Checkout</b> by {CHECK_OUT}
          </li>
          <li>
            <b>Breakfast</b> 7 to 10:30 in the courtyard
          </li>
          <li>
            <b>Desk</b> open day and night
          </li>
        </ul>
      </header>

      <main>
        {/* ── Rooms and suites ─────────────────────────────── */}
        <section id="ht-rooms" className="ht-section ht-rooms" tabIndex={-1} aria-labelledby="ht-rooms-title">
          <div className="ht-head" data-reveal>
            <p className="ht-kicker">Rooms and suites</p>
            <h2 id="ht-rooms-title">Four kinds of room, all of them quiet.</h2>
            <p>Every room has linen sheets, windows that open and a shower worth getting up for. Pick one to see it.</p>
          </div>
          <div className="ht-rooms__grid">
            <div className="ht-rooms__list" role="radiogroup" aria-label="Room type">
              {ROOMS.map((r) => (
                <button
                  key={r.key}
                  type="button"
                  role="radio"
                  aria-checked={r.key === roomKey}
                  className="ht-rooms__pick"
                  onClick={() => pickRoom(r.key)}
                  onKeyDown={(e) => {
                    const i = ROOMS.indexOf(r);
                    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1 }[e.key];
                    if (to === undefined) return;
                    e.preventDefault();
                    const n = ROOMS[(to + ROOMS.length) % ROOMS.length]!;
                    pickRoom(n.key);
                    (
                      e.currentTarget.parentElement?.children[(to + ROOMS.length) % ROOMS.length] as HTMLElement
                    )?.focus();
                  }}
                  tabIndex={r.key === roomKey ? 0 : -1}
                >
                  <span className="ht-rooms__pick-name">{r.name}</span>
                  <span className="ht-rooms__pick-meta">
                    {r.size} m² · sleeps {r.sleeps}
                  </span>
                  <span className="ht-rooms__pick-rate">from {money(r.rate)}</span>
                </button>
              ))}
            </div>
            <article className="ht-room" key={room.key} aria-live="polite">
              <div className="ht-room__photos">
                <img
                  className="ht-room__main"
                  src={photo(room.photos[shot]!.id, 1400, 1000)}
                  srcSet={\`\${photo(room.photos[shot]!.id, 800, 570)} 800w, \${photo(room.photos[shot]!.id, 1400, 1000)} 1400w\`}
                  sizes="(max-width: 900px) 100vw, 55vw"
                  alt={room.photos[shot]!.alt}
                  loading="lazy"
                />
                <div className="ht-room__thumbs" role="group" aria-label="Photos">
                  {room.photos.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={shot === i}
                      aria-label={\`Photo \${i + 1} of \${room.photos.length}\`}
                      onClick={() => setShot(i)}
                    >
                      <img src={photo(p.id, 240, 170)} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="ht-room__text">
                <h3>{room.name}</h3>
                <p className="ht-room__line">{room.line}</p>
                <p>{room.text}</p>
                <dl className="ht-room__specs">
                  <div>
                    <dt>Size</dt>
                    <dd>{room.size} m²</dd>
                  </div>
                  <div>
                    <dt>Sleeps</dt>
                    <dd>{room.sleeps}</dd>
                  </div>
                  <div>
                    <dt>Bed</dt>
                    <dd>{room.bed}</dd>
                  </div>
                  <div>
                    <dt>Where</dt>
                    <dd>{room.floor}</dd>
                  </div>
                </dl>
                <ul className="ht-room__keeps">
                  {room.keeps.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
                <figure className="ht-room__plan">
                  <Plan room={room} />
                  <figcaption>Floor plan, not to scale. Windows marked in the accent line.</figcaption>
                </figure>
                <div className="ht-room__foot">
                  <p>
                    <strong>{money(room.rate)}</strong> a night on weekdays
                  </p>
                  <button type="button" className="ht-button" onClick={() => go('ht-stay')}>
                    See free nights
                    <Arrow />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* ── Your stay: calendar and reservation ──────────── */}
        <section id="ht-stay" className="ht-section ht-stay" tabIndex={-1} aria-labelledby="ht-stay-title">
          <div className="ht-head" data-reveal>
            <p className="ht-kicker">Your stay</p>
            <h2 id="ht-stay-title">Every night, priced.</h2>
            <p>
              Tap the day you arrive, then the day you leave. Stays start at {MIN_NIGHTS} nights. Prices are for the{' '}
              {room.name} and change with the room above.
            </p>
          </div>
          <div className="ht-stay__grid">
            <div className="ht-cal">
              <div className="ht-cal__bar">
                <button
                  type="button"
                  aria-label="Earlier months"
                  aria-disabled={monthShift === 0 || undefined}
                  onClick={() => setMonthShift((s) => Math.max(0, s - 1))}
                >
                  <Arrow />
                </button>
                <p aria-live="polite">
                  {months.length
                    ? \`\${MONTHS[months[0]!.m]} and \${MONTHS[months[1]!.m]} \${months[1]!.y}\`
                    : 'Loading the hotel calendar'}
                </p>
                <button
                  type="button"
                  aria-label="Later months"
                  aria-disabled={monthShift >= 10 || undefined}
                  onClick={() => setMonthShift((s) => Math.min(10, s + 1))}
                >
                  <Arrow />
                </button>
              </div>
              <div ref={calRef} className="ht-cal__months" onKeyDown={onCalKey}>
                {months.length === 0 && <div className="ht-cal__wait" aria-hidden="true" />}
                {months.map((mo) => (
                  <div key={\`\${mo.y}-\${mo.m}\`} className="ht-cal__month">
                    <p className="ht-cal__name">
                      {MONTHS[mo.m]} <span>{mo.y}</span>
                    </p>
                    <div className="ht-cal__week" aria-hidden="true">
                      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((w, i) => (
                        <span key={i}>{w}</span>
                      ))}
                    </div>
                    <div className="ht-cal__days">
                      {Array.from({ length: mo.lead }, (_, i) => (
                        <span key={\`x\${i}\`} />
                      ))}
                      {Array.from({ length: mo.days }, (_, i) => {
                        const d = mo.first + i;
                        const state = dayState(d);
                        const rate = today !== null && d >= today ? nightRate(room, d) : null;
                        const p = dayParts(d);
                        const said = \`\${MONTHS[p.m]}, \${DAY_LONG[p.weekday]}\${
                          state === 'past'
                            ? ', past'
                            : state === 'full'
                              ? ', full'
                              : state === 'start'
                                ? ', arrival'
                                : state === 'end'
                                  ? ', departure'
                                  : state === 'in'
                                    ? ', in your stay'
                                    : ''
                        }\${rate && state !== 'full' && state !== 'past' ? \`, \${money(rate)} a night\` : ''}\`;
                        return (
                          <button
                            key={d}
                            type="button"
                            data-day={d}
                            data-state={state}
                            className="ht-day"
                            aria-pressed={state === 'start' || state === 'end' || state === 'in'}
                            aria-disabled={state === 'past' || undefined}
                            tabIndex={d === tabDay ? 0 : -1}
                            onClick={() => pickDay(d)}
                            onFocus={() => setFocusDay(d)}
                          >
                            <span className="ht-day__n">{i + 1}</span>
                            <span className="ht-sr"> {said}</span>
                            {rate !== null && state !== 'past' && (
                              <span className="ht-day__rate" aria-hidden="true">
                                {state === 'full' ? 'Full' : rate}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="ht-cal__legend">
                <span>
                  <i data-k="in" /> Your nights
                </span>
                <span>
                  <i data-k="full" /> Full
                </span>
                <span>Prices in {currency} per night, before tax</span>
              </div>
              <p className="ht-cal__note" aria-live="polite">
                {calNote}
              </p>
            </div>

            <form className="ht-folio" onSubmit={request} aria-labelledby="ht-folio-title">
              <p className="ht-kicker" id="ht-folio-title">
                Your folio
              </p>
              <p className="ht-folio__room">{room.name}</p>
              <p className="ht-folio__dates">
                {valid && arrive !== null ? (
                  <>
                    {long(arrive)}
                    <Arrow />
                    {long(arrive + nights)}
                  </>
                ) : (
                  'Pick your dates in the calendar'
                )}
              </p>
              <table className="ht-folio__lines">
                <caption className="ht-sr">Price of your stay</caption>
                <tbody>
                  {valid && (
                    <tr>
                      <th scope="row">
                        {nights} nights, {NUMBER_WORDS[guests]} {guests === 1 ? 'guest' : 'guests'}
                      </th>
                      <td>{money(roomTotal)}</td>
                    </tr>
                  )}
                  {valid &&
                    extras.map((id) => (
                      <tr key={id}>
                        <th scope="row">{EXTRAS.find((x) => x.id === id)!.name}</th>
                        <td>{extraCost(id) === 0 ? 'Included' : money(extraCost(id))}</td>
                      </tr>
                    ))}
                  {valid && (
                    <tr>
                      <th scope="row">Tax and city fee, {Math.round(TAX * 100)}%</th>
                      <td>{money(tax)}</td>
                    </tr>
                  )}
                </tbody>
                {valid && (
                  <tfoot>
                    <tr>
                      <th scope="row">Total</th>
                      <td>{money(total)}</td>
                    </tr>
                  </tfoot>
                )}
              </table>
              <button type="button" className="ht-folio__extras" onClick={() => go('ht-extras')}>
                {extras.length ? \`Change extras (\${extras.length})\` : 'Add breakfast, a car or the spa'}
              </button>
              <label className="ht-field">
                <span>Full name</span>
                <input name="name" autoComplete="name" required />
              </label>
              <label className="ht-field">
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <button type="submit" className="ht-button" data-wide>
                Request these dates
              </button>
              <p className="ht-folio__fine">
                Nothing is charged now. Free cancellation up to 7 days before you arrive.
              </p>
              <p className="ht-folio__sent" role="status">
                {sent}
              </p>
            </form>
          </div>
        </section>

        {/* ── In the house ─────────────────────────────────── */}
        <section id="ht-house" className="ht-section ht-house" tabIndex={-1} aria-labelledby="ht-house-title">
          <div className="ht-head" data-reveal>
            <p className="ht-kicker">In the house</p>
            <h2 id="ht-house-title">
              {openCount === null
                ? 'Six places to be.'
                : openCount === 0
                  ? 'Everything is closed for the night.'
                  : \`\${capital(NUMBER_WORDS[openCount] ?? String(openCount))} of six open right now.\`}
            </h2>
            <p>The hours below follow the clock at the hotel, so you always see what is open as you read.</p>
          </div>
          <ul className="ht-house__grid">
            {HOUSE.map((h, i) => {
              const s = houseState(h.hours);
              return (
                <li key={h.name} className="ht-place" data-reveal style={{ '--mr-i': i % 3 } as CSSProperties}>
                  <img src={photo(h.photo, 900, 640)} alt={h.alt} loading="lazy" />
                  <div>
                    <p className="ht-place__state" data-open={s.open ? '' : undefined}>
                      <i aria-hidden="true" />
                      {s.text || h.hoursText}
                    </p>
                    <h3>{h.name}</h3>
                    <p>{h.text}</p>
                    <p className="ht-place__hours">{h.hoursText}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── Extras ───────────────────────────────────────── */}
        <section id="ht-extras" className="ht-section ht-extras" tabIndex={-1} aria-labelledby="ht-extras-title">
          <div className="ht-extras__inner">
            <div className="ht-head ht-head--stack" data-reveal>
              <p className="ht-kicker">Extras</p>
              <h2 id="ht-extras-title">Small things that make the stay.</h2>
              <p>
                Add any of these to your folio. They show in your total straight away, and you can change them at the
                desk.
              </p>
            </div>
            <fieldset className="ht-extras__list">
              <legend className="ht-sr">Add to your stay</legend>
              {EXTRAS.map((x) => {
                const cost = extraCost(x.id);
                return (
                  <label key={x.id} className="ht-extra">
                    <input type="checkbox" checked={extras.includes(x.id)} onChange={() => toggleExtra(x.id)} />
                    <span className="ht-extra__box" aria-hidden="true">
                      <svg viewBox="0 0 16 16">
                        <path d="M3.5 8.5l3 3 6-7" />
                      </svg>
                    </span>
                    <span className="ht-extra__text">
                      <b>{x.name}</b>
                      <small>{x.note}</small>
                    </span>
                    <span className="ht-extra__price">
                      {cost === 0
                        ? 'Included in suites'
                        : \`\${money(x.price)}\${x.per === 'guest-night' ? ' each a day' : ''}\`}
                    </span>
                  </label>
                );
              })}
              <p className="ht-extras__sum" aria-live="polite">
                {extras.length ? \`Extras for your stay: \${money(extrasTotal)} before tax.\` : 'Nothing added yet.'}
              </p>
            </fieldset>
          </div>
        </section>

        {/* ── Around us: minutes from the door ─────────────── */}
        <section id="ht-around" className="ht-section ht-around" tabIndex={-1} aria-labelledby="ht-around-title">
          <div className="ht-head" data-reveal>
            <p className="ht-kicker">Around us</p>
            <h2 id="ht-around-title">Everything worth it is a walk away.</h2>
            <p>Rings show minutes on foot from our blue door. The desk keeps a hand-drawn map for each guest.</p>
          </div>
          <div className="ht-around__grid">
            <figure className="ht-rings">
              <svg
                viewBox="-110 -110 220 220"
                role="img"
                aria-label={\`Walking rings. \${placeOn.name} is \${placeOn.minutes} minutes away.\`}
              >
                {[5, 10, 15].map((m) => (
                  <g key={m}>
                    <circle r={m * 6.4} className="ht-rings__ring" />
                    <text x="3" y={-m * 6.4 - 2.5} className="ht-rings__min">
                      {m} min
                    </text>
                  </g>
                ))}
                <line x1="0" y1="-104" x2="0" y2="104" className="ht-rings__axis" />
                <line x1="-104" y1="0" x2="104" y2="0" className="ht-rings__axis" />
                <text x="0" y="-107" textAnchor="middle" className="ht-rings__n">
                  N
                </text>
                {PLACES.map((p) => {
                  const r = p.minutes * 6.4;
                  const a = ((p.angle - 90) * Math.PI) / 180;
                  const on = p === placeOn;
                  const shown = kind === 'All' || p.kind === kind;
                  return (
                    <g
                      key={p.name}
                      transform={\`translate(\${(Math.cos(a) * r).toFixed(1)} \${(Math.sin(a) * r).toFixed(1)})\`}
                      className="ht-rings__place"
                      data-on={on ? '' : undefined}
                      data-dim={shown ? undefined : ''}
                    >
                      {on && (
                        <line x1="0" y1="0" x2={(-Math.cos(a) * r).toFixed(1)} y2={(-Math.sin(a) * r).toFixed(1)} />
                      )}
                      <circle r={on ? 4.4 : 2.8} />
                    </g>
                  );
                })}
                <rect x="-5" y="-5" width="10" height="10" className="ht-rings__door" />
              </svg>
              <figcaption>
                <b>{placeOn.name}</b>
                <span>
                  {placeOn.minutes} minutes on foot · {placeOn.kind}
                </span>
                <span>{placeOn.text}</span>
              </figcaption>
            </figure>
            <div className="ht-around__side">
              <div className="ht-chips" role="group" aria-label="Show">
                {(['All', 'Eat', 'See', 'Swim'] as const).map((k) => (
                  <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                    {k}
                  </button>
                ))}
              </div>
              <ol className="ht-around__list">
                {[...places]
                  .sort((a, b) => a.minutes - b.minutes)
                  .map((p) => (
                    <li key={p.name}>
                      <button type="button" aria-pressed={p === placeOn} onClick={() => setPlace(PLACES.indexOf(p))}>
                        <span className="ht-around__min">{p.minutes}′</span>
                        <span className="ht-around__name">{p.name}</span>
                        <span className="ht-around__kind">{p.kind}</span>
                      </button>
                    </li>
                  ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Guest book ───────────────────────────────────── */}
        <section id="ht-guests" className="ht-section ht-guests" tabIndex={-1} aria-labelledby="ht-guests-title">
          <div className="ht-guests__grid">
            <div className="ht-guests__score" data-reveal>
              <p className="ht-kicker">Guest book</p>
              <h2 id="ht-guests-title">
                <span className="ht-guests__big">{SCORE.value.toFixed(1)}</span>
                <span className="ht-sr"> out of 10</span>
              </h2>
              <p>Out of 10, from {SCORE.count.toLocaleString('en-US')} verified stays in the last two years.</p>
              <dl className="ht-scores">
                {SCORES.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>
                      <span className="ht-scores__bar" aria-hidden="true">
                        <i style={{ width: \`\${s.value * 10}%\` }} />
                      </span>
                      {s.value.toFixed(1)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="ht-guests__stays">
              <div className="ht-chips" role="group" aria-label="Trip type">
                {(['All', ...TRIPS] as const).map((t) => (
                  <button key={t} type="button" aria-pressed={trip === t} onClick={() => setTrip(t)}>
                    {t}
                  </button>
                ))}
              </div>
              <p className="ht-sr" aria-live="polite">
                Showing {stays.length} stays
              </p>
              <ul className="ht-stays">
                {stays.map((s) => (
                  <li key={s.name} className="ht-entry">
                    <blockquote>
                      <p>{s.text}</p>
                    </blockquote>
                    <p className="ht-entry__who">
                      <span>
                        <b>{s.name}</b>, {s.from}
                      </span>
                      <span className="ht-entry__meta">
                        {s.trip} · {s.room} · {s.when}
                      </span>
                      <span className="ht-entry__score">{s.score}/10</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── House notes ──────────────────────────────────── */}
        <section id="ht-notes" className="ht-section ht-notes" tabIndex={-1} aria-labelledby="ht-notes-title">
          <div className="ht-head" data-reveal>
            <p className="ht-kicker">House notes</p>
            <h2 id="ht-notes-title">What guests ask before they come.</h2>
            <p>
              Anything else, write to <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>. A person answers, usually within the
              hour.
            </p>
          </div>
          <div className="ht-notes__list">
            {NOTES.map((n, i) => (
              <details key={n.q} className="ht-note" open={i === 0}>
                <summary>
                  <span className="ht-note__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ht-note__q">{n.q}</span>
                  <span className="ht-note__sign" aria-hidden="true" />
                </summary>
                <p>{n.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* ── Footer: arrival guide and front desk ─────────── */}
      <footer id="ht-arrive" className="ht-footer" tabIndex={-1}>
        <div className="ht-footer__guide">
          <p className="ht-kicker">Getting here</p>
          <h2>Find the blue door on Harbour Row.</h2>
          <div className="ht-ways" role="tablist" aria-label="How you are coming">
            {ARRIVALS.map((a, i) => (
              <button
                key={a.key}
                ref={(el) => {
                  arriveTabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={\`ht-way-\${a.key}\`}
                aria-selected={way === i}
                aria-controls="ht-way-panel"
                tabIndex={way === i ? 0 : -1}
                onClick={() => setWay(i)}
                onKeyDown={(e) => onArriveKey(e, i)}
              >
                {a.label}
              </button>
            ))}
          </div>
          <div id="ht-way-panel" role="tabpanel" aria-labelledby={\`ht-way-\${way0.key}\`} className="ht-way" tabIndex={0}>
            <p className="ht-way__total">{way0.total}</p>
            <ol>
              {way0.steps.map((s, i) => (
                <li key={s.what}>
                  <span className="ht-way__n">{i + 1}</span>
                  <span>{s.what}</span>
                  {s.time && <span className="ht-way__time">{s.time}</span>}
                </li>
              ))}
            </ol>
            <p className="ht-way__tip">{way0.tip}</p>
          </div>
        </div>

        <div className="ht-desk">
          <address className="ht-desk__card">
            <span className="ht-desk__label">Front desk, open day and night</span>
            <a href={TEL} className="ht-desk__phone">
              {PHONE}
            </a>
            <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>
            <span>
              {brand}, {STREET}
              <br />
              {TOWN}
            </span>
          </address>
          <dl className="ht-desk__times">
            <div>
              <dt>Check-in</dt>
              <dd>from {CHECK_IN}</dd>
            </div>
            <div>
              <dt>Checkout</dt>
              <dd>by {CHECK_OUT}</dd>
            </div>
            <div>
              <dt>Quiet hours</dt>
              <dd>11 PM to 7 AM</dd>
            </div>
          </dl>
          <button type="button" className="ht-lift" onClick={() => go('ht-top')}>
            <span className="ht-lift__panel" aria-hidden="true">
              <span className="ht-lift__floor">{FLOORS[floor]!.floor}</span>
              <svg viewBox="0 0 12 12">
                <path d="M6 2l4 5H2z" />
              </svg>
            </span>
            Back to the lobby
          </button>
        </div>

        <div className="ht-footer__base">
          <p>
            © {brand} Hotel. {ROOM_COUNT} rooms, one front door.
          </p>
          <p>
            <a href="#ht-notes" onClick={(e) => (e.preventDefault(), go('ht-notes'))}>
              House notes
            </a>
            <span aria-hidden="true"> · </span>
            <a href={\`mailto:\${EMAIL}?subject=Privacy\`}>Privacy</a>
          </p>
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