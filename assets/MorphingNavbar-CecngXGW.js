var e=`import { useEffect, useRef, useState } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='morphing-navbar'] {
  --m-a: var(--mn-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='morphing-navbar'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
}
[data-mech='morphing-navbar'] [data-m~='key'][aria-expanded='true'] {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech='morphing-navbar'] [data-m~='row']:active {
  translate: 0 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-morphing-navbar]{--mn-bg:var(--cg-bg, #0b0b0c);--mn-fg:var(--cg-fg, #f4f4f5);--mn-muted:var(--cg-muted, #a3a3ab);--mn-line:var(--cg-border, #2f2f35);--mn-card:var(--cg-card, #232328);--mn-hover:rgba(244, 244, 245,.07)}
[data-morphing-navbar][data-theme=light]{--mn-bg:var(--cg-bg, #f0f0ef);--mn-fg:var(--cg-fg, #101011);--mn-muted:var(--cg-muted, #57575c);--mn-line:var(--cg-border, #d2d2d1);--mn-card:var(--cg-card, #ffffff);--mn-hover:rgba(16,16,17,.05)}
[data-mn-frame]{transition:max-width .6s cubic-bezier(0.2,0.8,0.2,1),transform .6s cubic-bezier(0.2,0.8,0.2,1)}
[data-morphing-navbar][data-scrolled] [data-mn-frame]{max-width:min(720px,calc(100% - 48px));transform:translateY(12px)}
[data-mn-bar]{border-bottom-color:var(--mn-line);transition:height .6s cubic-bezier(0.2,0.8,0.2,1),padding .6s cubic-bezier(0.2,0.8,0.2,1),border-radius .6s cubic-bezier(0.2,0.8,0.2,1),border-color .4s,background-color .4s}
[data-morphing-navbar][data-scrolled] [data-mn-bar]{height:56px;padding:0 8px 0 18px;border-color:var(--mn-line);border-radius:10px;background:var(--mn-card)}
[data-morphing-navbar] :is(a,button):focus-visible{outline:2px solid var(--cg-focus,var(--mn-fg));outline-offset:2px}
[data-mn-link][data-active]{background:var(--mn-hover);color:var(--mn-fg)}
[data-mn-link][data-active] svg{transform:rotate(180deg)}
[data-mn-burger] i:first-child{top:16px}[data-mn-burger] i:last-child{top:22px}
[data-mn-burger][data-on] i:first-child{transform:translateY(3px) rotate(45deg)}
[data-mn-burger][data-on] i:last-child{transform:translateY(-3px) rotate(-45deg)}
@container (max-width:400px){[data-mn-cta]{display:none}}
@container (min-width: 760px) {[data-mn-layout="auto"] [data-mn-links]{display:flex}[data-mn-layout="auto"] [data-mn-end],[data-mn-layout="auto"] [data-mn-brand]{flex:1 0 0}[data-mn-layout="auto"] [data-mn-signin]{display:inline}[data-mn-layout="auto"] [data-mn-burger],[data-mn-layout="auto"] [data-mn-sheet]{display:none}[data-mn-layout="auto"] [data-mn-mega]:has([data-mn-featured]){grid-template-columns:minmax(0,1fr) 250px}}
[data-mn-layout="desktop"] [data-mn-links]{display:flex}[data-mn-layout="desktop"] [data-mn-end],[data-mn-layout="desktop"] [data-mn-brand]{flex:1 0 0}[data-mn-layout="desktop"] [data-mn-signin]{display:inline}[data-mn-layout="desktop"] [data-mn-burger],[data-mn-layout="desktop"] [data-mn-sheet]{display:none}[data-mn-layout="desktop"] [data-mn-mega]:has([data-mn-featured]){grid-template-columns:minmax(0,1fr) 250px}
[data-mn-panel],[data-mn-sheet]{visibility:hidden;opacity:0;transform:translateY(-8px) scale(.98);transform-origin:top center;transition:opacity .25s,transform .35s cubic-bezier(0.2,0.8,0.2,1),visibility 0s .35s}
[data-morphing-navbar][data-scrolled] :is([data-mn-panel],[data-mn-sheet]){right:0;left:0}
[data-mn-panel][data-show],[data-mn-sheet][data-show]{visibility:visible;opacity:1;transform:none;transition:opacity .25s,transform .35s cubic-bezier(0.2,0.8,0.2,1)}
[data-mn-mega]{animation:morphing-navbar-in .35s cubic-bezier(0.2,0.8,0.2,1)}
@keyframes morphing-navbar-in{from{opacity:0;transform:translateY(4px)}}
@media (prefers-reduced-motion:reduce){[data-morphing-navbar] *{transition:none!important;animation:none!important}}\`;

/**
 * MorphingNavbar — a site header that starts as a full-width bar and, once
 * you scroll, shrinks into a floating pill. Links with sub-pages open a
 * big dropdown panel with a featured card. On phones it folds into a menu
 * button and a full panel. Escape closes everything. Dark or light theme,
 * flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */

/** @param {Record<string, any>} props */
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
}) {
  const rootRef = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!rootRef.current || (mobileBreakpoint === 760 && showCtaOnMobile === undefined)) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [mobileBreakpoint, showCtaOnMobile]);
  const compact = width < mobileBreakpoint;
  const closeTimer = useRef(undefined);
  const hovered = useRef(-1); // dropdown just opened by hover, so the click that follows keeps it open
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(-1); // open dropdown
  const [mobile, setMobile] = useState(false); // phone menu open

  useEffect(() => {
    const scroller = scrollContainer?.current || window;
    const read = () =>
      setScrolled((!(scroller instanceof HTMLElement) ? window.scrollY : scroller.scrollTop) > threshold);
    read();
    scroller.addEventListener('scroll', read, { passive: true });
    return () => scroller.removeEventListener('scroll', read);
  }, [scrollContainer, threshold]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      const root = rootRef.current;
      if (root?.contains(document.activeElement)) {
        const trigger = root.querySelector('button[aria-expanded="true"]');
        trigger?.focus();
      }
      setMenu(-1);
      setMobile(false);
    };
    const onDown = (e) => {
      if (!rootRef.current?.contains(e.target)) {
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

  const hold = (i) => {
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
  const onMenuKey = (e) => {
    const box = rootRef.current?.querySelector('[data-mn-panel]');
    const here = document.activeElement;
    if (!box || !(here instanceof HTMLElement)) return;
    const items = Array.from(box.querySelectorAll('a'));
    const i = items.indexOf(here);
    const trigger = e.currentTarget.querySelector('ul button[aria-expanded="true"]');
    const focus = (el) => {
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
        const stops = Array.from(e.currentTarget.querySelectorAll('nav a, nav button')).filter((el) => el.offsetParent);
        const next = trigger ? stops[stops.indexOf(trigger) + 1] : undefined;
        focus(next);
        setMenu(-1);
      }
    }
  };

  return (
    <header
      id={id}
      data-mech="morphing-navbar"
      ref={rootRef}
      data-morphing-navbar=""
      className={\`pointer-events-none sticky top-0 z-50 h-[68px] text-sm text-[color:var(--mn-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      data-mn-layout={mobileBreakpoint === 760 ? 'auto' : compact ? 'mobile' : 'desktop'}
      data-scrolled={scrolled || undefined}
      data-open={(panel?.items && true) || mobile || undefined}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--mn-accent': \`var(--cg-accent, \${accent})\`,
        marginBottom: transparentAtTop ? -68 : undefined,
      }}
    >
      <style>{STYLES}</style>
      <div
        data-mn-frame
        className="pointer-events-auto relative mx-auto w-full max-w-full"
        onPointerLeave={(e) => e.pointerType !== 'touch' && release()}
        onKeyDown={onMenuKey}
        onBlur={(e) => {
          if (e.relatedTarget instanceof Node && !rootRef.current?.contains(e.relatedTarget)) {
            setMenu(-1);
            setMobile(false);
          }
        }}
      >
        <nav
          data-m="pane"
          style={
            transparentAtTop && !scrolled
              ? {
                  background: 'none',
                  borderColor: 'transparent',
                  boxShadow: 'none',
                  backdropFilter: 'none',
                  WebkitBackdropFilter: 'none',
                }
              : undefined
          }
          data-mn-bar
          className="flex h-[68px] items-center gap-2 rounded-none border border-transparent bg-[var(--mn-bg)] px-[clamp(16px,4cqi,40px)]"
          aria-label="Main"
        >
          <a
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
            data-mn-brand
            className="mr-auto inline-flex flex-none items-center gap-2.5 text-base font-semibold tracking-[-0.01em] text-inherit no-underline"
            href={brandHref}
          >
            {logo ?? (
              <>
                <i
                  className="grid h-7 w-7 place-items-center rounded-[10px] bg-[var(--mn-accent)] text-sm not-italic text-[color:var(--cg-on-accent,oklch(from_var(--mn-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))]"
                  aria-hidden="true"
                >
                  {brand.charAt(0)}
                </i>
                {brand}
              </>
            )}
          </a>
          <ul data-mn-links className="m-0 hidden list-none items-center gap-0.5 p-0">
            {links.map((l, i) => (
              <li key={l.label}>
                {l.items?.length ? (
                  <button
                    data-m="key"
                    style={{
                      fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
                    }}
                    type="button"
                    data-mn-link
                    className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-[10px] border-0 bg-transparent px-3.5 font-[inherit] font-medium text-[color:var(--mn-muted)] no-underline transition-colors duration-200 hover:bg-[var(--mn-hover)] hover:text-[color:var(--mn-fg)]"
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
                    <svg
                      className="h-3 w-3 fill-none stroke-current stroke-[1.6] transition-transform duration-300 [stroke-linecap:round] [stroke-linejoin:round]"
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                    >
                      <path d="M3 4.5l3 3 3-3" />
                    </svg>
                  </button>
                ) : (
                  <a
                    data-mn-link
                    className="inline-flex h-9 cursor-pointer items-center gap-1 whitespace-nowrap rounded-[10px] border-0 bg-transparent px-3.5 font-[inherit] font-medium text-[color:var(--mn-muted)] no-underline transition-colors duration-200 hover:bg-[var(--mn-hover)] hover:text-[color:var(--mn-fg)]"
                    href={l.href || '#'}
                    onPointerEnter={(e) => e.pointerType !== 'touch' && release()}
                  >
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <div data-mn-end className="ml-auto flex flex-none items-center justify-end gap-1.5">
            {signInLabel && (
              <a
                data-m="key"
                data-mn-signin
                className="hidden whitespace-nowrap px-3 font-medium text-[color:var(--mn-muted)] no-underline transition-colors duration-200 hover:text-[color:var(--mn-fg)]"
                href={signInHref}
              >
                {signInLabel}
              </a>
            )}
            {ctaLabel && (
              <a
                data-m="main"
                style={
                  showCtaOnMobile === undefined
                    ? undefined
                    : { display: !compact || showCtaOnMobile ? 'inline-flex' : 'none' }
                }
                data-mn-cta=""
                className="inline-flex h-10 items-center whitespace-nowrap rounded-[10px] px-[18px] font-medium no-underline transition-colors duration-200 bg-[var(--mn-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--mn-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--mn-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--mn-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--mn-accent),#000_48%)] active:[translate:0_3px]"
                href={ctaHref}
              >
                {ctaLabel}
              </a>
            )}
            <button
              data-m="key"
              style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
              type="button"
              data-mn-burger
              className="relative h-10 w-10 cursor-pointer rounded-full border border-[color:var(--mn-line)] bg-transparent text-inherit [&>i]:absolute [&>i]:left-3 [&>i]:h-[1.5px] [&>i]:w-3.5 [&>i]:rounded-[1px] [&>i]:bg-current [&>i]:transition-transform [&>i]:duration-[350ms] [&>i]:ease-[cubic-bezier(0.2,0.8,0.2,1)]"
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
        <div
          data-mn-panel
          className="absolute left-[clamp(0px,2cqi,24px)] right-[clamp(0px,2cqi,24px)] top-[calc(100%+8px)]"
          data-show={(panel?.items && true) || undefined}
          onClick={(e) => e.target.closest('a') && setMenu(-1)}
          onPointerEnter={() => clearTimeout(closeTimer.current)}
        >
          {panel?.items && (
            <div
              data-m="hatch pane"
              data-mn-mega
              className="mx-auto grid max-w-[860px] gap-2 rounded-[16px] border border-[color:var(--mn-line)] bg-[var(--mn-card)] p-2"
              key={menu}
            >
              <ul className="m-0 grid list-none grid-cols-2 gap-0.5 p-0">
                {panel.items.map((s) => (
                  <li key={s.title}>
                    <a
                      data-m="row"
                      className="group flex items-start gap-3 rounded-[16px] p-3.5 text-inherit no-underline transition-colors duration-200 hover:bg-[var(--mn-hover)]"
                      href={s.href || '#'}
                    >
                      <i
                        className="grid h-9 w-9 flex-none place-items-center rounded-[10px] border border-[color:var(--mn-line)] font-semibold not-italic transition-colors duration-200 group-hover:border-[color:var(--mn-accent)] group-hover:bg-[var(--mn-accent)] group-hover:text-[var(--cg-ink,#101011)]"
                        aria-hidden="true"
                      >
                        {s.title.charAt(0)}
                      </i>
                      <span className="grid gap-[3px]">
                        <b
                          style={{
                            fontFamily:
                              'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                          }}
                          className="font-semibold"
                        >
                          {s.title}
                        </b>
                        {s.text && (
                          <small className="text-[13px] leading-[1.4] text-[color:var(--mn-muted)]">{s.text}</small>
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              {panel.featured && (
                <a
                  data-mn-featured
                  className="group flex min-h-[150px] flex-col justify-end gap-1.5 rounded-[16px] bg-[var(--mn-accent)] p-[18px] text-[color:var(--cg-on-accent,oklch(from_var(--mn-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] no-underline"
                  href={panel.featured.href || '#'}
                >
                  <b>{panel.featured.title}</b>
                  {panel.featured.text && (
                    <small className="text-[13px] leading-[1.4] text-inherit">{panel.featured.text}</small>
                  )}
                  <span
                    className="mt-2 text-lg transition-transform duration-[250ms] group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* phone menu */}
        <div
          data-m="pane"
          data-mn-sheet
          className="absolute left-3 right-3 top-[calc(100%+8px)] grid max-h-[min(70vh,560px)] gap-[18px] overflow-y-auto rounded-[16px] border border-[color:var(--mn-line)] bg-[var(--mn-card)] p-5"
          data-show={mobile || undefined}
          inert={!mobile || undefined}
        >
          {links.map((l) => (
            <div
              key={l.label}
              className="grid gap-0.5 [&_a]:py-2 [&_a]:text-[17px] [&_a]:font-medium [&_a]:text-inherit [&_a]:no-underline"
            >
              {l.items?.length ? (
                <>
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="mb-1.5 text-[13px] text-[color:var(--mn-muted)]"
                  >
                    {l.label}
                  </span>
                  {l.items.map((s) => (
                    <a
                      style={{
                        fontFamily:
                          'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
                      }}
                      key={s.title}
                      href={s.href || '#'}
                      onClick={() => setMobile(false)}
                    >
                      {s.title}
                    </a>
                  ))}
                </>
              ) : (
                <a href={l.href || '#'} onClick={() => setMobile(false)}>
                  {l.label}
                </a>
              )}
            </div>
          ))}
          {signInLabel && (
            <a href={signInHref} onClick={() => setMobile(false)}>
              {signInLabel}
            </a>
          )}
          {ctaLabel && showCtaOnMobile !== false && (
            <a
              data-m="main"
              className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-[10px] px-[18px] text-[15px] font-medium no-underline transition-colors duration-200 hover:text-[var(--cg-ink,#101011)] bg-[var(--mn-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--mn-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--mn-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--mn-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--mn-accent),#000_48%)] active:[translate:0_3px]"
              href={ctaHref}
            >
              {ctaLabel}
            </a>
          )}
        </div>
      </div>
      <style>{mech}</style>
    </header>
  );
}
`;export{e as default};