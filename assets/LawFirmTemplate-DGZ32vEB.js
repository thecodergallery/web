var e=`import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const STYLES = \`[data-law-template]{--lw-bg: var(--cg-bg, #0c100e);--lw-panel: var(--cg-card, #131916);--lw-fg: var(--cg-fg, #ece6da);--lw-photo: #1b211e;--lw-ok: #5fb37b;--lw-display: 'Libre Caslon Display', 'Libre Caslon Text', Georgia, 'Times New Roman', serif;--lw-text: var(--cg-fg, 'Libre Caslon Text', Georgia, 'Times New Roman', serif);--lw-sans: 'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;--lw-gutter: clamp(18px, 3.4cqi, 64px);--lw-space: clamp(84px, 11cqi, 200px);--lw-ease: cubic-bezier(0.2, 0.7, 0.1, 1);container-type: inline-size;position: relative;overflow-x: clip;background: var(--lw-bg);color: var(--lw-fg);font-family: var(--lw-text);font-size: 16px;line-height: 1.6;-webkit-font-smoothing: antialiased;-moz-osx-font-smoothing: grayscale;text-rendering: optimizeLegibility}
[data-law-template][data-theme='light']{--lw-bg: var(--cg-bg, #f2eee5);--lw-panel: var(--cg-card, #e8e2d4);--lw-fg: var(--cg-fg, #17150f);--lw-photo: #ddd6c6;--lw-ok: #2f7d4a}
[data-law-template], [data-lw-consult]{--lw-muted: var(--cg-muted, color-mix(in srgb, var(--lw-fg) 66%, transparent));--lw-faint: color-mix(in srgb, var(--lw-fg) 66%, transparent);--lw-line: var(--cg-border, color-mix(in srgb, var(--lw-fg) 14%, transparent));--lw-line-strong: color-mix(in srgb, var(--lw-fg) 30%, transparent)}
[data-law-template] *, [data-law-template] *::before, [data-law-template] *::after{box-sizing: border-box}
@layer base{:where([data-law-template]) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend){margin: 0;padding: 0}
:where([data-law-template]) :where(ul, ol){list-style: none}
:where([data-law-template]) :where(img, svg){display: block;max-width: 100%}
:where([data-law-template]) :where(a){color: inherit;text-decoration: none}
:where([data-law-template]) :where(h1, h2, h3){font-weight: 400}}
[data-law-template] :focus-visible{outline: 2px solid var(--lw-accent);outline-offset: 3px}
[data-law-template] ::selection{background: var(--lw-accent);color: var(--lw-on-accent)}
[data-law-template] em{font-family: var(--lw-text);font-style: italic;color: var(--lw-accent)}
[data-lw-button] span{transition: transform 0.35s var(--lw-ease)}
[data-lw-button]:hover{transform: translateY(-2px);box-shadow: 0 14px 30px -14px color-mix(in srgb, var(--lw-accent) 80%, transparent)}
[data-lw-button]:hover span{transform: translateX(5px)}
[data-lw-text-link]:hover{background-size: 100% 1px, 100% 1px}
[data-law-template] [data-reveal]{opacity: 0;transform: translateY(28px);transition: opacity 0.9s var(--lw-ease), transform 0.9s var(--lw-ease);transition-delay: calc(var(--lw-i, 0) * 90ms)}
[data-law-template] [data-reveal][data-shown]{opacity: 1;transform: none}
[data-lw-nav][data-scrolled], [data-lw-nav][data-open]{padding-block: 11px;background: color-mix(in srgb, var(--lw-bg) 88%, transparent);border-bottom-color: var(--lw-line);-webkit-backdrop-filter: blur(14px) saturate(1.2);backdrop-filter: blur(14px) saturate(1.2)}
[data-lw-link]::after{content: '';position: absolute;left: 0;right: 0;bottom: 1px;height: 1px;background: currentColor;transform: scaleX(0);transform-origin: right;transition: transform 0.45s var(--lw-ease)}
[data-lw-link]:hover::after{transform: scaleX(1);transform-origin: left}
[data-lw-nav-phone]:hover{color: var(--lw-fg)}
[data-lw-nav-cta]:hover{background: var(--lw-accent);color: var(--lw-on-accent)}
[data-lw-menu-icon]::before, [data-lw-menu-icon]::after{content: '';position: absolute;left: 0;right: 0;height: 1.5px;background: currentColor;transition: transform 0.4s var(--lw-ease)}
[data-lw-menu-icon]::before{top: 0}
[data-lw-menu-icon]::after{bottom: 0}
[data-lw-nav][data-open] [data-lw-menu-icon]::before{transform: translateY(4.25px) rotate(45deg)}
[data-lw-nav][data-open] [data-lw-menu-icon]::after{transform: translateY(-4.25px) rotate(-45deg)}
[data-lw-nav][data-open] [data-lw-contents]{clip-path: inset(0 0 0 0);visibility: visible;transition: clip-path 0.6s var(--lw-ease), visibility 0s}
[data-lw-contents-list] li{opacity: 0;transform: translateY(14px);transition: opacity 0.5s var(--lw-ease), transform 0.5s var(--lw-ease)}
[data-lw-nav][data-open] [data-lw-contents-list] li{opacity: 1;transform: none;transition-delay: calc(0.12s + var(--lw-i, 0) * 60ms)}
[data-lw-contents-link]:hover [data-lw-contents-name]{transform: translateX(8px)}
[data-lw-contents-foot] a{color: var(--lw-fg);font-weight: 600}
[data-lw-hero-title] em{letter-spacing: -0.035em}
[data-lw-line] > span{display: inline-block;transform: translateY(130%);animation: lw-rise 1.15s var(--lw-ease) forwards;animation-delay: calc(0.15s + var(--lw-i, 0) * 0.13s)}
[data-lw-promises] li{display: flex;align-items: baseline;gap: 12px;padding: 11px 0;border-bottom: 1px solid var(--lw-line)}
[data-lw-promises] li::before{content: '§';color: var(--lw-accent);font-family: var(--lw-text)}
[data-lw-caption] span:first-child{color: var(--lw-accent)}
[data-lw-ledger]:hover [data-lw-ledger-track]{animation-play-state: paused}
[data-lw-word]::after{content: '';position: absolute;inset: 0.16em -0.06em 0.06em;background: var(--lw-fg);transform-origin: right;transform: scaleX(clamp(0, calc((0.26 + var(--lw-w, 0) * 0.34 - var(--lw-p, 1)) * 14), 1))}
[data-lw-fact] dt{font-family: var(--lw-sans);font-size: 12px;font-weight: 600;letter-spacing: 0.12em;text-transform: uppercase;color: var(--lw-muted)}
[data-lw-fact] dd{font-family: var(--lw-display);font-size: clamp(40px, 5.2cqi, 96px);line-height: 1;letter-spacing: -0.02em;font-variant-numeric: lining-nums tabular-nums}
[data-lw-clause-btn]:hover [data-lw-clause-name]{transform: translateX(10px)}
[data-lw-clause][data-open] [data-lw-clause-name]{color: var(--lw-accent);font-family: var(--lw-text);font-style: italic}
[data-lw-clause-plus]::before, [data-lw-clause-plus]::after{content: '';position: absolute;top: 50%;left: 0;right: 0;height: 1.5px;margin-top: -0.75px;background: currentColor;transition: transform 0.45s var(--lw-ease)}
[data-lw-clause-plus]::after{transform: rotate(90deg)}
[data-lw-clause][data-open] [data-lw-clause-plus]::after{transform: rotate(0deg)}
[data-lw-clause][data-open] [data-lw-clause-panel]{grid-template-rows: 1fr;visibility: visible;transition: grid-template-rows 0.7s var(--lw-ease), visibility 0s}
[data-lw-clause-items] li{padding: 9px 0;border-top: 1px solid var(--lw-line)}
[data-lw-clause-photo] img{width: 100%;height: 100%;object-fit: cover;filter: grayscale(0.25) contrast(1.04);transform: scale(1.12);transition: transform 1.4s var(--lw-ease)}
[data-lw-clause][data-open] [data-lw-clause-photo]{clip-path: inset(0 0 0 0)}
[data-lw-clause][data-open] [data-lw-clause-photo] img{transform: scale(1)}
[data-lw-round]:hover{background: var(--lw-fg);border-color: var(--lw-fg);color: var(--lw-bg)}
[data-lw-files]::-webkit-scrollbar{display: none}
[data-lw-files][data-dragging]{cursor: grabbing;scroll-snap-type: none;user-select: none}
[data-lw-files][data-dragging] *{pointer-events: none}
[data-lw-file]:hover, [data-lw-file][data-shown]:hover{transform: translateY(-6px);transition-delay: 0s}
[data-lw-stamp]{position: absolute;top: 66px;right: 18px;padding: 6px 12px 5px;border: 2px solid var(--lw-accent);border-radius: 3px;color: var(--lw-accent);font-family: var(--lw-sans);font-size: 12px;font-weight: 600;letter-spacing: 0.22em;text-transform: uppercase;opacity: 0;transform: rotate(-9deg);-webkit-mask-image: radial-gradient(circle at 30% 40%, #000 55%, rgba(0, 0, 0, 0.6) 100%);mask-image: radial-gradient(circle at 30% 40%, #000 55%, rgba(0, 0, 0, 0.6) 100%)}
[data-lw-file][data-shown] [data-lw-stamp]{animation: lw-stamp 0.55s cubic-bezier(0.3, 1.6, 0.5, 1) forwards;animation-delay: calc(0.45s + var(--lw-i, 0) * 90ms)}
[data-lw-file--cta]{justify-content: flex-end;gap: 14px;background: var(--lw-accent);border-color: var(--lw-accent);color: var(--lw-on-accent)}
[data-lw-file--cta] [data-lw-file-court], [data-lw-file--cta] [data-lw-file-text]{color: inherit;opacity: 0.82}
[data-lw-file--cta] [data-lw-file-result]{font-family: var(--lw-text);font-style: italic}
[data-lw-file--cta] [data-lw-text-link]{align-self: flex-start;margin-top: 10px;background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor)), var(--cg-decoration, linear-gradient(currentColor, currentColor))}
[data-lw-files-bar] span{display: block;height: 100%;background: var(--lw-fg);transform-origin: left;transform: scaleX(calc(0.14 + var(--lw-at, 0) * 0.86));transition: transform 0.2s linear}
[data-lw-results] [data-lw-footnote]{padding: 0 var(--lw-gutter)}
[data-lw-approach-figure] img{width: 100%;height: 100%;object-fit: cover;filter: grayscale(1) contrast(1.12);transform: scale(calc(1.06 + var(--lw-step, 0) * 0.06));transform-origin: 50% 30%;transition: transform 1.4s var(--lw-ease)}
[data-lw-approach-figure]::after{content: '';position: absolute;inset: 0;background: var(--cg-decoration, linear-gradient(to top, rgba(8, 9, 8, 0.7), transparent 45%))}
[data-lw-approach-count] span:first-child{font-family: var(--lw-display);font-size: clamp(64px, 8cqi, 150px);line-height: 1}
[data-lw-approach-count] span:last-child{font-family: var(--lw-sans);font-size: 12px;font-weight: 600;letter-spacing: 0.16em;text-transform: uppercase;opacity: 0.8}
[data-lw-approach-body] [data-lw-title]{margin-top: 14px}
[data-lw-step][data-active]{opacity: 1}
[data-lw-portrait] img{width: 100%;height: 100%;object-fit: cover;filter: grayscale(1) contrast(1.05);transition: filter 0.7s ease, transform 1.2s var(--lw-ease)}
[data-lw-person]:hover [data-lw-portrait] img{filter: grayscale(0);transform: scale(1.04)}
[data-lw-person]:hover [data-lw-portrait-quote]{opacity: 1;transform: none}
[data-lw-testimony-who] span{font-weight: 400;color: var(--lw-muted)}
[data-lw-word-tab]:hover, [data-lw-word-tab][data-active]{color: var(--lw-fg)}
[data-lw-word-tab][data-active] [data-lw-word-tab-bar]{animation: lw-fill 7s linear forwards}
[data-lw-word-tab][data-hold] [data-lw-word-tab-bar]{animation-play-state: paused}
[data-lw-article-photo] img{width: 100%;height: 100%;object-fit: cover;filter: grayscale(0.4) contrast(1.04);transition: transform 1.2s var(--lw-ease), filter 0.6s ease}
[data-lw-article-link]:hover [data-lw-article-photo] img{transform: scale(1.05);filter: grayscale(0)}
[data-lw-article-meta] span:first-child{color: var(--lw-accent);font-weight: 600}
[data-lw-article-link]:hover [data-lw-article-title]{background-size: 100% 1px}
[data-lw-consult]{--lw-bg: var(--cg-bg, #efe9dd);--lw-panel: var(--cg-card, #e6dfd0);--lw-fg: var(--cg-fg, #15130e);--lw-ok: #2f7d4a;display: grid;gap: 48px;padding: var(--lw-space) var(--lw-gutter);background: var(--lw-bg);color: var(--lw-fg)}
[data-law-template][data-theme='light'] [data-lw-consult]{--lw-bg: var(--cg-bg, #111613);--lw-panel: var(--cg-card, #18201b);--lw-fg: var(--cg-fg, #ece6da);--lw-ok: #5fb37b}
[data-lw-consult-phone]:hover{color: var(--lw-accent);border-color: var(--lw-accent)}
[data-lw-office-status] span{width: 8px;height: 8px;border-radius: 50%;background: var(--lw-faint)}
[data-lw-office-status][data-open]{color: var(--lw-fg)}
[data-lw-office-status][data-open] span{background: var(--lw-ok);box-shadow: 0 0 0 0 var(--lw-ok);animation: lw-pulse 2.4s ease-out infinite}
[data-lw-legend], [data-lw-field] > span{display: block;margin-bottom: 12px;font-family: var(--lw-sans);font-size: 12px;font-weight: 600;letter-spacing: 0.12em;text-transform: uppercase;color: var(--lw-muted)}
[data-lw-chip], [data-lw-segment-opt]{position: relative;cursor: pointer}
[data-lw-chip] input, [data-lw-segment-opt] input{position: absolute;opacity: 0;width: 1px;height: 1px;pointer-events: none}
[data-lw-chip] span{display: inline-block;padding: 9px 16px;border: 1px solid var(--lw-line-strong);border-radius: 999px;font-family: var(--lw-sans);font-size: 14px;font-weight: 500;transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease}
[data-lw-chip]:hover span{border-color: var(--lw-fg)}
[data-lw-chip] input:checked + span, [data-lw-segment-opt] input:checked + span{background: var(--lw-fg);border-color: var(--lw-fg);color: var(--lw-bg)}
[data-lw-chip] input:focus-visible + span, [data-lw-segment-opt] input:focus-visible + span{outline: 2px solid var(--lw-accent);outline-offset: 2px}
[data-lw-field] > span{margin-bottom: 4px}
[data-lw-field] input, [data-lw-field] textarea{display: block;width: 100%;padding: 8px 0 10px;border: 0;border-bottom: 1px solid var(--lw-line-strong);border-radius: 0;background: transparent;color: var(--lw-fg);font-family: var(--lw-text);font-size: 18px;outline: none;transition: border-color 0.3s ease}
[data-lw-field] textarea{resize: vertical;min-height: 96px}
[data-lw-field] input:focus, [data-lw-field] textarea:focus{border-bottom-color: var(--lw-accent)}
[data-lw-segment-opt] + [data-lw-segment-opt]{border-left: 1px solid var(--lw-line-strong)}
[data-lw-segment-opt] span{display: block;padding: 12px 6px;font-family: var(--lw-sans);font-size: 13px;font-weight: 500;text-align: center;transition: background-color 0.25s ease, color 0.25s ease}
[data-lw-footer-col] li + li{margin-top: 6px}
[data-lw-footer-col] a{transition: color 0.3s ease}
[data-lw-footer-col] a:hover{color: var(--lw-fg)}
[data-lw-wordmark] text{font-family: var(--lw-display);font-size: 200px;letter-spacing: -0.02em;fill: var(--lw-fg)}
[data-lw-footer-base] a:hover{color: var(--lw-fg)}
@container (min-width: 640px){[data-lw-hide-sm]{display: inline}
[data-lw-nav-cta]{display: inline-block}
[data-lw-hero-head]{grid-template-columns: 26px minmax(0, 1fr)}
[data-lw-lines]{display: flex;flex-direction: column;justify-content: space-between;padding: 0.4em 10px 0.4em 0;border-right: 1px solid var(--lw-line);font-family: var(--lw-sans);font-size: 10px;line-height: 1;text-align: right;font-variant-numeric: tabular-nums;color: var(--lw-faint)}
[data-lw-hero-frame]{aspect-ratio: 16 / 10}
[data-lw-seal]{right: auto;left: clamp(-40px, -2.4cqi, -14px);top: auto;bottom: clamp(-70px, -5cqi, -40px)}
[data-lw-head--row]{display: flex;flex-wrap: wrap;align-items: flex-end;justify-content: space-between;gap: 24px}
[data-lw-head--row] [data-lw-title]{margin-top: 14px}
[data-lw-clause-tag]{display: inline}
[data-lw-clause-inner]{grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);gap: clamp(24px, 4cqi, 64px);padding-left: calc(3ch + clamp(12px, 1.6cqi, 26px))}
[data-lw-people]{gap: 48px clamp(14px, 2cqi, 32px)}
[data-lw-articles]{grid-template-columns: repeat(2, minmax(0, 1fr))}
[data-lw-article]:first-child{grid-column: 1 / -1}
[data-lw-article]:first-child [data-lw-article-photo]{aspect-ratio: 16 / 9}
[data-lw-article]:first-child [data-lw-article-title]{font-size: clamp(28px, 3.4cqi, 54px)}
[data-lw-fields]{grid-template-columns: repeat(2, minmax(0, 1fr))}
[data-lw-field--wide]{grid-column: 1 / -1}
[data-lw-footer-grid]{grid-template-columns: repeat(4, minmax(0, 1fr))}
}
@container (min-width: 760px){[data-lw-nav-phone]{display: inline}
[data-lw-facts]{grid-template-columns: repeat(4, minmax(0, 1fr))}
[data-lw-fact]{padding: 28px clamp(16px, 2cqi, 30px) 28px 0}
[data-lw-fact] + [data-lw-fact]{padding-left: clamp(16px, 2cqi, 30px);border-left: 1px solid var(--lw-line)}
[data-lw-people]{grid-template-columns: repeat(4, minmax(0, 1fr))}
[data-lw-person]:nth-child(even){margin-top: clamp(40px, 6cqi, 110px)}
}
@container (min-width: 1000px){[data-lw-links]{display: flex}
[data-lw-menu-btn], [data-lw-contents]{display: none}
[data-lw-line]:nth-child(2){padding-left: 1.3em}
[data-lw-line]:nth-child(3){text-align: right}
[data-lw-hero-body]{grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);align-items: end;gap: clamp(40px, 5cqi, 96px)}
[data-lw-hero-intro]{padding-bottom: 32px}
[data-lw-firm]{grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);gap: clamp(40px, 5cqi, 96px)}
[data-lw-margin]{position: sticky;top: 110px;align-self: start}
[data-lw-practice] > [data-lw-head]{grid-template-columns: minmax(0, 1fr) auto;align-items: end;column-gap: 48px}
[data-lw-practice] > [data-lw-head] [data-lw-section-no]{grid-column: 1 / -1}
[data-lw-approach]{grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);gap: clamp(48px, 6cqi, 120px)}
[data-lw-approach-pin]{position: sticky;top: 96px;align-self: start}
[data-lw-approach-figure]{aspect-ratio: 4 / 5;max-height: 74vh;width: 100%}
[data-lw-step]{padding: clamp(40px, 8vh, 96px) 0}
[data-lw-words]{grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);gap: clamp(40px, 5cqi, 96px)}
[data-lw-articles]{grid-template-columns: minmax(0, 6fr) minmax(0, 3fr) minmax(0, 3fr);align-items: start}
[data-lw-article]:first-child{grid-column: auto}
[data-lw-article]:first-child [data-lw-article-photo]{aspect-ratio: 4 / 3}
[data-lw-article]:not(:first-child) [data-lw-article-photo]{aspect-ratio: 3 / 4}
[data-lw-consult]{grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);gap: clamp(48px, 6cqi, 120px)}
[data-lw-footer-grid]{grid-template-columns: minmax(0, 4fr) repeat(4, minmax(0, 2fr))}
[data-lw-footer-lead]{grid-column: auto}
}
@keyframes lw-rise{to{transform: translateY(0)}
}
@keyframes lw-fade-up{from{opacity: 0;transform: translateY(22px)}
to{opacity: 1;transform: none}
}
@keyframes lw-unveil{from{clip-path: inset(0 0 0 100%)}
to{clip-path: inset(0 0 0 0)}
}
@keyframes lw-press{from{opacity: 0;transform: scale(1.5) rotate(-20deg)}
to{opacity: 1;transform: none}
}
@keyframes lw-spin{to{transform: rotate(360deg)}
}
@keyframes lw-marquee{to{transform: translateX(-50%)}
}
@keyframes lw-stamp{from{opacity: 0;transform: rotate(-9deg) scale(1.8)}
to{opacity: 0.9;transform: rotate(-9deg) scale(1)}
}
@keyframes lw-fill{to{transform: scaleX(1)}
}
@keyframes lw-pulse{70%{box-shadow: 0 0 0 7px transparent}
100%{box-shadow: 0 0 0 0 transparent}
}
@media (prefers-reduced-motion: reduce){[data-law-template] *, [data-law-template] *::before, [data-law-template] *::after{animation-duration: 0.01ms !important;animation-iteration-count: 1 !important;transition-duration: 0.01ms !important}
[data-lw-ledger-track]{animation: none !important}
[data-lw-ledger]{overflow-x: auto}
[data-lw-seal-ring]{animation: none !important}
[data-lw-word-tab][data-active] [data-lw-word-tab-bar]{animation: none !important;transform: scaleX(1)}
[data-law-template] [data-reveal]{opacity: 1;transform: none}
[data-lw-hero-img]{transform: none;height: 100%}
}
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
 * LawFirmTemplate — a whole site for a law firm, typeset like a fine legal
 * document, with sections made only for it: a navbar whose phone menu reads
 * like a table of contents, a full-width hero with pleading-paper line
 * numbers and a turning wax seal, a ledger of honours, a firm statement whose
 * redaction bars lift as you scroll, practice areas that open like clauses,
 * case files you can drag through with their outcome stamps, a pinned "how we
 * work" story, the partners, client words that turn on their own, a journal,
 * a consultation form with live office hours, and a footer whose wordmark
 * fills the full width. Change the words and photos right here.
 * Dark or light theme, one accent colour. Tailwind for layout, plus a small STYLES block for
 * the effects Tailwind cannot express. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Libre Caslon Display, Libre Caslon Text and Hanken Grotesk from
 * Google Fonts (set fonts={false} to load your own).
 */

const PHOTO = {
  library: '1502700807168-484a3e7889d0',
  columns: '1780445333332-3abb7dde9ad1',
  justice: '1589994965851-a8f479c573a9',
  boardroom: '1431540015161-0bf868a2d407',
  meeting: '1758518730327-98070967caab',
  hands: '1557236751-b60abca1479e',
  tower: '1526546334624-2afe5b01088d',
  pen: '1455390582262-044cdead277a',
  writing: '1450101499163-c8848c66ca85',
  shelves: '1479142506502-19b3a3b7ff33',
  eleanor: '1573497019940-1c28c88b4f3e',
  james: '1560250097-0b93528c311a',
  claire: '1573496359142-b8d87734a5a2',
  lucas: '1519085360753-af0119f7cbe7',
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

const PHONE = '+1 (416) 555-0194';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;

const OFFICES = [
  { city: 'Toronto', zone: 'America/Toronto', street: '88 Bay Street, 31st floor', post: 'Toronto, ON M5J 2S1' },
  { city: 'New York', zone: 'America/New_York', street: '410 Park Avenue, 12th floor', post: 'New York, NY 10022' },
];

const HONOURS = [
  { body: 'The Counsel Review', prize: 'Tier 1, Litigation', year: '2026' },
  { body: 'Regional Bar Awards', prize: 'Firm of the Year', year: '2025' },
  { body: 'Client Choice', prize: 'Highest rated firm', year: '2025' },
  { body: 'Women in Law', prize: 'Partner of the Year', year: '2024' },
  { body: 'Pro Bono Honour Roll', prize: 'Six years running', year: '2020–25' },
];

const STATEMENT =
  'We are thirty-eight lawyers in two cities. We take on fewer cases than most firms our size, so every client has a partner who knows the file by heart, answers the phone, and stays until the matter is settled.';

const FACTS = [
  { value: 32, decimals: 0, prefix: '', suffix: '', label: 'Years in practice', note: false },
  { value: 1.2, decimals: 1, prefix: '$', suffix: 'B', label: 'Recovered for clients', note: true },
  { value: 4800, decimals: 0, prefix: '', suffix: '+', label: 'Matters resolved', note: false },
  { value: 94, decimals: 0, prefix: '', suffix: '%', label: 'Settled before trial', note: true },
];

const PRACTICE = [
  {
    name: 'Litigation',
    tag: 'Trial-ready from day one',
    lawyers: 12,
    text: 'Commercial disputes, contract claims and appeals. We prepare every case as if it will go to trial, which is why most of them never need to.',
    items: ['Commercial disputes', 'Breach of contract', 'Appeals', 'Urgent injunctions'],
    photo: PHOTO.justice,
    alt: 'A bronze statue of Justice, blindfolded, holding up a pair of scales',
  },
  {
    name: 'Corporate',
    tag: 'Deals that hold',
    lawyers: 9,
    text: 'Company formation, mergers, shareholder agreements and the quiet paperwork that keeps a growing business safe.',
    items: ['Mergers and acquisitions', 'Shareholder agreements', 'Financing', 'Governance'],
    photo: PHOTO.boardroom,
    alt: 'An empty boardroom with a long table and leather chairs in front of tall windows',
  },
  {
    name: 'Employment',
    tag: 'Reply within one day',
    lawyers: 6,
    text: 'Unfair dismissal, discrimination and settlement agreements, for staff and for employers who want to do things properly.',
    items: ['Wrongful dismissal', 'Discrimination', 'Settlement agreements', 'Workplace policies'],
    photo: PHOTO.meeting,
    alt: 'A lawyer in a grey suit showing a document to a client across a desk',
  },
  {
    name: 'Family',
    tag: 'Mediation first',
    lawyers: 5,
    text: 'Divorce, separation, parenting plans and prenuptial agreements. We try to settle calmly and keep children at the centre of every decision.',
    items: ['Divorce and separation', 'Parenting plans', 'Prenuptial agreements', 'Relocation'],
    photo: PHOTO.hands,
    alt: 'The hands of a father, a mother and a baby raised together against a grey wall',
  },
  {
    name: 'Real estate',
    tag: 'Fixed fees',
    lawyers: 4,
    text: 'Buying, selling, leasing and development, with an online tracker so you always know where your file stands.',
    items: ['Purchases and sales', 'Commercial leases', 'Development', 'Boundary disputes'],
    photo: PHOTO.tower,
    alt: 'A single slim tower rising into a pale evening sky',
  },
  {
    name: 'Wills & estates',
    tag: 'Home visits available',
    lawyers: 2,
    text: 'Wills, powers of attorney, trusts and estate disputes. We store your will free of charge and visit you at home when that is easier.',
    items: ['Wills', 'Powers of attorney', 'Trusts', 'Contested estates'],
    photo: PHOTO.pen,
    alt: 'The nib of a fountain pen writing on lined paper',
  },
];

const MATTERS = [
  {
    no: '24-CV-01182',
    court: 'Superior Court',
    kind: 'Personal injury',
    result: '$4.2M',
    stamp: 'Settled',
    text: 'For a cyclist struck by a delivery truck. Settled eleven days before trial.',
    year: '2025',
  },
  {
    no: '23-CA-00471',
    court: 'Court of Appeal',
    kind: 'Commercial',
    result: '$12.6M',
    stamp: 'Upheld',
    text: 'Breach of a supply contract. The verdict for our client was upheld in full on appeal.',
    year: '2025',
  },
  {
    no: '24-EM-00219',
    court: 'Employment Tribunal',
    kind: 'Employment',
    result: '$640K',
    stamp: 'Settled',
    text: 'For a plant manager dismissed after raising safety concerns.',
    year: '2024',
  },
  {
    no: '22-FA-01930',
    court: 'Family Court',
    kind: 'Family',
    result: 'Custody',
    stamp: 'Granted',
    text: 'Relocation and full custody for a mother of two, agreed without a contested hearing.',
    year: '2024',
  },
  {
    no: '23-ES-00085',
    court: 'Probate Court',
    kind: 'Estates',
    result: '$3.1M',
    stamp: 'Recovered',
    text: 'An estate returned to three siblings after a will signed under pressure was set aside.',
    year: '2023',
  },
];

const STEPS = [
  {
    mark: 'I',
    title: 'The first call',
    text: 'Within two hours of your message a partner calls you back. No assistant, no intake script. We listen, then tell you honestly whether you have a case.',
  },
  {
    mark: 'II',
    title: 'A plan in writing',
    text: 'Within a week you have the strategy, the likely outcomes, every step ahead, and a fixed fee or a no-win, no-fee agreement. All on one page.',
  },
  {
    mark: 'III',
    title: 'One named partner',
    text: 'The partner you meet runs your case and returns your calls, from the first letter to the last hearing. You will never be passed down the hall.',
  },
  {
    mark: 'IV',
    title: 'Resolution',
    text: 'Most matters settle on strong terms because the other side can see we are ready for trial. When they do not, we go to court and finish the work.',
  },
];

const COUNSEL = [
  {
    name: 'Eleanor Hale',
    role: 'Founding partner',
    area: 'Litigation',
    bar: 'Called to the Bar, 1994',
    quote: 'I take every case as if it were my own family’s.',
    photo: PHOTO.eleanor,
  },
  {
    name: 'James Mercer',
    role: 'Founding partner',
    area: 'Corporate',
    bar: 'Called to the Bar, 1996',
    quote: 'Court is the last resort. A good deal is usually the first.',
    photo: PHOTO.james,
  },
  {
    name: 'Claire Whitlock',
    role: 'Partner',
    area: 'Family',
    bar: 'Called to the Bar, 2009',
    quote: 'Children come first in every family file I open.',
    photo: PHOTO.claire,
  },
  {
    name: 'Lucas Brandt',
    role: 'Senior associate',
    area: 'Employment',
    bar: 'Called to the Bar, 2014',
    quote: 'Most people only need one clear letter. I write it.',
    photo: PHOTO.lucas,
  },
];

const WORDS = [
  {
    quote:
      'They returned every call within the hour and settled my claim without a single day in court. I never once felt like a file number.',
    name: 'Daniel R.',
    matter: 'Personal injury',
  },
  {
    quote:
      'Claire made the hardest year of my life manageable. Clear fees, clear advice, and real kindness when I needed it most.',
    name: 'Priya S.',
    matter: 'Family',
  },
  {
    quote:
      'A fixed fee, done in three weeks, and a settlement twice what my employer first offered. I wish I had called sooner.',
    name: 'Marcus T.',
    matter: 'Employment',
  },
];

const JOURNAL = [
  {
    kind: 'Employment',
    date: 'Dec 2, 2026',
    read: '6 min read',
    title: 'What to do in the first 48 hours after you are let go',
    photo: PHOTO.writing,
    alt: 'A man in a blue shirt signing a document at a dark desk',
  },
  {
    kind: 'Estates',
    date: 'Nov 18, 2026',
    read: '4 min read',
    title: 'Five questions to answer before you sign a will',
    photo: PHOTO.shelves,
    alt: 'Old leather-bound books behind the glass doors of a bookcase',
  },
  {
    kind: 'Litigation',
    date: 'Oct 30, 2026',
    read: '8 min read',
    title: 'Why the best cases are the ones that never reach a courtroom',
    photo: PHOTO.columns,
    alt: 'A row of stone columns in strong sunlight, in black and white',
  },
];

const MATTER_TYPES = ['Injury', 'Business', 'Employment', 'Family', 'Property', 'Estate', 'Other'];
const URGENCY = ['This week', 'This month', 'Just exploring'];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap';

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
  if (!m) return '#fbf8f2';
  const n = parseInt(m[1], 16);
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return l > 0.36 ? '#14120e' : '#fbf8f2';
}

/** Two letters for the seal: the first letters of the first two words. */
function initials(name) {
  const words = name.split(/[\\s&+]+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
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
      { root: scrollContainer?.current ?? null, threshold: 0.1 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/**
 * Writes --lw-p on every [data-scroll] element once per frame: 0 when the
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.
 * The CSS turns that number into the scroll effects. Also reports whether the
 * page has scrolled, for the navbar.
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
          item.style.setProperty('--lw-p', '1');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--lw-p', Math.min(1, Math.max(0, p)).toFixed(4));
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

/** The local time in a time zone and whether the office is open (Mon–Fri, 8:30–18:00). */
function useOffices() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 20000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  return (zone) => {
    if (!now) return { time: '--:--', open: false, known: false };
    const parts = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      weekday: 'short',
      hourCycle: 'h23',
      timeZone: zone,
    }).formatToParts(now);
    const get = (t) => parts.find((p) => p.type === t)?.value ?? '';
    const minutes = Number(get('hour')) * 60 + Number(get('minute'));
    const weekday = !['Sat', 'Sun'].includes(get('weekday'));
    return {
      time: \`\${get('hour')}:\${get('minute')}\`,
      open: weekday && minutes >= 510 && minutes < 1080,
      known: true,
    };
  };
}

/** A number that counts up once it scrolls into view. */
function Count({ value, decimals, prefix, suffix, scrollContainer }) {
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
        let start = -1;
        const tick = (t) => {
          if (start < 0) start = t;
          const p = Math.min(1, Math.max(0, (t - start) / 1800));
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
  const text = Math.max(0, n).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span ref={ref} data-lw-count="">
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

/** A circle of text around the firm's initials. Turns slowly, and with the page. */
function Seal({ brand, id }) {
  const ring = \`\${brand.toUpperCase()} · ATTORNEYS AT LAW · EST. 1994 · \`;
  return (
    <div
      data-lw-seal=""
      className="[position:absolute] [top:clamp(-70px,_-5cqi,_-40px)] [right:14px] [width:clamp(104px,_13cqi,_214px)] [aspect-ratio:1] [filter:drop-shadow(0_18px_26px_rgba(0,_0,_0,_0.35))] [animation:lw-press_0.9s_cubic-bezier(0.3,_1.5,_0.5,_1)_1.2s_both]"
      data-scroll
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 200"
        data-lw-seal-svg=""
        className="[width:100%] [height:100%] [overflow:visible] [transform:rotate(calc(var(--lw-p,_0)_*_200deg))]"
      >
        <defs>
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" data-lw-seal-disc="" className="[fill:var(--lw-accent)]" />
        <circle
          cx="100"
          cy="100"
          r="88"
          data-lw-seal-rule=""
          className="[fill:none] [stroke:var(--lw-on-accent)] [stroke-opacity:0.45] [stroke-width:0.8]"
        />
        <circle
          cx="100"
          cy="100"
          r="58"
          data-lw-seal-rule=""
          className="[fill:none] [stroke:var(--lw-on-accent)] [stroke-opacity:0.45] [stroke-width:0.8]"
        />
        <g data-lw-seal-ring="" className="[transform-origin:100px_100px] [animation:lw-spin_48s_linear_infinite]">
          <text
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-lw-seal-text=""
            className="[fill:var(--lw-on-accent)] [font-family:var(--lw-sans)] [font-size:12.5px] [font-weight:600] [letter-spacing:0.08em]"
          >
            <textPath href={\`#\${id}\`} textLength="462" lengthAdjust="spacingAndGlyphs">
              {ring}
            </textPath>
          </text>
        </g>
      </svg>
      <span
        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
        data-lw-seal-mark=""
        className="[position:absolute] [inset:0] [display:grid] [place-items:center] [color:var(--lw-on-accent)] [font-family:var(--lw-display)] [font-size:clamp(26px,_3.4cqi,_54px)] [letter-spacing:0.02em]"
      >
        {initials(brand)}
      </span>
    </div>
  );
}

/** A big wordmark that always fills the full width, whatever the name. */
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
      data-lw-wordmark=""
      className="[width:calc(100%_-_var(--lw-gutter)_*_2)] [height:auto] [margin:clamp(60px,_7cqi,_120px)_var(--lw-gutter)_0] [overflow:visible]"
      viewBox={box}
      aria-hidden="true"
    >
      <text ref={ref} x="0" y="0">
        {text}
      </text>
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

/** Arrow keys, Home and End move between the tabs of a tab list. */
function tabKeys(e) {
  const tabs = Array.from(e.currentTarget.querySelectorAll('[role="tab"]'));
  const at = tabs.indexOf(document.activeElement);
  const steps = {
    ArrowRight: at + 1,
    ArrowDown: at + 1,
    ArrowLeft: at - 1,
    ArrowUp: at - 1,
    Home: 0,
    End: tabs.length - 1,
  };
  const to = steps[e.key];
  if (at < 0 || to === undefined) return;
  e.preventDefault();
  const next = tabs[(to + tabs.length) % tabs.length];
  next?.focus();
  next?.click();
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
export default function LawFirmTemplate({
  brand = 'Hale & Mercer',
  theme = 'dark',
  decoration = 'default',
  accent = '#B8432C',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}) {
  // The founding partners take their surnames from the firm's name: "Hale & Mercer".
  const [one, two] = brand.split(/\\s*(?:&|\\+|,|\\band\\b)\\s*/);
  const founders = one && two ? [\`Eleanor \${one}\`, \`James \${two}\`] : ['Eleanor Hale', 'James Mercer'];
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

  const files = useRef(null);
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [area, setArea] = useState(0);
  const [step, setStep] = useState(0);
  const [word, setWord] = useState(0);
  const [hold, setHold] = useState(false);
  const [filesAt, setFilesAt] = useState(0);
  const [matter, setMatter] = useState('');
  const [urgency, setUrgency] = useState(URGENCY[0]);
  const [sent, setSent] = useState('');
  const office = useOffices();
  useFonts(fonts);
  useReveal(root, scrollContainer);
  useScrollProgress(root, scrollContainer, setScrolled);

  // Client words turn every seven seconds, unless the reader is on them.
  useEffect(() => {
    if (hold || held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => setWord((i) => (i + 1) % WORDS.length), 7000);
    return () => window.clearTimeout(id);
  }, [word, hold, held]);

  // The step in the middle of the view is the active one.
  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const items = Array.from(el.querySelectorAll('[data-step]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setStep(Number(e.target.dataset['step']));
        });
      },
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [scrollContainer]);

  // Case files: drag with a mouse, and keep the progress line in step.
  const onFiles = () => {
    const el = files.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setFilesAt(max > 0 ? el.scrollLeft / max : 0);
  };
  const grab = (e) => {
    if (e.pointerType !== 'mouse' || !files.current) return;
    drag.current = { on: true, x: e.clientX, left: files.current.scrollLeft, moved: false };
  };
  const pull = (e) => {
    const d = drag.current;
    if (!d.on || !files.current) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      files.current.setAttribute('data-dragging', '');
    }
    if (d.moved) files.current.scrollLeft = d.left - dx;
  };
  const drop = () => {
    drag.current.on = false;
    files.current?.removeAttribute('data-dragging');
  };
  const page = (dir) => {
    const el = files.current;
    if (!el) return;
    const card = el.querySelector('[data-file]');
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 16 : el.clientWidth * 0.8), behavior: 'smooth' });
  };

  const send = (e) => {
    e.preventDefault();
    const n = String(Math.floor(1000 + Math.random() * 9000));
    const reference = \`\${initials(brand)}-\${new Date().getFullYear()}-\${n}\`;
    void deliver('consultation', e.currentTarget, { matter: matter ?? '', urgency: urgency ?? '', reference }, () =>
      setSent(reference),
    );
  };

  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const words = STATEMENT.split(' ');
  const q = WORDS[word];
  const sealId = \`lw-seal-\${initials(brand).toLowerCase()}\`;
  const links = [
    { n: '1', label: 'Practice', long: 'Practice areas', href: '#lw-practice', page: '02' },
    { n: '2', label: 'Results', long: 'Results', href: '#lw-results', page: '03' },
    { n: '3', label: 'Counsel', long: 'Our counsel', href: '#lw-counsel', page: '05' },
    { n: '4', label: 'Journal', long: 'Journal', href: '#lw-journal', page: '07' },
  ];
  const contents = [
    ...links,
    { n: '5', label: 'Contact', long: 'Book a consultation', href: '#lw-consult', page: '08' },
  ];
  const go = () => setMenu(false);

  return (
    <div
      ref={root}
      data-law-template=""
      className={className}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--lw-accent': \`var(--cg-accent, \${accent})\`,
        '--lw-on-accent': \`var(--cg-on-accent, \${textOn(accent)})\`,
      }}
    >
      <style>{STYLES}</style>
      {/* ── Navbar ─────────────────────────────────────────────── */}
      <header
        data-lw-nav=""
        className="[position:sticky] [top:0] [z-index:30] [display:flex] [align-items:center] [gap:24px] [padding:16px_var(--lw-gutter)] [border-bottom:1px_solid_transparent] [transition:background-color_0.4s_ease,_border-color_0.4s_ease,_padding_0.4s_ease]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <a
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          href="#lw-top"
          data-lw-brand=""
          className="[display:inline-flex] [align-items:center] [gap:12px] [flex-shrink:0]"
          onClick={go}
        >
          <span
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            data-lw-brand-seal=""
            className="[display:grid] [place-items:center] [width:36px] [height:36px] [border-radius:50%] [background:var(--lw-accent)] [color:var(--lw-on-accent)] [font-family:var(--lw-display)] [font-size:14px] [letter-spacing:0.04em] [box-shadow:inset_0_0_0_3px_var(--lw-accent),_inset_0_0_0_4px_color-mix(in_srgb,_var(--lw-on-accent)_45%,_transparent)]"
            aria-hidden="true"
          >
            {initials(brand)}
          </span>
          <span
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            data-lw-brand-name=""
            className="[font-family:var(--lw-display)] [font-size:21px] [letter-spacing:0.01em] [white-space:nowrap]"
          >
            {brand}
          </span>
        </a>
        <nav
          data-lw-links=""
          className="[display:none] [gap:clamp(20px,_2.4cqi,_40px)] [margin:0_auto]"
          aria-label="Main"
        >
          {links.map((l) => (
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              key={l.href}
              href={l.href}
              data-lw-link=""
              className="[position:relative] [display:inline-flex] [align-items:baseline] [gap:7px] [padding:6px_0] [font-family:var(--lw-sans)] [font-size:14px] [font-weight:500]"
            >
              <span data-lw-link-n="" className="[font-size:11px] [color:var(--lw-accent)]">
                §{l.n}
              </span>
              {l.label}
            </a>
          ))}
        </nav>
        <div data-lw-nav-end="" className="[display:flex] [align-items:center] [gap:20px] [margin-left:auto]">
          <a
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            href={TEL}
            data-lw-nav-phone=""
            className="[display:none] [font-family:var(--lw-sans)] [font-size:14px] [font-variant-numeric:tabular-nums] [color:var(--lw-muted)] [transition:color_0.3s_ease]"
          >
            {PHONE}
          </a>
          <a
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            href="#lw-consult"
            data-lw-nav-cta=""
            className="[display:none] [padding:10px_18px] [border-radius:2px] [background:var(--lw-fg)] [color:var(--lw-bg)] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:600] [transition:background-color_0.3s_ease]"
            onClick={go}
          >
            Book a consultation
          </a>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            type="button"
            data-lw-menu-btn=""
            className="[display:inline-flex] [align-items:center] [gap:12px] [padding:8px_0] [border:0] [background:none] [color:inherit] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:600] [letter-spacing:0.12em] [text-transform:uppercase] [cursor:pointer]"
            data-menu-button=""
            aria-expanded={menu}
            aria-controls="lw-contents"
            onClick={() => setMenu((m) => !m)}
          >
            <span data-lw-menu-label="">{menu ? 'Close' : 'Contents'}</span>
            <span data-lw-menu-icon="" className="[position:relative] [width:22px] [height:10px]" aria-hidden="true" />
          </button>
        </div>
        <div
          id="lw-contents"
          data-lw-contents=""
          className="[position:absolute] [top:100%] [left:0] [right:0] [max-height:calc(100vh_-_64px)] [overflow-y:auto] [padding:26px_var(--lw-gutter)_32px] [background:var(--lw-bg)] [border-bottom:1px_solid_var(--lw-line)] [clip-path:inset(0_0_100%_0)] [visibility:hidden] [transition:clip-path_0.6s_var(--lw-ease),_visibility_0s_linear_0.6s]"
          aria-hidden={!menu}
        >
          <p
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-lw-contents-head=""
            className="[display:flex] [justify-content:space-between] [padding-bottom:12px] [border-bottom:1px_solid_var(--lw-line-strong)] [font-family:var(--lw-sans)] [font-size:11px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-faint)]"
          >
            <span>Contents</span>
            <span>Page</span>
          </p>
          <ol data-lw-contents-list="">
            {contents.map((l, i) => (
              <li key={l.href} style={{ '--lw-i': i }}>
                <a
                  href={l.href}
                  data-lw-contents-link=""
                  className="[display:flex] [align-items:center] [gap:14px] [padding:16px_0] [border-bottom:1px_solid_var(--lw-line)]"
                  tabIndex={menu ? 0 : -1}
                  onClick={go}
                >
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    data-lw-contents-n=""
                    className="[width:3ch] [font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-accent)]"
                  >
                    §{l.n}
                  </span>
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    data-lw-contents-name=""
                    className="[font-family:var(--lw-display)] [font-size:clamp(28px,_7cqi,_46px)] [line-height:1.05] [transition:transform_0.4s_var(--lw-ease)]"
                  >
                    {l.long}
                  </span>
                  <span
                    data-lw-leader=""
                    className="[flex:1] [min-width:18px] [height:0] [border-bottom:2px_dotted_var(--lw-line-strong)]"
                    aria-hidden="true"
                  />
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    data-lw-contents-page=""
                    className="[font-family:var(--lw-sans)] [font-size:13px] [font-variant-numeric:tabular-nums] [color:var(--lw-muted)]"
                  >
                    {l.page}
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <div
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-lw-contents-foot=""
            className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [gap:8px_20px] [margin-top:24px] [font-family:var(--lw-sans)] [font-size:14px] [color:var(--lw-muted)]"
          >
            <a href={TEL} tabIndex={menu ? 0 : -1}>
              {PHONE}
            </a>
            <span>A partner replies within two hours</span>
          </div>
        </div>
      </header>

      <main>
        {/* ── Hero ──────────────────────────────────────────────── */}
        <section
          id="lw-top"
          data-lw-hero=""
          className="[padding:clamp(18px,_2cqi,_34px)_var(--lw-gutter)_clamp(56px,_7cqi,_120px)]"
          aria-labelledby="lw-hero-title"
        >
          <div
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-lw-hero-meta=""
            className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [gap:6px_20px] [padding-bottom:14px] [border-bottom:1px_solid_var(--lw-line)] [font-family:var(--lw-sans)] [font-size:11px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-muted)]"
          >
            <span>Attorneys at law</span>
            <span>Toronto · New York</span>
            <span data-lw-hide-sm="" className="[display:none]">
              Litigation · Corporate · Private client
            </span>
            <span>Est. 1994</span>
          </div>
          <div
            data-lw-hero-head=""
            className="[display:grid] [grid-template-columns:minmax(0,_1fr)] [gap:clamp(14px,_1.6cqi,_28px)] [padding:clamp(28px,_4cqi,_72px)_0_clamp(30px,_4cqi,_64px)]"
          >
            <ol data-lw-lines="" className="[display:none]" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <li key={i}>{i + 1}</li>
              ))}
            </ol>
            <h1
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-hero-title"
              data-lw-hero-title=""
              className="[font-family:var(--lw-display)] [font-size:clamp(48px,_10.4cqi,_214px)] [line-height:0.92] [letter-spacing:-0.025em]"
            >
              <span
                data-lw-line=""
                className="[display:block] [overflow:hidden] [padding-bottom:0.2em] [margin-bottom:-0.2em]"
              >
                <span style={{ '--lw-i': 0 }}>Counsel for</span>
              </span>
              <span
                data-lw-line=""
                className="[display:block] [overflow:hidden] [padding-bottom:0.2em] [margin-bottom:-0.2em]"
              >
                <span style={{ '--lw-i': 1 }}>the moments that</span>
              </span>
              <span
                data-lw-line=""
                className="[display:block] [overflow:hidden] [padding-bottom:0.2em] [margin-bottom:-0.2em]"
              >
                <span style={{ '--lw-i': 2 }}>
                  <em>decide</em> everything.
                </span>
              </span>
            </h1>
          </div>
          <div data-lw-hero-body="" className="[display:grid] [gap:clamp(40px,_5cqi,_80px)]">
            <div
              data-lw-hero-intro=""
              className="[display:flex] [flex-direction:column] [animation:lw-fade-up_1s_var(--lw-ease)_0.55s_both]"
            >
              <p data-lw-lede="" className="[font-size:clamp(18px,_1.5cqi,_22px)] [line-height:1.55] [max-width:34ch]">
                A litigation and private client firm that takes on fewer cases than most, and sees every one of them
                through, from the first call to the final word.
              </p>
              <div
                data-lw-hero-actions=""
                className="[display:flex] [flex-wrap:wrap] [align-items:center] [gap:16px_26px] [margin:30px_0_36px]"
              >
                <a
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  href="#lw-consult"
                  data-lw-button=""
                  className="[display:inline-flex] [align-items:center] [gap:14px] [padding:17px_26px] [border:0] [border-radius:2px] [background:var(--lw-accent)] [color:var(--lw-on-accent)] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:600] [letter-spacing:0.02em] [cursor:pointer] [transition:transform_0.35s_var(--lw-ease),_box-shadow_0.35s_var(--lw-ease)]"
                >
                  Book a free consultation
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  href="#lw-results"
                  data-lw-text-link=""
                  className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration,linear-gradient(currentColor,_currentColor)),_var(--cg-decoration,linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"
                >
                  See our results
                </a>
              </div>
              <ul
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-promises=""
                className="[border-top:1px_solid_var(--lw-line)] [font-family:var(--lw-sans)] [font-size:14px] [color:var(--lw-muted)]"
              >
                <li>A partner replies within two hours</li>
                <li>First meeting free of charge</li>
                <li>No win, no fee on injury claims</li>
              </ul>
            </div>
            <figure data-lw-hero-figure="" className="[position:relative]" data-scroll>
              <div
                data-lw-hero-frame=""
                className="[position:relative] [overflow:hidden] [aspect-ratio:4_/_3] [background:var(--lw-photo)] [animation:lw-unveil_1.4s_var(--lw-ease)_0.3s_both]"
              >
                <img
                  data-lw-hero-img=""
                  className="[width:100%] [height:118%] [object-fit:cover] [filter:grayscale(0.35)_sepia(0.12)_contrast(1.06)] [transform:translateY(calc(var(--lw-p,_0)_*_-14%))_scale(1.02)] [will-change:transform]"
                  src={photo(PHOTO.library, 1800)}
                  srcSet={srcSet(PHOTO.library)}
                  sizes="(min-width: 900px) 66vw, 100vw"
                  alt="A long library with dark wooden shelves of old books and white marble busts"
                  fetchPriority="high"
                />
              </div>
              <figcaption
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-caption=""
                className="[display:flex] [justify-content:space-between] [gap:16px] [margin-top:12px] [font-family:var(--lw-sans)] [font-size:11px] [letter-spacing:0.12em] [text-transform:uppercase] [color:var(--lw-faint)]"
              >
                <span>Plate I</span>
                <span>The reading room, where every case begins</span>
              </figcaption>
              <Seal brand={brand} id={sealId} />
            </figure>
          </div>
        </section>

        {/* ── Honours ledger ────────────────────────────────────── */}
        <section
          data-lw-ledger=""
          className="[overflow:hidden] [border-block:1px_solid_var(--lw-line)] [padding:20px_0]"
          aria-label="Honours"
        >
          <div
            data-lw-ledger-track=""
            className="[display:flex] [width:max-content] [animation:lw-marquee_46s_linear_infinite]"
            style={{ animationPlayState: held ? 'paused' : undefined }}
          >
            {[0, 1].map((copy) => (
              <ul key={copy} data-lw-ledger-row="" className="[display:flex]" aria-hidden={copy === 1 || undefined}>
                {HONOURS.map((h) => (
                  <li
                    key={h.body}
                    data-lw-honour=""
                    className="[display:flex] [align-items:baseline] [gap:14px] [padding:0_clamp(26px,_3cqi,_48px)] [border-right:1px_solid_var(--lw-line)] [white-space:nowrap]"
                  >
                    <span
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      data-lw-honour-body=""
                      className="[font-family:var(--lw-display)] [font-size:clamp(19px,_1.8cqi,_26px)]"
                    >
                      {h.body}
                    </span>
                    <span
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      data-lw-honour-prize=""
                      className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:500] [letter-spacing:0.1em] [text-transform:uppercase] [color:var(--lw-muted)]"
                    >
                      {h.prize}
                    </span>
                    <span
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      data-lw-honour-year=""
                      className="[font-family:var(--lw-sans)] [font-size:12px] [font-variant-numeric:tabular-nums] [color:var(--lw-accent)]"
                    >
                      {h.year}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '14px 16px 0' }}>
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} />
          </div>
        </section>

        {/* ── The firm ──────────────────────────────────────────── */}
        <section
          data-lw-firm=""
          className="[display:grid] [gap:36px] [padding:var(--lw-space)_var(--lw-gutter)]"
          aria-labelledby="lw-firm-title"
        >
          <aside data-lw-margin="">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-section-no=""
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
            >
              § 01
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-firm-title"
              data-lw-section-name=""
              className="[font-family:var(--lw-display)] [font-size:clamp(26px,_2.4cqi,_36px)] [line-height:1.1] [margin-top:10px]"
            >
              The firm
            </h2>
            <p
              data-lw-marginalia=""
              className="[max-width:28ch] [margin-top:22px] [padding-left:14px] [border-left:1px_solid_var(--lw-accent)] [font-size:15px] [font-style:italic] [line-height:1.55] [color:var(--lw-muted)]"
            >
              Founded by {founders.join(' and ')} in a two-room office above a bakery on Queen Street.
            </p>
          </aside>
          <div data-lw-firm-body="">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-statement=""
              className="[font-family:var(--lw-display)] [font-size:clamp(30px,_4.5cqi,_86px)] [line-height:1.14] [letter-spacing:-0.012em] [max-width:24ch]"
              data-scroll
            >
              {words.map((w, i) => (
                <span
                  key={i}
                  data-lw-word=""
                  className="[position:relative] [display:inline-block] [margin-right:0.24em]"
                  style={{ '--lw-w': i / words.length }}
                >
                  {w}
                </span>
              ))}
            </p>
            <dl
              data-lw-facts=""
              className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [margin-top:clamp(56px,_7cqi,_112px)] [border-top:1px_solid_var(--lw-line-strong)]"
            >
              {FACTS.map((f, i) => (
                <div
                  key={f.label}
                  data-lw-fact=""
                  className="[display:flex] [flex-direction:column-reverse] [justify-content:flex-end] [gap:10px] [padding:24px_16px_24px_0] [border-bottom:1px_solid_var(--lw-line)]"
                  data-reveal
                  style={{ '--lw-i': i }}
                >
                  <dt>
                    {f.label}
                    {f.note && (
                      <sup data-lw-note-ref="" className="[margin-left:2px] [color:var(--lw-accent)]">
                        *
                      </sup>
                    )}
                  </dt>
                  <dd>
                    <Count
                      value={f.value}
                      decimals={f.decimals}
                      prefix={f.prefix}
                      suffix={f.suffix}
                      scrollContainer={scrollContainer}
                    />
                  </dd>
                </div>
              ))}
            </dl>
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-footnote=""
              className="[font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-faint)] [margin-top:18px]"
            >
              * Past results do not guarantee a similar outcome in your matter.
            </p>
          </div>
        </section>

        {/* ── Practice areas ────────────────────────────────────── */}
        <section
          id="lw-practice"
          data-lw-practice=""
          className="[padding:var(--lw-space)_0] [border-top:1px_solid_var(--lw-line)]"
          aria-labelledby="lw-practice-title"
        >
          <div
            data-lw-head=""
            className="[display:grid] [gap:14px] [padding:0_var(--lw-gutter)] [margin-bottom:clamp(40px,_5cqi,_84px)]"
          >
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-section-no=""
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
            >
              § 02
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-practice-title"
              data-lw-title=""
              className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"
            >
              Six practices, <em>one standard</em>
            </h2>
            <p
              data-lw-head-note=""
              className="[font-size:17px] [line-height:1.55] [color:var(--lw-muted)] [max-width:40ch]"
            >
              Every matter is led by a partner who has practised in that field for at least ten years.
            </p>
          </div>
          <ol data-lw-clauses="" className="[margin:0_var(--lw-gutter)] [border-top:1px_solid_var(--lw-line-strong)]">
            {PRACTICE.map((p, i) => {
              const open = area === i;
              return (
                <li
                  key={p.name}
                  data-lw-clause=""
                  className="[border-bottom:1px_solid_var(--lw-line)]"
                  data-open={open || undefined}
                >
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    data-lw-clause-h=""
                  >
                    <button
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="button"
                      data-lw-clause-btn=""
                      className="[display:flex] [align-items:center] [gap:clamp(12px,_1.6cqi,_26px)] [width:100%] [padding:clamp(18px,_2.2cqi,_32px)_0] [border:0] [background:none] [color:inherit] [font:inherit] [text-align:left] [cursor:pointer]"
                      aria-expanded={open}
                      aria-controls={\`lw-area-\${i}\`}
                      onClick={() => setArea(open ? -1 : i)}
                    >
                      <span
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        data-lw-clause-n=""
                        className="[width:3ch] [flex-shrink:0] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [font-variant-numeric:tabular-nums] [color:var(--lw-accent)]"
                      >
                        2.{i + 1}
                      </span>
                      <span
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        data-lw-clause-name=""
                        className="[font-family:var(--lw-display)] [font-size:clamp(28px,_4.6cqi,_84px)] [line-height:1] [letter-spacing:-0.015em] [transition:transform_0.5s_var(--lw-ease),_color_0.3s_ease]"
                      >
                        {p.name}
                      </span>
                      <span
                        data-lw-leader=""
                        className="[flex:1] [min-width:18px] [height:0] [border-bottom:2px_dotted_var(--lw-line-strong)]"
                        aria-hidden="true"
                      />
                      <span
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        data-lw-clause-tag=""
                        className="[display:none] [font-family:var(--lw-sans)] [font-size:13px] [color:var(--lw-muted)] [white-space:nowrap]"
                      >
                        {p.tag}
                      </span>
                      <span
                        data-lw-clause-plus=""
                        className="[position:relative] [width:18px] [height:18px] [flex-shrink:0]"
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={\`lw-area-\${i}\`}
                    data-lw-clause-panel=""
                    className="[display:grid] [grid-template-rows:0fr] [visibility:hidden] [transition:grid-template-rows_0.7s_var(--lw-ease),_visibility_0s_linear_0.7s]"
                    role="region"
                    aria-label={p.name}
                  >
                    <div data-lw-clause-inner="" className="[display:grid] [gap:26px] [min-height:0] [overflow:hidden]">
                      <div
                        data-lw-clause-copy=""
                        className="[display:flex] [flex-direction:column] [gap:22px] [padding-bottom:6px]"
                      >
                        <p
                          data-lw-clause-text=""
                          className="[font-size:clamp(17px,_1.4cqi,_21px)] [line-height:1.6] [max-width:44ch]"
                        >
                          {p.text}
                        </p>
                        <ul
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          data-lw-clause-items=""
                          className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [column-gap:18px] [font-family:var(--lw-sans)] [font-size:14px] [color:var(--lw-muted)] [max-width:520px]"
                        >
                          {p.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                        <p
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          data-lw-clause-meta=""
                          className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.12em] [text-transform:uppercase] [color:var(--lw-accent)]"
                        >
                          {p.lawyers} {p.lawyers === 1 ? 'lawyer' : 'lawyers'} in this practice
                        </p>
                      </div>
                      <div
                        data-lw-clause-photo=""
                        className="[overflow:hidden] [aspect-ratio:4_/_3] [margin-bottom:clamp(24px,_3cqi,_44px)] [background:var(--lw-photo)] [clip-path:inset(0_0_100%_0)] [transition:clip-path_0.9s_var(--lw-ease)_0.1s]"
                      >
                        <img
                          src={photo(p.photo, 1200, 900)}
                          srcSet={\`\${photo(p.photo, 600, 450)} 600w, \${photo(p.photo, 1200, 900)} 1200w\`}
                          sizes="(min-width: 900px) 40vw, 90vw"
                          alt={p.alt}
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ── Results: case files ───────────────────────────────── */}
        <section
          id="lw-results"
          data-lw-results=""
          className="[padding:var(--lw-space)_0] [background:var(--lw-panel)]"
          aria-labelledby="lw-results-title"
        >
          <div
            data-lw-head=""
            data-lw-head--row=""
            className="[display:grid] [gap:14px] [padding:0_var(--lw-gutter)] [margin-bottom:clamp(40px,_5cqi,_84px)]"
          >
            <div>
              <p
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-section-no=""
                className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
              >
                § 03
              </p>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                id="lw-results-title"
                data-lw-title=""
                className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"
              >
                The record <em>speaks</em>
              </h2>
            </div>
            <div data-lw-files-ctrl="" className="[display:flex] [gap:10px]">
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                data-lw-round=""
                className="[display:grid] [place-items:center] [width:52px] [height:52px] [border:1px_solid_var(--lw-line-strong)] [border-radius:50%] [background:none] [color:inherit] [font-family:var(--lw-sans)] [font-size:18px] [cursor:pointer] [transition:background-color_0.3s_ease,_color_0.3s_ease,_border-color_0.3s_ease]"
                aria-label="Previous case"
                onClick={() => page(-1)}
              >
                ←
              </button>
              <button
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                type="button"
                data-lw-round=""
                className="[display:grid] [place-items:center] [width:52px] [height:52px] [border:1px_solid_var(--lw-line-strong)] [border-radius:50%] [background:none] [color:inherit] [font-family:var(--lw-sans)] [font-size:18px] [cursor:pointer] [transition:background-color_0.3s_ease,_color_0.3s_ease,_border-color_0.3s_ease]"
                aria-label="Next case"
                onClick={() => page(1)}
              >
                →
              </button>
            </div>
          </div>
          <div
            ref={files}
            data-lw-files=""
            className="[display:flex] [gap:16px] [padding:8px_var(--lw-gutter)_28px] [overflow-x:auto] [scroll-snap-type:x_mandatory] [scroll-padding-inline:var(--lw-gutter)] [scrollbar-width:none] [cursor:grab] [outline-offset:-2px]"
            onScroll={onFiles}
            onPointerDown={grab}
            onPointerMove={pull}
            onPointerUp={drop}
            onPointerLeave={drop}
            onClickCapture={(e) => {
              if (drag.current.moved) {
                e.preventDefault();
                e.stopPropagation();
                drag.current.moved = false;
              }
            }}
            tabIndex={0}
            role="region"
            aria-label="Case files, scroll sideways"
          >
            {MATTERS.map((m, i) => (
              <article
                key={m.no}
                data-lw-file=""
                className="[position:relative] [display:flex] [flex-direction:column] [flex:0_0_clamp(272px,_29cqi,_430px)] [min-height:clamp(380px,_32cqi,_480px)] [padding:22px_clamp(20px,_2cqi,_30px)_26px] [scroll-snap-align:start] [background:var(--lw-bg)] [border:1px_solid_var(--lw-line)] [border-top:3px_solid_var(--lw-fg)] [transition:transform_0.5s_var(--lw-ease)]"
                data-file
                data-reveal
                style={{ '--lw-i': i }}
              >
                <div
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-file-tab=""
                  className="[display:flex] [justify-content:space-between] [gap:12px] [padding-bottom:12px] [border-bottom:1px_dashed_var(--lw-line-strong)] [font-family:var(--lw-sans)] [font-size:11px] [font-weight:600] [letter-spacing:0.1em] [text-transform:uppercase] [font-variant-numeric:tabular-nums] [color:var(--lw-muted)]"
                >
                  <span>Case No. {m.no}</span>
                  <span>{m.year}</span>
                </div>
                <p
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-file-court=""
                  className="[margin-top:18px] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:500] [color:var(--lw-muted)]"
                >
                  {m.court}
                </p>
                <p
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-file-result=""
                  className="[margin-top:auto] [padding-top:40px] [font-family:var(--lw-display)] [font-size:clamp(54px,_5.8cqi,_100px)] [line-height:1] [letter-spacing:-0.03em]"
                >
                  {m.result}
                </p>
                <p
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-file-kind=""
                  className="[margin-top:10px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-accent)]"
                >
                  {m.kind}
                </p>
                <p
                  data-lw-file-text=""
                  className="[margin-top:12px] [font-size:15px] [line-height:1.55] [color:var(--lw-muted)]"
                >
                  {m.text}
                </p>
                <span data-lw-stamp="">{m.stamp}</span>
              </article>
            ))}
            <a
              href="#lw-consult"
              data-lw-file=""
              data-lw-file--cta=""
              className="[position:relative] [display:flex] [flex-direction:column] [flex:0_0_clamp(272px,_29cqi,_430px)] [min-height:clamp(380px,_32cqi,_480px)] [padding:22px_clamp(20px,_2cqi,_30px)_26px] [scroll-snap-align:start] [background:var(--lw-bg)] [border:1px_solid_var(--lw-line)] [border-top:3px_solid_var(--lw-fg)] [transition:transform_0.5s_var(--lw-ease)]"
              draggable={false}
            >
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-file-court=""
                className="[margin-top:18px] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:500] [color:var(--lw-muted)]"
              >
                Your matter
              </span>
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-file-result=""
                className="[margin-top:auto] [padding-top:40px] [font-family:var(--lw-display)] [font-size:clamp(54px,_5.8cqi,_100px)] [line-height:1] [letter-spacing:-0.03em]"
              >
                Next?
              </span>
              <span
                data-lw-file-text=""
                className="[margin-top:12px] [font-size:15px] [line-height:1.55] [color:var(--lw-muted)]"
              >
                Tell us what happened. A partner will call you back today.
              </span>
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-text-link=""
                className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration,linear-gradient(currentColor,_currentColor)),_var(--cg-decoration,linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"
              >
                Start a case review
              </span>
            </a>
          </div>
          <div
            data-lw-files-bar=""
            className="[height:2px] [margin:0_var(--lw-gutter)] [background:var(--lw-line)]"
            aria-hidden="true"
          >
            <span style={{ '--lw-at': filesAt }} />
          </div>
          <p
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-lw-footnote=""
            className="[font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-faint)] [margin-top:18px]"
          >
            Case numbers are shortened. Past results do not guarantee a similar outcome.
          </p>
        </section>

        {/* ── How we work ───────────────────────────────────────── */}
        <section
          data-lw-approach=""
          className="[display:grid] [gap:48px] [padding:var(--lw-space)_var(--lw-gutter)]"
          aria-labelledby="lw-approach-title"
        >
          <div data-lw-approach-pin="">
            <figure
              data-lw-approach-figure=""
              className="[position:relative] [overflow:hidden] [aspect-ratio:16_/_11] [background:var(--lw-photo)]"
              style={{ '--lw-step': step }}
            >
              <img
                src={photo(PHOTO.columns, 1400)}
                srcSet={srcSet(PHOTO.columns, 1800)}
                sizes="(min-width: 900px) 45vw, 100vw"
                alt="A row of stone columns in strong sunlight, in black and white"
                loading="lazy"
              />
              <figcaption
                data-lw-approach-count=""
                className="[position:absolute] [left:clamp(18px,_2cqi,_32px)] [bottom:clamp(14px,_1.6cqi,_26px)] [z-index:1] [display:flex] [align-items:baseline] [gap:12px] [color:#fbf8f2]"
              >
                <span>{STEPS[step].mark}</span>
                <span>of IV</span>
              </figcaption>
            </figure>
          </div>
          <div data-lw-approach-body="">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-section-no=""
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
            >
              § 04
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-approach-title"
              data-lw-title=""
              className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"
            >
              How a case <em>runs</em> here
            </h2>
            <ol data-lw-steps="" className="[margin-top:clamp(30px,_4cqi,_60px)]">
              {STEPS.map((s, i) => (
                <li
                  key={s.mark}
                  data-lw-step=""
                  className="[display:grid] [grid-template-columns:2.6ch_minmax(0,_1fr)] [gap:22px] [padding:30px_0] [border-top:1px_solid_var(--lw-line)] [opacity:0.36] [transition:opacity_0.6s_ease]"
                  data-step={i}
                  data-active={step === i || undefined}
                >
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    data-lw-step-mark=""
                    className="[font-family:var(--lw-display)] [font-size:34px] [line-height:1] [color:var(--lw-accent)]"
                  >
                    {s.mark}
                  </span>
                  <div>
                    <h3
                      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                      data-lw-step-title=""
                      className="[font-family:var(--lw-display)] [font-size:clamp(26px,_2.6cqi,_40px)] [line-height:1.1]"
                    >
                      {s.title}
                    </h3>
                    <p
                      data-lw-step-text=""
                      className="[margin-top:12px] [font-size:17px] [line-height:1.6] [color:var(--lw-muted)] [max-width:46ch]"
                    >
                      {s.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Counsel ───────────────────────────────────────────── */}
        <section
          id="lw-counsel"
          data-lw-counsel=""
          className="[padding:var(--lw-space)_0] [border-top:1px_solid_var(--lw-line)]"
          aria-labelledby="lw-counsel-title"
        >
          <div
            data-lw-head=""
            data-lw-head--row=""
            className="[display:grid] [gap:14px] [padding:0_var(--lw-gutter)] [margin-bottom:clamp(40px,_5cqi,_84px)]"
          >
            <div>
              <p
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-section-no=""
                className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
              >
                § 05
              </p>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                id="lw-counsel-title"
                data-lw-title=""
                className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"
              >
                The people <em>on your side</em>
              </h2>
            </div>
            <p
              data-lw-head-note=""
              className="[font-size:17px] [line-height:1.55] [color:var(--lw-muted)] [max-width:40ch]"
            >
              Thirty-eight lawyers, eleven partners. These four lead our largest practices.
            </p>
          </div>
          <ul
            data-lw-people=""
            className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:clamp(30px,_3cqi,_48px)_clamp(14px,_2cqi,_32px)] [padding:0_var(--lw-gutter)]"
          >
            {COUNSEL.map((c, i) => ({ ...c, name: founders[i] ?? c.name })).map((c, i) => (
              <li key={c.name} data-lw-person="" data-reveal style={{ '--lw-i': i }}>
                <figure
                  data-lw-portrait=""
                  className="[position:relative] [overflow:hidden] [aspect-ratio:4_/_5] [background:var(--lw-photo)]"
                >
                  <img
                    src={photo(c.photo, 800, 1040)}
                    srcSet={\`\${photo(c.photo, 480, 624)} 480w, \${photo(c.photo, 800, 1040)} 800w\`}
                    sizes="(min-width: 900px) 25vw, 50vw"
                    alt={\`Portrait of \${c.name}\`}
                    loading="lazy"
                  />
                  <blockquote
                    data-lw-portrait-quote=""
                    className="[position:absolute] [left:0] [right:0] [bottom:0] [padding:48px_18px_18px] [background:var(--cg-decoration,linear-gradient(to_top,_rgba(10,_10,_8,_0.86),_transparent))] [color:#fbf8f2] [font-size:16px] [font-style:italic] [line-height:1.45] [opacity:0] [transform:translateY(24px)] [transition:opacity_0.5s_ease,_transform_0.6s_var(--lw-ease)]"
                  >
                    “{c.quote}”
                  </blockquote>
                </figure>
                <h3
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  data-lw-person-name=""
                  className="[margin-top:16px] [font-family:var(--lw-display)] [font-size:clamp(21px,_1.9cqi,_28px)] [line-height:1.15]"
                >
                  {c.name}
                </h3>
                <p
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-person-role=""
                  className="[margin-top:6px] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:500]"
                >
                  {c.role} · {c.area}
                </p>
                <p
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-person-bar=""
                  className="[margin-top:4px] [font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-faint)]"
                >
                  {c.bar}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Client words ──────────────────────────────────────── */}
        <section
          data-lw-words=""
          className="[display:grid] [gap:30px] [padding:var(--lw-space)_var(--lw-gutter)] [background:var(--lw-panel)]"
          aria-labelledby="lw-words-title"
          onPointerEnter={() => setHold(true)}
          onPointerLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          <div data-lw-words-side="" className="[position:relative]">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-section-no=""
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
            >
              § 06
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-words-title"
              data-lw-section-name=""
              className="[font-family:var(--lw-display)] [font-size:clamp(26px,_2.4cqi,_36px)] [line-height:1.1] [margin-top:10px]"
            >
              In their words
            </h2>
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-quote-mark=""
              className="[display:block] [margin-top:12px] [font-family:var(--lw-display)] [font-size:clamp(120px,_14cqi,_260px)] [line-height:0.7] [color:var(--lw-accent)]"
              aria-hidden="true"
            >
              “
            </span>
          </div>
          <div data-lw-words-main="">
            <figure
              data-lw-testimony=""
              className="[animation:lw-fade-up_0.8s_var(--lw-ease)_both]"
              id="lw-word"
              role="tabpanel"
              aria-label={q.matter}
              key={word}
            >
              <blockquote
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-testimony-text=""
                className="[font-family:var(--lw-display)] [font-size:clamp(27px,_3.8cqi,_68px)] [line-height:1.16] [letter-spacing:-0.012em] [max-width:26ch] [text-wrap:pretty]"
              >
                {q.quote}
              </blockquote>
              <figcaption
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-testimony-who=""
                className="[margin-top:28px] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:600]"
              >
                {q.name} <span>· {q.matter} client</span>
              </figcaption>
            </figure>
            <div
              data-lw-word-tabs=""
              className="[display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:14px] [margin-top:clamp(40px,_5cqi,_72px)]"
              role="tablist"
              aria-label="Client words"
              onKeyDown={tabKeys}
            >
              {WORDS.map((w, i) => (
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={w.name}
                  type="button"
                  role="tab"
                  aria-selected={word === i}
                  aria-controls="lw-word"
                  tabIndex={word === i ? 0 : -1}
                  data-lw-word-tab=""
                  className="[position:relative] [display:flex] [flex-wrap:wrap] [gap:4px_10px] [padding:16px_0_0] [border:0] [border-top:1px_solid_var(--lw-line-strong)] [background:none] [color:var(--lw-muted)] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:500] [text-align:left] [cursor:pointer] [transition:color_0.3s_ease]"
                  data-active={word === i || undefined}
                  data-hold={hold || undefined}
                  onClick={() => setWord(i)}
                >
                  <span data-lw-word-tab-n="" className="[color:var(--lw-accent)] [font-variant-numeric:tabular-nums]">
                    0{i + 1}
                  </span>
                  <span>{w.matter}</span>
                  <span
                    data-lw-word-tab-bar=""
                    className="[position:absolute] [top:-1px] [left:0] [width:100%] [height:2px] [background:var(--lw-fg)] [transform:scaleX(0)] [transform-origin:left]"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
            <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginTop: 16 }} />
          </div>
        </section>

        {/* ── Journal ───────────────────────────────────────────── */}
        <section
          id="lw-journal"
          data-lw-journal=""
          className="[padding:var(--lw-space)_0]"
          aria-labelledby="lw-journal-title"
        >
          <div
            data-lw-head=""
            data-lw-head--row=""
            className="[display:grid] [gap:14px] [padding:0_var(--lw-gutter)] [margin-bottom:clamp(40px,_5cqi,_84px)]"
          >
            <div>
              <p
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-section-no=""
                className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
              >
                § 07
              </p>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                id="lw-journal-title"
                data-lw-title=""
                className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"
              >
                From the <em>journal</em>
              </h2>
            </div>
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              href="#lw-journal"
              data-lw-text-link=""
              className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration,linear-gradient(currentColor,_currentColor)),_var(--cg-decoration,linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"
            >
              All articles
            </a>
          </div>
          <div
            data-lw-articles=""
            className="[display:grid] [gap:40px_clamp(16px,_2cqi,_32px)] [padding:0_var(--lw-gutter)]"
          >
            {JOURNAL.map((a, i) => (
              <article key={a.title} data-lw-article="" data-reveal style={{ '--lw-i': i }}>
                <a href="#lw-journal" data-lw-article-link="" className="[display:block]">
                  <div
                    data-lw-article-photo=""
                    className="[overflow:hidden] [aspect-ratio:4_/_3] [background:var(--lw-photo)]"
                  >
                    <img src={photo(a.photo, i === 0 ? 1400 : 900, i === 0 ? 900 : 700)} alt={a.alt} loading="lazy" />
                  </div>
                  <p
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    data-lw-article-meta=""
                    className="[display:flex] [flex-wrap:wrap] [gap:6px_16px] [margin:18px_0_10px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:500] [letter-spacing:0.08em] [text-transform:uppercase] [color:var(--lw-muted)]"
                  >
                    <span>{a.kind}</span>
                    <span>{a.date}</span>
                    <span>{a.read}</span>
                  </p>
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    data-lw-article-title=""
                    className="[display:inline] [font-family:var(--lw-display)] [font-size:clamp(22px,_2cqi,_32px)] [line-height:1.2] [background-image:var(--cg-decoration,linear-gradient(currentColor,_currentColor))] [background-size:0%_1px] [background-position:0_100%] [background-repeat:no-repeat] [transition:background-size_0.6s_var(--lw-ease)]"
                  >
                    {a.title}
                  </h3>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* ── Consultation ──────────────────────────────────────── */}
        <section id="lw-consult" data-lw-consult="" aria-labelledby="lw-consult-title">
          <div data-lw-consult-copy="">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-section-no=""
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
            >
              § 08
            </p>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              id="lw-consult-title"
              data-lw-consult-title=""
              className="[margin-top:14px] [font-family:var(--lw-display)] [font-size:clamp(40px,_5.6cqi,_108px)] [line-height:0.98] [letter-spacing:-0.02em] [text-wrap:balance]"
            >
              Tell us what happened. <em>We’ll take it from here.</em>
            </h2>
            <p
              data-lw-consult-lede=""
              className="[margin-top:24px] [font-size:18px] [line-height:1.6] [color:var(--lw-muted)] [max-width:40ch]"
            >
              Your first meeting is free and confidential. A partner reads every message and calls back within two
              working hours.
            </p>
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              href={TEL}
              data-lw-consult-phone=""
              className="[display:inline-block] [margin:30px_0_40px] [font-family:var(--lw-display)] [font-size:clamp(30px,_3.4cqi,_54px)] [line-height:1] [font-variant-numeric:lining-nums] [border-bottom:1px_solid_var(--lw-line-strong)] [padding-bottom:6px] [transition:color_0.3s_ease,_border-color_0.3s_ease]"
            >
              {PHONE}
            </a>
            <ul
              data-lw-offices=""
              className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:24px] [padding-top:24px] [border-top:1px_solid_var(--lw-line)]"
            >
              {OFFICES.map((o) => {
                const s = office(o.zone);
                return (
                  <li
                    key={o.city}
                    data-lw-office=""
                    className="[display:grid] [gap:8px] [font-size:15px] [line-height:1.5] [color:var(--lw-muted)]"
                  >
                    <p
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      data-lw-office-city=""
                      className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-fg)]"
                    >
                      {o.city}
                    </p>
                    <p>
                      {o.street}
                      <br />
                      {o.post}
                    </p>
                    <p
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      data-lw-office-status=""
                      className="[display:flex] [align-items:center] [gap:8px] [font-family:var(--lw-sans)] [font-size:13px] [font-variant-numeric:tabular-nums]"
                      data-open={(s.known && s.open) || undefined}
                    >
                      <span aria-hidden="true" />
                      {s.known ? \`\${s.open ? 'Open now' : 'Closed now'} · \${s.time} local\` : 'Mon–Fri, 8:30–18:00'}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
          <div
            data-lw-consult-card=""
            className="[align-self:start] [padding:clamp(22px,_3cqi,_50px)] [background:var(--lw-panel)] [border:1px_solid_var(--lw-line)]"
          >
            {sent ? (
              <div
                data-lw-sent=""
                className="[display:grid] [justify-items:start] [gap:16px] [padding:30px_0] [animation:lw-fade-up_0.7s_var(--lw-ease)_both]"
                role="status"
              >
                <p
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-section-no=""
                  className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"
                >
                  Received
                </p>
                <p
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-sent-title=""
                  className="[font-family:var(--lw-display)] [font-size:clamp(30px,_3cqi,_46px)] [line-height:1.1]"
                >
                  Thank you. A partner will call you today.
                </p>
                <p
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-lw-sent-ref=""
                  className="[font-family:var(--lw-sans)] [font-size:14px] [font-variant-numeric:tabular-nums] [color:var(--lw-muted)]"
                >
                  Your reference: {sent}
                </p>
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  type="button"
                  data-lw-text-link=""
                  className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration,linear-gradient(currentColor,_currentColor)),_var(--cg-decoration,linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"
                  onClick={() => setSent('')}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form data-lw-form="" className="[display:grid] [gap:30px]" onSubmit={send}>
                <fieldset data-lw-fieldset="" className="[border:0] [min-width:0]">
                  <legend data-lw-legend="">What is it about?</legend>
                  <div data-lw-chips="" className="[display:flex] [flex-wrap:wrap] [gap:8px]">
                    {MATTER_TYPES.map((t) => (
                      <label key={t} data-lw-chip="">
                        <input
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          type="radio"
                          name="lw-matter"
                          value={t}
                          checked={matter === t}
                          onChange={() => setMatter(t)}
                        />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div data-lw-fields="" className="[display:grid] [gap:22px_24px]">
                  <label data-lw-field="">
                    <span>Full name</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label data-lw-field="">
                    <span>Phone</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                    />
                  </label>
                  <label data-lw-field="" data-lw-field--wide="">
                    <span>Email</span>
                    <input
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label data-lw-field="" data-lw-field--wide="">
                    <span>In a few lines, what happened?</span>
                    <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} name="message" rows={4} />
                  </label>
                </div>
                <fieldset data-lw-fieldset="" className="[border:0] [min-width:0]">
                  <legend data-lw-legend="">How soon do you need help?</legend>
                  <div
                    data-lw-segment=""
                    className="[display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [border:1px_solid_var(--lw-line-strong)]"
                  >
                    {URGENCY.map((u) => (
                      <label key={u} data-lw-segment-opt="">
                        <input
                          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                          type="radio"
                          name="lw-urgency"
                          value={u}
                          checked={urgency === u}
                          onChange={() => setUrgency(u)}
                        />
                        <span>{u}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div
                  data-lw-form-end=""
                  className="[display:flex] [flex-wrap:wrap] [align-items:center] [justify-content:space-between] [gap:20px] [padding-top:6px]"
                >
                  <p
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    data-lw-fine=""
                    className="[max-width:40ch] [font-family:var(--lw-sans)] [font-size:12px] [line-height:1.5] [color:var(--lw-faint)]"
                  >
                    Sending this form does not make us your lawyers, and everything you tell us stays confidential.
                  </p>
                  <button
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    type="submit"
                    data-lw-button=""
                    className="[display:inline-flex] [align-items:center] [gap:14px] [padding:17px_26px] [border:0] [border-radius:2px] [background:var(--lw-accent)] [color:var(--lw-on-accent)] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:600] [letter-spacing:0.02em] [cursor:pointer] [transition:transform_0.35s_var(--lw-ease),_box-shadow_0.35s_var(--lw-ease)]"
                  >
                    Request a call back
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer data-lw-footer="" className="[padding-top:clamp(70px,_8cqi,_140px)]">
        <div
          data-lw-footer-grid=""
          className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:40px_24px] [padding:0_var(--lw-gutter)]"
        >
          <div data-lw-footer-lead="" className="[grid-column:1_/_-1]">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-footer-line=""
              className="[margin-bottom:18px] [font-family:var(--lw-display)] [font-size:clamp(30px,_3cqi,_48px)] [line-height:1.05]"
            >
              Steady counsel <em>since 1994.</em>
            </p>
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              href="#lw-consult"
              data-lw-text-link=""
              className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration,linear-gradient(currentColor,_currentColor)),_var(--cg-decoration,linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"
            >
              Book a consultation
            </a>
          </div>
          {OFFICES.map((o) => (
            <div
              key={o.city}
              data-lw-footer-col=""
              className="[font-size:15px] [line-height:1.55] [color:var(--lw-muted)]"
            >
              <p
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-lw-footer-h=""
                className="[margin-bottom:14px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-faint)]"
              >
                {o.city}
              </p>
              <p>
                {o.street}
                <br />
                {o.post}
              </p>
            </div>
          ))}
          <div data-lw-footer-col="" className="[font-size:15px] [line-height:1.55] [color:var(--lw-muted)]">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-footer-h=""
              className="[margin-bottom:14px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-faint)]"
            >
              Practice
            </p>
            <ul>
              {PRACTICE.slice(0, 4).map((p) => (
                <li key={p.name}>
                  <a href="#lw-practice">{p.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div data-lw-footer-col="" className="[font-size:15px] [line-height:1.55] [color:var(--lw-muted)]">
            <p
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-lw-footer-h=""
              className="[margin-bottom:14px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-faint)]"
            >
              Firm
            </p>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.long}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Wordmark text={brand} />
        <div
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          data-lw-footer-base=""
          className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [gap:10px_26px] [margin-top:clamp(22px,_2.4cqi,_40px)] [padding:22px_var(--lw-gutter)_30px] [border-top:1px_solid_var(--lw-line)] [font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-faint)]"
        >
          <span>
            © {year} {brand} LLP
          </span>
          <span>Attorney advertising. Prior results do not guarantee a similar outcome.</span>
          <a href="#lw-top">Return to top ↑</a>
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