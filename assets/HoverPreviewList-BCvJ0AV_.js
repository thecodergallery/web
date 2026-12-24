var e=`import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type KeyboardEvent, type PointerEvent } from 'react';
import './HoverPreviewList.css';

export interface HoverPreviewItem {
  /** Big row text. Long titles wrap. */
  title: string;
  /** Link target. Without it the row is a button (use onSelect). */
  href?: string;
  /** Small text at the end of the row, e.g. 'Branding · 2026'. */
  meta?: string;
  /** Preview image URL. Shown floating on hover or focus, inline on touch screens. */
  image?: string;
}

/**
 * HoverPreviewList — a big typographic list of projects or articles. Pointing
 * at a row floats its preview image beside the cursor, following with a soft
 * lag and a little tilt; keyboard focus shows it beside the focused row. The
 * preview always stays inside the viewport and flips side near the edges. On
 * touch screens the images sit inline in each row instead.
 */
export interface HoverPreviewListProps {
  /** The rows. Defaults to sample projects with drawn sample artwork. */
  items?: HoverPreviewItem[];
  /** Small line above the heading. Empty hides it. */
  eyebrow?: string;
  /** Heading above the list. Empty hides it. */
  heading?: string;
  /** Width of the floating preview in px (4:3). Never more than 62% of the screen. */
  previewWidth?: number;
  /** How far the preview trails the cursor, 0 (none) to 1 (heavy). */
  lag?: number;
  /** Shown when items is empty. */
  emptyText?: string;
  /** Called when a row is chosen (links still navigate). */
  onSelect?: (item: HoverPreviewItem, index: number) => void;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

/* ---- Sample artwork: abstract posters drawn here as SVG. ---- */
const poster = (kind: number, bg: string, a: string, b: string) => {
  let art = '';
  if (kind === 0) for (let i = 6; i > 0; i--) art += \`<circle cx="300" cy="250" r="\${i * 34}" fill="\${i % 2 ? a : b}"/>\`;
  if (kind === 1) for (let i = -6; i < 12; i++) art += \`<path d="M\${i * 60} 450 L\${i * 60 + 300} 0 L\${i * 60 + 330} 0 L\${i * 60 + 30} 450Z" fill="\${i % 3 ? a : b}"/>\`;
  if (kind === 2)
    for (let i = 0; i < 7; i++) art += \`<path d="M-20 \${90 + i * 48} C 120 \${40 + i * 48}, 220 \${150 + i * 48}, 330 \${90 + i * 48} S 520 \${40 + i * 48}, 640 \${100 + i * 48}" stroke="\${i % 2 ? a : b}" stroke-width="16" fill="none" stroke-linecap="round"/>\`;
  if (kind === 3)
    for (let y = 0; y < 6; y++) for (let x = 0; x < 9; x++) art += \`<circle cx="\${50 + x * 63}" cy="\${50 + y * 70}" r="\${6 + ((x + y * 2) % 5) * 5}" fill="\${(x + y) % 4 ? a : b}"/>\`;
  if (kind === 4) for (let i = 0; i < 4; i++) art += \`<path d="M\${40 + i * 135} 450 V\${250 - (i % 2) * 70} a60 60 0 0 1 120 0 V450Z" fill="\${i % 2 ? a : b}"/>\`;
  if (kind === 5) art = \`<circle cx="210" cy="260" r="170" fill="\${a}"/><rect x="330" y="80" width="200" height="200" fill="\${b}"/><circle cx="430" cy="360" r="40" fill="\${bg}" stroke="\${a}" stroke-width="12"/>\`;
  return 'data:image/svg+xml,' + encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450"><rect width="600" height="450" fill="\${bg}"/>\${art}</svg>\`);
};
/** Sample data: replace with your own work. */
const SAMPLE_ITEMS: HoverPreviewItem[] = [
  { title: 'Harbour lights after dark', meta: 'Photography · 2026', href: '#sample-project-1', image: poster(0, '#1d2416', '#cdf24b', '#f4f1e4') },
  { title: 'A calmer way to check out', meta: 'Product design · 2025', href: '#sample-project-2', image: poster(1, '#f4f1e4', '#2d3a1c', '#e86a4f') },
  { title: 'Field notes on colour', meta: 'Editorial · 2025', href: '#sample-project-3', image: poster(2, '#16233a', '#7fd1c7', '#f2c14e') },
  { title: 'Type that moves with you', meta: 'Motion · 2024', href: '#sample-project-4', image: poster(3, '#ece6da', '#1b1b1b', '#e2483d') },
  { title: 'Small rooms, a lot of light', meta: 'Interiors · 2024', href: '#sample-project-5', image: poster(4, '#2a1f3d', '#f0c6a8', '#9f8cff') },
  { title: 'The long way round', meta: 'Short film · 2023', href: '#sample-project-6', image: poster(5, '#0f2b26', '#ffb74a', '#e9efe0') },
];

const MOTION = '(prefers-reduced-motion: reduce)';
const TOUCH = '(hover: none), (pointer: coarse)';
const GAP = 22;
const EDGE = 8;
const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(lo, hi), Math.max(lo, v));
const pad = (n: number, total: number) => String(n).padStart(String(total).length < 2 ? 2 : String(total).length, '0');

interface Control {
  pointer: (type: string, x: number, y: number, target: EventTarget) => void;
  leave: () => void;
  focus: (target: EventTarget) => void;
  hide: () => boolean;
}

export default function HoverPreviewList({
  items = SAMPLE_ITEMS,
  eyebrow = 'Selected work · sample data',
  heading = 'Recent projects',
  previewWidth = 300,
  lag = 0.5,
  emptyText = 'No projects to show yet.',
  onSelect,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: HoverPreviewListProps) {
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const ctl = useRef<Control | null>(null);
  const follow = lag <= 0 ? 1 : 0.4 - 0.32 * clamp(lag, 0, 1);
  const followRef = useRef(follow);

  useEffect(() => {
    followRef.current = follow;
  }, [follow]);

  useEffect(() => {
    const root = rootRef.current;
    const preview = previewRef.current;
    if (!root || !preview) return undefined;
    const motion = window.matchMedia(MOTION);
    const touch = window.matchMedia(TOUCH);
    // Preview state in viewport px: target (t) and drawn (c).
    const s = { show: false, focusMode: false, row: null as HTMLElement | null, mx: 0, my: 0, tx: 0, ty: 0, cx: 0, cy: 0, tilt: 0 };
    let raf = 0;

    const rowOf = (target: EventTarget | null) => {
      const el = target instanceof Element ? target.closest<HTMLElement>('[data-i]') : null;
      return el && listRef.current?.contains(el) ? el : null;
    };
    const place = () => {
      const w = preview.offsetWidth;
      const h = preview.offsetHeight;
      const vw = document.documentElement.clientWidth;
      const vh = document.documentElement.clientHeight;
      let x: number;
      let y: number;
      if (s.focusMode && s.row) {
        // Beside the end of the focused title; under (or over) the row when there is no room.
        const r = s.row.getBoundingClientRect();
        const t = s.row.querySelector('[data-title]')?.getBoundingClientRect() ?? r;
        x = t.right + GAP;
        y = r.top + r.height / 2 - h / 2;
        if (x + w > vw - EDGE) {
          x = r.right - w;
          y = r.bottom + GAP / 2;
          if (y + h > vh - EDGE) y = r.top - h - GAP / 2;
        }
      } else {
        // Below right of the cursor; flips left or up near the right or bottom edge.
        x = s.mx + GAP;
        y = s.my + GAP;
        if (x + w > vw - EDGE) x = s.mx - GAP - w;
        if (y + h > vh - EDGE) y = s.my - GAP - h;
      }
      s.tx = clamp(x, EDGE, vw - w - EDGE);
      s.ty = clamp(y, EDGE, vh - h - EDGE);
    };
    const write = () => {
      const r = root.getBoundingClientRect();
      preview.style.setProperty('--hpl-x', (s.cx - r.left - root.clientLeft).toFixed(1) + 'px');
      preview.style.setProperty('--hpl-y', (s.cy - r.top - root.clientTop).toFixed(1) + 'px');
      preview.style.setProperty('--hpl-tilt', s.tilt.toFixed(2) + 'deg');
    };
    const tick = () => {
      raf = 0;
      if (!s.show) return;
      const still = motion.matches;
      const k = still ? 1 : followRef.current;
      const dx = s.tx - s.cx;
      s.cx += dx * k;
      s.cy += (s.ty - s.cy) * k;
      const lean = still ? 0 : clamp(dx * 0.05, -7, 7);
      s.tilt += (lean - s.tilt) * 0.25;
      const done = Math.abs(s.tx - s.cx) < 0.3 && Math.abs(s.ty - s.cy) < 0.3 && Math.abs(s.tilt) < 0.05;
      if (done) {
        s.cx = s.tx;
        s.cy = s.ty;
        s.tilt = 0;
      }
      write();
      if (!done) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const show = (i: number) => {
      setActive(i);
      place();
      if (!s.show) {
        // Appear in place: never fly in from an old position.
        s.cx = s.tx;
        s.cy = s.ty;
        s.tilt = 0;
        s.show = true;
        write();
        preview.dataset['show'] = '';
        root.dataset['previewing'] = '';
      } else kick();
    };
    const hide = () => {
      const was = s.show;
      s.show = false;
      s.row = null;
      cancelAnimationFrame(raf);
      raf = 0;
      delete preview.dataset['show'];
      delete root.dataset['previewing'];
      return was;
    };

    ctl.current = {
      pointer(type, x, y, target) {
        if (type === 'touch' || touch.matches) return;
        const row = rowOf(target);
        if (!row) return;
        s.focusMode = false;
        s.row = row;
        s.mx = x;
        s.my = y;
        show(Number(row.dataset['i']));
      },
      leave() {
        if (!s.focusMode) hide();
      },
      focus(target) {
        const row = rowOf(target);
        if (!row || touch.matches || !row.matches(':focus-visible')) return;
        s.focusMode = true;
        s.row = row;
        show(Number(row.dataset['i']));
      },
      hide,
    };

    const onScroll = () => {
      if (!s.show) return;
      if (!s.focusMode) {
        // The list moved under a still cursor: preview whichever row is there now.
        const row = rowOf(document.elementFromPoint(s.mx, s.my));
        if (!row) {
          hide();
          return;
        }
        s.row = row;
        setActive(Number(row.dataset['i']));
      }
      place();
      s.cx = s.tx;
      s.cy = s.ty;
      write();
    };
    const onResize = () => {
      if (s.show) onScroll();
      else for (const v of ['--hpl-x', '--hpl-y', '--hpl-tilt']) preview.style.removeProperty(v);
    };
    const onTouchMode = () => {
      if (touch.matches) hide();
    };
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('blur', hide);
    touch.addEventListener('change', onTouchMode);

    return () => {
      hide();
      ctl.current = null;
      window.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onResize);
      window.removeEventListener('blur', hide);
      touch.removeEventListener('change', onTouchMode);
      for (const v of ['--hpl-x', '--hpl-y', '--hpl-tilt']) preview.style.removeProperty(v);
    };
  }, []);

  const onMove = (e: PointerEvent<HTMLUListElement>) => ctl.current?.pointer(e.pointerType, e.clientX, e.clientY, e.target);
  const onLeave = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'touch') ctl.current?.leave();
  };
  const onFocus = (e: FocusEvent<HTMLUListElement>) => ctl.current?.focus(e.target);
  const onBlur = (e: FocusEvent<HTMLUListElement>) => {
    if (!(e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget))) ctl.current?.hide();
  };
  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
    // Escape dismisses the preview (it comes back on the next move or focus).
    if (e.key === 'Escape' && ctl.current?.hide()) e.stopPropagation();
  };

  const current = active >= 0 ? items[active] : undefined;
  const total = items.length;

  return (
    <section id={id} data-mech="hover-preview-list"
      ref={rootRef}
      className={'cg-hpl ' + className}
      data-theme={theme}
      data-decoration={decoration}
      style={{ '--hpl-accent-prop': accent, '--hpl-w': \`\${Math.max(120, previewWidth)}px\` } as CSSProperties}
    >
      {(eyebrow || heading) && (
        <header className="cg-hpl__head">
          {eyebrow && <p className="cg-hpl__eyebrow">{eyebrow}</p>}
          {heading && <h2 className="cg-hpl__heading">{heading}</h2>}
        </header>
      )}
      {total > 0 ? (
        <ul data-m="pane" ref={listRef} className="cg-hpl__list" onPointerMove={onMove} onPointerLeave={onLeave} onFocus={onFocus} onBlur={onBlur} onKeyDown={onKey}>
          {items.map((item, i) => {
            const inner = (
              <>
                <span data-m="cap" className="cg-hpl__num" aria-hidden="true">
                  {pad(i + 1, total)}
                </span>
                <span className="cg-hpl__title" data-title="">
                  {item.title}
                </span>
                {item.meta && <span className="cg-hpl__meta">{item.meta}</span>}
                <span className="cg-hpl__thumb" aria-hidden="true">
                  {item.image ? <img className="cg-hpl__thumbimg" src={item.image} alt="" loading="lazy" decoding="async" /> : <span className="cg-hpl__mono">{item.title.trim().charAt(0)}</span>}
                </span>
                <svg className="cg-hpl__arrow" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h13M13 6l6 6-6 6" />
                </svg>
              </>
            );
            return (
              <li key={i} className="cg-hpl__item">
                {item.href ? (
                  <a data-m="row" className="cg-hpl__row" href={item.href} data-i={i} onClick={() => onSelect?.(item, i)}>
                    {inner}
                  </a>
                ) : (
                  <button data-m="row" type="button" className="cg-hpl__row" data-i={i} onClick={() => onSelect?.(item, i)}>
                    {inner}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="cg-hpl__empty">{emptyText}</p>
      )}
      <div ref={previewRef} className="cg-hpl__preview" aria-hidden="true">
        <div data-m="drop" className="cg-hpl__card">
          {current &&
            (current.image ? (
              <img key={active} className="cg-hpl__pimg" src={current.image} alt="" decoding="async" />
            ) : (
              <span key={active} className="cg-hpl__mono cg-hpl__pmono">
                {current.title.trim().charAt(0)}
              </span>
            ))}
          {current && (
            <span className="cg-hpl__chip">
              {pad(active + 1, total)}
              {current.meta ? ' · ' + current.meta : ''}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};