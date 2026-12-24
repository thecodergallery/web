var e=`import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type RefObject } from 'react';

const STYLES = \`@layer base{:where([data-agency-template]) :where(h1, h2, h3, p, figure, dl, dd, ul, ol, blockquote, fieldset){margin:0;padding:0}:where([data-agency-template]) :where(ul, ol){list-style:none}:where([data-agency-template]) img{display:block;max-width:100%}:where([data-agency-template]) a{color:inherit}}
[data-agency-template]{--ag-bg:var(--cg-bg, #f2eee7);--ag-fg:var(--cg-fg, #131211);--ag-panel:var(--cg-card, #e7e1d7);--ag-on-accent: var(--cg-on-accent, #131211);--ag-muted:var(--cg-muted, color-mix(in srgb, var(--ag-fg) 60%, var(--ag-bg)));--ag-line:var(--cg-border, color-mix(in srgb, var(--ag-fg) 15%, transparent));--ag-sans:'Inter Tight', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;--ag-serif:'Instrument Serif', 'Iowan Old Style', Georgia, serif;--ag-gutter:clamp(16px, 2.4cqi, 40px);--ag-space:clamp(88px, 10cqi, 180px);--ag-ease:cubic-bezier(0.16, 1, 0.3, 1);position:relative;container-type:inline-size;overflow-x:clip;background:var(--ag-bg);color:var(--ag-fg);font-family:var(--ag-sans);font-size:16px;line-height:1.5;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}
[data-agency-template][data-theme='dark']{--ag-bg:var(--cg-bg, #0e0d0c);--ag-fg:var(--cg-fg, #ede8df);--ag-panel:var(--cg-card, #1a1816);color-scheme:dark}
[data-agency-template] *,[data-agency-template] *::before,[data-agency-template] *::after{box-sizing:border-box}
[data-agency-template] :focus-visible{outline:2px solid var(--ag-accent);outline-offset:3px}
[data-agency-template] ::selection{background:var(--ag-accent);color:var(--ag-on-accent)}
[data-agency-template] [data-reveal]{opacity:0;translate:0 28px;transition:opacity 0.9s var(--ag-ease), translate 1.1s var(--ag-ease);transition-delay:calc(var(--ag-i, 0) * 90ms)}
[data-agency-template] [data-reveal][data-shown]{opacity:1;translate:0 0}
[data-agency-template] [data-ag-text-link]:hover{background-position:100% 100%;background-size:0 1px}
[data-agency-template] [data-ag-text-link] span{transition:translate 0.4s var(--ag-ease)}
[data-agency-template] [data-ag-text-link]:hover span{translate:4px 0}
[data-agency-template] [data-ag-nav][data-scrolled]{background:color-mix(in srgb, var(--ag-bg) 84%, transparent);box-shadow:0 1px 0 var(--ag-line);-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4)}
[data-agency-template] [data-ag-nav][data-open]{background:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
[data-agency-template] [data-ag-link]::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;scale:0 1;transform-origin:right;transition:scale 0.5s var(--ag-ease)}
[data-agency-template] [data-ag-link]:hover::after{scale:1 1;transform-origin:left}
[data-agency-template] [data-ag-cta]:hover{background:var(--ag-accent);color:var(--ag-on-accent)}
[data-agency-template] [data-ag-cta]:active{scale:0.97}
[data-agency-template] [data-ag-menu-icon]::before,[data-agency-template] [data-ag-menu-icon]::after{content:'';position:absolute;left:0;width:100%;height:1.5px;background:currentColor;transition:translate 0.5s var(--ag-ease), rotate 0.5s var(--ag-ease)}
[data-agency-template] [data-ag-menu-icon]::before{top:0}
[data-agency-template] [data-ag-menu-icon]::after{bottom:0}
[data-agency-template] [data-ag-nav][data-open] [data-ag-menu-icon]::before{translate:0 3.25px;rotate:45deg}
[data-agency-template] [data-ag-nav][data-open] [data-ag-menu-icon]::after{translate:0 -3.25px;rotate:-45deg}
[data-agency-template] [data-ag-nav][data-open] [data-ag-brand],[data-agency-template] [data-ag-nav][data-open] [data-ag-menu-btn]{color:var(--ag-bg)}
[data-agency-template] [data-ag-nav][data-open] [data-ag-menu-btn]{border-color:color-mix(in srgb, var(--ag-bg) 30%, transparent)}
[data-agency-template] [data-ag-nav][data-open] [data-ag-overlay]{clip-path:inset(0);visibility:visible}
[data-agency-template] [data-ag-nav][data-open] [data-ag-overlay-link]{opacity:1;translate:0 0;transition-delay:calc(0.25s + var(--ag-i) * 70ms)}
[data-agency-template] [data-ag-overlay-link]:hover{color:var(--ag-accent)}
[data-agency-template] [data-ag-hero-meta] span:last-child{text-align:right}
[data-agency-template] [data-ag-hero-title] [data-ag-serif]{padding-right:0.04em;color:var(--ag-accent);letter-spacing:-0.03em}
[data-agency-template] [data-ag-hero-link] span{transition:translate 0.4s var(--ag-ease)}
[data-agency-template] [data-ag-hero-link]:hover span{translate:0 4px}
[data-agency-template] [data-ag-reel]::after{content:'';position:absolute;inset:55% 0 0;background:var(--cg-decoration, linear-gradient(to bottom, transparent, rgb(0 0 0 / 0.45)));pointer-events:none}
[data-agency-template] [data-ag-badge]:hover{scale:1.06}
[data-agency-template] [data-ag-badge-ring] text{fill:currentColor;font-family:var(--ag-sans);font-size:10.5px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase}
[data-agency-template] [data-ag-badge]:hover [data-ag-badge-arrow]{rotate:45deg}
[data-agency-template] [data-ag-intro] > [data-ag-label]{grid-column:1 / 4;padding-top:0.9em}
[data-agency-template] [data-ag-head] > [data-ag-label]{grid-column:1 / 4;padding-top:0.8em}
[data-agency-template] [data-ag-case][data-size='a']{grid-column:1 / 8}
[data-agency-template] [data-ag-case][data-size='b']{grid-column:9 / 13;margin-top:clamp(80px, 16cqi, 320px)}
[data-agency-template] [data-ag-case][data-size='c']{grid-column:1 / -1}
[data-agency-template] [data-ag-case][data-size='d']{grid-column:1 / 6}
[data-agency-template] [data-ag-case][data-size='e']{grid-column:7 / 13;margin-top:clamp(64px, 12cqi, 240px)}
[data-agency-template] [data-ag-case][data-size='b'] [data-ag-case-media],[data-agency-template] [data-ag-case][data-size='d'] [data-ag-case-media]{aspect-ratio:4 / 5}
[data-agency-template] [data-ag-case][data-size='c'] [data-ag-case-media]{aspect-ratio:21 / 9}
[data-agency-template] [data-ag-case][data-size='e'] [data-ag-case-media]{aspect-ratio:4 / 3}
[data-agency-template] [data-ag-case-media][data-reveal]{opacity:1;translate:0 0;clip-path:inset(100% 0 0 0);transition:clip-path 1.3s var(--ag-ease)}
[data-agency-template] [data-ag-case-media][data-reveal][data-shown]{clip-path:inset(-8px)}
[data-agency-template] [data-ag-case]:focus-visible{outline:none}
[data-agency-template] [data-ag-case]:focus-visible [data-ag-case-media]{position:relative}
[data-agency-template] [data-ag-case]:focus-visible [data-ag-case-media]::after{content:'';position:absolute;inset:0;z-index:4;border:3px solid var(--ag-accent);box-shadow:inset 0 0 0 2px var(--ag-bg);pointer-events:none}
@media (hover: hover) and (pointer: fine) {[data-agency-template] [data-ag-cursor]{display:grid}[data-agency-template] [data-ag-case]{cursor:none}[data-agency-template] [data-ag-work]:has([data-ag-case]:hover) [data-ag-cursor]{scale:1}[data-agency-template] [data-ag-case]:hover [data-ag-case-img]{scale:1.2}[data-agency-template] [data-ag-work]:has([data-ag-case]:hover) [data-ag-case]:not(:hover) [data-ag-case-img]{opacity:0.45;filter:grayscale(1)}}
[data-agency-template] [data-ag-service-btn]:hover [data-ag-service-name],[data-agency-template] [data-ag-service][data-on] [data-ag-service-name]{opacity:1}
[data-agency-template] [data-ag-service][data-on] [data-ag-service-name]{translate:0.12em 0}
[data-agency-template] [data-ag-service-plus]::before,[data-agency-template] [data-ag-service-plus]::after{content:'';position:absolute;top:50%;left:0;width:100%;height:1.5px;margin-top:-0.75px;background:currentColor;transition:rotate 0.5s var(--ag-ease)}
[data-agency-template] [data-ag-service-plus]::after{rotate:90deg}
[data-agency-template] [data-ag-service][data-on] [data-ag-service-plus]::after{rotate:0deg}
[data-agency-template] [data-ag-service][data-on] [data-ag-service-panel]{grid-template-rows:1fr;visibility:visible}
[data-agency-template] [data-ag-service-items] li{padding:6px 14px;border:1px solid var(--ag-line);border-radius:999px;font-size:13px}
[data-agency-template] [data-ag-service-img][data-on]{opacity:1;scale:1}
[data-agency-template] [data-ag-process]::before,[data-agency-template] [data-ag-process]::after{content:'';position:absolute;top:0;left:0;height:1px}
[data-agency-template] [data-ag-process]::before{right:0;background:var(--ag-line)}
[data-agency-template] [data-ag-process]::after{width:calc(var(--ag-fill) * 100%);height:2px;margin-top:-0.5px;background:var(--ag-accent)}
[data-agency-template] [data-ag-step]::before{content:'';position:absolute;top:-49px;left:0;width:11px;height:11px;border:1.5px solid var(--ag-fg);border-radius:50%;background:var(--ag-bg)}
[data-agency-template] [data-ag-studio-photo][data-reveal]{opacity:1;translate:0 0;clip-path:inset(0 100% 0 0);transition:clip-path 1.4s var(--ag-ease)}
[data-agency-template] [data-ag-studio-photo][data-reveal][data-shown]{clip-path:inset(0)}
[data-agency-template] [data-ag-studio-copy] [data-ag-title]{margin-top:8px}
[data-agency-template] [data-ag-member-photo] img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05);transition:filter 0.7s ease, scale 1.1s var(--ag-ease)}
[data-agency-template] [data-ag-member]:hover [data-ag-member-photo] img{filter:none;scale:1.04}
[data-agency-template] [data-ag-quotes] > [data-ag-label]{grid-column:1 / -1;margin-bottom:clamp(40px, 5cqi, 80px)}
[data-agency-template] [data-ag-quote-text] p{font-family:var(--ag-serif);font-size:clamp(32px, 4.1cqi, 84px);font-weight:400;letter-spacing:-0.015em;line-height:1.06;text-indent:-0.4em;text-wrap:pretty}
[data-agency-template] [data-ag-quote-by] strong{font-weight:600}
[data-agency-template] [data-ag-quote-by] span{color:var(--ag-muted)}
[data-agency-template] [data-ag-arrow]:hover{border-color:var(--ag-fg);background:var(--ag-fg);color:var(--ag-bg)}
[data-agency-template] [data-ag-award]::before{content:'';position:absolute;inset:0 calc(var(--ag-gutter) * -1);z-index:-1;background:var(--ag-panel);scale:1 0;transform-origin:bottom;transition:scale 0.5s var(--ag-ease)}
[data-agency-template] [data-ag-award]:hover::before{scale:1 1}
[data-agency-template] [data-ag-award-project],[data-agency-template] [data-ag-award-year]{color:var(--ag-muted);font-size:clamp(15px, 1.2cqi, 18px)}
[data-agency-template] [data-ag-contact-title] [data-ag-serif]{display:block;color:var(--ag-accent)}
[data-agency-template] [data-ag-magnet]:hover{scale:1.05}
[data-agency-template] [data-ag-magnet] span{translate:calc(var(--ag-mx, 0px) * 0.4) calc(var(--ag-my, 0px) * 0.4);transition:translate 0.5s var(--ag-ease)}
[data-agency-template] [data-ag-form],[data-agency-template] [data-ag-sent]{grid-column:8 / -1}
[data-agency-template] [data-ag-chips-label],[data-agency-template] [data-ag-field-label]{color:var(--ag-muted);font-size:12px;font-weight:500;letter-spacing:0.08em;text-transform:uppercase}
[data-agency-template] [data-ag-chip]:hover{border-color:var(--ag-fg)}
[data-agency-template] [data-ag-chip][data-on]{border-color:var(--ag-fg);background:var(--ag-fg);color:var(--ag-bg)}
[data-agency-template] [data-ag-input]:hover{border-bottom-color:var(--ag-muted)}
[data-agency-template] [data-ag-input]:focus{border-bottom-color:var(--ag-accent);outline:none;box-shadow:0 1px 0 var(--ag-accent)}
[data-agency-template] [data-ag-submit]:hover{background:var(--ag-accent);color:var(--ag-on-accent)}
[data-agency-template] [data-ag-submit] span{transition:translate 0.4s var(--ag-ease)}
[data-agency-template] [data-ag-submit]:hover span{translate:4px 0}
[data-agency-template] [data-ag-footer-link]:hover{color:var(--ag-accent)}
[data-agency-template] [data-ag-wordmark] text{fill:currentColor;font-family:var(--ag-sans);font-size:200px;font-weight:600;letter-spacing:-0.065em}
@container (max-width: 1099px) {[data-agency-template] [data-ag-clock]{display:none}}
@container (max-width: 899px) {[data-agency-template] [data-ag-links]{display:none}[data-agency-template] [data-ag-menu-btn]{display:inline-flex}[data-agency-template] [data-ag-hero-meta]{grid-template-columns:repeat(2, minmax(0, 1fr));row-gap:6px}[data-agency-template] [data-ag-hero-meta] span:last-child{text-align:left}[data-agency-template] [data-ag-intro] > [data-ag-label],[data-agency-template] [data-ag-head] > [data-ag-label]{grid-column:1 / -1;padding-top:0}[data-agency-template] [data-ag-intro] > [data-ag-label]{margin-bottom:24px}[data-agency-template] [data-ag-statement],[data-agency-template] [data-ag-facts],[data-agency-template] [data-ag-title]{grid-column:1 / -1}[data-agency-template] [data-ag-case][data-size]{margin-top:0}[data-agency-template] [data-ag-case][data-size='a'],[data-agency-template] [data-ag-case][data-size='c']{grid-column:1 / -1}[data-agency-template] [data-ag-case][data-size='b'],[data-agency-template] [data-ag-case][data-size='d']{grid-column:1 / 7}[data-agency-template] [data-ag-case][data-size='e']{grid-column:7 / -1}[data-agency-template] [data-ag-case][data-size='c'] [data-ag-case-media]{aspect-ratio:16 / 9}[data-agency-template] [data-ag-case][data-size='e'] [data-ag-case-media]{aspect-ratio:4 / 5}[data-agency-template] [data-ag-service-list]{grid-column:1 / -1}[data-agency-template] [data-ag-service-frame]{display:none}[data-agency-template] [data-ag-service-thumb]{display:block}[data-agency-template] [data-ag-process]{grid-template-columns:repeat(2, minmax(0, 1fr));row-gap:56px;padding-top:0}[data-agency-template] [data-ag-process]::before,[data-agency-template] [data-ag-process]::after,[data-agency-template] [data-ag-step]::before{display:none}[data-agency-template] [data-ag-step]{padding-top:20px;border-top:1px solid var(--ag-line)}[data-agency-template] [data-ag-studio-photo],[data-agency-template] [data-ag-studio-copy]{grid-column:1 / -1}[data-agency-template] [data-ag-studio-photo]{aspect-ratio:4 / 3}[data-agency-template] [data-ag-team]{grid-template-columns:repeat(2, minmax(0, 1fr));row-gap:40px}[data-agency-template] [data-ag-quote-img]{grid-column:1 / 5}[data-agency-template] [data-ag-quote-text],[data-agency-template] [data-ag-quote-nav]{grid-column:5 / -1}[data-agency-template] [data-ag-award]{grid-template-columns:minmax(0, 1fr) auto}[data-agency-template] [data-ag-award-prize],[data-agency-template] [data-ag-award-project]{grid-row:2}[data-agency-template] [data-ag-award-project]{text-align:right}[data-agency-template] [data-ag-award-year]{grid-row:1;grid-column:2}[data-agency-template] [data-ag-contact-copy],[data-agency-template] [data-ag-form],[data-agency-template] [data-ag-sent]{grid-column:1 / -1}[data-agency-template] [data-ag-footer-top]{grid-template-columns:repeat(2, minmax(0, 1fr))}}
@container (max-width: 599px) {[data-agency-template] [data-ag-cta]{display:none}[data-agency-template] [data-ag-hero-meta] span:nth-child(n + 3){display:none}[data-agency-template] [data-ag-hero-title]{font-size:13.6cqi;letter-spacing:-0.05em}[data-agency-template] [data-ag-reel]{height:118cqi}[data-agency-template] [data-ag-badge]{top:auto;bottom:64px;width:96px}[data-agency-template] [data-ag-reel-cap] span:last-child{display:none}[data-agency-template] [data-ag-facts]{grid-template-columns:1fr;gap:28px}[data-agency-template] [data-ag-case][data-size]{grid-column:1 / -1}[data-agency-template] [data-ag-case][data-size] [data-ag-case-media]{aspect-ratio:4 / 5}[data-agency-template] [data-ag-case][data-size='c'] [data-ag-case-media],[data-agency-template] [data-ag-case][data-size='a'] [data-ag-case-media]{aspect-ratio:4 / 3}[data-agency-template] [data-ag-case-info]{grid-template-columns:minmax(0, 1fr) auto}[data-agency-template] [data-ag-case-tags]{grid-column:1 / -1;justify-content:flex-start;margin-top:6px}[data-agency-template] [data-ag-service-btn]{grid-template-columns:36px minmax(0, 1fr) auto}[data-agency-template] [data-ag-service-body]{padding-left:0}[data-agency-template] [data-ag-process]{grid-template-columns:1fr;row-gap:40px}[data-agency-template] [data-ag-quote-img]{grid-column:1 / 7}[data-agency-template] [data-ag-quote-text],[data-agency-template] [data-ag-quote-nav]{grid-column:1 / -1}[data-agency-template] [data-ag-quote-text] p{text-indent:0}[data-agency-template] [data-ag-award-name]{font-size:24px}[data-agency-template] [data-ag-fields]{grid-template-columns:1fr}[data-agency-template] [data-ag-footer-top]{grid-template-columns:1fr 1fr;row-gap:32px}}
@keyframes ag-rise {from{translate:0 105%}to{translate:0 0}}
@keyframes ag-fade {from{opacity:0;translate:0 18px}to{opacity:1;translate:0 0}}
@keyframes ag-zoom {from{opacity:0;filter:blur(8px)}to{opacity:1;filter:none}}
@keyframes ag-uncover {from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}
@keyframes ag-spin {to{rotate:360deg}}
@keyframes ag-pulse {50%{opacity:0.35}}
@media (prefers-reduced-motion: reduce) {[data-agency-template] *,[data-agency-template] *::before,[data-agency-template] *::after{animation-duration:0.01ms !important;animation-iteration-count:1 !important;transition-duration:0.01ms !important;transition-delay:0s !important}[data-agency-template] [data-reveal]{opacity:1;translate:0 0;clip-path:none}[data-agency-template] [data-ag-word]{opacity:1}[data-agency-template] [data-ag-reel]{clip-path:none}[data-agency-template] [data-ag-reel-img],[data-agency-template] [data-ag-case-img],[data-agency-template] [data-ag-studio-img]{scale:1;translate:0 0}}\`;

/**
 * AgencyTemplate — a whole site for a design studio, in an editorial style
 * with real photography and sections made only for it: a sticky navbar with a
 * live clock and a full-screen menu, a full-width hero whose photo opens to the
 * edges as you scroll, a statement that lights up word by word, a case-study
 * grid with a "View" cursor, a service list with a crossfading photo, a
 * process line that fills as you scroll, the studio and team, client quotes,
 * awards, a contact form with project and budget pickers, and a footer whose
 * wordmark fills the full width. Change the words and photos right here.
 * Dark or light theme, one accent colour. Zero dependencies. Needs Tailwind CSS v3.4 or v4.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own work, or swap photo() for your own image URLs.
 * Fonts: Instrument Serif and Inter Tight from Google Fonts (set fonts={false}
 * to load your own).
 */
export interface AgencyTemplateProps {
  /** Studio name, used in the navbar and the big footer wordmark. */
  brand?: string;
  /** Contact address. Without it a sample address is made from the brand. */
  email?: string;
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** One accent colour for highlights and buttons. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Load Instrument Serif and Inter Tight from Google Fonts. */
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
  hero: '1613759612065-d5971d32ca49',
  moss: '1763503839418-2b45c3d7a3c3',
  kumo: '1767721887917-ad186b3f5f2d',
  northlight: '1487958449943-2429e8be8625',
  fable: '1769490315625-6e669d53e698',
  arc: '1758506971683-c080e6f16ce9',
  brand: '1498075702571-ecb018f3752d',
  digital: '1512295767273-ac109ac3acfa',
  motion: '1767130298927-2df12c33e5d6',
  campaign: '1654120606734-105182b34b34',
  studio: '1565791380713-1756b9a05343',
  ana: '1534528741775-53994a69daeb',
  marco: '1507003211169-0a1dd7228f2d',
  theo: '1500648767791-00dcc994a43e',
  ines: '1494790108377-be9c29b29330',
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

const OFFICES = [
  { city: 'Lisbon', zone: 'Europe/Lisbon', street: 'Rua das Flores 28', post: '1200-195 Lisboa' },
  { city: 'New York', zone: 'America/New_York', street: '41 Bond Street', post: 'New York, NY 10012' },
];

const STATEMENT =
  'We are an independent studio of twelve designers, writers and makers. We help ambitious companies find the idea that makes them different, then show it everywhere people meet them.';

const FACTS = [
  { value: '12', label: 'People in two studios' },
  { value: '140+', label: 'Brands launched since 2014' },
  { value: '9', label: 'Industry awards' },
];

const PROJECTS = [
  {
    name: 'Moss & Co',
    kind: 'Skincare',
    tags: ['Identity', 'Packaging'],
    year: '2026',
    photo: PHOTO.moss,
    alt: 'A jar of white cream with its lid floating above it, over a grey rock',
    size: 'a',
  },
  {
    name: 'Kumo Matcha',
    kind: 'Tea',
    tags: ['Packaging', 'Retail'],
    year: '2026',
    photo: PHOTO.kumo,
    alt: 'Two green matcha tins with copper lettering, tilted against a pale wall',
    size: 'b',
  },
  {
    name: 'Northlight',
    kind: 'Architecture',
    tags: ['Website', 'Art direction'],
    year: '2025',
    photo: PHOTO.northlight,
    alt: 'A white geometric building with a glass facade against a bright sky',
    size: 'c',
  },
  {
    name: 'Fable Books',
    kind: 'Publishing',
    tags: ['Book design', 'Campaign'],
    year: '2025',
    photo: PHOTO.fable,
    alt: 'A sage green book cover with a small photo, lying in late sunlight on a dark table',
    size: 'd',
  },
  {
    name: 'Arc Running',
    kind: 'Sportswear',
    tags: ['Brand', 'Film'],
    year: '2024',
    photo: PHOTO.arc,
    alt: 'Black and white photo of a runner’s legs mid-stride, casting a long shadow',
    size: 'e',
  },
];

const SERVICES = [
  {
    name: 'Brand identity',
    text: 'Who you are, said in one look. We find the idea, then build a system strong enough to carry it for years.',
    items: ['Strategy and naming', 'Logo and type', 'Brand guidelines', 'Tone of voice'],
    photo: PHOTO.brand,
    alt: 'A designer drawing letters on tracing paper over a light table',
  },
  {
    name: 'Digital',
    text: 'Websites and products that feel as good as they look and load fast on every screen.',
    items: ['Websites', 'E-commerce', 'Design systems', 'Prototypes'],
    photo: PHOTO.digital,
    alt: 'A keyboard, drawing tablet and pen on a bright yellow desk',
  },
  {
    name: 'Motion and film',
    text: 'Logos that move, launch films and the small animations that make a brand feel alive.',
    items: ['Logo animation', 'Launch films', 'Social content', 'Product photography'],
    photo: PHOTO.motion,
    alt: 'A photo studio lit in warm orange and violet, with stands and reflectors',
  },
  {
    name: 'Campaigns',
    text: 'Ideas big enough for a billboard and small enough for a phone screen.',
    items: ['Campaign ideas', 'Art direction', 'Posters and print', 'Out of home'],
    photo: PHOTO.campaign,
    alt: 'Layers of torn event posters pasted on a city wall',
  },
];

const PROCESS = [
  {
    title: 'Listen',
    time: 'Weeks 1–2',
    text: 'Questions, workshops and coffee. We learn your business before we touch a pencil.',
  },
  {
    title: 'Explore',
    time: 'Weeks 3–5',
    text: 'Three bold routes, shown in the real world, so you can choose with confidence.',
  },
  {
    title: 'Craft',
    time: 'Weeks 6–10',
    text: 'We build the chosen route in detail, from the logo down to the last button.',
  },
  {
    title: 'Launch',
    time: 'Week 11 on',
    text: 'We ship it with you, then stay close for the first months to keep it sharp.',
  },
];

const TEAM = [
  { name: 'Ana Ferreira', role: 'Founder, creative director', photo: PHOTO.ana },
  { name: 'Marco Reyes', role: 'Design director', photo: PHOTO.marco },
  { name: 'Theo Laurent', role: 'Head of digital', photo: PHOTO.theo },
  { name: 'Inês Duarte', role: 'Motion lead', photo: PHOTO.ines },
];

const QUOTES = [
  {
    text: 'They did not just give us a logo. They gave us a way to talk about ourselves that the whole team believes in.',
    name: 'Lena Ortiz',
    role: 'Founder, Moss & Co',
    photo: PHOTO.moss,
  },
  {
    text: 'Our tins sold out in the first week. People keep them long after the tea is gone, which is the best review we could ask for.',
    name: 'Kenji Mori',
    role: 'Co-founder, Kumo Matcha',
    photo: PHOTO.kumo,
  },
  {
    text: 'The new site finally feels like our buildings: calm, precise and full of light. Enquiries doubled in three months.',
    name: 'Sofia Brandt',
    role: 'Partner, Northlight',
    photo: PHOTO.northlight,
  },
];

const AWARDS = [
  { name: 'Awwwards', prize: 'Site of the Day', project: 'Northlight', year: '2025' },
  { name: 'D&AD', prize: 'Wood Pencil', project: 'Kumo Matcha', year: '2025' },
  { name: 'Brand New', prize: 'Best of the Year', project: 'Moss & Co', year: '2024' },
  { name: 'Type Directors Club', prize: 'Certificate of Excellence', project: 'Fable Books', year: '2024' },
];

const KINDS = ['Brand', 'Website', 'Motion', 'Campaign'];
const BUDGETS = ['Under $25k', '$25k–75k', '$75k–150k', '$150k+'];
const SOCIAL = ['Instagram', 'Behance', 'LinkedIn', 'Vimeo'];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap';

function useFonts(on: boolean) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

/** Adds data-shown to [data-reveal] elements the first time they scroll into view. */
function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      items.forEach((i) => i.setAttribute('data-shown', ''));
      return;
    }
    // A fully clipped element never counts as on screen, so its parent is watched for it.
    const watch = new Map<Element, HTMLElement[]>();
    items.forEach((i) => {
      const seen = getComputedStyle(i).clipPath !== 'none' && i.parentElement ? i.parentElement : i;
      watch.set(seen, [...(watch.get(seen) ?? []), i]);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            watch.get(e.target)?.forEach((i) => i.setAttribute('data-shown', ''));
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    watch.forEach((_, seen) => io.observe(seen));
    return () => io.disconnect();
  }, [root]);
}

/**
 * Writes --ag-p on every [data-scroll] element once per frame: 0 when the
 * element's top meets the bottom of the view, 1 when its bottom leaves the top.
 * The CSS turns that number into the scroll effects. Also reports whether the
 * page has scrolled, for the navbar.
 */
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
          item.style.setProperty('--ag-p', '0.5');
          return;
        }
        const r = item.getBoundingClientRect();
        const p = (view.top + view.height - r.top) / (view.height + r.height);
        item.style.setProperty('--ag-p', Math.min(1, Math.max(0, p)).toFixed(4));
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

/** Returns a function that gives the time in a time zone, updated every 20 seconds. */
function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const id = window.setInterval(() => setNow(new Date()), 20000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  return (zone: string) =>
    now
      ? new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(now)
      : '--:--';
}

/** A big wordmark that always fills the full width, whatever the name. */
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
  }, [text]);
  return (
    <svg style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
      data-ag-wordmark=""
      className="block w-full [height:auto] [margin:clamp(56px,8cqi,140px)_0_clamp(16px,2cqi,32px)] [overflow:visible]"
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

export default function AgencyTemplate({
  brand = 'Studio Atlas',
  email = '',
  theme = 'light',
  decoration = 'default',
  accent = '#DC6B46',
  fonts = true,
  scrollContainer,
  onSubmit,
  className = '',
}: AgencyTemplateProps) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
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

  const work = useRef<HTMLDivElement>(null);
  const magnet = useRef<HTMLAnchorElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useMenuTrap(root, menu, () => setMenu(false));
  const [service, setService] = useState(0);
  const [quote, setQuote] = useState(0);
  const [kinds, setKinds] = useState<string[]>([]);
  const [budget, setBudget] = useState('');
  const [sent, setSent] = useState(false);
  const time = useClock();
  useFonts(fonts);
  useReveal(root);
  useScrollProgress(root, scrollContainer, setScrolled);


  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const el = work.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ag-cx', \`\${e.clientX - r.left}px\`);
    el.style.setProperty('--ag-cy', \`\${e.clientY - r.top}px\`);
  };

  const pull = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = magnet.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ag-mx', \`\${(e.clientX - r.left - r.width / 2) * 0.35}px\`);
    el.style.setProperty('--ag-my', \`\${(e.clientY - r.top - r.height / 2) * 0.35}px\`);
  };
  const release = () => {
    magnet.current?.style.setProperty('--ag-mx', '0px');
    magnet.current?.style.setProperty('--ag-my', '0px');
  };

  const toggleKind = (k: string) => setKinds((list) => (list.includes(k) ? list.filter((x) => x !== k) : [...list, k]));
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void deliver('contact', e.currentTarget, { help: kinds.join(', '), budget }, () => setSent(true));
  };

  const go = () => setMenu(false);
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const words = STATEMENT.split(' ');
  const q = QUOTES[quote]!;
  const step = (d: number) => setQuote((i) => (i + d + QUOTES.length) % QUOTES.length);
  const pad = (n: number) => String(n).padStart(2, '0');
  const links = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Studio', href: '#studio' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div
      ref={root}
      data-agency-template=""
      className={className || undefined}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--ag-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <header
        data-ag-nav=""
        className="sticky [top:0] [z-index:40] flex items-center [gap:clamp(16px,2cqi,32px)] [padding:16px_var(--ag-gutter)] [font-size:14px] [transition:background-color_0.4s_ease,box-shadow_0.4s_ease]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          data-ag-brand=""
          className="[margin-right:auto] [font-size:19px] font-semibold [letter-spacing:-0.03em] no-underline whitespace-nowrap [transition:color_0.5s_ease]"
          href="#top"
          onClick={go}
        >
          {brand}
          <sup className="[margin-left:2px] [font-size:0.5em] font-medium [vertical-align:0.9em] [line-height:0]">
            ®
          </sup>
        </a>
        <nav data-ag-links="" className="flex [gap:clamp(20px,2.4cqi,40px)]" aria-label="Sections">
          {links.map((l, i) => (
            <a key={l.href} data-ag-link="" className="relative [padding:4px_0] font-medium no-underline" href={l.href}>
              {l.label}
              <sup className="[margin-left:3px] [color:var(--ag-muted)] [font-size:9px] [vertical-align:0.9em] [line-height:0]">
                0{i + 1}
              </sup>
            </a>
          ))}
        </nav>
        <span
          data-ag-clock=""
          className="inline-flex items-center [gap:8px] [color:var(--ag-muted)] [font-variant-numeric:tabular-nums] whitespace-nowrap"
        >
          <span
            className="[width:7px] [height:7px] rounded-full [background:var(--ag-accent)] [animation:ag-pulse_2.4s_ease-in-out_infinite]"
            aria-hidden="true"
          />
          {OFFICES[0]!.city} {time(OFFICES[0]!.zone)}
        </span>
        <a
          data-ag-cta=""
          className="[padding:11px_20px] rounded-full [background:var(--ag-fg)] [color:var(--ag-bg)] font-medium no-underline whitespace-nowrap [transition:background-color_0.3s_ease,color_0.3s_ease,scale_0.3s_var(--ag-ease)]"
          href="#contact"
        >
          Start a project
        </a>
        <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          data-ag-menu-btn=""
          className="hidden items-center [gap:12px] [padding:10px_16px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] font-medium cursor-pointer [transition:color_0.5s_ease,border-color_0.5s_ease]"
          type="button"
          data-menu-button="" aria-expanded={menu}
          aria-controls="agency-template-menu"
          onClick={() => setMenu((m) => !m)}
        >
          <span>{menu ? 'Close' : 'Menu'}</span>
          <span data-ag-menu-icon="" className="relative [width:16px] [height:8px]" aria-hidden="true" />
        </button>
        <div
          id="agency-template-menu"
          data-ag-overlay=""
          className="absolute [top:0] [left:0] [right:0] [z-index:-1] flex flex-col justify-between [gap:40px] [height:100svh] [max-height:860px] [padding:104px_var(--ag-gutter)_28px] [background:var(--ag-fg)] [color:var(--ag-bg)] [clip-path:inset(0_0_100%_0)] [visibility:hidden] [transition:clip-path_0.8s_cubic-bezier(0.76,0,0.24,1),visibility_0.8s]"
          aria-hidden={!menu}
        >
          <nav className="flex flex-col" aria-label="Main">
            {links.map((l, i) => (
              <a
                key={l.href}
                data-ag-overlay-link=""
                className="flex items-baseline [gap:16px] [padding:6px_0] [border-bottom:1px_solid_color-mix(in_srgb,var(--ag-bg)_16%,transparent)] [font-size:clamp(44px,13cqi,96px)] font-medium [letter-spacing:-0.045em] [line-height:1] no-underline [opacity:0] [translate:0_40px] [transition:opacity_0.5s_ease,translate_0.8s_var(--ag-ease),color_0.3s_ease]"
                href={l.href}
                onClick={go}
                tabIndex={menu ? 0 : -1}
                style={{ '--ag-i': i } as CSSProperties}
              >
                <span className="[font-size:12px] font-medium [letter-spacing:0] [opacity:0.6]">0{i + 1}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap justify-between [gap:12px] [font-size:14px] [opacity:0.75]">
            <a data-ag-overlay-mail="" href={\`mailto:\${EMAIL}\`} tabIndex={menu ? 0 : -1}>
              {EMAIL}
            </a>
            <span>{OFFICES.map((o) => o.city).join(' · ')}</span>
          </div>
        </div>
      </header>

      <section id="top" className="[padding:clamp(28px,4cqi,64px)_var(--ag-gutter)_0]">
        <div
          data-ag-hero-meta=""
          className="grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:var(--ag-gutter)] [margin-bottom:clamp(48px,8cqi,140px)] [padding-top:14px] [border-top:1px_solid_var(--ag-line)] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.06em] uppercase [animation:ag-fade_1s_var(--ag-ease)_both]"
        >
          <span>(01) Independent design studio</span>
          <span>Brand, digital and motion</span>
          <span>{OFFICES.map((o) => o.city).join(' / ')}</span>
          <span>Since 2014</span>
        </div>
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          data-ag-hero-title=""
          className="[font-size:clamp(46px,9.4cqi,230px)] font-medium [letter-spacing:-0.055em] [line-height:0.9]"
        >
          <span className="block overflow-hidden [padding-bottom:0.1em] [margin-bottom:-0.1em]">
            <span
              className="block [animation:ag-rise_1.2s_var(--ag-ease)_both] [animation-delay:calc(0.1s_+_var(--ag-i)_*_0.12s)]"
              style={{ '--ag-i': 0 } as CSSProperties}
            >
              Design that makes
            </span>
          </span>
          <span className="block overflow-hidden [padding-bottom:0.1em] [margin-bottom:-0.1em]">
            <span
              className="block [animation:ag-rise_1.2s_var(--ag-ease)_both] [animation-delay:calc(0.1s_+_var(--ag-i)_*_0.12s)]"
              style={{ '--ag-i': 1 } as CSSProperties}
            >
              people{' '}
              <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-ag-serif=""
                className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]"
              >
                feel
              </em>{' '}
              something
            </span>
          </span>
        </h1>
        <div className="flex flex-wrap items-end justify-between [gap:24px_48px] [margin:clamp(32px,4cqi,64px)_0_clamp(36px,5cqi,80px)] [animation:ag-fade_1.2s_var(--ag-ease)_0.45s_both]">
          <p style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[max-width:34ch] [font-size:clamp(18px,1.45cqi,24px)] [line-height:1.4] [letter-spacing:-0.01em]">
            {brand} builds brands, websites and films for companies that would rather be remembered than liked.
          </p>
          <a
            data-ag-hero-link=""
            className="inline-flex [gap:10px] [padding-bottom:4px] [border-bottom:1px_solid_currentColor] font-medium no-underline"
            href="#work"
          >
            See selected work <span aria-hidden="true">↓</span>
          </a>
        </div>
        <figure
          data-ag-reel=""
          className="[--ag-o:clamp(0,calc((var(--ag-p,0)_-_0.1)_*_3.2),1)] relative [height:clamp(440px,58cqi,1100px)] [margin:0_calc(var(--ag-gutter)_*_-1)] overflow-hidden [clip-path:inset(0_calc(var(--ag-gutter)_*_(1_-_var(--ag-o)))_round_calc(14px_*_(1_-_var(--ag-o))))] [background:var(--ag-panel)]"
          data-scroll=""
        >
          <img
            data-ag-reel-img=""
            className="w-full h-full object-cover [scale:calc(1.16_-_0.16_*_var(--ag-o))] [animation:ag-zoom_1.8s_var(--ag-ease)_both]"
            src={photo(PHOTO.hero, 1800)}
            srcSet={srcSet(PHOTO.hero)}
            sizes="100vw"
            width={2400}
            height={1600}
            alt="Two designers walking past a studio wall covered in printed logo sketches and photos"
            fetchPriority="high"
          />
          <figcaption
            data-ag-reel-cap=""
            className="absolute [left:var(--ag-gutter)] [right:var(--ag-gutter)] [bottom:calc(var(--ag-gutter)_*_0.9)] [z-index:1] flex flex-wrap justify-between [gap:8px_24px] [padding-inline:calc(var(--ag-gutter)_*_(1_-_var(--ag-o)))] [color:#fff] [font-size:13px] font-medium [letter-spacing:0.04em] uppercase"
          >
            <span>Inside the studio, Lisbon</span>
            <span>Moss & Co identity review</span>
          </figcaption>
          <a
            data-ag-badge=""
            className="absolute [top:calc(var(--ag-gutter)_*_1.6)] [right:calc(var(--ag-gutter)_*_1.6)] [z-index:2] grid place-items-center [width:clamp(104px,9cqi,152px)] aspect-square rounded-full [background:var(--ag-accent)] [color:var(--ag-on-accent)] no-underline [transition:scale_0.5s_var(--ag-ease)]"
            href="#contact"
            aria-label="Start a project"
          >
            <svg
              data-ag-badge-ring=""
              className="absolute [inset:0] w-full h-full [overflow:visible] [animation:ag-spin_16s_linear_infinite]"
              viewBox="0 0 120 120"
              aria-hidden="true"
            >
              <defs>
                <path id="agency-template-circle" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1 -90 0" />
              </defs>
              <text>
                <textPath href="#agency-template-circle" textLength="282">
                  Start a project · Start a project ·
                </textPath>
              </text>
            </svg>
            <span
              data-ag-badge-arrow=""
              className="[font-size:clamp(26px,2.4cqi,38px)] [line-height:1] [transition:rotate_0.5s_var(--ag-ease)]"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </figure>
      </section>

      <section
        data-ag-intro=""
        className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:0_var(--ag-gutter)] [padding:var(--ag-space)_var(--ag-gutter)]"
      >
        <span
          data-ag-label=""
          className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"
        >
          (02) The studio
        </span>
        <p
          data-ag-statement=""
          className="[grid-column:4_/_-1] [font-size:clamp(28px,3.9cqi,80px)] font-medium [letter-spacing:-0.035em] [line-height:1.08] [text-wrap:pretty]"
          data-scroll=""
          style={{ '--ag-n': words.length } as CSSProperties}
        >
          {words.map((w, i) => (
            <span
              key={i}
              data-ag-word=""
              className="[opacity:clamp(0.15,calc((var(--ag-p,0)_*_2.6_-_0.3)_*_var(--ag-n)_-_var(--ag-i)),1)] [transition:opacity_0.25s_linear]"
              style={{ '--ag-i': i } as CSSProperties}
            >
              {w}{' '}
            </span>
          ))}
        </p>
        <dl
          data-ag-facts=""
          className="[grid-column:4_/_-1] grid [grid-template-columns:repeat(3,minmax(0,1fr))] [gap:var(--ag-gutter)] [margin-top:clamp(64px,7cqi,128px)]"
        >
          {FACTS.map((f, i) => (
            <div
              key={f.label}
              className="[padding-top:18px] [border-top:1px_solid_var(--ag-line)]"
              data-reveal=""
              style={{ '--ag-i': i } as CSSProperties}
            >
              <dt className="[font-size:clamp(52px,6.2cqi,120px)] font-medium [letter-spacing:-0.05em] [line-height:1]">
                {f.value}
              </dt>
              <dd className="[margin-top:10px] [color:var(--ag-muted)] [font-size:14px]">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="work" className="[padding:var(--ag-space)_var(--ag-gutter)]">
        <div
          data-ag-head=""
          className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:16px_var(--ag-gutter)] [margin-bottom:clamp(44px,5.5cqi,96px)]"
        >
          <span
            data-ag-label=""
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"
          >
            (03) Selected work
          </span>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            data-ag-title=""
            className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"
          >
            Recent{' '}
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ag-serif="" className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]">
              projects
            </em>
            <sup className="[margin-left:0.2em] [color:var(--ag-muted)] [font-size:0.2em] font-medium [letter-spacing:0] [vertical-align:3.4em] [line-height:0]">
              {pad(PROJECTS.length)}
            </sup>
          </h2>
        </div>
        <div
          ref={work}
          data-ag-work=""
          className="relative grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:clamp(56px,7cqi,128px)_var(--ag-gutter)] items-start"
          onPointerMove={follow}
        >
          <span
            data-ag-cursor=""
            className="absolute [top:0] [left:0] [z-index:3] hidden place-items-center [width:104px] [height:104px] rounded-full [background:var(--ag-accent)] [color:var(--ag-on-accent)] [font-size:14px] font-semibold pointer-events-none [translate:calc(var(--ag-cx,0px)_-_50%)_calc(var(--ag-cy,0px)_-_50%)] [scale:0] [transition:scale_0.45s_var(--ag-ease),translate_0.18s_ease-out]"
            aria-hidden="true"
          >
            View
          </span>
          {PROJECTS.map((p) => (
            <a key={p.name} data-ag-case="" className="block no-underline" href="#contact" data-size={p.size}>
              <span
                data-ag-case-media=""
                className="relative block overflow-hidden [aspect-ratio:5_/_4] [background:var(--ag-panel)]"
                data-reveal=""
                data-scroll=""
              >
                <img
                  data-ag-case-img=""
                  className="w-full h-full object-cover [scale:1.14] [translate:0_calc((var(--ag-p,0.5)_-_0.5)_*_-9%)] [transition:scale_1.1s_var(--ag-ease),opacity_0.5s_ease,filter_0.5s_ease]"
                  src={photo(p.photo, 1200)}
                  srcSet={srcSet(p.photo)}
                  sizes={p.size === 'c' ? '100vw' : '(min-width: 900px) 60vw, 100vw'}
                  width={1600}
                  height={1200}
                  alt={p.alt}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span
                data-ag-case-info=""
                className="grid [grid-template-columns:minmax(0,1fr)_auto] items-baseline [gap:4px_16px] [margin-top:16px]"
              >
                <span className="[font-size:clamp(20px,1.7cqi,30px)] font-medium [letter-spacing:-0.025em]">
                  {p.name}
                </span>
                <span className="[color:var(--ag-muted)] [font-size:14px]">{p.kind}</span>
                <span data-ag-case-tags="" className="flex flex-wrap justify-end [gap:6px]">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="[padding:3px_10px] [border:1px_solid_var(--ag-line)] rounded-full [font-size:12px] whitespace-nowrap"
                    >
                      {t}
                    </span>
                  ))}
                </span>
                <span className="[grid-column:2] [grid-row:1] [color:var(--ag-muted)] [font-size:14px] [font-variant-numeric:tabular-nums]">
                  {p.year}
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section
        id="services"
        className="[--ag-muted:color-mix(in_srgb,var(--ag-bg)_60%,var(--ag-fg))] [--ag-line:color-mix(in_srgb,var(--ag-bg)_18%,transparent)] [padding:var(--ag-space)_var(--ag-gutter)] [background:var(--ag-fg)] [color:var(--ag-bg)]"
      >
        <div
          data-ag-head=""
          className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:16px_var(--ag-gutter)] [margin-bottom:clamp(44px,5.5cqi,96px)]"
        >
          <span
            data-ag-label=""
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"
          >
            (04) What we do
          </span>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            data-ag-title=""
            className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"
          >
            Four ways{' '}
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ag-serif="" className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]">
              we help
            </em>
          </h2>
        </div>
        <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:var(--ag-gutter)] items-start">
          <div data-ag-service-list="" className="[grid-column:1_/_8] [border-bottom:1px_solid_var(--ag-line)]">
            {SERVICES.map((sv, i) => (
              <div
                key={sv.name}
                data-ag-service=""
                className="[border-top:1px_solid_var(--ag-line)]"
                data-on={service === i || undefined}
              >
                <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[font:inherit]">
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    data-ag-service-btn=""
                    className="grid [grid-template-columns:clamp(40px,5cqi,96px)_minmax(0,1fr)_auto] items-center w-full [padding:clamp(20px,2.2cqi,34px)_0] border-0 bg-none [color:inherit] [font:inherit] text-left cursor-pointer"
                    type="button"
                    id={\`agency-template-service-\${i}\`}
                    aria-expanded={service === i}
                    aria-controls={\`agency-template-panel-\${i}\`}
                    onClick={() => setService(i)}
                    onPointerEnter={(e) => e.pointerType === 'mouse' && setService(i)}
                  >
                    <span className="self-start [padding-top:0.6em] [color:var(--ag-muted)] [font-size:13px] [font-variant-numeric:tabular-nums]">
                      0{i + 1}
                    </span>
                    <span
                      data-ag-service-name=""
                      className="[font-size:clamp(32px,4.6cqi,92px)] font-medium [letter-spacing:-0.045em] [line-height:1] [opacity:0.36] [transition:opacity_0.4s_ease,translate_0.6s_var(--ag-ease)]"
                    >
                      {sv.name}
                    </span>
                    <span data-ag-service-plus="" className="relative [width:20px] [height:20px]" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  data-ag-service-panel=""
                  className="grid [grid-template-rows:0fr] [visibility:hidden] [transition:grid-template-rows_0.7s_var(--ag-ease),visibility_0.7s]"
                  id={\`agency-template-panel-\${i}\`}
                  role="region"
                  aria-labelledby={\`agency-template-service-\${i}\`}
                >
                  <div data-ag-service-body="" className="min-h-0 overflow-hidden [padding-left:clamp(40px,5cqi,96px)]">
                    <p className="[max-width:44ch] [font-size:clamp(17px,1.3cqi,20px)] [line-height:1.5]">{sv.text}</p>
                    <ul
                      data-ag-service-items=""
                      className="flex flex-wrap [gap:8px] [padding:20px_0_clamp(28px,3cqi,44px)]"
                    >
                      {sv.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                    <img
                      data-ag-service-thumb=""
                      className="hidden w-full [aspect-ratio:3_/_2] [margin-bottom:28px] object-cover [border-radius:6px]"
                      src={photo(sv.photo, 900, 600)}
                      width={900}
                      height={600}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div
            data-ag-service-frame=""
            className="sticky [top:96px] [grid-column:9_/_-1] overflow-hidden [aspect-ratio:4_/_5] [border-radius:6px] [background:color-mix(in_srgb,var(--ag-bg)_10%,var(--ag-fg))]"
          >
            {SERVICES.map((sv, i) => (
              <img
                key={sv.name}
                data-ag-service-img=""
                className="absolute [inset:0] w-full h-full object-cover [opacity:0] [scale:1.08] [transition:opacity_0.7s_ease,scale_1.4s_var(--ag-ease)]"
                data-on={service === i || undefined}
                src={photo(sv.photo, 1400, 1700)}
                width={1400}
                height={1700}
                alt={service === i ? sv.alt : ''}
                loading="lazy"
                decoding="async"
              />
            ))}
            <span className="absolute [left:16px] [bottom:16px] [padding:7px_14px] rounded-full [background:rgb(0_0_0_/_0.4)] [color:#fff] [font-size:13px] font-medium [-webkit-backdrop-filter:blur(10px)] [backdrop-filter:blur(10px)]">
              {pad(service + 1)} / {pad(SERVICES.length)} · {SERVICES[service]!.name}
            </span>
          </div>
        </div>
      </section>

      <section className="[padding:var(--ag-space)_var(--ag-gutter)]">
        <div
          data-ag-head=""
          className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:16px_var(--ag-gutter)] [margin-bottom:clamp(44px,5.5cqi,96px)]"
        >
          <span
            data-ag-label=""
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"
          >
            (05) How we work
          </span>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            data-ag-title=""
            className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"
          >
            Eleven weeks,{' '}
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ag-serif="" className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]">
              no surprises
            </em>
          </h2>
        </div>
        <ol
          data-ag-process=""
          className="[--ag-fill:clamp(0,calc((var(--ag-p,0)_-_0.18)_*_2.4),1)] relative grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:var(--ag-gutter)] [padding-top:44px]"
          data-scroll=""
        >
          {PROCESS.map((p, i) => (
            <li
              key={p.title}
              data-ag-step=""
              className="relative"
              data-reveal=""
              style={{ '--ag-i': i } as CSSProperties}
            >
              <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="block [color:var(--ag-accent)] [font-family:var(--ag-serif)] [font-size:clamp(64px,6.6cqi,128px)] italic [line-height:0.9]">
                {pad(i + 1)}
              </span>
              <span className="block [margin-top:20px] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase">
                {p.time}
              </span>
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="[margin-top:8px] [font-size:clamp(24px,2cqi,34px)] font-medium [letter-spacing:-0.03em]">
                {p.title}
              </h3>
              <p className="[max-width:32ch] [margin-top:10px] [color:var(--ag-muted)]">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="studio" className="[padding:var(--ag-space)_var(--ag-gutter)]">
        <div className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:var(--ag-gutter)] items-end">
          <figure
            data-ag-studio-photo=""
            className="[grid-column:1_/_7] overflow-hidden [aspect-ratio:4_/_5] [background:var(--ag-panel)]"
            data-reveal=""
            data-scroll=""
          >
            <img
              data-ag-studio-img=""
              className="w-full h-full object-cover [scale:1.12] [translate:0_calc((var(--ag-p,0.5)_-_0.5)_*_-8%)]"
              src={photo(PHOTO.studio, 1400)}
              srcSet={srcSet(PHOTO.studio, 1800)}
              sizes="(min-width: 900px) 55vw, 100vw"
              width={1600}
              height={1600}
              alt="A sunlit studio with a long wooden table and a stool against a white wall"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div data-ag-studio-copy="" className="[grid-column:8_/_-1] flex flex-col [gap:24px] [padding-bottom:8px]">
            <span
              data-ag-label=""
              className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"
            >
              (06) People
            </span>
            <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              data-ag-title=""
              className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"
            >
              Small on{' '}
              <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-ag-serif=""
                className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]"
              >
                purpose
              </em>
            </h2>
            <p className="[max-width:40ch] [font-size:clamp(18px,1.45cqi,23px)] [line-height:1.45] [letter-spacing:-0.01em]">
              No account managers and no hand-offs. The people you meet on the first call are the people who design your
              work, from the first sketch to launch day.
            </p>
            <a
              data-ag-text-link=""
              className="inline-flex [gap:8px] [width:fit-content] [padding-bottom:2px] [background:var(--cg-decoration,linear-gradient(currentColor,currentColor))_0_100%_/_100%_1px_no-repeat] font-medium no-underline [transition:background-size_0.5s_var(--ag-ease),color_0.3s_ease]"
              href="#contact"
            >
              We are hiring a senior designer <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <ul
          data-ag-team=""
          className="grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:var(--ag-gutter)] [margin-top:clamp(72px,9cqi,160px)]"
        >
          {TEAM.map((m, i) => (
            <li key={m.name} data-ag-member="" data-reveal="" style={{ '--ag-i': i } as CSSProperties}>
              <span
                data-ag-member-photo=""
                className="block overflow-hidden [aspect-ratio:4_/_5] [margin-bottom:16px] [background:var(--ag-panel)]"
              >
                <img
                  src={photo(m.photo, 700, 900)}
                  width={700}
                  height={900}
                  alt={\`Portrait of \${m.name}\`}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="block [font-size:19px] font-medium [letter-spacing:-0.02em]">{m.name}</span>
              <span className="block [color:var(--ag-muted)] [font-size:14px]">{m.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section
        data-ag-quotes=""
        className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:0_var(--ag-gutter)] [padding:var(--ag-space)_var(--ag-gutter)] [background:var(--ag-panel)]"
        aria-roledescription="carousel"
        aria-label="What clients say"
      >
        <span
          data-ag-label=""
          className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"
        >
          (07) Kind words
        </span>
        <div
          className="[grid-column:1_/_-1] grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:var(--ag-gutter)] items-start [animation:ag-fade_0.9s_var(--ag-ease)_both]"
          key={quote}
          aria-live="polite"
        >
          <img
            data-ag-quote-img=""
            className="[grid-column:1_/_4] w-full [aspect-ratio:4_/_5] object-cover [border-radius:4px] [animation:ag-uncover_1.1s_var(--ag-ease)_both]"
            src={photo(q.photo, 600, 750)}
            width={600}
            height={750}
            alt=""
            loading="lazy"
            decoding="async"
          />
          <blockquote data-ag-quote-text="" className="[grid-column:5_/_-1]">
            <p>“{q.text}”</p>
            <footer
              data-ag-quote-by=""
              className="flex flex-wrap [gap:4px_12px] [margin-top:clamp(28px,3cqi,48px)] [font-size:15px]"
            >
              <strong>{q.name}</strong>
              <span>{q.role}</span>
            </footer>
          </blockquote>
        </div>
        <div
          data-ag-quote-nav=""
          className="[grid-column:5_/_-1] flex items-center [gap:16px] [margin-top:clamp(40px,5cqi,80px)]"
        >
          <span className="[font-size:13px] [font-variant-numeric:tabular-nums]">
            {pad(quote + 1)} / {pad(QUOTES.length)}
          </span>
          <span className="relative flex-1 [height:1px] [background:var(--ag-line)]" aria-hidden="true">
            <span
              className="absolute [top:-0.5px] [left:0] [height:2px] [background:var(--ag-fg)] [transition:width_0.6s_var(--ag-ease)]"
              style={{ width: \`\${((quote + 1) / QUOTES.length) * 100}%\` }}
            />
          </span>
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-ag-arrow=""
            className="grid place-items-center [width:52px] [height:52px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] [font-size:18px] cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease]"
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous quote"
          >
            ←
          </button>
          <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-ag-arrow=""
            className="grid place-items-center [width:52px] [height:52px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] [font-size:18px] cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease]"
            type="button"
            onClick={() => step(1)}
            aria-label="Next quote"
          >
            →
          </button>
        </div>
      </section>

      <section className="[padding:var(--ag-space)_var(--ag-gutter)]">
        <div
          data-ag-head=""
          className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:16px_var(--ag-gutter)] [margin-bottom:clamp(44px,5.5cqi,96px)]"
        >
          <span
            data-ag-label=""
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"
          >
            (08) Recognition
          </span>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            data-ag-title=""
            className="[grid-column:4_/_-1] [font-size:clamp(46px,7.2cqi,156px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"
          >
            Awards
          </h2>
        </div>
        <ul className="[border-top:1px_solid_var(--ag-line)]">
          {AWARDS.map((a) => (
            <li
              key={a.name}
              data-ag-award=""
              className="relative isolate grid [grid-template-columns:4fr_3fr_3fr_1fr] items-baseline [gap:8px_var(--ag-gutter)] [padding:clamp(18px,2cqi,30px)_0] [border-bottom:1px_solid_var(--ag-line)] [transition:padding_0.5s_var(--ag-ease)]"
              data-reveal=""
            >
              <span
                data-ag-award-name=""
                className="[font-size:clamp(24px,2.4cqi,44px)] font-medium [letter-spacing:-0.035em] [line-height:1.1]"
              >
                {a.name}
              </span>
              <span data-ag-award-prize="" className="[font-size:clamp(15px,1.2cqi,18px)]">
                {a.prize}
              </span>
              <span data-ag-award-project="">{a.project}</span>
              <span data-ag-award-year="" className="text-right [font-variant-numeric:tabular-nums]">
                {a.year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="contact"
        className="grid [grid-template-columns:repeat(12,minmax(0,1fr))] [gap:64px_var(--ag-gutter)] items-end [padding:var(--ag-space)_var(--ag-gutter)] [border-top:1px_solid_var(--ag-line)]"
      >
        <div data-ag-contact-copy="" className="[grid-column:1_/_7]">
          <span
            data-ag-label=""
            className="block [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase"
          >
            (09) Contact
          </span>
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            data-ag-contact-title=""
            className="[margin-top:28px] [font-size:clamp(50px,7.4cqi,160px)] font-medium [letter-spacing:-0.05em] [line-height:0.92]"
          >
            Have an idea?{' '}
            <em style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-ag-serif="" className="[font-family:var(--ag-serif)] italic font-normal [letter-spacing:-0.015em]">
              Let us talk.
            </em>
          </h2>
          <div className="flex flex-wrap items-center [gap:28px_clamp(28px,3cqi,56px)] [margin-top:clamp(40px,5cqi,72px)]">
            <a
              ref={magnet}
              data-ag-magnet=""
              className="grid place-items-center [width:clamp(128px,11cqi,184px)] aspect-square rounded-full [background:var(--ag-accent)] [color:var(--ag-on-accent)] [font-size:17px] font-semibold no-underline [translate:var(--ag-mx,0px)_var(--ag-my,0px)] [transition:translate_0.5s_var(--ag-ease),scale_0.4s_var(--ag-ease)]"
              href="#contact-form"
              onPointerMove={pull}
              onPointerLeave={release}
            >
              <span>Say hello</span>
            </a>
            <div className="flex flex-col [gap:8px] [font-size:17px]">
              <a
                data-ag-text-link=""
                className="inline-flex [gap:8px] [width:fit-content] [padding-bottom:2px] [background:var(--cg-decoration,linear-gradient(currentColor,currentColor))_0_100%_/_100%_1px_no-repeat] font-medium no-underline [transition:background-size_0.5s_var(--ag-ease),color_0.3s_ease]"
                href={\`mailto:\${EMAIL}\`}
              >
                {EMAIL}
              </a>
              <a
                data-ag-text-link=""
                className="inline-flex [gap:8px] [width:fit-content] [padding-bottom:2px] [background:var(--cg-decoration,linear-gradient(currentColor,currentColor))_0_100%_/_100%_1px_no-repeat] font-medium no-underline [transition:background-size_0.5s_var(--ag-ease),color_0.3s_ease]"
                href="tel:+351210000000"
              >
                +351 21 000 0000
              </a>
              <span className="[color:var(--ag-muted)] [font-size:14px]">We reply within two working days.</span>
            </div>
          </div>
        </div>
        {sent ? (
          <div
            data-ag-sent=""
            className="flex flex-col [gap:10px] [padding:clamp(28px,3cqi,48px)] [border-radius:6px] [background:var(--ag-panel)] [animation:ag-fade_0.8s_var(--ag-ease)_both]"
            role="status"
          >
            <strong style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-family:var(--ag-serif)] [font-size:clamp(40px,4cqi,64px)] italic font-normal [line-height:1]">
              Thank you.
            </strong>
            <span>We will write back within two working days.</span>
          </div>
        ) : (
          <form id="contact-form" data-ag-form="" className="flex flex-col [gap:32px]" onSubmit={send}>
            <fieldset className="flex flex-wrap [gap:8px] min-w-0 border-0">
              <legend data-ag-chips-label="" className="[float:left] w-full [margin-bottom:6px] [padding:0]">
                I need help with
              </legend>
              {KINDS.map((k) => (
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={k}
                  data-ag-chip=""
                  className="[padding:10px_18px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] [font-size:14px] cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease]"
                  type="button"
                  aria-pressed={kinds.includes(k)}
                  data-on={kinds.includes(k) || undefined}
                  onClick={() => toggleKind(k)}
                >
                  {k}
                </button>
              ))}
            </fieldset>
            <div
              data-ag-fields=""
              className="grid [grid-template-columns:repeat(2,minmax(0,1fr))] [gap:32px_var(--ag-gutter)]"
            >
              <label className="flex flex-col [gap:6px]">
                <span data-ag-field-label="">Name</span>
                <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-ag-input=""
                  className="w-full [padding:10px_0] border-0 [border-bottom:1px_solid_var(--ag-line)] [border-radius:0] [background:transparent] [color:inherit] [font:inherit] [font-size:18px] [resize:vertical] [transition:border-color_0.3s_ease]"
                  required
                  name="name" autoComplete="name"
                />
              </label>
              <label className="flex flex-col [gap:6px]">
                <span data-ag-field-label="">Email</span>
                <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-ag-input=""
                  className="w-full [padding:10px_0] border-0 [border-bottom:1px_solid_var(--ag-line)] [border-radius:0] [background:transparent] [color:inherit] [font:inherit] [font-size:18px] [resize:vertical] [transition:border-color_0.3s_ease]"
                  type="email"
                  required
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="flex flex-col [gap:6px]">
              <span data-ag-field-label="">About the project</span>
              <textarea style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-ag-input=""
                className="w-full [padding:10px_0] border-0 [border-bottom:1px_solid_var(--ag-line)] [border-radius:0] [background:transparent] [color:inherit] [font:inherit] [font-size:18px] [resize:vertical] [transition:border-color_0.3s_ease]"
                name="message" rows={3}
              />
            </label>
            <fieldset className="flex flex-wrap [gap:8px] min-w-0 border-0">
              <legend data-ag-chips-label="" className="[float:left] w-full [margin-bottom:6px] [padding:0]">
                Budget
              </legend>
              {BUDGETS.map((b) => (
                <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={b}
                  data-ag-chip=""
                  className="[padding:10px_18px] [border:1px_solid_var(--ag-line)] rounded-full bg-none [color:inherit] [font:inherit] [font-size:14px] cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease,border-color_0.3s_ease]"
                  type="button"
                  aria-pressed={budget === b}
                  data-on={budget === b || undefined}
                  onClick={() => setBudget(b)}
                >
                  {b}
                </button>
              ))}
            </fieldset>
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              data-ag-submit=""
              className="inline-flex items-center self-start [gap:12px] [padding:18px_30px] border-0 rounded-full [background:var(--ag-fg)] [color:var(--ag-bg)] [font:inherit] font-medium cursor-pointer [transition:background-color_0.3s_ease,color_0.3s_ease]"
              type="submit"
            >
              Send message <span aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </section>

      <footer className="[--ag-muted:color-mix(in_srgb,var(--ag-bg)_58%,var(--ag-fg))] [--ag-line:color-mix(in_srgb,var(--ag-bg)_18%,transparent)] [padding:clamp(64px,8cqi,128px)_var(--ag-gutter)_24px] [background:var(--ag-fg)] [color:var(--ag-bg)]">
        <div
          data-ag-footer-top=""
          className="grid [grid-template-columns:repeat(4,minmax(0,1fr))] [gap:40px_var(--ag-gutter)] [font-size:15px]"
        >
          {OFFICES.map((o) => (
            <div key={o.city} className="flex flex-col [gap:4px]">
              <span className="[margin-bottom:10px] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase">
                {o.city}{' '}
                <span className="[margin-left:6px] [color:var(--ag-bg)] [font-variant-numeric:tabular-nums] [letter-spacing:0.02em]">
                  {time(o.zone)}
                </span>
              </span>
              <span>{o.street}</span>
              <span>{o.post}</span>
            </div>
          ))}
          <div className="flex flex-col [gap:4px]">
            <span className="[margin-bottom:10px] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase">
              Follow
            </span>
            {SOCIAL.map((x) => (
              <a
                key={x}
                data-ag-footer-link=""
                className="[width:fit-content] no-underline [transition:color_0.3s_ease]"
                href="#top"
              >
                {x}
              </a>
            ))}
          </div>
          <div className="flex flex-col [gap:4px]">
            <span className="[margin-bottom:10px] [color:var(--ag-muted)] [font-size:12px] font-medium [letter-spacing:0.08em] uppercase">
              New work, once a month
            </span>
            <a
              data-ag-footer-link=""
              className="[width:fit-content] no-underline [transition:color_0.3s_ease]"
              href="#contact"
            >
              Join the newsletter →
            </a>
          </div>
        </div>
        <Wordmark text={brand} />
        <div className="flex flex-wrap justify-between [gap:8px_24px] [padding-top:20px] [border-top:1px_solid_var(--ag-line)] [color:var(--ag-muted)] [font-size:13px]">
          <span>
            © {year} {brand}
          </span>
          <span>Photos from Unsplash</span>
          <a
            data-ag-footer-link=""
            className="[width:fit-content] no-underline [transition:color_0.3s_ease]"
            href="#top"
          >
            Back to top ↑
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