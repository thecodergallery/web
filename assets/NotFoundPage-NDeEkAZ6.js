var e=`import { useState, useRef, type CSSProperties, type FormEvent, type PointerEvent } from 'react';
import './NotFoundPage.css';

export interface PageLink {
  label: string;
  href: string;
}

/**
 * NotFoundPage — an animated "page not found" screen. A giant 404 whose zero
 * is a drawn ring with a small moon going round it, leaning gently toward
 * the cursor, then a search box, a way home and a few popular pages. Sizes
 * itself to its own width. Dark or light theme. Zero
 * dependencies.
 */
export interface NotFoundPageProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** The big number. Use 404, 410 or any code whose middle digit is 0. */
  code?: string;
  title?: string;
  text?: string;
  /** Shows a search box. */
  search?: boolean;
  searchPlaceholder?: string;
  /** Where the search box sends people, as ?q=... */
  searchAction?: string;
  /** Gets the search words instead of going to searchAction. */
  onSearch?: (query: string) => void;
  primaryLabel?: string;
  primaryHref?: string;
  /** Second button. Empty hides it. */
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Popular pages shown under the buttons. Empty hides them. */
  links?: PageLink[];
  linksLabel?: string;
  /** Minimum height of the section. */
  height?: string;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for the ring, moon and button. */
  decoration?: 'default' | 'none';
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/** Stops and restarts the motion. Hidden when the visitor asks for less motion. */
function PauseButton({ held, onToggle, style = {} }: { held: boolean; onToggle: () => void; style?: CSSProperties }) {
  return (
    <button type="button" data-cg-pause="" aria-label={held ? 'Play animation' : 'Pause animation'} style={style} onClick={onToggle}>
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d={held ? 'M3 1l8 5-8 5z' : 'M2 1h3v10H2zM7 1h3v10H7z'} />
      </svg>
    </button>
  );
}

export default function NotFoundPage({
  code = '404',
  title = 'This page took a wrong turn.',
  text = 'It may have moved, or the link had a typo. Try a search, or head back home.',
  search = true,
  searchPlaceholder = 'Search the site',
  searchAction = '/search',
  onSearch,
  primaryLabel = 'Back to home',
  primaryHref = '/',
  secondaryLabel = 'Contact us',
  secondaryHref = '/contact',
  links = [
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
    { label: 'Help centre', href: '/help' },
    { label: 'Careers', href: '/careers' },
  ],
  linksLabel = 'Popular pages',
  height = '100svh',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}: NotFoundPageProps) {
  const [held, setHeld] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const [a, , b] = code.split('');

  const lean = (e: PointerEvent<HTMLElement>) => {
    const el = rootRef.current;
    if (!el || e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--nf-x', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty('--nf-y', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  const rest = () => {
    rootRef.current?.style.setProperty('--nf-x', '0');
    rootRef.current?.style.setProperty('--nf-y', '0');
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    if (!onSearch) return;
    e.preventDefault();
    const q = new FormData(e.currentTarget).get('q');
    onSearch(String(q ?? '').trim());
  };

  return (
    <section id={id} data-mech="not-found-page" data-held={held || undefined}
      ref={rootRef}
      className={\`not-found-page \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--nf-accent': \`var(--cg-accent, \${accent})\`, minHeight: height } as CSSProperties}
      onPointerMove={lean}
      onPointerLeave={rest}
    >
      <div className="not-found-page__inner">
        <p className="not-found-page__code">
          <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{\`Error \${code}\`}</span>
          <span data-m="seam" className="not-found-page__digit" aria-hidden="true">
            {a}
          </span>
          <span className="not-found-page__zero" aria-hidden="true">
            <svg viewBox="0 0 120 140" className="not-found-page__ring">
              <ellipse className="not-found-page__orbit" cx="60" cy="70" rx="56" ry="66" />
              <ellipse className="not-found-page__o" cx="60" cy="70" rx="34" ry="46" />
              <g className="not-found-page__moon-path">
                <circle className="not-found-page__moon" cx="60" cy="4" r="7" />
              </g>
            </svg>
          </span>
          <span data-m="seam" className="not-found-page__digit" data-last="" aria-hidden="true">
            {b}
          </span>
        </p>

        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="not-found-page__title">{title}</h1>
        {text && <p className="not-found-page__text">{text}</p>}

        {search && (
          <form data-m="pane" className="not-found-page__search" role="search" action={searchAction} method="get" onSubmit={submit}>
            <svg className="not-found-page__search-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 4 4" />
            </svg>
            <input data-m="well" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="not-found-page__input" type="search" name="q" placeholder={searchPlaceholder} aria-label={searchPlaceholder} />
            <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="not-found-page__go" type="submit">
              Search
            </button>
          </form>
        )}

        <div className="not-found-page__actions">
          {primaryLabel && (
            <a data-m="main" className="not-found-page__primary" href={primaryHref}>
              <span aria-hidden="true">←</span>
              {primaryLabel}
            </a>
          )}
          {secondaryLabel && (
            <a data-m="key" className="not-found-page__secondary" href={secondaryHref}>
              {secondaryLabel}
            </a>
          )}
        </div>

        {links.length > 0 && (
          <nav className="not-found-page__links" aria-label={linksLabel}>
            <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="not-found-page__links-label">{linksLabel}</span>
            <ul className="not-found-page__list">
              {links.map((l) => (
                <li key={l.href}>
                  <a className="not-found-page__link" href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 20, bottom: 20, zIndex: 2 }} />}
    </section>
  );
}
`;export{e as default};