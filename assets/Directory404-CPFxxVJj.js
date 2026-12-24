var e=`import type { CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='directory-404'] {
  --m-a: var(--a);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='directory-404'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='directory-404'] nav a {
  border: 1px solid var(--m-rim);
  border-radius: 16px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 6px 0 var(--m-edge);
  transition: translate 0.2s var(--m-snap), box-shadow 0.2s var(--m-snap);
}
[data-mech='directory-404'] nav a:hover {
  box-shadow: 0 3px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech='directory-404'] nav a:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 5px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const styles = \`.directory-404 {
  container-type: inline-size;
  --bg: var(--cg-bg, #f0f0ef);
  --fg: var(--cg-fg, #101011);
  --sub: var(--cg-muted, #57575c);
  --line: var(--cg-border, #d2d2d1);
  background: var(--bg);
  color: var(--fg);
  font: 16px/1.5 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  width: 100%;
}
.directory-404[data-theme='dark'] {
  --bg: var(--cg-bg, #0b0b0c);
  --fg: var(--cg-fg, #f4f4f5);
  --sub: var(--cg-muted, #a3a3ab);
  --line: var(--cg-border, #2f2f35);
}
.directory-404 * {
  box-sizing: border-box;
}
.directory-404 .layout {
  min-height: var(--height);
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 6%;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.directory-404 h1 {
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  letter-spacing: -0.066em;
  margin: 14px 0;
  text-wrap: balance;
}
.directory-404 p {
  margin: 14px auto 22px;
  max-width: 40ch;
  color: var(--sub);
  font-size: clamp(15px, 1.8cqw, 19px);
}
.directory-404 small {
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  letter-spacing: 0.14em;
}
.directory-404 .home {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  background: var(--fg);
  color: var(--bg);
  text-decoration: none;
  border-radius: 10px;
  padding: 12px 22px;
  font-size: 14px;
  font-weight: 550;
  margin-top: 14px;
}
.directory-404 .home span {
  transition: transform 0.22s;
}
.directory-404 .home:hover span {
  transform: translateX(-4px);
}
.directory-404 a:focus-visible {
  outline: 3px solid var(--cg-focus, var(--fg));
  outline-offset: 4px;
}
.directory-404 small {
  display: block;
  font: 600 clamp(80px, 12cqw, 160px)/1 var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  letter-spacing: -0.09em;
}
.directory-404 h1 {
  font-size: clamp(26px, 3.2cqw, 46px);
}
.directory-404 code {
  color: inherit;
  background: color-mix(in srgb, var(--fg) 12%, transparent);
  padding: 4px 8px;
  border-radius: 6px;
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}
.directory-404[data-theme='dark'] code {
  background: color-mix(in srgb, var(--fg) 14%, transparent);
}
.directory-404 nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  width: 100%;
}
.directory-404 nav a {
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: space-between;
  gap: 44px;
  text-align: left;
  border: 1px solid var(--line);
  padding: 20px;
  border-radius: 16px;
  color: inherit;
  text-decoration: none;
  transition: transform 0.25s;
}
.directory-404 nav a:hover {
  border-color: var(--a);
}
.directory-404 nav svg {
  color: var(--a);
}
.directory-404 .layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5%;
  text-align: left;
}
.directory-404 p {
  margin-left: 0;
}
@container (max-width:680px) {
  .directory-404 .layout {
    display: flex;
    gap: 34px;
    text-align: center;
  }
  .directory-404 p {
    margin-inline: auto;
  }
  .directory-404 .void {
    order: -1;
    max-width: 270px;
  }
}
.directory-404[data-still] * {
  animation: none;
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .directory-404 * {
    animation: none !important;
    transition: none !important;
  }
}

/* Key: a solid edge that presses down. */
.directory-404 .home,
.directory-404 .home:hover {
  border-color: transparent;
  background: var(--a);
  color: var(--cg-on-accent, oklch(from var(--a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--a), #000 48%);
}
.directory-404 .home:hover {
  background: color-mix(in oklab, var(--a), #fff 10%);
}
.directory-404 .home:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--a), #000 48%);
  translate: 0 3px;
}\`;
export interface Directory404Props {
  theme?: 'light' | 'dark';
  accent?: string;
  title?: string;
  message?: string;
  button?: string;
  href?: string;
  path?: string;
  height?: number;
  showCode?: boolean;
  /** Your own cards: { label, href, icon? }. icon is an SVG path on a 24 by 24 grid. Replaces the four built-in ones. */
  destinations?: { label: string; href: string; icon?: string }[];
  browse?: string;
  docs?: string;
  journal?: string;
  contact?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}
const ICONS = [
  'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  'M4 3h13l3 3v15H4zM8 10h8M8 14h6',
  'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4',
  'M2 5h20v14H2zM2 5l10 8L22 5',
];

export default function Directory404({
  theme = 'dark',
  accent = '#FF5A1F',
  title = 'Page missing.',
  message = 'This address may have changed. Try one of these destinations.',
  button = 'Back to home',
  href = '/',
  path = '/journal/field-notes',
  height = 620,
  showCode = true,
  destinations,
  browse = '/components',
  docs = '/components/introduction',
  journal = '/blog/',
  contact = '/links',
  id,
  className = '',
}: Directory404Props) {
  return (
    <section id={id} data-mech="directory-404"
      className={'directory-404 ' + className}
      data-theme={theme}
      style={{ '--a': 'var(--cg-accent,' + accent + ')', '--height': height + 'px' } as CSSProperties}
    >
      <style>{styles}</style>
      <div className="layout relative isolate overflow-hidden">
        <div>
          {showCode && <small>404</small>}
          <h1>{title}</h1>
          {message && <p>{message}</p>}
          <div>{path && <code>{path}</code>}</div>
          {button && (
            <a data-m="main" className="home" href={href}>
              <span aria-hidden="true">←</span>
              {button}
            </a>
          )}
        </div>
        <nav aria-label="Suggested destinations">
          {(
            destinations ?? [
              { label: 'Browse', href: browse },
              { label: 'Docs', href: docs },
              { label: 'Journal', href: journal },
              { label: 'Links', href: contact },
            ]
          ).map(({ label, href: url, icon }: { label: string; href: string; icon?: string }, i) => (
            <a key={label + url} href={url}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d={icon ?? ICONS[i % ICONS.length]} />
              </svg>
              <span>{label} <span aria-hidden="true">{/^https?:/.test(url) ? '↗' : '→'}</span></span>
            </a>
          ))}
        </nav>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};