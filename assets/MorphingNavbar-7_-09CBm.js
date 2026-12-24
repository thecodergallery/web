var e=`import { useEffect, useRef, useState, type CSSProperties, type RefObject, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import './MorphingNavbar.css';

export type NavSubItem = { title: string, text?: string, href?: string };
export type NavLink = { label: string, href?: string, items?: NavSubItem[], featured?: NavSubItem };

/**
 * MorphingNavbar — a site header that starts as a full-width bar and, once
 * you scroll, shrinks into a floating pill. Links with sub-pages open a
 * big dropdown panel with a featured card. On phones it folds into a menu
 * button and a full panel. Escape closes everything. Dark or light theme,
 * flat colours. Zero dependencies.
 */
export interface MorphingNavbarProps {
  /** Your name or logo text. */
  logo?: import('react').ReactNode;
  transparentAtTop?: boolean;
  mobileBreakpoint?: number;
  showCtaOnMobile?: boolean;
  brand?: string;
  brandHref?: string;
  /** The links: { label, href } or { label, items: [{ title, text, href }], featured } for a dropdown. */
  links?: NavLink[];
  /** Main button text. Empty hides it. */
  ctaLabel?: string;
  ctaHref?: string;
  /** Quiet link before the button. Empty hides it. */
  signInLabel?: string;
  signInHref?: string;
  /** Pixels of scrolling before the bar turns into a pill. */
  threshold?: number;
  /** Optional scrolling element; the window by default. */
  scrollContainer?: RefObject<HTMLElement | null>;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

export default function MorphingNavbar({
  logo = undefined,
  transparentAtTop = false,
  mobileBreakpoint = 760,
  showCtaOnMobile = undefined,
  brand = 'Northwind',
  brandHref = '#',
  links = [
    {
      label: 'Product',
      items: [
        { title: 'Editor', text: 'Write and design in one place.', href: '#' },
        { title: 'Automations', text: 'Let the busywork run itself.', href: '#' },
        { title: 'Analytics', text: 'See what people actually use.', href: '#' },
        { title: 'Integrations', text: 'Connect the tools you have.', href: '#' },
      ],
      featured: { title: 'New: Offline mode', text: 'Work anywhere, sync when you are back.', href: '#' },
    },
    {
      label: 'Solutions',
      items: [
        { title: 'For startups', text: 'Move fast without the mess.', href: '#' },
        { title: 'For agencies', text: 'One home for every client.', href: '#' },
        { title: 'For enterprise', text: 'Control, audit and single sign-on.', href: '#' },
      ],
    },
    { label: 'Pricing', href: '#' },
    { label: 'Docs', href: '#' },
  ],
  ctaLabel = 'Get started',
  ctaHref = '#',
  signInLabel = 'Sign in',
  signInHref = '#',
  threshold = 40,
  scrollContainer,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id,
  className = '',
}: MorphingNavbarProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!rootRef.current || (mobileBreakpoint === 760 && showCtaOnMobile === undefined)) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry!.contentRect.width));
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [mobileBreakpoint, showCtaOnMobile]);
  const compact = width < mobileBreakpoint;
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hovered = useRef(-1); // dropdown just opened by hover, so the click that follows keeps it open
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(-1); // open dropdown
  const [mobile, setMobile] = useState(false); // phone menu open

  useEffect(() => {
    const scroller: HTMLElement | Window = scrollContainer?.current || window;
    const read = () => setScrolled((!(scroller instanceof HTMLElement) ? window.scrollY : scroller.scrollTop) > threshold);
    read();
    scroller.addEventListener('scroll', read, { passive: true });
    return () => scroller.removeEventListener('scroll', read);
  }, [scrollContainer, threshold]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const root = rootRef.current;
      if (root?.contains(document.activeElement)) {
        const trigger = root.querySelector<HTMLButtonElement>('button[aria-expanded="true"]');
        trigger?.focus();
      }
      setMenu(-1);
      setMobile(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setMenu(-1);
        setMobile(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
      clearTimeout(closeTimer.current);
    };
  }, []);

  const hold = (i: number) => {
    clearTimeout(closeTimer.current);
    hovered.current = i;
    setMenu(i);
  };
  const release = () => {
    hovered.current = -1;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(-1), 160);
  };
  const panel = menu >= 0 ? links[menu] : undefined;

  // The open dropdown follows its button in the keyboard order, and closes when you move past it.
  const onMenuKey = (e: ReactKeyboardEvent<HTMLElement>) => {
    const box = rootRef.current?.querySelector<HTMLElement>('[data-mn-panel]');
    const here = document.activeElement;
    if (!box || !(here instanceof HTMLElement)) return;
    const items = Array.from(box.querySelectorAll('a'));
    const i = items.indexOf(here as HTMLAnchorElement);
    const trigger = e.currentTarget.querySelector<HTMLElement>('ul button[aria-expanded="true"]');
    const focus = (el: HTMLElement | null | undefined) => {
      if (!el) return;
      e.preventDefault();
      el.focus();
    };
    if (here === trigger && (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey))) focus(items[0]);
    else if (e.key === 'ArrowDown' && here.matches('ul button[aria-expanded="false"]')) {
      e.preventDefault();
      here.click();
      requestAnimationFrame(() => box.querySelector('a')?.focus());
    } else if (i >= 0) {
      if (e.key === 'ArrowDown') focus(items[(i + 1) % items.length]);
      else if (e.key === 'ArrowUp') focus(items[(i - 1 + items.length) % items.length]);
      else if (e.key === 'Tab' && e.shiftKey && i === 0) focus(trigger);
      else if (e.key === 'Tab' && !e.shiftKey && i === items.length - 1) {
        const stops = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('nav a, nav button')).filter((el) => el.offsetParent);
        const next = trigger ? stops[stops.indexOf(trigger) + 1] : undefined;
        focus(next);
        setMenu(-1);
      }
    }
  };

  return (
    <header id={id} data-mech="morphing-navbar"
      ref={rootRef}
      className={\`morphing-navbar \${className}\`}
      data-theme={theme}
      data-mn-layout={mobileBreakpoint === 760 ? 'auto' : compact ? 'mobile' : 'desktop'}
      data-scrolled={scrolled || undefined}
      data-open={(panel?.items && true) || mobile || undefined}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--mn-accent': \`var(--cg-accent, \${accent})\`, marginBottom: transparentAtTop ? -68 : undefined } as CSSProperties}
    >
      <div className="morphing-navbar__frame" onPointerLeave={(e) => e.pointerType !== 'touch' && release()} onKeyDown={onMenuKey} onBlur={(e) => {
        if (e.relatedTarget instanceof Node && !rootRef.current?.contains(e.relatedTarget)) {
          setMenu(-1);
          setMobile(false);
        }
      }}>
        <nav data-m="pane" style={transparentAtTop && !scrolled ? { background: 'none', borderColor: 'transparent', boxShadow: 'none', backdropFilter: 'none', WebkitBackdropFilter: 'none' } : undefined} className="morphing-navbar__bar" aria-label="Main">
          <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="morphing-navbar__brand" href={brandHref}>
            {logo ?? <><i aria-hidden="true">{brand.charAt(0)}</i>
            {brand}</>}
          </a>
          <ul className="morphing-navbar__links">
            {links.map((l, i) => (
              <li key={l.label}>
                {l.items?.length ? (
                  <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                    type="button"
                    className="morphing-navbar__link"
                    aria-expanded={menu === i}
                    data-active={menu === i || undefined}
                    onPointerEnter={(e) => e.pointerType !== 'touch' && hold(i)}
                    onClick={() => {
                      if (hovered.current === i) {
                        hovered.current = -1;
                        setMenu(i);
                      } else setMenu((m) => (m === i ? -1 : i));
                    }}
                  >
                    {l.label}
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M3 4.5l3 3 3-3" />
                    </svg>
                  </button>
                ) : (
                  <a className="morphing-navbar__link" href={l.href || '#'} onPointerEnter={(e) => e.pointerType !== 'touch' && release()}>
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div className="morphing-navbar__end">
            {signInLabel && (
              <a data-m="key" className="morphing-navbar__signin" href={signInHref}>
                {signInLabel}
              </a>
            )}
            {ctaLabel && (
              <a data-m="main" style={showCtaOnMobile === undefined ? undefined : {display: !compact || showCtaOnMobile ? 'inline-flex' : 'none'}} className="morphing-navbar__cta" href={ctaHref}>
                {ctaLabel}
              </a>
            )}
            <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              type="button"
              className="morphing-navbar__burger"
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              aria-expanded={mobile}
              data-on={mobile || undefined}
              onClick={() => setMobile((m) => !m)}
            >
              <i />
              <i />
            </button>
          </div>
        </nav>

        {/* desktop dropdown */}
        <div className="morphing-navbar__panel" data-show={(panel?.items && true) || undefined} data-mn-panel="" onClick={(e) => (e.target as Element).closest('a') && setMenu(-1)} onPointerEnter={() => clearTimeout(closeTimer.current)}>
          {panel?.items && (
            <div data-m="hatch pane" className="morphing-navbar__mega" key={menu}>
              <ul className="morphing-navbar__grid">
                {panel.items.map((s) => (
                  <li key={s.title}>
                    <a data-m="row" className="morphing-navbar__sub" href={s.href || '#'}>
                      <i aria-hidden="true">{s.title.charAt(0)}</i>
                      <span>
                        <b style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}>{s.title}</b>
                        {s.text && <small>{s.text}</small>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              {panel.featured && (
                <a className="morphing-navbar__featured" href={panel.featured.href || '#'}>
                  <b>{panel.featured.title}</b>
                  {panel.featured.text && <small>{panel.featured.text}</small>}
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* phone menu */}
        <div data-m="pane" className="morphing-navbar__sheet" data-show={mobile || undefined} inert={!mobile || undefined}>
          {links.map((l) => (
            <div key={l.label} className="morphing-navbar__group">
              {l.items?.length ? (
                <>
                  <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="morphing-navbar__group-title">{l.label}</span>
                  {l.items.map((s) => (
                    <a style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} key={s.title} href={s.href || '#'} onClick={() => setMobile(false)}>
                      {s.title}
                    </a>
                  ))}
                </>
              ) : (
                <a className="morphing-navbar__group-link" href={l.href || '#'} onClick={() => setMobile(false)}>
                  {l.label}
                </a>
              )}
            </div>
          ))}
          {signInLabel && (
            <a className="morphing-navbar__group-link" href={signInHref} onClick={() => setMobile(false)}>
              {signInLabel}
            </a>
          )}
          {ctaLabel && showCtaOnMobile !== false && (
            <a data-m="main" className="morphing-navbar__cta morphing-navbar__cta--wide" href={ctaHref}>
              {ctaLabel}
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
`;export{e as default};