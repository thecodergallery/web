var e=`import { useCallback, useState, useEffect, useRef, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='pinboard-editions'] {
  --m-a: var(--accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='pinboard-editions'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='pinboard-editions'] :is(nav, footer .film) button {
  border-radius: 8px;
  transition: translate 0.18s cubic-bezier(0.3, 1.5, 0.5, 1), box-shadow 0.18s cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='pinboard-editions'] nav button {
  border: 1px solid var(--m-rim);
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
}
[data-mech='pinboard-editions'] nav button:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech='pinboard-editions'] footer .film button[aria-pressed='true'] {
  translate: 0 4px;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const styles = \`.pinboard-editions {
  container-type: inline-size;
  --ink: var(--cg-fg, #101011);
  --paper: var(--cg-card, #ffffff);
  --rule: var(--cg-border, #d2d2d1);
  --dim: var(--cg-muted, #57575c);
  width: 100%;
  position: relative;
  color: var(--ink);
  font: 15px/1.4 var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  user-select: none;
}
.pinboard-editions[data-theme='dark'] {
  --ink: var(--cg-fg, #f4f4f5);
  --paper: var(--cg-card, #232328);
  --rule: var(--cg-border, #2f2f35);
  --dim: var(--cg-muted, #a3a3ab);
}
.pinboard-editions * {
  box-sizing: border-box;
}
.pinboard-editions header,
.pinboard-editions footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  flex-wrap: wrap;
}
.pinboard-editions h2 {
  font: 600 var(--cg-title-size, clamp(2.2rem, 5.2cqi, 3.75rem))/1.06 var(--cg-font-display, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif);
  letter-spacing: -0.055em;
  margin: 0;
}
.pinboard-editions small {
  font: 13px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  color: var(--dim);
  letter-spacing: 0.06em;
}
.pinboard-editions small:before {
  content: '';
  display: inline-block;
  background: var(--accent);
  width: 9px;
  height: 9px;
  border-radius: 50%;
  margin-right: 9px;
}
.pinboard-editions .scene {
  position: relative;
  overflow: hidden;
  perspective: 850px;
  touch-action: pan-y;
  height: clamp(340px, 47cqw, 530px);
  cursor: grab;
  isolation: isolate;
}
.pinboard-editions .scene:active {
  cursor: grabbing;
}
.pinboard-editions button {
  border: 1px solid var(--rule);
  background: var(--paper);
  color: inherit;
  cursor: pointer;
  padding: 0;
  font: inherit;
}
.pinboard-editions .print {
  position: absolute;
  left: 50%;
  top: 50%;
  width: calc(clamp(166px, 23cqw, 270px) * var(--scale));
  aspect-ratio: 4/5;
  overflow: hidden;
  padding: clamp(4px, 0.8cqw, 10px);
  border-radius: var(--radius);
  will-change: transform, opacity;
  display: flex;
  flex-direction: column;
  gap: 7px;
  align-items: stretch;
}
.pinboard-editions .print :is(svg, img) {
  display: block;
  pointer-events: none;
  object-fit: cover;
  width: 100%;
  flex: 1;
  min-height: 0;
}
.pinboard-editions .print span {
  font: 10px var(--cg-font-mono, Geist Mono Variable, Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  text-align: left;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pinboard-editions nav button {
  transition:
    background 0.18s,
    color 0.18s,
    scale 0.18s;
}
.pinboard-editions nav button:active {
  scale: 0.9;
}
.pinboard-editions .film {
  display: flex;
  align-items: center;
  gap: 5px;
  max-width: 50%;
  justify-content: center;
}
.pinboard-editions .film button {
  border: 0;
  border-radius: 6px;
  flex: 0 1 34px;
  min-width: 0;
  height: 43px;
  overflow: hidden;
  opacity: 0.54;
  transition:
    opacity 0.22s,
    transform 0.28s;
}
.pinboard-editions .film button:is([aria-pressed='true'], :hover) {
  opacity: 1;
  transform: translateY(-4px);
}
.pinboard-editions .film button[aria-pressed='true'] {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
.pinboard-editions .film img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}
.pinboard-editions footer b {
  width: clamp(145px, 22%, 260px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pinboard-editions nav svg {
  display: block;
  margin: auto;
}
@container (max-width:720px) {
  .pinboard-editions .film {
    order: -1;
    max-width: 100%;
    width: 100%;
    margin-bottom: 8px;
  }
  .pinboard-editions footer b {
    width: auto;
    max-width: 43%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pinboard-editions .film button,
  .pinboard-editions nav button {
    transition: none;
  }
}
.pinboard-editions nav {
  display: flex;
  gap: 7px;
}
.pinboard-editions nav button {
  border-radius: 50%;
  height: 42px;
  width: 42px;
  font-size: 20px;
}
.pinboard-editions nav button:hover {
  color: var(--paper);
  background: var(--ink);
}
.pinboard-editions :focus-visible,
.pinboard-editions:focus-visible {
  outline: 2px solid var(--cg-focus, var(--ink));
  outline-offset: -2px;
}
.pinboard-editions footer {
  border-top: 1px solid var(--rule);
  margin-inline: max(var(--cg-section-x, clamp(20px, 5cqi, 56px)), calc((100% - var(--cg-section-max, 1240px)) / 2 + var(--cg-section-x, clamp(20px, 5cqi, 56px))));
  padding-inline: 0;
}
.pinboard-editions footer b {
  font-weight: 550;
}
@media (prefers-reduced-motion: reduce) {
  .pinboard-editions .print {
    transition: none;
  }
}
.pinboard-editions .print {
  transform-origin: 50% 9%;
  top: 51%;
  width: calc(clamp(165px, 25cqw, 290px) * var(--scale));
}
.pinboard-editions .tack {
  position: absolute;
  top: calc(51% - clamp(165px, 25cqw, 290px) * var(--scale) * 0.5125);
  left: 50%;
  translate: -50% -50%;
  width: 28px;
  height: 28px;
  border: 3px solid #fff9;
  border-radius: 50%;
  background: var(--accent);
  z-index: 1100;
}
.pinboard-editions .tack:before {
  content: '';
  position: absolute;
  inset: 3px 11px 11px 3px;
  background: white;
  border-radius: 50%;
}
\`;
export interface PrintItem {
  title: string;
  src?: string;
  /** What the picture shows, for screen readers and search engines. */
  alt?: string;
}
export interface PinboardEditionsProps {
  theme?: 'light' | 'dark';
  accent?: string;
  title?: string;
  spread?: number;
  size?: number;
  radius?: number;
  speed?: number;
  showLabels?: boolean;
  showControls?: boolean;
  autoPlay?: boolean;
  interval?: number;
  expanded?: boolean;
  items?: PrintItem[];
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}
const collection: PrintItem[] = [
  {
    title: 'Open road',
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'Lake house',
    src: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'Red dunes',
    src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'Summit',
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'High tide',
    src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'First light',
    src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'North ridge',
    src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'Wild coast',
    src: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=800&q=85',
  },
  {
    title: 'Afterglow',
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=85',
  },
];
export default function PinboardEditions({
  theme = 'dark',
  accent = '#FF5A1F',
  title = 'Field notes',
  spread = 16,
  size = 100,
  radius = 4,
  speed = 550,
  showLabels = true,
  showControls = true,
  autoPlay = false,
  interval = 4,
  expanded = true,
  items = collection,
  id,
  className = '',
}: PinboardEditionsProps) {
  const [index, set] = useState(1);
  const [playing, play] = useState(autoPlay);
  const [held, hold] = useState(false);
  const [reduce, reduceMotion] = useState(false);
  const root = useRef<HTMLElement>(null),
    start = useRef<number | null>(null),
    dragged = useRef(false),
    last = useRef(0);
  const [open, expand] = useState(expanded);
  const count = items.length,
    active = count ? ((index % count) + count) % count : 0;
  const [position, paint] = useState(index);
  const motion = useRef({ x: index, target: index, velocity: 0, frame: 0, lastTime: 0 });
  const drag = useRef({ origin: 0, at: 0, sample: 0, velocity: 0, stride: 1 });
  const moveTo = useCallback(
    (target: number) => {
      const m = motion.current;
      m.target = target;
      set(target);
      cancelAnimationFrame(m.frame);
      if (reduce) {
        m.x = target;
        m.velocity = 0;
        paint(target);
        return;
      }
      m.lastTime = performance.now();
      function tick(time: number) {
        const dt = Math.min(0.045, Math.max(0, (time - m.lastTime) / 1000));
        m.lastTime = time;
        const omega = 6800 / Math.max(100, speed);
        const offset = m.x - m.target;
        const c = m.velocity + omega * offset;
        const decay = Math.exp(-omega * dt);
        m.x = m.target + (offset + c * dt) * decay;
        m.velocity = (m.velocity - omega * c * dt) * decay;
        if (Math.abs(m.x - m.target) < 0.001 && Math.abs(m.velocity) < 0.015) {
          m.x = m.target;
          m.velocity = 0;
        } else m.frame = requestAnimationFrame(tick);
        paint(m.x);
      }
      m.frame = requestAnimationFrame(tick);
    },
    [reduce, speed],
  );
  const step = useCallback((delta: number) => moveTo(motion.current.target + delta), [moveTo]);
  useEffect(() => {
    const m = motion.current;
    return () => cancelAnimationFrame(m.frame);
  }, []);
  function release(cancel = false) {
    if (start.current === null) return;
    start.current = null;
    const m = motion.current;
    const v = cancel || performance.now() - drag.current.at > 85 ? 0 : drag.current.velocity;
    m.velocity = Math.max(-5, Math.min(5, v));
    moveTo(Math.round(m.x + m.velocity * 0.105));
  }

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => reduceMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!playing || held || reduce || count < 2) return;
    const timer = setInterval(
      () => {
        if (start.current === null && !document.hidden && root.current) {
          const box = root.current.getBoundingClientRect();
          if (box.bottom > 0 && box.top < innerHeight) step(1);
        }
      },
      Math.max(1, interval) * 1000,
    );
    return () => clearInterval(timer);
  }, [playing, held, reduce, count, interval, step]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || Math.abs(e.deltaX) + Math.abs(e.deltaY) < 3) return;
      // Only a sideways wheel or trackpad swipe turns the prints. Up and down always belongs to the page.
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const delta = e.deltaX;
      if (performance.now() - last.current > Math.max(speed * 1.3, 850)) last.current = 0;
      if (last.current && performance.now() - last.current < speed * 0.7) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      step(Math.sign(delta));
      last.current = performance.now();
    }
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, [speed, step]);
  // The keyboard goes along with the prints: a print that turned away must not keep the focus.
  useEffect(() => {
    const at = document.activeElement;
    if (at instanceof HTMLElement && at.closest('.scene') && root.current?.contains(at) && at.getAttribute('aria-current') === 'false')
      root.current.querySelector<HTMLElement>('.scene [aria-current="true"]')?.focus({ preventScroll: true });
  }, [active]);
  if (!count) return null;
  return (
    <section id={id} data-mech="pinboard-editions"
      ref={root}
      className={'pinboard-editions ' + className}
      data-theme={theme}
      aria-label={title || 'Pinboard Editions'}
      aria-roledescription="carousel"
      tabIndex={0}
      style={
        {
          '--accent': 'var(--cg-accent,' + accent + ')',
          '--radius': radius + 'px',
          '--speed': speed + 'ms',
          '--scale': size / 100,
        } as CSSProperties
      }
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          step(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse') hold(!!(e.target as Element).closest('.scene'));
      }}
      onPointerLeave={() => hold(false)}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) play(false);
      }}
    >
      <style>{styles}</style>
      <header>
        <h2>{title}</h2>
        <small data-m="pill">
          {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </small>
      </header>
      <div
        className="scene relative isolate overflow-hidden"
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary || count < 2) return;
          dragged.current = false;
          start.current = e.clientX;
          const m = motion.current;
          cancelAnimationFrame(m.frame);
          drag.current = {
            origin: m.x,
            at: performance.now(),
            sample: e.clientX,
            velocity: 0,
            stride: Math.max(130, Math.min(295, e.currentTarget.clientWidth * 0.29)),
          };
          root.current?.focus({ preventScroll: true });
        }}
        onPointerMove={(e) => {
          if (start.current === null || !e.isPrimary) return;
          const delta = start.current - e.clientX;
          if (!dragged.current && Math.abs(delta) < 4) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          dragged.current = true;
          const t = performance.now(),
            g = drag.current,
            m = motion.current;
          const velocity = ((g.sample - e.clientX) * 1000) / g.stride / Math.max(8, t - g.at);
          g.velocity = 0.55 * g.velocity + 0.45 * velocity;
          g.at = t;
          g.sample = e.clientX;
          m.x = g.origin + delta / g.stride;
          if (!reduce) paint(m.x);
        }}
        onPointerUp={() => release()}
        onPointerCancel={() => release(true)}
        onLostPointerCapture={(e) => {
          // A print hands its capture to the stage when a drag starts: that is not the end of the drag.
          if (e.target === e.currentTarget) release(true);
        }}
        onPointerLeave={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) release(true);
          e.currentTarget.style.setProperty('--dx', '0px');
          e.currentTarget.style.setProperty('--dy', '0px');
        }}
      >
        <button
          type="button"
          className="tack"
          aria-label="Fan prints"
          aria-expanded={open}
          onClick={() => {
            dragged.current = false;
            expand(!open);
          }}
        />
        {items.map((item, i) => {
          const d = ((i - active + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
          const u = ((((i - position + count / 2) % count) + count) % count) - count / 2;
          const a = Math.abs(u);
          const fade = Math.min(count / 2, 3);
          const visibility = Math.max(0, Math.min(1, (fade - a) * 1.55));
          const far = count > 1 && visibility <= 0.02;
          return (
            <button
              type="button"
              key={i}
              className="print"
              tabIndex={d === 0 ? 0 : -1}
              aria-hidden={far || undefined}
              aria-label={item.alt ? \`\${item.title}: \${item.alt}\` : item.title}
              aria-current={d === 0}
              style={{
                zIndex: Math.round(1000 - a * 100),
                opacity: count === 1 ? 1 : visibility,
                pointerEvents: far ? 'none' : 'auto',
                transform: \`translate(-50%,-50%) rotate(\${u * (open ? spread : 2) + Math.sin(u * Math.PI) * Math.max(0, 1 - a / 1.5) * 19}deg) translateY(\${a * 2}%)\`,
              }}
              onClick={(e) => {
                if (e.detail && dragged.current) return;
                if (d) step(d);
                else expand(!open);
              }}
            >
              {item.src ? <img src={item.src} alt={item.alt ?? ''} draggable={false} /> : <span>{item.title}</span>}
              {showLabels && (
                <span>
                  {String(i + 1).padStart(2, '0')} / {item.title}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <footer>
        <b data-m="pill" aria-live={playing ? 'off' : 'polite'}>{showLabels ? items[active]?.title : ''}</b>
        {showControls && items.length <= 12 && (
          <div className="film">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-label={'Show ' + item.title}
                aria-pressed={i === active}
                onClick={() =>
                  step(((i - active + count + Math.floor(count / 2)) % count) - Math.floor(count / 2))
                }
              >
                {item.src ? <img alt="" src={item.src} /> : i + 1}
              </button>
            ))}
          </div>
        )}
        {showControls && (
          <nav aria-label="Print navigation">
            <button type="button" aria-label="Previous" onClick={() => step(-1)}>
              <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M19 12H5m6-6-6 6 6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {!reduce && (
              <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => play(!playing)}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3L21 12 6 21Z'} />
                </svg>
              </button>
            )}
            <button type="button" aria-label="Next" onClick={() => step(1)}>
              <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </nav>
        )}
      </footer>
    <style>{mech}</style></section>
  );
}
`;export{e as default};