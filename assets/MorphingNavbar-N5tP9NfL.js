var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';\r
import './MorphingNavbar.css';\r
\r
export type NavSubItem = { title: string, text?: string, href?: string };\r
export type NavLink = { label: string, href?: string, items?: NavSubItem[], featured?: NavSubItem };\r
\r
/**\r
 * MorphingNavbar — a site header that starts as a full-width bar and, once\r
 * you scroll, shrinks into a floating pill. Links with sub-pages open a\r
 * big dropdown panel with a featured card. On phones it folds into a menu\r
 * button and a full panel. Escape closes everything. Dark or light theme,\r
 * flat colours. Zero dependencies.\r
 */\r
export interface MorphingNavbarProps {\r
  /** Your name or logo text. */\r
  logo?: import('react').ReactNode;\r
  transparentAtTop?: boolean;\r
  mobileBreakpoint?: number;\r
  showCtaOnMobile?: boolean;\r
  brand?: string;\r
  brandHref?: string;\r
  /** The links: { label, href } or { label, items: [{ title, text, href }], featured } for a dropdown. */\r
  links?: NavLink[];\r
  /** Main button text. Empty hides it. */\r
  ctaLabel?: string;\r
  ctaHref?: string;\r
  /** Quiet link before the button. Empty hides it. */\r
  signInLabel?: string;\r
  signInHref?: string;\r
  /** Pixels of scrolling before the bar turns into a pill. */\r
  threshold?: number;\r
  /** Optional scrolling element; the window by default. */\r
  scrollContainer?: RefObject<HTMLElement | null>;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for dots, highlights and buttons. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
export default function MorphingNavbar({\r
  logo = undefined,\r
  transparentAtTop = false,\r
  mobileBreakpoint = 760,\r
  showCtaOnMobile = undefined,\r
  brand = 'Northwind',\r
  brandHref = '#',\r
  links = [\r
    {\r
      label: 'Product',\r
      items: [\r
        { title: 'Editor', text: 'Write and design in one place.', href: '#' },\r
        { title: 'Automations', text: 'Let the busywork run itself.', href: '#' },\r
        { title: 'Analytics', text: 'See what people actually use.', href: '#' },\r
        { title: 'Integrations', text: 'Connect the tools you have.', href: '#' },\r
      ],\r
      featured: { title: 'New: Offline mode', text: 'Work anywhere, sync when you are back.', href: '#' },\r
    },\r
    {\r
      label: 'Solutions',\r
      items: [\r
        { title: 'For startups', text: 'Move fast without the mess.', href: '#' },\r
        { title: 'For agencies', text: 'One home for every client.', href: '#' },\r
        { title: 'For enterprise', text: 'Control, audit and single sign-on.', href: '#' },\r
      ],\r
    },\r
    { label: 'Pricing', href: '#' },\r
    { label: 'Docs', href: '#' },\r
  ],\r
  ctaLabel = 'Get started',\r
  ctaHref = '#',\r
  signInLabel = 'Sign in',\r
  signInHref = '#',\r
  threshold = 40,\r
  scrollContainer,\r
  theme = 'dark', // 'dark' | 'light'\r
  accent = '#B3C7A6',\r
  className = '',\r
}: MorphingNavbarProps) {\r
  const rootRef = useRef<HTMLElement>(null);\r
  const [width, setWidth] = useState(0);\r
  useEffect(() => {\r
    if (!rootRef.current || (mobileBreakpoint === 760 && showCtaOnMobile === undefined)) return;\r
    const observer = new ResizeObserver(([entry]) => setWidth(entry!.contentRect.width));\r
    observer.observe(rootRef.current);\r
    return () => observer.disconnect();\r
  }, [mobileBreakpoint, showCtaOnMobile]);\r
  const compact = width < mobileBreakpoint;\r
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);\r
  const hovered = useRef(-1); // dropdown just opened by hover, so the click that follows keeps it open\r
  const [scrolled, setScrolled] = useState(false);\r
  const [menu, setMenu] = useState(-1); // open dropdown\r
  const [mobile, setMobile] = useState(false); // phone menu open\r
\r
  useEffect(() => {\r
    const scroller: HTMLElement | Window = scrollContainer?.current || window;\r
    const read = () => setScrolled((!(scroller instanceof HTMLElement) ? window.scrollY : scroller.scrollTop) > threshold);\r
    read();\r
    scroller.addEventListener('scroll', read, { passive: true });\r
    return () => scroller.removeEventListener('scroll', read);\r
  }, [scrollContainer, threshold]);\r
\r
  useEffect(() => {\r
    const onKey = (e: KeyboardEvent) => {\r
      if (e.key !== 'Escape') return;\r
      const root = rootRef.current;\r
      if (root?.contains(document.activeElement)) {\r
        const trigger = root.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');\r
        trigger?.focus();\r
      }\r
      setMenu(-1);\r
      setMobile(false);\r
    };\r
    const onDown = (e: PointerEvent) => {\r
      if (!rootRef.current?.contains(e.target as Node)) {\r
        setMenu(-1);\r
        setMobile(false);\r
      }\r
    };\r
    window.addEventListener('keydown', onKey);\r
    window.addEventListener('pointerdown', onDown);\r
    return () => {\r
      window.removeEventListener('keydown', onKey);\r
      window.removeEventListener('pointerdown', onDown);\r
      clearTimeout(closeTimer.current);\r
    };\r
  }, []);\r
\r
  const hold = (i: number) => {\r
    clearTimeout(closeTimer.current);\r
    hovered.current = i;\r
    setMenu(i);\r
  };\r
  const release = () => {\r
    hovered.current = -1;\r
    clearTimeout(closeTimer.current);\r
    closeTimer.current = setTimeout(() => setMenu(-1), 160);\r
  };\r
  const panel = menu >= 0 ? links[menu] : undefined;\r
\r
  return (\r
    <header\r
      ref={rootRef}\r
      className={\`morphing-navbar \${className}\`}\r
      data-theme={theme}\r
      data-mn-layout={mobileBreakpoint === 760 ? 'auto' : compact ? 'mobile' : 'desktop'}\r
      data-scrolled={scrolled || undefined}\r
      data-open={(panel?.items && true) || mobile || undefined}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--mn-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <div className="morphing-navbar__frame" onPointerLeave={(e) => e.pointerType !== 'touch' && release()}>\r
        <nav style={transparentAtTop && !scrolled ? {background:'transparent',borderColor:'transparent'} : undefined} className="morphing-navbar__bar" aria-label="Main">\r
          <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="morphing-navbar__brand" href={brandHref}>\r
            {logo ?? <><i aria-hidden="true">{brand.charAt(0)}</i>\r
            {brand}</>}\r
          </a>\r
          <ul className="morphing-navbar__links">\r
            {links.map((l, i) => (\r
              <li key={l.label}>\r
                {l.items?.length ? (\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    type="button"\r
                    className="morphing-navbar__link"\r
                    aria-expanded={menu === i}\r
                    data-active={menu === i || undefined}\r
                    onPointerEnter={(e) => e.pointerType !== 'touch' && hold(i)}\r
                    onClick={() => {\r
                      if (hovered.current === i) {\r
                        hovered.current = -1;\r
                        setMenu(i);\r
                      } else setMenu((m) => (m === i ? -1 : i));\r
                    }}\r
                  >\r
                    {l.label}\r
                    <svg viewBox="0 0 12 12" aria-hidden="true">\r
                      <path d="M3 4.5l3 3 3-3" />\r
                    </svg>\r
                  </button>\r
                ) : (\r
                  <a className="morphing-navbar__link" href={l.href || '#'} onPointerEnter={(e) => e.pointerType !== 'touch' && release()}>\r
                    {l.label}\r
                  </a>\r
                )}\r
              </li>\r
            ))}\r
          </ul>\r
          <div className="morphing-navbar__end">\r
            {signInLabel && (\r
              <a className="morphing-navbar__signin" href={signInHref}>\r
                {signInLabel}\r
              </a>\r
            )}\r
            {ctaLabel && (\r
              <a style={showCtaOnMobile === undefined ? undefined : {display: !compact || showCtaOnMobile ? 'inline-flex' : 'none'}} className="morphing-navbar__cta" href={ctaHref}>\r
                {ctaLabel}\r
              </a>\r
            )}\r
            <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
              type="button"\r
              className="morphing-navbar__burger"\r
              aria-label={mobile ? 'Close menu' : 'Open menu'}\r
              aria-expanded={mobile}\r
              data-on={mobile || undefined}\r
              onClick={() => setMobile((m) => !m)}\r
            >\r
              <i />\r
              <i />\r
            </button>\r
          </div>\r
        </nav>\r
\r
        {/* desktop dropdown */}\r
        <div className="morphing-navbar__panel" data-show={(panel?.items && true) || undefined} onPointerEnter={() => clearTimeout(closeTimer.current)}>\r
          {panel?.items && (\r
            <div className="morphing-navbar__mega" key={menu}>\r
              <ul className="morphing-navbar__grid">\r
                {panel.items.map((s) => (\r
                  <li key={s.title}>\r
                    <a className="morphing-navbar__sub" href={s.href || '#'}>\r
                      <i aria-hidden="true">{s.title.charAt(0)}</i>\r
                      <span>\r
                        <b style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}>{s.title}</b>\r
                        {s.text && <small>{s.text}</small>}\r
                      </span>\r
                    </a>\r
                  </li>\r
                ))}\r
              </ul>\r
              {panel.featured && (\r
                <a className="morphing-navbar__featured" href={panel.featured.href || '#'}>\r
                  <b>{panel.featured.title}</b>\r
                  {panel.featured.text && <small>{panel.featured.text}</small>}\r
                  <span aria-hidden="true">→</span>\r
                </a>\r
              )}\r
            </div>\r
          )}\r
        </div>\r
\r
        {/* phone menu */}\r
        <div className="morphing-navbar__sheet" data-show={mobile || undefined} inert={!mobile || undefined}>\r
          {links.map((l) => (\r
            <div key={l.label} className="morphing-navbar__group">\r
              {l.items?.length ? (\r
                <>\r
                  <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="morphing-navbar__group-title">{l.label}</span>\r
                  {l.items.map((s) => (\r
                    <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} key={s.title} href={s.href || '#'} onClick={() => setMobile(false)}>\r
                      {s.title}\r
                    </a>\r
                  ))}\r
                </>\r
              ) : (\r
                <a className="morphing-navbar__group-link" href={l.href || '#'} onClick={() => setMobile(false)}>\r
                  {l.label}\r
                </a>\r
              )}\r
            </div>\r
          ))}\r
          {ctaLabel && showCtaOnMobile !== false && (\r
            <a className="morphing-navbar__cta morphing-navbar__cta--wide" href={ctaHref}>\r
              {ctaLabel}\r
            </a>\r
          )}\r
        </div>\r
      </div>\r
    </header>\r
  );\r
}\r
`;export{e as default};