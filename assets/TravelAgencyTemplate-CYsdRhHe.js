var e=`import { useCallback, useEffect, useRef, useState } from 'react';

// Styles ship inside the component so this file works on its own.
const STYLES = \`.travel-template{--md-bg: var(--cg-bg, #f3f1ea);--md-paper: var(--cg-card, #faf8f3);--md-fg: var(--cg-fg, #121618);--md-muted: var(--cg-muted, #545c5f);--md-line: color-mix(in srgb, var(--md-fg) 14%, transparent);--md-line-strong: color-mix(in srgb, var(--md-fg) 42%, transparent);--md-tint: color-mix(in srgb, var(--md-accent) 9%, transparent);--md-accent-text: color-mix(in srgb, var(--md-accent) 82%, var(--md-fg));--md-serif: var(--cg-font-display, "Newsreader", "Iowan Old Style", Georgia, serif);--md-sans: var(--cg-font-body, "Schibsted Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif);--md-mono: "Spline Sans Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;--md-pad: clamp(20px, 4.2vw, 72px);--md-rail: 176px;--md-ease: cubic-bezier(.22, .7, .18, 1);position:relative;display:grid;grid-template-columns:var(--md-rail) minmax(0,1fr);background:var(--md-bg);color:var(--md-fg);font-family:var(--md-sans);font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.travel-template[data-theme=dark]{--md-bg: var(--cg-bg, #0f1314);--md-paper: var(--cg-card, #171c1e);--md-fg: var(--cg-fg, #ece9e1);--md-muted: var(--cg-muted, #a3abae);--md-line: color-mix(in srgb, var(--md-fg) 15%, transparent);--md-tint: color-mix(in srgb, var(--md-accent) 18%, transparent);--md-accent-text: color-mix(in srgb, var(--md-accent) 45%, var(--md-fg));color-scheme:dark}.travel-template *,.travel-template *:before,.travel-template *:after{box-sizing:border-box}.travel-template img{display:block;max-width:100%}.travel-template :where(h1,h2,h3,p,ol,ul,dl,dd,figure,blockquote,fieldset){margin:0;padding:0}.travel-template :where(ol,ul){list-style:none}.travel-template :where(button,input,select,textarea){font:inherit;color:inherit}.travel-template :where(a){color:inherit}.travel-template :where(a,button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid var(--cg-focus, var(--md-accent-text));outline-offset:3px}.travel-template em{font-style:italic;font-family:var(--md-serif);color:var(--md-accent-text)}.travel-template__sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}.travel-template__mark,.travel-template__arrow{flex:none}.travel-template__btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:44px;padding:0 20px;border:1px solid transparent;border-radius:2px;font-size:15px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background-color .2s,color .2s,border-color .2s}.travel-template__btn--solid{background:var(--md-accent);color:var(--md-on-accent)}.travel-template__btn--solid:hover{background:color-mix(in srgb,var(--md-accent) 86%,var(--md-fg))}.travel-template__btn--line{border-color:var(--md-line-strong);background:transparent}.travel-template__btn--line:hover:not(:is(:disabled, [aria-disabled='true'])){border-color:var(--md-fg)}.travel-template__btn:is(:disabled, [aria-disabled='true']){opacity:.4;cursor:default}.travel-template__text-btn{display:inline-flex;align-items:center;gap:8px;padding:6px 0;border:0;background:none;font-weight:500;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px;text-decoration-color:var(--md-line-strong);cursor:pointer}.travel-template__text-btn:hover{text-decoration-color:currentColor}.travel-template__text-btn .travel-template__arrow{transition:transform .25s var(--md-ease)}.travel-template__text-btn:hover .travel-template__arrow{transform:translate(3px)}.travel-template__icon-btn{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--md-line-strong);border-radius:50%;background:transparent;cursor:pointer}.travel-template__icon-btn:is(:disabled, [aria-disabled='true']){opacity:.35;cursor:default}.travel-template__chips{display:flex;flex-wrap:wrap;gap:8px}.travel-template__chip{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 16px;border:1px solid var(--md-line-strong);border-radius:999px;background:transparent;font-size:14px;cursor:pointer;transition:background-color .2s,color .2s,border-color .2s}.travel-template__chip:hover{border-color:var(--md-fg)}.travel-template__chip[aria-pressed=true]{border-color:var(--md-fg);background:var(--md-fg);color:var(--md-bg)}.travel-template__chip--clear{border-style:dashed}.travel-template__rail{grid-row:1 / span 1;border-right:1px solid var(--md-line)}.travel-template__rail-inner{position:sticky;top:0;display:flex;flex-direction:column;justify-content:center;height:var(--md-view, 100vh);max-height:100vh;padding:24px 0 24px 28px}.travel-template__stops{display:flex;flex-direction:column}.travel-template__stops li{position:relative;padding-bottom:clamp(10px,2.6vh,26px)}.travel-template__stops li:not(:last-child):after{content:"";position:absolute;left:5px;top:16px;bottom:2px;width:1px;background:var(--md-line-strong);transform-origin:top}.travel-template__stops li[data-state=passed]:after{width:2px;left:4.5px;background:var(--md-accent)}.travel-template__stops a{display:grid;grid-template-columns:11px auto 1fr;align-items:center;gap:10px;padding:2px 8px 2px 0;text-decoration:none;font-size:13px;color:var(--md-muted);transition:color .2s}.travel-template__stops a:hover{color:var(--md-fg)}.travel-template__stop-dot{width:11px;height:11px;border:1.5px solid var(--md-line-strong);border-radius:50%;background:var(--md-bg);transition:background-color .25s,border-color .25s,transform .25s var(--md-ease)}.travel-template__stops li[data-state=passed] .travel-template__stop-dot{border-color:var(--md-accent);background:var(--md-accent)}.travel-template__stops li[data-state=here] .travel-template__stop-dot{border-color:var(--md-accent);border-width:3px;transform:scale(1.25)}.travel-template__stop-no{font-family:var(--md-mono);font-size:11px;letter-spacing:.04em}.travel-template__stops li[data-state=here] a{color:var(--md-fg);font-weight:600}.travel-template__rail-count{margin-top:8px;font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__main{min-width:0}.travel-template__top{display:flex;align-items:center;gap:28px;min-height:68px;padding:0 var(--md-pad);border-bottom:1px solid var(--md-line)}.travel-template__brand{display:inline-flex;align-items:center;gap:10px;margin-right:auto;text-decoration:none;font-family:var(--md-serif);font-size:22px;letter-spacing:-.01em}.travel-template__top-note{font-size:13px;color:var(--md-muted)}.travel-template__top-call{font-family:var(--md-mono);font-size:13px;text-decoration:none}.travel-template__top-call:hover{text-decoration:underline;text-underline-offset:4px}.travel-template__hero{display:grid;grid-template-columns:minmax(340px,.9fr) minmax(0,1.5fr);gap:clamp(28px,3.6vw,64px);padding:clamp(28px,4vw,56px) var(--md-pad) clamp(40px,5vw,72px);scroll-margin-top:0}.travel-template__hero-copy{display:flex;flex-direction:column;justify-content:space-between;gap:28px;padding-bottom:4px}.travel-template__eyebrow,.travel-template__kicker{font-family:var(--md-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--md-muted)}.travel-template__kicker{display:flex;align-items:center;gap:12px;margin-bottom:18px}.travel-template__kicker:before{content:"";width:28px;height:1px;background:var(--md-accent)}.travel-template__hero-title{margin-top:18px;font-family:var(--md-serif);font-weight:400;font-size:clamp(42px,4.3vw,76px);line-height:1;letter-spacing:-.025em;text-wrap:balance}.travel-template__lede{margin-top:22px;max-width:44ch;font-size:17px;color:var(--md-muted)}.travel-template__search{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--md-line-strong);background:var(--md-paper)}.travel-template__search label{display:flex;flex-direction:column;gap:2px;padding:12px 14px 10px;border-right:1px solid var(--md-line);min-width:0}.travel-template__search label:nth-child(3){border-right:0}.travel-template__search label>span{font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__search select{width:100%;padding:2px 0;border:0;background:transparent;font-size:15px;font-weight:500;cursor:pointer;text-overflow:ellipsis}.travel-template__search select option{background:var(--md-paper);color:var(--md-fg)}.travel-template__search .travel-template__btn{grid-column:1 / -1;min-height:52px;border-radius:0}.travel-template__search-count{grid-column:1 / -1;padding:10px 14px;border-top:1px solid var(--md-line);font-size:13px;color:var(--md-muted)}.travel-template__panels{display:flex;gap:6px;flex-wrap:wrap;align-content:stretch}.travel-template__panel{position:relative;flex:1 1 0;min-width:0;height:clamp(420px,calc(var(--md-view, 100vh) - 300px),680px);overflow:hidden;background:var(--md-paper);transition:flex-grow .7s var(--md-ease)}.travel-template__panel[data-active]{flex-grow:5.2}.travel-template__panel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(.88);transition:transform 1.1s var(--md-ease),filter .6s}.travel-template__panel:not([data-active]) img{filter:saturate(.3) brightness(.82)}.travel-template__panel[data-active] img{transform:scale(1.03)}.travel-template__panel-button{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;padding:14px;border:0;background:transparent;color:#fff;text-align:left;cursor:pointer}.travel-template__panel-button:focus-visible{outline-offset:-5px;outline-color:#fff}.travel-template__panel-no{padding:3px 7px;background:#0a0c0db8;font-family:var(--md-mono);font-size:11px;letter-spacing:.06em}.travel-template__panel-name{display:flex;flex-direction:column;max-width:100%;padding:10px 12px;background:#0a0c0db8;font-family:var(--md-serif);font-size:clamp(18px,1.7vw,26px);line-height:1.1;white-space:nowrap}.travel-template__panel-name span{margin-top:3px;font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.82}.travel-template__panel:not([data-active]) .travel-template__panel-name{writing-mode:vertical-rl;transform:rotate(180deg);padding:12px 8px}.travel-template__panel:not([data-active]) .travel-template__panel-name span{display:none}.travel-template__panel{min-width:26px}.travel-template__panel:not([data-active]) .travel-template__panel-button{align-items:center;padding:10px 3px}.travel-template__panel:not([data-active]) .travel-template__panel-no{padding:3px 2px}.travel-template__panel-card{flex:1 1 100%;display:grid;grid-template-columns:auto 1fr auto;align-items:end;gap:8px 32px;margin-top:6px;padding:16px 18px;border:1px solid var(--md-line);background:var(--md-paper)}.travel-template__coords{grid-column:1 / -1;font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;color:var(--md-muted)}.travel-template__panel-title{font-family:var(--md-serif);font-size:26px;line-height:1.1}.travel-template__panel-card dl{display:flex;flex-wrap:wrap;gap:8px 32px}.travel-template__panel-card dt,.travel-template__day-facts dt,.travel-template__planner-facts dt,.travel-template__summary dt{font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__panel-card dd{font-size:15px;font-weight:500}.travel-template__section{padding:clamp(64px,8vw,128px) var(--md-pad);border-top:1px solid var(--md-line);scroll-margin-top:0}.travel-template__head{margin-bottom:clamp(32px,4vw,56px)}.travel-template__head--row{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px 48px}.travel-template__h2{max-width:22ch;font-family:var(--md-serif);font-weight:400;font-size:clamp(34px,4vw,64px);line-height:1.02;letter-spacing:-.02em;text-wrap:balance}.travel-template__field{display:flex;flex-direction:column;gap:6px;font-size:14px}.travel-template__field>span{font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__field>span strong{color:var(--md-fg);font-weight:500}.travel-template__field :where(select,input[type=text],input[type=email],textarea){width:100%;min-height:46px;padding:10px 12px;border:1px solid var(--md-line-strong);border-radius:2px;background:var(--md-paper);font-size:15px}.travel-template__field select option{background:var(--md-paper);color:var(--md-fg)}.travel-template__field textarea{resize:vertical}.travel-template__field input[type=range]{width:100%;accent-color:var(--md-accent)}.travel-template__field--inline{min-width:min(100%,340px)}.travel-template__field--row{flex-direction:row;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--md-line)}.travel-template__field--row>span{font-family:var(--md-sans);font-size:16px;letter-spacing:0;text-transform:none;color:var(--md-fg)}.travel-template__stepper{display:inline-grid;grid-template-columns:44px 48px 44px;align-items:center;border:1px solid var(--md-line-strong);border-radius:2px;width:max-content}.travel-template__stepper button{height:44px;border:0;background:transparent;font-size:18px;cursor:pointer}.travel-template__stepper button:is(:disabled, [aria-disabled='true']){opacity:.35;cursor:default}.travel-template__stepper output{text-align:center;font-family:var(--md-mono);font-size:15px;border-inline:1px solid var(--md-line);line-height:44px}.travel-template__filters{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-bottom:32px}.travel-template__count{margin-left:auto;font-family:var(--md-mono);font-size:12px;color:var(--md-muted)}.travel-template__empty{padding:48px 0;font-size:18px}.travel-template__trip-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:clamp(28px,3vw,44px) clamp(18px,2vw,28px)}.travel-template__trip{display:flex;flex-direction:column}.travel-template__trip-photo{position:relative;aspect-ratio:5 / 6;overflow:hidden;background:var(--md-paper)}.travel-template__trip-photo img{width:100%;height:100%;object-fit:cover;transition:transform .9s var(--md-ease)}.travel-template__trip:hover .travel-template__trip-photo img{transform:scale(1.035)}.travel-template__trip-days{position:absolute;left:0;bottom:0;padding:7px 12px;background:var(--md-bg);font-family:var(--md-mono);font-size:12px;letter-spacing:.04em}.travel-template__trip-body{display:flex;flex:1;flex-direction:column;padding-top:18px}.travel-template__trip-where{font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__trip-title{margin-top:8px;font-family:var(--md-serif);font-weight:400;font-size:28px;line-height:1.08;letter-spacing:-.01em}.travel-template__trip-summary{margin:10px 0 18px;color:var(--md-muted);font-size:15px}.travel-template__trip-meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 16px;margin-top:auto;padding:16px 0 14px;border-bottom:1px solid var(--md-line);font-size:14px}.travel-template__trip-meta strong{font-weight:600}.travel-template__pace{display:inline-flex;align-items:center;gap:8px;color:var(--md-muted)}.travel-template__pace-bars{display:inline-flex;gap:2px;align-items:flex-end}.travel-template__pace-bars i{width:4px;background:var(--md-line-strong)}.travel-template__pace-bars i:nth-child(1){height:6px}.travel-template__pace-bars i:nth-child(2){height:9px}.travel-template__pace-bars i:nth-child(3){height:12px}.travel-template__pace-bars i[data-on]{background:var(--md-accent)}.travel-template__trip-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:14px}.travel-template__plan-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:clamp(28px,4vw,72px);align-items:start}.travel-template__map-wrap{border:1px solid var(--md-line);background:var(--md-paper)}.travel-template__map{display:block;width:100%;aspect-ratio:1;overflow:visible}.travel-template__map-grid line{stroke:var(--md-line);stroke-width:.2}.travel-template__map-line{fill:none;stroke:var(--md-line-strong);stroke-width:.4;stroke-dasharray:1 1.2}.travel-template__map-done{fill:none;stroke:var(--md-accent);stroke-width:.9;stroke-dasharray:1 1;stroke-linejoin:round;transition:stroke-dashoffset .9s var(--md-ease)}.travel-template__map-stop circle{fill:var(--md-paper);stroke:var(--md-line-strong);stroke-width:.5;transition:r .3s}.travel-template__map-stop[data-state=done] circle{fill:var(--md-accent);stroke:var(--md-accent)}.travel-template__map-stop[data-state=now] circle{fill:var(--md-paper);stroke:var(--md-accent);stroke-width:1.1}.travel-template__map-stop text{fill:var(--md-muted);font-family:var(--md-mono);font-size:2.6px;letter-spacing:.02em}.travel-template__map-stop[data-state=now] text{fill:var(--md-fg);font-weight:500}.travel-template__map-note{padding:12px 16px;border-top:1px solid var(--md-line);font-size:12px;color:var(--md-muted)}.travel-template__day-tabs{display:flex;flex-wrap:wrap;border-bottom:1px solid var(--md-line)}.travel-template__day-tabs button{position:relative;min-width:56px;min-height:48px;padding:0 14px;border:0;background:transparent;font-family:var(--md-mono);font-size:13px;color:var(--md-muted);cursor:pointer}.travel-template__day-tabs button:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--md-accent);transform:scaleX(0);transition:transform .3s var(--md-ease)}.travel-template__day-tabs button[aria-selected=true]{color:var(--md-fg)}.travel-template__day-tabs button[aria-selected=true]:after{transform:scaleX(1)}.travel-template__day{padding:clamp(28px,3vw,44px) 0;min-height:300px;animation:md-rise .5s var(--md-ease) both}.travel-template__day-when{font-family:var(--md-mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--md-accent-text)}.travel-template__day-title{margin-top:12px;font-family:var(--md-serif);font-weight:400;font-size:clamp(30px,3vw,44px);line-height:1.05;letter-spacing:-.015em}.travel-template__day-text{margin-top:16px;max-width:48ch;font-size:17px;color:var(--md-muted)}.travel-template__day-facts{display:flex;flex-wrap:wrap;gap:12px 40px;margin-top:28px}.travel-template__day-facts dd{margin-top:4px;font-weight:500}.travel-template__day-nav{display:flex;align-items:center;gap:16px}.travel-template__day-bar{flex:1;height:2px;background:var(--md-line);overflow:hidden}.travel-template__day-bar i{display:block;height:100%;background:var(--md-accent);transform-origin:left;transition:transform .5s var(--md-ease)}.travel-template__when-key{display:flex;gap:20px;font-size:13px;color:var(--md-muted)}.travel-template__when-key span{display:inline-flex;align-items:center;gap:8px}.travel-template__table-wrap{position:relative;overflow-x:auto;border:1px solid var(--md-line);background:var(--md-paper)}.travel-template__table{width:100%;min-width:760px;border-collapse:collapse;font-size:14px}.travel-template__table th,.travel-template__table td{border-bottom:1px solid var(--md-line);text-align:center}.travel-template__table tbody tr:last-child>*{border-bottom:0}.travel-template__table thead th{padding:0}.travel-template__table thead th button{width:100%;min-height:48px;border:0;background:transparent;font-family:var(--md-mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--md-muted);cursor:pointer}.travel-template__table thead th button[aria-pressed=true]{color:var(--md-fg);font-weight:500;box-shadow:inset 0 -2px 0 var(--md-accent)}.travel-template__table tbody th{padding:14px 18px;text-align:left;font-family:var(--md-serif);font-weight:400;font-size:18px;white-space:nowrap}.travel-template__table tbody th span{display:block;font-family:var(--md-mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__table [data-picked]{background:var(--md-tint)}.travel-template__table i,.travel-template__when-key i{display:inline-block;vertical-align:middle;width:12px;height:12px;border-radius:50%}.travel-template i[data-v="2"]{background:var(--md-accent)}.travel-template i[data-v="1"]{border:1.5px solid var(--md-accent)}.travel-template i[data-v="0"]{width:10px;height:1.5px;border-radius:0;background:var(--md-line-strong)}.travel-template__when-say{margin-top:22px;max-width:70ch;font-size:17px}.travel-template__cost-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(300px,1fr);gap:clamp(28px,4vw,72px);align-items:start}.travel-template__cost-form{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:28px}.travel-template__cost-form fieldset{grid-column:1 / -1;border:0}.travel-template__cost-form legend,.travel-template__steps legend{margin-bottom:14px;font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__levels{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.travel-template__levels legend{grid-column:1 / -1}.travel-template__levels label,.travel-template__budgets label{position:relative;display:flex;flex-direction:column;gap:4px;padding:16px;border:1px solid var(--md-line-strong);border-radius:2px;cursor:pointer;transition:border-color .2s,background-color .2s}.travel-template__levels label[data-on],.travel-template__budgets label[data-on]{border-color:var(--md-accent);background:var(--md-tint);box-shadow:inset 0 0 0 1px var(--md-accent)}.travel-template__levels input,.travel-template__budgets input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}.travel-template__levels label:has(input:focus-visible),.travel-template__budgets label:has(input:focus-visible),.travel-template__extras label:has(input:focus-visible){outline:2px solid var(--cg-focus, var(--md-accent-text));outline-offset:3px}.travel-template__level-name{font-family:var(--md-serif);font-size:22px}.travel-template__level-note{font-size:13px;color:var(--md-muted)}.travel-template__extras label{display:grid;grid-template-columns:20px 1fr auto;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid var(--md-line);cursor:pointer}.travel-template__extras label:first-of-type{border-top:1px solid var(--md-line)}.travel-template__extras input{width:18px;height:18px;margin:0;accent-color:var(--md-accent)}.travel-template__extra-price{font-family:var(--md-mono);font-size:13px;color:var(--md-muted)}.travel-template__receipt{position:sticky;top:24px;padding:26px;border:1px solid var(--md-line-strong);background:var(--md-paper);font-size:14px}.travel-template__receipt-head{display:flex;justify-content:space-between;padding-bottom:14px;border-bottom:1px dashed var(--md-line-strong);font-family:var(--md-mono);font-size:12px;letter-spacing:.08em;text-transform:uppercase}.travel-template__receipt ul{padding:8px 0}.travel-template__receipt li,.travel-template__receipt-line{display:flex;justify-content:space-between;gap:16px;padding:8px 0}.travel-template__receipt li span:last-child,.travel-template__receipt-line span:last-child{font-family:var(--md-mono);white-space:nowrap}.travel-template__receipt li em{color:var(--md-muted);font-family:var(--md-sans);font-style:normal}.travel-template__receipt-total{display:flex;justify-content:space-between;align-items:baseline;padding:16px 0 8px;border-top:1px dashed var(--md-line-strong)}.travel-template__receipt-total strong{font-family:var(--md-serif);font-weight:400;font-size:clamp(32px,3vw,44px);letter-spacing:-.01em}.travel-template__receipt-line{color:var(--md-muted)}.travel-template__receipt-fine{margin:12px 0 20px;font-size:13px;color:var(--md-muted)}.travel-template__receipt .travel-template__btn{width:100%}.travel-template__planner-list{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(18px,2vw,32px)}.travel-template__planner img{width:100%;aspect-ratio:4 / 5;object-fit:cover;background:var(--md-paper);filter:saturate(.8)}.travel-template__planner>div{padding-top:18px}.travel-template__planner-role{font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-accent-text)}.travel-template__planner-name{margin-top:6px;font-family:var(--md-serif);font-weight:400;font-size:26px;line-height:1.1}.travel-template__planner-line{margin-top:8px;font-size:15px;color:var(--md-muted)}.travel-template__planner-facts{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;margin:18px 0 8px;padding-top:16px;border-top:1px solid var(--md-line)}.travel-template__planner-facts dd{margin-top:2px;font-size:14px}.travel-template__journal-score{display:flex;align-items:baseline;gap:14px;max-width:340px}.travel-template__journal-score strong{font-family:var(--md-serif);font-weight:400;font-size:56px;line-height:1}.travel-template__journal-score span{font-size:14px;color:var(--md-muted)}.travel-template__journal-grid{display:grid;grid-template-columns:minmax(240px,.85fr) minmax(0,2fr);border:1px solid var(--md-line)}.travel-template__entries{display:flex;flex-direction:column;border-right:1px solid var(--md-line)}.travel-template__entries button{display:flex;flex-direction:column;gap:4px;padding:18px 22px;border:0;border-bottom:1px solid var(--md-line);background:transparent;text-align:left;cursor:pointer;color:var(--md-muted);box-shadow:inset 0 0 0 0 var(--md-accent);transition:box-shadow .25s var(--md-ease),color .2s,background-color .2s}.travel-template__entries button:last-child{border-bottom:0}.travel-template__entries button:hover{color:var(--md-fg)}.travel-template__entries button[aria-selected=true]{color:var(--md-fg);background:var(--md-paper);box-shadow:inset 3px 0 0 var(--md-accent)}.travel-template__entry-when{font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase}.travel-template__entry-trip{font-family:var(--md-serif);font-size:19px;line-height:1.2}.travel-template__page{display:flex;flex-direction:column;padding:clamp(28px,4vw,60px);background:var(--md-paper);animation:md-rise .5s var(--md-ease) both}.travel-template__page-head{display:flex;justify-content:space-between;align-items:center;font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__stars{display:inline-flex;gap:3px}.travel-template__stars svg{fill:var(--md-line-strong)}.travel-template__stars svg[data-on]{fill:var(--md-accent)}.travel-template__page blockquote{margin:clamp(24px,3vw,40px) 0}.travel-template__page blockquote p{max-width:34ch;font-family:var(--md-serif);font-size:clamp(24px,2.4vw,36px);line-height:1.25;letter-spacing:-.01em}.travel-template__page blockquote p:before{content:"\\\\201c"}.travel-template__page blockquote p:after{content:"\\\\201d"}.travel-template__page-by{margin-top:auto;display:flex;flex-direction:column;gap:2px;font-weight:500}.travel-template__page-by span{font-weight:400;font-size:14px;color:var(--md-muted)}.travel-template__promises{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.4fr);gap:clamp(28px,4vw,72px);background:var(--md-paper)}.travel-template__promises-title{font-family:var(--md-serif);font-weight:400;font-size:clamp(30px,3vw,46px);line-height:1.05;letter-spacing:-.015em}.travel-template__promises ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(24px,3vw,48px)}.travel-template__promises li{display:grid;grid-template-columns:44px 1fr;column-gap:12px;padding:24px 0;border-top:1px solid var(--md-line)}.travel-template__promise-no{grid-row:span 2;font-family:var(--md-serif);font-size:22px;color:var(--md-accent-text)}.travel-template__promises h3{font-size:17px;font-weight:600}.travel-template__promises li p{margin-top:6px;font-size:15px;color:var(--md-muted)}.travel-template__faq{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.5fr);gap:clamp(28px,4vw,72px);align-items:start}.travel-template__faq-ask{margin-top:22px;max-width:36ch;color:var(--md-muted)}.travel-template__faq-ask a{color:var(--md-fg);text-underline-offset:4px}.travel-template__faq-list li{border-top:1px solid var(--md-line)}.travel-template__faq-list li:last-child{border-bottom:1px solid var(--md-line)}.travel-template__faq-list h3{font-weight:inherit;font-size:inherit}.travel-template__faq-list button{display:grid;grid-template-columns:44px 1fr 20px;align-items:center;gap:12px;width:100%;min-height:64px;padding:16px 0;border:0;background:transparent;text-align:left;font-family:var(--md-serif);font-size:clamp(19px,1.6vw,24px);line-height:1.25;cursor:pointer}.travel-template__q-no{font-family:var(--md-mono);font-size:12px;color:var(--md-muted)}.travel-template__q-sign{position:relative;width:14px;height:14px}.travel-template__q-sign:before,.travel-template__q-sign:after{content:"";position:absolute;left:0;right:0;top:50%;height:1.5px;background:currentColor;transition:transform .3s var(--md-ease)}.travel-template__q-sign:after{transform:rotate(90deg)}.travel-template__faq-list li[data-open] .travel-template__q-sign:after{transform:rotate(0)}.travel-template__a{padding:0 32px 22px 56px}.travel-template__a p{max-width:60ch;color:var(--md-muted)}.travel-template__enquire-grid{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(280px,.9fr);gap:clamp(28px,4vw,72px);align-items:start}.travel-template__steps{display:flex;flex-direction:column;gap:28px}.travel-template__step-list{display:flex;flex-wrap:wrap;gap:4px;border-bottom:1px solid var(--md-line)}.travel-template__step-list button{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 16px 0 0;border:0;background:transparent;font-size:15px;color:var(--md-muted);cursor:pointer}.travel-template__step-list button span{display:grid;place-items:center;width:26px;height:26px;border:1px solid var(--md-line-strong);border-radius:50%;font-family:var(--md-mono);font-size:12px}.travel-template__step-list li[data-state=done] button span{border-color:var(--md-accent);background:var(--md-accent);color:var(--md-on-accent)}.travel-template__step-list li[data-state=now] button{color:var(--md-fg);font-weight:600}.travel-template__step-list li[data-state=now] button span{border:2px solid var(--md-accent)}.travel-template__step{min-height:260px;animation:md-rise .45s var(--md-ease) both}.travel-template__step fieldset{display:flex;flex-direction:column;gap:18px;border:0}.travel-template__step legend{font-family:var(--md-serif);font-size:clamp(26px,2.4vw,34px);letter-spacing:-.01em;text-transform:none;color:var(--md-fg);margin-bottom:18px}.travel-template__hint{margin-top:-10px;color:var(--md-muted)}.travel-template__budgets{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))}.travel-template__budgets span{font-family:var(--md-mono);font-size:15px}.travel-template__error{padding:12px 14px;border-left:3px solid #b3261e;background:color-mix(in srgb,#b3261e 10%,transparent);font-size:15px}.travel-template[data-theme=dark] .travel-template__error{border-left-color:#f2b8b5;background:color-mix(in srgb,#f2b8b5 12%,transparent)}.travel-template__step-nav{display:flex;justify-content:space-between;gap:12px}.travel-template__sent{display:flex;flex-direction:column;align-items:flex-start;gap:18px;padding:clamp(28px,4vw,48px);border:1px solid var(--md-accent);background:var(--md-tint)}.travel-template__sent p{max-width:40ch;font-family:var(--md-serif);font-size:clamp(24px,2.2vw,32px);line-height:1.2}.travel-template__summary{position:sticky;top:24px;padding:26px;border:1px solid var(--md-line);background:var(--md-paper)}.travel-template__summary-head{padding-bottom:14px;border-bottom:1px solid var(--md-line);font-family:var(--md-serif);font-size:22px}.travel-template__summary dl div{display:grid;grid-template-columns:84px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid var(--md-line)}.travel-template__summary dd{font-size:15px}.travel-template__summary-fine{margin-top:14px;font-size:13px;color:var(--md-muted)}.travel-template__footer{padding:clamp(48px,6vw,96px) var(--md-pad) 0;border-top:1px solid var(--md-line)}.travel-template__postcard{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);max-width:1280px;margin:0 auto;border:1px solid var(--md-line-strong);background:var(--md-paper);box-shadow:0 1px 0 var(--md-line)}.travel-template__card-left{display:flex;flex-direction:column;gap:18px;padding:clamp(24px,3.4vw,52px);border-right:1px solid var(--md-line)}.travel-template__card-note{display:flex;flex-direction:column;gap:10px}.travel-template__card-note span{font-family:var(--md-serif);font-style:italic;font-size:clamp(26px,2.6vw,40px)}.travel-template__card-note textarea,.travel-template__card-from input{width:100%;padding:8px 2px;border:0;border-bottom:1px solid var(--md-line-strong);border-radius:0;background:transparent;font-family:var(--md-serif);font-size:20px;line-height:1.6;resize:none}.travel-template__card-note textarea::placeholder,.travel-template__card-from input::placeholder{color:var(--md-muted);opacity:.85}.travel-template__card-from{display:grid;grid-template-columns:auto 1fr;align-items:end;gap:14px}.travel-template__card-from span{font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted);padding-bottom:12px}.travel-template__card-left .travel-template__btn{align-self:flex-start}.travel-template__card-status{min-height:1.5em;font-size:14px;color:var(--md-muted)}.travel-template__card-right{display:flex;flex-direction:column;gap:28px;padding:clamp(24px,3.4vw,52px)}.travel-template__card-marks{display:flex;justify-content:flex-end;align-items:flex-start;gap:18px}.travel-template__postmark{position:relative;width:118px;height:118px;color:var(--md-fg);opacity:.32;transform:rotate(-14deg);transition:opacity .4s,color .4s}.travel-template__postmark[data-posted]{opacity:.9;color:var(--md-accent-text);animation:md-stamp .5s var(--md-ease) both}.travel-template__postmark svg{width:100%;height:100%;overflow:visible}.travel-template__postmark circle{fill:none;stroke:currentColor;stroke-width:1.4}.travel-template__postmark text{fill:currentColor;font-family:var(--md-mono);font-size:8px;letter-spacing:.1em}.travel-template__postmark-date{position:absolute;inset:0;display:grid;place-items:center;padding-top:6px;text-align:center;font-family:var(--md-mono);font-size:12px;line-height:1.25;letter-spacing:.06em}.travel-template__postmark-waves{position:absolute;top:46px;left:calc(100% - 8px);width:70px;height:1.5px;background:currentColor;box-shadow:0 8px 0 currentColor,0 16px 0 currentColor,0 24px 0 currentColor}.travel-template__stamp{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:96px;height:116px;border:1px solid var(--md-accent);outline:4px dotted var(--md-paper);outline-offset:-2px;background:var(--md-accent);color:var(--md-on-accent);box-shadow:0 0 0 5px var(--md-paper),0 0 0 6px var(--md-line-strong)}.travel-template__stamp span:nth-of-type(1){margin-top:6px;font-family:var(--md-serif);font-size:17px}.travel-template__stamp span:nth-of-type(2){font-family:var(--md-mono);font-size:9px;letter-spacing:.1em;text-transform:uppercase}.travel-template__address{display:flex;flex-direction:column;margin-top:auto;font-style:normal}.travel-template__address>*{padding:9px 0;border-bottom:1px solid var(--md-line);font-size:16px}.travel-template__address>span:first-child{font-family:var(--md-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted);border-bottom:0}.travel-template__address strong{font-family:var(--md-serif);font-weight:400;font-size:26px}.travel-template__address a{text-decoration:none}.travel-template__address a:hover{text-decoration:underline;text-underline-offset:4px}.travel-template__legal{display:flex;flex-wrap:wrap;gap:8px 28px;max-width:1280px;margin:0 auto;padding:28px 0 32px;font-size:13px;color:var(--md-muted)}.travel-template__legal a{text-underline-offset:4px}.travel-template__legal span:last-child{margin-left:auto}.travel-template__dock{display:none}.travel-template [data-reveal]{opacity:0;transform:translateY(16px);transition:opacity .8s var(--md-ease),transform .8s var(--md-ease);transition-delay:calc(var(--md-i, 0) * 70ms)}.travel-template [data-reveal][data-shown]{opacity:1;transform:none}@keyframes md-rise{0%{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes md-stamp{0%{opacity:0;transform:rotate(-30deg) scale(1.5)}to{opacity:.9;transform:rotate(-14deg) scale(1)}}@media(max-width:1279px){.travel-template{--md-rail: 64px}.travel-template__rail-inner{padding-left:22px}.travel-template__stops a{grid-template-columns:11px}.travel-template__stop-no,.travel-template__rail-count{display:none}.travel-template__stop-label{position:absolute;left:28px;top:50%;z-index:5;padding:4px 10px;border:1px solid var(--md-line-strong);background:var(--md-paper);color:var(--md-fg);white-space:nowrap;opacity:0;pointer-events:none;transform:translate(-4px,-50%);transition:opacity .2s,transform .2s}.travel-template__stops li{padding-bottom:clamp(14px,3vh,28px)}.travel-template__stops li>a{position:relative}.travel-template__stops a:hover .travel-template__stop-label,.travel-template__stops a:focus-visible .travel-template__stop-label{opacity:1;transform:translateY(-50%)}.travel-template__planner-list{grid-template-columns:repeat(2,minmax(0,1fr))}.travel-template__top-note{display:none}}@media(max-width:1080px){.travel-template__hero{grid-template-columns:1fr}.travel-template__panel{height:clamp(380px,58vw,560px)}.travel-template__plan-grid,.travel-template__cost-grid,.travel-template__enquire-grid,.travel-template__faq,.travel-template__promises{grid-template-columns:1fr}.travel-template__receipt,.travel-template__summary{position:static}}@media(max-width:899px){.travel-template{grid-template-columns:minmax(0,1fr)}.travel-template__rail{display:none}.travel-template :is(a, button, input, select, textarea, summary) { scroll-margin-bottom: 96px; }.travel-template__dock{position:sticky;bottom:0;z-index:20;display:block}.travel-template__dock-bar{position:relative;display:flex;align-items:center;gap:10px;padding:10px var(--md-pad);border-top:1px solid var(--md-line-strong);background:var(--md-bg)}.travel-template__dock-progress{position:absolute;left:0;top:-1px;width:100%;height:2px;background:var(--md-accent);transform-origin:left;transform:scaleX(var(--md-progress, 0))}.travel-template__dock-toggle{display:flex;flex:1;align-items:center;justify-content:space-between;gap:12px;min-width:0;min-height:44px;padding:0 4px;border:0;background:transparent;text-align:left;cursor:pointer}.travel-template__dock-label{display:flex;flex-direction:column;min-width:0;font-family:var(--md-serif);font-size:18px;line-height:1.15}.travel-template__dock-label span{font-family:var(--md-mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--md-muted)}.travel-template__drawer{position:absolute;left:0;right:0;bottom:100%;max-height:70vh;overflow-y:auto;padding:18px var(--md-pad) 10px;border-top:1px solid var(--md-line-strong);background:var(--md-paper);animation:md-drawer .35s var(--md-ease) both}.travel-template__drawer ol{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}.travel-template__drawer a{display:flex;align-items:center;gap:12px;min-height:48px;border-bottom:1px solid var(--md-line);text-decoration:none;font-size:16px}.travel-template__drawer a span{font-family:var(--md-mono);font-size:11px;color:var(--md-muted)}.travel-template__drawer li[data-state=passed] a span,.travel-template__drawer li[data-state=here] a span{color:var(--md-accent-text)}.travel-template__drawer li[data-state=here] a{font-weight:600}.travel-template__top .travel-template__btn{display:none}.travel-template__trip-list{grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr))}}@keyframes md-drawer{0%{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}@media(max-width:720px){.travel-template__top-call{display:none}.travel-template__search{grid-template-columns:1fr}.travel-template__search label{border-right:0;border-bottom:1px solid var(--md-line)}.travel-template__panels{flex-direction:column;flex-wrap:nowrap}.travel-template__panel{flex:none;height:60px;transition:height .6s var(--md-ease)}.travel-template__panel[data-active]{height:340px}.travel-template__panel-button{flex-direction:row;align-items:flex-end}.travel-template__panel:not([data-active]) .travel-template__panel-button{align-items:center;padding:8px 10px}.travel-template__panel:not([data-active]) .travel-template__panel-name{writing-mode:horizontal-tb;transform:none;padding:6px 10px;font-size:18px}.travel-template__panel:not([data-active]) .travel-template__panel-no{order:2;padding:3px 7px}.travel-template__panel-card{grid-template-columns:1fr}.travel-template__levels,.travel-template__budgets{grid-template-columns:1fr!important}.travel-template__cost-form,.travel-template__planner-list,.travel-template__promises ul{grid-template-columns:1fr}.travel-template__planner{display:grid;grid-template-columns:120px 1fr;gap:18px}.travel-template__planner>div{padding-top:0}.travel-template__journal-grid{grid-template-columns:1fr}.travel-template__entries{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--md-line)}.travel-template__entries button{flex:0 0 auto;max-width:220px;border-bottom:0;border-right:1px solid var(--md-line)}.travel-template__entries button[aria-selected=true]{box-shadow:inset 0 -3px 0 var(--md-accent)}.travel-template__postcard{grid-template-columns:1fr}.travel-template__card-left{order:2;border-right:0;border-top:1px solid var(--md-line)}.travel-template__a{padding:0 0 20px 56px}.travel-template__legal span:last-child{margin-left:0}.travel-template__drawer ol{grid-template-columns:1fr}}@media(max-width:420px){.travel-template__planner{grid-template-columns:1fr}.travel-template__step-nav .travel-template__btn{padding:0 14px}}@media(prefers-reduced-motion:reduce){.travel-template *,.travel-template *:before,.travel-template *:after{animation-duration:.01ms!important;animation-delay:0ms!important;transition-duration:.01ms!important;transition-delay:0ms!important}.travel-template [data-reveal]{opacity:1;transform:none}}@media(forced-colors:active){.travel-template__chip[aria-pressed=true],.travel-template__day-tabs button[aria-selected=true],.travel-template__entries button[aria-selected=true]{outline:2px solid CanvasText}.travel-template i[data-v]{forced-color-adjust:none;background:CanvasText}}\`;

/**
 * TravelAgencyTemplate — a whole site for an independent travel agency, with
 * sections made only for it: a thin top line and a route rail down the left
 * edge whose stops fill in as you scroll (a bottom bar with a slide-up list of
 * stops on phones), a hero of tall destination photos that widen to show the
 * best months, trip length and starting price, beside a Where, When, Who
 * search, trip style filters and trip cards, a day-by-day plan with a drawn
 * route and a day stepper, a 12-month best-time grid, a trip cost builder,
 * the planners, a traveller journal, booking protections in plain words,
 * questions and answers, a step-by-step enquiry with a live summary, and a
 * postcard footer with today's postmark. Change the words and photos right
 * here. Light or dark theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Newsreader, Schibsted Grotesk and Spline Sans Mono from Google Fonts
 * (set fonts={false} to load your own).
 */

const PHOTO = {
  kyoto: '1493976040374-85c8e12f0c0e',
  amalfi: '1516483638261-f4dbaf036963',
  patagonia: '1501785888041-af3ef285b470',
  marrakech: '1597212618440-806262de4f6b',
  iceland: '1504829857797-ddff29c27927',
  peru: '1526392060635-9d6019884377',
  kyotoTrip: '1528360983277-13d401cdc186',
  amalfiTrip: '1498503182468-3b51cbb6cb24',
  patagoniaTrip: '1478827387698-1527781a4887',
  marrakechTrip: '1489749798305-4fea3ae63d43',
  icelandTrip: '1476610182048-b716b8518aae',
  peruTrip: '1587595431973-160d0d94add1',
  ines: '1494790108377-be9c29b29330',
  tomas: '1507003211169-0a1dd7228f2d',
  elise: '1438761681033-6461ffad8d80',
  arlo: '1472099645785-5658abf4ff4e',
};

/** One Unsplash photo at a given width (and an optional height for a fixed crop). */
function photo(id, w, h, faces = false) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop\${faces ? '&crop=faces' : ''}&q=76&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;
}

const PHONE = '+1 (604) 555-0176';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;
const ZONE = 'America/Vancouver';
const ADDRESS = ['12 Chart House Lane', 'Gastown, Vancouver', 'BC V6B 1A1, Canada'];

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
const MON = MONTHS.map((m) => m.slice(0, 3));

const STOPS = [
  { id: 'md-top', label: 'Start' },
  { id: 'md-trips', label: 'Trips' },
  { id: 'md-plan', label: 'Day by day' },
  { id: 'md-when', label: 'When to go' },
  { id: 'md-cost', label: 'Cost' },
  { id: 'md-planners', label: 'Planners' },
  { id: 'md-journal', label: 'Journal' },
  { id: 'md-questions', label: 'Questions' },
  { id: 'md-enquire', label: 'Enquire' },
];

const DESTINATIONS = [
  {
    id: 'kyoto',
    place: 'Kyoto',
    country: 'Japan',
    photo: PHOTO.kyoto,
    coords: '35.01° N · 135.77° E',
    season: [0, 1, 2, 2, 1, 0, 0, 0, 1, 2, 2, 1],
  },
  {
    id: 'amalfi',
    place: 'Amalfi Coast',
    country: 'Italy',
    photo: PHOTO.amalfi,
    coords: '40.63° N · 14.60° E',
    season: [0, 0, 1, 2, 2, 1, 0, 0, 2, 2, 1, 0],
  },
  {
    id: 'patagonia',
    place: 'Patagonia',
    country: 'Chile',
    photo: PHOTO.patagonia,
    coords: '50.94° S · 73.41° W',
    season: [2, 2, 2, 1, 0, 0, 0, 0, 0, 1, 2, 2],
  },
  {
    id: 'marrakech',
    place: 'Marrakech & Atlas',
    country: 'Morocco',
    photo: PHOTO.marrakech,
    coords: '31.63° N · 7.99° W',
    season: [1, 1, 2, 2, 1, 0, 0, 0, 1, 2, 2, 1],
  },
  {
    id: 'iceland',
    place: 'Ring Road',
    country: 'Iceland',
    photo: PHOTO.iceland,
    coords: '64.96° N · 19.02° W',
    season: [1, 1, 1, 0, 1, 2, 2, 2, 1, 0, 0, 1],
  },
  {
    id: 'peru',
    place: 'Sacred Valley',
    country: 'Peru',
    photo: PHOTO.peru,
    coords: '13.33° S · 72.08° W',
    season: [0, 0, 0, 1, 2, 2, 2, 2, 2, 1, 0, 0],
  },
];

const TRIP_STYLES = [
  { key: 'all', label: 'All trips' },
  { key: 'slow', label: 'Slow & easy' },
  { key: 'wild', label: 'Wild places' },
  { key: 'food', label: 'Food & wine' },
  { key: 'culture', label: 'Culture' },
  { key: 'family', label: 'With children' },
];

const TRIPS = [
  {
    id: 'kyoto-slow',
    dest: 'kyoto',
    title: 'Temples, tea and the old roads',
    styles: ['slow', 'culture', 'food'],
    days: 10,
    from: 5240,
    pace: 'Easy',
    photo: PHOTO.kyotoTrip,
    summary:
      'Tokyo to Kyoto by rail, two nights in a mountain inn on the Kumano Kodo, and a morning with a tea master.',
    route: [
      ['Tokyo', 86, 24],
      ['Hakone', 70, 38],
      ['Kyoto', 46, 44],
      ['Kumano', 40, 86],
      ['Nara', 60, 64],
      ['Osaka', 20, 58],
    ],
    plan: [
      {
        days: '1–2',
        stop: 0,
        title: 'Arrive in Tokyo',
        text: 'A driver meets you off the plane. Your first evening is a walk through Yanaka with a local writer.',
        stay: 'Hotel in Ueno Park',
      },
      {
        days: '3',
        stop: 1,
        title: 'Lake Ashi and the hot springs',
        text: 'The slow train into the hills, a cedar-lined path to the shrine and an evening in your own onsen.',
        stay: 'Ryokan above the lake',
      },
      {
        days: '4–6',
        stop: 2,
        title: 'Three unhurried days in Kyoto',
        text: 'Gardens before the crowds, a tea ceremony in a private house and a night out in Pontocho.',
        stay: 'Machiya townhouse',
      },
      {
        days: '7–8',
        stop: 3,
        title: 'Walking the Kumano Kodo',
        text: 'Two half-day stages of the old pilgrim road. Your bags go ahead to the next inn.',
        stay: 'Family-run minshuku',
      },
      {
        days: '9',
        stop: 4,
        title: 'Deer park and the great hall',
        text: 'Nara early, then lunch with a sake brewer whose family has made it for nine generations.',
        stay: 'Kyoto townhouse',
      },
      {
        days: '10',
        stop: 5,
        title: 'Home from Osaka',
        text: 'A late check-out and a car to Kansai airport, timed to your flight.',
        stay: 'Flight home',
      },
    ],
  },
  {
    id: 'amalfi-food',
    dest: 'amalfi',
    title: 'Lemon groves and long lunches',
    styles: ['food', 'slow', 'family'],
    days: 8,
    from: 4380,
    pace: 'Easy',
    photo: PHOTO.amalfiTrip,
    summary: 'Naples, the coast road and Capri by boat, with a cooking class in a farmhouse above Ravello.',
    route: [
      ['Naples', 30, 26],
      ['Pompeii', 48, 40],
      ['Sorrento', 40, 58],
      ['Capri', 26, 78],
      ['Ravello', 66, 60],
      ['Positano', 54, 72],
    ],
    plan: [
      {
        days: '1',
        stop: 0,
        title: 'Pizza in Naples',
        text: 'Land, check in and eat at a family pizzeria your planner has known for fifteen years.',
        stay: 'Palazzo near the old port',
      },
      {
        days: '2',
        stop: 1,
        title: 'Pompeii with an archaeologist',
        text: 'A small-group walk with someone who digs there, then on to the coast by car.',
        stay: 'Villa in Sorrento',
      },
      {
        days: '3–4',
        stop: 2,
        title: 'Sorrento, slowly',
        text: 'Mornings free. One afternoon at a lemon farm, picking and pressing your own limoncello.',
        stay: 'Villa in Sorrento',
      },
      {
        days: '5',
        stop: 3,
        title: 'Capri by private boat',
        text: 'Round the island at your pace, a swim at the green grotto and lunch on the harbour.',
        stay: 'Villa in Sorrento',
      },
      {
        days: '6–7',
        stop: 4,
        title: 'Cooking above Ravello',
        text: 'Market in the morning, a kitchen on a terrace by noon, and the gardens of Villa Cimbrone.',
        stay: 'Farmhouse inn',
      },
      {
        days: '8',
        stop: 5,
        title: 'Positano and home',
        text: 'A last coffee on the beach, then a driver to Naples for your flight.',
        stay: 'Flight home',
      },
    ],
  },
  {
    id: 'patagonia-wild',
    dest: 'patagonia',
    title: 'Towers, ice fields and the wind',
    styles: ['wild'],
    days: 11,
    from: 6890,
    pace: 'Active',
    photo: PHOTO.patagoniaTrip,
    summary:
      'Torres del Paine on foot with a naturalist guide, then the ice fields by boat and a night at an estancia.',
    route: [
      ['Santiago', 40, 14],
      ['Punta Arenas', 58, 82],
      ['Puerto Natales', 46, 66],
      ['Torres del Paine', 34, 52],
      ['Grey Glacier', 22, 46],
      ['Estancia', 62, 58],
    ],
    plan: [
      {
        days: '1',
        stop: 0,
        title: 'Santiago',
        text: 'A gentle first day: the market, a wine bar in Lastarria and an early night.',
        stay: 'Townhouse hotel',
      },
      {
        days: '2',
        stop: 1,
        title: 'Fly to the south',
        text: 'Three hours to the end of the continent, then a drive along the Strait of Magellan.',
        stay: 'Harbour hotel',
      },
      {
        days: '3',
        stop: 2,
        title: 'Puerto Natales',
        text: 'Gear check with your guide and a short walk to stretch your legs above the fjord.',
        stay: 'Lodge on the water',
      },
      {
        days: '4–7',
        stop: 3,
        title: 'Inside Torres del Paine',
        text: 'Four days of walks chosen to the weather, from the base of the towers to the French Valley.',
        stay: 'Park lodge',
      },
      {
        days: '8–9',
        stop: 4,
        title: 'Grey Glacier by boat',
        text: 'Cross the lake to the ice face, then kayak among the bergs if the wind allows.',
        stay: 'Park lodge',
      },
      {
        days: '10–11',
        stop: 5,
        title: 'An estancia, then home',
        text: 'Ride with the gauchos, lamb on the fire, and a transfer to your flight.',
        stay: 'Working ranch',
      },
    ],
  },
  {
    id: 'marrakech-culture',
    dest: 'marrakech',
    title: 'Riads, souks and the High Atlas',
    styles: ['culture', 'food', 'family'],
    days: 7,
    from: 2960,
    pace: 'Steady',
    photo: PHOTO.marrakechTrip,
    summary: 'The medina with a historian, two nights in a Berber valley, and the desert at Agafay under the stars.',
    route: [
      ['Marrakech', 44, 30],
      ['Ourika', 58, 52],
      ['Imlil', 46, 70],
      ['Agafay', 26, 48],
      ['Essaouira', 12, 22],
    ],
    plan: [
      {
        days: '1–2',
        stop: 0,
        title: 'Into the medina',
        text: 'A historian takes you through the souks, then dinner on a rooftop as the call to prayer starts.',
        stay: 'Riad off the main square',
      },
      {
        days: '3',
        stop: 1,
        title: 'The Ourika valley',
        text: 'Saffron fields and a lunch of tagine in a village house, cooked with the family.',
        stay: 'Mountain guesthouse',
      },
      {
        days: '4',
        stop: 2,
        title: 'Walk the High Atlas',
        text: 'A half-day trail with a mule for the bags and views of Toubkal if the sky is clear.',
        stay: 'Kasbah in Imlil',
      },
      {
        days: '5',
        stop: 3,
        title: 'Agafay at night',
        text: 'The stone desert an hour from the city. Camels, a fire and more stars than you expect.',
        stay: 'Desert camp',
      },
      {
        days: '6–7',
        stop: 4,
        title: 'Essaouira and home',
        text: 'Sea air, the fish market and a slow afternoon on the ramparts before your flight.',
        stay: 'Seafront riad',
      },
    ],
  },
  {
    id: 'iceland-wild',
    dest: 'iceland',
    title: 'The Ring Road, at your own pace',
    styles: ['wild', 'family'],
    days: 9,
    from: 4720,
    pace: 'Steady',
    photo: PHOTO.icelandTrip,
    summary: 'A self-drive loop with a planner on call, glacier walks, black beaches and two nights in the north.',
    route: [
      ['Reykjavík', 22, 58],
      ['Golden Circle', 34, 50],
      ['Vík', 46, 82],
      ['Jökulsárlón', 70, 74],
      ['Mývatn', 64, 26],
      ['Snæfellsnes', 12, 40],
    ],
    plan: [
      {
        days: '1',
        stop: 0,
        title: 'Reykjavík',
        text: 'Collect your car at the airport, then a soak in a geothermal lagoon on the way into town.',
        stay: 'Harbour apartment',
      },
      {
        days: '2',
        stop: 1,
        title: 'The Golden Circle',
        text: 'Geysers, the rift valley and a waterfall, timed to miss the coaches.',
        stay: 'Farm hotel',
      },
      {
        days: '3–4',
        stop: 2,
        title: 'The south coast',
        text: 'Black sand at Reynisfjara and a guided walk on a glacier tongue, crampons supplied.',
        stay: 'Guesthouse in Vík',
      },
      {
        days: '5',
        stop: 3,
        title: 'The ice lagoon',
        text: 'Icebergs drift past to the sea. A boat trip if you want one, or just a flask and a bench.',
        stay: 'Lodge by the lagoon',
      },
      {
        days: '6–7',
        stop: 4,
        title: 'Two days in the north',
        text: 'Lava fields, hot pools and a whale boat out of Húsavík.',
        stay: 'Lakeside hotel',
      },
      {
        days: '8–9',
        stop: 5,
        title: 'Snæfellsnes and home',
        text: 'The peninsula on the way back, then a last night in town before your flight.',
        stay: 'Harbour apartment',
      },
    ],
  },
  {
    id: 'peru-culture',
    dest: 'peru',
    title: 'Machu Picchu, the long way round',
    styles: ['culture', 'wild'],
    days: 12,
    from: 5980,
    pace: 'Active',
    photo: PHOTO.peruTrip,
    summary: 'Lima for the food, a slow climb to altitude in the Sacred Valley, and Machu Picchu at first light.',
    route: [
      ['Lima', 14, 40],
      ['Cusco', 62, 62],
      ['Pisac', 70, 48],
      ['Ollantaytambo', 52, 42],
      ['Machu Picchu', 40, 30],
      ['Lake Titicaca', 84, 84],
    ],
    plan: [
      {
        days: '1–2',
        stop: 0,
        title: 'Lima, for the food',
        text: 'A market tour and ceviche with a chef, then a quiet evening by the cliffs in Barranco.',
        stay: 'Hotel in Barranco',
      },
      {
        days: '3–4',
        stop: 1,
        title: 'Cusco, slowly',
        text: 'Two easy days to get used to the altitude, with a walk through San Blas.',
        stay: 'Colonial house hotel',
      },
      {
        days: '5',
        stop: 2,
        title: 'Pisac market',
        text: 'Weavers, terraces and a lunch of corn and trout from the river.',
        stay: 'Valley hacienda',
      },
      {
        days: '6–7',
        stop: 3,
        title: 'Ollantaytambo',
        text: 'A living Inca town. Walk the terraces with a guide, then a free day to rest.',
        stay: 'Valley hacienda',
      },
      {
        days: '8–9',
        stop: 4,
        title: 'Machu Picchu at first light',
        text: 'The train into the cloud forest and an early entry before the day visitors arrive.',
        stay: 'Lodge in Aguas Calientes',
      },
      {
        days: '10–12',
        stop: 5,
        title: 'Lake Titicaca and home',
        text: 'The floating islands, a night with a family on Taquile, then a flight via Lima.',
        stay: 'Lakeside lodge',
      },
    ],
  },
];

const LEVELS = [
  { key: 'comfort', label: 'Comfort', note: 'Well-run hotels in good spots', factor: 1 },
  { key: 'boutique', label: 'Boutique', note: 'Small places with character', factor: 1.28 },
  { key: 'signature', label: 'Signature', note: 'The best room in the best house', factor: 1.7 },
];

const EXTRAS = [
  { key: 'transfers', label: 'Private transfers throughout', price: 340, per: 'group' },
  { key: 'guide', label: 'A private guide on walking days', price: 420, per: 'group' },
  { key: 'class', label: 'A cooking or craft class', price: 140, per: 'person' },
  { key: 'flights', label: 'We book your flights too', price: 0, per: 'group' },
];

const PLANNERS = [
  {
    key: 'ines',
    name: 'Inês Carvalho',
    role: 'Southern Europe and Morocco',
    base: 'Lisbon',
    years: 14,
    countries: 52,
    langs: 'Portuguese, Italian, French',
    photo: PHOTO.ines,
    line: 'Knows which terrace in Ravello is quiet at lunch, and why.',
  },
  {
    key: 'tomas',
    name: 'Tomás Reyes',
    role: 'South America',
    base: 'Vancouver',
    years: 11,
    countries: 31,
    langs: 'Spanish, Quechua basics',
    photo: PHOTO.tomas,
    line: 'Has walked the Paine circuit nine times, in every kind of weather.',
  },
  {
    key: 'elise',
    name: 'Elise Moreau',
    role: 'Japan and East Asia',
    base: 'Vancouver',
    years: 9,
    countries: 27,
    langs: 'Japanese, French',
    photo: PHOTO.elise,
    line: 'Lived in Kyoto for four years. Still gets letters from her landlady.',
  },
  {
    key: 'arlo',
    name: 'Arlo Brennan',
    role: 'The far north',
    base: 'Reykjavík',
    years: 7,
    countries: 23,
    langs: 'Icelandic, Norwegian',
    photo: PHOTO.arlo,
    line: 'Plans every route around the weather, and will call you if it turns.',
  },
];

const JOURNAL = [
  {
    trip: 'Temples, tea and the old roads',
    when: 'November 2026',
    name: 'Hannah & Theo',
    from: 'Toronto',
    rating: 5,
    text: 'We asked for slow and Elise took us at our word. The two nights on the Kumano Kodo were the best of our marriage, and the inn kept our boots dry by the fire without being asked. Every train was waiting where the plan said it would be.',
  },
  {
    trip: 'Lemon groves and long lunches',
    when: 'September 2026',
    name: 'The Okafor family',
    from: 'Calgary',
    rating: 5,
    text: 'Travelling with three children under ten is usually a project. This felt like a holiday. The boat day on Capri had a swim stop for the kids every hour, and the cooking class let them make their own pasta and eat all of it.',
  },
  {
    trip: 'Towers, ice fields and the wind',
    when: 'February 2026',
    name: 'Marcus Lee',
    from: 'Seattle',
    rating: 5,
    text: 'The wind on day five closed the pass. By breakfast Tomás had a new route, a new lodge and a boat to the glacier booked instead. I only found out how much he had moved when I read the updated plan on my phone.',
  },
  {
    trip: 'Riads, souks and the High Atlas',
    when: 'April 2026',
    name: 'Sofia Brandt',
    from: 'Victoria',
    rating: 4,
    text: 'The historian in the medina was worth the trip on his own. The desert camp was colder than I expected in April, so pack a jumper, but the blankets were thick and the dinner was the best I had in Morocco.',
  },
  {
    trip: 'The Ring Road, at your own pace',
    when: 'July 2026',
    name: 'Ellie & Sam',
    from: 'Portland',
    rating: 5,
    text: 'We drove it ourselves, but never felt alone. A text every morning with the weather and the road, and a call the one day a bridge closed. The farm hotel on night two had lamb soup we still talk about.',
  },
];

const PROMISES = [
  {
    title: 'Your money is held safely',
    text: 'Everything you pay sits in a client trust account until your trip starts, so it is never used to run the business.',
  },
  {
    title: 'A person to call, day or night',
    text: 'Your planner, or one of the team, answers within ten minutes, wherever you are and whatever the time at home.',
  },
  {
    title: 'Free changes up to 60 days out',
    text: 'Move dates, swap a hotel or add a night with no fee from us. You only pay any difference in price.',
  },
  {
    title: 'Rail first, where it works',
    text: 'We route by train before we route by plane, and we tell you the carbon of every flight we book.',
  },
];

const FAQ = [
  {
    q: 'How far ahead should we plan?',
    a: 'Six to nine months for peak seasons like cherry blossom in Japan or summer in Italy. Three months is often enough the rest of the year, and we have planned good trips in three weeks.',
  },
  {
    q: 'Do you book flights?',
    a: 'Yes, if you want us to. We will find the best routing and seats and add them to your plan. Many travellers use their own points, and we work around those too.',
  },
  {
    q: 'Are these trips fixed?',
    a: 'No. Every trip on this page is a starting point. Your planner changes the order, the pace and the places to fit you, and the price moves with it.',
  },
  {
    q: 'What does the deposit cover?',
    a: 'The deposit holds your rooms and guides. It is 20% of the trip price, and the balance is due 60 days before you travel.',
  },
  {
    q: 'What if something goes wrong while we are away?',
    a: 'You call one number. Your planner, or whoever is on duty, fixes it from our end: a new room, a new driver, a new route. You do not need to call anyone else.',
  },
  {
    q: 'Do you plan honeymoons and big birthdays?',
    a: 'Often. Tell us what the trip is for and we will plan around it, from a quiet table on the night itself to a private guide for the whole family.',
  },
];

const BUDGETS = [
  { key: 'b1', label: 'Under 3,000' },
  { key: 'b2', label: '3,000 to 5,000' },
  { key: 'b3', label: '5,000 to 8,000' },
  { key: 'b4', label: 'Over 8,000' },
];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Schibsted+Grotesk:wght@400;500;600&family=Spline+Sans+Mono:wght@400;500&display=swap';

function useFonts(on) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

function luminance(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1] ?? '', 16);
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

/** Pick whichever of near-black ink and white reads better on the accent. */
function textOn(hex) {
  const l = luminance(hex);
  if (l === null) return '#ffffff';
  const ink = 0.0094;
  return (l + 0.05) / (ink + 0.05) >= 1.05 / (l + 0.05) ? '#121618' : '#ffffff';
}

/** "a", "a and b", "a, b and c" */
function listJoin(items) {
  const list = items.filter(Boolean);
  return list.length < 2 ? (list[0] ?? '') : \`\${list.slice(0, -1).join(', ')} and \${list[list.length - 1]}\`;
}

function group(n) {
  return Math.round(n).toLocaleString('en-US');
}

/** Today's date in the agency's own time zone, known only once the page runs. */
function useToday() {
  const [today, setToday] = useState(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat('en-US', {
        day: '2-digit',
        month: 'numeric',
        year: 'numeric',
        timeZone: ZONE,
      }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t)?.value ?? '';
      const month0 = Number(get('month')) - 1;
      setToday({ day: get('day'), month: MON[month0]?.toUpperCase() ?? '', year: get('year'), month0 });
    };
    const first = requestAnimationFrame(read);
    const id = window.setInterval(read, 60000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  return today;
}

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
      { root: scrollContainer?.current ?? null, threshold: 0.08 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/**
 * Tracks which stop on the route rail you are at. Sets --md-progress (0 to 1)
 * and --md-view (the visible height in px) on the root, and reports the stop.
 */
function useRoute(root, scrollContainer, onStop) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target = scrollContainer?.current ?? window;
    const sections = STOPS.map((s) => el.querySelector(\`#\${s.id}\`));
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const box = target instanceof HTMLElement ? target.getBoundingClientRect() : null;
      const top = box ? box.top : 0;
      const height = box ? box.height : window.innerHeight;
      const scrollTop = target instanceof HTMLElement ? target.scrollTop : window.scrollY;
      const scrollMax =
        target instanceof HTMLElement
          ? target.scrollHeight - target.clientHeight
          : document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty('--md-view', \`\${Math.round(height)}px\`);
      el.style.setProperty(
        '--md-progress',
        scrollMax > 0 ? Math.min(1, Math.max(0, scrollTop / scrollMax)).toFixed(4) : '0',
      );
      let stop = 0;
      sections.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top - top <= height * 0.4) stop = i;
      });
      if (scrollMax > 0 && scrollTop >= scrollMax - 2) stop = STOPS.length - 1;
      if (stop !== last) {
        last = stop;
        onStop(stop);
      }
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
  }, [root, scrollContainer, onStop]);
}

/** Roving focus for a row of buttons: arrows, Home and End move and pick. */
function roving(e, i, n, pick, refs, vertical = false) {
  let to = -1;
  // A vertical list lies on its side on a phone, so it takes both pairs of arrows.
  const next = e.key === 'ArrowRight' || (vertical && e.key === 'ArrowDown');
  const prev = e.key === 'ArrowLeft' || (vertical && e.key === 'ArrowUp');
  if (next) to = (i + 1) % n;
  else if (prev) to = (i - 1 + n) % n;
  else if (e.key === 'Home') to = 0;
  else if (e.key === 'End') to = n - 1;
  if (to < 0) return;
  e.preventDefault();
  pick(to);
  refs[to]?.focus();
}

/** The agency's mark: a meridian line through a circle. */
function Mark({ size = 22 }) {
  return (
    <svg className="travel-template__mark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 1.75v20.5M12 1.75c-3.2 3-4.6 6.4-4.6 10.25S8.8 19.25 12 22.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function Arrow({ dir = 'right' }) {
  const rotate = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg
      className="travel-template__arrow"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden="true"
      style={{ transform: \`rotate(\${rotate}deg)\` }}
    >
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

function PaceBars({ pace }) {
  const n = pace === 'Easy' ? 1 : pace === 'Steady' ? 2 : 3;
  return (
    <span className="travel-template__pace">
      <span className="travel-template__pace-bars" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <i key={i} data-on={i <= n || undefined} />
        ))}
      </span>
      {pace} pace
    </span>
  );
}

function Stars({ value }) {
  return (
    <span className="travel-template__stars" role="img" aria-label={\`\${value} out of 5\`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" data-on={i <= value || undefined}>
          <path d="M6 .8l1.6 3.4 3.7.4-2.8 2.5.8 3.7L6 8.9 2.7 10.8l.8-3.7L.7 4.6l3.7-.4z" />
        </svg>
      ))}
    </span>
  );
}

/** The day-by-day route, drawn as a line through numbered stops on a chart grid. */
function RouteMap({ trip, at }) {
  const stopIndex = trip.plan[at]?.stop ?? 0;
  const points = trip.route.map(([, x, y]) => \`\${x},\${y}\`).join(' ');
  // How far along the line the current stop is, by distance.
  const lens = [0];
  for (let i = 1; i < trip.route.length; i++) {
    const [, x1, y1] = trip.route[i - 1];
    const [, x2, y2] = trip.route[i];
    lens.push((lens[i - 1] ?? 0) + Math.hypot(x2 - x1, y2 - y1));
  }
  const total = lens[lens.length - 1] || 1;
  const progress = (lens[stopIndex] ?? 0) / total;
  return (
    <svg
      className="travel-template__map"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={\`Route map. Now at \${trip.route[stopIndex]?.[0]}, stop \${stopIndex + 1} of \${trip.route.length}.\`}
    >
      <g className="travel-template__map-grid" aria-hidden="true">
        {[10, 30, 50, 70, 90].map((v) => (
          <g key={v}>
            <line x1={v} y1="2" x2={v} y2="98" />
            <line x1="2" y1={v} x2="98" y2={v} />
          </g>
        ))}
      </g>
      <polyline className="travel-template__map-line" points={points} />
      <polyline
        className="travel-template__map-done"
        points={points}
        pathLength={1}
        style={{ strokeDashoffset: 1 - progress }}
      />
      {trip.route.map(([name, x, y], i) => (
        <g
          key={name}
          className="travel-template__map-stop"
          data-state={i < stopIndex ? 'done' : i === stopIndex ? 'now' : undefined}
          transform={\`translate(\${x} \${y})\`}
        >
          <circle r={i === stopIndex ? 2.6 : 1.7} />
          <text x={x > 70 ? -3.6 : 3.6} y="1.2" textAnchor={x > 70 ? 'end' : 'start'}>
            {String(i + 1).padStart(2, '0')} {name}
          </text>
        </g>
      ))}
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

/** @param {Record<string, any>} props */
export default function TravelAgencyTemplate({
  brand = 'Meridian',
  email = '',
  theme = 'light',
  accent = '#1E6B66',
  decoration = 'default',
  currency = '$',
  fonts = true,
  scrollContainer = undefined,
  onSubmit,
  className = '',
}) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`plan@\${handle}.example\`;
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

  const panelRefs = useRef([]);
  const dayRefs = useRef([]);
  const monthRefs = useRef([]);
  const entryRefs = useRef([]);
  const drawerButton = useRef(null);
  const drawerFirst = useRef(null);

  const [stop, setStop] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const [dest, setDest] = useState(0);
  const [where, setWhere] = useState('any');
  const [whenMonth, setWhenMonth] = useState('any');
  const [who, setWho] = useState('2');
  const [style, setStyle] = useState('all');
  const [destFilter, setDestFilter] = useState('any');
  const [tripId, setTripId] = useState('kyoto-slow');
  const [day, setDay] = useState(0);
  const [month, setMonth] = useState(3);
  const [costTrip, setCostTrip] = useState('amalfi-food');
  const [people, setPeople] = useState(2);
  const [level, setLevel] = useState('boutique');
  const [extras, setExtras] = useState(['transfers']);
  const [entry, setEntry] = useState(0);
  const [faq, setFaq] = useState(0);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    dests: [],
    month: 'Flexible',
    nights: 10,
    adults: 2,
    children: 0,
    budget: 'b2',
    planner: 'any',
    name: '',
    email: '',
    note: '',
  });
  const [sent, setSent] = useState('');
  const [formError, setFormError] = useState('');
  const [posted, setPosted] = useState(false);
  const [postNote, setPostNote] = useState('');
  const today = useToday();

  useFonts(fonts);
  useReveal(root, scrollContainer);
  const onStop = useCallback((i) => setStop(i), []);
  useRoute(root, scrollContainer, onStop);

  // Start the best-time grid on this month once the page knows the date.
  const seeded = useRef(false);
  useEffect(() => {
    if (today && !seeded.current) {
      seeded.current = true;
      setMonth(today.month0);
    }
  }, [today]);

  // Close the stops drawer with Escape and send focus back to its button.
  useEffect(() => {
    if (!drawer) return;
    drawerFirst.current?.focus();
    const key = (e) => {
      if (e.key === 'Escape') {
        setDrawer(false);
        drawerButton.current?.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [drawer]);

  const goTo = (id) => {
    setDrawer(false);
    const el = root.current?.querySelector(\`#\${id}\`);
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  };

  const money = (n) => \`\${currency}\${group(n)}\`;
  const trip = TRIPS.find((t) => t.id === tripId) ?? TRIPS[0];
  const plan = trip.plan[day] ?? trip.plan[0];
  const shownTrips = TRIPS.filter(
    (t) => (style === 'all' || t.styles.includes(style)) && (destFilter === 'any' || t.dest === destFilter),
  );
  const searchCount = TRIPS.filter(
    (t) =>
      (where === 'any' || t.dest === where) &&
      (whenMonth === 'any' || (DESTINATIONS.find((d) => d.id === t.dest)?.season[Number(whenMonth)] ?? 0) > 0),
  ).length;

  const pickTrip = (id, scroll = true) => {
    setTripId(id);
    setDay(0);
    if (scroll) goTo('md-plan');
  };

  const search = (e) => {
    e.preventDefault();
    setDestFilter(where);
    setStyle('all');
    const n = Number(who);
    setForm((f) => ({
      ...f,
      dests: where === 'any' ? f.dests : [where],
      month: whenMonth === 'any' ? f.month : (MONTHS[Number(whenMonth)] ?? f.month),
      adults: Math.max(1, Math.min(n, 8)),
    }));
    if (whenMonth !== 'any') setMonth(Number(whenMonth));
    goTo('md-trips');
  };

  // Trip cost: per person at the chosen level, more for one traveller, plus extras.
  const costT = TRIPS.find((t) => t.id === costTrip) ?? TRIPS[0];
  const lvl = LEVELS.find((l) => l.key === level) ?? LEVELS[0];
  const perPerson = Math.round(costT.from * lvl.factor * (people === 1 ? 1.35 : 1));
  const extrasTotal = EXTRAS.filter((x) => extras.includes(x.key)).reduce(
    (sum, x) => sum + (x.per === 'person' ? x.price * people : x.price),
    0,
  );
  const tripTotal = perPerson * people + extrasTotal;
  const deposit = tripTotal * 0.2;

  const priceTrip = (id) => {
    setCostTrip(id);
    goTo('md-cost');
  };

  const planWith = (key) => {
    setForm((f) => ({ ...f, planner: key }));
    setStep(4);
    setSent('');
    goTo('md-enquire');
  };

  const toggleDest = (id) =>
    setForm((f) => ({ ...f, dests: f.dests.includes(id) ? f.dests.filter((d) => d !== id) : [...f.dests, id] }));
  const budgetLabel = BUDGETS.find((b) => b.key === form.budget)?.label ?? '';
  const plannerName =
    form.planner === 'any' ? 'First free planner' : (PLANNERS.find((p) => p.key === form.planner)?.name ?? '');
  const destNames = form.dests.length
    ? listJoin(form.dests.map((d) => DESTINATIONS.find((x) => x.id === d)?.place))
    : 'Not sure yet';
  const stepNames = ['Where', 'When', 'Who', 'Budget', 'You'];

  const submit = (e) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
      return;
    }
    if (!form.name.trim()) {
      setFormError('Add your name so your planner knows who to write to.');
      return;
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email.trim())) {
      setFormError('Add an email address we can reply to, like name@example.com.');
      return;
    }
    setFormError('');
    const ref = \`MRD-\${String(1000 + ((form.name.length * 97 + form.email.length * 31 + form.nights * 7) % 9000)).padStart(4, '0')}\`;
    const text = \`Thank you, \${form.name.trim().split(' ')[0]}. Your enquiry \${ref} is with \${form.planner === 'any' ? 'the team' : plannerName}, who will write to you within one working day.\`;
    const chosen = {
      name: form.name.trim(),
      email: form.email.trim(),
      note: form.note,
      destinations: destNames,
      month: form.month,
      nights: String(form.nights),
      adults: String(form.adults),
      children: String(form.children),
      budget: budgetLabel,
      planner: plannerName,
      reference: ref,
    };
    // Every step is kept in state, so nothing is read from the last step's fields.
    void deliver('enquiry', e.currentTarget, chosen, () => setSent(text));
  };

  const post = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const mail = String(data.get('from') ?? '').trim();
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(mail)) {
      setPostNote('Add your email address so we can write back.');
      return;
    }
    void deliver('postcard', e.currentTarget, {}, () => {
      setPosted(true);
      setPostNote('Your postcard is on its way. A planner will reply from the desk today.');
    });
  };

  const style2 = {
    ['--md-accent']: \`var(--cg-accent, \${accent})\`,
    ['--md-on-accent']: \`var(--cg-on-accent, \${textOn(accent)})\`,
    ['--cg-decoration']: decoration === 'none' ? 'none' : undefined,
  };

  const d = DESTINATIONS[dest];
  const destTrip = TRIPS.find((t) => t.dest === d.id);
  const bestMonths = d.season.map((v, i) => (v === 2 ? MON[i] : '')).filter(Boolean);
  const entryNow = JOURNAL[entry];
  const year = today?.year ?? '2026';

  return (
    <div ref={root} className={\`travel-template \${className}\`} data-theme={theme} style={style2}>
      <style>{STYLES}</style>
      {/* ── Route rail (desktop navigation) ─────────────────── */}
      <aside className="travel-template__rail">
        <div className="travel-template__rail-inner">
          <nav aria-label="Sections">
            <ol className="travel-template__stops">
              {STOPS.map((s, i) => (
                <li key={s.id} data-state={i < stop ? 'passed' : i === stop ? 'here' : undefined}>
                  <a
                    href={\`#\${s.id}\`}
                    aria-current={i === stop ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(s.id);
                    }}
                  >
                    <span className="travel-template__stop-dot" aria-hidden="true" />
                    <span className="travel-template__stop-no" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="travel-template__stop-label">{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <p className="travel-template__rail-count" aria-hidden="true">
            Stop {stop + 1} / {STOPS.length}
          </p>
        </div>
      </aside>

      <div className="travel-template__main">
        {/* ── Top line ───────────────────────────────────────── */}
        <header className="travel-template__top">
          <a className="travel-template__brand" href="#md-top" onClick={(e) => (e.preventDefault(), goTo('md-top'))}>
            <Mark />
            <span>{brand}</span>
          </a>
          <p className="travel-template__top-note">Independent travel planners since 2009</p>
          <a className="travel-template__top-call" href={TEL}>
            {PHONE}
          </a>
          <button
            type="button"
            className="travel-template__btn travel-template__btn--solid"
            onClick={() => goTo('md-enquire')}
          >
            Plan a trip
          </button>
        </header>

        {/* ── Hero: destination panels + search ─────────────── */}
        <section id="md-top" className="travel-template__hero" aria-labelledby="md-hero-title">
          <div className="travel-template__hero-copy">
            <p className="travel-template__eyebrow">Small, private journeys, planned by hand</p>
            <h1 id="md-hero-title" className="travel-template__hero-title">
              Go somewhere <em>properly</em>, with people who have been.
            </h1>
            <p className="travel-template__lede">
              Every trip is planned by one person who knows the place well, then changed until it fits you. No coaches,
              no rush, and one number to call while you are away.
            </p>
            <form className="travel-template__search" onSubmit={search} aria-label="Find a trip">
              <label>
                <span>Where</span>
                <select value={where} onChange={(e) => setWhere(e.target.value)}>
                  <option value="any">Anywhere</option>
                  {DESTINATIONS.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.place}, {x.country}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>When</span>
                <select value={whenMonth} onChange={(e) => setWhenMonth(e.target.value)}>
                  <option value="any">Any month</option>
                  {MONTHS.map((m, i) => (
                    <option key={m} value={String(i)}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Who</span>
                <select value={who} onChange={(e) => setWho(e.target.value)}>
                  {['1', '2', '3', '4', '5', '6'].map((n) => (
                    <option key={n} value={n}>
                      {n === '1' ? 'Just me' : \`\${n} people\`}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="travel-template__btn travel-template__btn--solid">
                Find trips <Arrow />
              </button>
              <p className="travel-template__search-count" aria-live="polite">
                {searchCount === 0
                  ? 'No set trip fits yet. A planner can build one.'
                  : \`\${searchCount} \${searchCount === 1 ? 'trip fits' : 'trips fit'}, all changeable.\`}
              </p>
            </form>
          </div>

          <div className="travel-template__panels" role="group" aria-label="Destinations">
            {DESTINATIONS.map((x, i) => (
              <div
                key={x.id}
                className="travel-template__panel"
                data-active={i === dest || undefined}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setDest(i)}
              >
                <img src={photo(x.photo, 900, 1200)} alt="" loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
                <button
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  type="button"
                  className="travel-template__panel-button"
                  aria-pressed={i === dest}
                  tabIndex={i === dest ? 0 : -1}
                  onClick={() => setDest(i)}
                  onFocus={() => setDest(i)}
                  onKeyDown={(e) => roving(e, i, DESTINATIONS.length, setDest, panelRefs.current)}
                >
                  <span className="travel-template__panel-no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="travel-template__panel-name">
                    {x.place}
                    <span>{x.country}</span>
                  </span>
                </button>
              </div>
            ))}
            <div className="travel-template__panel-card" aria-live="polite">
              <p className="travel-template__coords">{d.coords}</p>
              <p className="travel-template__panel-title">
                {d.place}, {d.country}
              </p>
              <dl>
                <div>
                  <dt>Best months</dt>
                  <dd>{bestMonths.join(', ')}</dd>
                </div>
                {destTrip && (
                  <>
                    <div>
                      <dt>Trip length</dt>
                      <dd>{destTrip.days} days</dd>
                    </div>
                    <div>
                      <dt>From</dt>
                      <dd>{money(destTrip.from)} pp</dd>
                    </div>
                  </>
                )}
              </dl>
              {destTrip && (
                <button type="button" className="travel-template__text-btn" onClick={() => pickTrip(destTrip.id)}>
                  See the day-by-day plan <Arrow />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ── Trips: style filters + cards ───────────────────── */}
        <section
          id="md-trips"
          className="travel-template__section travel-template__trips"
          aria-labelledby="md-trips-title"
        >
          <div className="travel-template__head" data-reveal>
            <p className="travel-template__kicker">Trips</p>
            <h2 id="md-trips-title" className="travel-template__h2">
              Six starting points. <em>Every one gets changed.</em>
            </h2>
          </div>
          <div className="travel-template__filters" data-reveal>
            <div role="group" aria-label="Trip style" className="travel-template__chips">
              {TRIP_STYLES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className="travel-template__chip"
                  aria-pressed={style === s.key}
                  onClick={() => setStyle(s.key)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            {destFilter !== 'any' && (
              <button
                type="button"
                className="travel-template__chip travel-template__chip--clear"
                onClick={() => setDestFilter('any')}
              >
                {DESTINATIONS.find((x) => x.id === destFilter)?.place}
                <span aria-hidden="true">×</span>
                <span className="travel-template__sr">, remove this filter</span>
              </button>
            )}
            <p className="travel-template__count" aria-live="polite">
              {shownTrips.length} of {TRIPS.length} trips
            </p>
          </div>
          {shownTrips.length === 0 ? (
            <p className="travel-template__empty">
              No set trip matches that mix yet.{' '}
              <button type="button" className="travel-template__text-btn" onClick={() => goTo('md-enquire')}>
                Ask a planner to build one <Arrow />
              </button>
            </p>
          ) : (
            <ul className="travel-template__trip-list">
              {shownTrips.map((t, i) => {
                const place = DESTINATIONS.find((x) => x.id === t.dest);
                return (
                  <li key={t.id} className="travel-template__trip" data-reveal style={{ ['--md-i']: i }}>
                    <div className="travel-template__trip-photo">
                      <img src={photo(t.photo, 720, 860)} alt="" loading="lazy" decoding="async" />
                      <span className="travel-template__trip-days">{t.days} days</span>
                    </div>
                    <div className="travel-template__trip-body">
                      <p className="travel-template__trip-where">
                        {place?.place}, {place?.country}
                      </p>
                      <h3 className="travel-template__trip-title">{t.title}</h3>
                      <p className="travel-template__trip-summary">{t.summary}</p>
                      <div className="travel-template__trip-meta">
                        <PaceBars pace={t.pace} />
                        <span>
                          From <strong>{money(t.from)}</strong> pp
                        </span>
                      </div>
                      <div className="travel-template__trip-actions">
                        <button
                          type="button"
                          className="travel-template__btn travel-template__btn--line"
                          onClick={() => pickTrip(t.id)}
                        >
                          Day by day<span className="travel-template__sr">: {t.title}</span>
                        </button>
                        <button type="button" className="travel-template__text-btn" onClick={() => priceTrip(t.id)}>
                          Price it<span className="travel-template__sr">: {t.title}</span> <Arrow />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* ── Day by day: route map + day stepper ───────────── */}
        <section
          id="md-plan"
          className="travel-template__section travel-template__plan"
          aria-labelledby="md-plan-title"
        >
          <div className="travel-template__head travel-template__head--row" data-reveal>
            <div>
              <p className="travel-template__kicker">Day by day</p>
              <h2 id="md-plan-title" className="travel-template__h2">
                {trip.title}
              </h2>
            </div>
            <label className="travel-template__field travel-template__field--inline">
              <span>Trip</span>
              <select value={tripId} onChange={(e) => pickTrip(e.target.value, false)}>
                {TRIPS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {DESTINATIONS.find((x) => x.id === t.dest)?.place}: {t.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="travel-template__plan-grid">
            <div className="travel-template__map-wrap" data-reveal>
              <RouteMap trip={trip} at={day} />
              <p className="travel-template__map-note">
                Not to scale. Your planner sends a real map with the final plan.
              </p>
            </div>
            <div className="travel-template__days" data-reveal>
              <div role="tablist" aria-label="Days" className="travel-template__day-tabs">
                {trip.plan.map((p, i) => (
                  <button
                    key={p.days}
                    ref={(el) => {
                      dayRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={\`md-day-\${i}\`}
                    aria-selected={i === day}
                    aria-controls="md-day-panel"
                    tabIndex={i === day ? 0 : -1}
                    onClick={() => setDay(i)}
                    onKeyDown={(e) => roving(e, i, trip.plan.length, setDay, dayRefs.current)}
                  >
                    <span className="travel-template__sr">{p.days.includes('–') ? 'Days ' : 'Day '}</span>
                    {p.days}
                  </button>
                ))}
              </div>
              <div
                role="tabpanel"
                id="md-day-panel"
                aria-labelledby={\`md-day-\${day}\`}
                className="travel-template__day"
                key={\`\${trip.id}-\${day}\`}
              >
                <p className="travel-template__day-when">
                  {plan.days.includes('–') ? 'Days' : 'Day'} {plan.days} of {trip.days} · {trip.route[plan.stop]?.[0]}
                </p>
                <h3 className="travel-template__day-title">{plan.title}</h3>
                <p className="travel-template__day-text">{plan.text}</p>
                <dl className="travel-template__day-facts">
                  <div>
                    <dt>Sleep</dt>
                    <dd>{plan.stay}</dd>
                  </div>
                  <div>
                    <dt>Pace</dt>
                    <dd>{trip.pace}</dd>
                  </div>
                </dl>
              </div>
              <div className="travel-template__day-nav">
                <button
                  type="button"
                  className="travel-template__icon-btn"
                  onClick={() => setDay(Math.max(0, day - 1))}
                  aria-disabled={day === 0 || undefined}
                  aria-label="Previous day"
                >
                  <Arrow dir="left" />
                </button>
                <span className="travel-template__day-bar" aria-hidden="true">
                  <i style={{ transform: \`scaleX(\${(day + 1) / trip.plan.length})\` }} />
                </span>
                <button
                  type="button"
                  className="travel-template__icon-btn"
                  onClick={() => setDay(Math.min(trip.plan.length - 1, day + 1))}
                  aria-disabled={day === trip.plan.length - 1 || undefined}
                  aria-label="Next day"
                >
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── When to go: 12-month grid ──────────────────────── */}
        <section
          id="md-when"
          className="travel-template__section travel-template__when"
          aria-labelledby="md-when-title"
        >
          <div className="travel-template__head travel-template__head--row" data-reveal>
            <div>
              <p className="travel-template__kicker">When to go</p>
              <h2 id="md-when-title" className="travel-template__h2">
                The right month matters <em>more than the right hotel.</em>
              </h2>
            </div>
            <p className="travel-template__when-key" aria-hidden="true">
              <span>
                <i data-v="2" /> Best
              </span>
              <span>
                <i data-v="1" /> Good
              </span>
              <span>
                <i data-v="0" /> Avoid
              </span>
            </p>
          </div>
          <div className="travel-template__table-wrap" data-reveal>
            <table className="travel-template__table">
              <caption className="travel-template__sr">
                Best months to visit each destination. Pick a month to see where is at its best.
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="travel-template__sr">Destination</span>
                  </th>
                  {MON.map((m, i) => (
                    <th key={m} scope="col" data-picked={i === month || undefined}>
                      <button
                        ref={(el) => {
                          monthRefs.current[i] = el;
                        }}
                        type="button"
                        aria-pressed={i === month}
                        tabIndex={i === month ? 0 : -1}
                        onClick={() => setMonth(i)}
                        onKeyDown={(e) => roving(e, i, 12, setMonth, monthRefs.current)}
                      >
                        {m}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DESTINATIONS.map((x) => (
                  <tr key={x.id}>
                    <th scope="row">
                      {x.place}
                      <span>{x.country}</span>
                    </th>
                    {x.season.map((v, i) => (
                      <td key={i} data-picked={i === month || undefined}>
                        <i data-v={v} aria-hidden="true" />
                        <span className="travel-template__sr">{v === 2 ? 'Best' : v === 1 ? 'Good' : 'Avoid'}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="travel-template__when-say" aria-live="polite">
            <strong>In {MONTHS[month]}:</strong>{' '}
            {(() => {
              const best = DESTINATIONS.filter((x) => x.season[month] === 2).map((x) => x.place);
              const good = DESTINATIONS.filter((x) => x.season[month] === 1).map((x) => x.place);
              if (!best.length && !good.length)
                return 'a quiet month everywhere on this list. Ask us about places further afield.';
              return \`\${best.length ? \`\${listJoin(best)} \${best.length === 1 ? 'is' : 'are'} at \${best.length === 1 ? 'its' : 'their'} best\` : 'nowhere is at its peak'}\${good.length ? \`, and \${listJoin(good)} \${good.length === 1 ? 'is' : 'are'} good\` : ''}.\`;
            })()}
          </p>
        </section>

        {/* ── Cost builder ───────────────────────────────────── */}
        <section
          id="md-cost"
          className="travel-template__section travel-template__cost"
          aria-labelledby="md-cost-title"
        >
          <div className="travel-template__head" data-reveal>
            <p className="travel-template__kicker">Cost</p>
            <h2 id="md-cost-title" className="travel-template__h2">
              A fair price, <em>worked out in front of you.</em>
            </h2>
          </div>
          <div className="travel-template__cost-grid">
            <form
              className="travel-template__cost-form"
              onSubmit={(e) => e.preventDefault()}
              data-reveal
              aria-label="Trip cost builder"
            >
              <label className="travel-template__field">
                <span>Trip</span>
                <select value={costTrip} onChange={(e) => setCostTrip(e.target.value)}>
                  {TRIPS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {DESTINATIONS.find((x) => x.id === t.dest)?.place}: {t.title}, {t.days} days
                    </option>
                  ))}
                </select>
              </label>
              <div className="travel-template__field">
                <span id="md-people-label">Travellers</span>
                <div className="travel-template__stepper" role="group" aria-labelledby="md-people-label">
                  <button
                    type="button"
                    onClick={() => setPeople(Math.max(1, people - 1))}
                    aria-disabled={people === 1 || undefined}
                    aria-label="One fewer traveller"
                  >
                    −
                  </button>
                  <output aria-live="polite">{people}</output>
                  <button
                    type="button"
                    onClick={() => setPeople(Math.min(8, people + 1))}
                    aria-disabled={people === 8 || undefined}
                    aria-label="One more traveller"
                  >
                    +
                  </button>
                </div>
              </div>
              <fieldset className="travel-template__levels">
                <legend>Where you sleep</legend>
                {LEVELS.map((l) => (
                  <label key={l.key} data-on={level === l.key || undefined}>
                    <input
                      type="radio"
                      name="md-level"
                      value={l.key}
                      checked={level === l.key}
                      onChange={() => setLevel(l.key)}
                    />
                    <span className="travel-template__level-name">{l.label}</span>
                    <span className="travel-template__level-note">{l.note}</span>
                  </label>
                ))}
              </fieldset>
              <fieldset className="travel-template__extras">
                <legend>Add to it</legend>
                {EXTRAS.map((x) => (
                  <label key={x.key}>
                    <input
                      type="checkbox"
                      checked={extras.includes(x.key)}
                      onChange={() =>
                        setExtras((list) => (list.includes(x.key) ? list.filter((k) => k !== x.key) : [...list, x.key]))
                      }
                    />
                    <span>{x.label}</span>
                    <span className="travel-template__extra-price">
                      {x.price === 0 ? 'No fee' : \`\${money(x.price)}\${x.per === 'person' ? ' pp' : ''}\`}
                    </span>
                  </label>
                ))}
              </fieldset>
            </form>
            <div className="travel-template__receipt" data-reveal aria-live="polite">
              <p className="travel-template__receipt-head">
                <span>Estimate</span>
                <span>{costT.days} days</span>
              </p>
              <ul>
                <li>
                  <span>
                    {lvl.label} stays, {people} × {money(perPerson)}
                    {people === 1 && <em> (single room)</em>}
                  </span>
                  <span>{money(perPerson * people)}</span>
                </li>
                {EXTRAS.filter((x) => extras.includes(x.key)).map((x) => (
                  <li key={x.key}>
                    <span>{x.label}</span>
                    <span>{x.price === 0 ? 'No fee' : money(x.per === 'person' ? x.price * people : x.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="travel-template__receipt-total">
                <span>Trip total</span>
                <strong>{money(tripTotal)}</strong>
              </p>
              <p className="travel-template__receipt-line">
                <span>Deposit to hold it (20%)</span>
                <span>{money(deposit)}</span>
              </p>
              <p className="travel-template__receipt-fine">
                A guide price, not a quote. Flights are extra. Your planner confirms the final price before you pay
                anything.
              </p>
              <button
                type="button"
                className="travel-template__btn travel-template__btn--solid"
                onClick={() => (
                  setForm((f) => ({ ...f, dests: [costT.dest], adults: people })),
                  setStep(1),
                  goTo('md-enquire')
                )}
              >
                Ask for a quote <Arrow />
              </button>
            </div>
          </div>
        </section>

        {/* ── Planners ───────────────────────────────────────── */}
        <section
          id="md-planners"
          className="travel-template__section travel-template__planners"
          aria-labelledby="md-planners-title"
        >
          <div className="travel-template__head" data-reveal>
            <p className="travel-template__kicker">Planners</p>
            <h2 id="md-planners-title" className="travel-template__h2">
              One person plans your trip, <em>start to finish.</em>
            </h2>
          </div>
          <ul className="travel-template__planner-list">
            {PLANNERS.map((p, i) => (
              <li key={p.key} className="travel-template__planner" data-reveal style={{ ['--md-i']: i }}>
                <img
                  src={photo(p.photo, 480, 600, true)}
                  alt={\`Portrait of \${p.name}\`}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <p className="travel-template__planner-role">{p.role}</p>
                  <h3 className="travel-template__planner-name">{p.name}</h3>
                  <p className="travel-template__planner-line">{p.line}</p>
                  <dl className="travel-template__planner-facts">
                    <div>
                      <dt>Based in</dt>
                      <dd>{p.base}</dd>
                    </div>
                    <div>
                      <dt>Planning</dt>
                      <dd>{p.years} years</dd>
                    </div>
                    <div>
                      <dt>Countries</dt>
                      <dd>{p.countries}</dd>
                    </div>
                    <div>
                      <dt>Speaks</dt>
                      <dd>{p.langs}</dd>
                    </div>
                  </dl>
                  <button type="button" className="travel-template__text-btn" onClick={() => planWith(p.key)}>
                    Plan with {p.name.split(' ')[0]} <Arrow />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Journal: traveller reviews ─────────────────────── */}
        <section
          id="md-journal"
          className="travel-template__section travel-template__journal"
          aria-labelledby="md-journal-title"
        >
          <div className="travel-template__head travel-template__head--row" data-reveal>
            <div>
              <p className="travel-template__kicker">Journal</p>
              <h2 id="md-journal-title" className="travel-template__h2">
                Notes from people <em>just back.</em>
              </h2>
            </div>
            <p className="travel-template__journal-score">
              <strong>4.9</strong>
              <span>from 1,240 travellers, asked a week after they got home</span>
            </p>
          </div>
          <div className="travel-template__journal-grid" data-reveal>
            <div
              role="tablist"
              aria-label="Journal entries"
              aria-orientation="vertical"
              className="travel-template__entries"
            >
              {JOURNAL.map((j, i) => (
                <button
                  key={j.name}
                  ref={(el) => {
                    entryRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={\`md-entry-\${i}\`}
                  aria-selected={i === entry}
                  aria-controls="md-entry-panel"
                  tabIndex={i === entry ? 0 : -1}
                  onClick={() => setEntry(i)}
                  onKeyDown={(e) => roving(e, i, JOURNAL.length, setEntry, entryRefs.current, true)}
                >
                  <span className="travel-template__entry-when">{j.when}</span>
                  <span className="travel-template__entry-trip">{j.trip}</span>
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              id="md-entry-panel"
              aria-labelledby={\`md-entry-\${entry}\`}
              className="travel-template__page"
              key={entry}
            >
              <p className="travel-template__page-head">
                <span>
                  Entry {String(entry + 1).padStart(2, '0')} of {String(JOURNAL.length).padStart(2, '0')}
                </span>
                <Stars value={entryNow.rating} />
              </p>
              <blockquote>
                <p>{entryNow.text}</p>
              </blockquote>
              <p className="travel-template__page-by">
                {entryNow.name}, {entryNow.from}
                <span>{entryNow.trip}</span>
              </p>
            </div>
          </div>
        </section>

        {/* ── Protections ────────────────────────────────────── */}
        <section className="travel-template__section travel-template__promises" aria-labelledby="md-promises-title">
          <h2 id="md-promises-title" className="travel-template__promises-title" data-reveal>
            The small print, <em>in plain words.</em>
          </h2>
          <ul>
            {PROMISES.map((p, i) => (
              <li key={p.title} data-reveal style={{ ['--md-i']: i }}>
                <span className="travel-template__promise-no" aria-hidden="true">
                  §{i + 1}
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Questions ──────────────────────────────────────── */}
        <section
          id="md-questions"
          className="travel-template__section travel-template__faq"
          aria-labelledby="md-faq-title"
        >
          <div className="travel-template__faq-side" data-reveal>
            <p className="travel-template__kicker">Questions</p>
            <h2 id="md-faq-title" className="travel-template__h2">
              Asked before <em>almost every trip.</em>
            </h2>
            <p className="travel-template__faq-ask">
              Something else? Call <a href={TEL}>{PHONE}</a> or write to <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>.
            </p>
          </div>
          <ol className="travel-template__faq-list" data-reveal>
            {FAQ.map((f, i) => (
              <li key={f.q} data-open={i === faq || undefined}>
                <h3>
                  <button
                    type="button"
                    id={\`md-q-\${i}\`}
                    aria-expanded={i === faq}
                    aria-controls={\`md-a-\${i}\`}
                    onClick={() => setFaq(i === faq ? -1 : i)}
                  >
                    <span className="travel-template__q-no" aria-hidden="true">
                      Q{i + 1}
                    </span>
                    <span>{f.q}</span>
                    <span className="travel-template__q-sign" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={\`md-a-\${i}\`}
                  role="region"
                  aria-labelledby={\`md-q-\${i}\`}
                  hidden={i !== faq}
                  className="travel-template__a"
                >
                  <p>{f.a}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Enquiry: step by step with a live summary ──────── */}
        <section
          id="md-enquire"
          className="travel-template__section travel-template__enquire"
          aria-labelledby="md-enquire-title"
        >
          <div className="travel-template__head" data-reveal>
            <p className="travel-template__kicker">Enquire</p>
            <h2 id="md-enquire-title" className="travel-template__h2">
              Five questions, <em>then we start planning.</em>
            </h2>
          </div>
          <div className="travel-template__enquire-grid">
            {sent ? (
              <div className="travel-template__sent" role="status">
                <Mark size={32} />
                <p>{sent}</p>
                <button
                  type="button"
                  className="travel-template__text-btn"
                  onClick={() => {
                    setSent('');
                    setStep(0);
                  }}
                >
                  Start another enquiry <Arrow />
                </button>
              </div>
            ) : (
              <form className="travel-template__steps" onSubmit={submit} noValidate aria-label="Trip enquiry">
                <ol className="travel-template__step-list">
                  {stepNames.map((s, i) => (
                    <li key={s} data-state={i < step ? 'done' : i === step ? 'now' : undefined}>
                      <button type="button" onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined}>
                        <span aria-hidden="true">{i + 1}</span>
                        {s}
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="travel-template__step" key={step}>
                  {step === 0 && (
                    <fieldset>
                      <legend>Where would you like to go?</legend>
                      <p className="travel-template__hint">
                        Pick as many as you like, or none if you are not sure yet.
                      </p>
                      <div className="travel-template__chips">
                        {DESTINATIONS.map((x) => (
                          <button
                            key={x.id}
                            type="button"
                            className="travel-template__chip"
                            aria-pressed={form.dests.includes(x.id)}
                            onClick={() => toggleDest(x.id)}
                          >
                            {x.place}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}
                  {step === 1 && (
                    <fieldset>
                      <legend>When, and for how long?</legend>
                      <label className="travel-template__field">
                        <span>Month</span>
                        <select value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })}>
                          <option>Flexible</option>
                          {MONTHS.map((m) => (
                            <option key={m}>{m}</option>
                          ))}
                        </select>
                      </label>
                      <label className="travel-template__field">
                        <span>
                          Nights: <strong>{form.nights}</strong>
                        </span>
                        <input
                          type="range"
                          min={4}
                          max={21}
                          value={form.nights}
                          onChange={(e) => setForm({ ...form, nights: Number(e.target.value) })}
                        />
                      </label>
                    </fieldset>
                  )}
                  {step === 2 && (
                    <fieldset>
                      <legend>Who is coming?</legend>
                      {['adults', 'children'].map((k) => (
                        <div key={k} className="travel-template__field travel-template__field--row">
                          <span id={\`md-\${k}-label\`}>{k === 'adults' ? 'Adults' : 'Children under 16'}</span>
                          <div className="travel-template__stepper" role="group" aria-labelledby={\`md-\${k}-label\`}>
                            <button
                              type="button"
                              onClick={() => setForm({ ...form, [k]: Math.max(k === 'adults' ? 1 : 0, form[k] - 1) })}
                              aria-label={\`One fewer \${k === 'adults' ? 'adult' : 'child'}\`}
                            >
                              −
                            </button>
                            <output aria-live="polite">{form[k]}</output>
                            <button
                              type="button"
                              onClick={() => setForm({ ...form, [k]: Math.min(10, form[k] + 1) })}
                              aria-label={\`One more \${k === 'adults' ? 'adult' : 'child'}\`}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </fieldset>
                  )}
                  {step === 3 && (
                    <fieldset className="travel-template__budgets">
                      <legend>Budget per person, before flights ({currency})</legend>
                      {BUDGETS.map((b) => (
                        <label key={b.key} data-on={form.budget === b.key || undefined}>
                          <input
                            type="radio"
                            name="md-budget"
                            checked={form.budget === b.key}
                            onChange={() => setForm({ ...form, budget: b.key })}
                          />
                          <span>{b.label}</span>
                        </label>
                      ))}
                    </fieldset>
                  )}
                  {step === 4 && (
                    <fieldset>
                      <legend>Where should we write?</legend>
                      <label className="travel-template__field">
                        <span>Your name</span>
                        <input
                          type="text"
                          name="name"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </label>
                      <label className="travel-template__field">
                        <span>Email</span>
                        <input
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </label>
                      <label className="travel-template__field">
                        <span>Planner</span>
                        <select value={form.planner} onChange={(e) => setForm({ ...form, planner: e.target.value })}>
                          <option value="any">First free planner</option>
                          {PLANNERS.map((p) => (
                            <option key={p.key} value={p.key}>
                              {p.name}, {p.role}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="travel-template__field">
                        <span>Anything we should know (optional)</span>
                        <textarea
                          rows={3}
                          name="note"
                          value={form.note}
                          onChange={(e) => setForm({ ...form, note: e.target.value })}
                        />
                      </label>
                    </fieldset>
                  )}
                </div>
                {formError && (
                  <p className="travel-template__error" role="alert">
                    {formError}
                  </p>
                )}
                <div className="travel-template__step-nav">
                  <button
                    type="button"
                    className="travel-template__btn travel-template__btn--line"
                    onClick={() => setStep(Math.max(0, step - 1))}
                    aria-disabled={step === 0 || undefined}
                  >
                    Back
                  </button>
                  <button type="submit" className="travel-template__btn travel-template__btn--solid">
                    {step < 4 ? \`Next: \${stepNames[step + 1]}\` : 'Send enquiry'} <Arrow />
                  </button>
                </div>
              </form>
            )}
            <aside className="travel-template__summary" aria-label="Your trip so far">
              <p className="travel-template__summary-head">Your trip so far</p>
              <dl>
                <div>
                  <dt>Where</dt>
                  <dd>{destNames}</dd>
                </div>
                <div>
                  <dt>When</dt>
                  <dd>
                    {form.month}, {form.nights} nights
                  </dd>
                </div>
                <div>
                  <dt>Who</dt>
                  <dd>
                    {form.adults} {form.adults === 1 ? 'adult' : 'adults'}
                    {form.children ? \`, \${form.children} \${form.children === 1 ? 'child' : 'children'}\` : ''}
                  </dd>
                </div>
                <div>
                  <dt>Budget</dt>
                  <dd>
                    {currency}
                    {budgetLabel} pp
                  </dd>
                </div>
                <div>
                  <dt>Planner</dt>
                  <dd>{plannerName}</dd>
                </div>
              </dl>
              <p className="travel-template__summary-fine">
                No payment and no obligation. Your planner replies within one working day.
              </p>
            </aside>
          </div>
        </section>

        {/* ── Footer: the postcard ───────────────────────────── */}
        <footer className="travel-template__footer">
          <div className="travel-template__postcard" data-reveal>
            <form className="travel-template__card-left" onSubmit={post} noValidate aria-label="Write to the planners">
              <label className="travel-template__card-note">
                <span>Dear planners,</span>
                <textarea name="note" rows={4} placeholder="We are thinking of somewhere warm in March..." />
              </label>
              <label className="travel-template__card-from">
                <span>From</span>
                <input name="from" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              <button type="submit" className="travel-template__btn travel-template__btn--solid">
                Post it <Arrow />
              </button>
              <p className="travel-template__card-status" role="status">
                {postNote}
              </p>
            </form>
            <div className="travel-template__card-right">
              <div className="travel-template__card-marks">
                <div className="travel-template__postmark" data-posted={posted || undefined} aria-hidden="true">
                  <svg viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" />
                    <circle cx="60" cy="60" r="40" />
                    <path id="md-postmark-arc" d="M 18 60 A 42 42 0 0 1 102 60" fill="none" stroke="none" />
                    <text>
                      <textPath href="#md-postmark-arc" startOffset="50%" textAnchor="middle">
                        {brand.toUpperCase()} · VANCOUVER
                      </textPath>
                    </text>
                  </svg>
                  <span className="travel-template__postmark-date">
                    {today ? (
                      <>
                        {today.day} {today.month}
                        <br />
                        {today.year}
                      </>
                    ) : (
                      'TODAY'
                    )}
                  </span>
                  <span className="travel-template__postmark-waves" />
                </div>
                <div className="travel-template__stamp" aria-hidden="true">
                  <Mark size={34} />
                  <span>{brand}</span>
                  <span>Postage paid</span>
                </div>
              </div>
              <address className="travel-template__address">
                <span>To the planners at</span>
                <strong>{brand} Journeys</strong>
                {ADDRESS.map((l) => (
                  <span key={l}>{l}</span>
                ))}
                <a href={TEL}>{PHONE}</a>
                <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>
              </address>
            </div>
          </div>
          <div className="travel-template__legal">
            <span>
              © {year} {brand} Journeys Ltd.
            </span>
            <a href="#md-top" onClick={(e) => (e.preventDefault(), goTo('md-top'))}>
              Back to the start
            </a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Booking terms</a>
            <span>Licensed travel agent, BC licence 00000 (demo)</span>
          </div>
        </footer>

        {/* ── Phone navigation: bottom bar + slide-up stops ──── */}
        <div className="travel-template__dock" data-open={drawer || undefined}>
          <div className="travel-template__drawer" id="md-drawer" hidden={!drawer}>
            <nav aria-label="Sections">
              <ol>
                {STOPS.map((s, i) => (
                  <li key={s.id} data-state={i < stop ? 'passed' : i === stop ? 'here' : undefined}>
                    <a
                      ref={i === 0 ? drawerFirst : undefined}
                      href={\`#\${s.id}\`}
                      aria-current={i === stop ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        goTo(s.id);
                        drawerButton.current?.focus();
                      }}
                    >
                      <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="travel-template__dock-bar">
            <button
              ref={drawerButton}
              type="button"
              className="travel-template__dock-toggle"
              aria-expanded={drawer}
              aria-controls="md-drawer"
              onClick={() => setDrawer(!drawer)}
            >
              <span className="travel-template__dock-progress" aria-hidden="true" />
              <span className="travel-template__dock-label">
                <span>
                  Stop {stop + 1} of {STOPS.length}
                </span>
                {STOPS[stop]?.label}
              </span>
              <Arrow dir={drawer ? 'down' : 'up'} />
              <span className="travel-template__sr">, show all sections</span>
            </button>
            <button
              type="button"
              className="travel-template__btn travel-template__btn--solid"
              onClick={() => goTo('md-enquire')}
            >
              Plan a trip
            </button>
          </div>
        </div>
      </div>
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