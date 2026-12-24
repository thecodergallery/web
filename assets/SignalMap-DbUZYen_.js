var e=`import { useEffect, useRef, useImperativeHandle, useState, forwardRef, type CSSProperties } from 'react';

export interface SignalPoint {
  id: string;
  label: string;
  lat: number;
  lng: number;
  value?: string | number;
}
export interface SignalMapHandle {
  send: (from: string, to: string) => void;
  burst: (from: string) => void;
}
export interface SignalMapProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  points?: SignalPoint[];
  routes?: [string, string][];
  projection?: 'miller' | 'natural' | 'equirectangular';
  grid?: 'hex' | 'square';
  dotShape?: 'circle' | 'square';
  theme?: 'light' | 'dark' | 'auto';
  labels?: 'hover' | 'always' | 'none';
  density?: number;
  dotSize?: number;
  rate?: number;
  travel?: number;
  arcHeight?: number;
  trail?: number;
  rippleSize?: number;
  height?: number;
  ocean?: boolean;
  trace?: boolean;
  ripple?: boolean;
  markers?: boolean;
  autoplay?: boolean;
  interactive?: boolean;
  accentColor?: string;
  dotColor?: string;
  textColor?: string;
  className?: string;
  style?: CSSProperties;
}
const STYLES = \`@layer base {
  .cg-signal-map {
    position: relative;
  }
}
/* Pause button for content that moves by itself. */
[data-cg-pause][data-cg-pause] {
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 1px solid color-mix(in srgb, currentColor 34%, transparent);
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
[data-cg-pause] svg {
  width: 12px;
  height: 12px;
  fill: currentColor;
}
[data-cg-pause][data-cg-pause]:focus-visible {
  outline: 2px solid var(--cg-focus, currentColor);
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  [data-cg-pause][data-cg-pause] {
    display: none;
  }
}
\`;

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

const cities: SignalPoint[] = [
  { id: 'lon', label: 'London', lat: 51.51, lng: -0.13 },
  { id: 'nyc', label: 'New York', lat: 40.71, lng: -74.01 },
  { id: 'sao', label: 'São Paulo', lat: -23.55, lng: -46.63 },
  { id: 'lag', label: 'Lagos', lat: 6.52, lng: 3.38 },
  { id: 'nbo', label: 'Nairobi', lat: -1.29, lng: 36.82 },
  { id: 'dxb', label: 'Dubai', lat: 25.2, lng: 55.27 },
  { id: 'bom', label: 'Mumbai', lat: 19.08, lng: 72.88 },
  { id: 'sin', label: 'Singapore', lat: 1.35, lng: 103.82 },
  { id: 'tyo', label: 'Tokyo', lat: 35.68, lng: 139.69 },
  { id: 'syd', label: 'Sydney', lat: -33.87, lng: 151.21 },
  { id: 'sf', label: 'San Francisco', lat: 37.77, lng: -122.4 },
  { id: 'mex', label: 'Mexico City', lat: 19.43, lng: -99.13 },
  { id: 'par', label: 'Paris', lat: 48.86, lng: 2.35 },
  { id: 'cpt', label: 'Cape Town', lat: -33.92, lng: 18.42 },
  { id: 'sel', label: 'Seoul', lat: 37.56, lng: 126.98 },
  { id: 'scl', label: 'Santiago', lat: -33.45, lng: -70.67 },
];
/** Land mask: 120 x 60 cells of 3 degrees, one bit each, row 0 at 90° N, column 0 at 180° W. Derived from Natural Earth (public domain). */
const LAND =
  'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwL//XwAAAAAAAAAAAAAA+v//PwAfAABYAAAAAADw5OP/PwACAAH4AwwAAAA83QH+HwAAQIj/fwgAwR/r0x/8DwB4QPz///9h5f///3n8AwD++///////4P///314YID3////////4P//HzwwAMD7//////9/wMH/H3wAAMTz/////w8CAAD///wBAIT7/////wMDAAD+//8BAP7//////w8BAAD8/78CAPz//////w8AAAD8//8AAPj//////wMAAAD8/x8AAP4/7v///wkAAAD8/w8AAA7+3///fwAAAAD4/wcAAE7o////XwQAAADw/wMAAPwQ////TwcAAADg/wEAAP7/////nwAAAADgDwEAAP//7///HwAAAABADwAAgP//3///DwAAAAAADgIAwP///vj/BwAAAAAAThQAwP//f/D5AQAAAAAA+AAAwP//PXD4EAAAAAAAwAAAwP//D2DgAQAAAAAAgPgAgP//H2CAAAAAAAAAAPwAAP//H0AgIAAAAAAAAPwHAM7/DwBwDAAAAAAAAPwHAID/BwBgHwAAAAAAAP4fAID/AwBgFwEAAAAAAP7/AAD/AQDAAA4AAAAAAP7/AQD/AQCAAhwAAAAAAPz/AAD/AwAAACAAAAAAAPx/AAD/EwAAgAsAAAAAAPh/AAD/GQAA4BsAAAAAAPB/AAD/CAAA8B8AAAAAAPA/AAD+DAAA/D8AAAAAAPAPAAB+AAAA/H8AAAAAAPAPAAB+AAAA/H8AAAAAAPAHAAA8AAAA/H8AAAAAAPADAAAMAAAAGDwAAAAAAPgBAAAAAAAAADhAAAAAAHgAAAAAAAAAAABAAAAAADgAAAAAAAAAAAAwAAAAADgAAAAAAAAAAAAQAAAAABgAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAACAAAAAA+If//x8AAAAAAHAAAOj///f///8PAAAg/P8AgP////////8fAP3//x8A/P////////8HQP///wc8//////////8HAP7///////////////8P////////////////////////////////////////';
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(v, a));
const wrap = (v: number) => v;
let landBits: Uint8Array | null = null;
function isLand(lat: number, lon: number) {
  if (!landBits) {
    const s = atob(LAND);
    landBits = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) landBits[i] = s.charCodeAt(i);
  }
  const r = clamp(Math.floor((90 - lat) / 3), 0, 59);
  const c = clamp(Math.floor((wrap(lon) + 180) / 3), 0, 119);
  const i = r * 120 + c;
  return ((landBits[i >> 3] ?? 0) & (1 << (i & 7))) !== 0;
}
const rad = Math.PI / 180;
function project(lat: number, lng: number, mode: string) {
  const p = lat * rad,
    l = lng * rad;
  if (mode === 'natural') {
    const t = Math.asin((Math.sqrt(3) / 2) * Math.sin(p)),
      q = t * t;
    return [
      (2 * Math.sqrt(3) * l * Math.cos(t)) / (3 * (1.340264 - 0.243318 * q + q ** 3 * (0.006251 + 0.003796 * q))),
      t * (1.340264 - 0.081106 * q + q ** 3 * (0.000893 + 0.000421 * q)),
    ] as const;
  }
  return [l, mode === 'miller' ? 1.25 * Math.asinh(Math.tan(0.8 * p)) : p] as const;
}
const SignalMap = forwardRef<SignalMapHandle, SignalMapProps>(function SignalMap(
  {
    points = cities,
    routes,
    projection = 'miller',
    grid = 'hex',
    dotShape = 'circle',
    theme = 'auto',
    labels = 'hover',
    density = 150,
    dotSize = 0.5,
    rate = 1.2,
    travel = 1600,
    arcHeight = 0.3,
    trail = 0.32,
    rippleSize = 1,
    height,
    ocean = false,
    trace = true,
    ripple = true,
    markers = true,
    autoplay = true,
    showPause = true,
    interactive = true,
    accentColor,
    dotColor,
    textColor,
    className = '',
    style,
  },
  ref,
) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const live = useRef<HTMLSpanElement>(null);
  const [held, setHeld] = useState(false);
  const stopped = useRef(false);
  const wake = useRef(() => {});
  // Stops the signals the map sends by itself. A city you choose still sends its own.
  const toggle = () => {
    stopped.current = !held;
    setHeld(!held);
    wake.current();
  };
  const api = useRef<SignalMapHandle>({ send: () => {}, burst: () => {} });
  useImperativeHandle(ref, () => ({ send: (a, b) => api.current.send(a, b), burst: (a) => api.current.burst(a) }), []);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext('2d')!,
      base = document.createElement('canvas'),
      bg = base.getContext('2d')!;
    const media = matchMedia('(prefers-reduced-motion: reduce)'),
      scheme = matchMedia('(prefers-color-scheme: dark)');
    let w = 0,
      h = 0,
      frame = 0,
      visible = false,
      selected = -1,
      next = 0,
      ink = '',
      accent = '',
      dots: { x: number; y: number }[] = [],
      size = 1;
    let nodes: { x: number; y: number; point: SignalPoint }[] = [];
    type Flight = { a: number; b: number; time: number; ms: number };
    let flights: Flight[] = [];
    const id = (s: string) => points.findIndex((p) => p.id === s);
    const pairs = (routes ?? [])
      .map(([a, b]) => [id(a), id(b)] as const)
      .filter(([a, b]) => a >= 0 && b >= 0 && a !== b);
    function schedule() {
      if (visible && !frame) frame = requestAnimationFrame(draw);
    }
    function send(a: number, b: number, offset = 0) {
      const p = nodes[a],
        q = nodes[b];
      if (!p || !q || a === b) return;
      flights.push({
        a,
        b,
        time: performance.now() - offset,
        ms: Math.max(100, travel) * (0.7 + Math.hypot(p.x - q.x, p.y - q.y) / Math.max(w, 1)),
      });
      if (flights.length > 48) flights.shift();
      schedule();
    }
    function burst(a: number) {
      if (a < 0) return;
      if (media.matches) flights = [];
      const ends = routes
        ? pairs.filter(([i]) => i === a).map(([, j]) => j)
        : nodes.map((_, i) => i).filter((i) => i !== a);
      for (let i = 0; i < 3 && ends.length; i++) send(a, ends.splice(Math.floor(Math.random() * ends.length), 1)[0]!);
    }
    wake.current = () => {
      if (stopped.current) flights = [];
      next = 0;
      schedule();
    };
    api.current = { send: (a, b) => send(id(a), id(b)), burst: (a) => burst(id(a)) };
    function random(offset = 0) {
      if (routes) {
        const pair = pairs[Math.floor(Math.random() * pairs.length)];
        if (pair) send(pair[0], pair[1], offset);
      } else if (nodes.length > 1) {
        const i = Math.floor(Math.random() * nodes.length);
        send(i, (i + 1 + Math.floor(Math.random() * (nodes.length - 1))) % nodes.length, offset);
      }
    }
    function dot(c: CanvasRenderingContext2D, x: number, y: number, r: number, square = false) {
      if (square) c.fillRect(x - r, y - r, r * 2, r * 2);
      else {
        c.beginPath();
        c.arc(x, y, r, 0, Math.PI * 2);
        c.fill();
      }
    }
    function layout() {
      w = el.clientWidth;
      h = el.clientHeight;
      if (!w || !h) return;
      const d = Math.min(devicePixelRatio || 1, 3);
      el.width = base.width = Math.round(w * d);
      el.height = base.height = Math.round(h * d);
      bg.setTransform(d, 0, 0, d, 0, 0);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const dark = theme === 'auto' ? scheme.matches : theme === 'dark';
      accent = accentColor || getComputedStyle(el).getPropertyValue('--cg-accent').trim() || '#ff5a1f';
      ink = textColor || (dark ? '#fafafa' : '#18181b');
      const land = dotColor || (dark ? '#47474e' : '#d6d6d9');
      const edge = project(0, 180, projection)[0],
        north = project(85, 0, projection)[1],
        south = project(-60, 0, projection)[1];
      const scale = Math.min((w * 0.96) / (2 * edge), (h * 0.88) / (north - south)),
        top = (h - scale * (north - south)) * 0.58;
      nodes = points.map((point) => {
        const [x, y] = project(point.lat, point.lng, projection);
        return { point, x: w / 2 + scale * x, y: top + (north - y) * scale };
      });
      const step = Math.max(3, (2 * edge * scale) / Math.max(12, density));
      size = (step * Math.max(0.05, dotSize)) / 2;
      dots = [];
      for (
        let row = 0, y = top;
        y < h && y <= top + scale * (north - south);
        row++, y += step * (grid === 'hex' ? 0.866 : 1)
      ) {
        let low = -60,
          high = 85;
        for (let k = 0; k < 14; k++) {
          const mid = (low + high) / 2;
          if (project(mid, 0, projection)[1] < north - (y - top) / scale) low = mid;
          else high = mid;
        }
        const radius = project(low, 180, projection)[0] * scale;
        for (
          let x = w / 2 - Math.floor((edge * scale) / step) * step + (grid === 'hex' && row % 2 ? step / 2 : 0);
          x < w;
          x += step
        ) {
          if (Math.abs(x - w / 2) > radius) continue;
          const on = isLand(low, ((x - w / 2) * 180) / radius);
          if (!on && !ocean) continue;
          bg.globalAlpha = on ? 1 : 0.2;
          bg.fillStyle = land;
          dot(bg, x, y, size, dotShape === 'square');
          if (on) dots.push({ x, y });
        }
      }
      flights = [];
      if (autoplay && !stopped.current && rate > 0) {
        random(540);
        random(980);
      }
      next = performance.now() + 1000 / Math.max(0.01, rate);
      schedule();
    }
    function draw(now: number) {
      frame = 0;
      if (!visible || !w || !h) return;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(base, 0, 0, w, h);
      ctx.fillStyle = ctx.strokeStyle = accent;
      if (autoplay && !stopped.current && !media.matches && rate > 0 && now >= next) {
        random();
        next = now + 1000 / rate;
      }
      flights = flights.filter((f) => media.matches || now < f.time + f.ms + 800);
      for (const f of flights) {
        const a = nodes[f.a]!,
          b = nodes[f.b]!,
          elapsed = now - f.time,
          t = media.matches ? 0.7 : Math.min(1, Math.max(0, elapsed / f.ms));
        const rise = Math.min(Math.hypot(a.x - b.x, a.y - b.y) * arcHeight, Math.min(a.y, b.y) - 3);
        const at = (u: number) => [a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u - 4 * rise * u * (1 - u)] as const;
        ctx.lineWidth = 1;
        if (trace) {
          ctx.globalAlpha = 0.24 * (1 - Math.max(0, elapsed - f.ms) / 800);
          if (media.matches) ctx.globalAlpha = 0.3;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 - 2 * rise, b.x, b.y);
          ctx.stroke();
        }
        if (t < 1) {
          ctx.lineWidth = 2;
          for (let i = 0; i < 24; i++) {
            ctx.globalAlpha = (i + 1) / 24;
            ctx.beginPath();
            ctx.moveTo(...at(Math.max(0, t - trail * (1 - i / 24))));
            ctx.lineTo(...at(Math.max(0, t - trail * (1 - (i + 1) / 24))));
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
          dot(ctx, ...at(t), 2.7);
        } else if (ripple) {
          const k = (elapsed - f.ms) / 800;
          for (const p of dots) {
            const delta = Math.abs(Math.hypot(p.x - b.x, p.y - b.y) - k * rippleSize * w * 0.065);
            if (delta < 6) {
              ctx.globalAlpha = (1 - k) * (1 - delta / 6);
              dot(ctx, p.x, p.y, size * 1.35, dotShape === 'square');
            }
          }
        }
      }
      ctx.globalAlpha = 1;
      ctx.font = '500 12px system-ui';
      // The chosen point is labelled first. A label that would cover another one moves below its point, or stays away.
      const taken: { x: number; y: number; width: number }[] = [];
      const inOrder = [...nodes.entries()].sort((a, b) => Number(b[0] === selected) - Number(a[0] === selected));
      for (const [i, p] of inOrder) {
        ctx.fillStyle = accent;
        if (markers || selected === i) dot(ctx, p.x, p.y, i === selected ? 5 : 3);
        if (labels === 'always' || (labels === 'hover' && selected === i)) {
          const label = p.point.label + (p.point.value != null ? ' · ' + p.point.value : '');
          const width = ctx.measureText(label).width;
          const x = Math.max(4, Math.min(w - width - 4, p.x - width / 2)),
            free = (top: number) => taken.every((t) => Math.abs(t.y - top) > 15 || x > t.x + t.width + 6 || x + width + 6 < t.x),
            above = Math.max(13, p.y - 10),
            y = free(above) ? above : p.y + 20;
          if (!free(y) || y > h - 3) continue;
          taken.push({ x, y, width });
          ctx.fillStyle = ink;
          ctx.fillText(label, x, y);
        }
      }
      if (!media.matches && (flights.length || (autoplay && !stopped.current && rate > 0 && nodes.length > 1))) schedule();
    }
    function say() {
      const p = nodes[selected]?.point;
      if (live.current) live.current.textContent = p ? p.label + (p.value != null ? ', ' + p.value : '') : '';
    }
    function pick(e: PointerEvent) {
      const r = el.getBoundingClientRect();
      let best = 18;
      selected = -1;
      nodes.forEach((p, i) => {
        const d = Math.hypot(p.x - e.clientX + r.left, p.y - e.clientY + r.top);
        if (d < best) {
          best = d;
          selected = i;
        }
      });
      el.style.cursor = selected < 0 ? 'default' : 'pointer';
      schedule();
    }
    function click(e: PointerEvent) {
      pick(e);
      burst(selected);
    }
    function leave() {
      selected = -1;
      schedule();
    }
    function key(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        burst(Math.max(0, selected));
      } else if (e.key === 'Escape') leave();
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selected = (selected + (e.key === 'ArrowRight' ? 1 : -1) + nodes.length) % nodes.length;
        say();
        schedule();
      }
    }
    const ro = new ResizeObserver(layout),
      io = new IntersectionObserver(([entry]) => {
        visible = !!entry?.isIntersecting;
        schedule();
      });
    ro.observe(el);
    io.observe(el);
    layout();
    scheme.addEventListener('change', layout);
    media.addEventListener('change', layout);
    if (interactive) {
      el.addEventListener('pointermove', pick);
      el.addEventListener('pointerdown', click);
      el.addEventListener('pointerleave', leave);
      el.addEventListener('keydown', key);
      el.addEventListener('blur', leave);
    }
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
      scheme.removeEventListener('change', layout);
      media.removeEventListener('change', layout);
      el.removeEventListener('pointermove', pick);
      el.removeEventListener('pointerdown', click);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('keydown', key);
      el.removeEventListener('blur', leave);
      el.style.cursor = '';
    };
  }, [
    points,
    routes,
    projection,
    grid,
    dotShape,
    theme,
    labels,
    density,
    dotSize,
    rate,
    travel,
    arcHeight,
    trail,
    rippleSize,
    ocean,
    trace,
    ripple,
    markers,
    autoplay,
    interactive,
    accentColor,
    dotColor,
    textColor,
  ]);
  return (
    <div className={'cg-signal-map w-full min-w-0 ' + className} style={{ aspectRatio: projection === 'miller' ? '2 / 1' : '2.2 / 1', height, ...style }}>
      <style>{STYLES}</style>
    <canvas
      ref={canvas}
      className="block h-full w-full touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      role={interactive ? 'application' : 'img'}
      tabIndex={interactive ? 0 : undefined}
      aria-label={
        'World signal map. ' +
        (interactive ? 'Use left and right arrows to choose a city, Enter to send. ' : '') +
        points.map((p) => p.label).join(', ')
      }
    />
    {interactive && <span ref={live} role="status" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }} />}
    {showPause && autoplay && rate > 0 && points.length > 1 && (
      <PauseButton held={held} onToggle={toggle} style={{ position: 'absolute', right: 8, bottom: 8 }} />
    )}
    </div>
  );
});
export default SignalMap;
`;export{e as default};