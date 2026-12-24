var e=`import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from 'react';

// Scoped styles, container queries and motion.
const styles = \`/* Flip-dot Weather: CoderGallery Mechanical. A board of discs that turn over to draw the weather. */
.flip-dot-weather-tw {
  /* Mechanical tokens: the same block opens every Mechanical component (docs/DESIGN_SYSTEM.md). */
  --m-accent: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-bg: var(--cg-bg, #0b0b0c);
  --m-fg: var(--cg-fg, #f4f4f5);
  --m-muted: var(--cg-muted, #a3a3ab);
  --m-line: var(--cg-border, #2f2f35);
  --m-key: var(--cg-card, #232328);
  --m-key-fg: var(--cg-card-fg, var(--m-fg));
  --m-edge: color-mix(in oklab, var(--m-key), #000 72%);
  --m-well: color-mix(in oklab, var(--m-bg), #000 45%);
  --m-knob: color-mix(in oklab, var(--m-key), var(--m-fg) 38%);
  --m-down: color-mix(in oklab, var(--m-accent), #000 48%);
  --m-r1: 6px;
  --m-r2: 10px;
  --m-r3: 16px;
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
  --m-roll: cubic-bezier(0.2, 1.12, 0.3, 1);
  --m-glide: cubic-bezier(0.2, 0.8, 0.2, 1);
  --m-body: var(--cg-font-body, "Geist Variable", Geist, ui-sans-serif, system-ui, sans-serif);
  --m-display: var(--cg-font-display, var(--m-body));
  --m-mono: var(--cg-font-mono, "Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace);
  container-type: inline-size;
  width: 100%;
  box-sizing: border-box;
  /* Section spacing only when it spans the page. In a column or grid the parent sets the gaps, so this is 0. */
  --m-wide: calc((100% - 100vw + 20px) * 999);
  padding: var(--cg-section-y, clamp(0px, var(--m-wide), clamp(64px, 9cqi, 120px)))
    var(--cg-section-x, clamp(0px, var(--m-wide), clamp(20px, 5cqi, 56px)));
  color: var(--m-fg);
  font: 400 16px/1.5 var(--m-body);
  text-align: left;
  &[data-theme="light"] {
    --m-bg: var(--cg-bg, #f0f0ef);
    --m-fg: var(--cg-fg, #101011);
    --m-muted: var(--cg-muted, #57575c);
    --m-line: var(--cg-border, #d2d2d1);
    --m-key: var(--cg-card, #ffffff);
    --m-edge: color-mix(in oklab, var(--m-key), #000 30%);
    --m-well: color-mix(in oklab, var(--m-bg), #000 9%);
    --m-knob: var(--m-key);
  }
  & * {
    box-sizing: border-box;
  }
  & :is(h2, h3, h4, p, ul, ol, dl, dd, fieldset, legend) {
    margin: 0;
    padding: 0;
    border: 0;
    list-style: none;
  }
  & :is(button, input, textarea) {
    font: inherit;
    color: inherit;
  }
  & button {
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  & :is(a, button, input, textarea, [tabindex="0"]):focus-visible,
  & [data-m~="key"]:has(> input:focus-visible) {
    outline: 3px solid var(--cg-focus, var(--m-fg));
    outline-offset: 3px;
  }
  & [data-sr] {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  & [data-panel] {
    position: relative;
    margin-inline: auto;
    padding: clamp(18px, 4cqi, 32px);
    border: 1px solid var(--m-line);
    border-radius: var(--m-r3);
    background: color-mix(in oklab, var(--m-bg), var(--m-key) 45%);
    box-shadow: 0 8px 0 var(--m-edge);
  }
  & [data-head] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 24px;
    margin-bottom: clamp(18px, 3.4cqi, 28px);
  }
  & [data-head] h2 {
    font: 600 clamp(20px, 3.4cqi, 26px) / 1.15 var(--m-display);
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  & [data-head] p {
    margin-top: 4px;
    color: var(--m-muted);
    font-size: 15px;
  }
  & [data-m~="key"] {
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-key);
    color: var(--m-key-fg);
    box-shadow: 0 4px 0 var(--m-edge);
    transition:
      translate 0.18s var(--m-snap),
      box-shadow 0.18s var(--m-snap),
      background-color 0.18s,
      color 0.18s;
  }
  & [data-m~="key"]:active {
    box-shadow: 0 1px 0 var(--m-edge);
    translate: 0 3px;
  }
  & [data-m~="key"]:is([data-on], [aria-pressed="true"], :has(> input:checked)) {
    border-color: var(--m-accent);
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 1px 0 var(--m-down);
    translate: 0 3px;
  }
  & [data-m~="key"]:is(:disabled, [aria-disabled="true"]) {
    color: var(--m-muted);
    box-shadow: 0 1px 0 var(--m-edge);
    translate: 0 3px;
    cursor: default;
  }
  & [data-m~="action"] {
    min-height: 44px;
    padding: 8px 18px;
    font-weight: 600;
  }
  & [data-m~="main"]:not(:disabled) {
    border-color: var(--m-accent);
    background: var(--m-accent);
    color: var(--m-on);
    box-shadow: 0 4px 0 var(--m-down);
  }
  & [data-m~="main"]:not(:disabled):active,
  & [data-m~="main"][data-down] {
    box-shadow: 0 1px 0 var(--m-down);
    translate: 0 3px;
  }
  & [data-m~="lever"] {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 44px;
    padding: 0;
    border: 0;
    border-radius: var(--m-r2);
    background: none;
    color: var(--m-muted);
    font-weight: 550;
  }
  & [data-m~="slot"] {
    position: relative;
    flex: none;
    width: 58px;
    height: 34px;
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: var(--m-well);
    box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.2);
  }
  & [data-m~="knob"] {
    position: absolute;
    top: 4px;
    left: 4px;
    width: 23px;
    height: 21px;
    border-radius: var(--m-r1);
    background: var(--m-accent);
    box-shadow: 0 3px 0 var(--m-down);
    transition: transform 0.28s var(--m-snap);
  }
  & [aria-checked="true"] [data-m~="knob"] {
    transform: translateX(25px);
  }
  & [data-m~="lever"] [data-now] {
    color: var(--m-fg);
  }
  & [data-drum] {
    display: inline-flex;
    align-items: center;
    gap: 0.05em;
    font-family: var(--m-mono);
    line-height: 1.25;
    letter-spacing: 0;
    white-space: pre;
  }
  & [data-drum-col] {
    display: inline-block;
    width: 0.78em;
    height: 1.25em;
    overflow: hidden;
    border-radius: min(var(--m-r1), 0.14em);
    background: #0c0c0e;
    color: #fff;
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.09);
  }
  & [data-drum-wheel] {
    display: block;
    transform: translateY(calc(-1.25em * (var(--d) + 1)));
    transition: transform 0.7s var(--m-roll) calc(var(--i) * 45ms);
  }
  & [data-drum-wheel] > span {
    display: block;
    height: 1.25em;
    text-align: center;
  }
  & [data-panel] {
    max-width: 640px;
  }
  & [data-head] {
    margin-bottom: 18px;
  }
  & .fw-board {
    padding: 10px;
    border: 1px solid var(--m-line);
    border-radius: var(--m-r2);
    background: #08080a;
    box-shadow: inset 0 2px 6px #000;
  }
  /* The border colour is only a way to hand the dark side of the discs to the canvas. */
  & canvas {
    display: block;
    width: 100%;
    aspect-ratio: 54 / 20;
    border: 0 solid #1d1d21;
    color: var(--m-accent);
  }
  & .fw-now {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 14px 28px;
    margin-top: 20px;
  }
  & .fw-temp {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 56px;
    font-weight: 500;
  }
  & .fw-temp > span:last-child {
    font: 500 28px var(--m-mono);
  }
  & dl {
    display: flex;
    gap: 24px;
  }
  & dt {
    color: var(--m-muted);
    font-size: 15px;
  }
  & dd {
    font: 500 17px var(--m-mono);
    white-space: nowrap;
  }
  & .fw-hours {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(84px, 1fr));
    gap: 12px 10px;
    margin-top: 24px;
  }
  & .fw-hours label {
    display: grid;
    justify-items: center;
    min-height: 60px;
    padding: 8px 6px;
    cursor: pointer;
    font-size: 15px;
    -webkit-tap-highlight-color: transparent;
  }
  & .fw-hours input {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    opacity: 0;
  }
  & .fw-hours b {
    font: 600 17px/1.3 var(--m-mono);
  }
  @media (hover: hover) {
    & [data-m~="key"]:not([data-on], [data-m~="main"], [aria-pressed="true"], :disabled, :has(> input:checked)):hover {
      background: color-mix(in oklab, var(--m-key), var(--m-key-fg) 9%);
    }
  }
  @container (max-width: 480px) {
    & dl {
      justify-content: space-between;
      width: 100%;
      gap: 12px;
    }
    & .fw-hours {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & *,
    & *::before,
    & *::after {
      animation: none !important;
      transition: none !important;
    }
  }
  @media (forced-colors: active) {
    & [data-m~="key"]:is([data-on], [aria-pressed="true"], :has(> input:checked)) {
      outline: 3px solid Highlight;
    }
    & :is([data-m~="lamp"][data-lit], [data-m~="knob"]) {
      forced-color-adjust: none;
      background: Highlight;
    }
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
}\`;

export type FlipDotScene = 'sun' | 'night' | 'partly' | 'cloud' | 'rain' | 'storm' | 'snow' | 'fog' | 'wind';

export interface WeatherHour {
  time: string;
  /** Always in Celsius. */
  temp: number;
  scene: FlipDotScene;
  /** Words for the weather, such as Light rain. */
  label?: string;
}

const LABELS: Record<FlipDotScene, string> = {
  sun: 'Clear',
  night: 'Clear night',
  partly: 'Some cloud',
  cloud: 'Cloudy',
  rain: 'Rain',
  storm: 'Thunder',
  snow: 'Snow',
  fog: 'Fog',
  wind: 'Windy',
};
const COLS = 54;
const ROWS = 20;
const noise = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
const mod = (n: number, m: number) => ((n % m) + m) % m;
const inDisc = (x: number, y: number, cx: number, cy: number, r: number) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
const inCloud = (x: number, y: number, cx: number, cy: number) =>
  y <= cy + 3 &&
  (inDisc(x, y, cx, cy - 2, 4.6) ||
    inDisc(x, y, cx - 5.5, cy, 3.4) ||
    inDisc(x, y, cx + 5.5, cy, 3.8) ||
    (Math.abs(x - cx) < 6 && y > cy));
const inSun = (x: number, y: number, cx: number, cy: number, r: number, t: number) => {
  if (inDisc(x, y, cx, cy, r)) return true;
  const d = Math.hypot(x - cx, y - cy);
  if (d < r + 1.6 || d > r + 4.2) return false;
  const turn = (Math.atan2(y - cy, x - cx) / (Math.PI * 2)) * 8 + t / 10;
  return Math.abs(turn - Math.round(turn)) < 0.17;
};
const BOLT = ['..##', '.##.', '####', '..#.', '.#..', '#...'];

// Is this dot flipped to its bright side at step t? Every scene is a rule, so there are no images.
function isLit(scene: FlipDotScene, x: number, y: number, t: number): boolean {
  const mid = COLS / 2;
  const drift = Math.sin(t / 26) * 4;
  if (scene === 'sun') return inSun(x, y, mid, 9.5, 4.6, t);
  if (scene === 'night') {
    if (inDisc(x, y, mid, 9.5, 6.4)) return !inDisc(x, y, mid + 3.6, 7.6, 5.6);
    const star = noise(x * 31 + y * 7);
    return star > 0.975 && noise(star * 99 + Math.floor(t / 9 + star * 20)) > 0.3;
  }
  if (scene === 'fog') {
    if (y % 4 > 1) return false;
    const band = Math.floor(y / 4);
    return mod(x + t * (band % 2 ? 0.4 : -0.3) + band * 11, 26) < 17 + (band % 3) * 2;
  }
  if (scene === 'wind') {
    const band = Math.floor((y - 2) / 4);
    if (y < 2 || (y - 2) % 4 !== 0) return false;
    return mod(x - t * (0.9 + (band % 3) * 0.35) + band * 17, 40) < 13 + (band % 2) * 9;
  }
  const cloudX = mid + drift + (scene === 'partly' ? 4 : 0);
  const cloudY = scene === 'cloud' || scene === 'partly' ? 11 : 6;
  if (inCloud(x, y, cloudX, cloudY)) return true;
  if (scene === 'partly') {
    // A one-dot gap keeps the cloud readable in front of the sun.
    if (
      inCloud(x - 1, y, cloudX, cloudY) ||
      inCloud(x + 1, y, cloudX, cloudY) ||
      inCloud(x, y + 1, cloudX, cloudY) ||
      inCloud(x + 1, y + 1, cloudX, cloudY)
    )
      return false;
    return inSun(x, y, mid - 5, 7, 4, t);
  }
  if (scene === 'cloud') {
    const far = mid - 17 - drift;
    return inCloud(x, y + 5, far, 11) && !inCloud(x + 1, y, cloudX, cloudY);
  }
  if (y < cloudY + 5) return false;
  if (scene === 'storm') {
    if (t % 22 < 7) {
      const row = BOLT[y - cloudY - 5];
      if (row?.[Math.round(x - cloudX) + 2] === '#') return true;
    }
  }
  if (Math.abs(x - cloudX) > 10) return false;
  if (scene === 'snow') {
    // Every flake keeps its own column and steps from side to side as it falls.
    const fall = y - Math.floor(t / 3);
    const lane = x - mod(fall, 2);
    return lane % 3 === 0 && mod(y - Math.floor(t / 3) + Math.floor(noise(lane + 3) * 97), 6) === 0;
  }
  return x % 2 === 0 && mod(y - t + Math.floor(noise(x) * 9), 7) < 2;
}

const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

// Digits roll in their own windows. Screen readers get the plain text.
function MechDrum({ text }: { text: string }) {
  return (
    <span data-drum="">
      <span data-sr="">{text}</span>
      {Array.from(text).map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={i - text.length} data-drum-col="" aria-hidden="true">
            <span data-drum-wheel="" style={{ '--d': Number(c), '--i': i } as CSSProperties}>
              {WHEEL.map((d, k) => (
                <span key={k}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i - text.length} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

// True while the component is on screen, in a visible tab, and motion is welcome.
function useRunning(ref: RefObject<HTMLElement | null>, paused: boolean) {
  const [live, setLive] = useState(false);
  useEffect(() => {
    if (paused || !ref.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let seen = false;
    const update = () => setLive(seen && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      seen = !!entry?.isIntersecting;
      update();
    });
    io.observe(ref.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
      setLive(false);
    };
  }, [ref, paused]);
  return live;
}

export interface FlipDotWeatherProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  place?: string;
  /** The hours to choose from: { time, temp in Celsius, scene, label }. */
  hours?: WeatherHour[];
  /** Hour that shows first. */
  defaultHour?: number;
  onHourChange?: (index: number) => void;
  defaultUnit?: 'C' | 'F';
  /** Up to three small readings. */
  readings?: { label: string; value: string }[];
  /** 1 is ten steps a second. */
  speed?: number;
  paused?: boolean;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent for what is on or selected. Text on it turns black or white by itself. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

// The weather on a flip-dot board, like the signs on old buses. Every dot is a disc that turns over.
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

export default function FlipDotWeather({
  place = 'Harbour Street',
  hours = [
    { time: 'Now', temp: 18, scene: 'partly' },
    { time: '12:00', temp: 21, scene: 'sun' },
    { time: '15:00', temp: 19, scene: 'rain', label: 'Light rain' },
    { time: '18:00', temp: 16, scene: 'storm' },
    { time: '21:00', temp: 11, scene: 'night' },
  ],
  defaultHour = 0,
  onHourChange,
  defaultUnit = 'C',
  readings = [
    { label: 'Wind', value: '14 km/h' },
    { label: 'Humidity', value: '61%' },
    { label: 'UV', value: '3' },
  ],
  speed = 1,
  paused = false,
  theme = 'dark',
  accent = '#FF5A1F',
  id,
  className = '',
  showPause = true,
}: FlipDotWeatherProps) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const group = useId();
  const [at, setAt] = useState(defaultHour);
  const [unit, setUnit] = useState(defaultUnit);
  const [held, setHeld] = useState(false);
  const running = useRunning(root, paused || held);
  const hour = hours[Math.min(at, hours.length - 1)];
  const scene = hour?.scene ?? 'cloud';
  // How far each disc has turned: 0 shows the dark side, 1 the bright side.
  const discs = useRef(new Float32Array(COLS * ROWS));
  const clock = useRef(0);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    let frame = 0;
    let last = 0;
    let sweep = 0;
    let bright = '';
    let dark = '';
    const paint = () => {
      const cell = el.width / COLS;
      ctx.clearRect(0, 0, el.width, el.height);
      for (let i = 0; i < discs.current.length; i++) {
        const turn = discs.current[i] ?? 0;
        // A turning disc looks narrower, then shows its other side.
        const width = Math.max(0.12, Math.abs(Math.cos(turn * Math.PI)));
        ctx.fillStyle = turn > 0.5 ? bright : dark;
        ctx.beginPath();
        ctx.ellipse(
          ((i % COLS) + 0.5) * cell,
          (Math.floor(i / COLS) + 0.5) * cell,
          cell * 0.42 * width,
          cell * 0.42,
          Math.PI / 4,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
    };
    const settle = () => {
      for (let i = 0; i < discs.current.length; i++)
        discs.current[i] = isLit(scene, i % COLS, Math.floor(i / COLS), Math.floor(clock.current)) ? 1 : 0;
    };
    const resize = () => {
      const width = Math.round(el.clientWidth * Math.min(2, devicePixelRatio || 1));
      if (!width) return;
      el.width = width;
      el.height = Math.round((width / COLS) * ROWS);
      const style = getComputedStyle(el);
      bright = style.color;
      dark = style.borderTopColor;
      if (!running) settle();
      paint();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    const loop = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
      last = now;
      clock.current += dt * 10 * speed;
      // A new picture sweeps in from the left.
      sweep += dt * 110;
      const step = Math.floor(clock.current);
      for (let i = 0; i < discs.current.length; i++) {
        const x = i % COLS;
        if (x > sweep) continue;
        const goal = isLit(scene, x, Math.floor(i / COLS), step) ? 1 : 0;
        const turn = discs.current[i] ?? 0;
        discs.current[i] = goal > turn ? Math.min(1, turn + dt * 9) : Math.max(0, turn - dt * 9);
      }
      paint();
      frame = requestAnimationFrame(loop);
    };
    if (running) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [running, scene, speed, theme, accent]);

  const show = (celsius: number) => Math.round(unit === 'C' ? celsius : celsius * 1.8 + 32);
  const words = hour?.label ?? LABELS[scene];
  return (
    <section data-mech="flip-dot-weather" id={id}
      ref={root}
      className={\`flip-dot-weather-tw \${className}\`}
      data-theme={theme}
      aria-label={\`Weather for \${place}\`}
      style={{ '--m-accent-prop': accent } as CSSProperties}
    >
      <style>{styles}</style>
      <div data-panel="" data-m="pane">
        <div data-head="">
          <div>
            <h2>{place}</h2>
            <p role="status">{words}</p>
          </div>
          {showPause && !paused && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ marginLeft: 'auto' }} />}
          <button
            type="button"
            role="switch"
            data-m="lever"
            aria-checked={unit === 'F'}
            aria-label="Fahrenheit"
            onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
          >
            <span data-now={unit === 'C' || undefined}>°C</span>
            <span data-m="slot">
              <span data-m="knob" />
            </span>
            <span data-now={unit === 'F' || undefined}>°F</span>
          </button>
        </div>
        <div className="fw-board">
          <canvas ref={canvas} role="img" aria-label={\`\${words} on a flip-dot board\`} />
        </div>
        {hour && (
          <div className="fw-now">
            <p className="fw-temp">
              <MechDrum text={String(show(hour.temp))} />
              <span>°{unit}</span>
            </p>
            {!!readings.length && (
              <dl>
                {readings.slice(0, 3).map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
        {hours.length > 1 && (
          <div className="fw-hours" role="radiogroup" aria-label="Hour">
            {hours.map((h, i) => (
              <label key={h.time} data-m="key">
                <input
                  type="radio"
                  name={group}
                  checked={i === at}
                  onChange={() => {
                    setAt(i);
                    onHourChange?.(i);
                  }}
                />
                <span>{h.time}</span>
                <b>{show(h.temp)}°</b>
              </label>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
`;export{e as default};