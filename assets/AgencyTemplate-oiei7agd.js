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
const STYLES = \`@layer base{:where([data-agency-template]) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset){margin:0;padding:0}:where([data-agency-template]) :where(ul, ol){list-style:none}:where([data-agency-template]) img{display:block;max-width:100%}:where([data-agency-template]) a{color:inherit}}\r
[data-agency-template]{--ag-bg:var(--cg-bg, #f2eee7);--ag-fg:var(--cg-fg, #131211);--ag-panel:var(--cg-card, #e7e1d7);--ag-on-accent:#131211;--ag-muted:var(--cg-muted, color-mix(in srgb, var(--ag-fg) 60%, var(--ag-bg)));--ag-line:var(--cg-border, color-mix(in srgb, var(--ag-fg) 15%, transparent));--ag-sans:'Inter Tight', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;--ag-serif:'Instrument Serif', 'Iowan Old Style', Georgia, serif;--ag-gutter:clamp(16px, 2.4cqi, 40px);--ag-space:clamp(88px, 10cqi, 180px);--ag-ease:cubic-bezier(0.16, 1, 0.3, 1);position:relative;container-type:inline-size;overflow-x:clip;background:var(--ag-bg);color:var(--ag-fg);font-family:var(--ag-sans);font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}\r
[data-agency-template][data-theme='dark']{--ag-bg:var(--cg-bg, #0e0d0c);--ag-fg:var(--cg-fg, #ede8df);--ag-panel:var(--cg-card, #1a1816);color-scheme:dark}\r
[data-agency-template] *,[data-agency-template] *::before,[data-agency-template] *::after{box-sizing:border-box}\r
[data-agency-template] :focus-visible{outline:2px solid var(--ag-accent);outline-offset:3px}\r
[data-agency-template] ::selection{background:var(--ag-accent);color:var(--ag-on-accent)}\r
[data-agency-template] [data-reveal]{opacity:0;translate:0 28px;transition:opacity 0.9s var(--ag-ease), translate 1.1s var(--ag-ease);transition-delay:calc(var(--ag-i, 0) * 90ms)}\r
[data-agency-template] [data-reveal][data-shown]{opacity:1;translate:0 0}\r
[data-agency-template] [data-ag-text-link]:hover{background-position:100% 100%;background-size:0 1px}\r
[data-agency-template] [data-ag-text-link] span{transition:translate 0.4s var(--ag-ease)}\r
[data-agency-template] [data-ag-text-link]:hover span{translate:4px 0}\r
[data-agency-template] [data-ag-nav][data-scrolled]{background:color-mix(in srgb, var(--ag-bg) 84%, transparent);box-shadow:0 1px 0 var(--ag-line);-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4)}\r
[data-agency-template] [data-ag-nav][data-open]{background:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}\r
[data-agency-template] [data-ag-link]::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;scale:0 1;transform-origin:right;transition:scale 0.5s var(--ag-ease)}\r
[data-agency-template] [data-ag-link]:hover::after{scale:1 1;transform-origin:left}\r
[data-agency-template] [data-ag-cta]:hover{background:var(--ag-accent);color:var(--ag-on-accent)}\r
[data-agency-template] [data-ag-cta]:active{scale:0.97}\r
[data-agency-template] [data-ag-menu-icon]::before,[data-agency-template] [data-ag-menu-icon]::after{content:'';position:absolute;left:0;width:100%;height:1.5px;background:currentColor;transition:translate 0.5s var(--ag-ease), rotate 0.5s var(--ag-ease)}\r
[data-agency-template] [data-ag-menu-icon]::before{top:0}\r
[data-agency-template] [data-ag-menu-icon]::after{bottom:0}\r
[data-agency-template] [data-ag-nav][data-open] [data-ag-menu-icon]::before{translate:0 3.25px;rotate:45deg}\r
[data-agency-template] [data-ag-nav][data-open] [data-ag-menu-icon]::after{translate:0 -3.25px;rotate:-45deg}\r
[data-agency-template] [data-ag-nav][data-open] [data-ag-brand],[data-agency-template] [data-ag-nav][data-open] [data-ag-menu-btn]{color:var(--ag-bg)}\r
[data-agency-template] [data-ag-nav][data-open] [data-ag-menu-btn]{border-color:color-mix(in srgb, var(--ag-bg) 30%, transparent)}\r
[data-agency-template] [data-ag-nav][data-open] [data-ag-overlay]{clip-path:inset(0);visibility:visible}\r
[data-agency-template] [data-ag-nav][data-open] [data-ag-overlay-link]{opacity:1;translate:0 0;transition-delay:calc(0.25s + var(--ag-i) * 70ms)}\r
[data-agency-template] [data-ag-overlay-link]:hover{color:var(--ag-accent)}\r
[data-agency-template] [data-ag-hero-meta] span:last-child{text-align:right}\r
[data-agency-template] [data-ag-hero-title] [data-ag-serif]{padding-right:0.04em;color:var(--ag-accent);letter-spacing:-0.03em}\r
[data-agency-template] [data-ag-hero-link] span{transition:translate 0.4s var(--ag-ease)}\r
[data-agency-template] [data-ag-hero-link]:hover span{translate:0 4px}\r
[data-agency-template] [data-ag-reel]::after{content:'';position:absolute;inset:55% 0 0;background:var(--cg-decoration, linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.45)));pointer-events:none}\r
[data-agency-template] [data-ag-badge]:hover{scale:1.06}\r
[data-agency-template] [data-ag-badge-ring] text{fill:currentColor;font-family:var(--ag-sans);font-size:10.5px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase}\r
[data-agency-template] [data-ag-badge]:hover [data-ag-badge-arrow]{rotate:45deg}\r
[data-agency-template] [data-ag-intro] > [data-ag-label]{grid-column:1 / 4;padding-top:0.9em}\r
[data-agency-template] [data-ag-head] > [data-ag-label]{grid-column:1 / 4;padding-top:0.8em}\r
[data-agency-template] [data-ag-case][data-size='a']{grid-column:1 / 8}\r
[data-agency-template] [data-ag-case][data-size='b']{grid-column:9 / 13;margin-top:clamp(80px, 16cqi, 320px)}\r
[data-agency-template] [data-ag-case][data-size='c']{grid-column:1 / -1}\r
[data-agency-template] [data-ag-case][data-size='d']{grid-column:1 / 6}\r
[data-agency-template] [data-ag-case][data-size='e']{grid-column:7 / 13;margin-top:clamp(64px, 12cqi, 240px)}\r
[data-agency-template] [data-ag-case][data-size='b'] [data-ag-case-media],[data-agency-template] [data-ag-case][data-size='d'] [data-ag-case-media]{aspect-ratio:4 / 5}\r
[data-agency-template] [data-ag-case][data-size='c'] [data-ag-case-media]{aspect-ratio:21 / 9}\r
[data-agency-template] [data-ag-case][data-size='e'] [data-ag-case-media]{aspect-ratio:4 / 3}\r
[data-agency-template] [data-ag-case-media][data-reveal]{opacity:1;translate:0 0;clip-path:inset(100% 0 0 0);transition:clip-path 1.3s var(--ag-ease)}\r
[data-agency-template] [data-ag-case-media][data-reveal][data-shown]{clip-path:inset(0)}\r
[data-agency-template] [data-ag-case]:focus-visible{outline:none}\r
[data-agency-template] [data-ag-case]:focus-visible [data-ag-case-media]{outline:2px solid var(--ag-accent);outline-offset:4px}\r
@media (hover: hover) and (pointer: fine) {[data-agency-template] [data-ag-cursor]{display:grid}[data-agency-template] [data-ag-case]{cursor:none}[data-agency-template] [data-ag-work]:has([data-ag-case]:hover) [data-ag-cursor]{scale:1}[data-agency-template] [data-ag-case]:hover [data-ag-case-img]{scale:1.2}[data-agency-template] [data-ag-work]:has([data-ag-case]:hover) [data-ag-case]:not(:hover) [data-ag-case-img]{opacity:0.45;filter:grayscale(1)}}\r
[data-agency-template] [data-ag-service-btn]:hover [data-ag-service-name],[data-agency-template] [data-ag-service][data-on] [data-ag-service-name]{opacity:1}\r
[data-agency-template] [data-ag-service][data-on] [data-ag-service-name]{translate:0.12em 0}\r
[data-agency-template] [data-ag-service-plus]::before,[data-agency-template] [data-ag-service-plus]::after{content:'';position:absolute;top:50%;left:0;width:100%;height:1.5px;margin-top:-0.75px;background:currentColor;transition:rotate 0.5s var(--ag-ease)}\r
[data-agency-template] [data-ag-service-plus]::after{rotate:90deg}\r
[data-agency-template] [data-ag-service][data-on] [data-ag-service-plus]::after{rotate:0deg}\r
[data-agency-template] [data-ag-service][data-on] [data-ag-service-panel]{grid-template-rows:1fr;visibility:visible}\r
[data-agency-template] [data-ag-service-items] li{padding:6px 14px;border:1px solid var(--ag-line);border-radius:999px;font-size:13px}\r
[data-agency-template] [data-ag-service-img][data-on]{opacity:1;scale:1}\r
[data-agency-template] [data-ag-process]::before,[data-agency-template] [data-ag-process]::after{content:'';position:absolute;top:0;left:0;height:1px}\r
[data-agency-template] [data-ag-process]::before{right:0;background:var(--ag-line)}\r
[data-agency-template] [data-ag-process]::after{width:calc(var(--ag-fill) * 100%);height:2px;margin-top:-0.5px;background:var(--ag-accent)}\r
[data-agency-template] [data-ag-step]::before{content:'';position:absolute;top:-49px;left:0;width:11px;height:11px;border:1.5px solid var(--ag-fg);border-radius:50%;background:var(--ag-bg)}\r
[data-agency-template] [data-ag-studio-photo][data-reveal]{opacity:1;translate:0 0;clip-path:inset(0 100% 0 0);transition:clip-path 1.4s var(--ag-ease)}\r
[data-agency-template] [data-ag-studio-photo][data-reveal][data-shown]{clip-path:inset(0)}\r
[data-agency-template] [data-ag-studio-copy] [data-ag-title]{margin-top:8px}\r
[data-agency-template] [data-ag-member-photo] img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05);transition:filter 0.7s ease, scale 1.1s var(--ag-ease)}\r
[data-agency-template] [data-ag-member]:hover [data-ag-member-photo] img{filter:none;scale:1.04}\r
[data-agency-template] [data-ag-quotes] > [data-ag-label]{grid-column:1 / -1;margin-bottom:clamp(40px, 5cqi, 80px)}\r
[data-agency-template] [data-ag-quote-text] p{font-family:var(--ag-serif);font-size:clamp(32px, 4.1cqi, 84px);font-weight:400;letter-spacing:-0.015em;line-height:1.06;text-indent:-0.4em;text-wrap:pretty}\r
[data-agency-template] [data-ag-quote-by] strong{font-weight:600}\r
[data-agency-template] [data-ag-quote-by] span{color:var(--ag-muted)}\r
[data-agency-template] [data-ag-arrow]:hover{border-color:var(--ag-fg);background:var(--ag-fg);color:var(--ag-bg)}\r
[data-agency-template] [data-ag-award]::before{content:'';position:absolute;inset:0 calc(var(--ag-gutter) * -1);z-index:-1;background:var(--ag-panel);scale:1 0;transform-origin:bottom;transition:scale 0.5s var(--ag-ease)}\r
[data-agency-template] [data-ag-award]:hover::before{scale:1 1}\r
[data-agency-template] [data-ag-award-project],[data-agency-template] [data-ag-award-year]{color:var(--ag-muted);font-size:clamp(15px, 1.2cqi, 18px)}\r
[data-agency-template] [data-ag-contact-title] [data-ag-serif]{display:block;color:var(--ag-accent)}\r
[data-agency-template] [data-ag-magnet]:hover{scale:1.05}\r
[data-agency-template] [data-ag-magnet] span{translate:calc(var(--ag-mx, 0px) * 0.4) calc(var(--ag-my, 0px) * 0.4);transition:translate 0.5s var(--ag-ease)}\r
[data-agency-template] [data-ag-form],[data-agency-template] [data-ag-sent]{grid-column:8 / -1}\r
[data-agency-template] [data-ag-chips-label],[data-agency-template] [data-ag-field-label]{color:var(--ag-muted);font-size:12px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase}\r
[data-agency-template] [data-ag-chip]:hover{border-color:var(--ag-fg)}\r
[data-agency-template] [data-ag-chip][data-on]{border-color:var(--ag-fg);background:var(--ag-fg);color:var(--ag-bg)}\r
[data-agency-template] [data-ag-input]:hover{border-bottom-color:var(--ag-muted)}\r
[data-agency-template] [data-ag-input]:focus{border-bottom-color:var(--ag-accent);outline:none;box-shadow:0 1px 0 var(--ag-accent)}\r
[data-agency-template] [data-ag-submit]:hover{background:var(--ag-accent);color:var(--ag-on-accent)}\r
[data-agency-template] [data-ag-submit] span{transition:translate 0.4s var(--ag-ease)}\r
[data-agency-template] [data-ag-submit]:hover span{translate:4px 0}\r
[data-agency-template] [data-ag-footer-link]:hover{color:var(--ag-accent)}\r
[data-agency-template] [data-ag-wordmark] text{fill:currentColor;font-family:var(--ag-sans);font-size:200px;font-weight:600;letter-spacing:-0.065em}\r
@container (max-width: 1099px) {[data-agency-template] [data-ag-clock]{display:none}}\r
@container (max-width: 899px) {[data-agency-template] [data-ag-links]{display:none}[data-agency-template] [data-ag-menu-btn]{display:inline-flex}[data-agency-template] [data-ag-hero-meta]{grid-template-columns:repeat(2, minmax(0, 1fr));row-gap:6px}[data-agency-template] [data-ag-hero-meta] span:last-child{text-align:left}[data-agency-template] [data-ag-intro] > [data-ag-label],[data-agency-template] [data-ag-head] > [data-ag-label]{grid-column:1 / -1;padding-top:0}[data-agency-template] [data-ag-intro] > [data-ag-label]{margin-bottom:24px}[data-agency-template] [data-ag-statement],[data-agency-template] [data-ag-facts],[data-agency-template] [data-ag-title]{grid-column:1 / -1}[data-agency-template] [data-ag-case][data-size]{margin-top:0}[data-agency-template] [data-ag-case][data-size='a'],[data-agency-template] [data-ag-case][data-size='c']{grid-column:1 / -1}[data-agency-template] [data-ag-case][data-size='b'],[data-agency-template] [data-ag-case][data-size='d']{grid-column:1 / 7}[data-agency-template] [data-ag-case][data-size='e']{grid-column:7 / -1}[data-agency-template] [data-ag-case][data-size='c'] [data-ag-case-media]{aspect-ratio:16 / 9}[data-agency-template] [data-ag-case][data-size='e'] [data-ag-case-media]{aspect-ratio:4 / 5}[data-agency-template] [data-ag-service-list]{grid-column:1 / -1}[data-agency-template] [data-ag-service-frame]{display:none}[data-agency-template] [data-ag-service-thumb]{display:block}[data-agency-template] [data-ag-process]{grid-template-columns:repeat(2, minmax(0, 1fr));row-gap:56px;padding-top:0}[data-agency-template] [data-ag-process]::before,[data-agency-template] [data-ag-process]::after,[data-agency-template] [data-ag-step]::before{display:none}[data-agency-template] [data-ag-step]{padding-top:20px;border-top:1px solid var(--ag-line)}[data-agency-template] [data-ag-studio-photo],[data-agency-template] [data-ag-studio-copy]{grid-column:1 / -1}[data-agency-template] [data-ag-studio-photo]{aspect-ratio:4 / 3}[data-agency-template] [data-ag-team]{grid-template-columns:repeat(2, minmax(0, 1fr));row-gap:40px}[data-agency-template] [data-ag-quote-img]{grid-column:1 / 5}[data-agency-template] [data-ag-quote-text],[data-agency-template] [data-ag-quote-nav]{grid-column:5 / -1}[data-agency-template] [data-ag-award]{grid-template-columns:minmax(0, 1fr) auto}[data-agency-template] [data-ag-award-prize],[data-agency-template] [data-ag-award-project]{grid-row:2}[data-agency-template] [data-ag-award-project]{text-align:right}[data-agency-template] [data-ag-award-year]{grid-row:1;grid-column:2}[data-agency-template] [data-ag-contact-copy],[data-agency-template] [data-ag-form],[data-agency-template] [data-ag-sent]{grid-column:1 / -1}[data-agency-template] [data-ag-footer-top]{grid-template-columns:repeat(2, minmax(0, 1fr))}}\r
@container (max-width: 599px) {[data-agency-template] [data-ag-cta]{display:none}[data-agency-template] [data-ag-hero-meta] span:nth-child(n + 3){display:none}[data-agency-template] [data-ag-hero-title]{font-size:13.6cqi;letter-spacing:-0.05em}[data-agency-template] [data-ag-reel]{height:118cqi}[data-agency-template] [data-ag-badge]{top:auto;bottom:64px;width:96px}[data-agency-template] [data-ag-reel-cap] span:last-child{display:none}[data-agency-template] [data-ag-facts]{grid-template-columns:1fr;gap:28px}[data-agency-template] [data-ag-case][data-size]{grid-column:1 / -1}[data-agency-template] [data-ag-case][data-size] [data-ag-case-media]{aspect-ratio:4 / 5}[data-agency-template] [data-ag-case][data-size='c'] [data-ag-case-media],[data-agency-template] [data-ag-case][data-size='a'] [data-ag-case-media]{aspect-ratio:4 / 3}[data-agency-template] [data-ag-case-info]{grid-template-columns:minmax(0, 1fr) auto}[data-agency-template] [data-ag-case-tags]{grid-column:1 / -1;justify-content:flex-start;margin-top:6px}[data-agency-template] [data-ag-service-btn]{grid-template-columns:36px minmax(0, 1fr) auto}[data-agency-template] [data-ag-service-body]{padding-left:0}[data-agency-template] [data-ag-process]{grid-template-columns:1fr;row-gap:40px}[data-agency-template] [data-ag-quote-img]{grid-column:1 / 7}[data-agency-template] [data-ag-quote-text],[data-agency-template] [data-ag-quote-nav]{grid-column:1 / -1}[data-agency-template] [data-ag-quote-text] p{text-indent:0}[data-agency-template] [data-ag-award-name]{font-size:24px}[data-agency-template] [data-ag-fields]{grid-template-columns:1fr}[data-agency-template] [data-ag-footer-top]{grid-template-columns:1fr 1fr;row-gap:32px}}\r
@keyframes ag-rise {from{translate:0 105%}to{translate:0 0}}\r
@keyframes ag-fade {from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}\r
@keyframes ag-zoom {from{opacity:0;filter:blur(8px)}to{opacity:1;filter:none}}\r
@keyframes ag-uncover {from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}\r
@keyframes ag-spin {to{rotate:360deg}}\r
@keyframes ag-pulse {50%{opacity:0.35}}\r
@media (prefers-reduced-motion: reduce) {[data-agency-template] *,[data-agency-template] *::before,[data-agency-template] *::after{animation-duration:0.01ms !important;animation-iteration-count:1 !important;transition-duration:0.01ms !important;transition-delay:0s !important}[data-agency-template] [data-reveal]{opacity:1;translate:0 0;clip-path:none}[data-agency-template] [data-ag-word]{opacity:1}[data-agency-template] [data-ag-reel]{clip-path:none}[data-agency-template] [data-ag-reel-img],[data-agency-template] [data-ag-case-img],[data-agency-template] [data-ag-studio-img]{scale:1;translate:0 0}}\`;\r
\r
/**\r
 * AgencyTemplate — a whole site for a design studio, in an editorial style\r
 * with real photography and sections made only for it: a sticky navbar with a\r
 * live clock and a full-screen menu, a full-width hero whose photo opens to the\r
 * edges as you scroll, a statement that lights up word by word, a case-study\r
 * grid with a "View" cursor, a service list with a crossfading photo, a\r
 * process line that fills as you scroll, the studio and team, client quotes,\r
 * awards, a contact form with project and budget pickers, and a footer whose\r
 * wordmark fills the full width. Change the words and photos right here.\r
 * Dark or light theme, one accent colour. Zero dependencies. Needs Tailwind CSS v3.4 or v4.\r
 *\r
 * Photos: Unsplash (free under the Unsplash License, no credit needed),\r
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in\r
 * PHOTO with your own work, or swap photo() for your own image URLs.\r
 * Fonts: Instrument Serif and Inter Tight from Google Fonts (set fonts={false}\r
 * to load your own).\r
 */\r
export interface AgencyTemplateProps {\r
  /** Studio name, used in the navbar and the big footer wordmark. */\r
  brand?: string;\r
  /** Colour theme for the whole page. */\r
  theme?: 'dark' | 'light';\r
  /** One accent colour for highlights and buttons. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  /** Load Instrument Serif and Inter Tight from Google Fonts. */\r
  fonts?: boolean;\r
  /** Optional scrolling element. Defaults to the window. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  className?: string;\r
}\r
\r
const PHOTO = {\r
  hero: '1613759612065-d5971d32ca49',\r
  moss: '1763503839418-2b45c3d7a3c3',\r
  kumo: '1767721887917-ad186b3f5f2d',\r
  northlight: '1487958449943-2429e8be8625',\r
  fable: '1769490315625-6e669d53e698',\r
  arc: '1758506971683-c080e6f16ce9',\r
  brand: '1498075702571-ecb018f3752d',\r
  digital: '1512295767273-ac109ac3acfa',\r
  motion: '1767130298927-2df12c33e5d6',\r
  campaign: '1654120606734-105182b34b34',\r
  studio: '1565791380713-1756b9a05343',\r
  ana: '1534528741775-53994a69daeb',\r
  marco: '1507003211169-0a1dd7228f2d',\r
  theo: '1500648767791-00dcc994a43e',\r
  ines: '1494790108377-be9c29b29330',\r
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
const OFFICES = [\r
  { city: 'Lisbon', zone: 'Europe/Lisbon', street: 'Rua das Flores 28', post: '1200-195 Lisboa' },\r
  { city: 'New York', zone: 'America/New_York', street: '41 Bond Street', post: 'New York, NY 10012' },\r
];\r
\r
const STATEMENT =\r
  'We are an independent studio of twelve designers, writers and makers. We help ambitious companies find the idea that makes them different, then show it everywhere people meet them.';\r
\r
const FACTS = [\r
  { value: '12', label: 'People in two studios' },\r
  { value: '140+', label: 'Brands launched since 2014' },\r
  { value: '9', label: 'Industry awards' },\r
];\r
\r
const PROJECTS = [\r
  {\r
    name: 'Moss & Co',\r
    kind: 'Skincare',\r
    tags: ['Identity', 'Packaging'],\r
    year: '2026',\r
    photo: PHOTO.moss,\r
    alt: 'A jar of white cream with its lid floating above it, over a grey rock',\r
    size: 'a',\r
  },\r
  {\r
    name: 'Kumo Matcha',\r
    kind: 'Tea',\r
    tags: ['Packaging', 'Retail'],\r
    year: '2026',\r
    photo: PHOTO.kumo,\r
    alt: 'Two green matcha tins with copper lettering, tilted against a pale wall',\r
    size: 'b',\r
  },\r
  {\r
    name: 'Northlight',\r
    kind: 'Architecture',\r
    tags: ['Website', 'Art direction'],\r
    year: '2025',\r
    photo: PHOTO.northlight,\r
    alt: 'A white geometric building with a glass facade against a bright sky',\r
    size: 'c',\r
  },\r
  {\r
    name: 'Fable Books',\r
    kind: 'Publishing',\r
    tags: ['Book design', 'Campaign'],\r
    year: '2025',\r
    photo: PHOTO.fable,\r
    alt: 'A sage green book cover with a small photo, lying in late sunlight on a dark table',\r
    size: 'd',\r
  },\r
  {\r
    name: 'Arc Running',\r
    kind: 'Sportswear',\r
    tags: ['Brand', 'Film'],\r
    year: '2024',\r
    photo: PHOTO.arc,\r
    alt: 'Black and white photo of a runner’s legs mid-stride, casting a long shadow',\r
    size: 'e',\r
  },\r
];\r
\r
const SERVICES = [\r
  {\r
    name: 'Brand identity',\r
    text: 'Who you are, said in one look. We find the idea, then build a system strong enough to carry it for years.',\r
    items: ['Strategy and naming', 'Logo and type', 'Brand guidelines', 'Tone of voice'],\r
    photo: PHOTO.brand,\r
    alt: 'A designer drawing letters on tracing paper over a light table',\r
  },\r
  {\r
    name: 'Digital',\r
    text: 'Websites and products that feel as good as they look and load fast on every screen.',\r
    items: ['Websites', 'E-commerce', 'Design systems', 'Prototypes'],\r
    photo: PHOTO.digital,\r
    alt: 'A keyboard, drawing tablet and pen on a bright yellow desk',\r
  },\r
  {\r
    name: 'Motion and film',\r
    text: 'Logos that move, launch films and the small animations that make a brand feel alive.',\r
    items: ['Logo animation', 'Launch films', 'Social content', 'Product photography'],\r
    photo: PHOTO.motion,\r
    alt: 'A photo studio lit in warm orange and violet, with stands and reflectors',\r
  },\r
  {\r
    name: 'Campaigns',\r
    text: 'Ideas big enough for a billboard and small enough for a phone screen.',\r
    items: ['Campaign ideas', 'Art direction', 'Posters and print', 'Out of home'],\r
    photo: PHOTO.campaign,\r
    alt: 'Layers of torn event posters pasted on a city wall',\r
  },\r
];\r
\r
const PROCESS = [\r
  {\r
    title: 'Listen',\r
    time: 'Weeks 1–2',\r
    text: 'Questions, workshops and coffee. We learn your business before we touch a pencil.',\r
  },\r
  {\r
    title: 'Explore',\r
    time: 'Weeks 3–5',\r
    text: 'Three bold routes, shown in the real world, so you can choose with confidence.',\r
  },\r
  {\r
    title: 'Craft',\r
    time: 'Weeks 6–10',\r
    text: 'We build the chosen route in detail, from the logo down to the last button.',\r
  },\r
  {\r
    title: 'Launch',\r
    time: 'Week 11 on',\r
    text: 'We ship it with you, then stay close for the first months to keep it sharp.',\r
  },\r
];\r
\r
const TEAM = [\r
  { name: 'Ana Ferreira', role: 'Founder, creative director', photo: PHOTO.ana },\r
  { name: 'Marco Reyes', role: 'Design director', photo: PHOTO.marco },\r
  { name: 'Theo Laurent', role: 'Head of digital', photo: PHOTO.theo },\r
  { name: 'Inês Duarte', role: 'Motion lead', photo: PHOTO.ines },\r
];\r
\r
const QUOTES = [\r
  {\r
    text: 'They did not just give us a logo. They gave us a way to talk about ourselves that the whole team believes in.',\r
    name: 'Lena Ortiz',\r
    role: 'Founder, Moss & Co',\r
    photo: PHOTO.moss,\r
  },\r
  {\r
    text: 'Our tins sold out in the first week. People keep them long after the tea is gone, which is the best review we could ask for.',\r
    name: 'Kenji Mori',\r
    role: 'Co-founder, Kumo Matcha',\r
    photo: PHOTO.kumo,\r
  },\r
  {\r
    text: 'The new site finally feels like our buildings: calm, precise and full of light. Enquiries doubled in three months.',\r
    name: 'Sofia Brandt',\r
    role: 'Partner, Northlight',\r
    photo: PHOTO.northlight,\r
  },\r
];\r
\r
const AWARDS = [\r
  { name: 'Awwwards', prize: 'Site of the Day', project: 'Northlight', year: '2025' },\r
  { name: 'D&AD', prize: 'Wood Pencil', project: 'Kumo Matcha', year: '2025' },\r
  { name: 'Brand New', prize: 'Best of the Year', project: 'Moss & Co', year: '2024' },\r
  { name: 'Type Directors Club', prize: 'Certificate of Excellence', project: 'Fable Books', year: '2024' },\r
];\r
\r
const KINDS = ['Brand', 'Website', 'Motion', 'Campaign'];\r
const BUDGETS = ['Under $25k', '$25k–75k', '$75k–150k', '$150k+'];\r
const SOCIAL = ['Instagram', 'Behance', 'LinkedIn', 'Vimeo'];\r
\r
const FONTS_URL =\r
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap';\r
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
 * Writes --ag-p on every [data-scroll] element once per frame: 0 when the\r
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
          item.style.setProperty('--ag-p', '0.5');\r
          return;\r
        }\r
        const r = item.getBoundingClientRect();\r
        const p = (view.top + view.height - r.top) / (view.height + r.height);\r
        item.style.setProperty('--ag-p', Math.min(1, Math.max(0, p)).toFixed(4));\r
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
/** Returns a function that gives the time in a time zone, updated every 20 seconds. */\r
function useClock() {\r
  const [now, setNow] = useState<Date | null>(null);\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const id = window.setInterval(() => setNow(new Date()), 20000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      window.clearInterval(id);\r
    };\r
  }, []);\r
  return (zone: string) =>\r
    now\r
      ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(now)\r
      : '--:--';\r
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
      data-ag-wordmark=""\r
      className="block w-full [height:auto] [margin:clamp(56px,8cqi,140px)_0_clamp(16px,2cqi,32px)] [overflow:visible]"\r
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
export default function AgencyTemplate({\r
  brand = 'Studio Atlas',\r
  theme = 'light',\r
  decoration = 'default',\r
  accent = '#DC6B46',\r
  fonts = true,\r
  scrollContainer,\r
  className = '',\r
}: AgencyTemplateProps) {\r
  const root = useRef<HTMLDivElement>(null);\r
  const work = useRef<HTMLDivElement>(null);\r
  const magnet = useRef<HTMLAnchorElement>(null);\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(false);\r
  const [service, setService] = useState(0);\r
  const [quote, setQuote] = useState(0);\r
  const [kinds, setKinds] = useState<string[]>([]);\r
  const [budget, setBudget] = useState('');\r
  const [sent, setSent] = useState(false);\r
  const time = useClock();\r
  useFonts(fonts);\r
  useReveal(root);\r
  useScrollProgress(root, scrollContainer, setScrolled);\r
\r
  useEffect(() => {\r
    if (!menu) return;\r
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);\r
    window.addEventListener('keydown', key);\r
    return () => window.removeEventListener('keydown', key);\r
  }, [menu]);\r
\r
  const follow = (e: PointerEvent<HTMLDivElement>) => {\r
    const el = work.current;\r
    if (!el || e.pointerType !== 'mouse') return;\r
    const r = el.getBoundingClientRect();\r
    el.style.setProperty('--ag-cx', \`\${e.clientX - r.left}px\`);\r
    el.style.setProperty('--ag-cy', \`\${e.clientY - r.top}px\`);\r
  };\r
\r
  const pull = (e: PointerEvent<HTMLAnchorElement>) => {\r
    const el = magnet.current;\r
    if (!el) return;\r
    const r = el.getBoundingClientRect();\r
    el.style.setProperty('--ag-mx', \`\${(e.clientX - r.left - r.width / 2) * 0.35}px\`);\r
    el.style.setProperty('--ag-my', \`\${(e.clientY - r.top - r.height / 2) * 0.35}px\`);\r
  };\r
  const release = () => {\r
    magnet.current?.style.setProperty('--ag-mx', '0px');\r
    magnet.current?.style.setProperty('--ag-my', '0px');\r
  };\r
\r
  const toggleKind = (k: string) => setKinds((list) => (list.includes(k) ? list.filter((x) => x !== k) : [...list, k]));\r
  const send = (e: FormEvent<HTMLFormElement>) => {\r
    e.preventDefault();\r
    setSent(true);\r
  };\r
\r
  const go = () => setMenu(false);\r
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.\r
  const [year, setYear] = useState(2026);\r
  useEffect(() => {\r
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));\r
    return () => cancelAnimationFrame(frame);\r
  }, []);\r
  const words = STATEMENT.split(' ');\r
  const q = QUOTES[quote]!;\r
  const step = (d: number) => setQuote((i) => (i + d + QUOTES.length) % QUOTES.length);\r
  const pad = (n: number) => String(n).padStart(2, '0');\r
  const links = [\r
    { label: 'Work', href: '#work' },\r
    { label: 'Services', href: '#services' },\r
    { label: 'Studio', href: '#studio' },\r
    { label: 'Contact', href: '#contact' },\r
  ];\r
\r
  return (\r
    <div\r
      ref={root}\r
      data-agency-template=""\r
      className={className || undefined}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--ag-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <header\r
        data-ag-nav=""\r
        className="sticky [top:0] [z-index:40] flex items-center [gap:clamp(16px,2cqi,32px)] [padding:16px_var(--ag-gutter)] [font-size:14px] [transition:background-color_0.4s_ease,box-shadow_0.4s_ease]"\r
        data-scrolled={scrolled || undefined}\r
        data-open={menu || undefined}\r
      >\r
        <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
          data-ag-brand=""\r
          className="[margin-right:auto] [font-size:19px] font-semibold [letter-spacing:-0.03em] no-underline whitespace-nowrap [transition:color_0.5s_ease]"\r
          href="#top"\r
          onClick={go}\r
        >\r
          {brand}\r
          <sup className="[margin-left:2px] [font-size:0.5em] font-medium [vertical-align:0.9em] [line-height:0]">\r
            ®\r
          </sup>\r
        </a>\r
        <nav data-ag-links="" className="flex [gap:clamp(20px,2.4cqi,40px)]" aria-label="Sections">\r
          {links.map((l, i) => (\r
            <a key={l.href} data-ag-link="" className="relative [padding:4px_0] font-medium no-underline" href={l.href}>\r
              {l.label}\r
              <sup className="[margin-left:3px] [color:var(--ag-muted)] [font-size:9px] [vertical-align:0.9em] [line-height:0]">\r
                0{i + 1}\r
              </sup>\r
            </a>\r
          ))}\r
        </nav>\r
        <span\r
          data-ag-clock=""\r
          className="inline-flex items-center [gap:8px] [color:var(--ag-muted)] [font-variant-numeric:tabular-nums] whitespace-nowrap"\r
        >\r
          <span\r
            className="[width:7px] [height:7px] rounded-full [background:var(--ag-accent)] [animation:ag-pulse_2.4s_ease-in-out_infinite]"\r
            aria-hidden="true"\r
          />\r
          {OFFICES[0]!.city} {time(OFFICES[0]!.zone)}\r
        </span>\r
        <a\r
          data-ag-cta=""\r
          className="[padding:11px_20px] rounded-full [background:var(--ag-fg)] [color:var(--ag-bg)] font-medium no-underline whitespace-nowrap [transition:background-color_0.3s_ease,color_0.3s_ease,scale_0.3s_var(--ag-ease)]"\r
          href="#contact"\r
        >\r
          Start a project\r
        </a>\r
        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
          data-ag-menu-btn=""\r
          className="hidden items-center [gap:12px] [padding:10px_16px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] font-medium cursor-pointer [transition:color_0.5s_ease,border-color_0.5s_ease]"\r
          type="button"\r
          aria-expanded={menu}\r
          aria-controls="agency-template-menu"\r
          onClick={() => setMenu((m) => !m)}\r
        >\r
          <span>{menu ? 'Close' : 'Menu'}</span>\r
          <span data-ag-menu-icon="" className="relative [width:16px] [height:8px]" aria-hidden="true" />\r
        </button>\r
        <div\r
          id="agency-template-menu"\r
          data-ag-overlay=""\r
          className="absolute [top:0] [left:0] [right:0] [z-index:-1] flex flex-col justify-between [gap:40px] [height:100svh] [max-height:860px] [padding:104px_var(--ag-gutter)_28px] [background:var(--ag-fg)] [color:var(--ag-bg)] [clip-path:inset(0_0_100%_0)] [visibility:hidden] [transition:clip-path_0.8s_cubic-bezier(0.76,0,0.24,1),visibility_0.8s]"\r
          aria-hidden={!menu}\r
        >\r
          <nav className="flex flex-col" aria-label="Main">\r
            {links.map((l, i) => (\r
              <a\r
                key={l.href}\r
                data-ag-overlay-link=""\r
                className="flex items-baseline [gap:16px] [padding:6px_0] [border-bottom:1px_solid_color-mix(in_srgb,var(--ag-bg)_16%,transparent)] [font-size:clamp(44px,13cqi,96px)] font-medium [letter-spacing:-0.045em] [line-height:1] no-underline [opacity:0] [translate:0_40px] [transition:opacity_0.5s_ease,translate_0.8s_var(--ag-ease),color_0.3s_ease]"\r
                href={l.href}\r
                onClick={go}\r
                tabIndex={menu ? 0 : -1}\r
                style={{ '--ag-i': i } as CSSProperties}\r
              >\r
                <span className="[font-size:12px] font-medium [letter-spacing:0] [opacity:0.6]">0{i + 1}</span>\r
                {l.label}\r
              </a>\r
            ))}\r
          </nav>\r
          <div className="flex flex-wrap justify-between [gap:12px] [font-size:14px] [opacity:0.75]">\r
            <a data-ag-overlay-mail="" href="mailto:hello@studioatlas.co" tabIndex={menu ? 0 : -1}>\r
              hello@studioatlas.co\r
            </a>\r
            <span>{OFFICES.map((o) => o.city).join(' · ')}</span>\r
          </div>\r
        </div>\r
      </header>\r
\r
      <section id="top" className="[padding:clamp(28px,4cqi,64px)_var(--ag-gutter)_0]">\r
        <div\r
          data-ag-hero-meta=""\r
          className="grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:var(--ag-gutter)] [margin-bottom:clamp(48px,8cqi,140px)] [padding-top:14px] [border-top:1px_solid_var(--ag-line)] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.06em] uppercase [animation:ag-fade_1s_var(--ag-ease)_both]"\r
        >\r
          <span>(01) Independent design studio</span>\r
          <span>Brand, digital and motion</span>\r
          <span>{OFFICES.map((o) => o.city).join(' / ')}</span>\r
          <span>Since 2014</span>\r
        </div>\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
          data-ag-hero-title=""\r
          className="[font-size:clamp(46px,9.4cqi,230px)] font-medium [letter-spacing:-0.055em] [line-height:0.9]"\r
        >\r
          <span className="block overflow-hidden [padding-bottom:0.1em] [margin-bottom:-0.1em]">\r
            <span\r
              className="block [animation:ag-rise_1.2s_var(--ag-ease)_both] [animation-delay:calc(0.1s_+_var(--ag-i)_*_0.12s)]"\r
              style={{ '--ag-i': 0 } as CSSProperties}\r
            >\r
              Design that makes\r
            </span>\r
          </span>\r
          <span className="block overflow-hidden [padding-bottom:0.1em] [margin-bottom:-0.1em]">\r
            <span\r
              className="block [animation:ag-rise_1.2s_var(--ag-ease)_both] [animation-delay:calc(0.1s_+_var(--ag-i)_*_0.12s)]"\r
              style={{ '--ag-i': 1 } as CSSProperties}\r
            >\r
              people{' '}\r
              <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-ag-serif=""\r
                className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]"\r
              >\r
                feel\r
              </em>{' '}\r
              something\r
            </span>\r
          </span>\r
        </h1>\r
        <div className="flex flex-wrap items-end justify-between [gap:24px_48px] [margin:clamp(32px,4cqi,64px)_0_clamp(36px,5cqi,80px)] [animation:ag-fade_1.2s_var(--ag-ease)_0.45s_both]">\r
          <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[max-width:34ch] [font-size:clamp(18px,1.45cqi,24px)] [line-height:1.4] [letter-spacing:-0.01em]">\r
            {brand} builds brands, websites and films for companies that would rather be remembered than liked.\r
          </p>\r
          <a\r
            data-ag-hero-link=""\r
            className="inline-flex [gap:10px] [padding-bottom:4px] [border-bottom:1px_solid_currentColor] font-medium no-underline"\r
            href="#work"\r
          >\r
            See selected work <span aria-hidden="true">↓</span>\r
          </a>\r
        </div>\r
        <figure\r
          data-ag-reel=""\r
          className="[--ag-o:clamp(0,calc((var(--ag-p,0)_-_0.1)_*_3.2),1)] relative [height:clamp(440px,58cqi,1100px)] [margin:0_calc(var(--ag-gutter)_*_-1)] overflow-hidden [clip-path:inset(0_calc(var(--ag-gutter)_*_(1_-_var(--ag-o)))_round_calc(14px_*_(1_-_var(--ag-o))))] [background:var(--ag-panel)]"\r
          data-scroll=""\r
        >\r
          <img\r
            data-ag-reel-img=""\r
            className="w-full h-full object-cover [scale:calc(1.16_-_0.16_*_var(--ag-o))] [animation:ag-zoom_1.8s_var(--ag-ease)_both]"\r
            src={photo(PHOTO.hero, 1800)}\r
            srcSet={srcSet(PHOTO.hero)}\r
            sizes="100vw"\r
            width={2400}\r
            height={1600}\r
            alt="Two designers walking past a studio wall covered in printed logo sketches and photos"\r
            fetchPriority="high"\r
          />\r
          <figcaption\r
            data-ag-reel-cap=""\r
            className="absolute [left:var(--ag-gutter)] [right:var(--ag-gutter)] [bottom:calc(var(--ag-gutter)_*_0.9)] [z-index:1] flex flex-wrap justify-between [gap:8px_24px] [padding-inline:calc(var(--ag-gutter)_*_(1_-_var(--ag-o)))] [color:#fff] [font-size:13px] font-medium [letter-spacing:0.04em] uppercase"\r
          >\r
            <span>Inside the studio, Lisbon</span>\r
            <span>Moss & Co identity review</span>\r
          </figcaption>\r
          <a\r
            data-ag-badge=""\r
            className="absolute [top:calc(var(--ag-gutter)_*_1.6)] [right:calc(var(--ag-gutter)_*_1.6)] [z-index:2] grid place-items-center [width:clamp(104px,9cqi,152px)] aspect-square rounded-full [background:var(--ag-accent)] [color:var(--ag-on-accent)] no-underline [transition:scale_0.5s_var(--ag-ease)]"\r
            href="#contact"\r
            aria-label="Start a project"\r
          >\r
            <svg\r
              data-ag-badge-ring=""\r
              className="absolute [inset:0] w-full h-full [overflow:visible] [animation:ag-spin_16s_linear_infinite]"\r
              viewBox="0 0 120 120"\r
              aria-hidden="true"\r
            >\r
              <defs>\r
                <path id="agency-template-circle" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" />\r
              </defs>\r
              <text>\r
                <textPath href="#agency-template-circle" textLength="282">\r
                  Start a project · Start a project ·\r
                </textPath>\r
              </text>\r
            </svg>\r
            <span\r
              data-ag-badge-arrow=""\r
              className="[font-size:clamp(26px,2.4cqi,38px)] [line-height:1] [transition:rotate_0.5s_var(--ag-ease)]"\r
              aria-hidden="true"\r
            >\r
              ↗\r
            </span>\r
          </a>\r
        </figure>\r
      </section>\r
\r
      <section\r
        data-ag-intro=""\r
        className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:0_var(--ag-gutter)] [padding:var(--ag-space)_var(--ag-gutter)]"\r
      >\r
        <span\r
          data-ag-label=""\r
          className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"\r
        >\r
          (02) The studio\r
        </span>\r
        <p\r
          data-ag-statement=""\r
          className="[grid-column:4_/_-1] [font-size:clamp(28px,3.9cqi,80px)] font-medium [letter-spacing:-0.035em] [line-height:1.08] [text-wrap:pretty]"\r
          data-scroll=""\r
          style={{ '--ag-n': words.length } as CSSProperties}\r
        >\r
          {words.map((w, i) => (\r
            <span\r
              key={i}\r
              data-ag-word=""\r
              className="[opacity:clamp(0.15,calc((var(--ag-p,0)_*_2.6_-_0.3)_*_var(--ag-n)_-_var(--ag-i)),1)] [transition:opacity_0.25s_linear]"\r
              style={{ '--ag-i': i } as CSSProperties}\r
            >\r
              {w}{' '}\r
            </span>\r
          ))}\r
        </p>\r
        <dl\r
          data-ag-facts=""\r
          className="[grid-column:4_/_-1] grid [grid-template-columns:repeat(3,minmax(0,1fr))] [gap:var(--ag-gutter)] [margin-top:clamp(64px,7cqi,128px)]"\r
        >\r
          {FACTS.map((f, i) => (\r
            <div\r
              key={f.label}\r
              className="[padding-top:18px] [border-top:1px_solid_var(--ag-line)]"\r
              data-reveal=""\r
              style={{ '--ag-i': i } as CSSProperties}\r
            >\r
              <dt className="[font-size:clamp(52px,6.2cqi,120px)] font-medium [letter-spacing:-0.05em] [line-height:1]">\r
                {f.value}\r
              </dt>\r
              <dd className="[margin-top:10px] [color:var(--ag-muted)] [font-size:14px]">{f.label}</dd>\r
            </div>\r
          ))}\r
        </dl>\r
      </section>\r
\r
      <section id="work" className="[padding:var(--ag-space)_var(--ag-gutter)]">\r
        <div\r
          data-ag-head=""\r
          className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:16px_var(--ag-gutter)] [margin-bottom:clamp(44px,5.5cqi,96px)]"\r
        >\r
          <span\r
            data-ag-label=""\r
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"\r
          >\r
            (03) Selected work\r
          </span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
            data-ag-title=""\r
            className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"\r
          >\r
            Recent{' '}\r
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ag-serif="" className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]">\r
              projects\r
            </em>\r
            <sup className="[margin-left:0.2em] [color:var(--ag-muted)] [font-size:0.2em] font-medium [letter-spacing:0] [vertical-align:3.4em] [line-height:0]">\r
              {pad(PROJECTS.length)}\r
            </sup>\r
          </h2>\r
        </div>\r
        <div\r
          ref={work}\r
          data-ag-work=""\r
          className="relative grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:clamp(56px,7cqi,128px)_var(--ag-gutter)] items-start"\r
          onPointerMove={follow}\r
        >\r
          <span\r
            data-ag-cursor=""\r
            className="absolute [top:0] [left:0] [z-index:3] hidden place-items-center [width:104px] [height:104px] rounded-full [background:var(--ag-accent)] [color:var(--ag-on-accent)] [font-size:14px] font-semibold pointer-events-none [translate:calc(var(--ag-cx,0px)_-_50%)_calc(var(--ag-cy,0px)_-_50%)] [scale:0] [transition:scale_0.45s_var(--ag-ease),translate_0.18s_ease-out]"\r
            aria-hidden="true"\r
          >\r
            View\r
          </span>\r
          {PROJECTS.map((p) => (\r
            <a key={p.name} data-ag-case="" className="block no-underline" href="#contact" data-size={p.size}>\r
              <span\r
                data-ag-case-media=""\r
                className="relative block overflow-hidden [aspect-ratio:5_/_4] [background:var(--ag-panel)]"\r
                data-reveal=""\r
                data-scroll=""\r
              >\r
                <img\r
                  data-ag-case-img=""\r
                  className="w-full h-full object-cover [scale:1.14] [translate:0_calc((var(--ag-p,0.5)_-_0.5)_*_-9%)] [transition:scale_1.1s_var(--ag-ease),opacity_0.5s_ease,filter_0.5s_ease]"\r
                  src={photo(p.photo, 1200)}\r
                  srcSet={srcSet(p.photo)}\r
                  sizes={p.size === 'c' ? '100vw' : '(min-width: 900px) 60vw, 100vw'}\r
                  width={1600}\r
                  height={1200}\r
                  alt={p.alt}\r
                  loading="lazy"\r
                  decoding="async"\r
                />\r
              </span>\r
              <span\r
                data-ag-case-info=""\r
                className="grid [grid-template-columns:minmax(0,1fr)_auto] items-baseline [gap:4px_16px] [margin-top:16px]"\r
              >\r
                <span className="[font-size:clamp(20px,1.7cqi,30px)] font-medium [letter-spacing:-0.025em]">\r
                  {p.name}\r
                </span>\r
                <span className="[color:var(--ag-muted)] [font-size:14px]">{p.kind}</span>\r
                <span data-ag-case-tags="" className="flex flex-wrap justify-end [gap:6px]">\r
                  {p.tags.map((t) => (\r
                    <span\r
                      key={t}\r
                      className="[padding:3px_10px] [border:1px_solid_var(--ag-line)] rounded-full [font-size:12px] whitespace-nowrap"\r
                    >\r
                      {t}\r
                    </span>\r
                  ))}\r
                </span>\r
                <span className="[grid-column:2] [grid-row:1] [color:var(--ag-muted)] [font-size:14px] [font-variant-numeric:tabular-nums]">\r
                  {p.year}\r
                </span>\r
              </span>\r
            </a>\r
          ))}\r
        </div>\r
      </section>\r
\r
      <section\r
        id="services"\r
        className="[--ag-muted:color-mix(in_srgb,var(--ag-bg)_60%,var(--ag-fg))] [--ag-line:color-mix(in_srgb,var(--ag-bg)_18%,transparent)] [padding:var(--ag-space)_var(--ag-gutter)] [background:var(--ag-fg)] [color:var(--ag-bg)]"\r
      >\r
        <div\r
          data-ag-head=""\r
          className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:16px_var(--ag-gutter)] [margin-bottom:clamp(44px,5.5cqi,96px)]"\r
        >\r
          <span\r
            data-ag-label=""\r
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"\r
          >\r
            (04) What we do\r
          </span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
            data-ag-title=""\r
            className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"\r
          >\r
            Four ways{' '}\r
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ag-serif="" className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]">\r
              we help\r
            </em>\r
          </h2>\r
        </div>\r
        <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:var(--ag-gutter)] items-start">\r
          <div data-ag-service-list="" className="[grid-column:1_/_8] [border-bottom:1px_solid_var(--ag-line)]">\r
            {SERVICES.map((sv, i) => (\r
              <div\r
                key={sv.name}\r
                data-ag-service=""\r
                className="[border-top:1px_solid_var(--ag-line)]"\r
                data-on={service === i || undefined}\r
              >\r
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[font:inherit]">\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    data-ag-service-btn=""\r
                    className="grid [grid-template-columns:clamp(40px,5cqi,96px)_minmax(0,1fr)_auto] items-center w-full [padding:clamp(20px,2.2cqi,34px)_0] border-0 bg-none [color:inherit] [font:inherit] text-left cursor-pointer"\r
                    type="button"\r
                    id={\`agency-template-service-\${i}\`}\r
                    aria-expanded={service === i}\r
                    aria-controls={\`agency-template-panel-\${i}\`}\r
                    onClick={() => setService(i)}\r
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setService(i)}\r
                  >\r
                    <span className="self-start [padding-top:0.6em] [color:var(--ag-muted)] [font-size:13px] [font-variant-numeric:tabular-nums]">\r
                      0{i + 1}\r
                    </span>\r
                    <span\r
                      data-ag-service-name=""\r
                      className="[font-size:clamp(32px,4.6cqi,92px)] font-medium [letter-spacing:-0.045em] [line-height:1] [opacity:0.36] [transition:opacity_0.4s_ease,translate_0.6s_var(--ag-ease)]"\r
                    >\r
                      {sv.name}\r
                    </span>\r
                    <span data-ag-service-plus="" className="relative [width:20px] [height:20px]" aria-hidden="true" />\r
                  </button>\r
                </h3>\r
                <div\r
                  data-ag-service-panel=""\r
                  className="grid [grid-template-rows:0fr] [visibility:hidden] [transition:grid-template-rows_0.7s_var(--ag-ease),visibility_0.7s]"\r
                  id={\`agency-template-panel-\${i}\`}\r
                  role="region"\r
                  aria-labelledby={\`agency-template-service-\${i}\`}\r
                >\r
                  <div data-ag-service-body="" className="min-h-0 overflow-hidden [padding-left:clamp(40px,5cqi,96px)]">\r
                    <p className="[max-width:44ch] [font-size:clamp(17px,1.3cqi,20px)] [line-height:1.5]">{sv.text}</p>\r
                    <ul\r
                      data-ag-service-items=""\r
                      className="flex flex-wrap [gap:8px] [padding:20px_0_clamp(28px,3cqi,44px)]"\r
                    >\r
                      {sv.items.map((it) => (\r
                        <li key={it}>{it}</li>\r
                      ))}\r
                    </ul>\r
                    <img\r
                      data-ag-service-thumb=""\r
                      className="hidden w-full [aspect-ratio:3_/_2] [margin-bottom:28px] object-cover [border-radius:6px]"\r
                      src={photo(sv.photo, 900, 600)}\r
                      width={900}\r
                      height={600}\r
                      alt=""\r
                      loading="lazy"\r
                      decoding="async"\r
                    />\r
                  </div>\r
                </div>\r
              </div>\r
            ))}\r
          </div>\r
          <div\r
            data-ag-service-frame=""\r
            className="sticky [top:96px] [grid-column:9_/_-1] overflow-hidden [aspect-ratio:4_/_5] [border-radius:6px] [background:color-mix(in_srgb,var(--ag-bg)_10%,var(--ag-fg))]"\r
          >\r
            {SERVICES.map((sv, i) => (\r
              <img\r
                key={sv.name}\r
                data-ag-service-img=""\r
                className="absolute [inset:0] w-full h-full object-cover [opacity:0] [scale:1.08] [transition:opacity_0.7s_ease,scale_1.4s_var(--ag-ease)]"\r
                data-on={service === i || undefined}\r
                src={photo(sv.photo, 1400, 1700)}\r
                width={1400}\r
                height={1700}\r
                alt={service === i ? sv.alt : ''}\r
                loading="lazy"\r
                decoding="async"\r
              />\r
            ))}\r
            <span className="absolute [left:16px] [bottom:16px] [padding:7px_14px] rounded-full [background:rgb(0_0_0_/_0.4)] [color:#fff] [font-size:13px] font-medium [-webkit-backdrop-filter:blur(10px)] [backdrop-filter:blur(10px)]">\r
              {pad(service + 1)} / {pad(SERVICES.length)} · {SERVICES[service]!.name}\r
            </span>\r
          </div>\r
        </div>\r
      </section>\r
\r
      <section className="[padding:var(--ag-space)_var(--ag-gutter)]">\r
        <div\r
          data-ag-head=""\r
          className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:16px_var(--ag-gutter)] [margin-bottom:clamp(44px,5.5cqi,96px)]"\r
        >\r
          <span\r
            data-ag-label=""\r
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"\r
          >\r
            (05) How we work\r
          </span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
            data-ag-title=""\r
            className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"\r
          >\r
            Eleven weeks,{' '}\r
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ag-serif="" className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]">\r
              no surprises\r
            </em>\r
          </h2>\r
        </div>\r
        <ol\r
          data-ag-process=""\r
          className="[--ag-fill:clamp(0,calc((var(--ag-p,0)_-_0.18)_*_2.4),1)] relative grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:var(--ag-gutter)] [padding-top:44px]"\r
          data-scroll=""\r
        >\r
          {PROCESS.map((p, i) => (\r
            <li\r
              key={p.title}\r
              data-ag-step=""\r
              className="relative"\r
              data-reveal=""\r
              style={{ '--ag-i': i } as CSSProperties}\r
            >\r
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="block [color:var(--ag-accent)] [font-family:var(--ag-serif)] [font-size:clamp(64px,6.6cqi,128px)] italic [line-height:0.9]">\r
                {pad(i + 1)}\r
              </span>\r
              <span className="block [margin-top:20px] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase">\r
                {p.time}\r
              </span>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[margin-top:8px] [font-size:clamp(24px,2cqi,34px)] font-medium [letter-spacing:-0.03em]">\r
                {p.title}\r
              </h3>\r
              <p className="[max-width:32ch] [margin-top:10px] [color:var(--ag-muted)]">{p.text}</p>\r
            </li>\r
          ))}\r
        </ol>\r
      </section>\r
\r
      <section id="studio" className="[padding:var(--ag-space)_var(--ag-gutter)]">\r
        <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:var(--ag-gutter)] items-end">\r
          <figure\r
            data-ag-studio-photo=""\r
            className="[grid-column:1_/_7] overflow-hidden [aspect-ratio:4_/_5] [background:var(--ag-panel)]"\r
            data-reveal=""\r
            data-scroll=""\r
          >\r
            <img\r
              data-ag-studio-img=""\r
              className="w-full h-full object-cover [scale:1.12] [translate:0_calc((var(--ag-p,0.5)_-_0.5)_*_-8%)]"\r
              src={photo(PHOTO.studio, 1400)}\r
              srcSet={srcSet(PHOTO.studio, 1800)}\r
              sizes="(min-width: 900px) 55vw, 100vw"\r
              width={1600}\r
              height={1600}\r
              alt="A sunlit studio with a long wooden table and a stool against a white wall"\r
              loading="lazy"\r
              decoding="async"\r
            />\r
          </figure>\r
          <div data-ag-studio-copy="" className="[grid-column:8_/_-1] flex flex-col [gap:24px] [padding-bottom:8px]">\r
            <span\r
              data-ag-label=""\r
              className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"\r
            >\r
              (06) People\r
            </span>\r
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
              data-ag-title=""\r
              className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"\r
            >\r
              Small on{' '}\r
              <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-ag-serif=""\r
                className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]"\r
              >\r
                purpose\r
              </em>\r
            </h2>\r
            <p className="[max-width:40ch] [font-size:clamp(18px,1.45cqi,23px)] [line-height:1.45] [letter-spacing:-0.01em]">\r
              No account managers and no hand-offs. The people you meet on the first call are the people who design your\r
              work, from the first sketch to launch day.\r
            </p>\r
            <a\r
              data-ag-text-link=""\r
              className="inline-flex [gap:8px] [width:fit-content] [padding-bottom:2px] [background:var(--cg-decoration, linear-gradient(currentColor,currentColor))_0_100%_/_100%_1px_no-repeat] font-medium no-underline [transition:background-size_0.5s_var(--ag-ease),color_0.3s_ease]"\r
              href="#contact"\r
            >\r
              We are hiring a senior designer <span aria-hidden="true">→</span>\r
            </a>\r
          </div>\r
        </div>\r
        <ul\r
          data-ag-team=""\r
          className="grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:var(--ag-gutter)] [margin-top:clamp(72px,9cqi,160px)]"\r
        >\r
          {TEAM.map((m, i) => (\r
            <li key={m.name} data-ag-member="" data-reveal="" style={{ '--ag-i': i } as CSSProperties}>\r
              <span\r
                data-ag-member-photo=""\r
                className="block overflow-hidden [aspect-ratio:4_/_5] [margin-bottom:16px] [background:var(--ag-panel)]"\r
              >\r
                <img\r
                  src={photo(m.photo, 700, 900)}\r
                  width={700}\r
                  height={900}\r
                  alt={\`Portrait of \${m.name}\`}\r
                  loading="lazy"\r
                  decoding="async"\r
                />\r
              </span>\r
              <span className="block [font-size:19px] font-medium [letter-spacing:-0.02em]">{m.name}</span>\r
              <span className="block [color:var(--ag-muted)] [font-size:14px]">{m.role}</span>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      <section\r
        data-ag-quotes=""\r
        className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:0_var(--ag-gutter)] [padding:var(--ag-space)_var(--ag-gutter)] [background:var(--ag-panel)]"\r
        aria-roledescription="carousel"\r
        aria-label="What clients say"\r
      >\r
        <span\r
          data-ag-label=""\r
          className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"\r
        >\r
          (07) Kind words\r
        </span>\r
        <div\r
          className="[grid-column:1_/_-1] grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:var(--ag-gutter)] items-start [animation:ag-fade_0.9s_var(--ag-ease)_both]"\r
          key={quote}\r
          aria-live="polite"\r
        >\r
          <img\r
            data-ag-quote-img=""\r
            className="[grid-column:1_/_4] w-full [aspect-ratio:4_/_5] object-cover [border-radius:4px] [animation:ag-uncover_1.1s_var(--ag-ease)_both]"\r
            src={photo(q.photo, 600, 750)}\r
            width={600}\r
            height={750}\r
            alt=""\r
            loading="lazy"\r
            decoding="async"\r
          />\r
          <blockquote data-ag-quote-text="" className="[grid-column:5_/_-1]">\r
            <p>“{q.text}”</p>\r
            <footer\r
              data-ag-quote-by=""\r
              className="flex flex-wrap [gap:4px_12px] [margin-top:clamp(28px,3cqi,48px)] [font-size:15px]"\r
            >\r
              <strong>{q.name}</strong>\r
              <span>{q.role}</span>\r
            </footer>\r
          </blockquote>\r
        </div>\r
        <div\r
          data-ag-quote-nav=""\r
          className="[grid-column:5_/_-1] flex items-center [gap:16px] [margin-top:clamp(40px,5cqi,80px)]"\r
        >\r
          <span className="[font-size:13px] [font-variant-numeric:tabular-nums]">\r
            {pad(quote + 1)} / {pad(QUOTES.length)}\r
          </span>\r
          <span className="relative flex-1 [height:1px] [background:var(--ag-line)]" aria-hidden="true">\r
            <span\r
              className="absolute [top:-0.5px] [left:0] [height:2px] [background:var(--ag-fg)] [transition:width_0.6s_var(--ag-ease)]"\r
              style={{ width: \`\${((quote + 1) / QUOTES.length) * 100}%\` }}\r
            />\r
          </span>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-ag-arrow=""\r
            className="grid place-items-center [width:52px] [height:52px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] [font-size:18px] cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease]"\r
            type="button"\r
            onClick={() => step(-1)}\r
            aria-label="Previous quote"\r
          >\r
            ←\r
          </button>\r
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
            data-ag-arrow=""\r
            className="grid place-items-center [width:52px] [height:52px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] [font-size:18px] cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease]"\r
            type="button"\r
            onClick={() => step(1)}\r
            aria-label="Next quote"\r
          >\r
            →\r
          </button>\r
        </div>\r
      </section>\r
\r
      <section className="[padding:var(--ag-space)_var(--ag-gutter)]">\r
        <div\r
          data-ag-head=""\r
          className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:16px_var(--ag-gutter)] [margin-bottom:clamp(44px,5.5cqi,96px)]"\r
        >\r
          <span\r
            data-ag-label=""\r
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"\r
          >\r
            (08) Recognition\r
          </span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
            data-ag-title=""\r
            className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"\r
          >\r
            Awards\r
          </h2>\r
        </div>\r
        <ul className="[border-top:1px_solid_var(--ag-line)]">\r
          {AWARDS.map((a) => (\r
            <li\r
              key={a.name}\r
              data-ag-award=""\r
              className="relative isolate grid [grid-template-columns:4fr_3fr_3fr_1fr] items-baseline [gap:8px_var(--ag-gutter)] [padding:clamp(18px,2cqi,30px)_0] [border-bottom:1px_solid_var(--ag-line)] [transition:padding_0.5s_var(--ag-ease)]"\r
              data-reveal=""\r
            >\r
              <span\r
                data-ag-award-name=""\r
                className="[font-size:clamp(24px,2.4cqi,44px)] font-medium [letter-spacing:-0.035em] [line-height:1.1]"\r
              >\r
                {a.name}\r
              </span>\r
              <span data-ag-award-prize="" className="[font-size:clamp(15px,1.2cqi,18px)]">\r
                {a.prize}\r
              </span>\r
              <span data-ag-award-project="">{a.project}</span>\r
              <span data-ag-award-year="" className="text-right [font-variant-numeric:tabular-nums]">\r
                {a.year}\r
              </span>\r
            </li>\r
          ))}\r
        </ul>\r
      </section>\r
\r
      <section\r
        id="contact"\r
        className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:64px_var(--ag-gutter)] items-end [padding:var(--ag-space)_var(--ag-gutter)] [border-top:1px_solid_var(--ag-line)]"\r
      >\r
        <div data-ag-contact-copy="" className="[grid-column:1_/_7]">\r
          <span\r
            data-ag-label=""\r
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"\r
          >\r
            (09) Contact\r
          </span>\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}\r
            data-ag-contact-title=""\r
            className="[margin-top:28px] [font-size:clamp(50px,7.4cqi,160px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"\r
          >\r
            Have an idea?{' '}\r
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ag-serif="" className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]">\r
              Let us talk.\r
            </em>\r
          </h2>\r
          <div className="flex flex-wrap items-center [gap:28px_clamp(28px,3cqi,56px)] [margin-top:clamp(40px,5cqi,72px)]">\r
            <a\r
              ref={magnet}\r
              data-ag-magnet=""\r
              className="grid place-items-center [width:clamp(128px,11cqi,184px)] aspect-square rounded-full [background:var(--ag-accent)] [color:var(--ag-on-accent)] [font-size:17px] font-semibold no-underline [translate:var(--ag-mx,0px)_var(--ag-my,0px)] [transition:translate_0.5s_var(--ag-ease),scale_0.4s_var(--ag-ease)]"\r
              href="#contact-form"\r
              onPointerMove={pull}\r
              onPointerLeave={release}\r
            >\r
              <span>Say hello</span>\r
            </a>\r
            <div className="flex flex-col [gap:8px] [font-size:17px]">\r
              <a\r
                data-ag-text-link=""\r
                className="inline-flex [gap:8px] [width:fit-content] [padding-bottom:2px] [background:var(--cg-decoration, linear-gradient(currentColor,currentColor))_0_100%_/_100%_1px_no-repeat] font-medium no-underline [transition:background-size_0.5s_var(--ag-ease),color_0.3s_ease]"\r
                href="mailto:hello@studioatlas.co"\r
              >\r
                hello@studioatlas.co\r
              </a>\r
              <a\r
                data-ag-text-link=""\r
                className="inline-flex [gap:8px] [width:fit-content] [padding-bottom:2px] [background:var(--cg-decoration, linear-gradient(currentColor,currentColor))_0_100%_/_100%_1px_no-repeat] font-medium no-underline [transition:background-size_0.5s_var(--ag-ease),color_0.3s_ease]"\r
                href="tel:+351210000000"\r
              >\r
                +351 21 000 0000\r
              </a>\r
              <span className="[color:var(--ag-muted)] [font-size:14px]">We reply within two working days.</span>\r
            </div>\r
          </div>\r
        </div>\r
        {sent ? (\r
          <div\r
            data-ag-sent=""\r
            className="flex flex-col [gap:10px] [padding:clamp(28px,3cqi,48px)] [border-radius:6px] [background:var(--ag-panel)] [animation:ag-fade_0.8s_var(--ag-ease)_both]"\r
            role="status"\r
          >\r
            <strong style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-family:var(--ag-serif)] [font-size:clamp(40px,4cqi,64px)] italic font-normal [line-height:1]">\r
              Thank you.\r
            </strong>\r
            <span>We will write back within two working days.</span>\r
          </div>\r
        ) : (\r
          <form id="contact-form" data-ag-form="" className="flex flex-col [gap:32px]" onSubmit={send}>\r
            <fieldset className="flex flex-wrap [gap:8px] min-w-0 border-0">\r
              <legend data-ag-chips-label="" className="[float:left] w-full [margin-bottom:6px] [padding:0]">\r
                I need help with\r
              </legend>\r
              {KINDS.map((k) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={k}\r
                  data-ag-chip=""\r
                  className="[padding:10px_18px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] [font-size:14px] cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease]"\r
                  type="button"\r
                  aria-pressed={kinds.includes(k)}\r
                  data-on={kinds.includes(k) || undefined}\r
                  onClick={() => toggleKind(k)}\r
                >\r
                  {k}\r
                </button>\r
              ))}\r
            </fieldset>\r
            <div\r
              data-ag-fields=""\r
              className="grid [grid-template-columns:repeat(2,minmax(0,1fr))] [gap:32px_var(--ag-gutter)]"\r
            >\r
              <label className="flex flex-col [gap:6px]">\r
                <span data-ag-field-label="">Name</span>\r
                <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-ag-input=""\r
                  className="w-full [padding:10px_0] border-0 [border-bottom:1px_solid_var(--ag-line)] [border-radius:0] [background:transparent] [color:inherit] [font:inherit] [font-size:18px] [resize:vertical] [transition:border-color_0.3s_ease]"\r
                  required\r
                  autoComplete="name"\r
                />\r
              </label>\r
              <label className="flex flex-col [gap:6px]">\r
                <span data-ag-field-label="">Email</span>\r
                <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  data-ag-input=""\r
                  className="w-full [padding:10px_0] border-0 [border-bottom:1px_solid_var(--ag-line)] [border-radius:0] [background:transparent] [color:inherit] [font:inherit] [font-size:18px] [resize:vertical] [transition:border-color_0.3s_ease]"\r
                  type="email"\r
                  required\r
                  autoComplete="email"\r
                />\r
              </label>\r
            </div>\r
            <label className="flex flex-col [gap:6px]">\r
              <span data-ag-field-label="">About the project</span>\r
              <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                data-ag-input=""\r
                className="w-full [padding:10px_0] border-0 [border-bottom:1px_solid_var(--ag-line)] [border-radius:0] [background:transparent] [color:inherit] [font:inherit] [font-size:18px] [resize:vertical] [transition:border-color_0.3s_ease]"\r
                rows={3}\r
              />\r
            </label>\r
            <fieldset className="flex flex-wrap [gap:8px] min-w-0 border-0">\r
              <legend data-ag-chips-label="" className="[float:left] w-full [margin-bottom:6px] [padding:0]">\r
                Budget\r
              </legend>\r
              {BUDGETS.map((b) => (\r
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                  key={b}\r
                  data-ag-chip=""\r
                  className="[padding:10px_18px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] [font-size:14px] cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease]"\r
                  type="button"\r
                  aria-pressed={budget === b}\r
                  data-on={budget === b || undefined}\r
                  onClick={() => setBudget(b)}\r
                >\r
                  {b}\r
                </button>\r
              ))}\r
            </fieldset>\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              data-ag-submit=""\r
              className="inline-flex items-center self-start [gap:12px] [padding:18px_30px] border-0 rounded-full [background:var(--ag-fg)] [color:var(--ag-bg)] [font:inherit] font-medium cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease]"\r
              type="submit"\r
            >\r
              Send message <span aria-hidden="true">→</span>\r
            </button>\r
          </form>\r
        )}\r
      </section>\r
\r
      <footer className="[--ag-muted:color-mix(in_srgb,var(--ag-bg)_58%,var(--ag-fg))] [--ag-line:color-mix(in_srgb,var(--ag-bg)_18%,transparent)] [padding:clamp(64px,8cqi,128px)_var(--ag-gutter)_24px] [background:var(--ag-fg)] [color:var(--ag-bg)]">\r
        <div\r
          data-ag-footer-top=""\r
          className="grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:40px_var(--ag-gutter)] [font-size:15px]"\r
        >\r
          {OFFICES.map((o) => (\r
            <div key={o.city} className="flex flex-col [gap:4px]">\r
              <span className="[margin-bottom:10px] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase">\r
                {o.city}{' '}\r
                <span className="[margin-left:6px] [color:var(--ag-bg)] [font-variant-numeric:tabular-nums] [letter-spacing:0.02em]">\r
                  {time(o.zone)}\r
                </span>\r
              </span>\r
              <span>{o.street}</span>\r
              <span>{o.post}</span>\r
            </div>\r
          ))}\r
          <div className="flex flex-col [gap:4px]">\r
            <span className="[margin-bottom:10px] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase">\r
              Follow\r
            </span>\r
            {SOCIAL.map((x) => (\r
              <a\r
                key={x}\r
                data-ag-footer-link=""\r
                className="[width:fit-content] no-underline [transition:color_0.3s_ease]"\r
                href="#top"\r
              >\r
                {x}\r
              </a>\r
            ))}\r
          </div>\r
          <div className="flex flex-col [gap:4px]">\r
            <span className="[margin-bottom:10px] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase">\r
              New work, once a month\r
            </span>\r
            <a\r
              data-ag-footer-link=""\r
              className="[width:fit-content] no-underline [transition:color_0.3s_ease]"\r
              href="#contact"\r
            >\r
              Join the newsletter →\r
            </a>\r
          </div>\r
        </div>\r
        <Wordmark text={brand} />\r
        <div className="flex flex-wrap justify-between [gap:8px_24px] [padding-top:20px] [border-top:1px_solid_var(--ag-line)] [color:var(--ag-muted)] [font-size:13px]">\r
          <span>\r
            © {year} {brand}\r
          </span>\r
          <span>Photos from Unsplash</span>\r
          <a\r
            data-ag-footer-link=""\r
            className="[width:fit-content] no-underline [transition:color_0.3s_ease]"\r
            href="#top"\r
          >\r
            Back to top ↑\r
          </a>\r
        </div>\r
      </footer>\r
    </div>\r
  );\r
}\r
`;export{e as default};