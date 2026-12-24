var e=`import { useEffect, useId, useRef, type CSSProperties, type RefObject, useState } from 'react';
import './HorizontalShowcase.css';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

/**
 * HorizontalShowcase — a section where scrolling down the page slides a reel
 * of project cards sideways. The section pins while its reel travels, so the
 * page scroll itself drives it: no wheel hijacking, and keyboard scrolling
 * and Tab both work. On narrow containers (under 768px) and with reduced
 * motion it is a plain stacked list. Zero dependencies.
 */
export interface ShowcaseProject {
  /** Project name (h3). */
  title: string;
  /** Short category line, e.g. "Brand identity". */
  tag?: string;
  /** Year or date shown next to the tag. */
  year?: string | number;
  /** Image URL. Without it the card shows a layered illustration. */
  image?: string;
  /** Alt text of the image. Leave empty when the title already says it all. */
  imageAlt?: string;
  /** Makes the whole card a link. */
  href?: string;
}

export interface HorizontalShowcaseProps {
  /** Small line above the headline. */
  eyebrow?: string;
  /** The headline (h2). Also names the section. */
  title?: string;
  /** Paragraph next to the headline. */
  text?: string;
  /** The cards. The built-in ones are sample data. */
  projects?: ShowcaseProject[];
  /** Text of the link to all work. Empty hides it. */
  allLabel?: string;
  /** Where the link to all work goes. */
  allHref?: string;
  /** Small cue next to the progress bar while the reel is pinned. */
  scrollHint?: string;
  /** Shown when there are no projects. */
  emptyText?: string;
  /** Height of the pinned view, e.g. '100svh' (default) or '80vh'. */
  height?: string;
  /** Scrolling element, when the page scrolls inside a box instead of the window. Found by itself when left out. */
  scrollContainer?: RefObject<HTMLElement | null>;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  mode?: 'wide' | 'portrait';
  secondary?: string;
  split?: number;
  speed?: number;
  intensity?: number;
  response?: number;
  glow?: number;
  grain?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const SAMPLE_PROJECTS: ShowcaseProject[] = [
  { title: 'Northlight Ceramics', tag: 'Sample · Brand and shop', year: 2026, href: '#' },
  { title: 'Field Notes Journal', tag: 'Sample · Editorial site', year: 2026, href: '#' },
  { title: 'Harbour & Pine', tag: 'Sample · Restaurant', year: 2025, href: '#' },
  { title: 'Kinetic Type Studio', tag: 'Sample · Portfolio', year: 2025, href: '#' },
  { title: 'Atlas Running Club', tag: 'Sample · Community app', year: 2025, href: '#' },
  { title: 'Lumen Dental', tag: 'Sample · Clinic website', year: 2024, href: '#' },
];

const pad2 = (n: number) => (n < 10 ? '0' + n : String(n));

function findScroller(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const oy = getComputedStyle(node).overflowY;
    // overflow-x: hidden alone also computes overflow-y to auto: only count boxes that really scroll.
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1)
      return node;
    node = node.parentElement;
  }
  return null;
}

export default function HorizontalShowcase({
  eyebrow = 'Selected work (sample)',
  title = 'Selected work.',
  text = 'Scroll to explore the collection.',
  projects = SAMPLE_PROJECTS,
  allLabel = 'All projects',
  allHref = '#',
  scrollHint = 'Scroll',
  emptyText = 'No projects yet.',
  height,
  scrollContainer,
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  mode = 'wide',
  secondary = '#23ccef',
  split = 9,
  speed = 1,
  intensity = 1,
  response = 1,
  glow = 0.6,
  grain = 0.25,
  id,
  className = '',
}: HorizontalShowcaseProps) {
  const uid = useId();
  const filterId = 'bend' + uid.replace(/[^a-z0-9]/gi, '');
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const reelRef = useRef<HTMLUListElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const n = projects.length;

  // Scroll progress -> one CSS variable, written at most once per frame.
  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const pin = pinRef.current;
    const reel = reelRef.current;
    if (!root || !track || !pin || !reel) return;
    const box = scrollContainer?.current ?? findScroller(root);
    const target: HTMLElement | Window = box ?? window;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reelMode = false;
    let run = 0;
    let raf = 0;
    let onScreen = true;
    let shownIndex = -1;

    const map = root.querySelector('feImage');
    const bend = root.querySelector('feDisplacementMap');
    const offsets = root.querySelectorAll('feOffset');
    // A narrow red-channel parabola bends the middle more than the edges.
    const strip = document.createElement('canvas');
    strip.width = 1;
    strip.height = 128;
    const pen = strip.getContext('2d')!;
    for (let k = 0; k < 128; k++) {
      pen.fillStyle = 'rgb(' + Math.round(255 * (1 - (k / 64 - 1) ** 2)) + ',128,0)';
      pen.fillRect(0, k, 1, 1);
    }
    map?.setAttribute('href', strip.toDataURL());
    strip.width = 128;
    for (let j = 0; j < 16384; j++) {
      pen.fillStyle = Math.random() < 0.5 ? 'white' : 'black';
      pen.fillRect(j % 128, Math.floor(j / 128), 1, 1);
    }
    root.style.setProperty('--noise', 'url(' + strip.toDataURL() + ')');
    let last = performance.now(),
      prev = box?.scrollTop ?? window.scrollY,
      velocity = 0,
      impulse = 0,
      pointer = 0;
    const aim = (e: PointerEvent) => {
      pointer = (e.clientX / window.innerWidth - 0.5) * response * 0.52;
      queue();
    };
    const leave = () => {
      pointer = 0;
      queue();
    };
    root.addEventListener('pointermove', aim);
    root.addEventListener('pointerleave', leave);
    const viewTop = () => (box ? box.getBoundingClientRect().top : 0);
    const update = () => {
      raf = 0;
      let p = 0;
      if (reelMode && run > 0) {
        const top = track.getBoundingClientRect().top - viewTop();
        p = Math.min(1, Math.max(0, -top / run));
      }

      const now = performance.now(),
        elapsed = Math.min(2, Math.max(0.25, (now - last) * 0.06));
      last = now;
      const scroll = box?.scrollTop ?? window.scrollY;
      const goal = motion.matches ? 0 : Math.tanh((scroll - prev) / (34 * elapsed) + pointer);
      const scrollChanged = prev !== scroll;
      prev = scroll;
      const step = Math.min(1.5, elapsed * speed);
      impulse = (impulse + (goal - velocity) * 0.14 * step) * Math.pow(0.55, step);
      velocity += impulse * step;
      if (motion.matches || Math.abs(goal - velocity) + Math.abs(impulse) < 0.001) {
        velocity = goal;
        impulse = 0;
      } else queue();
      if (scrollChanged && !motion.matches) queue();
      const strength = velocity * intensity;
      root.style.setProperty('--slant', -5 * strength + 'deg');
      root.style.setProperty('--zoom', String(1 + 0.08 * Math.abs(strength)));
      root.style.setProperty('--bend', Math.abs(strength) > 0.002 ? 'url(#' + filterId + ')' : 'none');
      bend?.setAttribute('scale', String(strength * 48));
      offsets.forEach((o, j) => o.setAttribute('dx', String((j ? 1 : -1) * strength * split)));
      root.style.setProperty('--hs-p', p.toFixed(4));
      const i = n > 1 ? Math.round(p * (n - 1)) : 0;
      if (i !== shownIndex && countRef.current) {
        shownIndex = i;
        countRef.current.textContent = pad2(i + 1) + ' / ' + pad2(n);
      }
    };
    const queue = () => {
      if (!raf && onScreen) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      if (box) root.style.setProperty('--hs-vh-js', box.clientHeight + 'px');
      // The layout is decided in CSS (container width, reduced motion); read it back.
      reelMode = getComputedStyle(pin).position === 'sticky';
      if (reelMode) {
        run = Math.max(0, Math.round(reel.scrollWidth - pin.clientWidth));
        track.style.setProperty('--hs-run', run + 'px');
      } else {
        run = 0;
        track.style.removeProperty('--hs-run');
      }
      root.setAttribute('data-mode', reelMode ? 'reel' : 'stack');
      queue();
    };

    // Tab onto a card that is off to the side: scroll the page to where the reel shows it.
    const onFocus = (e: FocusEvent) => {
      if (!reelMode || run <= 0 || !(e.target instanceof Element)) return;
      const li = e.target.closest('li');
      if (!li || li.parentElement !== reel) return;
      pin.scrollLeft = 0;
      // Already fully in view (inside the pinned view and the viewport): leave the page where it is.
      const r = li.getBoundingClientRect();
      const v = pin.getBoundingClientRect();
      const vt = viewTop();
      const vh = box ? box.clientHeight : window.innerHeight;
      if (r.left >= v.left - 1 && r.right <= v.right + 1 && r.top >= vt - 1 && r.bottom <= vt + vh + 1) return;
      const top = track.getBoundingClientRect().top - vt;
      const want = Math.min(1, Math.max(0, (li.offsetLeft + li.offsetWidth / 2 - pin.clientWidth / 2) / run));
      const current = box ? box.scrollTop : window.scrollY;
      const y = current + top + want * run;
      if (box) box.scrollTo({ top: y, behavior: 'instant' });
      else window.scrollTo({ top: y, behavior: 'instant' });
      update();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(root);
    ro.observe(reel);
    if (box) ro.observe(box);
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      onScreen = !!e && e.isIntersecting;
      if (onScreen) queue();
    });
    io.observe(track);
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', measure);
    motion.addEventListener('change', measure);
    root.addEventListener('focusin', onFocus);
    // Until now the pinned view could be scrolled sideways by hand (works without JS); from here the page scroll drives it.
    pin.setAttribute('data-ready', '');
    pin.scrollLeft = 0;
    measure();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      root.removeEventListener('pointermove', aim);
      root.removeEventListener('pointerleave', leave);
      ro.disconnect();
      io.disconnect();
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', measure);
      motion.removeEventListener('change', measure);
      root.removeEventListener('focusin', onFocus);
      root.removeAttribute('data-mode');
      pin.removeAttribute('data-ready');
      root.style.removeProperty('--hs-p');
      root.style.removeProperty('--hs-vh-js');
      track.style.removeProperty('--hs-run');
    };
  }, [scrollContainer, n, intensity, speed, response, split, filterId, mode]);

  const titleId = uid + '-title';
  const vars = {
    '--texture': grain,
    '--strength': glow,
    '--second': secondary,
    '--hs-accent-prop': accent,
    '--hs-n': n,
    '--hs-vh-prop': height,
  } as CSSProperties;

  const head = (
    <header className="cg-hs__head">
      <div className="cg-hs__intro">
        {eyebrow ? <p className="cg-hs__eyebrow">{eyebrow}</p> : null}
        <h2 id={titleId} className="cg-hs__title">
          {title}
        </h2>
      </div>
      <div className="cg-hs__aside">
        {text ? <p data-m="pill" className="cg-hs__text">{text}</p> : null}
        {allLabel ? (
          <a data-m="key" className="cg-hs__all" href={allHref}>
            <span>{allLabel}</span>
            <svg
              className="cg-hs__arrow"
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M4 10h12M11 5l5 5-5 5" />
            </svg>
          </a>
        ) : null}
        {n > 1 ? (
          <div className="cg-hs__progress" aria-hidden="true">
            <span ref={countRef} className="cg-hs__count"><MechDrum text={String('01 / ' + pad2(n))} /></span>
            <span data-m="gauge" className="cg-hs__bar">
              <span className="cg-hs__fill" />
            </span>
            <span className="cg-hs__cue">{scrollHint}</span>
          </div>
        ) : null}
      </div>
    </header>
  );

  return (
    <section id={id} data-mech="horizontal-showcase" data-format={mode}
      ref={rootRef}
      className={'cg-hs ' + className}
      data-theme={theme}
      data-decoration={decoration}
      style={vars}
      aria-labelledby={titleId}
    >
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feImage preserveAspectRatio="none" result="map" />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              xChannelSelector="R"
              yChannelSelector="G"
              scale="0"
              result="curved"
            />
            <feColorMatrix in="curved" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
            <feOffset result="red" />
            <feColorMatrix in="curved" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
            <feOffset result="cyan" />
            <feBlend in="red" in2="cyan" mode="screen" />
          </filter>
        </defs>
      </svg>
      {n === 0 ? (
        <div className="cg-hs__static">
          {head}
          <p className="cg-hs__empty">{emptyText}</p>
        </div>
      ) : (
        <div ref={trackRef} className="cg-hs__track">
          <div data-m="scene" ref={pinRef} className="cg-hs__pin">
            {head}
            <ul ref={reelRef} className="cg-hs__reel">
              {projects.map((p, i) => {
                const meta = [p.tag, p.year].filter((x) => x !== undefined && x !== '').join(' · ');
                const body = (
                  <>
                    <div className="cg-hs__media">
                      <div className="cg-hs__shift">
                        {p.image ? (
                          <img
                            className="cg-hs__img"
                            src={p.image}
                            alt={p.imageAlt ?? ''}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <svg
                            viewBox="0 0 800 520"
                            preserveAspectRatio="xMidYMid slice"
                            className="cg-hs__img"
                            aria-hidden="true"
                          >
                            <defs>
                              <linearGradient id={filterId + 'foil' + i} x2="100%" y2="35%">
                                <stop stopColor="#100f12" />
                                <stop offset=".24" stopColor={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />
                                <stop offset=".49" stopColor="#fff1df" />
                                <stop offset=".59" stopColor={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />
                                <stop offset="1" stopColor="#121014" />
                              </linearGradient>
                            </defs>
                            <rect width="800" height="520" fill={i % 2 ? 'var(--second)' : 'var(--hs-accent)'} />
                            <g transform={'translate(400 260) rotate(' + (-32 + i * 29) + ')'}>
                              {Array.from({ length: 74 }, (_, k) => {
                                const t = k / 73,
                                  rad = 92 + 65 * Math.sin(t * 6.28 + i) + 40 * Math.cos(t * 9 + i);
                                return (
                                  <ellipse
                                    key={k}
                                    cx={+(Math.sin(t * 6.28 + i) * 62).toFixed(2)}
                                    cy={210 - t * 420}
                                    rx={+Math.max(42, rad + 44).toFixed(2)}
                                    ry={45 + i * 6}
                                    transform={'rotate(' + i * 35 * t + ')'}
                                    stroke="#161316"
                                    strokeWidth="2"
                                    fill={'url(#' + filterId + 'foil' + i + ')'}
                                  />
                                );
                              })}
                            </g>
                          </svg>
                        )}
                      </div>
                    </div>
                    <div className="cg-hs__cap">
                      {meta ? <span className="cg-hs__meta">{meta}</span> : null}
                      <h3 className="cg-hs__name">{p.title}</h3>
                      {p.href ? (
                        <svg
                          className="cg-hs__go"
                          viewBox="0 0 20 20"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path d="M6 14 14 6M7 6h7v7" />
                        </svg>
                      ) : null}
                    </div>
                  </>
                );
                const itemVars = { '--i': i, '--hs-at': n > 1 ? i / (n - 1) : 0 } as CSSProperties;
                return (
                  <li key={i} className="cg-hs__item" style={itemVars}>
                    {p.href ? (
                      <a data-m="slab" className="cg-hs__card" href={p.href}>
                        {body}
                      </a>
                    ) : (
                      <div data-m="slab" className="cg-hs__card">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}

`;export{e as default};