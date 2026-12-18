var e=`import { useRef, type CSSProperties, type FormEvent, type PointerEvent } from 'react';\r
import './NotFoundPage.css';\r
\r
export interface PageLink {\r
  label: string;\r
  href: string;\r
}\r
\r
/**\r
 * NotFoundPage — an animated "page not found" screen. A giant 404 whose zero\r
 * is a drawn ring with a small moon going round it, leaning gently toward\r
 * the cursor, then a search box, a way home and a few popular pages. Sizes\r
 * itself to its own width. Dark or light theme. Zero\r
 * dependencies.\r
 */\r
export interface NotFoundPageProps {\r
  /** The big number. Use 404, 410 or any code whose middle digit is 0. */\r
  code?: string;\r
  title?: string;\r
  text?: string;\r
  /** Shows a search box. */\r
  search?: boolean;\r
  searchPlaceholder?: string;\r
  /** Where the search box sends people, as ?q=... */\r
  searchAction?: string;\r
  /** Gets the search words instead of going to searchAction. */\r
  onSearch?: (query: string) => void;\r
  primaryLabel?: string;\r
  primaryHref?: string;\r
  /** Second button. Empty hides it. */\r
  secondaryLabel?: string;\r
  secondaryHref?: string;\r
  /** Popular pages shown under the buttons. Empty hides them. */\r
  links?: PageLink[];\r
  linksLabel?: string;\r
  /** Minimum height of the section. */\r
  height?: string;\r
  /** Colour theme. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the ring, moon and button. */\r
  decoration?: 'default' | 'none';\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function NotFoundPage({\r
  code = '404',\r
  title = 'This page took a wrong turn.',\r
  text = 'It may have moved, or the link had a typo. Try a search, or head back home.',\r
  search = true,\r
  searchPlaceholder = 'Search the site',\r
  searchAction = '/search',\r
  onSearch,\r
  primaryLabel = 'Back to home',\r
  primaryHref = '/',\r
  secondaryLabel = 'Contact us',\r
  secondaryHref = '/contact',\r
  links = [\r
    { label: 'Pricing', href: '/pricing' },\r
    { label: 'Blog', href: '/blog' },\r
    { label: 'Help centre', href: '/help' },\r
    { label: 'Careers', href: '/careers' },\r
  ],\r
  linksLabel = 'Popular pages',\r
  height = '100svh',\r
  theme = 'dark', // 'dark' | 'light'\r
  decoration = 'default',\r
  accent = '#FF9BC0',\r
  className = '',\r
}: NotFoundPageProps) {\r
  const rootRef = useRef<HTMLElement>(null);\r
  const [a, , b] = code.split('');\r
\r
  const lean = (e: PointerEvent<HTMLElement>) => {\r
    const el = rootRef.current;\r
    if (!el || e.pointerType === 'touch') return;\r
    const r = el.getBoundingClientRect();\r
    el.style.setProperty('--nf-x', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));\r
    el.style.setProperty('--nf-y', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));\r
  };\r
  const rest = () => {\r
    rootRef.current?.style.setProperty('--nf-x', '0');\r
    rootRef.current?.style.setProperty('--nf-y', '0');\r
  };\r
\r
  const submit = (e: FormEvent<HTMLFormElement>) => {\r
    if (!onSearch) return;\r
    e.preventDefault();\r
    const q = new FormData(e.currentTarget).get('q');\r
    onSearch(String(q ?? '').trim());\r
  };\r
\r
  return (\r
    <section\r
      ref={rootRef}\r
      className={\`not-found-page \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--nf-accent': \`var(--cg-accent, \${accent})\`, minHeight: height } as CSSProperties}\r
      onPointerMove={lean}\r
      onPointerLeave={rest}\r
    >\r
      <div className="not-found-page__inner">\r
        <p className="not-found-page__code">\r
          <span style={{ position: 'absolute', width: 1, height: 1, padding: 0, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{\`Error \${code}\`}</span>\r
          <span className="not-found-page__digit" aria-hidden="true">\r
            {a}\r
          </span>\r
          <span className="not-found-page__zero" aria-hidden="true">\r
            <svg viewBox="0 0 120 140" className="not-found-page__ring">\r
              <ellipse className="not-found-page__orbit" cx="60" cy="70" rx="56" ry="66" />\r
              <ellipse className="not-found-page__o" cx="60" cy="70" rx="34" ry="46" />\r
              <g className="not-found-page__moon-path">\r
                <circle className="not-found-page__moon" cx="60" cy="4" r="7" />\r
              </g>\r
            </svg>\r
          </span>\r
          <span className="not-found-page__digit" data-last="" aria-hidden="true">\r
            {b}\r
          </span>\r
        </p>\r
\r
        <h1 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="not-found-page__title">{title}</h1>\r
        {text && <p className="not-found-page__text">{text}</p>}\r
\r
        {search && (\r
          <form className="not-found-page__search" role="search" action={searchAction} method="get" onSubmit={submit}>\r
            <svg className="not-found-page__search-icon" viewBox="0 0 24 24" aria-hidden="true">\r
              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zm5-2 4 4" />\r
            </svg>\r
            <input style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="not-found-page__input" type="search" name="q" placeholder={searchPlaceholder} aria-label={searchPlaceholder} />\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="not-found-page__go" type="submit">\r
              Search\r
            </button>\r
          </form>\r
        )}\r
\r
        <div className="not-found-page__actions">\r
          {primaryLabel && (\r
            <a className="not-found-page__primary" href={primaryHref}>\r
              <span aria-hidden="true">←</span>\r
              {primaryLabel}\r
            </a>\r
          )}\r
          {secondaryLabel && (\r
            <a className="not-found-page__secondary" href={secondaryHref}>\r
              {secondaryLabel}\r
            </a>\r
          )}\r
        </div>\r
\r
        {links.length > 0 && (\r
          <nav className="not-found-page__links" aria-label={linksLabel}>\r
            <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="not-found-page__links-label">{linksLabel}</span>\r
            <ul className="not-found-page__list">\r
              {links.map((l) => (\r
                <li key={l.href}>\r
                  <a className="not-found-page__link" href={l.href}>\r
                    {l.label}\r
                  </a>\r
                </li>\r
              ))}\r
            </ul>\r
          </nav>\r
        )}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};