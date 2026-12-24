var e=`import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';
import './MoodboardCanvas.css';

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

export type MoodboardArt = 'arches' | 'waves' | 'sun' | 'dots' | 'bloom' | 'stripes';

export interface MoodboardCard {
  /** Unique within the board. */
  id?: string;
  /** art: drawn pattern; note: paper note; swatch: colour chip; type: type specimen. */
  kind?: 'art' | 'note' | 'swatch' | 'type';
  title: string;
  /** Caption, note text or colour code. */
  text?: string;
  /** Picture for art cards, shown instead of the pattern. */
  image?: string;
  /** Pattern for art cards. */
  art?: MoodboardArt;
  /** Main colour of the art or swatch, e.g. '#C8643B'. */
  tone?: string;
  /** Position and size on the board in px. Cards without x and y are laid out for you. */
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  /** Tilt in degrees. */
  rotate?: number;
}

/**
 * MoodboardCanvas — a large board of pinned art, notes, swatches and type
 * specimens that you pan by dragging, with zoom buttons and a mini-map. It never
 * takes the mouse wheel: the page always scrolls over it. Arrow keys pan and
 * + / − zoom when the board is focused. On touch, one finger moves the board
 * only after "Move board" is pressed, so the page still scrolls. Zero dependencies.
 */
export interface MoodboardCanvasProps {
  /** Board name (h2). Also names the section. */
  title?: string;
  /** Small pill next to the title. Empty hides it. */
  note?: string;
  /** The cards. The built-in ones are a sample board. */
  cards?: MoodboardCard[];
  /** Height of the board view in px. */
  height?: number;
  minZoom?: number;
  maxZoom?: number;
  /** Shown when there are no cards. */
  emptyText?: string;
  /** Line under the board explaining the controls. Empty hides it (it still describes the board to screen readers). */
  help?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

interface Placed {
  card: MoodboardCard;
  kind: 'art' | 'note' | 'swatch' | 'type';
  key: string;
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
}

interface Controls {
  zoom: (factor: number) => void;
  pan: (dx: number, dy: number) => void;
  reset: () => void;
}

const SAMPLE_CARDS: MoodboardCard[] = [
  { kind: 'art', art: 'arches', title: 'Terracotta arches', text: 'Sample: warm, rounded shapes', tone: '#C8643B' },
  { kind: 'note', title: 'Brief (sample)', text: 'Calm, tactile, a little sunlit. Paper textures over gloss. Room to breathe around every photo.' },
  { kind: 'swatch', title: 'Clay', text: '#C8643B', tone: '#C8643B' },
  { kind: 'art', art: 'waves', title: 'Tidal lines', text: 'Sample: slow, repeating rhythm', tone: '#4F8A9A' },
  { kind: 'type', title: 'Display type', text: 'Sample specimen: soft, high-contrast serif' },
  { kind: 'swatch', title: 'Moss', text: '#7D8A4E', tone: '#7D8A4E' },
  { kind: 'art', art: 'sun', title: 'Late sun', text: 'Sample: golden hour light', tone: '#D9A441' },
  { kind: 'note', title: 'Avoid (sample)', text: 'Neon gradients, stock handshakes, glossy 3D blobs.' },
  { kind: 'art', art: 'dots', title: 'Dot rhythm', text: 'Sample: a quiet grid for backgrounds', tone: '#7B6CC0' },
  { kind: 'swatch', title: 'Chalk', text: '#E9E2D0', tone: '#E9E2D0' },
  { kind: 'art', art: 'bloom', title: 'Bloom', text: 'Sample: overlapping petals', tone: '#C46A8F' },
  { kind: 'note', title: 'Next step (sample)', text: 'Pick three cards to keep for the first draft and share the board with the team.' },
  { kind: 'art', art: 'stripes', title: 'Awning stripes', text: 'Sample: market-stall energy', tone: '#3F7F63' },
  { kind: 'swatch', title: 'Ink', text: '#22252B', tone: '#22252B' },
];

const SIZE = { art: [220, 214], note: [210, 176], swatch: [170, 172], type: [220, 196] } as const;
const PAD = 56;

/** Places cards without x and y in a loose masonry; returns the board size. */
function layoutCards(cards: MoodboardCard[]): { items: Placed[]; width: number; height: number } {
  const free = cards.filter((c) => c.x === undefined || c.y === undefined).length;
  const cols = Math.max(1, Math.round(Math.sqrt(free * 1.5)));
  const bottoms = Array.from({ length: cols }, (_, c) => PAD + (c % 2) * 30);
  let width = 720;
  let height = 480;
  const used = new Set<string>();
  const items = cards.map((card, i): Placed => {
    const kind = card.kind ?? 'art';
    const [dw, dh] = SIZE[kind];
    const w = card.w ?? dw;
    const h = card.h ?? dh;
    let x = card.x;
    let y = card.y;
    if (x === undefined || y === undefined) {
      let col = 0;
      for (let c = 1; c < cols; c++) if ((bottoms[c] ?? 0) < (bottoms[col] ?? 0)) col = c;
      x = PAD + col * 250 + (((i * 7) % 5) - 2) * 6;
      y = bottoms[col] ?? PAD;
      bottoms[col] = y + h + 36;
    }
    width = Math.max(width, x + w + PAD);
    height = Math.max(height, y + h + PAD);
    let key = card.id ?? 'c' + i;
    while (used.has(key)) key += '-' + i;
    used.add(key);
    return { card, kind, key, x, y, w, h, r: card.rotate ?? (((i * 5) % 7) - 3) * 1.7 };
  });
  return { items, width: Math.ceil(width), height: Math.ceil(height) };
}

function Art({ art }: { art: MoodboardArt }) {
  const common = { className: 'cg-mb__art-svg', viewBox: '0 0 200 140', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': true, focusable: false } as const;
  if (art === 'arches')
    return (
      <svg {...common}>
        {[112, 88, 64, 40].map((r, k) => (
          <path key={r} d={'M' + (100 - r) + ' 150A' + r + ' ' + r + ' 0 0 1 ' + (100 + r) + ' 150'} fill="none" stroke="currentColor" strokeWidth="12" opacity={1 - k * 0.2} />
        ))}
      </svg>
    );
  if (art === 'waves')
    return (
      <svg {...common}>
        {[0, 1, 2, 3, 4, 5, 6].map((k) => (
          <path key={k} d={'M-10 ' + (18 + k * 18) + 'q27.5-14 55 0t55 0 55 0 55 0'} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity={0.45 + (k % 3) * 0.25} />
        ))}
      </svg>
    );
  if (art === 'sun')
    return (
      <svg {...common}>
        <circle cx="100" cy="86" r="46" fill="currentColor" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} className="cg-mb__art-cut" x="0" y={92 + k * 11} width="200" height={3 + k * 1.5} />
        ))}
        <rect x="0" y="134" width="200" height="6" fill="currentColor" opacity="0.5" />
      </svg>
    );
  if (art === 'dots')
    return (
      <svg {...common}>
        {Array.from({ length: 60 }, (_, k) => {
          const cx = 14 + (k % 10) * 19;
          const cy = 16 + Math.floor(k / 10) * 22;
          return <circle key={k} cx={cx} cy={cy} r={3 + ((k * 7) % 4)} fill="currentColor" opacity={0.35 + ((k * 3) % 5) * 0.15} />;
        })}
      </svg>
    );
  if (art === 'bloom')
    return (
      <svg {...common}>
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={100 + Math.cos((a * Math.PI) / 180) * 26} cy={70 + Math.sin((a * Math.PI) / 180) * 26} r="34" fill="currentColor" opacity="0.5" />
        ))}
        <circle cx="100" cy="70" r="12" className="cg-mb__art-cut" />
      </svg>
    );
  return (
    <svg {...common}>
      <g transform="rotate(-24 100 70)">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
          <rect key={k} x={-40 + k * 34} y="-60" width="17" height="260" fill="currentColor" opacity={k % 2 ? 0.55 : 1} />
        ))}
      </g>
    </svg>
  );
}

function CardBody({ item }: { item: Placed }) {
  const { card, kind } = item;
  const caption = (
    <p className="cg-mb__cap">
      <strong className="cg-mb__name">{card.title}</strong>
      {card.text ? <span className="cg-mb__text">{card.text}</span> : null}
    </p>
  );
  if (kind === 'note')
    return (
      <div className="cg-mb__note">
        <span className="cg-mb__tape" aria-hidden="true" />
        <strong className="cg-mb__note-title">{card.title}</strong>
        {card.text ? <span className="cg-mb__note-text">{card.text}</span> : null}
      </div>
    );
  if (kind === 'swatch')
    return (
      <>
        <span className="cg-mb__chip" aria-hidden="true" />
        {caption}
      </>
    );
  if (kind === 'type')
    return (
      <>
        <span className="cg-mb__specimen" aria-hidden="true">
          Aa
          <span className="cg-mb__glyphs">Rg Qx 0123</span>
        </span>
        {caption}
      </>
    );
  return (
    <>
      <span className="cg-mb__art">
        {card.image ? <img src={card.image} alt="" loading="lazy" draggable={false} style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }} /> : <Art art={card.art ?? 'arches'} />}
      </span>
      {caption}
    </>
  );
}

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d={d} />
  </svg>
);

export default function MoodboardCanvas({
  title = 'Spring campaign moodboard',
  note = 'Sample board',
  cards = SAMPLE_CARDS,
  height = 520,
  minZoom = 0.25,
  maxZoom = 2.5,
  emptyText = 'This board is empty. Pin some cards to get started.',
  help = 'Drag to move the board. When it is focused, arrow keys move it, + and − zoom and 0 resets. On touch screens, turn on Move board first.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: MoodboardCanvasProps) {
  const uid = useId();
  const base = 'mb' + uid.replace(/[^A-Za-z0-9_-]/g, '');
  const layout = useMemo(() => layoutCards(cards), [cards]);
  const bw = layout.width;
  const bh = layout.height;
  const n = layout.items.length;
  const [move, setMove] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLUListElement>(null);
  const miniRef = useRef<SVGRectElement>(null);
  const zoomTextRef = useRef<HTMLSpanElement>(null);
  const outRef = useRef<HTMLButtonElement>(null);
  const inRef = useRef<HTMLButtonElement>(null);
  const liveRef = useRef<HTMLParagraphElement>(null);
  const moveRef = useRef(false);
  const touchedRef = useRef(false);
  const view = useRef({ x: 0, y: 0, z: 1 });
  const ctl = useRef<Controls | null>(null);

  useEffect(() => {
    moveRef.current = move;
  }, [move]);

  // The pan/zoom engine. The view lives in a ref and is written as one transform; React never re-renders while panning.
  useLayoutEffect(() => {
    const vp = viewportRef.current;
    const world = worldRef.current;
    if (!vp || !world) return;
    const v = view.current;
    const lo = Math.max(0.05, Math.min(minZoom, maxZoom));
    const hi = Math.max(minZoom, maxZoom, lo);
    // From here the board pans instead of scrolling natively; measure without scrollbars.
    vp.setAttribute('data-ready', '');
    vp.scrollTo(0, 0);
    let vw = vp.clientWidth || 1;
    let vh = vp.clientHeight || 1;
    let raf = 0;
    let glideTimer = 0;
    let drag: { id: number; sx: number; sy: number; vx: number; vy: number } | null = null;

    const clampZ = (z: number) => Math.min(hi, Math.max(lo, z));
    // Some part of the board always stays under the middle of the view.
    const clampXY = () => {
      v.x = Math.min(vw / 2, Math.max(vw / 2 - bw * v.z, v.x));
      v.y = Math.min(vh / 2, Math.max(vh / 2 - bh * v.z, v.y));
    };
    const apply = () => {
      raf = 0;
      world.style.transform = 'translate3d(' + v.x.toFixed(2) + 'px,' + v.y.toFixed(2) + 'px,0) scale(' + v.z.toFixed(4) + ')';
      const mini = miniRef.current;
      if (mini) {
        mini.setAttribute('x', (-v.x / v.z).toFixed(1));
        mini.setAttribute('y', (-v.y / v.z).toFixed(1));
        mini.setAttribute('width', (vw / v.z).toFixed(1));
        mini.setAttribute('height', (vh / v.z).toFixed(1));
      }
      if (zoomTextRef.current) zoomTextRef.current.textContent = Math.round(v.z * 100) + '%';
      outRef.current?.setAttribute('aria-disabled', String(v.z <= lo + 0.001));
      inRef.current?.setAttribute('aria-disabled', String(v.z >= hi - 0.001));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const fit = () => {
      // Never open so small that the cards cannot be read: a big board starts at its first cards.
      v.z = clampZ(Math.max(0.8, Math.min(1, (vw - 32) / bw, (vh - 32) / bh)));
      v.x = bw * v.z > vw ? 16 : (vw - bw * v.z) / 2;
      v.y = bh * v.z > vh ? 16 : (vh - bh * v.z) / 2;
      clampXY();
    };
    const glide = () => {
      if (glideTimer) clearTimeout(glideTimer);
      vp.setAttribute('data-glide', '');
      glideTimer = window.setTimeout(() => {
        glideTimer = 0;
        vp.removeAttribute('data-glide');
      }, 320);
    };
    const say = (text: string) => {
      if (liveRef.current) liveRef.current.textContent = text;
    };
    ctl.current = {
      zoom(factor) {
        const z = clampZ(v.z * factor);
        if (Math.abs(z - v.z) < 0.0001) return;
        // Zoom around the middle of the view.
        const wx = (vw / 2 - v.x) / v.z;
        const wy = (vh / 2 - v.y) / v.z;
        v.z = z;
        v.x = vw / 2 - wx * z;
        v.y = vh / 2 - wy * z;
        clampXY();
        touchedRef.current = true;
        glide();
        apply();
        say('Zoom ' + Math.round(z * 100) + '%');
      },
      pan(dx, dy) {
        v.x -= dx;
        v.y -= dy;
        clampXY();
        touchedRef.current = true;
        glide();
        apply();
      },
      reset() {
        fit();
        touchedRef.current = false;
        glide();
        apply();
        say('View reset, zoom ' + Math.round(v.z * 100) + '%');
      },
    };

    const down = (e: PointerEvent) => {
      if (drag || !e.isPrimary) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      // Touch pans only in Move board mode; otherwise the page scrolls (touch-action: pan-y).
      if (e.pointerType === 'touch' && !moveRef.current) return;
      if (e.pointerType !== 'touch') {
        e.preventDefault();
        vp.focus({ preventScroll: true });
      }
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, vx: v.x, vy: v.y };
      try {
        vp.setPointerCapture(e.pointerId);
      } catch {
        // The pointer is already gone.
      }
      vp.removeAttribute('data-glide');
      vp.setAttribute('data-dragging', '');
    };
    const moveTo = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      v.x = drag.vx + e.clientX - drag.sx;
      v.y = drag.vy + e.clientY - drag.sy;
      clampXY();
      touchedRef.current = true;
      queue();
    };
    const end = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (vp.hasPointerCapture(e.pointerId)) vp.releasePointerCapture(e.pointerId);
      drag = null;
      vp.removeAttribute('data-dragging');
    };
    vp.addEventListener('pointerdown', down);
    vp.addEventListener('pointermove', moveTo);
    vp.addEventListener('pointerup', end);
    vp.addEventListener('pointercancel', end);
    vp.addEventListener('lostpointercapture', end);

    const ro = new ResizeObserver(() => {
      const w = vp.clientWidth;
      const h = vp.clientHeight;
      if (!w || !h || (w === vw && h === vh)) return;
      vw = w;
      vh = h;
      if (touchedRef.current) clampXY();
      else fit();
      apply();
    });
    ro.observe(vp);
    if (touchedRef.current) clampXY();
    else fit();
    apply();

    return () => {
      if (drag && vp.hasPointerCapture(drag.id)) vp.releasePointerCapture(drag.id);
      drag = null;
      if (raf) cancelAnimationFrame(raf);
      if (glideTimer) clearTimeout(glideTimer);
      raf = 0;
      glideTimer = 0;
      ro.disconnect();
      vp.removeEventListener('pointerdown', down);
      vp.removeEventListener('pointermove', moveTo);
      vp.removeEventListener('pointerup', end);
      vp.removeEventListener('pointercancel', end);
      vp.removeEventListener('lostpointercapture', end);
      vp.removeAttribute('data-ready');
      vp.removeAttribute('data-dragging');
      vp.removeAttribute('data-glide');
      world.style.removeProperty('transform');
      ctl.current = null;
    };
  }, [bw, bh, minZoom, maxZoom]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target !== e.currentTarget) return;
    const c = ctl.current;
    if (!c) return;
    const step = e.shiftKey ? 240 : 80;
    if (e.key === 'ArrowLeft') c.pan(-step, 0);
    else if (e.key === 'ArrowRight') c.pan(step, 0);
    else if (e.key === 'ArrowUp') c.pan(0, -step);
    else if (e.key === 'ArrowDown') c.pan(0, step);
    else if (e.key === '+' || e.key === '=') c.zoom(1.25);
    else if (e.key === '-' || e.key === '_') c.zoom(0.8);
    else if (e.key === '0') c.reset();
    else return;
    e.preventDefault();
  };

  const zoomBy = (factor: number) => (e: MouseEvent<HTMLButtonElement>) => {
    if (e.currentTarget.getAttribute('aria-disabled') === 'true') return;
    ctl.current?.zoom(factor);
  };

  const titleId = base + '-title';
  const helpId = base + '-help';
  const vars = { '--mb-accent-prop': accent, '--mb-h-prop': height + 'px' } as CSSProperties;

  return (
    <section id={id} data-mech="moodboard-canvas" className={'cg-mb ' + className} data-theme={theme} data-decoration={decoration} style={vars} aria-labelledby={titleId}>
      <header className="cg-mb__head">
        <div className="cg-mb__heading">
          <h2 id={titleId} className="cg-mb__title">
            {title}
          </h2>
          {note ? <span data-m="tag" className="cg-mb__pill">{note}</span> : null}
        </div>
        <div className="cg-mb__tools" role="group" aria-label="Board controls">
          <button data-m="key" type="button" className="cg-mb__btn cg-mb__move" aria-pressed={move} onClick={() => setMove((m) => !m)}>
            {icon('M12 3v18M3 12h18M12 3 9 6m3-3 3 3M12 21l-3-3m3 3 3-3M3 12l3-3m-3 3 3 3M21 12l-3-3m3 3-3 3')}
            <span>Move board</span>
          </button>
          <span className="cg-mb__zoom">
            <button data-m="key" ref={outRef} type="button" className="cg-mb__btn cg-mb__icon-btn" aria-label="Zoom out" onClick={zoomBy(0.8)}>
              {icon('M5 12h14')}
            </button>
            <span ref={zoomTextRef} className="cg-mb__pct"><MechDrum text={String("100%")} /></span>
            <button data-m="key" ref={inRef} type="button" className="cg-mb__btn cg-mb__icon-btn" aria-label="Zoom in" onClick={zoomBy(1.25)}>
              {icon('M12 5v14M5 12h14')}
            </button>
          </span>
          <button data-m="key" type="button" className="cg-mb__btn" onClick={() => ctl.current?.reset()}>
            {icon('M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5')}
            <span>Reset view</span>
          </button>
        </div>
      </header>
      <div data-m="well" className="cg-mb__stage">
        <div
          ref={viewportRef}
          className="cg-mb__viewport"
          role="group"
          aria-roledescription="board"
          aria-labelledby={titleId}
          aria-describedby={helpId}
          aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown + - 0"
          tabIndex={0}
          data-move={move || undefined}
          onKeyDown={onKeyDown}
        >
          <ul ref={worldRef} className="cg-mb__world" style={{ width: bw, height: bh }} aria-label={n + (n === 1 ? ' card' : ' cards')}>
            {layout.items.map((item) => (
              <li data-m="flap"
                key={item.key}
                className="cg-mb__card"
                data-kind={item.kind}
                style={
                  {
                    '--x': item.x + 'px',
                    '--y': item.y + 'px',
                    '--w': item.w + 'px',
                    '--h': item.h + 'px',
                    '--r': item.r + 'deg',
                    '--tone': item.card.tone ?? 'var(--mb-strong)',
                  } as CSSProperties
                }
              >
                <CardBody item={item} />
              </li>
            ))}
          </ul>
          {n === 0 ? <p className="cg-mb__empty">{emptyText}</p> : null}
        </div>
        <svg className="cg-mb__mini" viewBox={'0 0 ' + bw + ' ' + bh} aria-hidden="true" focusable="false">
          <rect className="cg-mb__mini-board" width={bw} height={bh} />
          {layout.items.map((item) => (
            <rect key={item.key} className="cg-mb__mini-card" data-kind={item.kind} x={item.x} y={item.y} width={item.w} height={item.h} rx="8" />
          ))}
          <rect ref={miniRef} className="cg-mb__mini-view" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <p data-m={help ? 'pill' : undefined} id={helpId} className={help ? 'cg-mb__help' : 'cg-mb__sr'}>
        {help || 'Drag or use the arrow keys to move the board, + and − to zoom, 0 to reset.'}
      </p>
      <p ref={liveRef} className="cg-mb__sr" role="status" />
    </section>
  );
}
`;export{e as default};