var e=`import {\r
  useEffect,\r
  useLayoutEffect,\r
  useRef,\r
  useState,\r
  type CSSProperties,\r
  type FormEvent,\r
  type PointerEvent,\r
  type RefObject,\r
} from 'react';\r
\r
const STYLES = \`[data-law-template]{--lw-bg: var(--cg-bg, #0c100e);--lw-panel: var(--cg-card, #131916);--lw-fg: var(--cg-fg, #ece6da);--lw-photo: #1b211e;--lw-ok: #5fb37b;--lw-display: 'Libre Caslon Display', 'Libre Caslon Text', Georgia, 'Times New Roman', serif;--lw-text: var(--cg-fg, 'Libre Caslon Text', Georgia, 'Times New Roman', serif);--lw-sans: 'Hanken Grotesk', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;--lw-gutter: clamp(18px, 3.4cqi, 64px);--lw-space: clamp(84px, 11cqi, 200px);--lw-ease: cubic-bezier(0.2, 0.7, 0.1, 1);container-type: inline-size;position: relative;overflow-x: clip;background: var(--lw-bg);color: var(--lw-fg);font-family: var(--lw-text);font-size: 16px;line-height: 1.6;-webkit-font-smoothing: antialiased;-moz-osx-font-smoothing: grayscale;text-rendering: optimizeLegibility}\r
[data-law-template][data-theme='light']{--lw-bg: var(--cg-bg, #f2eee5);--lw-panel: var(--cg-card, #e8e2d4);--lw-fg: var(--cg-fg, #17150f);--lw-photo: #ddd6c6;--lw-ok: #2f7d4a}\r
[data-law-template], [data-lw-consult]{--lw-muted: var(--cg-muted, color-mix(in srgb, var(--lw-fg) 66%, transparent));--lw-faint: color-mix(in srgb, var(--lw-fg) 42%, transparent);--lw-line: var(--cg-border, color-mix(in srgb, var(--lw-fg) 14%, transparent));--lw-line-strong: color-mix(in srgb, var(--lw-fg) 30%, transparent)}\r
[data-law-template] *, [data-law-template] *::before, [data-law-template] *::after{box-sizing: border-box}\r
:where([data-law-template]) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset, legend){margin: 0;padding: 0}\r
:where([data-law-template]) :where(ul, ol){list-style: none}\r
:where([data-law-template]) :where(img, svg){display: block;max-width: 100%}\r
:where([data-law-template]) :where(a){color: inherit;text-decoration: none}\r
:where([data-law-template]) :where(h1, h2, h3){font-weight: 400}\r
[data-law-template] :focus-visible{outline: 2px solid var(--lw-accent);outline-offset: 3px}\r
[data-law-template] ::selection{background: var(--lw-accent);color: var(--lw-on-accent)}\r
[data-law-template] em{font-family: var(--lw-text);font-style: italic;color: var(--lw-accent)}\r
[data-lw-button] span{transition: transform 0.35s var(--lw-ease)}\r
[data-lw-button]:hover{transform: translateY(-2px);box-shadow: 0 14px 30px -14px color-mix(in srgb, var(--lw-accent) 80%, transparent)}\r
[data-lw-button]:hover span{transform: translateX(5px)}\r
[data-lw-text-link]:hover{background-size: 100% 1px, 100% 1px}\r
[data-law-template] [data-reveal]{opacity: 0;transform: translateY(28px);transition: opacity 0.9s var(--lw-ease), transform 0.9s var(--lw-ease);transition-delay: calc(var(--lw-i, 0) * 90ms)}\r
[data-law-template] [data-reveal][data-shown]{opacity: 1;transform: none}\r
[data-lw-nav][data-scrolled], [data-lw-nav][data-open]{padding-block: 11px;background: color-mix(in srgb, var(--lw-bg) 88%, transparent);border-bottom-color: var(--lw-line);-webkit-backdrop-filter: blur(14px) saturate(1.2);backdrop-filter: blur(14px) saturate(1.2)}\r
[data-lw-link]::after{content: '';position: absolute;left: 0;right: 0;bottom: 1px;height: 1px;background: currentColor;transform: scaleX(0);transform-origin: right;transition: transform 0.45s var(--lw-ease)}\r
[data-lw-link]:hover::after{transform: scaleX(1);transform-origin: left}\r
[data-lw-nav-phone]:hover{color: var(--lw-fg)}\r
[data-lw-nav-cta]:hover{background: var(--lw-accent);color: var(--lw-on-accent)}\r
[data-lw-menu-icon]::before, [data-lw-menu-icon]::after{content: '';position: absolute;left: 0;right: 0;height: 1.5px;background: currentColor;transition: transform 0.4s var(--lw-ease)}\r
[data-lw-menu-icon]::before{top: 0}\r
[data-lw-menu-icon]::after{bottom: 0}\r
[data-lw-nav][data-open] [data-lw-menu-icon]::before{transform: translateY(4.25px) rotate(45deg)}\r
[data-lw-nav][data-open] [data-lw-menu-icon]::after{transform: translateY(-4.25px) rotate(-45deg)}\r
[data-lw-nav][data-open] [data-lw-contents]{clip-path: inset(0 0 0 0);visibility: visible;transition: clip-path 0.6s var(--lw-ease), visibility 0s}\r
[data-lw-contents-list] li{opacity: 0;transform: translateY(14px);transition: opacity 0.5s var(--lw-ease), transform 0.5s var(--lw-ease)}\r
[data-lw-nav][data-open] [data-lw-contents-list] li{opacity: 1;transform: none;transition-delay: calc(0.12s + var(--lw-i, 0) * 60ms)}\r
[data-lw-contents-link]:hover [data-lw-contents-name]{transform: translateX(8px)}\r
[data-lw-contents-foot] a{color: var(--lw-fg);font-weight: 600}\r
[data-lw-hero-title] em{letter-spacing: -0.035em}\r
[data-lw-line] > span{display: inline-block;transform: translateY(130%);animation: lw-rise 1.15s var(--lw-ease) forwards;animation-delay: calc(0.15s + var(--lw-i, 0) * 0.13s)}\r
[data-lw-promises] li{display: flex;align-items: baseline;gap: 12px;padding: 11px 0;border-bottom: 1px solid var(--lw-line)}\r
[data-lw-promises] li::before{content: '§';color: var(--lw-accent);font-family: var(--lw-text)}\r
[data-lw-caption] span:first-child{color: var(--lw-accent)}\r
[data-lw-ledger]:hover [data-lw-ledger-track]{animation-play-state: paused}\r
[data-lw-word]::after{content: '';position: absolute;inset: 0.16em -0.06em 0.06em;background: var(--lw-fg);transform-origin: right;transform: scaleX(clamp(0, calc((0.26 + var(--lw-w, 0) * 0.34 - var(--lw-p, 1)) * 14), 1))}\r
[data-lw-fact] dt{font-family: var(--lw-sans);font-size: 12px;font-weight: 600;letter-spacing: 0.12em;text-transform: uppercase;color: var(--lw-muted)}\r
[data-lw-fact] dd{font-family: var(--lw-display);font-size: clamp(40px, 5.2cqi, 96px);line-height: 1;letter-spacing: -0.02em;font-variant-numeric: lining-nums tabular-nums}\r
[data-lw-clause-btn]:hover [data-lw-clause-name]{transform: translateX(10px)}\r
[data-lw-clause][data-open] [data-lw-clause-name]{color: var(--lw-accent);font-family: var(--lw-text);font-style: italic}\r
[data-lw-clause-plus]::before, [data-lw-clause-plus]::after{content: '';position: absolute;top: 50%;left: 0;right: 0;height: 1.5px;margin-top: -0.75px;background: currentColor;transition: transform 0.45s var(--lw-ease)}\r
[data-lw-clause-plus]::after{transform: rotate(90deg)}\r
[data-lw-clause][data-open] [data-lw-clause-plus]::after{transform: rotate(0deg)}\r
[data-lw-clause][data-open] [data-lw-clause-panel]{grid-template-rows: 1fr;visibility: visible;transition: grid-template-rows 0.7s var(--lw-ease), visibility 0s}\r
[data-lw-clause-items] li{padding: 9px 0;border-top: 1px solid var(--lw-line)}\r
[data-lw-clause-photo] img{width: 100%;height: 100%;object-fit: cover;filter: grayscale(0.25) contrast(1.04);transform: scale(1.12);transition: transform 1.4s var(--lw-ease)}\r
[data-lw-clause][data-open] [data-lw-clause-photo]{clip-path: inset(0 0 0 0)}\r
[data-lw-clause][data-open] [data-lw-clause-photo] img{transform: scale(1)}\r
[data-lw-round]:hover{background: var(--lw-fg);border-color: var(--lw-fg);color: var(--lw-bg)}\r
[data-lw-files]::-webkit-scrollbar{display: none}\r
[data-lw-files][data-dragging]{cursor: grabbing;scroll-snap-type: none;user-select: none}\r
[data-lw-files][data-dragging] *{pointer-events: none}\r
[data-lw-file]:hover, [data-lw-file][data-shown]:hover{transform: translateY(-6px);transition-delay: 0s}\r
[data-lw-stamp]{position: absolute;top: 66px;right: 18px;padding: 6px 12px 5px;border: 2px solid var(--lw-accent);border-radius: 3px;color: var(--lw-accent);font-family: var(--lw-sans);font-size: 12px;font-weight: 600;letter-spacing: 0.22em;text-transform: uppercase;opacity: 0;transform: rotate(-9deg);-webkit-mask-image: radial-gradient(circle at 30% 40%, #000 55%, rgba(0, 0, 0, 0.6) 100%);mask-image: radial-gradient(circle at 30% 40%, #000 55%, rgba(0, 0, 0, 0.6) 100%)}\r
[data-lw-file][data-shown] [data-lw-stamp]{animation: lw-stamp 0.55s cubic-bezier(0.3, 1.6, 0.5, 1) forwards;animation-delay: calc(0.45s + var(--lw-i, 0) * 90ms)}\r
[data-lw-file--cta]{justify-content: flex-end;gap: 14px;background: var(--lw-accent);border-color: var(--lw-accent);color: var(--lw-on-accent)}\r
[data-lw-file--cta] [data-lw-file-court], [data-lw-file--cta] [data-lw-file-text]{color: inherit;opacity: 0.82}\r
[data-lw-file--cta] [data-lw-file-result]{font-family: var(--lw-text);font-style: italic}\r
[data-lw-file--cta] [data-lw-text-link]{align-self: flex-start;margin-top: 10px;background-image: var(--cg-decoration, linear-gradient(currentColor, currentColor)), var(--cg-decoration, linear-gradient(currentColor, currentColor))}\r
[data-lw-files-bar] span{display: block;height: 100%;background: var(--lw-fg);transform-origin: left;transform: scaleX(calc(0.14 + var(--lw-at, 0) * 0.86));transition: transform 0.2s linear}\r
[data-lw-results] [data-lw-footnote]{padding: 0 var(--lw-gutter)}\r
[data-lw-approach-figure] img{width: 100%;height: 100%;object-fit: cover;filter: grayscale(1) contrast(1.12);transform: scale(calc(1.06 + var(--lw-step, 0) * 0.06));transform-origin: 50% 30%;transition: transform 1.4s var(--lw-ease)}\r
[data-lw-approach-figure]::after{content: '';position: absolute;inset: 0;background: var(--cg-decoration, linear-gradient(to top, rgba(8, 9, 8, 0.7), transparent 45%))}\r
[data-lw-approach-count] span:first-child{font-family: var(--lw-display);font-size: clamp(64px, 8cqi, 150px);line-height: 1}\r
[data-lw-approach-count] span:last-child{font-family: var(--lw-sans);font-size: 12px;font-weight: 600;letter-spacing: 0.16em;text-transform: uppercase;opacity: 0.8}\r
[data-lw-approach-body] [data-lw-title]{margin-top: 14px}\r
[data-lw-step][data-active]{opacity: 1}\r
[data-lw-portrait] img{width: 100%;height: 100%;object-fit: cover;filter: grayscale(1) contrast(1.05);transition: filter 0.7s ease, transform 1.2s var(--lw-ease)}\r
[data-lw-person]:hover [data-lw-portrait] img{filter: grayscale(0);transform: scale(1.04)}\r
[data-lw-person]:hover [data-lw-portrait-quote]{opacity: 1;transform: none}\r
[data-lw-testimony-who] span{font-weight: 400;color: var(--lw-muted)}\r
[data-lw-word-tab]:hover, [data-lw-word-tab][data-active]{color: var(--lw-fg)}\r
[data-lw-word-tab][data-active] [data-lw-word-tab-bar]{animation: lw-fill 7s linear forwards}\r
[data-lw-word-tab][data-hold] [data-lw-word-tab-bar]{animation-play-state: paused}\r
[data-lw-article-photo] img{width: 100%;height: 100%;object-fit: cover;filter: grayscale(0.4) contrast(1.04);transition: transform 1.2s var(--lw-ease), filter 0.6s ease}\r
[data-lw-article-link]:hover [data-lw-article-photo] img{transform: scale(1.05);filter: grayscale(0)}\r
[data-lw-article-meta] span:first-child{color: var(--lw-accent);font-weight: 600}\r
[data-lw-article-link]:hover [data-lw-article-title]{background-size: 100% 1px}\r
[data-lw-consult]{--lw-bg: var(--cg-bg, #efe9dd);--lw-panel: var(--cg-card, #e6dfd0);--lw-fg: var(--cg-fg, #15130e);--lw-ok: #2f7d4a;display: grid;gap: 48px;padding: var(--lw-space) var(--lw-gutter);background: var(--lw-bg);color: var(--lw-fg)}\r
[data-law-template][data-theme='light'] [data-lw-consult]{--lw-bg: var(--cg-bg, #111613);--lw-panel: var(--cg-card, #18201b);--lw-fg: var(--cg-fg, #ece6da);--lw-ok: #5fb37b}\r
[data-lw-consult-phone]:hover{color: var(--lw-accent);border-color: var(--lw-accent)}\r
[data-lw-office-status] span{width: 8px;height: 8px;border-radius: 50%;background: var(--lw-faint)}\r
[data-lw-office-status][data-open]{color: var(--lw-fg)}\r
[data-lw-office-status][data-open] span{background: var(--lw-ok);box-shadow: 0 0 0 0 var(--lw-ok);animation: lw-pulse 2.4s ease-out infinite}\r
[data-lw-legend], [data-lw-field] > span{display: block;margin-bottom: 12px;font-family: var(--lw-sans);font-size: 12px;font-weight: 600;letter-spacing: 0.12em;text-transform: uppercase;color: var(--lw-muted)}\r
[data-lw-chip], [data-lw-segment-opt]{position: relative;cursor: pointer}\r
[data-lw-chip] input, [data-lw-segment-opt] input{position: absolute;opacity: 0;width: 1px;height: 1px;pointer-events: none}\r
[data-lw-chip] span{display: inline-block;padding: 9px 16px;border: 1px solid var(--lw-line-strong);border-radius: 999px;font-family: var(--lw-sans);font-size: 14px;font-weight: 500;transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease}\r
[data-lw-chip]:hover span{border-color: var(--lw-fg)}\r
[data-lw-chip] input:checked + span, [data-lw-segment-opt] input:checked + span{background: var(--lw-fg);border-color: var(--lw-fg);color: var(--lw-bg)}\r
[data-lw-chip] input:focus-visible + span, [data-lw-segment-opt] input:focus-visible + span{outline: 2px solid var(--lw-accent);outline-offset: 2px}\r
[data-lw-field] > span{margin-bottom: 4px}\r
[data-lw-field] input, [data-lw-field] textarea{display: block;width: 100%;padding: 8px 0 10px;border: 0;border-bottom: 1px solid var(--lw-line-strong);border-radius: 0;background: transparent;color: var(--lw-fg);font-family: var(--lw-text);font-size: 18px;outline: none;transition: border-color 0.3s ease}\r
[data-lw-field] textarea{resize: vertical;min-height: 96px}\r
[data-lw-field] input:focus, [data-lw-field] textarea:focus{border-bottom-color: var(--lw-accent)}\r
[data-lw-segment-opt] + [data-lw-segment-opt]{border-left: 1px solid var(--lw-line-strong)}\r
[data-lw-segment-opt] span{display: block;padding: 12px 6px;font-family: var(--lw-sans);font-size: 13px;font-weight: 500;text-align: center;transition: background-color 0.25s ease, color 0.25s ease}\r
[data-lw-footer-col] li + li{margin-top: 6px}\r
[data-lw-footer-col] a{transition: color 0.3s ease}\r
[data-lw-footer-col] a:hover{color: var(--lw-fg)}\r
[data-lw-wordmark] text{font-family: var(--lw-display);font-size: 200px;letter-spacing: -0.02em;fill: var(--lw-fg)}\r
[data-lw-footer-base] a:hover{color: var(--lw-fg)}\r
@container (min-width: 640px){[data-lw-hide-sm]{display: inline}\r
[data-lw-nav-cta]{display: inline-block}\r
[data-lw-hero-head]{grid-template-columns: 26px minmax(0, 1fr)}\r
[data-lw-lines]{display: flex;flex-direction: column;justify-content: space-between;padding: 0.4em 10px 0.4em 0;border-right: 1px solid var(--lw-line);font-family: var(--lw-sans);font-size: 10px;line-height: 1;text-align: right;font-variant-numeric: tabular-nums;color: var(--lw-faint)}\r
[data-lw-hero-frame]{aspect-ratio: 16 / 10}\r
[data-lw-seal]{right: auto;left: clamp(-40px, -2.4cqi, -14px);top: auto;bottom: clamp(-70px, -5cqi, -40px)}\r
[data-lw-head--row]{display: flex;flex-wrap: wrap;align-items: flex-end;justify-content: space-between;gap: 24px}\r
[data-lw-head--row] [data-lw-title]{margin-top: 14px}\r
[data-lw-clause-tag]{display: inline}\r
[data-lw-clause-inner]{grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);gap: clamp(24px, 4cqi, 64px);padding-left: calc(3ch + clamp(12px, 1.6cqi, 26px))}\r
[data-lw-people]{gap: 48px clamp(14px, 2cqi, 32px)}\r
[data-lw-articles]{grid-template-columns: repeat(2, minmax(0, 1fr))}\r
[data-lw-article]:first-child{grid-column: 1 / -1}\r
[data-lw-article]:first-child [data-lw-article-photo]{aspect-ratio: 16 / 9}\r
[data-lw-article]:first-child [data-lw-article-title]{font-size: clamp(28px, 3.4cqi, 54px)}\r
[data-lw-fields]{grid-template-columns: repeat(2, minmax(0, 1fr))}\r
[data-lw-field--wide]{grid-column: 1 / -1}\r
[data-lw-footer-grid]{grid-template-columns: repeat(4, minmax(0, 1fr))}\r
}\r
@container (min-width: 760px){[data-lw-nav-phone]{display: inline}\r
[data-lw-facts]{grid-template-columns: repeat(4, minmax(0, 1fr))}\r
[data-lw-fact]{padding: 28px clamp(16px, 2cqi, 30px) 28px 0}\r
[data-lw-fact] + [data-lw-fact]{padding-left: clamp(16px, 2cqi, 30px);border-left: 1px solid var(--lw-line)}\r
[data-lw-people]{grid-template-columns: repeat(4, minmax(0, 1fr))}\r
[data-lw-person]:nth-child(even){margin-top: clamp(40px, 6cqi, 110px)}\r
}\r
@container (min-width: 1000px){[data-lw-links]{display: flex}\r
[data-lw-menu-btn], [data-lw-contents]{display: none}\r
[data-lw-line]:nth-child(2){padding-left: 1.3em}\r
[data-lw-line]:nth-child(3){text-align: right}\r
[data-lw-hero-body]{grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);align-items: end;gap: clamp(40px, 5cqi, 96px)}\r
[data-lw-hero-intro]{padding-bottom: 32px}\r
[data-lw-firm]{grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);gap: clamp(40px, 5cqi, 96px)}\r
[data-lw-margin]{position: sticky;top: 110px;align-self: start}\r
[data-lw-practice] > [data-lw-head]{grid-template-columns: minmax(0, 1fr) auto;align-items: end;column-gap: 48px}\r
[data-lw-practice] > [data-lw-head] [data-lw-section-no]{grid-column: 1 / -1}\r
[data-lw-approach]{grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);gap: clamp(48px, 6cqi, 120px)}\r
[data-lw-approach-pin]{position: sticky;top: 96px;align-self: start}\r
[data-lw-approach-figure]{aspect-ratio: 4 / 5;max-height: 74vh;width: 100%}\r
[data-lw-step]{padding: clamp(40px, 8vh, 96px) 0}\r
[data-lw-words]{grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);gap: clamp(40px, 5cqi, 96px)}\r
[data-lw-articles]{grid-template-columns: minmax(0, 6fr) minmax(0, 3fr) minmax(0, 3fr);align-items: start}\r
[data-lw-article]:first-child{grid-column: auto}\r
[data-lw-article]:first-child [data-lw-article-photo]{aspect-ratio: 4 / 3}\r
[data-lw-article]:not(:first-child) [data-lw-article-photo]{aspect-ratio: 3 / 4}\r
[data-lw-consult]{grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);gap: clamp(48px, 6cqi, 120px)}\r
[data-lw-footer-grid]{grid-template-columns: minmax(0, 4fr) repeat(4, minmax(0, 2fr))}\r
[data-lw-footer-lead]{grid-column: auto}\r
}\r
@keyframes lw-rise{to{transform: translateY(0)}\r
}\r
@keyframes lw-fade-up{from{opacity: 0;transform: translateY(22px)}\r
to{opacity: 1;transform: none}\r
}\r
@keyframes lw-unveil{from{clip-path: inset(0 0 0 100%)}\r
to{clip-path: inset(0 0 0 0)}\r
}\r
@keyframes lw-press{from{opacity: 0;transform: scale(1.5) rotate(-20deg)}\r
to{opacity: 1;transform: none}\r
}\r
@keyframes lw-spin{to{transform: rotate(360deg)}\r
}\r
@keyframes lw-marquee{to{transform: translateX(-50%)}\r
}\r
@keyframes lw-stamp{from{opacity: 0;transform: rotate(-9deg) scale(1.8)}\r
to{opacity: 0.9;transform: rotate(-9deg) scale(1)}\r
}\r
@keyframes lw-fill{to{transform: scaleX(1)}\r
}\r
@keyframes lw-pulse{70%{box-shadow: 0 0 0 7px transparent}\r
100%{box-shadow: 0 0 0 0 transparent}\r
}\r
@media (prefers-reduced-motion: reduce){[data-law-template] *, [data-law-template] *::before, [data-law-template] *::after{animation-duration: 0.01ms !important;animation-iteration-count: 1 !important;transition-duration: 0.01ms !important}\r
[data-lw-ledger-track]{animation: none !important}\r
[data-lw-ledger]{overflow-x: auto}\r
[data-lw-seal-ring]{animation: none !important}\r
[data-lw-word-tab][data-active] [data-lw-word-tab-bar]{animation: none !important;transform: scaleX(1)}\r
[data-law-template] [data-reveal]{opacity: 1;transform: none}\r
[data-lw-hero-img]{transform: none;height: 100%}\r
}\`;\r
\r
/**\r
 * LawFirmTemplate — a whole site for a law firm, typeset like a fine legal\r
 * document, with sections made only for it: a navbar whose phone menu reads\r
 * like a table of contents, a full-width hero with pleading-paper line\r
 * numbers and a turning wax seal, a ledger of honours, a firm statement whose\r
 * redaction bars lift as you scroll, practice areas that open like clauses,\r
 * case files you can drag through with their outcome stamps, a pinned "how we\r
 * work" story, the partners, client words that turn on their own, a journal,\r
 * a consultation form with live office hours, and a footer whose wordmark\r
 * fills the full width. Change the words and photos right here.\r
 * Dark or light theme, one accent colour. Tailwind for layout, plus a small STYLES block for\r
 * the effects Tailwind cannot express. Zero dependencies.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own, or swap photo() for your own image URLs.\r
 * Fonts: Libre Caslon Display, Libre Caslon Text and Hanken Grotesk from\r
 * Google Fonts (set fonts={false} to load your own).\r
 */\r
export interface LawFirmTemplateProps {\r
  /** Firm name, used in the navbar, the seal and the big footer wordmark. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** One accent colour for the seal, stamps and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Load Libre Caslon and Hanken Grotesk from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  library: '1502700807168-484a3e7889d0',\r
  columns: '1780445333332-3abb7dde9ad1',\r
  justice: '1589994965851-a8f479c573a9',\r
  boardroom: '1431540015161-0bf868a2d407',\r
  meeting: '1758518730327-98070967caab',\r
  hands: '1557236751-b60abca1479e',\r
  tower: '1526546334624-2afe5b01088d',\r
  pen: '1455390582262-044cdead277a',\r
  writing: '1450101499163-c8848c66ca85',\r
  shelves: '1479142506502-19b3a3b7ff33',\r
  eleanor: '1573497019940-1c28c88b4f3e',\r
  james: '1560250097-0b93528c311a',\r
  claire: '1573496359142-b8d87734a5a2',\r
  lucas: '1519085360753-af0119f7cbe7',\r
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
const PHONE = '+1 (416) 555-0194';\r
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;\r
\r
const OFFICES = [\r
  { city: 'Toronto', zone: 'America/Toronto', street: '88 Bay Street, 31st floor', post: 'Toronto, ON M5J 2S1' },\r
  { city: 'New York', zone: 'America/New_York', street: '410 Park Avenue, 12th floor', post: 'New York, NY 10022' },\r
];\r
\r
const HONOURS = [\r
  { body: 'The Counsel Review', prize: 'Tier 1, Litigation', year: '2026' },\r
  { body: 'Regional Bar Awards', prize: 'Firm of the Year', year: '2025' },\r
  { body: 'Client Choice', prize: 'Highest rated firm', year: '2025' },\r
  { body: 'Women in Law', prize: 'Partner of the Year', year: '2024' },\r
  { body: 'Pro Bono Honour Roll', prize: 'Six years running', year: '2020–25' },\r
];\r
\r
const STATEMENT =\r
  'We are thirty-eight lawyers in two cities. We take on fewer cases than most firms our size, so every client has a partner who knows the file by heart, answers the phone, and stays until the matter is settled.';\r
\r
const FACTS = [\r
  { value: 32, decimals: 0, prefix: '', suffix: '', label: 'Years in practice', note: false },\r
  { value: 1.2, decimals: 1, prefix: '$', suffix: 'B', label: 'Recovered for clients', note: true },\r
  { value: 4800, decimals: 0, prefix: '', suffix: '+', label: 'Matters resolved', note: false },\r
  { value: 94, decimals: 0, prefix: '', suffix: '%', label: 'Settled before trial', note: true },\r
];\r
\r
const PRACTICE = [\r
  {\r
    name: 'Litigation',\r
    tag: 'Trial-ready from day one',\r
    lawyers: 12,\r
    text: 'Commercial disputes, contract claims and appeals. We prepare every case as if it will go to trial, which is why most of them never need to.',\r
    items: ['Commercial disputes', 'Breach of contract', 'Appeals', 'Urgent injunctions'],\r
    photo: PHOTO.justice,\r
    alt: 'A bronze statue of Justice, blindfolded, holding up a pair of scales',\r
  },\r
  {\r
    name: 'Corporate',\r
    tag: 'Deals that hold',\r
    lawyers: 9,\r
    text: 'Company formation, mergers, shareholder agreements and the quiet paperwork that keeps a growing business safe.',\r
    items: ['Mergers and acquisitions', 'Shareholder agreements', 'Financing', 'Governance'],\r
    photo: PHOTO.boardroom,\r
    alt: 'An empty boardroom with a long table and leather chairs in front of tall windows',\r
  },\r
  {\r
    name: 'Employment',\r
    tag: 'Reply within one day',\r
    lawyers: 6,\r
    text: 'Unfair dismissal, discrimination and settlement agreements, for staff and for employers who want to do things properly.',\r
    items: ['Wrongful dismissal', 'Discrimination', 'Settlement agreements', 'Workplace policies'],\r
    photo: PHOTO.meeting,\r
    alt: 'A lawyer in a grey suit showing a document to a client across a desk',\r
  },\r
  {\r
    name: 'Family',\r
    tag: 'Mediation first',\r
    lawyers: 5,\r
    text: 'Divorce, separation, parenting plans and prenuptial agreements. We try to settle calmly and keep children at the centre of every decision.',\r
    items: ['Divorce and separation', 'Parenting plans', 'Prenuptial agreements', 'Relocation'],\r
    photo: PHOTO.hands,\r
    alt: 'The hands of a father, a mother and a baby raised together against a grey wall',\r
  },\r
  {\r
    name: 'Real estate',\r
    tag: 'Fixed fees',\r
    lawyers: 4,\r
    text: 'Buying, selling, leasing and development, with an online tracker so you always know where your file stands.',\r
    items: ['Purchases and sales', 'Commercial leases', 'Development', 'Boundary disputes'],\r
    photo: PHOTO.tower,\r
    alt: 'A single slim tower rising into a pale evening sky',\r
  },\r
  {\r
    name: 'Wills & estates',\r
    tag: 'Home visits available',\r
    lawyers: 2,\r
    text: 'Wills, powers of attorney, trusts and estate disputes. We store your will free of charge and visit you at home when that is easier.',\r
    items: ['Wills', 'Powers of attorney', 'Trusts', 'Contested estates'],\r
    photo: PHOTO.pen,\r
    alt: 'The nib of a fountain pen writing on lined paper',\r
  },\r
];\r
\r
const MATTERS = [\r
  {\r
    no: '24-CV-01182',\r
    court: 'Superior Court',\r
    kind: 'Personal injury',\r
    result: '$4.2M',\r
    stamp: 'Settled',\r
    text: 'For a cyclist struck by a delivery truck. Settled eleven days before trial.',\r
    year: '2025',\r
  },\r
  {\r
    no: '23-CA-00471',\r
    court: 'Court of Appeal',\r
    kind: 'Commercial',\r
    result: '$12.6M',\r
    stamp: 'Upheld',\r
    text: 'Breach of a supply contract. The verdict for our client was upheld in full on appeal.',\r
    year: '2025',\r
  },\r
  {\r
    no: '24-EM-00219',\r
    court: 'Employment Tribunal',\r
    kind: 'Employment',\r
    result: '$640K',\r
    stamp: 'Settled',\r
    text: 'For a plant manager dismissed after raising safety concerns.',\r
    year: '2024',\r
  },\r
  {\r
    no: '22-FA-01930',\r
    court: 'Family Court',\r
    kind: 'Family',\r
    result: 'Custody',\r
    stamp: 'Granted',\r
    text: 'Relocation and full custody for a mother of two, agreed without a contested hearing.',\r
    year: '2024',\r
  },\r
  {\r
    no: '23-ES-00085',\r
    court: 'Probate Court',\r
    kind: 'Estates',\r
    result: '$3.1M',\r
    stamp: 'Recovered',\r
    text: 'An estate returned to three siblings after a will signed under pressure was set aside.',\r
    year: '2023',\r
  },\r
];\r
\r
const STEPS = [\r
  {\r
    mark: 'I',\r
    title: 'The first call',\r
    text: 'Within two hours of your message a partner calls you back. No assistant, no intake script. We listen, then tell you honestly whether you have a case.',\r
  },\r
  {\r
    mark: 'II',\r
    title: 'A plan in writing',\r
    text: 'Within a week you have the strategy, the likely outcomes, every step ahead, and a fixed fee or a no-win, no-fee agreement. All on one page.',\r
  },\r
  {\r
    mark: 'III',\r
    title: 'One named partner',\r
    text: 'The partner you meet runs your case and returns your calls, from the first letter to the last hearing. You will never be passed down the hall.',\r
  },\r
  {\r
    mark: 'IV',\r
    title: 'Resolution',\r
    text: 'Most matters settle on strong terms because the other side can see we are ready for trial. When they do not, we go to court and finish the work.',\r
  },\r
];\r
\r
const COUNSEL = [\r
  {\r
    name: 'Eleanor Hale',\r
    role: 'Founding partner',\r
    area: 'Litigation',\r
    bar: 'Called to the Bar, 1994',\r
    quote: 'I take every case as if it were my own family’s.',\r
    photo: PHOTO.eleanor,\r
  },\r
  {\r
    name: 'James Mercer',\r
    role: 'Founding partner',\r
    area: 'Corporate',\r
    bar: 'Called to the Bar, 1996',\r
    quote: 'Court is the last resort. A good deal is usually the first.',\r
    photo: PHOTO.james,\r
  },\r
  {\r
    name: 'Claire Whitlock',\r
    role: 'Partner',\r
    area: 'Family',\r
    bar: 'Called to the Bar, 2009',\r
    quote: 'Children come first in every family file I open.',\r
    photo: PHOTO.claire,\r
  },\r
  {\r
    name: 'Lucas Brandt',\r
    role: 'Senior associate',\r
    area: 'Employment',\r
    bar: 'Called to the Bar, 2014',\r
    quote: 'Most people only need one clear letter. I write it.',\r
    photo: PHOTO.lucas,\r
  },\r
];\r
\r
const WORDS = [\r
  {\r
    quote:\r
      'They returned every call within the hour and settled my claim without a single day in court. I never once felt like a file number.',\r
    name: 'Daniel R.',\r
    matter: 'Personal injury',\r
  },\r
  {\r
    quote:\r
      'Claire made the hardest year of my life manageable. Clear fees, clear advice, and real kindness when I needed it most.',\r
    name: 'Priya S.',\r
    matter: 'Family',\r
  },\r
  {\r
    quote:\r
      'A fixed fee, done in three weeks, and a settlement twice what my employer first offered. I wish I had called sooner.',\r
    name: 'Marcus T.',\r
    matter: 'Employment',\r
  },\r
];\r
\r
const JOURNAL = [\r
  {\r
    kind: 'Employment',\r
    date: 'Dec 2, 2026',\r
    read: '6 min read',\r
    title: 'What to do in the first 48 hours after you are let go',\r
    photo: PHOTO.writing,\r
    alt: 'A man in a blue shirt signing a document at a dark desk',\r
  },\r
  {\r
    kind: 'Estates',\r
    date: 'Nov 18, 2026',\r
    read: '4 min read',\r
    title: 'Five questions to answer before you sign a will',\r
    photo: PHOTO.shelves,\r
    alt: 'Old leather-bound books behind the glass doors of a bookcase',\r
  },\r
  {\r
    kind: 'Litigation',\r
    date: 'Oct 30, 2026',\r
    read: '8 min read',\r
    title: 'Why the best cases are the ones that never reach a courtroom',\r
    photo: PHOTO.columns,\r
    alt: 'A row of stone columns in strong sunlight, in black and white',\r
  },\r
];\r
\r
const MATTER_TYPES = ['Injury', 'Business', 'Employment', 'Family', 'Property', 'Estate', 'Other'];\r
const URGENCY = ['This week', 'This month', 'Just exploring'];\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&display=swap';\r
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
  if (!m) return '#fbf8f2';\r
  const n = parseInt(m[1]!, 16);\r
  const lin = (c: number) => {\r
    const s = c / 255;\r
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);\r
  };\r
  const l = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);\r
  return l > 0.36 ? '#14120e' : '#fbf8f2';\r
}\r
\r
/** Two letters for the seal: the first letters of the first two words. */\r
function initials(name: string) {\r
  const words = name.split(/[\\s&+]+/).filter(Boolean);\r
  return (words.length > 1 ? words[0]![0]! + words[1]![0]! : name.slice(0, 2)).toUpperCase();\r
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
      { root: scrollContainer?.current ?? null, threshold: 0.1 },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [root, scrollContainer]);\r
}\r
\r
/**\r
 * Writes --lw-p on every [data-scroll] element once per frame: 0 when the\r
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.\r
 * The CSS turns that number into the scroll effects. Also reports whether the\r
 * page has scrolled, for the navbar.\r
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
          item.style.setProperty('--lw-p', '1');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (view.top + view.height - r.top) / (view.height + r.height);\r
        item.style.setProperty('--lw-p', Math.min(1, Math.max(0, p)).toFixed(4));\r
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
/** The local time in a time zone and whether the office is open (Mon–Fri, 8:30–18:00). */\r
function useOffices() {\r
  const [now, setNow] = useState<Date | null>(null);\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const id = window.setInterval(() => setNow(new Date()), 20000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      window.clearInterval(id);\r
    };\r
  }, []);\r
  return (zone: string) => {\r
    if (!now) return { time: '--:--', open: false, known: false };\r
    const parts = new Intl.DateTimeFormat('en-US', {\r
      hour: '2-digit',\r
      minute: '2-digit',\r
      weekday: 'short',\r
      hourCycle: 'h23',\r
      timeZone: zone,\r
    }).formatToParts(now);\r
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';\r
    const minutes = Number(get('hour')) * 60 + Number(get('minute'));\r
    const weekday = !['Sat', 'Sun'].includes(get('weekday'));\r
    return {\r
      time: \`\${get('hour')}:\${get('minute')}\`,\r
      open: weekday && minutes >= 510 && minutes < 1080,\r
      known: true,\r
    };\r
  };\r
}\r
\r
/** A number that counts up once it scrolls into view. */\r
function Count({\r
  value,\r
  decimals,\r
  prefix,\r
  suffix,\r
  scrollContainer,\r
}: {\r
  value: number;\r
  decimals: number;\r
  prefix: string;\r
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
        let start = -1;\r
        const tick = (t: number) => {\r
          if (start < 0) start = t;\r
          const p = Math.min(1, Math.max(0, (t - start) / 1800));\r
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
  const text = Math.max(0, n).toLocaleString('en-US', {\r
    minimumFractionDigits: decimals,\r
    maximumFractionDigits: decimals,\r
  });\r
  return (\r
    <span ref={ref} data-lw-count="">\r
      {prefix}\r
      {text}\r
      {suffix}\r
    </span>\r
  );\r
}\r
\r
/** A circle of text around the firm's initials. Turns slowly, and with the page. */\r
function Seal({ brand, id }: { brand: string; id: string }) {\r
  const ring = \`\${brand.toUpperCase()} · ATTORNEYS AT LAW · EST. 1994 · \`;\r
  return (\r
    <div\r
      data-lw-seal=""\r
      className="[position:absolute] [top:clamp(-70px,_-5cqi,_-40px)] [right:14px] [width:clamp(104px,_13cqi,_214px)] [aspect-ratio:1] [filter:drop-shadow(0_18px_26px_rgba(0,_0,_0,_0.35))] [animation:lw-press_0.9s_cubic-bezier(0.3,_1.5,_0.5,_1)_1.2s_both]"\r
      data-scroll\r
      aria-hidden="true"\r
    >\r
      <svg\r
        viewBox="0 0 200 200"\r
        data-lw-seal-svg=""\r
        className="[width:100%] [height:100%] [overflow:visible] [transform:rotate(calc(var(--lw-p,_0)_*_200deg))]"\r
      >\r
        <defs>\r
          <path id={id} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />\r
        </defs>\r
        <circle cx="100" cy="100" r="96" data-lw-seal-disc="" className="[fill:var(--lw-accent)]" />\r
        <circle\r
          cx="100"\r
          cy="100"\r
          r="88"\r
          data-lw-seal-rule=""\r
          className="[fill:none] [stroke:var(--lw-on-accent)] [stroke-opacity:0.45] [stroke-width:0.8]"\r
        />\r
        <circle\r
          cx="100"\r
          cy="100"\r
          r="58"\r
          data-lw-seal-rule=""\r
          className="[fill:none] [stroke:var(--lw-on-accent)] [stroke-opacity:0.45] [stroke-width:0.8]"\r
        />\r
        <g data-lw-seal-ring="" className="[transform-origin:100px_100px] [animation:lw-spin_48s_linear_infinite]">\r
          <text style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-lw-seal-text=""\r
            className="[fill:var(--lw-on-accent)] [font-family:var(--lw-sans)] [font-size:12.5px] [font-weight:600] [letter-spacing:0.08em]"\r
          >\r
            <textPath href={\`#\${id}\`} textLength="462" lengthAdjust="spacingAndGlyphs">\r
              {ring}\r
            </textPath>\r
          </text>\r
        </g>\r
      </svg>\r
      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
        data-lw-seal-mark=""\r
        className="[position:absolute] [inset:0] [display:grid] [place-items:center] [color:var(--lw-on-accent)] [font-family:var(--lw-display)] [font-size:clamp(26px,_3.4cqi,_54px)] [letter-spacing:0.02em]"\r
      >\r
        {initials(brand)}\r
      </span>\r
    </div>\r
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
    document.fonts?.ready.then(fit);\r
  }, [text]);\r
  return (\r
    <svg style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
      data-lw-wordmark=""\r
      className="[width:calc(100%_-_var(--lw-gutter)_*_2)] [height:auto] [margin:clamp(60px,_7cqi,_120px)_var(--lw-gutter)_0] [overflow:visible]"\r
      viewBox={box}\r
      aria-hidden="true"\r
    >\r
      <text ref={ref} x="0" y="0">\r
        {text}\r
      </text>\r
    </svg>\r
  );\r
}\r
\r
export default function LawFirmTemplate({\r
  brand = 'Hale & Mercer',\r
  theme = 'dark',\r
  decoration = 'default',\r
  accent = '#B8432C',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: LawFirmTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const files = useRef<HTMLDivElement>(null);\r
  const drag = useRef({ on: false, x: 0, left: 0, moved: false });\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  const [area, setArea] = useState(0);\r
  const [step, setStep] = useState(0);\r
  const [word, setWord] = useState(0);\r
  const [hold, setHold] = useState(false);\r
  const [filesAt, setFilesAt] = useState(0);\r
  const [matter, setMatter] = useState('');\r
  const [urgency, setUrgency] = useState(URGENCY[0]);\r
  const [sent, setSent] = useState('');\r
  const office = useOffices();\r
  useFonts(fonts);\r
  useReveal(root, scrollContainer);\r
  useScrollProgress(root, scrollContainer, setScrolled);\r
\r
  // Close the contents menu with Escape.\r
  useEffect(() => {\r
    if (!menu) return;\r
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);\r
    window.addEventListener('keydown', key);\r
    return () => window.removeEventListener('keydown', key);\r
  }, [menu]);\r
\r
  // Client words turn every seven seconds, unless the reader is on them.\r
  useEffect(() => {\r
    if (hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;\r
    const id = window.setTimeout(() => setWord((i) => (i + 1) % WORDS.length), 7000);\r
    return () => window.clearTimeout(id);\r
  }, [word, hold]);\r
\r
  // The step in the middle of the view is the active one.\r
  useEffect(() => {\r
    const el = root.current;\r
    if (!el || !('IntersectionObserver' in window)) return;\r
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-step]'));\r
    const io = new IntersectionObserver(\r
      (entries) => {\r
        entries.forEach((e) => {\r
          if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset['step']));\r
        });\r
      },\r
      { root: scrollContainer?.current ?? null, rootMargin: '-45% 0px -45% 0px' },\r
    );\r
    items.forEach((i) => io.observe(i));\r
    return () => io.disconnect();\r
  }, [scrollContainer]);\r
\r
  // Case files: drag with a mouse, and keep the progress line in step.\r
  const onFiles = () => {\r
    const el = files.current;\r
    if (!el) return;\r
    const max = el.scrollWidth - el.clientWidth;\r
    setFilesAt(max > 0 ? el.scrollLeft / max : 0);\r
  };\r
  const grab = (e: PointerEvent<HTMLDivElement>) => {\r
    if (e.pointerType !== 'mouse' || !files.current) return;\r
    drag.current = { on: true, x: e.clientX, left: files.current.scrollLeft, moved: false };\r
  };\r
  const pull = (e: PointerEvent<HTMLDivElement>) => {\r
    const d = drag.current;\r
    if (!d.on || !files.current) return;\r
    const dx = e.clientX - d.x;\r
    if (!d.moved && Math.abs(dx) > 4) {\r
      d.moved = true;\r
      files.current.setAttribute('data-dragging', '');\r
    }\r
    if (d.moved) files.current.scrollLeft = d.left - dx;\r
  };\r
  const drop = () => {\r
    drag.current.on = false;\r
    files.current?.removeAttribute('data-dragging');\r
  };\r
  const page = (dir: number) => {\r
    const el = files.current;\r
    if (!el) return;\r
    const card = el.querySelector<HTMLElement>('[data-file]');\r
    el.scrollBy({ left: dir * (card ? card.offsetWidth + 16 : el.clientWidth * 0.8), behavior: 'smooth' });\r
  };\r
\r
  const send = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    const n = String(Math.floor(1000 + Math.random() * 9000));\r
    setSent(\`\${initials(brand)}-\${new Date().getFullYear()}-\${n}\`);\r
  };\r
\r
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.\r
  const [year, setYear] = useState(2026);\r
  useEffect(() => {\r
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));\r
    return () => cancelAnimationFrame(frame);\r
  }, []);\r
  const words = STATEMENT.split(' ');\r
  const q = WORDS[word]!;\r
  const sealId = \`lw-seal-\${initials(brand).toLowerCase()}\`;\r
  const links = [\r
    { n: '1', label: 'Practice', long: 'Practice areas', href: '#lw-practice', page: '02' },\r
    { n: '2', label: 'Results', long: 'Results', href: '#lw-results', page: '03' },\r
    { n: '3', label: 'Counsel', long: 'Our counsel', href: '#lw-counsel', page: '05' },\r
    { n: '4', label: 'Journal', long: 'Journal', href: '#lw-journal', page: '07' },\r
  ];\r
  const contents = [\r
    ...links,\r
    { n: '5', label: 'Contact', long: 'Book a consultation', href: '#lw-consult', page: '08' },\r
  ];\r
  const go = () => setMenu(false);\r
\r
  return (\r
    <div\r
      ref={root}\r
      data-law-template=""\r
      className={className}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--lw-accent': \`var(--cg-accent, \${accent})\`, '--lw-on-accent': textOn(accent) } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      {/* ── Navbar ─────────────────────────────────────────────── */}\r
      <header\r
        data-lw-nav=""\r
        className="[position:sticky] [top:0] [z-index:30] [display:flex] [align-items:center] [gap:24px] [padding:16px_var(--lw-gutter)] [border-bottom:1px_solid_transparent] [transition:background-color_0.4s_ease,_border-color_0.4s_ease,_padding_0.4s_ease]"\r
        data-scrolled={scrolled || undefined}\r
        data-open={menu || undefined}\r
      >\r
        <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
          href="#lw-top"\r
          data-lw-brand=""\r
          className="[display:inline-flex] [align-items:center] [gap:12px] [flex-shrink:0]"\r
          onClick={go}\r
        >\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
            data-lw-brand-seal=""\r
            className="[display:grid] [place-items:center] [width:36px] [height:36px] [border-radius:50%] [background:var(--lw-accent)] [color:var(--lw-on-accent)] [font-family:var(--lw-display)] [font-size:14px] [letter-spacing:0.04em] [box-shadow:inset_0_0_0_3px_var(--lw-accent),_inset_0_0_0_4px_color-mix(in_srgb,_var(--lw-on-accent)_45%,_transparent)]"\r
            aria-hidden="true"\r
          >\r
            {initials(brand)}\r
          </span>\r
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
            data-lw-brand-name=""\r
            className="[font-family:var(--lw-display)] [font-size:21px] [letter-spacing:0.01em] [white-space:nowrap]"\r
          >\r
            {brand}\r
          </span>\r
        </a>\r
        <nav\r
          data-lw-links=""\r
          className="[display:none] [gap:clamp(20px,_2.4cqi,_40px)] [margin:0_auto]"\r
          aria-label="Main"\r
        >\r
          {links.map((l) => (\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              key={l.href}\r
              href={l.href}\r
              data-lw-link=""\r
              className="[position:relative] [display:inline-flex] [align-items:baseline] [gap:7px] [padding:6px_0] [font-family:var(--lw-sans)] [font-size:14px] [font-weight:500]"\r
            >\r
              <span data-lw-link-n="" className="[font-size:11px] [color:var(--lw-accent)]">\r
                §{l.n}\r
              </span>\r
              {l.label}\r
            </a>\r
          ))}\r
        </nav>\r
        <div data-lw-nav-end="" className="[display:flex] [align-items:center] [gap:20px] [margin-left:auto]">\r
          <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            href={TEL}\r
            data-lw-nav-phone=""\r
            className="[display:none] [font-family:var(--lw-sans)] [font-size:14px] [font-variant-numeric:tabular-nums] [color:var(--lw-muted)] [transition:color_0.3s_ease]"\r
          >\r
            {PHONE}\r
          </a>\r
          <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            href="#lw-consult"\r
            data-lw-nav-cta=""\r
            className="[display:none] [padding:10px_18px] [border-radius:2px] [background:var(--lw-fg)] [color:var(--lw-bg)] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:600] [transition:background-color_0.3s_ease]"\r
            onClick={go}\r
          >\r
            Book a consultation\r
          </a>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            type="button"\r
            data-lw-menu-btn=""\r
            className="[display:inline-flex] [align-items:center] [gap:12px] [padding:8px_0] [border:0] [background:none] [color:inherit] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:600] [letter-spacing:0.12em] [text-transform:uppercase] [cursor:pointer]"\r
            aria-expanded={menu}\r
            aria-controls="lw-contents"\r
            onClick={() => setMenu((m) => !m)}\r
          >\r
            <span data-lw-menu-label="">{menu ? 'Close' : 'Contents'}</span>\r
            <span data-lw-menu-icon="" className="[position:relative] [width:22px] [height:10px]" aria-hidden="true" />\r
          </button>\r
        </div>\r
        <div\r
          id="lw-contents"\r
          data-lw-contents=""\r
          className="[position:absolute] [top:100%] [left:0] [right:0] [max-height:calc(100vh_-_64px)] [overflow-y:auto] [padding:26px_var(--lw-gutter)_32px] [background:var(--lw-bg)] [border-bottom:1px_solid_var(--lw-line)] [clip-path:inset(0_0_100%_0)] [visibility:hidden] [transition:clip-path_0.6s_var(--lw-ease),_visibility_0s_linear_0.6s]"\r
          aria-hidden={!menu}\r
        >\r
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-lw-contents-head=""\r
            className="[display:flex] [justify-content:space-between] [padding-bottom:12px] [border-bottom:1px_solid_var(--lw-line-strong)] [font-family:var(--lw-sans)] [font-size:11px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-faint)]"\r
          >\r
            <span>Contents</span>\r
            <span>Page</span>\r
          </p>\r
          <ol data-lw-contents-list="">\r
            {contents.map((l, i) => (\r
              <li key={l.href} style={{ '--lw-i': i } as CSSProperties}>\r
                <a\r
                  href={l.href}\r
                  data-lw-contents-link=""\r
                  className="[display:flex] [align-items:center] [gap:14px] [padding:16px_0] [border-bottom:1px_solid_var(--lw-line)]"\r
                  tabIndex={menu ? 0 : -1}\r
                  onClick={go}\r
                >\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-lw-contents-n=""\r
                    className="[width:3ch] [font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-accent)]"\r
                  >\r
                    §{l.n}\r
                  </span>\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-lw-contents-name=""\r
                    className="[font-family:var(--lw-display)] [font-size:clamp(28px,_7cqi,_46px)] [line-height:1.05] [transition:transform_0.4s_var(--lw-ease)]"\r
                  >\r
                    {l.long}\r
                  </span>\r
                  <span\r
                    data-lw-leader=""\r
                    className="[flex:1] [min-width:18px] [height:0] [border-bottom:2px_dotted_var(--lw-line-strong)]"\r
                    aria-hidden="true"\r
                  />\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-lw-contents-page=""\r
                    className="[font-family:var(--lw-sans)] [font-size:13px] [font-variant-numeric:tabular-nums] [color:var(--lw-muted)]"\r
                  >\r
                    {l.page}\r
                  </span>\r
                </a>\r
              </li>\r
            ))}\r
          </ol>\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-lw-contents-foot=""\r
            className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [gap:8px_20px] [margin-top:24px] [font-family:var(--lw-sans)] [font-size:14px] [color:var(--lw-muted)]"\r
          >\r
            <a href={TEL} tabIndex={menu ? 0 : -1}>\r
              {PHONE}\r
            </a>\r
            <span>A partner replies within two hours</span>\r
          </div>\r
        </div>\r
      </header>\r
\r
      <main>\r
        {/* ── Hero ──────────────────────────────────────────────── */}\r
        <section\r
          id="lw-top"\r
          data-lw-hero=""\r
          className="[padding:clamp(18px,_2cqi,_34px)_var(--lw-gutter)_clamp(56px,_7cqi,_120px)]"\r
          aria-labelledby="lw-hero-title"\r
        >\r
          <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-lw-hero-meta=""\r
            className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [gap:6px_20px] [padding-bottom:14px] [border-bottom:1px_solid_var(--lw-line)] [font-family:var(--lw-sans)] [font-size:11px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-muted)]"\r
          >\r
            <span>Attorneys at law</span>\r
            <span>Toronto · New York</span>\r
            <span data-lw-hide-sm="" className="[display:none]">\r
              Litigation · Corporate · Private client\r
            </span>\r
            <span>Est. 1994</span>\r
          </div>\r
          <div\r
            data-lw-hero-head=""\r
            className="[display:grid] [grid-template-columns:minmax(0,_1fr)] [gap:clamp(14px,_1.6cqi,_28px)] [padding:clamp(28px,_4cqi,_72px)_0_clamp(30px,_4cqi,_64px)]"\r
          >\r
            <ol data-lw-lines="" className="[display:none]" aria-hidden="true">\r
              {Array.from({ length: 9 }, (_, i) => (\r
                <li key={i}>{i + 1}</li>\r
              ))}\r
            </ol>\r
            <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
              id="lw-hero-title"\r
              data-lw-hero-title=""\r
              className="[font-family:var(--lw-display)] [font-size:clamp(48px,_10.4cqi,_214px)] [line-height:0.92] [letter-spacing:-0.025em]"\r
            >\r
              <span\r
                data-lw-line=""\r
                className="[display:block] [overflow:hidden] [padding-bottom:0.2em] [margin-bottom:-0.2em]"\r
              >\r
                <span style={{ '--lw-i': 0 } as CSSProperties}>Counsel for</span>\r
              </span>\r
              <span\r
                data-lw-line=""\r
                className="[display:block] [overflow:hidden] [padding-bottom:0.2em] [margin-bottom:-0.2em]"\r
              >\r
                <span style={{ '--lw-i': 1 } as CSSProperties}>the moments that</span>\r
              </span>\r
              <span\r
                data-lw-line=""\r
                className="[display:block] [overflow:hidden] [padding-bottom:0.2em] [margin-bottom:-0.2em]"\r
              >\r
                <span style={{ '--lw-i': 2 } as CSSProperties}>\r
                  <em>decide</em> everything.\r
                </span>\r
              </span>\r
            </h1>\r
          </div>\r
          <div data-lw-hero-body="" className="[display:grid] [gap:clamp(40px,_5cqi,_80px)]">\r
            <div\r
              data-lw-hero-intro=""\r
              className="[display:flex] [flex-direction:column] [animation:lw-fade-up_1s_var(--lw-ease)_0.55s_both]"\r
            >\r
              <p data-lw-lede="" className="[font-size:clamp(18px,_1.5cqi,_22px)] [line-height:1.55] [max-width:34ch]">\r
                A litigation and private client firm that takes on fewer cases than most, and sees every one of them\r
                through, from the first call to the final word.\r
              </p>\r
              <div\r
                data-lw-hero-actions=""\r
                className="[display:flex] [flex-wrap:wrap] [align-items:center] [gap:16px_26px] [margin:30px_0_36px]"\r
              >\r
                <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  href="#lw-consult"\r
                  data-lw-button=""\r
                  className="[display:inline-flex] [align-items:center] [gap:14px] [padding:17px_26px] [border:0] [border-radius:2px] [background:var(--lw-accent)] [color:var(--lw-on-accent)] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:600] [letter-spacing:0.02em] [cursor:pointer] [transition:transform_0.35s_var(--lw-ease),_box-shadow_0.35s_var(--lw-ease)]"\r
                >\r
                  Book a free consultation\r
                  <span aria-hidden="true">→</span>\r
                </a>\r
                <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  href="#lw-results"\r
                  data-lw-text-link=""\r
                  className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration, linear-gradient(currentColor,_currentColor)),_var(--cg-decoration, linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"\r
                >\r
                  See our results\r
                </a>\r
              </div>\r
              <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-promises=""\r
                className="[border-top:1px_solid_var(--lw-line)] [font-family:var(--lw-sans)] [font-size:14px] [color:var(--lw-muted)]"\r
              >\r
                <li>A partner replies within two hours</li>\r
                <li>First meeting free of charge</li>\r
                <li>No win, no fee on injury claims</li>\r
              </ul>\r
            </div>\r
            <figure data-lw-hero-figure="" className="[position:relative]" data-scroll>\r
              <div\r
                data-lw-hero-frame=""\r
                className="[position:relative] [overflow:hidden] [aspect-ratio:4_/_3] [background:var(--lw-photo)] [animation:lw-unveil_1.4s_var(--lw-ease)_0.3s_both]"\r
              >\r
                <img\r
                  data-lw-hero-img=""\r
                  className="[width:100%] [height:118%] [object-fit:cover] [filter:grayscale(0.35)_sepia(0.12)_contrast(1.06)] [transform:translateY(calc(var(--lw-p,_0)_*_-14%))_scale(1.02)] [will-change:transform]"\r
                  src={photo(PHOTO.library, 1800)}\r
                  srcSet={srcSet(PHOTO.library)}\r
                  sizes="(min-width: 900px) 66vw, 100vw"\r
                  alt="A long library with dark wooden shelves of old books and white marble busts"\r
                  fetchPriority="high"\r
                />\r
              </div>\r
              <figcaption style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-caption=""\r
                className="[display:flex] [justify-content:space-between] [gap:16px] [margin-top:12px] [font-family:var(--lw-sans)] [font-size:11px] [letter-spacing:0.12em] [text-transform:uppercase] [color:var(--lw-faint)]"\r
              >\r
                <span>Plate I</span>\r
                <span>The reading room, where every case begins</span>\r
              </figcaption>\r
              <Seal brand={brand} id={sealId} />\r
            </figure>\r
          </div>\r
        </section>\r
\r
        {/* ── Honours ledger ────────────────────────────────────── */}\r
        <section\r
          data-lw-ledger=""\r
          className="[overflow:hidden] [border-block:1px_solid_var(--lw-line)] [padding:20px_0]"\r
          aria-label="Honours"\r
        >\r
          <div\r
            data-lw-ledger-track=""\r
            className="[display:flex] [width:max-content] [animation:lw-marquee_46s_linear_infinite]"\r
          >\r
            {[0, 1].map((copy) => (\r
              <ul key={copy} data-lw-ledger-row="" className="[display:flex]" aria-hidden={copy === 1 || undefined}>\r
                {HONOURS.map((h) => (\r
                  <li\r
                    key={h.body}\r
                    data-lw-honour=""\r
                    className="[display:flex] [align-items:baseline] [gap:14px] [padding:0_clamp(26px,_3cqi,_48px)] [border-right:1px_solid_var(--lw-line)] [white-space:nowrap]"\r
                  >\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      data-lw-honour-body=""\r
                      className="[font-family:var(--lw-display)] [font-size:clamp(19px,_1.8cqi,_26px)]"\r
                    >\r
                      {h.body}\r
                    </span>\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      data-lw-honour-prize=""\r
                      className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:500] [letter-spacing:0.1em] [text-transform:uppercase] [color:var(--lw-muted)]"\r
                    >\r
                      {h.prize}\r
                    </span>\r
                    <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      data-lw-honour-year=""\r
                      className="[font-family:var(--lw-sans)] [font-size:12px] [font-variant-numeric:tabular-nums] [color:var(--lw-accent)]"\r
                    >\r
                      {h.year}\r
                    </span>\r
                  </li>\r
                ))}\r
              </ul>\r
            ))}\r
          </div>\r
        </section>\r
\r
        {/* ── The firm ──────────────────────────────────────────── */}\r
        <section\r
          data-lw-firm=""\r
          className="[display:grid] [gap:36px] [padding:var(--lw-space)_var(--lw-gutter)]"\r
          aria-labelledby="lw-firm-title"\r
        >\r
          <aside data-lw-margin="">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-section-no=""\r
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
            >\r
              § 01\r
            </p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
              id="lw-firm-title"\r
              data-lw-section-name=""\r
              className="[font-family:var(--lw-display)] [font-size:clamp(26px,_2.4cqi,_36px)] [line-height:1.1] [margin-top:10px]"\r
            >\r
              The firm\r
            </h2>\r
            <p\r
              data-lw-marginalia=""\r
              className="[max-width:28ch] [margin-top:22px] [padding-left:14px] [border-left:1px_solid_var(--lw-accent)] [font-size:15px] [font-style:italic] [line-height:1.55] [color:var(--lw-muted)]"\r
            >\r
              Founded by Eleanor Hale and James Mercer in a two-room office above a bakery on Queen Street.\r
            </p>\r
          </aside>\r
          <div data-lw-firm-body="">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-statement=""\r
              className="[font-family:var(--lw-display)] [font-size:clamp(30px,_4.5cqi,_86px)] [line-height:1.14] [letter-spacing:-0.012em] [max-width:24ch]"\r
              data-scroll\r
            >\r
              {words.map((w, i) => (\r
                <span\r
                  key={i}\r
                  data-lw-word=""\r
                  className="[position:relative] [display:inline-block] [margin-right:0.24em]"\r
                  style={{ '--lw-w': i / words.length } as CSSProperties}\r
                >\r
                  {w}\r
                </span>\r
              ))}\r
            </p>\r
            <dl\r
              data-lw-facts=""\r
              className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [margin-top:clamp(56px,_7cqi,_112px)] [border-top:1px_solid_var(--lw-line-strong)]"\r
            >\r
              {FACTS.map((f, i) => (\r
                <div\r
                  key={f.label}\r
                  data-lw-fact=""\r
                  className="[display:flex] [flex-direction:column-reverse] [justify-content:flex-end] [gap:10px] [padding:24px_16px_24px_0] [border-bottom:1px_solid_var(--lw-line)]"\r
                  data-reveal\r
                  style={{ '--lw-i': i } as CSSProperties}\r
                >\r
                  <dt>\r
                    {f.label}\r
                    {f.note && (\r
                      <sup data-lw-note-ref="" className="[margin-left:2px] [color:var(--lw-accent)]">\r
                        *\r
                      </sup>\r
                    )}\r
                  </dt>\r
                  <dd>\r
                    <Count\r
                      value={f.value}\r
                      decimals={f.decimals}\r
                      prefix={f.prefix}\r
                      suffix={f.suffix}\r
                      scrollContainer={scrollContainer}\r
                    />\r
                  </dd>\r
                </div>\r
              ))}\r
            </dl>\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-footnote=""\r
              className="[font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-faint)] [margin-top:18px]"\r
            >\r
              * Past results do not guarantee a similar outcome in your matter.\r
            </p>\r
          </div>\r
        </section>\r
\r
        {/* ── Practice areas ────────────────────────────────────── */}\r
        <section\r
          id="lw-practice"\r
          data-lw-practice=""\r
          className="[padding:var(--lw-space)_0] [border-top:1px_solid_var(--lw-line)]"\r
          aria-labelledby="lw-practice-title"\r
        >\r
          <div\r
            data-lw-head=""\r
            className="[display:grid] [gap:14px] [padding:0_var(--lw-gutter)] [margin-bottom:clamp(40px,_5cqi,_84px)]"\r
          >\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-section-no=""\r
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
            >\r
              § 02\r
            </p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
              id="lw-practice-title"\r
              data-lw-title=""\r
              className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"\r
            >\r
              Six practices, <em>one standard</em>\r
            </h2>\r
            <p\r
              data-lw-head-note=""\r
              className="[font-size:17px] [line-height:1.55] [color:var(--lw-muted)] [max-width:40ch]"\r
            >\r
              Every matter is led by a partner who has practised in that field for at least ten years.\r
            </p>\r
          </div>\r
          <ol data-lw-clauses="" className="[margin:0_var(--lw-gutter)] [border-top:1px_solid_var(--lw-line-strong)]">\r
            {PRACTICE.map((p, i) => {\r
              const open = area === i;\r
              return (\r
                <li\r
                  key={p.name}\r
                  data-lw-clause=""\r
                  className="[border-bottom:1px_solid_var(--lw-line)]"\r
                  data-open={open || undefined}\r
                >\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} data-lw-clause-h="">\r
                    <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      type="button"\r
                      data-lw-clause-btn=""\r
                      className="[display:flex] [align-items:center] [gap:clamp(12px,_1.6cqi,_26px)] [width:100%] [padding:clamp(18px,_2.2cqi,_32px)_0] [border:0] [background:none] [color:inherit] [font:inherit] [text-align:left] [cursor:pointer]"\r
                      aria-expanded={open}\r
                      aria-controls={\`lw-area-\${i}\`}\r
                      onClick={() => setArea(open ? -1 : i)}\r
                    >\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        data-lw-clause-n=""\r
                        className="[width:3ch] [flex-shrink:0] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [font-variant-numeric:tabular-nums] [color:var(--lw-accent)]"\r
                      >\r
                        2.{i + 1}\r
                      </span>\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        data-lw-clause-name=""\r
                        className="[font-family:var(--lw-display)] [font-size:clamp(28px,_4.6cqi,_84px)] [line-height:1] [letter-spacing:-0.015em] [transition:transform_0.5s_var(--lw-ease),_color_0.3s_ease]"\r
                      >\r
                        {p.name}\r
                      </span>\r
                      <span\r
                        data-lw-leader=""\r
                        className="[flex:1] [min-width:18px] [height:0] [border-bottom:2px_dotted_var(--lw-line-strong)]"\r
                        aria-hidden="true"\r
                      />\r
                      <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                        data-lw-clause-tag=""\r
                        className="[display:none] [font-family:var(--lw-sans)] [font-size:13px] [color:var(--lw-muted)] [white-space:nowrap]"\r
                      >\r
                        {p.tag}\r
                      </span>\r
                      <span\r
                        data-lw-clause-plus=""\r
                        className="[position:relative] [width:18px] [height:18px] [flex-shrink:0]"\r
                        aria-hidden="true"\r
                      />\r
                    </button>\r
                  </h3>\r
                  <div\r
                    id={\`lw-area-\${i}\`}\r
                    data-lw-clause-panel=""\r
                    className="[display:grid] [grid-template-rows:0fr] [visibility:hidden] [transition:grid-template-rows_0.7s_var(--lw-ease),_visibility_0s_linear_0.7s]"\r
                    role="region"\r
                    aria-label={p.name}\r
                  >\r
                    <div data-lw-clause-inner="" className="[display:grid] [gap:26px] [min-height:0] [overflow:hidden]">\r
                      <div\r
                        data-lw-clause-copy=""\r
                        className="[display:flex] [flex-direction:column] [gap:22px] [padding-bottom:6px]"\r
                      >\r
                        <p\r
                          data-lw-clause-text=""\r
                          className="[font-size:clamp(17px,_1.4cqi,_21px)] [line-height:1.6] [max-width:44ch]"\r
                        >\r
                          {p.text}\r
                        </p>\r
                        <ul style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          data-lw-clause-items=""\r
                          className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [column-gap:18px] [font-family:var(--lw-sans)] [font-size:14px] [color:var(--lw-muted)] [max-width:520px]"\r
                        >\r
                          {p.items.map((it) => (\r
                            <li key={it}>{it}</li>\r
                          ))}\r
                        </ul>\r
                        <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          data-lw-clause-meta=""\r
                          className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.12em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
                        >\r
                          {p.lawyers} {p.lawyers === 1 ? 'lawyer' : 'lawyers'} in this practice\r
                        </p>\r
                      </div>\r
                      <div\r
                        data-lw-clause-photo=""\r
                        className="[overflow:hidden] [aspect-ratio:4_/_3] [margin-bottom:clamp(24px,_3cqi,_44px)] [background:var(--lw-photo)] [clip-path:inset(0_0_100%_0)] [transition:clip-path_0.9s_var(--lw-ease)_0.1s]"\r
                      >\r
                        <img\r
                          src={photo(p.photo, 1200, 900)}\r
                          srcSet={\`\${photo(p.photo, 600, 450)} 600w, \${photo(p.photo, 1200, 900)} 1200w\`}\r
                          sizes="(min-width: 900px) 40vw, 90vw"\r
                          alt={p.alt}\r
                          loading="lazy"\r
                        />\r
                      </div>\r
                    </div>\r
                  </div>\r
                </li>\r
              );\r
            })}\r
          </ol>\r
        </section>\r
\r
        {/* ── Results: case files ───────────────────────────────── */}\r
        <section\r
          id="lw-results"\r
          data-lw-results=""\r
          className="[padding:var(--lw-space)_0] [background:var(--lw-panel)]"\r
          aria-labelledby="lw-results-title"\r
        >\r
          <div\r
            data-lw-head=""\r
            data-lw-head--row=""\r
            className="[display:grid] [gap:14px] [padding:0_var(--lw-gutter)] [margin-bottom:clamp(40px,_5cqi,_84px)]"\r
          >\r
            <div>\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-section-no=""\r
                className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
              >\r
                § 03\r
              </p>\r
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                id="lw-results-title"\r
                data-lw-title=""\r
                className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"\r
              >\r
                The record <em>speaks</em>\r
              </h2>\r
            </div>\r
            <div data-lw-files-ctrl="" className="[display:flex] [gap:10px]">\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                type="button"\r
                data-lw-round=""\r
                className="[display:grid] [place-items:center] [width:52px] [height:52px] [border:1px_solid_var(--lw-line-strong)] [border-radius:50%] [background:none] [color:inherit] [font-family:var(--lw-sans)] [font-size:18px] [cursor:pointer] [transition:background-color_0.3s_ease,_color_0.3s_ease,_border-color_0.3s_ease]"\r
                aria-label="Previous case"\r
                onClick={() => page(-1)}\r
              >\r
                ←\r
              </button>\r
              <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                type="button"\r
                data-lw-round=""\r
                className="[display:grid] [place-items:center] [width:52px] [height:52px] [border:1px_solid_var(--lw-line-strong)] [border-radius:50%] [background:none] [color:inherit] [font-family:var(--lw-sans)] [font-size:18px] [cursor:pointer] [transition:background-color_0.3s_ease,_color_0.3s_ease,_border-color_0.3s_ease]"\r
                aria-label="Next case"\r
                onClick={() => page(1)}\r
              >\r
                →\r
              </button>\r
            </div>\r
          </div>\r
          <div\r
            ref={files}\r
            data-lw-files=""\r
            className="[display:flex] [gap:16px] [padding:8px_var(--lw-gutter)_28px] [overflow-x:auto] [scroll-snap-type:x_mandatory] [scroll-padding-inline:var(--lw-gutter)] [scrollbar-width:none] [cursor:grab] [outline-offset:-2px]"\r
            onScroll={onFiles}\r
            onPointerDown={grab}\r
            onPointerMove={pull}\r
            onPointerUp={drop}\r
            onPointerLeave={drop}\r
            onClickCapture={(e) => {\r
              if (drag.current.moved) {\r
                e.preventDefault();\r
                e.stopPropagation();\r
                drag.current.moved = false;\r
              }\r
            }}\r
            tabIndex={0}\r
            role="region"\r
            aria-label="Case files, scroll sideways"\r
          >\r
            {MATTERS.map((m, i) => (\r
              <article\r
                key={m.no}\r
                data-lw-file=""\r
                className="[position:relative] [display:flex] [flex-direction:column] [flex:0_0_clamp(272px,_29cqi,_430px)] [min-height:clamp(380px,_32cqi,_480px)] [padding:22px_clamp(20px,_2cqi,_30px)_26px] [scroll-snap-align:start] [background:var(--lw-bg)] [border:1px_solid_var(--lw-line)] [border-top:3px_solid_var(--lw-fg)] [transition:transform_0.5s_var(--lw-ease)]"\r
                data-file\r
                data-reveal\r
                style={{ '--lw-i': i } as CSSProperties}\r
              >\r
                <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-file-tab=""\r
                  className="[display:flex] [justify-content:space-between] [gap:12px] [padding-bottom:12px] [border-bottom:1px_dashed_var(--lw-line-strong)] [font-family:var(--lw-sans)] [font-size:11px] [font-weight:600] [letter-spacing:0.1em] [text-transform:uppercase] [font-variant-numeric:tabular-nums] [color:var(--lw-muted)]"\r
                >\r
                  <span>Case No. {m.no}</span>\r
                  <span>{m.year}</span>\r
                </div>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-file-court=""\r
                  className="[margin-top:18px] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:500] [color:var(--lw-muted)]"\r
                >\r
                  {m.court}\r
                </p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-file-result=""\r
                  className="[margin-top:auto] [padding-top:40px] [font-family:var(--lw-display)] [font-size:clamp(54px,_5.8cqi,_100px)] [line-height:1] [letter-spacing:-0.03em]"\r
                >\r
                  {m.result}\r
                </p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-file-kind=""\r
                  className="[margin-top:10px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
                >\r
                  {m.kind}\r
                </p>\r
                <p\r
                  data-lw-file-text=""\r
                  className="[margin-top:12px] [font-size:15px] [line-height:1.55] [color:var(--lw-muted)]"\r
                >\r
                  {m.text}\r
                </p>\r
                <span data-lw-stamp="">{m.stamp}</span>\r
              </article>\r
            ))}\r
            <a\r
              href="#lw-consult"\r
              data-lw-file=""\r
              data-lw-file--cta=""\r
              className="[position:relative] [display:flex] [flex-direction:column] [flex:0_0_clamp(272px,_29cqi,_430px)] [min-height:clamp(380px,_32cqi,_480px)] [padding:22px_clamp(20px,_2cqi,_30px)_26px] [scroll-snap-align:start] [background:var(--lw-bg)] [border:1px_solid_var(--lw-line)] [border-top:3px_solid_var(--lw-fg)] [transition:transform_0.5s_var(--lw-ease)]"\r
              draggable={false}\r
            >\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-file-court=""\r
                className="[margin-top:18px] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:500] [color:var(--lw-muted)]"\r
              >\r
                Your matter\r
              </span>\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-file-result=""\r
                className="[margin-top:auto] [padding-top:40px] [font-family:var(--lw-display)] [font-size:clamp(54px,_5.8cqi,_100px)] [line-height:1] [letter-spacing:-0.03em]"\r
              >\r
                Next?\r
              </span>\r
              <span\r
                data-lw-file-text=""\r
                className="[margin-top:12px] [font-size:15px] [line-height:1.55] [color:var(--lw-muted)]"\r
              >\r
                Tell us what happened. A partner will call you back today.\r
              </span>\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-text-link=""\r
                className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration, linear-gradient(currentColor,_currentColor)),_var(--cg-decoration, linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"\r
              >\r
                Start a case review\r
              </span>\r
            </a>\r
          </div>\r
          <div\r
            data-lw-files-bar=""\r
            className="[height:2px] [margin:0_var(--lw-gutter)] [background:var(--lw-line)]"\r
            aria-hidden="true"\r
          >\r
            <span style={{ '--lw-at': filesAt } as CSSProperties} />\r
          </div>\r
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-lw-footnote=""\r
            className="[font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-faint)] [margin-top:18px]"\r
          >\r
            Case numbers are shortened. Past results do not guarantee a similar outcome.\r
          </p>\r
        </section>\r
\r
        {/* ── How we work ───────────────────────────────────────── */}\r
        <section\r
          data-lw-approach=""\r
          className="[display:grid] [gap:48px] [padding:var(--lw-space)_var(--lw-gutter)]"\r
          aria-labelledby="lw-approach-title"\r
        >\r
          <div data-lw-approach-pin="">\r
            <figure\r
              data-lw-approach-figure=""\r
              className="[position:relative] [overflow:hidden] [aspect-ratio:16_/_11] [background:var(--lw-photo)]"\r
              style={{ '--lw-step': step } as CSSProperties}\r
            >\r
              <img\r
                src={photo(PHOTO.columns, 1400)}\r
                srcSet={srcSet(PHOTO.columns, 1800)}\r
                sizes="(min-width: 900px) 45vw, 100vw"\r
                alt="A row of stone columns in strong sunlight, in black and white"\r
                loading="lazy"\r
              />\r
              <figcaption\r
                data-lw-approach-count=""\r
                className="[position:absolute] [left:clamp(18px,_2cqi,_32px)] [bottom:clamp(14px,_1.6cqi,_26px)] [z-index:1] [display:flex] [align-items:baseline] [gap:12px] [color:#fbf8f2]"\r
              >\r
                <span>{STEPS[step]!.mark}</span>\r
                <span>of IV</span>\r
              </figcaption>\r
            </figure>\r
          </div>\r
          <div data-lw-approach-body="">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-section-no=""\r
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
            >\r
              § 04\r
            </p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
              id="lw-approach-title"\r
              data-lw-title=""\r
              className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"\r
            >\r
              How a case <em>runs</em> here\r
            </h2>\r
            <ol data-lw-steps="" className="[margin-top:clamp(30px,_4cqi,_60px)]">\r
              {STEPS.map((s, i) => (\r
                <li\r
                  key={s.mark}\r
                  data-lw-step=""\r
                  className="[display:grid] [grid-template-columns:2.6ch_minmax(0,_1fr)] [gap:22px] [padding:30px_0] [border-top:1px_solid_var(--lw-line)] [opacity:0.36] [transition:opacity_0.6s_ease]"\r
                  data-step={i}\r
                  data-active={step === i || undefined}\r
                >\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-lw-step-mark=""\r
                    className="[font-family:var(--lw-display)] [font-size:34px] [line-height:1] [color:var(--lw-accent)]"\r
                  >\r
                    {s.mark}\r
                  </span>\r
                  <div>\r
                    <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                      data-lw-step-title=""\r
                      className="[font-family:var(--lw-display)] [font-size:clamp(26px,_2.6cqi,_40px)] [line-height:1.1]"\r
                    >\r
                      {s.title}\r
                    </h3>\r
                    <p\r
                      data-lw-step-text=""\r
                      className="[margin-top:12px] [font-size:17px] [line-height:1.6] [color:var(--lw-muted)] [max-width:46ch]"\r
                    >\r
                      {s.text}\r
                    </p>\r
                  </div>\r
                </li>\r
              ))}\r
            </ol>\r
          </div>\r
        </section>\r
\r
        {/* ── Counsel ───────────────────────────────────────────── */}\r
        <section\r
          id="lw-counsel"\r
          data-lw-counsel=""\r
          className="[padding:var(--lw-space)_0] [border-top:1px_solid_var(--lw-line)]"\r
          aria-labelledby="lw-counsel-title"\r
        >\r
          <div\r
            data-lw-head=""\r
            data-lw-head--row=""\r
            className="[display:grid] [gap:14px] [padding:0_var(--lw-gutter)] [margin-bottom:clamp(40px,_5cqi,_84px)]"\r
          >\r
            <div>\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-section-no=""\r
                className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
              >\r
                § 05\r
              </p>\r
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                id="lw-counsel-title"\r
                data-lw-title=""\r
                className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"\r
              >\r
                The people <em>on your side</em>\r
              </h2>\r
            </div>\r
            <p\r
              data-lw-head-note=""\r
              className="[font-size:17px] [line-height:1.55] [color:var(--lw-muted)] [max-width:40ch]"\r
            >\r
              Thirty-eight lawyers, eleven partners. These four lead our largest practices.\r
            </p>\r
          </div>\r
          <ul\r
            data-lw-people=""\r
            className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:clamp(30px,_3cqi,_48px)_clamp(14px,_2cqi,_32px)] [padding:0_var(--lw-gutter)]"\r
          >\r
            {COUNSEL.map((c, i) => (\r
              <li key={c.name} data-lw-person="" data-reveal style={{ '--lw-i': i } as CSSProperties}>\r
                <figure\r
                  data-lw-portrait=""\r
                  className="[position:relative] [overflow:hidden] [aspect-ratio:4_/_5] [background:var(--lw-photo)]"\r
                >\r
                  <img\r
                    src={photo(c.photo, 800, 1040)}\r
                    srcSet={\`\${photo(c.photo, 480, 624)} 480w, \${photo(c.photo, 800, 1040)} 800w\`}\r
                    sizes="(min-width: 900px) 25vw, 50vw"\r
                    alt={\`Portrait of \${c.name}\`}\r
                    loading="lazy"\r
                  />\r
                  <blockquote\r
                    data-lw-portrait-quote=""\r
                    className="[position:absolute] [left:0] [right:0] [bottom:0] [padding:48px_18px_18px] [background:var(--cg-decoration, linear-gradient(to_top,_rgba(10,_10,_8,_0.86),_transparent))] [color:#fbf8f2] [font-size:16px] [font-style:italic] [line-height:1.45] [opacity:0] [transform:translateY(24px)] [transition:opacity_0.5s_ease,_transform_0.6s_var(--lw-ease)]"\r
                  >\r
                    “{c.quote}”\r
                  </blockquote>\r
                </figure>\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                  data-lw-person-name=""\r
                  className="[margin-top:16px] [font-family:var(--lw-display)] [font-size:clamp(21px,_1.9cqi,_28px)] [line-height:1.15]"\r
                >\r
                  {c.name}\r
                </h3>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-person-role=""\r
                  className="[margin-top:6px] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:500]"\r
                >\r
                  {c.role} · {c.area}\r
                </p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-person-bar=""\r
                  className="[margin-top:4px] [font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-faint)]"\r
                >\r
                  {c.bar}\r
                </p>\r
              </li>\r
            ))}\r
          </ul>\r
        </section>\r
\r
        {/* ── Client words ──────────────────────────────────────── */}\r
        <section\r
          data-lw-words=""\r
          className="[display:grid] [gap:30px] [padding:var(--lw-space)_var(--lw-gutter)] [background:var(--lw-panel)]"\r
          aria-labelledby="lw-words-title"\r
          onPointerEnter={() => setHold(true)}\r
          onPointerLeave={() => setHold(false)}\r
          onFocus={() => setHold(true)}\r
          onBlur={() => setHold(false)}\r
        >\r
          <div data-lw-words-side="" className="[position:relative]">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-section-no=""\r
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
            >\r
              § 06\r
            </p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
              id="lw-words-title"\r
              data-lw-section-name=""\r
              className="[font-family:var(--lw-display)] [font-size:clamp(26px,_2.4cqi,_36px)] [line-height:1.1] [margin-top:10px]"\r
            >\r
              In their words\r
            </h2>\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-quote-mark=""\r
              className="[display:block] [margin-top:12px] [font-family:var(--lw-display)] [font-size:clamp(120px,_14cqi,_260px)] [line-height:0.7] [color:var(--lw-accent)]"\r
              aria-hidden="true"\r
            >\r
              “\r
            </span>\r
          </div>\r
          <div data-lw-words-main="">\r
            <figure data-lw-testimony="" className="[animation:lw-fade-up_0.8s_var(--lw-ease)_both]" key={word}>\r
              <blockquote style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-testimony-text=""\r
                className="[font-family:var(--lw-display)] [font-size:clamp(27px,_3.8cqi,_68px)] [line-height:1.16] [letter-spacing:-0.012em] [max-width:26ch] [text-wrap:pretty]"\r
              >\r
                {q.quote}\r
              </blockquote>\r
              <figcaption style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-testimony-who=""\r
                className="[margin-top:28px] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:600]"\r
              >\r
                {q.name} <span>· {q.matter} client</span>\r
              </figcaption>\r
            </figure>\r
            <div\r
              data-lw-word-tabs=""\r
              className="[display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:14px] [margin-top:clamp(40px,_5cqi,_72px)]"\r
              role="tablist"\r
              aria-label="Client words"\r
            >\r
              {WORDS.map((w, i) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={w.name}\r
                  type="button"\r
                  role="tab"\r
                  aria-selected={word === i}\r
                  data-lw-word-tab=""\r
                  className="[position:relative] [display:flex] [flex-wrap:wrap] [gap:4px_10px] [padding:16px_0_0] [border:0] [border-top:1px_solid_var(--lw-line-strong)] [background:none] [color:var(--lw-muted)] [font-family:var(--lw-sans)] [font-size:13px] [font-weight:500] [text-align:left] [cursor:pointer] [transition:color_0.3s_ease]"\r
                  data-active={word === i || undefined}\r
                  data-hold={hold || undefined}\r
                  onClick={() => setWord(i)}\r
                >\r
                  <span data-lw-word-tab-n="" className="[color:var(--lw-accent)] [font-variant-numeric:tabular-nums]">\r
                    0{i + 1}\r
                  </span>\r
                  <span>{w.matter}</span>\r
                  <span\r
                    data-lw-word-tab-bar=""\r
                    className="[position:absolute] [top:-1px] [left:0] [width:100%] [height:2px] [background:var(--lw-fg)] [transform:scaleX(0)] [transform-origin:left]"\r
                    aria-hidden="true"\r
                  />\r
                </button>\r
              ))}\r
            </div>\r
          </div>\r
        </section>\r
\r
        {/* ── Journal ───────────────────────────────────────────── */}\r
        <section\r
          id="lw-journal"\r
          data-lw-journal=""\r
          className="[padding:var(--lw-space)_0]"\r
          aria-labelledby="lw-journal-title"\r
        >\r
          <div\r
            data-lw-head=""\r
            data-lw-head--row=""\r
            className="[display:grid] [gap:14px] [padding:0_var(--lw-gutter)] [margin-bottom:clamp(40px,_5cqi,_84px)]"\r
          >\r
            <div>\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-section-no=""\r
                className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
              >\r
                § 07\r
              </p>\r
              <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                id="lw-journal-title"\r
                data-lw-title=""\r
                className="[font-family:var(--lw-display)] [font-size:clamp(42px,_7.2cqi,_140px)] [line-height:0.94] [letter-spacing:-0.02em] [text-wrap:balance]"\r
              >\r
                From the <em>journal</em>\r
              </h2>\r
            </div>\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              href="#lw-journal"\r
              data-lw-text-link=""\r
              className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration, linear-gradient(currentColor,_currentColor)),_var(--cg-decoration, linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"\r
            >\r
              All articles\r
            </a>\r
          </div>\r
          <div\r
            data-lw-articles=""\r
            className="[display:grid] [gap:40px_clamp(16px,_2cqi,_32px)] [padding:0_var(--lw-gutter)]"\r
          >\r
            {JOURNAL.map((a, i) => (\r
              <article key={a.title} data-lw-article="" data-reveal style={{ '--lw-i': i } as CSSProperties}>\r
                <a href="#lw-journal" data-lw-article-link="" className="[display:block]">\r
                  <div\r
                    data-lw-article-photo=""\r
                    className="[overflow:hidden] [aspect-ratio:4_/_3] [background:var(--lw-photo)]"\r
                  >\r
                    <img src={photo(a.photo, i === 0 ? 1400 : 900, i === 0 ? 900 : 700)} alt={a.alt} loading="lazy" />\r
                  </div>\r
                  <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-lw-article-meta=""\r
                    className="[display:flex] [flex-wrap:wrap] [gap:6px_16px] [margin:18px_0_10px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:500] [letter-spacing:0.08em] [text-transform:uppercase] [color:var(--lw-muted)]"\r
                  >\r
                    <span>{a.kind}</span>\r
                    <span>{a.date}</span>\r
                    <span>{a.read}</span>\r
                  </p>\r
                  <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
                    data-lw-article-title=""\r
                    className="[display:inline] [font-family:var(--lw-display)] [font-size:clamp(22px,_2cqi,_32px)] [line-height:1.2] [background-image:var(--cg-decoration, linear-gradient(currentColor,_currentColor))] [background-size:0%_1px] [background-position:0_100%] [background-repeat:no-repeat] [transition:background-size_0.6s_var(--lw-ease)]"\r
                  >\r
                    {a.title}\r
                  </h3>\r
                </a>\r
              </article>\r
            ))}\r
          </div>\r
        </section>\r
\r
        {/* ── Consultation ──────────────────────────────────────── */}\r
        <section id="lw-consult" data-lw-consult="" aria-labelledby="lw-consult-title">\r
          <div data-lw-consult-copy="">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-section-no=""\r
              className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
            >\r
              § 08\r
            </p>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
              id="lw-consult-title"\r
              data-lw-consult-title=""\r
              className="[margin-top:14px] [font-family:var(--lw-display)] [font-size:clamp(40px,_5.6cqi,_108px)] [line-height:0.98] [letter-spacing:-0.02em] [text-wrap:balance]"\r
            >\r
              Tell us what happened. <em>We’ll take it from here.</em>\r
            </h2>\r
            <p\r
              data-lw-consult-lede=""\r
              className="[margin-top:24px] [font-size:18px] [line-height:1.6] [color:var(--lw-muted)] [max-width:40ch]"\r
            >\r
              Your first meeting is free and confidential. A partner reads every message and calls back within two\r
              working hours.\r
            </p>\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              href={TEL}\r
              data-lw-consult-phone=""\r
              className="[display:inline-block] [margin:30px_0_40px] [font-family:var(--lw-display)] [font-size:clamp(30px,_3.4cqi,_54px)] [line-height:1] [font-variant-numeric:lining-nums] [border-bottom:1px_solid_var(--lw-line-strong)] [padding-bottom:6px] [transition:color_0.3s_ease,_border-color_0.3s_ease]"\r
            >\r
              {PHONE}\r
            </a>\r
            <ul\r
              data-lw-offices=""\r
              className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:24px] [padding-top:24px] [border-top:1px_solid_var(--lw-line)]"\r
            >\r
              {OFFICES.map((o) => {\r
                const s = office(o.zone);\r
                return (\r
                  <li\r
                    key={o.city}\r
                    data-lw-office=""\r
                    className="[display:grid] [gap:8px] [font-size:15px] [line-height:1.5] [color:var(--lw-muted)]"\r
                  >\r
                    <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      data-lw-office-city=""\r
                      className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-fg)]"\r
                    >\r
                      {o.city}\r
                    </p>\r
                    <p>\r
                      {o.street}\r
                      <br />\r
                      {o.post}\r
                    </p>\r
                    <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                      data-lw-office-status=""\r
                      className="[display:flex] [align-items:center] [gap:8px] [font-family:var(--lw-sans)] [font-size:13px] [font-variant-numeric:tabular-nums]"\r
                      data-open={(s.known && s.open) || undefined}\r
                    >\r
                      <span aria-hidden="true" />\r
                      {s.known ? \`\${s.open ? 'Open now' : 'Closed now'} · \${s.time} local\` : 'Mon–Fri, 8:30–18:00'}\r
                    </p>\r
                  </li>\r
                );\r
              })}\r
            </ul>\r
          </div>\r
          <div\r
            data-lw-consult-card=""\r
            className="[align-self:start] [padding:clamp(22px,_3cqi,_50px)] [background:var(--lw-panel)] [border:1px_solid_var(--lw-line)]"\r
          >\r
            {sent ? (\r
              <div\r
                data-lw-sent=""\r
                className="[display:grid] [justify-items:start] [gap:16px] [padding:30px_0] [animation:lw-fade-up_0.7s_var(--lw-ease)_both]"\r
                role="status"\r
              >\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-section-no=""\r
                  className="[font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.16em] [text-transform:uppercase] [color:var(--lw-accent)]"\r
                >\r
                  Received\r
                </p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-sent-title=""\r
                  className="[font-family:var(--lw-display)] [font-size:clamp(30px,_3cqi,_46px)] [line-height:1.1]"\r
                >\r
                  Thank you. A partner will call you today.\r
                </p>\r
                <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-lw-sent-ref=""\r
                  className="[font-family:var(--lw-sans)] [font-size:14px] [font-variant-numeric:tabular-nums] [color:var(--lw-muted)]"\r
                >\r
                  Your reference: {sent}\r
                </p>\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  type="button"\r
                  data-lw-text-link=""\r
                  className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration, linear-gradient(currentColor,_currentColor)),_var(--cg-decoration, linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"\r
                  onClick={() => setSent('')}\r
                >\r
                  Send another message\r
                </button>\r
              </div>\r
            ) : (\r
              <form data-lw-form="" className="[display:grid] [gap:30px]" onSubmit={send}>\r
                <fieldset data-lw-fieldset="" className="[border:0] [min-width:0]">\r
                  <legend data-lw-legend="">What is it about?</legend>\r
                  <div data-lw-chips="" className="[display:flex] [flex-wrap:wrap] [gap:8px]">\r
                    {MATTER_TYPES.map((t) => (\r
                      <label key={t} data-lw-chip="">\r
                        <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          type="radio"\r
                          name="lw-matter"\r
                          value={t}\r
                          checked={matter === t}\r
                          onChange={() => setMatter(t)}\r
                        />\r
                        <span>{t}</span>\r
                      </label>\r
                    ))}\r
                  </div>\r
                </fieldset>\r
                <div data-lw-fields="" className="[display:grid] [gap:22px_24px]">\r
                  <label data-lw-field="">\r
                    <span>Full name</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="text" name="name" autoComplete="name" required />\r
                  </label>\r
                  <label data-lw-field="">\r
                    <span>Phone</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="tel" name="phone" autoComplete="tel" required />\r
                  </label>\r
                  <label data-lw-field="" data-lw-field--wide="">\r
                    <span>Email</span>\r
                    <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} type="email" name="email" autoComplete="email" required />\r
                  </label>\r
                  <label data-lw-field="" data-lw-field--wide="">\r
                    <span>In a few lines, what happened?</span>\r
                    <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} name="message" rows={4} />\r
                  </label>\r
                </div>\r
                <fieldset data-lw-fieldset="" className="[border:0] [min-width:0]">\r
                  <legend data-lw-legend="">How soon do you need help?</legend>\r
                  <div\r
                    data-lw-segment=""\r
                    className="[display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [border:1px_solid_var(--lw-line-strong)]"\r
                  >\r
                    {URGENCY.map((u) => (\r
                      <label key={u} data-lw-segment-opt="">\r
                        <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                          type="radio"\r
                          name="lw-urgency"\r
                          value={u}\r
                          checked={urgency === u}\r
                          onChange={() => setUrgency(u)}\r
                        />\r
                        <span>{u}</span>\r
                      </label>\r
                    ))}\r
                  </div>\r
                </fieldset>\r
                <div\r
                  data-lw-form-end=""\r
                  className="[display:flex] [flex-wrap:wrap] [align-items:center] [justify-content:space-between] [gap:20px] [padding-top:6px]"\r
                >\r
                  <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-lw-fine=""\r
                    className="[max-width:40ch] [font-family:var(--lw-sans)] [font-size:12px] [line-height:1.5] [color:var(--lw-faint)]"\r
                  >\r
                    Sending this form does not make us your lawyers, and everything you tell us stays confidential.\r
                  </p>\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    type="submit"\r
                    data-lw-button=""\r
                    className="[display:inline-flex] [align-items:center] [gap:14px] [padding:17px_26px] [border:0] [border-radius:2px] [background:var(--lw-accent)] [color:var(--lw-on-accent)] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:600] [letter-spacing:0.02em] [cursor:pointer] [transition:transform_0.35s_var(--lw-ease),_box-shadow_0.35s_var(--lw-ease)]"\r
                  >\r
                    Request a call back\r
                    <span aria-hidden="true">→</span>\r
                  </button>\r
                </div>\r
              </form>\r
            )}\r
          </div>\r
        </section>\r
      </main>\r
\r
      {/* ── Footer ────────────────────────────────────────────── */}\r
      <footer data-lw-footer="" className="[padding-top:clamp(70px,_8cqi,_140px)]">\r
        <div\r
          data-lw-footer-grid=""\r
          className="[display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:40px_24px] [padding:0_var(--lw-gutter)]"\r
        >\r
          <div data-lw-footer-lead="" className="[grid-column:1_/_-1]">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-footer-line=""\r
              className="[margin-bottom:18px] [font-family:var(--lw-display)] [font-size:clamp(30px,_3cqi,_48px)] [line-height:1.05]"\r
            >\r
              Steady counsel <em>since 1994.</em>\r
            </p>\r
            <a style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              href="#lw-consult"\r
              data-lw-text-link=""\r
              className="[display:inline-block] [padding:0_0_3px] [border:0] [background-color:transparent] [background-image:var(--cg-decoration, linear-gradient(currentColor,_currentColor)),_var(--cg-decoration, linear-gradient(var(--lw-line-strong),_var(--lw-line-strong)))] [background-size:0%_1px,_100%_1px] [background-position:0_100%,_0_100%] [background-repeat:no-repeat] [color:inherit] [font-family:var(--lw-sans)] [font-size:15px] [font-weight:500] [cursor:pointer] [transition:background-size_0.5s_var(--lw-ease)]"\r
            >\r
              Book a consultation\r
            </a>\r
          </div>\r
          {OFFICES.map((o) => (\r
            <div\r
              key={o.city}\r
              data-lw-footer-col=""\r
              className="[font-size:15px] [line-height:1.55] [color:var(--lw-muted)]"\r
            >\r
              <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-lw-footer-h=""\r
                className="[margin-bottom:14px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-faint)]"\r
              >\r
                {o.city}\r
              </p>\r
              <p>\r
                {o.street}\r
                <br />\r
                {o.post}\r
              </p>\r
            </div>\r
          ))}\r
          <div data-lw-footer-col="" className="[font-size:15px] [line-height:1.55] [color:var(--lw-muted)]">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-footer-h=""\r
              className="[margin-bottom:14px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-faint)]"\r
            >\r
              Practice\r
            </p>\r
            <ul>\r
              {PRACTICE.slice(0, 4).map((p) => (\r
                <li key={p.name}>\r
                  <a href="#lw-practice">{p.name}</a>\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
          <div data-lw-footer-col="" className="[font-size:15px] [line-height:1.55] [color:var(--lw-muted)]">\r
            <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-lw-footer-h=""\r
              className="[margin-bottom:14px] [font-family:var(--lw-sans)] [font-size:12px] [font-weight:600] [letter-spacing:0.14em] [text-transform:uppercase] [color:var(--lw-faint)]"\r
            >\r
              Firm\r
            </p>\r
            <ul>\r
              {links.map((l) => (\r
                <li key={l.href}>\r
                  <a href={l.href}>{l.long}</a>\r
                </li>\r
              ))}\r
            </ul>\r
          </div>\r
        </div>\r
        <Wordmark text={brand} />\r
        <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
          data-lw-footer-base=""\r
          className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [gap:10px_26px] [margin-top:clamp(22px,_2.4cqi,_40px)] [padding:22px_var(--lw-gutter)_30px] [border-top:1px_solid_var(--lw-line)] [font-family:var(--lw-sans)] [font-size:12px] [color:var(--lw-faint)]"\r
        >\r
          <span>\r
            © {year} {brand} LLP\r
          </span>\r
          <span>Attorney advertising. Prior results do not guarantee a similar outcome.</span>\r
          <a href="#lw-top">Return to top ↑</a>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};