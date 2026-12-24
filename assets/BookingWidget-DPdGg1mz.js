var e=`import { useRef, useEffect, useMemo, useState, type CSSProperties } from 'react';
import './BookingWidget.css';

export interface Service {
  name: string;
  /** Length, such as 45 min. */
  duration?: string;
  /** Price as shown, such as $120. */
  price?: string;
}

export interface Booking {
  service: Service;
  date: Date;
  time: string;
}

/**
 * BookingWidget — an appointment booking section for dentists, salons,
 * clinics and restaurants. Pick a service, a day on the calendar and a free
 * time; the times slide in, and booking draws a tick and shows a summary.
 * Closed days and past days are greyed out. Sizes itself to its own width.
 * Dark or light theme. Zero dependencies.
 */
export interface BookingWidgetProps {
  /** Shows the pause button. Keep it on, or offer your own: people must be able to stop motion that runs by itself. */
  showPause?: boolean;
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** What people can book: { name, duration?, price? }. */
  services?: Service[];
  /** Times offered each open day, in the order shown. */
  times?: string[];
  /** Days of the week you are closed: 0 is Sunday, 6 is Saturday. */
  closedDays?: number[];
  /** How many days ahead people can book. */
  daysAhead?: number;
  /** Return true when a time is already taken. By default a few times look taken, for the demo. */
  isTaken?: (date: Date, time: string) => boolean;
  /** Small line under the services, such as your cancellation policy. Empty hides it. */
  note?: string;
  buttonLabel?: string;
  /** Gets the booking. Throw to show an error. Without it the form only pretends. */
  onBook?: (booking: Booking) => void | Promise<void>;
  /** Locale for month and day names. */
  locale?: string;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for the selected day, times and button. */
  decoration?: 'default' | 'none';
  accent?: string;
  mode?: 'arc' | 'ring';
  secondary?: string;
  ticks?: number;
  speed?: number;
  intensity?: number;
  response?: number;
  glow?: number;
  grain?: number;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const iso = (d: Date) =>
  \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`;
const demoTaken = (d: Date, t: string) => {
  let h = d.getDate() * 31 + d.getMonth() * 7;
  for (const c of t) h = (h * 33 + c.charCodeAt(0)) % 9973;
  return h % 3 === 0;
};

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

export default function BookingWidget({
  eyebrow = 'Book online',
  title = 'Book a visit.',
  text = 'Select a service, date and time.',
  services = [
    { name: 'Check-up and clean', duration: '45 min', price: '$120' },
    { name: 'Teeth whitening', duration: '60 min', price: '$350' },
    { name: 'Emergency visit', duration: '30 min', price: '$90' },
    { name: 'Child check-up', duration: '30 min', price: '$70' },
  ],
  times = ['9:00 AM', '9:45 AM', '10:30 AM', '11:15 AM', '1:00 PM', '1:45 PM', '2:30 PM', '3:15 PM', '4:00 PM'],
  closedDays = [0],
  daysAhead = 60,
  isTaken = demoTaken,
  note = 'Free to cancel up to 24 hours before.',
  buttonLabel = 'Book appointment',
  onBook,
  locale = 'en-US',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  mode = 'arc',
  secondary = '#ffb37a',
  ticks = 72,
  speed = 1,
  intensity = 1,
  response = 1,
  glow = 0.6,
  grain = 0.25,
  id,
  className = '',
  showPause = true,
}: BookingWidgetProps) {
  // Dates depend on the visitor's clock, so the calendar fills in after the page loads.
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState({ y: 2000, m: 0 });
  const [service, setService] = useState(0);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  // The form is replaced by this message, so the keyboard position moves here instead of getting lost.
  const boxRef = useRef<HTMLElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === 'done' && (!document.activeElement || document.activeElement === document.body)) doneRef.current?.focus({ preventScroll: true });
  }, [status]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      setToday(now);
      setView({ y: now.getFullYear(), m: now.getMonth() });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const cells = useMemo(() => {
    if (!today) return Array.from({ length: 42 }, () => null);
    const first = new Date(view.y, view.m, 1);
    const offset = (first.getDay() + 6) % 7; // weeks start on Monday
    const last = new Date(today);
    last.setDate(last.getDate() + daysAhead);
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(view.y, view.m, 1 - offset + i);
      const inMonth = d.getMonth() === view.m;
      const open = d >= today && d <= last && !closedDays.includes(d.getDay());
      return { d, key: iso(d), inMonth, open, isToday: iso(d) === iso(today) };
    });
  }, [today, view, closedDays, daysAhead]);

  const picked = day ? (cells.find((c) => c?.key === day)?.d ?? new Date(\`\${day}T00:00:00\`)) : null;
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(locale, o);
  const monthLabel = today ? fmt(new Date(view.y, view.m, 1), { month: 'long', year: 'numeric' }) : '';
  const weekdays = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' })),
    [locale],
  );
  const canBack = today ? view.y > today.getFullYear() || view.m > today.getMonth() : false;
  const lastDay = today ? new Date(today.getTime() + daysAhead * 864e5) : null;
  const canNext = lastDay
    ? view.y < lastDay.getFullYear() || (view.y === lastDay.getFullYear() && view.m < lastDay.getMonth())
    : false;
  const move = (by: number) =>
    setView((v) => ({ y: v.y + Math.floor((v.m + by) / 12), m: (((v.m + by) % 12) + 12) % 12 }));

  const pending = useRef(0);
  useEffect(() => () => window.clearTimeout(pending.current), []);
  const book = async () => {
    if (!picked || !time || isTaken(picked, time) || status === 'sending') return;
    setStatus('sending');
    try {
      const booking = { service: services[service]!, date: picked, time };
      if (onBook) await onBook(booking);
      else await new Promise((r) => (pending.current = window.setTimeout(r, 900)));
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setDay(null);
    setTime(null);
    setStatus('idle');
    requestAnimationFrame(() => boxRef.current?.querySelector<HTMLElement>('.booking-widget__card button:not(:disabled)')?.focus());
  };

  const s = services[service]!;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [held, setHeld] = useState(false);
  const hold = useRef(false);
  const nudge = useRef<(() => void) | null>(null);
  useEffect(() => {
    hold.current = held;
    nudge.current?.();
  }, [held]);
  const preview = picked ?? cells.find((c) => c?.open && c.inMonth && times.some((t) => !isTaken(c.d, t)))?.d;
  const available = times.map((t) => !!preview && !isTaken(preview, t));
  const previewLabel = preview ? fmt(preview, { weekday: 'short', month: 'short', day: 'numeric' }) : 'Choose a date';
  const flags = available.map(Number).join('');
  const [focusSlot, setFocusSlot] = useState(-1);
  const selected = time ? times.indexOf(time) : -1;
  const active =
    focusSlot >= 0 && available[focusSlot] ? focusSlot : selected >= 0 ? selected : available.indexOf(true);
  const count = times.length;
  const sweep = mode === 'ring' ? Math.PI * 2 : Math.PI * 1.5;
  const stepAngle = sweep / Math.max(1, count);
  const start = -Math.PI / 2 - sweep / 2;
  const labels = JSON.stringify(times);
  const needle = useRef({ angle: 0, v: 0 });
  const locked = status === 'sending' || status === 'done';
  const locate = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - box.left) / box.width - 0.5,
      dy = (e.clientY - box.top) / box.height - 0.5;
    if (Math.hypot(dx, dy) > 0.47 || Math.hypot(dx, dy) < 0.25 || locked) return -1;
    const angle = (Math.atan2(dy, dx) - start + Math.PI * 2) % (Math.PI * 2);
    const index = Math.floor(angle / stepAngle);
    return available[index] ? index : -1;
  };

  useEffect(() => {
    const canvas = canvasRef.current,
      ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false,
      frame = 0,
      last = 0,
      clock = 0,
      x = 0,
      y = 0,
      px = 0,
      py = 0;
    const host = canvas.parentElement!;
    const noise = document.createElement('canvas');
    noise.width = noise.height = 128;
    const nc = noise.getContext('2d')!;
    for (let j = 0; j < 6000; j++) {
      nc.fillStyle = j % 2 ? 'white' : 'black';
      nc.fillRect(Math.random() * 128, Math.random() * 128, 1, 1);
    }
    const pattern = ctx.createPattern(noise, 'repeat');
    const paint = (now: number) => {
      frame = 0;
      if (!visible) return;
      const still = motion.matches,
        dt = Math.min(2, (now - last) * 0.06);
      last = now;
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        d = Math.min(2, devicePixelRatio);
      if (w && h) {
        if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
          canvas.width = Math.round(w * d);
          canvas.height = Math.round(h * d);
        }
        ctx.setTransform(d, 0, 0, d, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        clock = still ? 0 : hold.current ? clock : clock + dt * 0.016 * speed;
        x = still ? 0 : x + (px - x) * 0.09 * dt;
        y = still ? 0 : y + (py - y) * 0.09 * dt;
        const tint = getComputedStyle(canvas).color;

        const r = w * 0.405;
        ctx.translate(w / 2, h / 2);
        const dark = theme === 'dark';
        const ink = dark ? '#e0fff9' : '#123733';
        const disk = ctx.createRadialGradient(-r * 0.35, -r * 0.52, 0, 0, 0, r * 1.18);
        disk.addColorStop(0, '#244a4d');
        disk.addColorStop(0.76, '#0a2024');
        disk.addColorStop(0.9, '#112e33');
        disk.addColorStop(1, '#071619');
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.15, 0, 7);
        ctx.fillStyle = disk;
        ctx.shadowColor = decoration === 'none' ? 'transparent' : tint;
        ctx.shadowBlur = glow * 36;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = ink;
        ctx.globalAlpha = 0.22;
        ctx.stroke();
        ctx.globalAlpha = 1;
        function arc(radius: number, a: number, b: number, color: string, width: number) {
          if (!ctx) return;
          ctx.beginPath();
          ctx.arc(0, 0, r * radius, a, b);
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.stroke();
        }
        arc(0.66, 0, 7, '#ffffff25', 1);
        for (let j = 0; j < Math.min(300, ticks); j++) {
          ctx.save();
          ctx.rotate((j * 2 * Math.PI) / ticks);
          ctx.fillStyle = j % 6 ? '#ffffff60' : 'white';
          ctx.fillRect(-0.7, r * 1.02, 1.4, r * (j % 6 ? 0.028 : 0.068));
          ctx.restore();
        }
        const target = start + (active + 0.5) * stepAngle;
        const spring = needle.current;
        const delta = Math.atan2(Math.sin(target - spring.angle), Math.cos(target - spring.angle));
        const k = Math.min(1.5, dt * speed);
        spring.v = (spring.v + delta * 0.095 * k) * Math.pow(0.64, k);
        spring.angle = still || hold.current ? target : spring.angle + spring.v * k;
        for (let j = 0; j < count; j++) {
          const a = start + j * stepAngle;
          const color = flags[j] === '0' ? '#ffffff20' : j === active ? secondary : tint;
          const lift = j === active ? 0.04 + 0.018 * intensity * Math.sin(clock * 3) : 0;
          ctx.globalAlpha = j === active ? 1 : 0.82;
          arc(0.83 + lift, a + stepAngle * 0.035, a + stepAngle * 0.965, color, r * 0.19);
        }
        ctx.globalAlpha = 1;
        if (active >= 0) {
          ctx.rotate(spring.angle);
          ctx.beginPath();
          ctx.moveTo(r * 0.72, 0);
          ctx.lineTo(r * 0.61, -r * 0.045);
          ctx.lineTo(r * 0.61, r * 0.045);
          ctx.fillStyle = secondary;
          ctx.fill();
          ctx.rotate(-spring.angle);
        }
        ctx.translate(x * response * 7, y * response * 7);
        ctx.fillStyle = '#eafffb';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const label = JSON.parse(labels)[active] ?? 'No slots';
        ctx.font = '600 ' + r * 0.215 + 'px system-ui';
        ctx.fillText(label, 0, 0, r * 1.1);
        ctx.font = '500 ' + Math.max(10, r * 0.078) + 'px monospace';
        ctx.fillStyle = tint;
        ctx.fillText(
          status === 'done' ? 'CONFIRMED' : selected === active && active >= 0 ? 'SELECTED' : 'AVAILABILITY',
          0,
          -r * 0.26,
        );
        ctx.fillStyle = '#c3d9d9';
        ctx.fillText(previewLabel, 0, r * 0.26, r * 0.94);

        ctx.restore();
        if (pattern && grain) {
          ctx.globalAlpha = grain * 0.15;
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, w, h);
          ctx.globalAlpha = 1;
        }
      }
      if (!still && !hold.current) wake();
    };
    function wake() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }
    nudge.current = wake;
    const observer = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      wake();
    });
    observer.observe(canvas);
    const resize = new ResizeObserver(wake);
    resize.observe(canvas);
    function move(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      px = (e.clientX - rect.left) / rect.width - 0.5;
      py = (e.clientY - rect.top) / rect.height - 0.5;
    }
    function leave() {
      px = py = 0;
    }
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    motion.addEventListener('change', wake);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', wake);
    };
  }, [
    theme,
    accent,
    decoration,
    mode,
    secondary,
    ticks,
    speed,
    intensity,
    response,
    glow,
    grain,
    flags,
    active,
    count,
    start,
    stepAngle,
    selected,
    status,
    previewLabel,
    labels,
  ]);
  if (!s) return null;

  return (
    <section ref={boxRef} id={id} data-mech="booking-widget"
      className={\`booking-widget \${className}\`}
      data-theme={theme}
      style={
        {
          fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          '--cg-decoration': decoration === 'none' ? 'none' : undefined,
          '--bk-accent': \`var(--cg-accent, \${accent})\`,
        } as CSSProperties
      }
    >
      <div className="booking-widget__inner">
        <div className="booking-widget__intro">
          {eyebrow && (
            <span style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }} className="booking-widget__eyebrow">
              {eyebrow}
            </span>
          )}
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }}
            className="booking-widget__title"
          >
            {title}
          </h2>
          {text && <p className="booking-widget__text">{text}</p>}

          <div className="booking-widget__services" role="radiogroup" aria-label="Service">
            {services.map((sv, i) => (
              <button data-m="key"
                style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                key={sv.name}
                type="button"
                role="radio"
                aria-checked={i === service}
                className="booking-widget__service"
                data-on={i === service || undefined}
                disabled={locked}
                tabIndex={i === service ? 0 : -1}
                onKeyDown={(e) => {
                  const by = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
                  if (!by) return;
                  e.preventDefault();
                  const next = (i + by + services.length) % services.length;
                  setService(next);
                  e.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus();
                }}
                onClick={() => setService(i)}
              >
                <span className="booking-widget__radio" aria-hidden="true" />
                <span className="booking-widget__service-name">{sv.name}</span>
                <span className="booking-widget__service-meta">
                  {[sv.duration, sv.price].filter(Boolean).join(' · ')}
                </span>
              </button>
            ))}
          </div>
          {note && <p className="booking-widget__note">{note}</p>}
        </div>

        <figure className="booking-widget__dial">
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            onPointerMove={(e) => setFocusSlot(locate(e))}
            onPointerLeave={() => setFocusSlot(-1)}
            onClick={(e) => {
              const j = locate(e);
              if (j >= 0 && preview && times[j]) {
                setDay(iso(preview));
                setTime(times[j]!);
                setStatus('idle');
                setFocusSlot(-1);
              }
            }}
          />
          <figcaption>
            {locked
              ? previewLabel
              : preview
                ? previewLabel + ' · ' + available.filter(Boolean).length + ' open · Tap an arc'
                : 'Select an available day'}
          </figcaption>
          {showPause && <PauseButton held={held} onToggle={() => setHeld((h) => !h)} style={{ position: 'absolute', right: 12, top: 12, zIndex: 2 }} />}
        </figure>
        <div data-m="pane" className="booking-widget__card">
          {status === 'done' && picked && time ? (
            <div data-m="flap" className="booking-widget__done" ref={doneRef} tabIndex={-1} style={{ outline: 'none' }} role="status">
              <svg className="booking-widget__done-icon" viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="24" />
                <path d="M15 27l7 7 15-15" />
              </svg>
              <p className="booking-widget__done-title">You're booked.</p>
              <dl className="booking-widget__summary">
                <div className="booking-widget__summary-row">
                  <dt>Service</dt>
                  <dd>{s.name}</dd>
                </div>
                <div className="booking-widget__summary-row">
                  <dt>When</dt>
                  <dd>
                    {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })} at {time}
                  </dd>
                </div>
                {s.duration && (
                  <div className="booking-widget__summary-row">
                    <dt>Length</dt>
                    <dd>{s.duration}</dd>
                  </div>
                )}
              </dl>
              <button data-m="key"
                style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                type="button"
                className="booking-widget__ghost"
                onClick={reset}
              >
                Book another time
              </button>
            </div>
          ) : (
            <>
              <div className="booking-widget__month">
                <button data-m="key"
                  style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  type="button"
                  className="booking-widget__arrow"
                  aria-label="Previous month"
                  disabled={locked}
                  aria-disabled={!canBack || undefined}
                  onClick={() => canBack && move(-1)}
                >
                  ←
                </button>
                <p className="booking-widget__month-label" aria-live="polite">
                  {monthLabel}
                </p>
                <button data-m="key"
                  style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  type="button"
                  className="booking-widget__arrow"
                  aria-label="Next month"
                  disabled={locked}
                  aria-disabled={!canNext || undefined}
                  onClick={() => canNext && move(1)}
                >
                  →
                </button>
              </div>

              <div
                style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                className="booking-widget__weekdays"
                aria-hidden="true"
              >
                {weekdays.map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </div>
              <div className="booking-widget__days" key={\`\${view.y}-\${view.m}\`}>
                {cells.map((c, i) =>
                  c && c.inMonth ? (
                    <button data-m="key"
                      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                      key={c.key}
                      type="button"
                      className="booking-widget__day"
                      disabled={locked || !c.open}
                      aria-pressed={day === c.key}
                      aria-label={fmt(c.d, { weekday: 'long', month: 'long', day: 'numeric' })}
                      data-on={day === c.key || undefined}
                      data-today={c.isToday || undefined}
                      onClick={() => {
                        setFocusSlot(-1);
                        setDay(c.key);
                        setTime(null);
                        setStatus('idle');
                      }}
                    >
                      {c.d.getDate()}
                    </button>
                  ) : (
                    <span key={i} className="booking-widget__blank" />
                  ),
                )}
              </div>

              <div className="booking-widget__times" key={day ?? 'none'}>
                {picked ? (
                  <>
                    <p className="booking-widget__times-label">
                      {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                    <div className="booking-widget__slots">
                      {times.map((t, i) => {
                        const taken = isTaken(picked, t);
                        return (
                          <button data-m="key"
                            key={t}
                            type="button"
                            className="booking-widget__slot"
                            style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--bk-i': i } as CSSProperties}
                            disabled={locked || taken}
                            onFocus={() => setFocusSlot(i)}
                            onBlur={() => setFocusSlot(-1)}
                            aria-pressed={time === t}
                            data-on={time === t || undefined}
                            onClick={() => setTime(t)}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="booking-widget__hint">Pick a day to see free times.</p>
                )}
              </div>

              <div className="booking-widget__footer">
                <p className="booking-widget__pick" aria-live="polite">
                  {status === 'error' ? (
                    <span className="booking-widget__error">That didn't go through. Please try again.</span>
                  ) : picked && time ? (
                    <>
                      <strong>{s.name}</strong>
                      <span>
                        {fmt(picked, { weekday: 'short', month: 'short', day: 'numeric' })} at {time}
                      </span>
                    </>
                  ) : (
                    <span>{s.name}</span>
                  )}
                </p>
                <button data-m="main"
                  style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  type="button"
                  className="booking-widget__book"
                  disabled={locked || !picked || !time || isTaken(picked, time)}
                  data-sending={status === 'sending' || undefined}
                  onClick={book}
                >
                  {status === 'sending' ? 'Booking' : buttonLabel}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};